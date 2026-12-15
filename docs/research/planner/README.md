# Planner research library

Everything the planner tells a user about training rests on the sources collected here.

| File | What it covers |
|---|---|
| `programming.md` | Weekly volume, frequency, load and rep ranges, rest, proximity to failure, exercise order, splits, machines vs free weights, minimum dose. Ends with the "encodable defaults" table. |
| `lower-body.md`, `push.md`, `pull.md`, `trunk-conditioning.md` | Exercise equivalence by region: training studies, EMG / biomechanics, and anatomy sources for the substitution graph and the muscle lists. Each ends with what is thin and what could not be found. |
| `candidates/*.json` | The machine-checkable form of the notes: citations (with a verbatim abstract quote), substitution edges, and muscle-evidence scopes. `zz-curated.json` holds the lane owner's additions. |
| `verification-log.md` | Generated. Every shipped citation with its PMID, claim sentence and the quote found in the PubMed abstract; rejected candidates and dropped edges. |
| `exercise-ids.md` | The stable exercise id list other lanes key on. |
| `tools/` | `verify.py` (re-fetches every PMID from PubMed and checks title, first author, year, DOI and the verbatim quote), `build.py` (writes `citations.ts`, `data/edges.ts`, `data/muscle-evidence.generated.ts`), `rebuild.sh` (both). |

## How a source becomes `verified: true`
1. A research agent finds the paper through PubMed E-utilities and records a claim sentence plus a
   verbatim quote from the fetched abstract.
2. `verify.py` independently re-fetches the PMID and requires: title match, first-author match,
   year match, DOI match (when the candidate gave one), and the quote present word for word in the
   abstract. Authors, title, journal and DOI written to `citations.ts` are PubMed's own.
3. The lane owner read every claim sentence against its quote.
Candidates failing step 2 are not shipped at all. The same paper found by two agents is merged to
one id (by PMID) and keeps both claim sentences.

## Counts (2026-12-15)
- Citations: 211 verified, 0 unverified shipped, 0 rejected in the final run.
  By type: emg 77, rct 35, meta_analysis 28, systematic_review 16, textbook 14, biomechanics 12, crossover 10, cohort 8, narrative_review 7, position_stand 4.
- Exercises: 143. Substitution edges: 702 (evidence: training study 42, EMG / biomechanics 145, shared
  joint action 515; quality: good 288, acceptable 359, suboptimal 55).
- Every exercise has at least 3 alternatives and is an alternative for at least 1 other
  (enforced by `src/features/planner/graph.test.ts`).

## How the evidence is encoded
- `src/features/planner/data/programming.ts` `RULES`: one plain-language claim per rule, with its
  citation ids, and a `convention` note where the number used is a choice inside an evidence-backed
  range rather than a finding.
- Edge `quality`: good / acceptable / suboptimal as judged from the notes. Edge `evidence`:
  `trial`, `emg` or `joint_action`, shown to the user on every swap. Edge `score` is a ranking
  rule documented in `graph.ts` (`scoreEdge`), not a study result.
- Muscle lists: sourced per movement pattern plus per exercise where a study measured that
  exercise. Where the list is an inference, `MUSCLE_EVIDENCE_NOTE` says so in the UI.

## Conventions that are NOT findings (shown as such in the UI or flagged here)
- Exact rep ranges, rest seconds and reps-in-reserve per goal (inside evidence-backed zones).
- 12-25 reps for exercises that cannot be loaded and 3-8 for very hard bodyweight moves.
- The "Training study" label is kept only where the cited trial compared those two exercises, or the
  free-weight vs machine version of the same lift; everything else was relabelled EMG or joint action.
- The 6-set weekly target for the strength and general goals, and 4 sets for endurance (between the
  cited 4-set minimum and the cited 10-set growth target).
- Topping up large muscle groups before small ones; the 24-set session cap; 5-set exercise cap.
- Which exercise is "first choice" for a slot (popularity / convention, not evidence).
- The mapping of days per week to a split.

## Thinnest parts of the library
- **Most edges (73%) rest on shared joint action**, with no head-to-head study; each says so.
  "Close match" on those means same joint actions and prime movers, supported at class level by
  the free-weight vs machine meta-analyses, not an exercise-specific comparison.
- **No study found at all** for: face pull, straight-arm pulldown, pike push-up, landmine press,
  Smith shoulder press, pendulum squat, hip thrust machine, glute kickbacks, hip abduction /
  adduction machines, cable crunch, ab crunch machine, captain's chair, Pallof press, cable
  woodchop, torso rotation machine, Russian twist, bicycle crunch.
- **Muscle lists inferred, not measured**: burpee, mountain climber, medicine ball slam, box jump,
  chest involvement in dips. Forearms are not listed as a primary muscle anywhere because no
  fetched study supports it (carries were measured for trunk muscles only).
- **Conditioning swaps** rest on "similar whole-body, high-intensity demand"; none is an
  equivalence trial and the evidence label for them is the anatomy/joint-action one for want of a
  better category.
- **Hinge exercises**: EMG only. **Abdominal growth**: one short single-group study.
- **Programming**: reps-in-reserve targets, weekly-set targets outside hypertrophy, the endurance
  prescription (2009 ACSM stand) and the minimum dose (a narrative review) are the weakest.
- **Study-type labels**: single-session lab studies are labelled `cohort` for want of a better enum
  value (Zourdos 2016 and 2021, Fountaine 2015, Farrar 2010, Quirk 1982, Faigenbaum 2018,
  Rutkowska-Kucharska 2018, Alonso-Fernandez 2019); Baumann 2024 is `rct` but is one acute
  session; Maeo 2021 and Kinoshita 2023 are within-subject trials labelled `crossover`.

## Not verified / not found
See the "could not find" section at the end of each region file. Notable: no pull-up vs lat
pulldown comparison, no longitudinal row or rear-delt comparisons, no barbell vs dumbbell press
training study, no leg curl vs Romanian deadlift growth trial, no zero-equipment pulling exercise
(the planner reports that gap instead of inventing one).
