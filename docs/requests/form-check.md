# form-check lane: requests for the orchestrator

Written by the form-check build session, 2026-12-15. Nothing here blocks the lane; each item has
a workaround in place.

## Already handled (no action needed)
- `@mediapipe/tasks-vision@1.4.0`, the WASM files and `pose_landmarker_full.task` are installed
  and self-hosted under `public/form-check/`. The lane loads both from `/form-check/...` only;
  there is no third-party fallback in the code.

## Decisions needed
1. **CC BY-SA landmark fixtures.** `src/features/form-check/__fixtures__/` holds pose-landmark
   coordinates (no video) extracted from five Wikimedia Commons clips; three are CC BY-SA 4.0 and
   two are CC BY 3.0 (sources and authors in `ATTRIBUTION.md` there). If landmark coordinates
   count as an adaptation, the three BY-SA files carry share-alike. If the owner would rather not
   carry that, delete `commons-barbell-back-squat.json`, `commons-single-leg-squat.json` and
   `commons-interval-push-ups.json` and the matching cases in `fixtures.test.ts`; the cost is
   losing the only real-footage tests of a usable squat view and of the push-up path.
2. **`ANTHROPIC_API_KEY`.** None is set, so the AI rewording call has only been exercised to its
   503 and against mocked model output. When a key is available, one live call should be checked
   (does the API accept the per-request schema, what does `usage` report, does the guard accept
   real output). Until then the feature runs on templated wording, which is fully supported.

3. **Push-up: held back (decided by the orchestrator, 2026-12-15).** It is not in
   `formCheck.supportedExerciseIds()` and not on the picker; `/form-check?exercise=push-up` shows
   "doesn't support this exercise yet". The code, catalog entries, unit tests and the one recorded
   fixture are kept (`HELD_BACK` in `src/features/form-check/exercises.ts`). Why: its view gate's
   tilt limit was raised from 25 to 40 degrees after its only real clip (cropped, re-encoded,
   hands on handles) failed it. **Evidence that would bring it back:** landmark fixtures from at
   least five uncropped, true-profile floor push-up clips (hands on the floor, different people
   and cameras) showing (a) the top-of-rep shoulder-to-ankle tilt they actually read, so the limit
   is set from data and not from one clip, (b) an oblique clip of the same movement being refused,
   and (c) at least one deliberate sag and one half-depth clip being flagged while the clean ones
   are not. Then move the entry from `HELD_BACK` to `SUPPORTED`.
4. **Thresholds changed from the brief** (ANALYSER_VERSION 1.1.0), accepted by the orchestrator; evidence for each is in `src/features/form-check/README.md`: squat depth
   fault above 35 degrees instead of 30 and major above 50 instead of 45 (smoothing reads a real
   squat 3-5 degrees shallow); squat minimum rep swing 0.06 body lengths instead of 0.15 (shallow
   squats were reported as "no reps", synthetic evidence only); a hinge clip that starts bent
   over counts its first lift (the deadlift fixture gave 1 rep of 2 without it).

## Shared changes that would be cleaner (optional)
5. **`FormReport` has no confidence, camera-view or evidence-class field.** The lane keeps them in
   a local `FormCheckReport` that extends `FormReport`, so `formCheck.listReports()` satisfies the
   contract. If another lane wants to show confidence, the shared type should grow those fields.
6. **Tutorial cue ids.** Findings link to a cue only when the tutorial has it. Today these catalog
   cue ids exist on none of the six exercises, so those findings have no link: `brace-trunk`
   (squats), `torso-still`, `feet-planted`, `full-lockout`, `controlled-lowering`, and
   `full-range-of-motion` (squats). Not a bug; a note for the tutorials lane if it wants the links.
7. **Citation id overlap to watch.** `src/features/tutorials/research/knee-dominant.json` holds
   `myer-2014-back-squat-assessment` (the same id this lane declares) and the Straub 2024 paper as
   `straub-2024-squat-biomechanical-review` (this lane: `straub-2024-squat-biomechanics`). Neither
   is in `src/features/tutorials/citations.ts` today. If tutorials declares them later, please
   keep one id per paper.

## For the owner, not the orchestrator
8. **Setup illustration.** The filming-setup card is text only. The owner's standing instruction is
   to generate visual assets with Higgsfield rather than hand-draw them; the Higgsfield connector
   is not authorised in this session, so no illustration was made.
9. **Accuracy data.** The labelled Mendeley dataset and self-recorded calibration clips named in
   the build brief were not used (the dataset was not downloaded without approval; calibration
   clips need a person and a phone). Thresholds are still the brief's starting values.
