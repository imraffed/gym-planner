# RIR / RPE-based load prescription and the accuracy of RIR estimates

Sources fetched 2026-12-15 (PubMed records and abstracts; one abstract from an institutional repository; see `rir-rpe.citations.json`).

## Findings

**The scale**
- The RIR-based RPE scale maps RPE 10 = 0 RIR, RPE 9 = 1 RIR, and so on. In 29 squatters (15 experienced, 14 novice) RPE correlated inversely with bar velocity (r = -0.88 experienced, r = -0.77 novice). This is validity against velocity, not measured reps to failure. [zourdos-2016-rir-rpe-scale]
- Narrative review of programming with the scale: load is adjusted set to set to hit a target RIR. [helms-2016-rir-application]

**How accurate RIR estimates are**
- Best evidence (exploratory meta-analysis, 12 studies, 414 participants): people under-predict reps to failure by 0.95 reps on average (95% CI 0.17-1.73), i.e. they have about one more rep than they think. Heterogeneity is extreme (I2 = 97.9%). Accuracy is slightly better closer to failure, in sets of 12 reps or fewer, and (trivially) in later sets. [halperin-2022-rtf-accuracy-meta]
- Error grows with distance from failure. In 81 adults, error was about 1 rep at 0-5 actual reps to failure but more than 2 reps at 7-10. [hackett-2017-erf-accuracy]
- In a ~16-rep squat set at 70% 1RM (25 trained men), error was 2.05 reps when calling 1 RIR, 3.65 at 3 RIR and 5.15 at 5 RIR; more reps in the set predicted larger error. [zourdos-2021-intraset-rir]
- With heavier, shorter sets (80% 1RM, well-trained lifters) the error was under 0.3 reps at a called RPE 9 and about 0.7-1.2 reps at a called RPE 6. [odgers-2021-rpe-velocity]
- On bench press at 75% 1RM, trained men and women were within 0.65 reps (absolute) at 1 and 3 RIR, with a minor under-prediction. [refalo-2024-bench-rir]
- Predictions made *before* a set are poor: 141 trainees under-predicted (SEM 2.64-3.38 reps). [steele-2017-predict-failure]

**Effect of experience: mixed, mostly null**
- No detectable effect of training status or experience in the meta-analysis or in four single studies, one of which included untrained participants. [halperin-2022-rtf-accuracy-meta] [hackett-2017-erf-accuracy] [zourdos-2021-intraset-rir] [remmert-2023-rir-trained-untrained] [refalo-2024-bench-rir]
- Weak support for "novices are worse": a tendency toward better accuracy with experience in pre-set predictions [steele-2017-predict-failure], and novices rating a true 1RM squat lower than experienced lifters [zourdos-2016-rir-rpe-scale].
- Six weeks of practice did not improve absolute accuracy (9 trained men). [remmert-2023-rir-practice]

**RPE/RIR loading vs fixed %1RM**
- Meta-analysis in trained people (6 studies, RPE and velocity-based pooled): no significant 1RM difference vs percentage-based loading (MD 2.07 kg, 95% CI -0.32 to 4.46, p = 0.09). [hickmott-2022-autoregulation-meta]
- A second meta-analysis in athletes (8 studies, 166 subjects; APRE, RPE and velocity methods pooled) favoured autoregulation for maximal strength (effect size 0.64). [zhang-2021-autoregulation-meta]
- Systematic review (14 studies): all autoregulation protocols increased 1RM. [larsen-2021-autoregulation-review]
- Trials: 8 weeks, trained men, sets and reps matched: both methods worked, between-group differences non-significant, possibly a small strength edge for RPE [helms-2018-rpe-vs-percent]. 12 weeks, 31 trained men: RIR-based loading gained more (back squat +10.8% vs +7.1%) at a higher average intensity [graham-2021-rir-vs-fixed].

## Where evidence is weak
- Participants are mostly young, resistance-trained men; true beginners, older adults and women are under-represented. The two autoregulation trials have 21 and 31 participants and last 8-12 weeks.
- Exercises are mainly squat, bench press, leg press and a few machines, at 70-80% 1RM. Evidence for light loads and very high RIR is thin.
- Hypertrophy outcomes for RPE-based loading rest on a single trial. [hickmott-2022-autoregulation-meta] [helms-2018-rpe-vs-percent]
- The one-rep under-prediction is a group average; individual errors go both ways.
- No fetched study addresses what to do when RIR is missing.

## Recommended rule for the app
1. **Logged set of R reps at RIR r:** estimated reps to failure = R + r; feed that into the reps-to-%1RM model. This is the definition of the scale. [zourdos-2016-rir-rpe-scale]
2. **Do not correct for the average bias.** People have on average ~1 more rep than they report [halperin-2022-rtf-accuracy-meta], so using r as reported under-estimates capacity slightly and gives a load that is conservative on average (not guaranteed for an individual).
3. **Trust tiers:**
   - r = 0-3 and R + r <= 12: full weight. Expected error about 1 rep. [hackett-2017-erf-accuracy] [refalo-2024-bench-rir] [odgers-2021-rpe-velocity]
   - r >= 4: keep the logged value, but compute with r capped at 4 (a lower bound), flag low confidence, and allow at most one normal load increment from it. Error rises with distance from failure: about 1 rep at 4 RIR in moderate-rep sets at 80% 1RM [odgers-2021-rpe-velocity], more than 2 reps at 7-10 from failure [hackett-2017-erf-accuracy], and 3.65-5.15 reps at 3-5 RIR in ~16-rep sets [zourdos-2021-intraset-rir]. The cut-off of 4 and the one-increment cap are engineering choices.
   - R + r > 12: low confidence regardless of r. [halperin-2022-rtf-accuracy-meta] [zourdos-2021-intraset-rir]
   - When sets disagree, prefer the set taken closest to failure. [halperin-2022-rtf-accuracy-meta]
4. **Novices:** apply no numeric discount; the evidence does not show a reliable experience effect. As a conservative engineering choice (in line with the narrative advice in [helms-2016-rir-application]), for a user's first weeks keep the same tiers but require the rep target to be met as well before raising load.
5. **RIR not logged:** treat it as unknown, not as 0. Use R as a lower bound on reps to failure (never lowers a prior estimate), and progress on completed reps versus the target range only. This is entirely an engineering choice.
6. **Prescribing by RIR** (e.g. "8 reps, leave 2") gives strength gains comparable to fixed percentages (not shown to be worse); evidence is trained young men, mainly squat and bench press. [hickmott-2022-autoregulation-meta] [helms-2018-rpe-vs-percent] [graham-2021-rir-vs-fixed]
