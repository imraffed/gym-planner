# Writing brief: exercise tutorials (tutorials lane)

You are writing the written tutorials for a gym-planner website used on a phone in the gym.
Readers range from beginners to experienced lifters. The owner requires every factual
exercise-science claim to be cited to verified literature, and nothing invented.

## Files
- READ: `src/features/tutorials/citations.ts` (the ONLY citation ids you may use; read each
  entry's `supports` sentence, since that is exactly what the source backs).
- READ: `src/features/tutorials/research/*.json` for context (`claims`, `unsupportedClaims`,
  `conventionCues`, `note`). Only ids present in citations.ts may be cited.
- READ: `src/features/planner/data/exercises.ts` for each exercise's name, muscles and equipment.
- READ: `src/features/tutorials/data/helpers.ts` and the worked example
  `src/features/tutorials/data/example.ts`. Match its tone, depth and structure.
- WRITE: only the single data file you are assigned. Edit nothing else. Run no npm/next/git commands
  (you may run `npx tsc --noEmit` and `npx vitest run src/features/tutorials` to check your file).

## What each tutorial contains
`tutorial("<exact planner id>", { setup, execution, cues, commonMistakes })`
- `setup`: 3-5 short imperative steps: equipment adjustment (seat height, pad position, safety
  pins, bar height), grip, stance, start position. Specific to THIS piece of equipment.
- `execution`: 3-5 steps for one rep, in order: lowering, bottom, lifting, top, breathing if useful.
- `cues`: 4-6 `cue(id, phase, text, citationIds)`. phase is one of setup | eccentric | bottom |
  concentric | top. A video-analysis feature maps its findings to these ids, so each cue must be
  ONE observable technique point (something you could see on video: joint position, bar path,
  range of motion, tempo, trunk position).
- `commonMistakes`: 2-4 `mistake(id, text, fix, citationIds)`: what it looks like, and a concrete fix.

## Citation rules (the most important part)
1. Two kinds of statement:
   - **Evidence statement**: a factual claim (what a position does to muscle activity, joint
     loading, range-of-motion effects, injury-related findings). It MUST carry citation ids, and
     the sentence must say no more than the `supports` sentence of the cited source. Keep the
     hedging: "was associated with", "EMG amplitude was higher", "in trained men". If the cited
     study is about a different exercise than the tutorial, say so ("in the barbell squat...") or
     do not cite it.
   - **Coaching cue**: an instruction with NO factual claim attached ("Keep the bar over the
     middle of your foot", "Squeeze the handles and pull your elbows down"). Empty citationIds.
     The UI labels these "Coaching cue". Do not smuggle a "because..." fact into a coaching cue:
     no "to protect your knees", "to avoid injury", "this activates X more", "safer for the
     shoulders" unless cited. Write it as what to do, or "many lifters find...".
2. Never write an injury-risk claim without a citation that supports it. Do not write blanket
   prohibitions the literature does not support (knees past toes, deep squats being bad for knees,
   never rounding at all, behind-the-neck always harmful, locking out being dangerous).
   Check `unsupportedClaims` in the research files before writing.
3. EMG is not hypertrophy or strength. Do not turn "higher EMG" into "builds more muscle".
4. Do not invent numbers (angles, percentages, loads, rep counts). Numbers appear only if they
   are in the cited source's `supports`/`evidenceExcerpt`.
5. Aim for at least one evidence statement per tutorial where a relevant citation exists; do not
   force a citation that does not fit. A tutorial with only coaching cues is acceptable and honest.
6. Do not cite a source for a claim it does not make just to have a citation.

## Id rules
- Exercise ids: exactly as assigned (they come from the planner; never rename or invent).
- Cue and mistake ids: lowercase kebab-case, unique within the tutorial, specific and reusable
  across exercises for the same point. Prefer these shared ids when they fit:
  `neutral-spine`, `brace-trunk`, `knees-track-toes`, `squat-depth`, `heels-down`,
  `bar-over-midfoot`, `bar-close-to-body`, `hip-hinge-pattern`, `full-hip-extension`,
  `no-lumbar-hyperextension`, `shoulder-blades-set`, `elbow-angle`, `wrists-stacked`,
  `full-range-of-motion`, `controlled-lowering`, `no-momentum`, `full-lockout`, `feet-planted`,
  `chin-over-bar`, `full-arm-extension`, `shoulders-down`, `elbows-fixed`, `torso-still`,
  `pelvis-level`, `straight-body-line`, `soft-landing`, `knee-over-ankle`, `stance-width`,
  `grip-width`, `foot-position`, `pad-alignment`, `seat-height`, `head-neutral`.
  Mistake ids describe the fault: `knees-caving`, `heels-lifting`, `lower-back-rounding`,
  `bouncing-at-bottom`, `partial-range`, `swinging-torso`, `shrugging`, `hips-sagging`,
  `elbows-flaring`, `hips-rising-first`, `excess-lumbar-arch`, `hips-lifting-off-seat`.
  Invent new ids in the same style when none fits.

## Style
- Plain, direct, second person, sentence case. No em dashes. No jargon without a gloss.
- Each step or cue is one or two sentences. No filler ("Remember to...", "It's important to...").
- British/American spelling: American.
- Machines differ by brand: say "adjust the seat so that..." in terms of the body landmark.

## When done
Reply with: number of tutorials written, how many cues/mistakes carry citations vs coaching
cues, any exercise where you were unsure about the correct technique, and any citation whose
`supports` you think is too strong or was hard to apply.

## Addendum: citation ids
- The research JSON files were merged and re-checked. Some `supports` sentences in
  `citations.ts` were REWORDED by an independent checker and now differ from the research JSON.
  **`citations.ts` wins**: write to its `supports`, not to the JSON's `claims` wording.
- Ids renamed in the merge (JSON id -> id to use):
  - schoenfeld-2020-range-of-motion-systematic-review, schoenfeld-2020-rom-systematic-review -> schoenfeld-2020-range-of-motion (owned by planner lane: read `supports` in src/features/planner/citations.ts)
  - pallares-2021-range-of-motion-meta-analysis -> pallares-2021-range-of-motion (planner)
  - kassiano-2023-rom-hypertrophy-review -> kassiano-2023-rom-hypertrophy (planner)
  - currier-2026-acsm-resistance-training-prescription -> currier-2026-acsm-position-stand (planner)
  - acsm-2009-progression-models (planner), saeterbakken-2011-chest-press-stability (load lane: src/features/load/citations.ts)
  - saraceni-2020-lumbar-flexion-lifting-lbp -> saraceni-2020-lumbar-flexion-lifting-low-back-pain
  - mcgill-2009-strongman-events -> mcgill-2009-strongman-carries-trunk
  - ekstrom-2007-core-hip-thigh-emg -> ekstrom-2007-core-hip-rehab-exercises-emg
  - juan-recio-2025-pallof-press-postural-control -> juan-recio-2025-pallof-press-progressions
- Citations marked `"verified": false` in the JSON are not in citations.ts and must not be used.
- Your file starts as a stub: replace its whole content, keep the exported const name and the
  `TutorialText[]` type, and remove the `void cue; ...` line.
- The unit test "every tutorial citation is used by at least one tutorial" fails until all
  regions land; ignore that one test. All other tests must pass for your tutorials.
