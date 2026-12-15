# Form check lane

`/form-check` (deep link `/form-check?exercise=<exerciseId>`). The user picks an exercise and a
video; MediaPipe Pose Landmarker runs in the browser; pure TypeScript counts reps, measures each
one and compares it with a fixed, cited fault catalog; an optional Claude call rewords the
findings. The video never leaves the device. Spec and reasoning: `docs/research/form-check/`.

## The three rules
1. A finding exists only if a catalog entry (`catalog.ts`) fired on a measurement.
2. A measurement inside its tolerance band is "couldn't tell", never a fault and never a pass.
3. Every report states its limitations, starting with: this is an automated estimate from one
   camera, not a coach's or clinician's assessment.

## Pipeline
`pose-client.ts` (browser only) -> `analyse.ts`: `geometry` -> `reps` -> `quality` (gates) ->
`metrics` -> `rules` + `catalog` -> `report`. Then, optionally, `POST /api/form-check/wording`;
its output is re-checked on the client by `guardWording` in `wording.ts`, which rejects any added
finding, new number, banned topic or new body part and keeps the templated text instead.

The gates `side_on`, `big_enough` and `reps_found` fail closed: failed or not measurable means no
findings and no "Analyse anyway".

## Supported in v1
bodyweight-squat, goblet-squat, barbell-back-squat, romanian-deadlift, conventional-deadlift.
Push-up is built and unit-tested but held back (`HELD_BACK` in `exercises.ts`); see
`docs/requests/form-check.md` for what would bring it back.

## What the numbers rest on (read before trusting or tuning a threshold)
Bump `ANALYSER_VERSION` in `types.ts` whenever one changes. Currently 1.1.0.

| Value | Now | Build brief | Evidence |
|---|---|---|---|
| Squat depth fault | thigh more than 35° above level | 30° | Moved out because smoothing reads a real squat's bottom 3-5° shallow (measured on one clip). More conservative. |
| Squat depth "major" | above 50°, high confidence only | 45° | Same reason. |
| Squat minimum rep swing | 0.06 body lengths | 0.15 | **Synthetic data only.** At 0.15 a squat stopping 50° above level (hip travel about 0.11) was "no reps found". No real shallow-squat clip has been run. `analyse.test.ts` pins that jitter and small dips do not become reps or depth faults; a repeated dip of roughly 10 cm or more lasting over 0.6 s is counted as a rep. |
| Side-on gate | shoulder width / torso length at most 0.40; medium confidence above 0.25 | same | Five real clips: 0.05, 0.14 and 0.32 usable or profile, 0.51 and 0.52 unusable. Thin margin. |
| Size gate | body at least 35% of the frame's long side | same | Two clips (0.18 unusable, 0.46 fine). |
| Angle band | 10° (12.5° for squat depth) | 10° | About one published standard error for MediaPipe on a squat knee angle. Not a validated threshold. |
| Push-up view gate | tilt at most 40° at the top | 25° | Changed after its only real clip (29-32°) failed. Held back from users for this reason. |

Known measurement facts from the recorded fixtures:
- Smoothing (median 5, mean 3) reads the bottom of a real squat 3-5° shallower than the raw frame.
- Left and right legs disagree by about 7° on thigh angle in the one usable squat clip.
- The research spike's knee-flexion figures (136-139°) were computed without aspect correction on
  a 9:16 clip; aspect-corrected raw frames give 126-130° (`fixtures.test.ts` shows both).

## Not validated
No ground truth exists for any clip. No fault has fired on real footage. No hinge, bodyweight or
goblet squat clip in a usable view has been run. No phone, Safari or Firefox test. The live
rewording call has never run (no API key in development).

## Tests
`npx vitest run src/features/form-check`. Synthetic clips come from `__fixtures__/synth.ts`;
recorded landmarks (no video) and their licences are in `__fixtures__/` and `ATTRIBUTION.md`.
