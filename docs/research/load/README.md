# Load lane research: what was found and what the app actually does

Five research notes (one subagent each, all sources fetched from PubMed on 2026-12-15):
`rep-ranges.md`, `rm-prediction.md`, `rir-rpe.md`, `progression.md`, `starting-load.md`, each with a
`*.citations.json` holding an `evidenceNote` per source. `src/features/load/citations.ts` is generated
from those JSON files (65 PubMed sources: 64 verified, 1 unverified and never shown). Six sources that
could only be recalled, not fetched (LeSuer 1997, Wood 2002, Hoeger 1987/1990, Mayhew 1992, DiStasio 2014,
the NSCA textbook) stay in the JSON as `verified: false` and are not in the app.

Verification done twice: by the research subagent (record + abstract, sometimes full text), then by the
lane owner, who re-fetched every PMID's record and compared title, first author, year, journal and DOI
(all 65 matched), then checked every number in every `supports` sentence against the fetched abstract, and checked the key numbers used in app text against the fetched abstracts.
Graham & Cleather 2021 has no abstract on PubMed (the subagent read a repository copy), so it is
`verified: false`.

Ids merged when generating `citations.ts`: `acsm-2009-progression` -> `acsm-2009-progression-models`,
`halperin-2022-rir-accuracy` -> `halperin-2022-rtf-accuracy-meta` (the notes still use the old ids).

**Checked from full text by a research subagent only (not in the abstract, not re-read by the lane owner):**
- the "about 10% individual error" figure (Mayhew 2008, Table 4, read from a university-hosted PDF);
- the "two consecutive sessions" part of the ACSM 2009 trigger and its evidence category B (university-hosted PDF);
- the Epley formula text by name (Macarilla 2022 introduction);
- Nuzzo 2024 reps-vs-%1RM table values (PMC figures; not used by the app).

## Rules implemented (all constants in `src/features/load/rules.ts`)

| Rule | Value | Backing |
|---|---|---|
| Default targets | strength 3-6 reps / 2 RIR; muscle size 6-12 / 1; endurance 15-20 / 1; general 8-12 / 2 | Rep zones: ACSM 2009, Currier 2023, Lopez 2021, Schoenfeld 2017/2021. **RIR numbers are engineering choices**; papers give direction only (Robinson 2024, Refalo 2023, Grgic 2022). |
| Capability estimate | Epley form, 1RM = w x (1 + r/30), r = reps + RIR | Equation family validated at <=10 reps (Mayhew 1995, Mayhew 2008, Nickerson 2020). Choosing Epley alone is an engineering choice. |
| Reps to failure of a logged set | reps + RIR; RIR missing = 0; RIR capped at 4 | Scale: Zourdos 2016. People under-predict by ~1 rep (Halperin 2022), so no correction is conservative. Error >2 reps far from failure (Hackett 2017, Zourdos 2021). Cap of 4 is an engineering choice. |
| Low confidence above | 10 reps to failure for estimate-driven numbers | Reynolds 2006 (linear equations not beyond 10 reps). |
| Session weighting | best set per session (sets under 6 h apart = one session; the session in progress is ignored so the number stays steady mid-workout); up to 5 sessions in 6 weeks; half-life 14 days | Engineering choice. |
| Increase trigger | top of range (at the target RIR) in 2 consecutive sessions, or beaten by 2+ reps once. Judged on the BEST set of each session, which is looser than "every working set" | ACSM 2009: 2-10% when 1-2 reps over target (two sessions: full text, evidence category B). |
| Increase size | next equipment step if <= 10% above last load; never more than 10% | ACSM 2009 upper bound. A bigger step is taken only if the estimate says the bottom of the range is still reachable; otherwise hold and add reps (Plotkin 2022, Chaves 2024: rep progression works). |
| Decrease | miss the bottom of the range by 2+ reps, or by any amount twice running | Engineering choice; no paper gives a number. |
| Time off | >14 d: hold; >=21 d: -10%; >=42 d: -15%; >=84 d: -20% | 3-week threshold and ~14.5% at ~7 weeks: McMaster 2013; direction: Bosquet 2013. Other tiers are engineering choices. |
| No history | no number; ramp-up protocol | ACSM 2009, Steele 2022, Halperin 2022, Shaw 1995, Ritti-Dias 2011. No study tests an unsupervised ramp-up. |
| Substitute only | no number; ramp-up protocol | Findings: strength change is specific to the training modality (Haugen 2023); dumbbell chest-press load is 17% below barbell (Saeterbakken 2011); bench is stronger with free weights but squat on the Smith machine (Cotterman 2005, which gives conversion equations for those two lifts only). **Our inference, not tested by any of them:** a number should not be converted between different exercises. |
| Rounding | always down to a real equipment setting | Engineering choice (individual error ~10%: Mayhew 2008). |

"Double progression" as a named scheme has **no direct experimental test**; it is the ACSM trigger combined
with trials showing rep progression and load progression both work.

## Recommended by the research but NOT implemented
- Mayhew exponential equation for 11-15 rep sets; per-exercise reps-vs-%1RM tables (Nuzzo 2024); lower
  confidence for leg press. The core only receives an exercise id, not its type.
- Fitting a per-user load-reps curve (Mitter 2023).
- Smaller increases for small-muscle exercises (ACSM full text): the equipment's step decides instead.
- A suggested first ramp-up weight (50-60% of the original) for same-movement substitutes.
- A more conservative time-off tier for older or new lifters (Bosquet 2013): the app has no age or
  experience data.

## Claim audit follow-up (2026-12-15)
After `docs/research/claim-audit.md`, every `supports` sentence was reduced to what the study found; clauses of
the form "so the app..." were removed (31 records). The removed wording is kept in the JSON under
`appInferencePreviouslyInSupports`. `schoenfeld-2021-repetition-continuum`: the lane owner fetched the open full
text (PMC7927075) and read the 1RM-advantage and equivocal-endurance passages; the record says so.
`saeterbakken-2016-task-specificity` is no longer cited by any app text (the "weight will climb quickly on a
substitute" sentence, an extrapolation, was removed).
