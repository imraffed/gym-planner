# Rep ranges, loading zones and proximity to failure by goal

All sources were fetched from PubMed on 2026-12-15 (two also read in open full text). Evidence types: five meta-analyses, one exploratory meta-regression, one narrative review, one position stand, one small validation study.

## Findings

**Load and hypertrophy**
- With sets taken to failure, muscle growth is similar with light and heavy loads: at or below 60% 1RM versus above it (21 studies), and across >15RM, 9-15RM and <=8RM (28 studies, 747 adults). [schoenfeld-2017-load-meta] [lopez-2021-load-network-meta]
- A larger network meta-analysis of randomised trials found all prescriptions comparably effective for growth; multiple sets ranked highest. [currier-2023-prescription-network-meta]
- A narrative review puts the lower bound at about 30% 1RM and concludes there is no ideal hypertrophy zone, while arguing moderate loads are the most time-efficient and less uncomfortable than very light ones. [schoenfeld-2021-repetition-continuum]

**Load and strength**
- 1RM strength gains are greater with heavier loads: high and moderate loads both beat low loads, and high versus moderate was not significant (P = 0.068). [lopez-2021-load-network-meta] [schoenfeld-2017-load-meta]
- Prescriptions above 80% 1RM maximised strength in the largest analysis (178 studies). [currier-2023-prescription-network-meta]
- The advantage is specific to dynamic 1RM tests; isometric strength did not differ by load. [schoenfeld-2017-load-meta] [schoenfeld-2021-repetition-continuum]
- The ACSM position stand recommends 8-12RM for novices and an eventual emphasis on 1-6RM for experienced lifters. [acsm-2009-progression-models]

**Local muscular endurance**
- The conventional recommendation is 40-60% 1RM for more than 15 reps with rests under 90 s. [acsm-2009-progression-models]
- The supporting evidence is weak. The 2021 review concludes a load-specific effect "remains equivocal": any benefit of light loads appears mainly in absolute endurance tests and the lower body, and results change depending on whether the test load is set from pre- or post-training 1RM. [schoenfeld-2021-repetition-continuum]

**Proximity to failure**
- Training to failure is not required for strength (ES -0.09) or hypertrophy (ES 0.22, not significant). Where volume was not equated, strength favoured stopping short. In trained lifters, hypertrophy slightly favoured failure (ES 0.15). [grgic-2022-failure-nonfailure-meta]
- For hypertrophy, momentary failure showed no advantage over non-failure (ES 0.12); a broader definition of failure showed a trivial one (ES 0.19). The authors suggest ending most sets close to failure. [refalo-2023-proximity-failure-hypertrophy]
- A dose-response meta-regression found strength gains similar across a wide range of reps in reserve (RIR), while growth increased as sets ended closer to failure. [robinson-2024-rir-dose-response]
- RIR maps to an effort scale (RPE 10 = 0 RIR, RPE 9 = 1 RIR), which correlated inversely with bar speed in the squat. [zourdos-2016-rir-rpe-scale]

## Where evidence is weak

- **No source fetched states a numeric RIR target.** The papers give direction only (hypertrophy: closer to failure; strength: RIR matters little). Every RIR number below is an engineering choice.
- Load-independent hypertrophy was established with sets to failure. [schoenfeld-2017-load-meta] [lopez-2021-load-network-meta] Assuming it holds at 1-3 RIR with light loads is an extrapolation, so light-load sets should end nearer failure.
- The RIR meta-regression is exploratory and estimated RIR from study descriptions; its authors say the exact relationship is unclear. [robinson-2024-rir-dose-response]
- Failure-versus-non-failure trials are all in young adults. [grgic-2022-failure-nonfailure-meta]
- Muscular endurance: few studies, few in women, inconsistent test methods. [schoenfeld-2021-repetition-continuum]
- The ACSM stand is a 2009 consensus document, partly contradicted by later meta-analyses.
- The RIR scale study is small (n=29) and squat-only; it does not show beginners estimate RIR accurately. [zourdos-2016-rir-rpe-scale]
- No source fetched gives a reps-to-%1RM table; this note does not supply one.

## Recommended rule for the app

| Goal | Default reps | Loading zone | Default RIR | Allowed RIR |
|---|---|---|---|---|
| Strength | 3-6 | >80% 1RM where a 1RM estimate exists | 2 | 1-3 |
| Hypertrophy | 6-12 | moderate; any load >= ~30% 1RM is acceptable | 1 | 0-2 |
| Endurance | 15-20 | 40-60% 1RM, rest <90 s | 1 | 0-2 |
| General fitness | 8-12 | moderate (8-12RM) | 2 | 1-3 |

Precedence: the rep range plus RIR target decide the weight; the %1RM column is the zone as the sources describe it and is a cross-check only. No fetched source converts reps and RIR to %1RM, so the three can disagree (for example 15-20 reps at 1 RIR may sit above 60% 1RM).

What backs each number:
- **Strength, 3-6 reps, >80% 1RM:** the >80% threshold is from [currier-2023-prescription-network-meta]; heavy-load emphasis of 1-6RM from [acsm-2009-progression-models]; high load defined as <=8RM in [lopez-2021-load-network-meta]. The floor of 3 reps is an engineering choice to avoid near-maximal singles and doubles in a consumer app. Plain language: "Heavier weights for fewer reps build maximal strength best. You do not need to grind to failure."
- **Strength RIR 2:** engineering choice. Direction from [robinson-2024-rir-dose-response] and [grgic-2022-failure-nonfailure-meta] (strength does not depend on reaching failure).
- **Hypertrophy, 6-12 reps:** range from [acsm-2009-progression-models]; chosen for time-efficiency, not superiority [schoenfeld-2021-repetition-continuum]. The app may let users choose lower or higher rep targets (loads down to about 30% 1RM) without a penalty message, since growth is similar across loads. [schoenfeld-2017-load-meta] [lopez-2021-load-network-meta] Plain language: "Muscle grows across a wide range of weights as long as sets are hard. This range is simply the most time-efficient."
- **Hypertrophy RIR 1:** engineering choice. Direction from [robinson-2024-rir-dose-response] and [refalo-2023-proximity-failure-hypertrophy] (close to failure, failure itself optional). Suggest allowing 0 RIR mainly on the last set of machine or single-joint exercises, following the practical advice in the Refalo full text.
- **Endurance, 15-20 reps, 40-60% 1RM, rest <90 s:** from [acsm-2009-progression-models]; the cap of 20 is an engineering choice. Plain language: "Lighter weights, more reps and short rests are the usual endurance recipe, though evidence that high reps specifically build muscular endurance is limited." [schoenfeld-2021-repetition-continuum]
- **Endurance RIR 1:** engineering choice, set low because light-load findings come from to-failure protocols.
- **General fitness, 8-12 reps:** the ACSM novice recommendation. [acsm-2009-progression-models] Plain language: "A moderate weight for 8-12 reps builds strength and muscle together and is the standard starting point. Stop with a couple of reps left." **RIR 2** is an engineering choice favouring technique and adherence; failure is not needed. [grgic-2022-failure-nonfailure-meta]
