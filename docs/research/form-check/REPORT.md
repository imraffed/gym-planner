# Form check: research report

Research-only deliverable for the form-check lane, written 2026-12-15. The companion
[BUILD-BRIEF.md](./BUILD-BRIEF.md) is the specification to implement from. Nothing was built in
the project; a throwaway spike ran outside the repo (section 6).

## How to read the evidence labels

- **[V]** I fetched the source myself in this session (PubMed E-utilities record, arXiv page,
  vendor page, npm registry or a command run here) and the stated fact is in what I read.
- **[A]** A research subagent fetched the page and relayed the figure; I verified the paper's
  identity and abstract myself but did not re-read that specific number in the full text.
  Re-open the source before putting an [A] number in front of users.
- **[U]** Unverified: seen only in a search snippet, or commonly asserted with no fetched source.
- **[S]** Observed in the spike (section 6): one machine, three clips, no ground truth.

No [A] or [U] item may become a `verified: true` citation without the build session fetching it
again under the contract's rule.

---

## 0. Summary

**Recommendation.** Run pose estimation in the browser with MediaPipe Pose Landmarker, compute
per-rep measurements with pure TypeScript, and judge them against a fixed catalog of faults that
each carry a measurable definition, a tolerance band and verified citations. A Claude call is an
optional last step that only rewords and prioritises findings the rules produced; it may withhold
a finding but may never add one. The video never leaves the device.

**Why this shape.**

1. General vision-language models are poor at judging form from frames. On the FormCoach
   benchmark the best model identified 58.2% of form issues and flagged an error that was not
   there in 74% of outputs; Claude Opus 4 scored 49.6% with 82.8% hallucination
   ([Zuo et al. 2025, arXiv 2508.07501](https://arxiv.org/abs/2508.07501), Table 2) **[V]**. A
   late-2026 benchmark puts Claude Sonnet 5.5 at macro-F1 53.7 against a random baseline of 42.7,
   with Cohen's kappa 21.0 on quality categories
   ([Zheng et al. 2026, arXiv 2611.28548](https://arxiv.org/abs/2611.28548)) **[V]**. A model that
   invents faults most of the time cannot be the judge in a product whose rule is that every claim
   is sourced.
2. Feeding a language model measured kinematics instead of raw video improves its feedback: the
   BioCoach system raised judged accuracy from 1.86 to 3.12 on a 1-5 scale over a video-only
   baseline ([Ji et al. 2026, arXiv 2603.26938](https://arxiv.org/abs/2603.26938), Table 1) **[V]**.
   That system was fine-tuned and used 3D pose, so it supports the direction, not our exact numbers.
3. Single-camera pose is most credible for sagittal-plane hip and knee motion from a side view
   and weak for almost everything else (section 1a, section 2). Even there, the published error
   for MediaPipe on squats is 10° or more. So v1 supports a short list of side-view checks with
   wide "can't tell" bands and says plainly what it cannot see.
4. The contract requires `citationIds` on every `FormFinding`. A fixed catalog is the only design
   in which a finding's citations are known before the analysis runs.

**Cost.** Pose and rules cost nothing per analysis. The optional wording call costs about
**$0.001** on Claude Haiku 5.5 (section 4). Without an API key the feature still works, with
templated wording.

**First exercises.** `bodyweight-squat`, `goblet-squat`, `barbell-back-squat`,
`romanian-deadlift`, `conventional-deadlift`, `push-up`. Bench press is explicitly out of v1
(section 2).

**Biggest open risks.** No published study validates an off-the-shelf browser pose model against
motion capture on a loaded barbell lift; phone-browser performance and iOS Safari were not tested;
several popular cues have no validated threshold and must be worded as coaching convention or left
out (sections 3 and 8).

---

## 1. Approaches compared

### 1a. In-browser pose estimation + rule-based checks

**What it is.** A model in the browser turns each video frame into body landmarks. Code computes
joint angles, depth, tempo and rep counts and compares them to per-exercise rules.

**Accuracy against motion capture.**

| Finding | Source | Label |
|---|---|---|
| Across 39 single-camera studies, performance was "most consistent for sagittal-plane hip and knee flexion/extension"; ankle, frontal and transverse planes and the occluded side were less robust. 29 of 39 studies were gait. | [Gholami et al. 2026, J Med Internet Res, PMID 43113508](https://pubmed.ncbi.nlm.nih.gov/43113508/) (scoping review) | V |
| Bilateral squat, camera on the right side, OpenPose vs Vicon, n=20: agreement almost perfect or substantial for trunk, knee and ankle, only fair for hip; fixed bias at knee and ankle, proportional bias at trunk and hip. | [Ota et al. 2020, Gait Posture, PMID 32485426](https://pubmed.ncbi.nlm.nih.gov/32485426/) | V |
| MediaPipe BlazePose Heavy, lateral phone view, n=15, reference was manual 2D annotation (not motion capture): squat knee angle ICC 0.773 when low-confidence frames were dropped; 15.7% of observations failed the confidence gate; without the gate ICC fell to 0.428 and RMSE was 25.43°. Static knee angle RMSE 15.49°. | [Yue et al. 2026, JMIR Rehabil Assist Technol, PMID 42976294](https://pubmed.ncbi.nlm.nih.gov/42976294/) | V |
| MediaPipe Pose on physical exercise recordings: monocular 3D landmark error was about double a two-camera fusion method (median RMSE 56.3 vs 30.1). The design details (two phones, Qualisys reference, 810 squat reps, 9 subjects) are **[A]**. | [Dill et al. 2024, Sensors, PMID 39686309](https://pubmed.ncbi.nlm.nih.gov/39686309/) | V |
| Same study, lateral camera: knee angle RMSE 10.7° on one leg and 25.1° on the other; the authors attribute the worse leg to occlusion by the near leg. | same, full text section 3.2 | A |
| OpenPose from four camera viewing angles vs marker-based capture: "significant biases" between viewing angles; reasonable correlations except at the shoulder. The task (lunges), the 45° oblique camera positions and n=16 are **[A]**. | [Baldinger et al. 2025, Sensors, PMID 39943438](https://pubmed.ncbi.nlm.nih.gov/39943438/) | V |
| Same study: knee RMSE 15.5-29.4° and hip RMSE 15.2-25.3° depending on the oblique view; elbow 29-37°; shoulder 24-37°. | same, Table 3 | A |
| MediaPipe vs Qualisys on upper and lower limb movements (single-joint, n=6 per **[A]**): error "within the error range of short- and long-arm goniometers". | [Lafayette et al. 2022, Sensors, PMID 36616603](https://pubmed.ncbi.nlm.nih.gov/36616603/) | V |
| Same study: mean absolute error 8.57° overall, 7.16° lower limb, 9.98° upper limb. | same, Results | A |
| Gait, sagittal video, n=32: OpenPose hip error 3.7°, MoveNet Thunder hip 4.6°, OpenPose knee 5.1°; OpenPose "significantly outperforms" the others. | [Washabaugh et al. 2022, Gait Posture, PMID 35988434](https://pubmed.ncbi.nlm.nih.gov/35988434/) | V |
| Systematic review of 53 markerless studies (includes multi-camera systems): squats and landings were the most reliable tasks; hip flexion SEM 4.0-11.1°; differences from marker-based systems ranged 0.2° to 28.6°. | [Yoma et al. 2025, J Sports Sci, PMID 40526450](https://pubmed.ncbi.nlm.nih.gov/40526450/) | V |
| A purpose-trained 3D model reached RMSE within 10° for knee, hip, trunk and spine metrics on squats and deadlifts from one phone camera. This model was trained on the same lab's Vicon data and is not an off-the-shelf browser model. | [Mercadal-Baudart et al. 2024, Heliyon, PMID 38510055](https://pubmed.ncbi.nlm.nih.gov/38510055/) | V |
| 2D video frontal knee angle vs 3D motion capture in single-leg squats, n=34: validity "depends on the squat depth, stance leg, and presence of DKV". No pose model involved, so this is an upper bound for an automated front-view valgus check. | [Jamaludin et al. 2022, Int J Sports Phys Ther, PMID 35693857](https://pubmed.ncbi.nlm.nih.gov/35693857/) | V |

Reading these together:

- The only MediaPipe-on-squat numbers are 10.7° RMSE on the better-seen knee **[A]**, 15.5° on a
  static knee angle and 25.4° with no confidence gate **[V]**. The roughly 5° figures are OpenPose
  and MoveNet on walking. No trunk-angle error in degrees was fetched for any off-the-shelf model.
- Oblique views and hidden limbs push errors to 15-30°.
- So a 10° tolerance band is about one standard error, not a safe margin. It supports a coarse
  go/no-go check with a "can't tell" zone, and only for large deviations. It does not support
  reporting an angle as a measurement.

**Evidence gaps that matter here.**

- No fetched study validates MediaPipe or MoveNet against motion capture on a loaded barbell
  squat, deadlift, bench press or overhead press. The closest are bodyweight squats, lunges and
  box lifting.
- MediaPipe's "world landmarks" (the 3D output) were not validated in anything fetched. Dill et
  al. tested image landmarks only **[A]**. The model card itself lists metric depth as out of scope
  and describes z as "not metric but up to scale" **[A]**.
- Automatic tempo and rep-phase timing from pose is not validated in any fetched source.

**Failure modes.**

| Failure mode | Evidence |
|---|---|
| Camera not perpendicular to the movement plane | Direct: Baldinger 2025 **[V]**; Gholami 2026 **[V]**; reproduced in the spike **[S]** |
| Far-side limb hidden by the near side | Dill 2024 **[A]**; Gholami 2026 names "occluded-side estimation" **[V]** |
| Shoulder and elbow angles | Poor in Baldinger 2025 **[V]** |
| Ankle and foot keypoints | Gholami 2026 calls for "richer ankle and foot keypoint definitions" **[V]** |
| Low-confidence frames | Yue 2026: ungated squat RMSE 25.43° **[V]** |
| Bench press (supine, bar across the body) | One preprint without motion capture reports 73.6% usable frames for bench vs 99.7% for squat ([Turner et al. 2026, arXiv 2608.24384](https://arxiv.org/abs/2608.24384)) **[A]**; its abstract says performance "depended strongly on camera orientation and visual occlusion" **[V]**. A bar-tracking app missed 168 bench reps in [Renner et al. 2024, PLoS One, PMID 39561127](https://pubmed.ncbi.nlm.nih.gov/39561127/) **[A]** |
| Power rack uprights across the legs | Same preprint, qualitative **[A]**; rack and plates were present in the spike clips **[S]** |
| Camera too close or too far | Rep counting with a pose-estimation app (MoveNet-based per **[A]**): squats 95.5% detection from a diagonal view at 200 cm, 0% from the side at 90 cm ([Oliosi et al. 2026, JMIR Mhealth Uhealth, PMID 41813421](https://pubmed.ncbi.nlm.nih.gov/41813421/)) **[V]** |
| Plates hiding the body in side view, loose clothing, low light, motion blur, left-right keypoint swaps | **[U]** Widely reported; no controlled study fetched |

Note the apparent conflict on camera angle: side view is best for joint angles (Gholami 2026) but
front and diagonal views were best for rep detection in one pipeline (Oliosi 2026). They measure
different things. The oblique view that detects a body well still distorts 2D angles.

**Bar path and bar velocity.** Phone apps that track a plate of known diameter can be accurate:
the best app had RMSE 0.01-0.04 m/s against Vicon, others 0.04-0.14 m/s with missed reps
(Renner 2024 **[V]**). Bar range of motion from video agreed poorly with a transducer
([Kasovic et al. 2021, J Strength Cond Res, PMID 33666594](https://pubmed.ncbi.nlm.nih.gov/33666594/)) **[V]**.
A pose model does not see the bar; wrist landmarks are only a proxy. Bar tracking is a separate
computer-vision problem and is out of v1.

**Latency.** In the spike, a 7.1 s clip sampled at 15 fps took 2.8-6.5 s end to end on a laptop
**[S]**, plus a one-off cold start of about 8 s on first use. Phone timings were not measured. The 2021 model card reports the full model at about 18
fps on a Pixel 3 CPU **[A]**.

**Cost per analysis.** $0. One-time download of about 24 MB (WASM 14.8 MB + full model 9.4 MB)
**[V]**.

**Privacy.** Best available: video and frames stay in the browser.

**Complexity in this stack.** Moderate. One npm package, client-only code, static WASM and model
files, and per-exercise rules that are pure functions and unit-testable.

### 1b. Sampled frames to a multimodal LLM

**What it is.** Sample frames in the browser, send them to Claude, ask for feedback.

**Accuracy.** Covered in the summary: 44-58% accuracy with 74-97% hallucination on FormCoach
**[V]**; near chance on fine-grained video differences (GPT-4o 53.5%, Claude 3.5 Sonnet 53.4%,
chance 50%) in [Burgess et al. 2025, arXiv 2503.07860](https://arxiv.org/abs/2503.07860) **[V]**;
existing models "generate overly generic and repetitive feedback" per the QEVD authors
([Panchal et al. 2024, arXiv 2407.08101](https://arxiv.org/abs/2407.08101)) **[A]**. FormCoach's
judge was itself GPT-4.1 and the clips were small and short, so treat the exact percentages as
indicative. Anthropic's own vision documentation lists approximate spatial reasoning as a
limitation ([Vision docs](https://platform.claude.com/docs/en/build-with-claude/vision)) **[V]**.

No published evaluation of Claude, GPT or Gemini giving barbell-lift feedback from sampled frames
with a stated method was found **[U]**.

**Latency.** One API round trip, a few seconds to tens of seconds depending on model and effort.
Not measured.

**Cost.** $0.004 (Haiku 5.5) to $0.16 (Opus 5.5) per analysis; arithmetic in section 4.

**Privacy.** Frames of the user's body go to a third party.

**Complexity.** Lowest. But it cannot meet the citation rule (free-text findings have no
pre-verified source) and it cannot be unit-tested.

### 1c. Hybrid: pose metrics, optional key frames, LLM for wording

**What it is.** 1a produces the findings. The LLM receives the measured numbers, the catalog
entries that fired, and the tutorial cues, and writes the feedback. Optionally it also receives
one key frame per rep (the bottom position) as a sanity check.

**Accuracy.** Bounded by 1a, because the LLM cannot add findings. BioCoach supports
kinematics-grounded generation **[V]**. The key-frame sanity check is unproven: given the
hallucination rates above, the LLM is allowed only to *withhold* a finding or add a limitation
(for example "a rack upright hides the knee"), never to raise one.

**Cost.** About $0.001 on Haiku 5.5; section 4.

**Privacy.** Text-only mode sends numbers, no images. Key-frame mode sends up to three small
images and must be an explicit opt-in.

**Complexity.** 1a plus one route handler with a structured-output schema.

### 1d. Dedicated video models and commercial form-analysis APIs

**Native-video LLMs.** Gemini accepts video directly, sampling 1 frame per second by default at
roughly 100 tokens per second of video **[A]**
([video docs](https://aistudio.google.com/docs/video-understanding)). One frame per second is too
coarse for a 2-4 second rep. Cost is low (section 4). On the free tier content is used to improve
Google's products; on the paid tier it is not
([pricing page](https://aistudio.google.com/docs/pricing)) **[V]**. Accuracy evidence is the same
as 1b: Gemini 2.0 Flash scored 43.8% with 97.3% hallucination on FormCoach **[V]**, and Gemini 3.8
Flash macro-F1 52.6 on X-AQA **[V]**. OpenAI offers native video only through a tool on one model
at an estimated $0.19 per 20 s clip **[A]**.

**Commercial SDKs.** None of the vendors checked offers a published "upload a lift clip, get fault
notes" web API. All vendor facts below are **[A]** (vendor pages fetched by a subagent on
2026-12-15).

| Vendor | Offering | Pricing | Video leaves device? |
|---|---|---|---|
| [KinesteX](https://www.kinestex.com/) | White-label SDK, live camera, web supported | Not published | Says processed on-device |
| [PoseTracker](https://www.posetracker.com/pricing) | Keypoints, reps, angles, form scores | Free 200 calls/month non-commercial; €50/month for 1,000 | Keypoints on-device |
| [QuickPose](https://quickpose.ai/pricing/) | iOS/Android SDK, no web SDK listed | From $50 per 1,000 images | Not stated |
| [Sency](https://www.sency.ai/) | Mobile motion SDK | From $99.99/month | Not stated |
| [Kemtai](https://kemtai.com/) | Embeddable, browser supported | Not published | Says processed on-device |

These wrap the same on-device pose approach as 1a, add a monthly minimum, and would hide the rules
so findings could not be cited. Not suitable for a single-user, sourced app.

**Research models.** X-AQA releases a fine-tuned 9B-parameter model that matches proprietary
models in-distribution **[V]**; it needs a GPU server, which this stack does not have.

**Verdict.** (d) does not beat 1a on accuracy, privacy or testability, and its cost advantage over
1c is nil.

### Comparison

| | 1a Pose + rules | 1b Frames to LLM | 1c Hybrid | 1d Video model / vendor |
|---|---|---|---|---|
| Judges form by | Measured angles vs rules | Model's visual impression | Measured angles vs rules | Model's visual impression |
| Evidence it works | Moderate for side-view sagittal checks | Poor (44-58% accuracy, heavy hallucination) | Same as 1a | Poor (same class of model) |
| Cost per analysis | $0 | $0.004-$0.16 | about $0.001 | $0.003-$0.19, or monthly fee |
| Video leaves device | No | Frames do | No (numbers only by default) | Yes |
| Meets citation rule | Yes | No | Yes | No |
| Unit-testable | Yes | No | Yes (rules); wording is checked by schema | No |
| Works without API key | Yes | No | Yes, falls back to 1a | No |

---

## 2. What one phone camera can honestly judge

"Can judge" means a go/no-go check with a tolerance band and a "can't tell" zone, not a
measurement. Every row assumes one person, whole body in frame, camera still, roughly hip height,
2-3 m away.

### By exercise family and camera angle

| Family | Side view (camera perpendicular to the movement) | Front or rear view | Cannot be judged from one camera |
|---|---|---|---|
| Squat (`bodyweight-squat`, `goblet-squat`, `barbell-back-squat`) | Depth (thigh angle and knee flexion at the bottom), trunk lean, rep count, tempo, rep-to-rep consistency. Heel lift only as a low-confidence note. | Stance width relative to shoulders; knee-to-ankle width ratio as a soft cue only. | Lumbar flexion ("butt wink"): the model has no spine landmarks between shoulder and hip. Knee valgus as a pass/fail. Bar position on the back. Bracing. Foot pressure. |
| Hip hinge (`romanian-deadlift`, `conventional-deadlift`) | Hip-dominant pattern (knee bend vs hip bend), trunk angle, hips rising before shoulders, lockout posture, tempo. | Almost nothing useful. | Lumbar flexion, which is the fault people most want checked. Bar distance from the shins (the bar is not tracked). Grip. |
| Push-up (`push-up`) | Straight body line (shoulder-hip-ankle), depth (elbow flexion at the bottom), lockout, tempo. | Hand width relative to shoulders. | Elbow flare angle (needs a top view). Scapular position. |
| Lunge / split squat | Front-knee and trunk angles, depth. Not in v1: the rear leg is often hidden. | Pelvis level as a soft cue. | Front-knee valgus as a pass/fail. |
| Pulldown / row (`lat-pulldown`, `seated-cable-row`) | Trunk swing ("body English") and range of motion. Not in v1: machine frames hide the hips and elbows. | Symmetry as a soft cue. | Scapular motion, shoulder position. |
| Bench press (`barbell-bench-press`, `dumbbell-bench-press`) | Not supported in v1. Supine posture and the bar across the body degrade detection (section 1a). | Not supported. | Elbow flare, bar path, arch, wrist stacking. |
| Overhead press | Trunk lean-back at lockout is plausible from the side. Not in v1: shoulder and elbow angles are the weakest joints (Baldinger 2025). | Not supported. | Lumbar hyperextension as distinct from whole-trunk lean. |
| Leg press and other machines | Not in v1: the sled and seat hide the hips and trunk. | Not supported. | Posterior pelvic tilt at depth. |

### What the feature must never claim

- An angle "is" a number. Show ranges and plain words ("thigh reached about parallel").
- Anything about the spine's shape. Trunk lean (the shoulder-to-hip line) is visible; whether the
  lower back rounded is not.
- Injury risk for an individual. The app gives general fitness information, not medical advice,
  and must say so on the results screen.
- A clean bill of health. "No issues found" must read "none of the N things this view can check
  were flagged", followed by the list of things not checked.

### How the UI gets the right camera angle

1. **Before upload**, after the user picks the exercise, show a setup card for that exercise: a
   diagram of where to put the phone, and four rules: side-on to the movement, hip height, far
   enough to fit head to feet, phone propped still. Give the reason in one line ("side-on is the
   only angle where depth can be measured").
2. **After pose extraction, before analysis**, run automatic quality gates (thresholds in the
   build brief) and show the result as a checklist:
   - whole body in frame for at least 90% of frames;
   - person tall enough in the frame (small subjects give noisy joints);
   - view is side-on: apparent shoulder width is small relative to torso length. In the spike this
     ratio was 0.03 on a true profile, 0.31 on a near-profile barbell squat, and 0.51 on a rear
     three-quarter view where left and right knee angles disagreed by 30° **[S]**. The gate must
     reject the last; the margin between acceptable and unacceptable is thin (section 6);
   - near-side leg landmarks are confidently detected;
   - at least one full rep found.
3. **If a gate fails**, do not analyse quietly. Say which gate failed and how to fix it, and offer
   "analyse anyway" which marks every finding low-confidence.

### How low confidence is reported

- Each finding carries a confidence of high, medium or low, derived from landmark visibility at
  the frames used, distance of the measured value from the threshold relative to the tolerance
  band, and agreement across reps.
- A value inside the tolerance band is reported as "borderline: can't tell from this video", not
  as a fault.
- Low-confidence findings are shown collapsed under "less certain", never as `major`.
- `FormReport.limitations` always lists, in plain words, what this view cannot check for this
  exercise, plus any gate that failed. The shared type has no confidence field, so the lane keeps
  it in a local extension type (build brief).

---

## 3. Which form faults are evidence-based

Every source in this section is **[V]**: I fetched its PubMed record and read the abstract, and
for Myer 2014 and Straub & Powers 2024 the PubMed Central full text. The study type is stated
because most of this literature is weak by the contract's own ranking.

### The headline

The evidence supports far fewer "faults" than a normal coaching checklist contains.

- **No position stand on the technique of any lift was found.** The most-cited squat checklist is
  an expert proposal that its authors call a "proposed assessment"
  ([Myer et al. 2014, Strength Cond J, PMID 25506270](https://pubmed.ncbi.nlm.nih.gov/25506270/),
  narrative review). The best squat biomechanics summary is a clinical commentary graded Level 5
  ([Straub & Powers 2024, Int J Sports Phys Ther, PMID 38576836](https://pubmed.ncbi.nlm.nih.gov/38576836/)).
- **No prospective study linking a barbell technique fault to injury was found.** Risk statements
  in this field are joint-load estimates from lab studies or expert inference. The prospective
  kinematics-to-injury studies are about jump landings and single-leg squats.
- **Several popular cues are contradicted or unmeasurable**, listed below.

So the feature should mostly report *what the lifter did* (depth reached, torso angle, tempo, rep
consistency) with the documented trade-off, and reserve the word "fault" for very little.

### Squat

| Technique point | Measurable definition | What the evidence says | Evidence type | Visible from |
|---|---|---|---|---|
| Depth | Shallow: 0-90° knee flexion. Medium: 90-110° or thigh parallel to the floor. Deep: 110-135° (Straub & Powers 2024, full text). "Top of the thigh at least parallel with ground and the hip joint at least level with or slightly below the knee" (Myer 2014, full text). | Full squats grew the glutes and adductors more than half squats over 10 weeks (6.7% vs 2.2% and 6.2% vs 2.7%); quadriceps growth was similar ([Kubo et al. 2019, PMID 31230110](https://pubmed.ncbi.nlm.nih.gov/31230110/), randomised, n=17; the abstract does not give the two depths in degrees). Knee-extensor effort rises with depth, not load ([Bryanton et al. 2012, PMID 22797000](https://pubmed.ncbi.nlm.nih.gov/22797000/), biomechanics, 10 women). Full range of motion beats partial for strength and lower-limb hypertrophy ([Pallarés et al. 2021, PMID 34170576](https://pubmed.ncbi.nlm.nih.gov/34170576/), meta-analysis). Stopping high is not "knee-safer": the highest retropatellar forces are at 90°, and concerns about degenerative change from deep squats are "unfounded" ([Hartmann et al. 2013, PMID 23821469](https://pubmed.ncbi.nlm.nih.gov/23821469/), narrative review). | RCT + meta-analysis for the training effect; narrative review for safety | Side |
| Knees travelling past the toes | None. Myer 2014: "there is no known evidence that a defined point exists whereby injury risk exceeds the potential benefits". | Blocking the knees at the toes cut knee torque from 150 to 117 N·m but raised hip torque from 28 to 303 N·m ([Fry et al. 2003, PMID 14636100](https://pubmed.ncbi.nlm.nih.gov/14636100/), n=7). Restricted squats raise hip moments, "suggest[ing] a higher load of the lower back" ([Lorenzetti et al. 2012, PMID 22801421](https://pubmed.ncbi.nlm.nih.gov/22801421/), n=20), and increase spinal curvature change; coaches "should not be overly strict" ([List et al. 2013, PMID 22990570](https://pubmed.ncbi.nlm.nih.gov/22990570/), n=30). | Three lab studies, consistent | Side. **Must never be flagged as a fault.** |
| Forward torso lean | No validated angle. Expert guideline: trunk line parallel to the shin line from the side (Myer 2014, full text). | A more forward trunk raises the hip flexion moment and lowers the knee flexion moment, and raises demand on the back extensors; "trunk inclination should be limited to avoid excessive lumbar muscle strain" (Straub & Powers 2024, full text, commentary). This is a load-distribution trade-off, not a demonstrated injury risk. | Commentary + expert proposal | Side |
| Hips rising faster than the shoulders | No threshold. "The shoulders and hips should rise at the same pace" (Myer 2014, full text). | Expert checklist item only. | Expert proposal | Side |
| Lower-back rounding at the bottom ("butt wink") | No validated threshold. | Lumbar flexion of about 13° (women) occurred during normal squat descent and the lumbar spine flexed "as soon as a load was placed on the shoulders" ([McKean et al. 2010, PMID 20885195](https://pubmed.ncbi.nlm.nih.gov/20885195/), n=30, 3D). Every competitive lifter studied made spinal adjustments in all three planes ([Aasa et al. 2022, PMID 31718474](https://pubmed.ncbi.nlm.nih.gov/31718474/), n=24, inertial sensors). | Lab studies | **Not visible.** These studies needed marker sets or sensors on the spine. |
| Heels lifting | Binary. | Simulated ankle restriction reduced squat depth and increased inward knee movement ([Macrum et al. 2012, PMID 22100617](https://pubmed.ncbi.nlm.nih.gov/22100617/), n=30, double-leg squat). No outcome evidence for heel lift itself. | One lab study on a related mechanism | Side, low confidence (ankle and foot keypoints are the least stable) |
| Knees moving inward | Expert criterion: the outside of the knee should not cross the inner ankle bone (Myer 2014, full text). Manual 2D frontal knee angle has a smallest detectable difference of 7.5-8.9° ([Munro et al. 2012, PMID 22104115](https://pubmed.ncbi.nlm.nih.gov/22104115/)). | Described as a "potential" risk factor ([Padua et al. 2012, PMID 23068590](https://pubmed.ncbi.nlm.nih.gov/23068590/)). The injury evidence is from landings, and conflicts: one prospective cohort found greater knee abduction in athletes later injured ([Hewett et al. 2005, PMID 15722287](https://pubmed.ncbi.nlm.nih.gov/15722287/)); a cohort of 710 found medial knee displacement a poor screening test, area under the curve 0.6 ([Krosshaug et al. 2016, PMID 26867936](https://pubmed.ncbi.nlm.nih.gov/26867936/)); a cohort of 880 found visually rated single-leg squats did not predict ACL injury ([Petushek et al. 2021, PMID 34192883](https://pubmed.ncbi.nlm.nih.gov/34192883/)). Nothing links it to injury in loaded two-leg squats. | Cohorts on other tasks, contradictory | Front only; soft cue at most |
| Stance width | Narrow 75-100% of shoulder width, medium 100-150%, wide 150-200% (Straub & Powers 2024, full text). | Wide stance gives about 23% greater knee valgus moment (same source, citing lab data). A description, not a fault. | Commentary | Front |
| Left-right asymmetry | No threshold. | Lifters with uneven standing weight distribution showed more bar tilt ([Sato & Heise 2012, PMID 22228110](https://pubmed.ncbi.nlm.nih.gov/22228110/)). No outcome evidence. | One lab study | Front or rear; soft cue at most |

### Deadlift and Romanian deadlift

| Technique point | Measurable definition | What the evidence says | Evidence type | Visible from |
|---|---|---|---|---|
| Lower-back rounding | No validated threshold. | Elite powerlifters lifting 184-211 kg worked within 1.5-13° of their full lumbar flexion ([Cholewicki & McGill 1992, PMID 1733981](https://pubmed.ncbi.nlm.nih.gov/1733981/), fluoroscopy, n=4). "Low-quality evidence that greater lumbar spine flexion during lifting was not a risk factor" for low back pain ([Saraceni et al. 2020, PMID 31775556](https://pubmed.ncbi.nlm.nih.gov/31775556/), meta-analysis of general and occupational lifting, not heavy barbell work). | Lab + meta-analysis on a different population | **Not visible.** Needed fluoroscopy or spine sensors. The feature must say it cannot judge this, and must not imply rounding is either safe or dangerous. |
| Hips rising before the shoulders | No threshold. | The deadlift is normally "a sequential or segmented movement" in competitive lifters ([Hales et al. 2009, PMID 19910816](https://pubmed.ncbi.nlm.nih.gov/19910816/), n=25). | One lab study | Side. Do not flag. |
| Romanian deadlift turning into a squat | No threshold. | The Romanian deadlift uses the quadriceps far less than the conventional (rectus femoris 25% vs 59% of peak) ([Lee et al. 2018, PMID 30662500](https://pubmed.ncbi.nlm.nih.gov/30662500/), EMG, n=21). EMG shows the two differ; it does not define a correct knee angle. | EMG | Side |
| Bar drifting from the body, lockout lean-back | None. | No source found. | Coaching convention | Bar not tracked in v1 |

### Push-up

| Technique point | Measurable definition | What the evidence says | Evidence type | Visible from |
|---|---|---|---|---|
| Hips sagging or piking | None. | No source found on trunk alignment in the push-up. A systematic review of push-up kinetics states that the link between its findings and practical consequences "is not statistically proven" ([Dhahbi et al. 2022, PMID 30284496](https://pubmed.ncbi.nlm.nih.gov/30284496/)). | Coaching convention | Side |
| Depth and lockout | None specific to the push-up. | General range-of-motion evidence: full range is better for strength (Pallarés 2021); for upper-limb muscle growth the evidence is "limited and conflicting" ([Schoenfeld & Grgic 2020, PMID 32030125](https://pubmed.ncbi.nlm.nih.gov/32030125/), systematic review). | Meta-analysis, general | Side |
| Hand placement | Categories only. | Hands together raised elbow flexion torque to 71% of maximum vs 56% normal and 29% apart ([Donkers et al. 1993, PMID 8514808](https://pubmed.ncbi.nlm.nih.gov/8514808/), n=9). A load description, not a fault. | One lab study | Front or top |

### Bench press, pulls and machines (not in v1; recorded for later)

- **Bench grip width.** A grip under 1.5 shoulder (biacromial) widths lowered modelled shoulder
  shear and rotator cuff activity, as did pulling the shoulder blades back
  ([Noteboom et al. 2024, Front Physiol, PMID 38974522](https://pubmed.ncbi.nlm.nih.gov/38974522/),
  musculoskeletal model, n=10). It is one modelling study with no injury outcomes. The often-quoted
  "1.5 times shoulder width" rule from Green & Comfort 2007 could not be fetched **[U]**.
- **Bench elbow flare, wrist position, an ideal bar path.** No validated angle or path. Bar path
  and speed change with fatigue
  ([Duffey & Challis 2007, PMID 17530967](https://pubmed.ncbi.nlm.nih.gov/17530967/)), which makes
  them fatigue markers, not faults.
- **Pulldown, row, overhead press, leg press form cues** (body swing, shoulder-blade position,
  lower-back arch, pelvic tuck): no supporting sources were found in this research **[U]**; treat
  as convention until a dedicated search says otherwise.

### General

| Topic | What the evidence says | Source |
|---|---|---|
| Range of motion | Full range beats partial for strength and lower-limb hypertrophy. Partials at long muscle length gave similar growth to full range in trained lifters, so "partial rep" is not automatically a fault. | Pallarés 2021; [Wolf et al. 2025, PeerJ, PMID 39959841](https://pubmed.ncbi.nlm.nih.gov/39959841/) (within-participant RCT, n=30, upper body) |
| Tempo | Hypertrophy is similar for repetition durations from 0.5 to 8 s. No specific tempo inside that range can be called correct. | [Schoenfeld et al. 2015, Sports Med, PMID 25601394](https://pubmed.ncbi.nlm.nih.gov/25601394/) (meta-analysis, 8 studies) |
| Slowing across a set | Velocity loss tracks fatigue, measured with a linear transducer. Video-derived velocity is not validated by this source. | [Sánchez-Medina & González-Badillo 2011, PMID 21311352](https://pubmed.ncbi.nlm.nih.gov/21311352/) |

### Consequences for the product

1. Findings fall into three classes, and the UI must show which is which:
   - **Evidence-based**: has verified citations (squat depth and its training effect, torso-lean
     trade-off, range of motion, tempo range).
   - **Coaching convention**: a measurable observation with no outcome evidence (push-up body line,
     hips rising first in the squat, hinge pattern, heel lift). Shown with a "coaching convention"
     label and empty or expert-only citations, matching how the tutorials lane labels cues with no
     citations.
   - **Cannot judge**: listed in `limitations` every time (lower-back shape, knee valgus as a
     verdict, bar path, bracing).
2. Three things the feature must never say: that knees passing the toes is a fault; that a rounded
   lower back was or was not seen; that any finding predicts injury for this person.
3. The fixed catalog doubles as an allow-list for the LLM: it can only talk about entries that
   exist and fired.

---

## 4. Cost per analysis

Prices fetched 2026-12-15 from
[Anthropic's pricing page](https://platform.claude.com/docs/en/about-claude/pricing) **[V]**,
per million tokens:

| Model | Input | Output | Batch input / output |
|---|---|---|---|
| Claude Haiku 5.5 (prompts up to 100K tokens) | $0.10 | $0.50 | $0.05 / $0.25 |
| Claude Sonnet 5.5 | $2 | $10 | $1 / $5 |
| Claude Opus 5.5 | $4 | $20 | $2 / $10 |
| Claude Fable 5.2 | $8 | $40 | $4 / $20 |

Image cost, from the [vision docs](https://platform.claude.com/docs/en/build-with-claude/vision)
**[V]**: an image costs `ceil(width / 28) × ceil(height / 28)` visual tokens, capped at 4,784 on
current models. So 448×448 is 16 × 16 = 256 tokens; 560×315 is 20 × 12 = 240 tokens (the spike's
key frame); 1280×720 is 46 × 26 = 1,196 tokens. Thinking tokens are billed as output. Text-token
counts below are estimates; measure with the token-counting endpoint during the build.

**Recommended (1c, text only).** System prompt and fault catalog for one exercise about 1,500
tokens, metrics and fired findings about 1,000, tutorial cues about 500: 3,000 input. Output about
600 visible plus up to 900 thinking at low effort: 1,500.

- Haiku 5.5: 3,000 × $0.10/M + 1,500 × $0.50/M = $0.0003 + $0.00075 = **$0.0011**
- Sonnet 5.5: 3,000 × $2/M + 1,500 × $10/M = $0.006 + $0.015 = **$0.021**

**Recommended with opt-in key frames.** Add three 448×448 frames: 3 × 256 = 768 tokens, so 3,768
input.

- Haiku 5.5: 3,768 × $0.10/M + 1,500 × $0.50/M = $0.00038 + $0.00075 = **$0.0011**
- Sonnet 5.5: 3,768 × $2/M + 1,500 × $10/M = $0.0075 + $0.015 = **$0.023**

**Frames-only (1b), for comparison.** 24 frames at 1280×720 = 24 × 1,196 = 28,704 tokens plus
1,000 prompt = 29,704 input; 2,000 output including thinking.

- Haiku 5.5: 29,704 × $0.10/M + 2,000 × $0.50/M = $0.0030 + $0.0010 = **$0.004**
- Sonnet 5.5: 29,704 × $2/M + 2,000 × $10/M = $0.059 + $0.020 = **$0.079**
- Opus 5.5: 29,704 × $4/M + 2,000 × $20/M = $0.119 + $0.040 = **$0.159**

**Native video (1d), for comparison.** Gemini prices from
[Google's pricing page](https://aistudio.google.com/docs/pricing) **[V]**; the
100-tokens-per-second figure is **[A]**. A 20 s clip is 20 × 100 + 200 prompt = 2,200 input, 1,500
output.

- Gemini 3.5 Flash-Lite ($0.30 / $2.50): 2,200 × $0.30/M + 1,500 × $2.50/M = $0.00066 + $0.00375 = **$0.0044**
- Gemini 3.8 Flash ($0.75 / $3.75 through 2026-12-31, then $1.50 / $7.50): $0.00165 + $0.005625 = **$0.0073**, or **$0.0146** from January 2027

**Pose + rules only (fallback).** **$0.**

At 20 analyses a week the recommended design costs about $1.15 a year on Haiku 5.5. Cost is not
the deciding factor between designs; accuracy and privacy are. Prompt caching is not worth adding:
the stable prefix is below the minimum cacheable size and a single user will rarely repeat within
five minutes. The Batch API halves the price but is asynchronous, which does not suit an
interactive result.

---

## 5. Libraries and models

All package facts are from `npm view` run on 2026-12-15 **[V]** unless marked.

| | MediaPipe Pose Landmarker | TF.js pose-detection (MoveNet) | ONNX Runtime Web + RTMPose | Ultralytics YOLO-pose |
|---|---|---|---|---|
| Package | `@mediapipe/tasks-vision@1.4.0` | `@tensorflow-models/pose-detection@2.1.3` **[A]** | `onnxruntime-web@1.31.1` **[A]** | via ONNX |
| Last stable publish | 2026-12-11 | 2023-08-29 **[A]** | 2026-10-26 **[A]** | n/a |
| Code licence | Apache-2.0 | Apache-2.0 **[A]** | MIT **[A]** | AGPL-3.0 **[A]** |
| Weights licence | Apache-2.0 per model card **[A]** | Not verified | Not verified | AGPL-3.0 or paid **[A]** |
| Landmarks | 33, including heels and toes, with visibility | 17, no feet | 26 (Halpe26) **[A]** | 17 |
| Model size | lite 5.8 MB, full 9.4 MB, heavy 30.7 MB | small | 52 MB plus a person detector **[A]** | small |
| Verdict | **Recommended** | Stale wrapper, no foot points | Much more work, large download | Licence rules it out |

**MediaPipe details.**

- Releases are frequent (1.3.0 on 2026-12-03, 1.4.0 on 2026-12-11, nightlies daily). Pin the exact
  version; the JS and WASM must match.
- Model files (HTTP 200 on 2026-12-15, sizes and hashes from files I downloaded) **[V]**:
  - `https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_full/float16/latest/pose_landmarker_full.task`: 9,398,198 bytes, sha256 `4eaa5eb7a98365221087693fcc286334cf0858e2eb6e15b506aa4a7ecdcec4ad`
  - `.../pose_landmarker_lite/float16/latest/pose_landmarker_lite.task`: 5,777,746 bytes, sha256 `59929e1d1ee95287735ddd833b19cf4ac46d29bc7afddbbf6753c459690d574a`
  - `.../pose_landmarker_heavy/float16/latest/pose_landmarker_heavy.task`: 30,664,242 bytes, sha256 `64437af838a65d18e5ba7a0d39b465540069bc8aae8308de3e318aad31fcbc7b`
  - The `/latest/` and `/1/` paths serve different bytes for the full model **[A]**; self-host and
    pin by hash.
- WASM: `node_modules/@mediapipe/tasks-vision/wasm/` holds `vision_wasm_internal.{js,wasm}` and
  `vision_wasm_module_internal.{js,wasm}`, 14 MB each `.wasm` **[V]**. The loader fetches them at
  runtime, so they must be served as static files and the code must run client-side only **[A]**.
- The model card (2021) says most training images were fitness poses, and lists as out of scope:
  several people, subjects beyond about 4 m, head not visible, metric depth **[A]**.
- Accuracy on Google's own test set: lite 87.0, full 91.8, heavy 94.2 PDJ; annotators agree at
  97.5 **[A]**.
- Known risks **[A]**: an open issue reports the pose landmarker throwing in a Next.js project on
  an M1 Mac with the GPU delegate (plan a CPU fallback); GPU in a web worker needs Safari 17 or
  later. iOS Safari was not tested by anyone in this research.

**Video decoding.**

- iPhones record HEVC by default. Safari plays it; Chrome and Edge play it where the device has
  hardware decode (all recent Macs and Android, not guaranteed on Windows or Linux); Firefox is
  hardware-dependent ([caniuse HEVC](https://caniuse.com/hevc)) **[A]**. In the spike an HEVC
  `.mov` decoded in Chromium on macOS **[S]**. The app must detect a decode failure and tell the
  user to re-export as "Most Compatible" (H.264).
- Frame extraction by seeking a `<video>` element works everywhere and was exact in the spike
  **[S]**. `requestVideoFrameCallback` only fires during playback and can skip frames **[A]**.
- If frame-exact decoding is ever needed, `mediabunny@1.66.7` (MPL-2.0) is the candidate **[A]**.
  `@ffmpeg/core` is GPL and a 32 MB download **[A]**; avoid it.

---

## 6. Spike: does the pose library run and give usable landmarks?

**Setup.** A single HTML page outside the repo loaded `@mediapipe/tasks-vision@1.4.0` and the
model files from a local static server, opened a clip as a blob (the same path as a user-picked
file), sought through it at 15 frames per second, and called `detectForVideo` on each frame. It
ran in the app's built-in browser (Chromium 156, macOS, Apple silicon). No dependency was added to
the project. This tested the real web package, not the Python build. It did not test a phone, a
web worker, Turbopack bundling, or Safari.

**Clips** (Wikimedia Commons; there is no ground truth for any of them):

| Clip | Source | Licence | What it shows |
|---|---|---|---|
| A. Rack squat | [Squat - exercise demonstration video.webm](https://commons.wikimedia.org/wiki/File:Squat_-_exercise_demonstration_video.webm) | CC BY 3.0, FitnessScape | Two barbell squats in a half rack, rear three-quarter view, caption overlay; 1280×720, 7.1 s |
| B. Deadlift | [Deadlift - exercise demonstration video.webm](https://commons.wikimedia.org/wiki/File:Deadlift_-_exercise_demonstration_video.webm) | CC BY 3.0, FitnessScape | Two partial deadlift reps, rear three-quarter view; 1280×720, 7.4 s |
| C. Crouch | [Basic single leg squat.webm](https://commons.wikimedia.org/wiki/File:Basic_single_leg_squat.webm) | CC BY-SA 4.0, RickyBennison | Small subject outdoors, true profile; 480×640, 7.9 s |
| D. Studio squat | [Barbell back squat exercise demonstration.webm](https://commons.wikimedia.org/wiki/File:Barbell_back_squat_exercise_demonstration.webm) | CC BY-SA 4.0, Your Move | Four deep barbell squats, near-profile (turned slightly toward the camera), plain background, portrait 720×1280, 14 s |

### Feasibility and speed (clip A)

| Model, delegate | Frames with a pose | Inference per frame (median) | Total for the 7.1 s clip | Reps counted |
|---|---|---|---|---|
| lite, GPU | 107/107 | 12.9 ms | 6.3 s | 2 |
| full, GPU | 107/107 | 15.1 ms | 6.5 s | 2 |
| heavy, GPU | 107/107 | 29.7 ms | 9.3 s | 2 |
| full, CPU | 107/107 | 27.8 ms | 7.6 s | 2 |

- The library runs in a Chromium browser from an npm install with self-hosted WASM and model.
- **Cold start is slow.** On the very first run the first inference took 7.9 s. On later page
  loads it took 0.2-1.6 s, with about 0.4 s to create the landmarker. The UI needs a "preparing"
  state.
- Seeking dominated the time for VP9 (39-41 ms per frame). For H.264 and HEVC it was 7 ms per
  frame and the whole clip took 2.8-3.0 s. Clip D (14 s, 210 frames, VP9) took 12.6 s.
- An HEVC `.mov` and an H.264 file with 90° rotation metadata both decoded; the browser applied
  the rotation so frames arrived upright.
- A bottom-position key frame with skeleton overlay at 560×315 was a 23 KB JPEG, 240 visual tokens.

### Rep counting

| Clip | Reps in the clip | Counted from hip height | Counted from trunk lean | Hip travel as a share of body height |
|---|---|---|---|---|
| A. Rack squat | 2 | 2 | 2 | 0.45 |
| B. Deadlift | 2 | 2 | 2 | 0.035 |
| C. Crouch | 3 (by eye, uncertain) | 3 | 3 | 0.35 |
| D. Studio squat | 4 | 4 | 4 | 0.44 |

Counting was right on all four clips and all three model sizes, including from poor camera angles.
In the deadlift the hips barely move vertically (3.5% of body height), so a minimum-amplitude
check on hip height would discard it; trunk lean swung from 0.5° to 79° and is the right signal
for hinges.

### Angles: consistent from a near-profile view, unusable from an oblique one

Bottom-of-rep values. "Thigh" is the hip-to-knee line relative to horizontal (positive means the
hip is below the knee). Knee flexion is 180° minus the hip-knee-ankle angle.

| Clip | Model | Thigh below horizontal | Knee flexion, near leg | Knee flexion, far leg | Trunk lean |
|---|---|---|---|---|---|
| D. Studio squat (near-profile), 4 reps | lite | 6-10° | 137-141° | 153-155° | 21-23° |
| | full | 12-15° | 136-139° | 155-158° | 24-26° |
| | heavy | 5-9° | 135-139° | 157-159° | 26-27° |
| A. Rack squat (rear three-quarter), 2 reps | full | 19-21° | 134-138° | 106-107° | 29° |

- **On the near-profile clip the three models agree**: near-leg knee flexion within about 5°,
  trunk lean within about 6°, thigh angle within about 10°, and each model is steady across the
  four reps to within 3-4°. The lifter is visibly in a deep squat and the numbers say so. This is
  agreement between models, not accuracy against a reference.
- **The far leg reads about 19° different from the near leg even in the good clip.** Use the near
  side only.
- **On the oblique clip the models fall apart**: at the bottom frame the full, lite and heavy
  models gave hip-knee-ankle angles of 73°, 45° and 18° for the same knee, left and right knees
  differed by 30°, and the 3D "world" output disagreed with the 2D output by up to 77°. Landmark
  visibility for those knees was still 0.63-0.97, so the model does not know it is wrong.
- Re-encoding alone moved a poorly seen joint: the same frame as VP9, HEVC and H.264 gave 73.2°,
  73.5° and 65.8° for the hidden-side knee and 42.4°, 42.2° and 41.7° for the visible one.

### The camera-view gate

Median apparent shoulder width divided by torso length, in standing frames, full model:

| Clip | Shoulder ratio | Hip ratio | Subject height as a share of frame height |
|---|---|---|---|
| C. Crouch (true profile) | 0.03 | 0.03 | 0.18 |
| D. Studio squat (near-profile) | 0.32 (lite 0.31, heavy 0.44) | 0.25 | 0.46 |
| A. Rack squat (rear three-quarter) | 0.51 | 0.30 | 0.83 |
| B. Deadlift (rear three-quarter) | 0.52 | 0.31 | 0.83 |

- The shoulder ratio separates the usable clip (0.32) from the unusable ones (0.51), but not by
  much, and the heavy model put the usable clip at 0.44. The hip ratio does not separate them at
  all. With hands on a barbell the shoulders may also read wider.
- A threshold near 0.40 with the full model is a defensible starting point. It rests on four clips.
- Clip C fails on size: the person fills 18% of the frame height and joint angles jump tens of
  degrees between samples.

### Other lessons

- **A video served without HTTP range support is not seekable.** Every seek silently returned
  frame 0 and the run "succeeded" with a flat signal. A user-picked file via
  `URL.createObjectURL` does not have this problem, but the build must assert that `currentTime`
  actually moved after each seek.

### What the spike does not show

Accuracy. There was no reference measurement, no true-profile clip with a large enough subject,
no phone, and no loose clothing or cluttered gym. It shows the pipeline is feasible, that rep
counting is robust, that angles are stable from a near-profile view, and that they are garbage
from an oblique one without the model signalling it.

---

## 7. Recommendation

### v1 architecture

1. **Capture.** The user picks an exercise, reads the camera setup card, and selects a video file
   (up to 60 s). The file is opened with `URL.createObjectURL`; it is never uploaded.
2. **Pose.** `@mediapipe/tasks-vision@1.4.0`, `pose_landmarker_full.task`, `runningMode: "VIDEO"`,
   one pose, GPU delegate with CPU fallback. Frames are taken by seeking a hidden `<video>` at 15
   per second and drawing to a canvas. Only the 2D image landmarks and visibility are used; the 3D
   world landmarks are ignored (unvalidated, and wrong in the spike).
3. **Quality gates.** Whole body in frame, subject large enough, side-on view, near-side landmarks
   visible, at least one rep. Failures stop the analysis with a specific fix.
4. **Measure.** Pure functions smooth the landmark series, segment reps, and compute per-rep
   metrics on the near side of the body.
5. **Judge.** Each metric is compared with a fixed fault catalog entry: definition, threshold,
   tolerance band, evidence class, citation ids, preferred tutorial cue id. A value inside the band
   yields "can't tell", not a fault.
6. **Word (optional).** If the API key is present, the route handler sends the fired catalog
   entries, the numbers, and the tutorial cue text to Claude Haiku 5.5 with a structured-output
   schema. The model returns a short summary and one sentence per finding, and may mark a finding
   "withhold" with a reason. It cannot add findings: the schema's finding ids are an enum of the
   ids that fired, and the server drops anything else. No images are sent by default.
7. **Report.** A `FormReport` is stored through `createStore("form-check", ...)`. The video is not
   stored.

**Why this over the alternatives.** It is the only option that meets the citation rule, keeps the
video on the device, works with no API key, can be unit-tested, and puts the judgement where the
evidence is least bad (measured side-view angles) and not where it is worst (a language model's
visual impression).

### Cheaper fallback

Steps 1 to 5 and 7 with templated wording from the catalog. $0 per analysis. This is also the
no-API-key behaviour and the behaviour when the API call fails, so it must be built first and the
LLM layered on top.

### Libraries and versions

| Purpose | Choice | Licence | Notes |
|---|---|---|---|
| Pose estimation | `@mediapipe/tasks-vision` pinned to `1.4.0` | Apache-2.0 | Only new dependency. Exists on npm, published 2026-12-11, actively released. |
| Pose model | `pose_landmarker_full.task` (float16), sha256 `4eaa5eb7...c4ad` | Apache-2.0 per model card | 9.4 MB. `heavy` is 3 times the download and twice the inference time; in the spike it agreed with `full` on the good clip and was no better on the bad one. |
| LLM | `MODEL_FAST` from `src/shared/ai.ts` (`claude-haiku-5-5`) through the existing `@anthropic-ai/sdk` | n/a | Wording only. Escalate to `MODEL_BALANCED` only if a measured wording-quality problem appears. |
| Schema | `zod` (already installed) | n/a | Request validation and structured output. |

No other dependency is needed. Not recommended: TF.js pose-detection (no release since 2023, no
foot keypoints), YOLO-pose (AGPL), ffmpeg.wasm (GPL core, 32 MB).

### Expected cost per analysis

About $0.001 with Haiku 5.5 wording, $0 without (section 4).

### Exercises to support first

In this order, all side view only:

1. `bodyweight-squat`, `goblet-squat`, `barbell-back-squat`: best evidence for both the pose
   measurement and the technique points. One shared rule set.
2. `push-up`: the body is fully visible from the side; checks are mostly convention.
3. `romanian-deadlift`, `conventional-deadlift`: useful for rep count, tempo and hinge pattern, but
   the fault users care most about (back rounding) cannot be judged, and the report must say so.

All six ids exist in `docs/research/planner/exercise-ids.md`. Not in v1: bench press variants,
overhead press, pulldown and row, leg press, lunges, anything front-view.

### Mapping findings to tutorial cue ids

The tutorials lane publishes `listFormCueIds(exerciseId)` and `getFormCue(exerciseId, cueId)` from
`@/features/tutorials`, with a shared cue vocabulary (its note names, among others, `squat-depth`,
`heels-down`, `knees-track-toes`, `neutral-spine`, `hip-hinge-pattern`, `full-hip-extension`,
`no-lumbar-hyperextension`, `straight-body-line`, `full-range-of-motion`, `controlled-lowering`,
`full-lockout`). Tutorial data for these six exercises had not landed when this was written, so:

- each catalog entry lists preferred cue ids in priority order;
- at runtime `relatedCueId` is set to the first preferred id that
  `listFormCueIds(exerciseId)` contains, otherwise left undefined;
- a finding with a cue links to `/library/<exerciseId>#cue-<id>`.

### Testing without real users

1. **Synthetic landmark sequences** (unit tests). A small generator builds a side-view stick
   figure from joint angles over time, so every rule, band and gate has exact expected output.
2. **Recorded landmark fixtures.** Landmark JSON extracted from the four Wikimedia Commons clips
   used in the spike, saved as test fixtures with attribution. They cover rep counting, the
   camera-view gate (the rack squat must be rejected as not side-on) and the size gate.
3. **Labelled public data.** The Mendeley multi-view set
   ([DOI 10.17632/kgbb3yn47p.3](https://doi.org/10.17632/kgbb3yn47p.3), CC BY 4.0) **[V]** has
   bodyweight squats and push-ups from front, side and diagonal views with good/bad form labels
   for 26 people. Use the side-view squat and push-up clips to measure how often the rules agree
   with the labels, and the diagonal clips to test the view gate. Fitness-AQA has real barbell
   squats with expert labels but is non-commercial and by request **[A]**.
4. **Self-recorded calibration clips.** One person, phone on a tripod, squatting to a box set at
   parallel height, above it and below it, from 90°, 60° and 45°. This is the only way to get
   ground truth for the depth threshold and the view gate on the target devices.
5. **LLM wording tests.** With a mocked client: findings not in the request are dropped; the
   route returns 503 without a key; a refusal or schema failure falls back to templated wording.

---

## 8. Open risks

1. **Accuracy on real lifts is unproven.** No published validation exists for a browser pose model
   on loaded barbell lifts, and the spike had no ground truth. On one near-profile clip the three
   model sizes agreed to within 5-10°, which shows consistency, not correctness. The tolerance
   bands in the build brief are engineering starting points of about one published standard error
   (10°), not validated thresholds. The calibration clips in the test plan are the mitigation.
2. **Phones were not tested.** The app is used on a phone; the spike ran on a laptop. iOS Safari
   with the GPU delegate, memory use with a 60 s 4K clip, and processing time on a mid-range
   Android are unknown.
3. **Plates and racks.** In a side view of a barbell squat the plate sits over the shoulder and the
   rack uprights cross the legs. How much this degrades landmarks is not established in any fetched
   source.
4. **The view gate is a thin heuristic.** Shoulder width over torso length read 0.32 on a usable
   clip and 0.51 on an unusable one, from four clips in total, and one model size put the usable
   clip at 0.44. If the gate lets oblique clips through, the angles are wrong and nothing else
   catches it. This is the single most important thing to calibrate.
5. **Static asset hosting.** The WASM and model must be served as static files. The form-check lane
   owns no `public/` folder, so this needs the orchestrator (request in the build brief). The
   fallback is loading them from jsDelivr and Google Cloud Storage, which sends no video but does
   reveal the user's IP address to those hosts and breaks offline use.
6. **Library churn.** `@mediapipe/tasks-vision` shipped two minor versions in the last two weeks.
   Pin it exactly; the open GPU issue under Next.js means the CPU fallback must be tested.
7. **Thin evidence invites overclaiming.** Most checks users expect (back rounding, knee cave, bar
   path) are either unmeasurable or unsupported. The product will look less impressive than
   competitors that assert these confidently. That is the intended trade.
8. **Unverified items carried in this report** are labelled [A] or [U]. In particular the
   full-text error tables from Baldinger 2025 and Dill 2024, the MediaPipe model card figures, the
   HEVC browser-support matrix and all vendor pricing were relayed by subagents.
9. **Shared type gap.** `FormReport` has no confidence, camera-view or evidence-class field. The
   brief keeps these in a lane-local extension type; if other lanes need them, the shared type
   should grow.
