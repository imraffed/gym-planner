# Form check: build brief

Self-contained specification for the session that builds the form-check lane. The reasoning and
sources are in [REPORT.md](./REPORT.md); you can build from this file alone. Read
`docs/CONTRACT.md` and `AGENTS.md` first: they bind you, and where this brief disagrees with them,
they win.

Evidence labels used here are the report's: **[V]** verified by the research session, **[A]**
relayed by a subagent, **[U]** unverified, **[S]** seen in the spike.

## 1. What you are building

A page at `/form-check` where the user picks an exercise, selects a video of themselves, and gets
a `FormReport`: reps counted, findings, and an explicit list of what could not be judged.

The design, in one paragraph: pose estimation runs **in the browser** (MediaPipe Pose Landmarker);
pure TypeScript turns landmarks into per-rep measurements and compares them with a **fixed fault
catalog**; an optional Claude call **rewords** the findings and may withhold one, but can never add
one. The video never leaves the device. Without an API key the feature works with templated
wording.

Three rules that override convenience:

1. A finding exists only if a catalog entry fired on a measurement. No free-text findings.
2. A measurement inside its tolerance band is "can't tell", never a fault.
3. The report always states its limitations, including the things this camera view can never
   judge.

## 2. Requests for the orchestrator

Put these in `docs/requests/form-check.md` and at the top of your final report. The research
session was not allowed to write that file.

### 2a. Dependency

```
@mediapipe/tasks-vision@1.4.0   (exact pin, no caret; Apache-2.0; dependencies)
```

Verified on npm 2026-12-15: `latest` is 1.4.0, published 2026-12-11 **[V]**. The package ships two
minor versions a month and its JS must match its WASM, so pin exactly. No other dependency is
needed (`zod` and `@anthropic-ai/sdk` are already installed).

### 2b. Static assets

The loader fetches its WASM at runtime and the model is a separate file, so both must be served as
static files. The lane owns no `public/` folder. Ask the orchestrator to:

1. Add `public/form-check/**` to the form-check lane's ownership.
2. After install, copy `node_modules/@mediapipe/tasks-vision/wasm/*` (four files, about 30 MB) to
   `public/form-check/wasm/`.
3. Download the model to `public/form-check/models/pose_landmarker_full.task` from
   `https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_full/float16/latest/pose_landmarker_full.task`
   and check it: 9,398,198 bytes, sha256
   `4eaa5eb7a98365221087693fcc286334cf0858e2eb6e15b506aa4a7ecdcec4ad` **[V]**.

**Until that lands**, load from the CDNs so you are not blocked, behind one constant so the switch
is a one-line change:

- WASM base: `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.4.0/wasm` **[A]**
- Model: the Google Cloud Storage URL above **[V]**

CDN mode sends no video, but it reveals the user's IP address to those hosts and breaks offline
use. Say so in your final report if it ships that way.

### 2c. Nothing else

No shared type change is required. `FormReport` has no confidence or camera-view field; this brief
keeps those in a lane-local extension (section 5). Mention the gap in your report.

## 3. File layout

```
src/features/form-check/
  index.ts            formCheck: FormCheckApi. No React, no browser-only imports (runs in vitest).
  types.ts            Lane-local types (section 5).
  citations.ts        CITATIONS: Citation[] (section 11). Replaces the stub.
  catalog.ts          Fault catalog entries per exercise family (section 8).
  exercises.ts        Supported exercise ids -> family, required view, setup text.
  geometry.ts         Angles, smoothing, side selection. Pure.
  quality.ts          Quality gates (section 7). Pure.
  reps.ts             Rep segmentation (section 6). Pure.
  metrics.ts          Per-rep metrics per family. Pure.
  rules.ts            Metrics + catalog -> findings with confidence. Pure.
  report.ts           Findings + gates -> FormReport, templated wording, limitations. Pure.
  wording.ts          Prompt builder, zod schemas, merge of LLM wording into a report. Pure.
  store.ts            createStore("form-check", "reports", []) and listReports.
  pose-client.ts      Browser only: loads MediaPipe, extracts landmarks from a File.
  ui.tsx              "use client" components.
  __fixtures__/       Landmark JSON fixtures + ATTRIBUTION.md.
  *.test.ts           One test file per pure module.
src/app/form-check/
  page.tsx            Renders the client UI from ui.tsx.
src/app/api/form-check/
  wording/route.ts    POST: reword findings with Claude.
```

`pose-client.ts` and `ui.tsx` are the only files that may import `@mediapipe/tasks-vision` or
touch the DOM, and `pose-client.ts` must import the package with a dynamic `import()` inside the
function that runs on user action, so nothing loads during server rendering.

Read the Next.js 16 guides in `node_modules/next/dist/docs/` for route handlers and client
components before writing those files. `src/app/api/gym/recognize/route.ts` is a working example
of this project's Claude route conventions (key check first, `zodOutputFormat`, timeout under
`maxDuration`, typed error responses); follow its shape.

## 4. Data flow

```
[ui] pick exercise -> setup card -> pick File
  -> [pose-client] File -> object URL -> hidden <video> -> seek at 15 fps -> canvas
       -> PoseLandmarker.detectForVideo -> PoseFrame[]            (browser, nothing uploaded)
  -> [quality]  PoseFrame[] -> QualityResult (gates)              (pure)
  -> [reps]     PoseFrame[] -> Rep[]                              (pure)
  -> [metrics]  Rep[] + frames -> RepMetrics[]                    (pure)
  -> [rules]    RepMetrics[] + catalog -> RawFinding[]            (pure)
  -> [report]   -> FormCheckReport with templated wording         (pure)
  -> optional: POST /api/form-check/wording { exerciseId, findings, metrics, cues }
       200 -> merge wording; 503 or any error -> keep templated wording
  -> [store] save report -> render
```

The video file, frames and landmarks are never sent to the server. The wording request contains
numbers and text only.

## 5. Types (lane-local, `types.ts`)

```ts
import type { CitationId, ExerciseId, FormFinding, FormReport } from "@/shared/types";

export type CameraView = "side";                 // v1 supports side only
export type Family = "squat" | "hinge" | "push_up";
export type Confidence = "high" | "medium" | "low";
export type EvidenceClass = "evidence" | "convention";

/** One sampled frame. x,y are normalised image coordinates (0..1, y down). */
export interface PoseFrame {
  t: number;                                      // seconds into the clip
  found: boolean;
  /** 33 MediaPipe landmarks; [] when found is false. */
  pts: { x: number; y: number; v: number }[];    // v = visibility 0..1
}

export interface Rep { index: number; startT: number; bottomT: number; endT: number; }

export interface CatalogEntry {
  id: string;                                     // e.g. "squat-depth-shallow"
  family: Family;
  metric: string;                                 // key in RepMetrics
  evidenceClass: EvidenceClass;
  /** Severity when it fires as a fault. Convention entries are capped at "minor". */
  severity: "minor" | "major";
  title: string;
  /** Templated wording; {value} placeholders allowed. */
  detailFault: string;
  detailGood?: string;                            // emits a "good" finding when clearly passed
  preferredCueIds: string[];                      // tutorial FormCue ids, priority order
  citationIds: CitationId[];
}

export interface FormCheckFinding extends FormFinding {
  catalogId: string;
  confidence: Confidence;
  evidenceClass: EvidenceClass;
  measured?: { label: string; value: number; unit: "deg" | "s" | "ratio" };
}

export interface FormCheckReport extends FormReport {
  findings: FormCheckFinding[];
  view: CameraView;
  /** Gates that failed, in plain words. Empty when all passed. */
  qualityIssues: string[];
  /** Things the rules checked and could not decide. */
  undecided: string[];
  wording: "template" | "llm";
  analyserVersion: string;                        // bump when thresholds change
}
```

`FormCheckReport` is assignable to `FormReport`, so `formCheck.listReports()` satisfies the shared
contract unchanged. Stored reports hold no image data (localStorage is small).

## 6. Pose extraction and signal processing

### Extraction (`pose-client.ts`)

- `FilesetResolver.forVisionTasks(WASM_BASE)` then `PoseLandmarker.createFromOptions(fileset,
  { baseOptions: { modelAssetPath: MODEL_URL, delegate: "GPU" }, runningMode: "VIDEO", numPoses: 1 })`.
  If creation or the first detection throws, retry once with `delegate: "CPU"`. Both worked in the
  spike; an open upstream issue reports GPU failures under Next.js **[A]**.
- Show a "preparing" state: on first use the first inference took about 8 s in the spike (0.2-1.6
  s afterwards) **[S]**.
- Create the landmarker once and reuse it; call `close()` when the page unmounts.
- Open the file with `URL.createObjectURL(file)` on a muted, `playsInline` `<video>`. On `error`,
  or if `videoWidth` is 0 after `loadedmetadata`, stop with the message: "This browser can't
  decode that video. On iPhone, export it as 'Most Compatible' (H.264) and try again."
- Reject clips longer than 60 s or files over 300 MB before decoding, with a plain message.
- Sample at 15 fps by setting `currentTime = i / 15` and awaiting `seeked`. After each seek assert
  `Math.abs(video.currentTime - target) < 0.05`; if three consecutive seeks fail, stop with an
  error. In the spike a non-seekable source returned frame 0 for every seek and looked like a
  successful run **[S]**.
- Draw the frame to a canvas scaled so the long edge is at most 720 px, then call
  `detectForVideo(canvas, Math.round(t * 1000) + 1)`. Timestamps must strictly increase.
- Yield to the event loop every few frames and report progress; inference is synchronous and would
  otherwise freeze the page. Offer a cancel button.
- Use `result.landmarks[0]` only. **Do not use `worldLandmarks` or `z`.** They are unvalidated and
  were badly wrong in the spike.
- Revoke the object URL when done.

Spike timings on a laptop were 3-7 s for a 7 s clip and 12.6 s for a 14 s VP9 clip **[S]**. Phones were not measured;
measure one and report it.

### Side selection and smoothing (`geometry.ts`)

- **Near side.** Compute the mean visibility of hip, knee and ankle for left and right over all
  found frames. The higher is the near side; use only that side's landmarks for every sagittal
  metric. The far leg is the less accurate one (Dill 2024 **[A]**, Gholami 2026 **[V]**); in the
  spike's best clip it read about 19° off the near leg **[S]**.
- **Smoothing.** Median filter of width 5 samples on each coordinate, then a moving average of
  width 3. Drop frames where a needed landmark's visibility is below 0.5 and linearly interpolate
  gaps of up to 3 samples; longer gaps split the series.
- **Angles** are 2D, in degrees, from normalised coordinates corrected for aspect ratio (multiply
  x by `videoWidth / videoHeight` before any angle or distance).

MediaPipe indices: shoulders 11/12, elbows 13/14, wrists 15/16, hips 23/24, knees 25/26, ankles
27/28, heels 29/30, foot index (toes) 31/32. Odd numbers are the left side.

### Rep segmentation (`reps.ts`)

- Driving signal and minimum swing, per family:

  | Family | Signal | Minimum swing (95th minus 5th percentile) |
  |---|---|---|
  | squat | hip midpoint `y` | 15% of body length |
  | hinge | `trunkLean` in degrees | 25° |
  | push_up | shoulder midpoint `y` | 8% of body length |

  "Body length" is the near-side shoulder-to-ankle distance (aspect-corrected, median over the
  frames where it is longest), so it works for a standing or a horizontal body. Below the minimum
  swing, report "no reps found".
- Hysteresis state machine on the signal: with `lo` and `hi` the 5th and 95th percentiles, enter
  "down" when the signal passes `lo + 0.7 (hi - lo)`, complete a rep when it returns past
  `lo + 0.3 (hi - lo)`. `bottomT` is the extreme within the rep.
- Spike measurements **[S]**: the hysteresis scheme counted every rep on four clips with both hip
  height and trunk lean. Hip travel was 0.44-0.45 of body length in the two squat clips and only
  0.035 in the deadlift, where trunk lean swung 0.5° to 79°. That is why the hinge uses trunk
  lean. The push-up signal and all three minimum-swing values are untested.
- Discard reps shorter than 0.6 s.

## 7. Quality gates (`quality.ts`)

All thresholds are engineering starting values, to be tuned on the calibration clips (section 12).
Each gate returns pass or fail with a user-facing message.

| Gate | Rule | Message on failure |
|---|---|---|
| Person found | Pose found in at least 90% of sampled frames | "We lost track of you in parts of the video. Make sure nothing blocks the camera and only one person is in view." |
| Whole body in frame | Near-side shoulder, hip, knee and ankle all inside the frame (0.02 to 0.98) in at least 90% of found frames | "Part of your body left the frame. Move the phone back until head and feet both fit." |
| Big enough | Body length (near-side shoulder to ankle, as defined for rep segmentation) at least 35% of the frame's longer side for squat and hinge, and of the frame width for push-up | "You're too small in the frame. Move the phone closer, about 2-3 m away." |
| Side-on view | In standing frames, median of `abs(leftShoulder.x - rightShoulder.x) / torsoLength` is at most 0.40 (aspect-corrected). Between 0.25 and 0.40 the gate passes but every finding's confidence is capped at medium. | "This looks filmed from an angle. Put the phone directly to your side so it sees you in profile; from other angles depth can't be measured." |
| Near side visible | Mean visibility of near-side hip, knee and ankle at least 0.7 | "Your legs aren't clearly visible. Check lighting and that a rack or bench isn't in the way." |
| Reps found | At least 1 rep | "We couldn't find a full repetition. Film at least two complete reps." |
| Camera still | Median frame-to-frame movement of the ankle midpoint during standing frames under 1% of frame height | "The camera moved. Prop the phone against something stable." |

Notes:

- "Standing frames" are the 20% of frames with the highest hip (smallest `y`).
- `torsoLength` is the distance from shoulder midpoint to hip midpoint.
- For the push-up there are no standing frames and the shoulder-width test does not apply (the
  body is horizontal). Use instead: the near-side shoulder-to-ankle line is within 25° of
  horizontal at the top of each rep, and the left and right shoulders are within 0.25 of
  `torsoLength` of each other in `y`. This push-up view test is untested.
- **The side-on gate matters most and has little data behind it.** MediaPipe's visibility scores
  stayed at 0.63-0.97 on a clip where left and right knee angles disagreed by 30° **[S]**, so
  visibility cannot be trusted to catch a bad view. Measured shoulder ratios with the full model
  **[S]**: 0.03 on a true profile, 0.32 on a usable near-profile barbell squat, 0.51 and 0.52 on
  two unusable rear three-quarter clips. The heavy model read the usable clip at 0.44, so the
  threshold is tied to the model: use `full`. The hip-width ratio did not separate the clips
  (0.25 vs 0.30) and is not used. Expect to move the 0.40 after calibration.
- The "big enough" value of 0.35 is a guess between two measurements **[S]**: 0.18 gave unusable
  jitter, 0.46 worked.
- If any gate fails, show the checklist and stop. Offer "Analyse anyway"; if used, every finding's
  confidence is forced to "low", no finding may be "major", and the failed gates go into
  `qualityIssues` and `limitations`.

## 8. Fault catalog and per-exercise checks

### Confidence and the tolerance band (`rules.ts`)

For a metric `m` with threshold `T` and band `B` (fault when `m` is beyond `T`):

- beyond `T` by more than `B`: fault fires;
- within `B` of `T` on either side: goes to `undecided` as "borderline, can't tell from this
  video";
- clearly on the good side by more than `B`: emit the entry's `detailGood` as a `good` finding if
  it has one.

Per-set aggregation: evaluate each rep, then report on the set. A fault fires for the set when it
fires on at least half the reps (or on the last rep and one other, to catch fatigue). `atSec` is
the `bottomT` of the first rep where it fired.

Confidence of a fired finding:

- **high**: all gates passed, landmarks used have visibility of at least 0.8 at the frames used,
  distance from threshold is more than 2 × `B`, and it fired on at least 75% of reps;
- **low**: "Analyse anyway" was used, or visibility under 0.6, or fired on fewer than half of reps;
- **medium**: otherwise.

Severity rules: `convention` entries are at most `minor`. Low-confidence findings are at most
`minor`. Only one v1 entry can be `major` (see below), and only at high confidence.

`B` defaults to 10° for angles. That is about one standard error for MediaPipe on a squat knee
angle (10.7° RMSE on the better-seen leg **[A]**; 15.5° on a static knee and 25.4° without a
confidence gate **[V]**; REPORT section 1a), so it is the minimum defensible band, not a safe
margin. In the spike, three model sizes agreed within 5-10° on a near-profile clip **[S]**. Widen
the bands if calibration shows more scatter.

### Family: squat (`bodyweight-squat`, `goblet-squat`, `barbell-back-squat`), side view

Metrics per rep, near side:

| Metric | Definition |
|---|---|
| `thighAngle` | At `bottomT`: angle of the knee-to-hip segment above horizontal. 0° is thigh parallel to the floor; positive means the hip is higher than the knee. |
| `kneeFlexion` | At `bottomT`: 180° minus the hip-knee-ankle angle. |
| `trunkLean` | At `bottomT`: angle of the hip-to-shoulder segment from vertical. |
| `shinLean` | At `bottomT`: angle of the ankle-to-knee segment from vertical. |
| `trunkMinusShin` | `trunkLean - shinLean`. |
| `ascentTrunkChange` | Maximum `trunkLean` during the first half of the ascent minus `trunkLean` at `bottomT`. |
| `heelRise` | Maximum over the rep of (standing heel `y` minus heel `y`) divided by foot length (heel to toe distance when standing). |
| `repDuration`, `descentS`, `ascentS` | From the rep's times. |
| `depthSpread` | Standard deviation of `thighAngle` across reps (set-level). |

Catalog entries:

| id | Fires when | Class, severity | Templated wording | Preferred cue ids | Citations |
|---|---|---|---|---|---|
| `squat-depth-shallow` | See the depth ranges below | evidence, minor | "You stopped above parallel: your thigh was about {value}° short of level at the bottom. In a training study, full-depth squats built the glutes and inner thighs more than half squats, and a review found stopping high is not easier on the knees." | `squat-depth`, `full-range-of-motion` | `straub-2024-squat-biomechanics`, `kubo-2019-squat-depth-muscle-volume`, `pallares-2021-range-of-motion`, `hartmann-2013-squat-depth-load` |
| (good) `squat-depth-ok` | See the depth ranges below | evidence, good | "You reached parallel or below on {n} of {N} reps." | `squat-depth` | `straub-2024-squat-biomechanics`, `myer-2014-back-squat-assessment` |
| `squat-torso-lean` | `trunkMinusShin` > 25° (band 10°) | evidence, minor | "Your torso leaned further forward than your shins at the bottom. That shifts work from the thighs to the hips and lower back. It is a trade-off, not a proven injury risk." | `brace-trunk`, `torso-still` | `straub-2024-squat-biomechanics`, `myer-2014-back-squat-assessment` |
| `squat-hips-rise-first` | `ascentTrunkChange` > 15° (band 5°) | convention, minor | "Coming out of the bottom, your hips rose faster than your shoulders, tipping your torso forward. Coaches usually cue hips and shoulders to rise together." | `brace-trunk` | `myer-2014-back-squat-assessment` |
| `squat-heel-lift` | `heelRise` > 0.25 on at least half the reps, heel and toe visibility ≥ 0.8 | convention, minor, confidence capped at medium | "Your heels appeared to lift at the bottom. Foot landmarks are the least reliable, so check the video yourself." | `heels-down`, `feet-planted` | `macrum-2012-ankle-dorsiflexion-squat` |
| `squat-depth-inconsistent` | `depthSpread` > 10° with at least 3 reps | convention, minor | "Your depth varied between reps (deepest and shallowest differed by about {value}°)." | `squat-depth` | none |
| `tempo-info` (all families) | never a fault unless `repDuration` > 10 s | evidence, good | "Reps took about {value} s each. Anything from about half a second to 8 seconds per rep builds muscle similarly." | `controlled-lowering` | `schoenfeld-2015-repetition-duration` |

Depth ranges, evaluated per rep on `thighAngle` (threshold 20°, band 10°):

| `thighAngle` at the bottom | Result |
|---|---|
| ≤ 10° (hip at, below, or within 10° of knee height) | `squat-depth-ok` (good) |
| > 10° and ≤ 30° | undecided: "close to parallel; can't tell from this video" |
| > 30° | `squat-depth-shallow` fires |
| > 45° at high confidence | `squat-depth-shallow` may be `major` (a quarter squat) |

`kneeFlexion` is recorded and shown but does not decide depth: thigh angle maps directly onto the
"thigh parallel" definition, and it uses the hip landmark only once. `squat-depth-shallow` is the
only entry that may be `major`. Even then the wording stays factual.

**Never emit** for the squat, in any wording: knees passing the toes as a fault (three lab studies
contradict it: `fry-2003-knee-position-squat`, `lorenzetti-2012-restricted-squat`,
`list-2013-restricted-squat`); any statement that the lower back did or did not round.

Fixed limitations for squat, side view (always in `limitations`):

- "Lower-back rounding can't be judged from video: the camera sees your shoulder and hip, not your
  spine."
- "Knees caving inward and left-right balance can't be seen from the side."
- "Bar position, bracing and foot pressure aren't visible to this analysis."
- For `barbell-back-squat` add: "Plates and rack uprights can hide joints; if a finding looks wrong
  against the video, trust the video."

### Family: hinge (`romanian-deadlift`, `conventional-deadlift`), side view

Metrics per rep, near side. For the hinge, `bottomT` is the frame of maximum `trunkLean`.

| Metric | Definition |
|---|---|
| `trunkLeanBottom` | `trunkLean` at `bottomT`. |
| `kneeFlexionBottom` | `kneeFlexion` at `bottomT`. |
| `hipAngleTop` | Shoulder-hip-knee angle at the top of the rep (180° is a straight line). |
| `leanBackTop` | At the top: `trunkLean` measured backward of vertical (0 if upright or forward). |
| `repDuration` | As above. |

Reps are segmented on `trunkLean` (section 6).

| id | Applies to | Fires when | Class, severity | Templated wording | Preferred cue ids | Citations |
|---|---|---|---|---|---|---|
| `hinge-knee-bend-rdl` | `romanian-deadlift` only | `kneeFlexionBottom` > 60° (band 10°) | convention, minor | "Your knees bent a lot at the bottom (about {value}°), which turns this toward a squat. A Romanian deadlift is usually coached with the knees only slightly bent; it works the front of the thigh much less than a conventional deadlift." | `hip-hinge-pattern` | `lee-2018-conventional-vs-romanian-deadlift` |
| `hinge-incomplete-lockout` | both | `hipAngleTop` < 165° (band 10°) | convention, minor | "You didn't stand fully upright at the top of each rep." | `full-hip-extension`, `full-lockout` | `pallares-2021-range-of-motion` |
| `hinge-lean-back` | both | `leanBackTop` > 15° (band 5°) | convention, minor | "You leaned back past upright at the top. Standing tall is enough to finish the rep." | `no-lumbar-hyperextension` | none |
| `tempo-info` | both | as above | | | | |

**Never emit** for the hinge: any statement about the back rounding or staying flat; "hips shot up
first" as a fault (segmented motion is normal in the deadlift: `hales-2009-squat-deadlift-kinematics`).

Fixed limitations for hinge, side view:

- "Whether your lower back rounded can't be judged from video. Studies that measured it needed
  X-ray video or sensors on the spine. This is the thing most people want checked, and this tool
  can't check it." (Citations for the "why" text on the page: `cholewicki-1992-lumbar-flexion-heavy-lifts`,
  `aasa-2022-lumbar-alignment-lifters`.)
- "How close the bar stayed to your legs isn't measured: the bar isn't tracked."
- "Grip, bracing and left-right balance aren't visible to this analysis."

Say on the exercise picker that hinge analysis is limited, before the user films anything.

### Family: push-up (`push-up`), side view

Metrics per rep, near side:

| Metric | Definition |
|---|---|
| `bodyLineTop`, `bodyLineBottom` | Shoulder-hip-ankle angle at the top and bottom (180° is straight). Record the direction: hip below the shoulder-ankle line is sag, above is pike. |
| `depthRatio` | At `bottomT`: (elbow `y` minus shoulder `y`) divided by upper-arm length. Near 0 or negative means the shoulder came down to elbow height. |
| `elbowAngleTop` | Shoulder-elbow-wrist angle at the top. |
| `repDuration` | As above. |

`depthRatio` is used in place of elbow angle because elbow angles are among the least accurate
(REPORT section 1a).

| id | Fires when | Class, severity | Templated wording | Preferred cue ids | Citations |
|---|---|---|---|---|---|
| `pushup-hip-sag` | `bodyLineBottom` < 160° with hip below the line (band 10°) | convention, minor | "Your hips dropped below the line from shoulders to ankles. Coaches cue a straight line from head to heels." | `straight-body-line`, `brace-trunk` | none |
| `pushup-hip-pike` | `bodyLineBottom` < 160° with hip above the line (band 10°) | convention, minor | "Your hips were raised above the line from shoulders to ankles, which shortens the movement." | `straight-body-line` | none |
| `pushup-shallow` | `depthRatio` > 0.35 (band 0.15) | evidence, minor | "You stopped short at the bottom: your shoulders stayed well above elbow height. Fuller range of motion builds more strength." | `full-range-of-motion` | `pallares-2021-range-of-motion`, `schoenfeld-2020-range-of-motion-hypertrophy` |
| `pushup-no-lockout` | `elbowAngleTop` < 150° (band 15°) | convention, minor | "You didn't straighten your arms at the top." | `full-lockout`, `full-arm-extension` | none |
| `tempo-info` | as above | | | | |

Fixed limitations for push-up, side view:

- "Elbow flare and hand width can't be seen from the side."
- "Shoulder-blade movement isn't visible to this analysis."

### Wording of the evidence classes in the UI

- `evidence`: normal finding with `<Sources ids={citationIds} />`.
- `convention`: a `Badge` reading "Coaching convention" and the line "No study links this to
  results or injury; it's a common coaching cue." Citations, if any, are shown as background.
- Entries with no citations are observations of what the lifter did. Their wording must stay
  descriptive. If the orchestrator reads the contract as forbidding any finding without a verified
  citation, drop the five uncited entries (`squat-depth-inconsistent`, `hinge-lean-back`,
  `pushup-hip-sag`, `pushup-hip-pike`, `pushup-no-lockout`) and list them under limitations.
  Flag this choice in your report.

### `relatedCueId`

```ts
import { listFormCueIds } from "@/features/tutorials";
const available = new Set(listFormCueIds(exerciseId));
const relatedCueId = entry.preferredCueIds.find((id) => available.has(id));  // may be undefined
```

The preferred ids above are from the tutorials lane's published shared vocabulary; its data for
these six exercises had not landed when this brief was written, so do not hard-code them as
present. When a cue is set, link the finding to `/library/<exerciseId>#cue-<id>`. Do not copy cue
text or logic from the tutorials lane.

## 9. The wording route (`src/app/api/form-check/wording/route.ts`)

**Purpose.** Turn the already-decided findings into a short, friendly summary. It is a rewriter.

**Request** (validate with zod; reject anything else with 400):

```ts
{
  exerciseId: string,                    // must be in supportedExerciseIds()
  repsDetected: number,
  findings: { catalogId: string, severity: "good"|"minor"|"major", confidence: Confidence,
              evidenceClass: EvidenceClass, title: string, detail: string,
              measured?: { label: string, value: number, unit: string }, cueText?: string }[],
  undecided: string[],
  limitations: string[]
}
```

Cap the body at 32 KB. The route never accepts images in v1.

**Response 200:**

```ts
{ summary: string, findings: { catalogId: string, detail: string, withhold: boolean, withholdReason?: string }[] }
```

**Model call.** Follow `src/app/api/gym/recognize/route.ts` and read the `claude-api` skill before
writing it.

- `getAnthropic()`; on `MissingApiKeyError` return `aiUnavailableResponse()` before reading the
  body.
- `client.messages.parse({ model: MODEL_FAST, max_tokens: 4000, output_config: { effort: "low",
  format: zodOutputFormat(schema) }, system, messages })` with `zodOutputFormat` from
  `@anthropic-ai/sdk/helpers/zod`.
- Do not pass `temperature`, `top_p`, `budget_tokens`, a `thinking: {type: "disabled"}` setting, or
  a forced `tool_choice`; current models reject them. Structured output replaces forced tool use.
- Check `stop_reason`: on `"refusal"` or `"max_tokens"`, or when `parsed_output` is null, return
  502 so the client keeps templated wording.
- `maxDuration = 30`, request options `{ timeout: 25_000, maxRetries: 0 }`.
- If no finding fired, do not call the route: `z.enum([])` throws, and there is nothing to reword.
  The templated "none of the N things" report stands.
- Build the schema per request so `catalogId` is `z.enum([...the ids that were sent])`. After
  parsing, drop any finding whose id was not sent, and re-attach severity, confidence, citations
  and cue ids from the request on the client side. The model's output never carries those fields.

**System prompt** (stable; put the rules here and the data in the user message):

- You rewrite gym form-check results for a lifter. The measurements and findings were produced by
  software and are the only facts you have. You have not seen the video.
- Rewrite each finding's detail in one or two plain sentences, second person, keeping its meaning
  and its numbers. Do not add faults, causes, injury warnings, corrective exercises or advice that
  is not in the finding or its cue text.
- If a finding is labelled convention, say it is a common coaching cue, not established science.
- If a finding's confidence is low, say it is uncertain.
- Never mention knees passing the toes, and never say anything about the shape of the lower back.
- Set `withhold` to true only if the finding contradicts another finding or its own measurement;
  give the reason.
- The summary is at most three sentences: reps counted, the most important one or two findings,
  and that the listed limitations apply. No medical advice.

**User message:** the request JSON, pretty-printed, under a one-line instruction.

**Expected cost:** about 3,000 input and 1,500 output tokens, about $0.0011 at Haiku 5.5's $0.10 /
$0.50 per million tokens **[V]** (REPORT section 4). Log `response.usage` in development and put
the measured numbers in your report.

**Opt-in key frames are not in v1.** If added later they need an explicit consent toggle, at most
three 448×448 frames (256 visual tokens each), and the model may still only withhold, never add.

## 10. Failure and no-key behaviour

| Situation | Behaviour |
|---|---|
| No `ANTHROPIC_API_KEY` | Route returns 503. UI shows the templated report with no error styling and a small note: "AI wording is off; showing standard wording." The feature is fully usable. |
| Wording call fails, times out, refuses, or returns bad output | Same as above. Never block or delay the report on the LLM: render the templated report first, then replace wording if the call succeeds. |
| WASM or model fails to load | "Couldn't load the analysis engine. Check your connection and reload." No fallback to sending video anywhere. |
| GPU delegate fails | Retry on CPU silently. |
| Video can't be decoded | The H.264 re-export message (section 6). |
| Clip too long or too large | Plain message with the limit. |
| A quality gate fails | Checklist with fixes; "Analyse anyway" gives low-confidence results (section 7). |
| No reps found | Say so; no findings. |
| Unsupported exercise | The picker only lists supported ids; a deep link with another id shows "Form check doesn't support this exercise yet" and the list. |
| Zero findings fired | "None of the {N} things this view can check were flagged", followed by the limitations. Never "your form is good". |

Every results screen ends with: "General fitness information, not medical advice."

## 11. Citations (`citations.ts`)

Ready to paste. Each was fetched and read by the research session on 2026-12-15 (PubMed record
through NCBI E-utilities; full text from PubMed Central where noted) and its authors, year, title
and journal matched. The contract makes the build session responsible for what it ships, so
re-fetch any you are unsure of. Ids follow `firstauthor-year-keyword`; check `src/shared/citations.ts`
for an existing id for the same paper in another lane before adding a duplicate.

```ts
import type { Citation } from "@/shared/types";

const V = { verified: true, verifiedOn: "2026-12-15" } as const;

export const CITATIONS: Citation[] = [
  { id: "straub-2024-squat-biomechanics", authors: "Straub RK, Powers CM", year: 2024,
    title: "A Biomechanical Review of the Squat Exercise: Implications for Clinical Practice",
    journal: "Int J Sports Phys Ther", doi: "10.26603/001c.94600", pmid: "38576836",
    url: "https://pubmed.ncbi.nlm.nih.gov/38576836/", studyType: "narrative_review",
    supports: "A clinical commentary defines squat depth as shallow (0-90° knee flexion), medium (90-110° or thigh parallel) or deep (110-135°), and describes a more forward trunk as raising the hip flexion moment, lowering the knee flexion moment and raising demand on the back extensors.",
    ...V },  // full text read (PMC10987311); the abstract alone does not carry these definitions
  { id: "myer-2014-back-squat-assessment", authors: "Myer GD, Kushner AM, Brent JL, Schoenfeld BJ, Hugentobler J, Lloyd RS, Vermeil A, Chu DA, Harbin J, McGill SM", year: 2014,
    title: "The back squat: A proposed assessment of functional deficits and technical factors that limit performance",
    journal: "Strength Cond J", doi: "10.1519/SSC.0000000000000103", pmid: "25506270",
    url: "https://pubmed.ncbi.nlm.nih.gov/25506270/", studyType: "narrative_review",
    supports: "An expert-proposed (not validated) squat assessment describes thighs at least parallel at depth, the trunk kept parallel to the shins, and shoulders and hips rising at the same pace, and states there is no known evidence of a defined point where forward knee travel becomes harmful.",
    ...V },  // full text read (PMC4262933)
  { id: "kubo-2019-squat-depth-muscle-volume", authors: "Kubo K, Ikebukuro T, Yata H", year: 2019,
    title: "Effects of squat training with different depths on lower limb muscle volumes",
    journal: "Eur J Appl Physiol", doi: "10.1007/s00421-019-04181-y", pmid: "31230110",
    url: "https://pubmed.ncbi.nlm.nih.gov/31230110/", studyType: "rct",
    supports: "In a 10-week randomised trial of 17 men, full squats increased gluteus maximus and adductor muscle volume more than half squats, with similar quadriceps growth.",
    ...V },
  { id: "pallares-2021-range-of-motion", authors: "Pallarés JG, Hernández-Belmonte A, Martínez-Cava A, Vetrovsky T, Steffl M, Courel-Ibáñez J", year: 2021,
    title: "Effects of range of motion on resistance training adaptations: A systematic review and meta-analysis",
    journal: "Scand J Med Sci Sports", doi: "10.1111/sms.14006", pmid: "34170576",
    url: "https://pubmed.ncbi.nlm.nih.gov/34170576/", studyType: "meta_analysis",
    supports: "Full range of motion training is more effective than partial range for muscle strength and lower-limb hypertrophy.",
    ...V },
  { id: "hartmann-2013-squat-depth-load", authors: "Hartmann H, Wirth K, Klusemann M", year: 2013,
    title: "Analysis of the load on the knee joint and vertebral column with changes in squatting depth and weight load",
    journal: "Sports Med", doi: "10.1007/s40279-013-0073-6", pmid: "23821469",
    url: "https://pubmed.ncbi.nlm.nih.gov/23821469/", studyType: "narrative_review",
    supports: "A literature review reports the highest retropatellar compressive forces at about 90° of knee flexion and judges concerns about degenerative knee changes from deep squats to be unfounded.",
    ...V },
  { id: "fry-2003-knee-position-squat", authors: "Fry AC, Smith JC, Schilling BK", year: 2003,
    title: "Effect of knee position on hip and knee torques during the barbell squat",
    journal: "J Strength Cond Res", pmid: "14636100",
    url: "https://pubmed.ncbi.nlm.nih.gov/14636100/", studyType: "biomechanics",
    supports: "Preventing the knees from passing the toes in a barbell squat lowered knee torque but raised hip torque roughly tenfold in seven weight-trained men.",
    ...V },
  { id: "lorenzetti-2012-restricted-squat", authors: "Lorenzetti S, Gülay T, Stoop M, List R, Gerber H, Schellenberg F, Stüssi E", year: 2012,
    title: "Comparison of the angles and corresponding moments in the knee and hip during restricted and unrestricted squats",
    journal: "J Strength Cond Res", doi: "10.1519/JSC.0b013e318267918b", pmid: "22801421",
    url: "https://pubmed.ncbi.nlm.nih.gov/22801421/", studyType: "biomechanics",
    supports: "Squats with forward knee travel restricted produced higher hip moments, suggesting a higher load on the lower back, than unrestricted squats.",
    ...V },
  { id: "list-2013-restricted-squat", authors: "List R, Gülay T, Stoop M, Lorenzetti S", year: 2013,
    title: "Kinematics of the trunk and the lower extremities during restricted and unrestricted squats",
    journal: "J Strength Cond Res", doi: "10.1519/JSC.0b013e3182736034", pmid: "22990570",
    url: "https://pubmed.ncbi.nlm.nih.gov/22990570/", studyType: "biomechanics",
    supports: "Restricting forward knee travel in the squat increased changes in spinal curvature, and the authors advise against being overly strict about knees passing the toes.",
    ...V },
  { id: "macrum-2012-ankle-dorsiflexion-squat", authors: "Macrum E, Bell DR, Boling M, Lewek M, Padua D", year: 2012,
    title: "Effect of limiting ankle-dorsiflexion range of motion on lower extremity kinematics and muscle-activation patterns during a squat",
    journal: "J Sport Rehabil", doi: "10.1123/jsr.21.2.144", pmid: "22100617",
    url: "https://pubmed.ncbi.nlm.nih.gov/22100617/", studyType: "biomechanics",
    supports: "Simulating restricted ankle dorsiflexion during a double-leg squat reduced peak knee flexion and increased inward knee movement.",
    ...V },
  { id: "schoenfeld-2015-repetition-duration", authors: "Schoenfeld BJ, Ogborn DI, Krieger JW", year: 2015,
    title: "Effect of repetition duration during resistance training on muscle hypertrophy: a systematic review and meta-analysis",
    journal: "Sports Med", doi: "10.1007/s40279-015-0304-0", pmid: "25601394",
    url: "https://pubmed.ncbi.nlm.nih.gov/25601394/", studyType: "meta_analysis",
    supports: "Hypertrophy outcomes are similar for repetition durations from 0.5 to 8 seconds.",
    ...V },
  { id: "schoenfeld-2020-range-of-motion-hypertrophy", authors: "Schoenfeld BJ, Grgic J", year: 2020,
    title: "Effects of range of motion on muscle development during resistance training interventions: A systematic review",
    journal: "SAGE Open Med", doi: "10.1177/2050312120901559", pmid: "32030125",
    url: "https://pubmed.ncbi.nlm.nih.gov/32030125/", studyType: "systematic_review",
    supports: "Full range of motion benefits lower-body hypertrophy, while evidence for the upper limbs is limited and conflicting.",
    ...V },
  { id: "lee-2018-conventional-vs-romanian-deadlift", authors: "Lee S, Schultz J, Timgren J, Staelgraeve K, Miller M, Liu Y", year: 2018,
    title: "An electromyographic and kinetic comparison of conventional and Romanian deadlifts",
    journal: "J Exerc Sci Fit", doi: "10.1016/j.jesf.2018.08.001", pmid: "30662500",
    url: "https://pubmed.ncbi.nlm.nih.gov/30662500/", studyType: "emg",
    supports: "The Romanian deadlift produced much lower quadriceps (rectus femoris) activity than the conventional deadlift.",
    ...V },
  { id: "hales-2009-squat-deadlift-kinematics", authors: "Hales ME, Johnson BF, Johnson JT", year: 2009,
    title: "Kinematic analysis of the powerlifting style squat and the conventional deadlift during competition: is there a cross-over effect between lifts?",
    journal: "J Strength Cond Res", doi: "10.1519/JSC.0b013e3181bc1d2a", pmid: "19910816",
    url: "https://pubmed.ncbi.nlm.nih.gov/19910816/", studyType: "biomechanics",
    supports: "In competitive lifters the deadlift is a sequential, segmented movement while the squat is a simultaneous one.",
    ...V },
  { id: "cholewicki-1992-lumbar-flexion-heavy-lifts", authors: "Cholewicki J, McGill SM", year: 1992,
    title: "Lumbar posterior ligament involvement during extremely heavy lifts estimated from fluoroscopic measurements",
    journal: "J Biomech", doi: "10.1016/0021-9290(92)90242-s", pmid: "1733981",
    url: "https://pubmed.ncbi.nlm.nih.gov/1733981/", studyType: "biomechanics",
    supports: "Lumbar flexion in four powerlifters during very heavy deadlifts was measured with X-ray video (fluoroscopy); they lifted 1.5 to 13 degrees short of their full flexion.",
    ...V },
  { id: "aasa-2022-lumbar-alignment-lifters", authors: "Aasa U, Bengtsson V, Berglund L, Öhberg F", year: 2022,
    title: "Variability of lumbar spinal alignment among power- and weightlifters during the deadlift and barbell back squat",
    journal: "Sports Biomech", doi: "10.1080/14763141.2019.1675751", pmid: "31718474",
    url: "https://pubmed.ncbi.nlm.nih.gov/31718474/", studyType: "biomechanics",
    supports: "All 24 competitive lifters studied with inertial measurement units made spinal adjustments in three planes during the deadlift and squat.",
    ...V },
];
```

Do not cite the pose-validity papers (Gholami 2026, Ota 2020, Yue 2026 and others in the report)
as exercise-science claims. If the page explains *why* the tool is limited to side-view checks,
those are the sources; add them then, after re-fetching, with `studyType` "systematic_review" or
"biomechanics".

## 12. Test plan

### Unit tests (vitest, required for done)

Build one helper, `__fixtures__/synth.ts`, that generates a side-view `PoseFrame[]` from joint
angles over time (segment lengths fixed, ankle pinned, visibility 1). Use it everywhere.

- `geometry`: known triangles give known angles; aspect-ratio correction; smoothing removes a
  single-sample spike; near side picks the higher-visibility side.
- `reps`: 0, 1, 3 and 10 synthetic reps counted exactly; a half rep is not counted; noise of ±1%
  of frame height adds no reps.
- `quality`: each gate fails on a sequence built to break it and passes otherwise; a figure
  rotated 45° about the vertical axis fails the side-on gate.
- `metrics`: a synthetic squat to `thighAngle` 0° reads within 2°; `trunkMinusShin` is 0 when
  they are parallel.
- `rules`: for every catalog entry, values well beyond the threshold fire, values inside the band
  go to `undecided`, values well clear emit `good` where defined; "Analyse anyway" caps confidence
  and severity; a convention entry never becomes `major`.
- `report`: limitations for the family are always present; zero findings yields the "none of the
  N things" wording; no report text contains "knees past" or asserts anything about the lower back
  (string assertions).
- `wording`: schema rejects an unknown `catalogId`; merge ignores extra findings and never
  changes severity, confidence or citations; `withhold` moves a finding to `undecided`.
- `index`: `supportedExerciseIds()` returns the six ids and each exists in
  `planner.listExercises()`; every `citationIds` entry in the catalog exists in `CITATIONS`.

### Fixture tests

Extract landmarks once in the browser from these Wikimedia Commons clips and save the JSON
(landmarks only, no video) under `__fixtures__/` with an `ATTRIBUTION.md` naming each source,
author and licence. Expected values are what the spike measured with the full model **[S]**;
your pipeline smooths differently, so allow a tolerance and record what you get.

| Clip | Licence | Expected |
|---|---|---|
| [Barbell back squat exercise demonstration.webm](https://commons.wikimedia.org/wiki/File:Barbell_back_squat_exercise_demonstration.webm) | CC BY-SA 4.0, Your Move | 4 reps; shoulder ratio about 0.32 (passes the view gate in the capped-confidence zone); thigh 12-15° below horizontal at each bottom, so `squat-depth-ok` on all four reps; near-leg knee flexion 136-139°; trunk lean 24-26° |
| [Squat - exercise demonstration video.webm](https://commons.wikimedia.org/wiki/File:Squat_-_exercise_demonstration_video.webm) | CC BY 3.0, FitnessScape | 2 reps; shoulder ratio about 0.51, so the **side-on gate fails** |
| [Deadlift - exercise demonstration video.webm](https://commons.wikimedia.org/wiki/File:Deadlift_-_exercise_demonstration_video.webm) | CC BY 3.0, FitnessScape | 2 reps on trunk lean (0 on hip height: travel is 3.5% of body length); shoulder ratio about 0.52, so the side-on gate fails |
| [Basic single leg squat.webm](https://commons.wikimedia.org/wiki/File:Basic_single_leg_squat.webm) | CC BY-SA 4.0, RickyBennison | body length about 0.18 of frame height, so the "big enough" gate fails |

Landmark coordinates extracted from a CC BY-SA video may themselves count as a derivative under
share-alike. If the orchestrator prefers not to carry that, keep the two CC BY 3.0 fixtures and
replace the other two with synthetic sequences that reproduce the same measurements.

Only the first clip is a usable view, and it is a single lifter with good form. There is no
fixture for a real fault.

### Accuracy check on labelled data (do before trusting thresholds)

Download the Mendeley set "A Multi-View Raw Video Dataset of Seven Fitness Exercises with Good/Bad
Form Labels" ([DOI 10.17632/kgbb3yn47p.3](https://doi.org/10.17632/kgbb3yn47p.3), CC BY 4.0, 26
subjects, front/side/diagonal views) **[V]**. Keep the videos out of the repo.

- Run the pipeline on the side-view bodyweight squat and push-up clips. Report how often a
  "bad"-labelled clip produced at least one fault and how often a "good" clip produced none. The
  labels are a single good/bad flag with unknown criteria, so treat the result as a sanity check,
  not a score to optimise.
- Run it on the diagonal and front clips. Report the share rejected by the side-on gate; tune the
  0.40 ratio so that side clips pass and diagonal clips fail.

### Calibration clips (self-recorded)

One person, phone on a stand at hip height, 2.5 m away:

- squats to a box at parallel height, to a box 10 cm higher, and below parallel, from 90°
  (profile), 60° and 45°;
- push-ups with a deliberate sag, a deliberate pike, and half depth;
- Romanian deadlifts with soft knees and with a deep knee bend.

Expected: correct call on every profile clip; gate rejection at 45°; note what happens at 60°.
Record results in your report. If the profile squat clips do not classify correctly, say so
plainly and widen the bands before shipping.

### Manual checks on the running app (port 3000; do not start a server)

- Phone-width viewport: picker, setup card, progress with cancel, checklist, results, history.
- Without `ANTHROPIC_API_KEY`: full flow works with templated wording and the small note.
- With the key: wording replaces the template; the network tab shows no image or video in the
  request body.
- An HEVC `.mov` from an iPhone and a portrait H.264 clip both load. Re-encoded test files of
  both kinds decoded in the spike on Chromium for macOS **[S]**; real phone files and other
  browsers are untested.
- On a real phone: time a 20 s clip end to end and report it.
- Dark mode and accessible labels on all controls.

## 13. UI outline

1. **Pick exercise.** The six supported exercises. Hinge exercises carry the note "Limited: can't
   judge back rounding".
2. **Setup card** for that family: a simple diagram, and "Side-on, hip height, 2-3 m away, whole
   body in frame, phone propped still, one person in view." One line of why.
3. **Choose video.** `<input type="file" accept="video/*">`. State on the screen: "Your video is
   analysed on this device and is not uploaded."
4. **Progress** with cancel.
5. **Checklist** of quality gates; stop here if one fails.
6. **Results.** Reps counted; findings grouped as evidence-based, coaching convention, and "less
   certain" (low confidence, collapsed); then "Couldn't tell" (`undecided`); then "Not checked"
   (`limitations`); each finding with its `<Sources>` and cue link; the medical-advice line.
7. **History** from `formCheck.listReports()`, newest first, with delete.

Use `@/shared/ui` components. Use the `Badge` tones `good`, `warn` and `bad` for severity and
`info` for "coaching convention".

## 14. Definition of done

The contract's definition applies. For this lane specifically:

- `formCheck.supportedExerciseIds()` returns the six ids; `listReports` works.
- Every pure module has passing tests; `npx tsc --noEmit` is clean for lane files.
- The feature works with and without the API key, and no code path uploads video or frames.
- Every shown finding is either cited with verified citations or labelled a coaching convention.
- Your final report states: the measured phone timing, the labelled-data and calibration results,
  the measured token usage and cost of one wording call, whether assets are self-hosted or on the
  CDNs, and every threshold you changed from this brief and why.

## 15. Known unknowns handed to you

- No ground-truth accuracy number exists for this pipeline. The calibration clips are the first.
- The camera-view gate rests on four clips and a thin margin (0.32 usable vs 0.51 unusable). If
  it lets an oblique clip through, the angles are wrong and nothing downstream notices.
- The push-up path (rep signal, view test, metrics) was not exercised in the spike at all.
- iOS Safari, Android Chrome and Firefox were not tested.
- The effect of plates and rack uprights in a profile view of a barbell squat is unmeasured.
- All thresholds and bands in sections 7 and 8 are starting values.
- Running MediaPipe in a web worker would keep the page responsive but was not tested under
  Turbopack; the main-thread approach with yielding is the safe default.
