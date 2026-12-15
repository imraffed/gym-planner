# Programming evidence notes (region: `programming`)

Scope: program-level variables the plan generator encodes (volume, frequency, load, rest,
effort, order, split, equipment type, exercise type, progression, circuits, minimum dose).
No substitution edges or muscle maps in this region (`edges` and `muscles` are empty).

Method: every entry was found with PubMed E-utilities (`esearch`) and its record fetched with
`efetch`. Authors, year, title, journal, DOI and every finding below come from the fetched
record/abstract only. Each quote in `candidates/programming.json` was checked as a contiguous
substring of the fetched abstract (both the XML and the `rettype=abstract&retmode=text`
output, whitespace-normalised). 43 citations, fetched 2026-12-15.

Caveat that applies throughout: the claims are limited to what the **abstracts** state. Where
a number commonly attributed to a paper is in its full text but not its abstract, it is not
used here and is listed under "Could not find".

Note on two quotes: the PubMed abstracts for `grgic-2018-rest-interval-strength` and
`singer-2024-rest-interval-hypertrophy` contain non-breaking / narrow spaces inside
expressions such as "> 2 min" and ">60 s". The JSON quotes reproduce those characters exactly
(U+00A0, U+2005). A checker that does not normalise Unicode whitespace on both sides must
compare bytes exactly.

---

## 1. Weekly set volume per muscle group

**Claim.** More weekly sets per muscle give more hypertrophy in a graded way, with
diminishing returns; about 10 weekly sets per muscle is a reasonable default target; about 4
is a defensible floor for a time-limited plan. Strength also rises with volume but flattens
much sooner.

| Evidence | Type | What the abstract says |
|---|---|---|
| `schoenfeld-2017-volume-dose-response` | meta-analysis (15 studies) | Weekly sets as a continuous variable: significant effect on muscle size (P = 0.002); each additional set associated with +0.37% gain. Higher vs lower within-study: significant. The three-level split (<5, 5-9, 10+ sets per muscle) showed only a **trend** (P = 0.074). |
| `pelland-2026-volume-frequency-dose-response` | meta-regression (67 studies, 2058 participants) | Size and strength both increase with volume; both best-fit models show diminishing returns, "considerably more pronounced" for strength. Counting indirect sets as half ("fractional") fitted best. |
| `bernardez-vazquez-2022-hypertrophy-umbrella` | umbrella review (14 meta-analyses) | States at least 10 sets per week per muscle group is optimal. |
| `currier-2026-acsm-position-stand` | position stand, overview of 137 systematic reviews | Hypertrophy enhanced by higher volumes (≥10 sets/wk); strength enhanced by 2-3 sets. |
| `krieger-2010-single-multiple-sets` | meta-analysis (8 studies) | Multiple sets per exercise give 40% greater hypertrophy effect sizes than one set; no significant difference between 2-3 and 4-6 sets per exercise. |
| `ralston-2017-weekly-set-volume-strength` | meta-analysis (9 studies) | Medium and high weekly sets per exercise beat low weekly sets for strength (effect size differences 0.15-0.18, i.e. small). |
| `baz-valle-2021-sets-volume-quantification` | systematic review (14 RCTs, trained subjects) | Counting sets taken to or near failure is an adequate volume measure when reps are between 6 and 20+. |
| `iversen-2021-time-efficient` | narrative review | Recommends a minimum of 4 weekly sets per muscle group. |

**Thin / mixed.**
- The "≥10 sets/week" figure is often attributed to Schoenfeld 2017, but in that abstract the
  10+ category was a non-significant trend. The firm statements of "≥10" come from the
  umbrella review and the 2026 ACSM position stand. Treat 10 as a sensible target, not a threshold.
- Very high volumes: the only fetched evidence is Pelland 2026 (gains keep rising, with
  diminishing returns). No abstract here gives an upper limit or a point of harm. The app
  should not claim an "optimal maximum".
- Ralston 2017 defines low/medium/high weekly sets only in the full text; the abstract gives
  no set numbers, so no numeric strength-volume threshold is encoded from it.
- "Fractional" counting (compound-lift sets count half for secondary muscles) is from one
  meta-regression that describes itself as exploring the dose response.

**Recommendation to encode.** Count hard sets per muscle per week. Hypertrophy target ~10
(range 8-12 direct sets), floor 4. Strength: 2-3 sets per main lift per session; do not chase
set count. Optionally count secondary-muscle sets at 0.5 (`pelland-2026-...`).

## 2. Training frequency per muscle

**Claim.** With weekly volume held equal, how often a muscle is trained makes little
difference to hypertrophy. Training a muscle or lift at least twice a week is a reasonable
default, mainly because it makes the weekly volume easier to fit and is associated with
better strength outcomes.

| Evidence | Type | What the abstract says |
|---|---|---|
| `schoenfeld-2019-frequency-hypertrophy` | meta-analysis (25 studies) | No significant difference between higher and lower frequency when volume is equated; frequency can be chosen by preference. |
| `schoenfeld-2016-frequency-hypertrophy` | meta-analysis (10 studies) | Inferred that major muscle groups should be trained at least twice a week; 3 vs 2 undetermined. |
| `grgic-2018-frequency-strength` | meta-analysis (22 studies) | Strength effect sizes rise with frequency (0.74, 0.82, 0.93, 1.08 for 1, 2, 3, 4+ per week), but no significant effect when volume is equated. |
| `pelland-2026-volume-frequency-dose-response` | meta-regression | Frequency effect on hypertrophy compatible with negligible; strength gains increase with frequency, with diminishing returns. |
| `currier-2026-acsm-position-stand` | position stand | Strength enhanced by ≥2 sessions/wk. |
| `currier-2023-prescription-network` | network meta-analysis (178 strength, 119 hypertrophy studies) | Highest-ranked: higher-load multiset thrice-weekly for strength, higher-load multiset twice-weekly for hypertrophy; many prescriptions similar. |
| `garber-2011-acsm-exercise-quantity` | position stand | Resistance exercise for each major muscle group on 2-3 d/wk. |

**Thin / mixed.** The 2016 and 2019 meta-analyses by the same group disagree in emphasis
(2016: twice beats once; 2019, with more studies: no meaningful effect when volume is equated).
The newer, larger analysis should carry more weight. Most frequency studies for strength were
in untrained participants (`grgic-2018-frequency-strength`).

**Recommendation to encode.** Default each muscle group to 2 sessions/week where the
schedule allows; accept 1/week when the user's days force it, and say volume matters more.

## 3. Load and repetition ranges by goal

**Claim.** Heavy loads are better for maximal strength. Hypertrophy is similar across a wide
range of loads when sets are taken to or near failure. High-repetition light-load work is the
position-stand prescription for local muscular endurance.

| Evidence | Type | What the abstract says |
|---|---|---|
| `schoenfeld-2017-low-high-load` | meta-analysis (21 studies, all sets to failure) | 1RM gains greater with high load (>60% 1RM); hypertrophy similar. |
| `lopez-2021-load-network` | network meta-analysis (28 studies, 747 adults, sets to failure) | Hypertrophy not different between low (>15RM), moderate (9-15RM), high (≤8RM); strength better with high and moderate than low; high vs moderate non-significant (P = 0.068). |
| `currier-2023-prescription-network` | network meta-analysis | Higher-load (>80% 1RM) prescriptions maximised strength; all prescriptions comparably promoted hypertrophy. |
| `currier-2026-acsm-position-stand` | position stand | Strength enhanced by heavier loads (≥80% 1RM). |
| `acsm-2009-progression-models` | position stand | Novices 8-12RM; strength emphasis 1-6RM for intermediate/advanced; hypertrophy emphasis 6-12RM; endurance 40-60% 1RM for >15 reps. |
| `schoenfeld-2021-repetition-continuum` | narrative review | The repetition continuum is not fully supported; adaptations occur across a wide spectrum of loading zones. |
| `iversen-2021-time-efficient` | narrative review | 6-15RM; 15-40 reps usable if taken to volitional failure. |

**Thin / mixed.** The load-comparison meta-analyses only included studies where sets went to
failure, so "any load works for hypertrophy" is conditional on hard sets. No fetched abstract
gives a meta-analytic result for local muscular endurance outcomes by load; the endurance
row rests on the 2009 position stand. No NSCA position stand on general adult loading was
found in PubMed (see "Could not find").

**Recommendation to encode.** Strength: heavy, low reps. Hypertrophy: default 6-12, allow
up to ~20 where load is limited (light dumbbells, bodyweight) provided sets are near failure.
Endurance: 15+ reps.

## 4. Rest between sets

**Claim.** Longer rests support strength; for hypertrophy, more than 60 seconds is slightly
better and there is no detected benefit beyond about 90 seconds; short rests are the
position-stand prescription for endurance.

| Evidence | Type | What the abstract says |
|---|---|---|
| `grgic-2018-rest-interval-strength` | systematic review (23 studies, 491 participants) | Strength gains occur even with <60 s; >2 min appears needed to maximise gains in trained people; 60-120 s sufficient in untrained. |
| `singer-2024-rest-interval-hypertrophy` | systematic review with Bayesian meta-analysis (9 studies) | Small hypertrophy benefit for >60 s; no appreciable difference when resting >90 s; estimates overlap substantially. |
| `grgic-2017-rest-interval-hypertrophy` | systematic review (6 studies) | Both short (≤60 s) and long rests can be useful; possible advantage for long rests in trained people; few studies. |
| `acsm-2009-progression-models` | position stand | 3-5 min for heavy strength loading; 1-2 min for hypertrophy; <90 s for endurance. |
| `de-salles-2009-rest-interval` | narrative review (35 studies) | 3-5 min allowed more repetitions and produced greater strength; 20 s to 1 min rests indirectly supported endurance. |

**Thin / mixed.** The hypertrophy difference is small with wide credible intervals. De Salles
2009 suggested 30-60 s for hypertrophy on the basis of acute growth-hormone responses; the
later reviews do not support preferring short rests, so that part is not encoded. Evidence
for endurance rest length is indirect.

**Recommendation to encode.** Strength 180 s (120 s acceptable for beginners), hypertrophy
90-120 s, endurance 45-60 s, general 60-120 s. Shorter rests are a legitimate time-saving
option for hypertrophy with a small expected cost.

## 5. Proximity to failure and reps in reserve (RIR)

**Claim.** Training to failure is not necessary for strength or size. Strength gains are
similar across a wide range of RIR; hypertrophy tends to be better when sets end closer to
failure. RIR is a practical but imperfect self-rating.

| Evidence | Type | What the abstract says |
|---|---|---|
| `grgic-2022-failure-nonfailure` | meta-analysis (15 studies, young adults) | No significant difference for strength or hypertrophy; failure not required, not detrimental. |
| `refalo-2023-proximity-failure` | meta-analysis | Trivial advantage for "set failure" under any definition (ES 0.19, p = 0.045); no advantage for momentary muscular failure specifically. |
| `robinson-2024-proximity-failure-dose-response` | exploratory meta-regression | Strength similar across a wide RIR range; hypertrophy improves closer to failure. RIR was **estimated** from study descriptions; authors urge caution. |
| `currier-2026-acsm-position-stand` | position stand | Training to momentary muscle fatigue did not consistently impact outcomes. |
| `zourdos-2016-rir-rpe-scale` | single-session comparison, 29 squatters (labelled `cohort` in JSON; not longitudinal) | RIR-based RPE (RPE 10 = 0 RIR, 9 = 1 RIR) inversely related to bar velocity; described as a practical way to regulate load. |
| `halperin-2022-predicting-repetitions-failure` | scoping review with exploratory meta-analysis | People underpredict reps to failure by 0.95 reps on average; high heterogeneity; training status did not matter; more accurate near failure and with ≤12-rep sets. |
| `zourdos-2021-rir-accuracy` | single-session study, 25 trained men (labelled `cohort`) | Error about 2 reps at a called 1 RIR, about 5 reps at a called 5 RIR, in ~16-rep squat sets. |

**Thin / mixed.** No longitudinal trial in this set shows that prescribing by RIR produces
better outcomes than other methods; the RIR evidence is about validity/accuracy of the rating.
The specific RIR targets in the table at the end are convention informed by these findings.
The RIR accuracy studies are squat-heavy and mostly in men.

**Recommendation to encode.** Express effort as RIR. Hypertrophy and endurance sets 0-2 RIR;
strength and general sets 1-3 RIR. Tell users their estimate is likely off by a rep or so and
is less reliable in long sets, so high-rep sets should finish close to failure.

## 6. Exercise order

**Claim.** Whatever is done first in a session gains the most strength. Order does not
measurably change hypertrophy.

- `nunes-2021-exercise-order` (meta-analysis, 11 studies): multi-joint strength favoured by
  multi-joint-first (ES 0.32), single-joint strength by single-joint-first; no order effect
  on hypertrophy (ES 0.03, p = 0.862).
- `currier-2026-acsm-position-stand`: strength enhanced when the lift is at the beginning of sessions.
- `acsm-2009-progression-models`: recommends large before small, multi-joint before single-joint.
- `bernardez-vazquez-2022-hypertrophy-umbrella`: exercise order appears not to directly influence muscle gain.

**Recommendation to encode.** Put the user's priority lifts first; default to multi-joint
before single-joint. Reordering because a machine is taken costs little for hypertrophy.

## 7. Splits (full body, upper/lower, push/pull/legs)

**Claim.** With weekly volume equated, split and full-body routines give similar strength
and hypertrophy. A split is a way of distributing weekly sets and frequency, not an
independent driver of results.

- `ramos-campo-2024-split-full-body` (meta-analysis, 14 studies, 392 subjects): no significant
  difference in bench press or lower-limb strength, elbow flexor/extensor or vastus lateralis
  size, or lean mass.
- Supported indirectly by the frequency findings in section 2.

**Thin.** No fetched study compares named popular splits (upper/lower 4x vs push/pull/legs)
head to head; the meta-analysis groups them as "split" vs "full body". That these splits are
interchangeable for equal volume is an inference from this meta-analysis plus the
volume-equated frequency evidence. The app should say so.

**Recommendation to encode.** Choose the split from days per week (e.g. 2-3 days full body,
4 days upper/lower, more days push/pull/legs) as a scheduling **convention**, and check
weekly sets and ≥2x/week exposure per muscle rather than the split name.

## 8. Machines vs free weights

**Claim.** Hypertrophy is the same with machines or free weights. Strength gains are
specific to the equipment trained on, and equal on a neutral test.

- `haugen-2023-free-weight-machine` (meta-analysis, 13 studies, 1016 participants):
  free-weight-tested strength favoured free-weight training (SMD -0.210); machine-tested
  strength tended to favour machines (p = 0.064); no difference in direct comparison for
  dynamic strength, isometric strength, jump, or hypertrophy.
- `heidel-2022-machines-free-weights` (meta-analysis): same pattern; no hypertrophy
  difference (ES -0.01); similar strength on a neutral device.
- `currier-2026-acsm-position-stand`: equipment type did not consistently impact outcomes.

**Thin.** Only 5 studies contributed hypertrophy outcomes in Haugen 2023. These are
whole-program comparisons, not evidence about any specific machine-for-barbell swap.

**Recommendation to encode.** Treat machine and free-weight versions of a movement as
equivalent for hypertrophy. For users with a strength goal on a specific lift, warn that
swapping away from that lift costs lift-specific strength.

## 9. Multi-joint vs single-joint, variety, range of motion

**Claims and evidence.**
- Multi-joint and single-joint work produced similar elbow-flexor size and strength in
  untrained men (`gentil-2015-single-multi-joint`, RCT, n = 29, lat pulldown vs curl, 10 weeks).
- Adding single-joint arm work to a multi-joint program gave no extra arm size or strength in
  trained men (`de-franca-2015-single-joint-added`, RCT, n = 20, 8 weeks).
- `currier-2026-acsm-position-stand`: exercise complexity did not consistently impact outcomes.
- Variety: some systematic variation may help regional hypertrophy and dynamic strength;
  excessive random rotation may compromise gains (`kassiano-2022-exercise-variation`,
  systematic review, 8 studies, all young men).
- Range of motion: full ROM beats partial for strength (ES 0.56) and lower-limb hypertrophy
  (ES 0.88) (`pallares-2021-range-of-motion`, meta-analysis, 16 studies); upper-limb evidence
  limited and conflicting (`schoenfeld-2020-range-of-motion`, 6 studies).
- Long muscle lengths: full ROM or partials in the lengthened (initial) part of the range
  out-grew partials in the shortened part for several muscles
  (`kassiano-2023-rom-hypertrophy`, systematic review, 11 studies).

**Thin / mixed.** The two multi- vs single-joint trials are small, short, arms only, and
measured arm circumference or ultrasound muscle thickness; they do not show that compound lifts fully
train every secondary muscle. No meta-analysis of single- vs multi-joint hypertrophy was
found. The long-length evidence is a systematic review without pooled meta-analysis and is
muscle-specific (one triceps result favoured mid-range partials).

**Recommendation to encode.** Build each session around multi-joint lifts; add single-joint
work as optional volume for target muscles, first to drop when time is short. Keep exercise
selection stable for a block (do not reshuffle every session); substitutions forced by
equipment are fine. Cue full range of motion; where a choice exists prefer the variant that
loads the stretched position, flagged as modest evidence.

## 10. Progression, safety and beginner guidance

**Claims and evidence.**
- Progressive overload is needed for continued adaptation; when the current load can be done
  for one to two reps over the target, increase it by 2-10% (`acsm-2009-progression-models`).
- Adding reps at a fixed load works about as well as adding load: trained lifters, 8 weeks
  (`plotkin-2022-load-repetition-progression`, RCT); untrained, 10 weeks, within-subject
  (`chaves-2024-overload-progression`, RCT, n = 39).
- Periodization and set structure did not consistently impact outcomes
  (`currier-2026-acsm-position-stand`); periodization type appears not to directly influence
  muscle gain (`bernardez-vazquez-2022-hypertrophy-umbrella`).
- Healthy adults: resistance exercise for each major muscle group 2-3 d/wk; gradual
  progression of intensity and volume may reduce risk; less than the recommended amount still
  benefits; medical consultation useful when clinically indicated but not as universal
  screening (`garber-2011-acsm-exercise-quantity`).
- Novices: 8-12RM loads, 2-3 d/wk (`acsm-2009-progression-models`).
- Older adults: resistance training is supported as an intervention against loss of strength,
  mass and function (`fragala-2019-older-adults`, NSCA position statement).
- Injury rates in weight-training sports appear relatively low compared with common team
  sports; shoulder, lower back, knee, elbow, wrist/hand most common sites
  (`keogh-2017-injury-epidemiology`, systematic review, mostly retrospective studies).

**Thin / mixed.** The Fragala abstract is a general statement; its specific dosing for older
adults is in the full text and is not encoded. Keogh 2017 covers competitive weight-training
sports, not recreational gym users, so it supports only a general "relatively low injury
rate" statement. No fetched abstract gives a load-jump rule per equipment type; "smallest
available increment" is practical convention.

**Recommendation to encode.** Double progression: work within the rep range, add reps until
the top of the range is reached on all sets at the target RIR, then add the smallest
available load (the 2-10% rule) and return to the bottom of the range. Where load cannot be
added (fixed dumbbells, bodyweight), progress reps. Beginners start at 8-12 reps, 2-3 days
per week, with a conservative RIR. Show a general "see a clinician if you have symptoms or a
condition" note rather than gating everyone.

## 11. Circuit-style resistance training (brief)

- `ramos-campo-2021-circuit-training` (meta-analysis, 45 studies): circuit training increased
  muscle mass (1.9%), decreased fat mass (4.3%), improved VO2max (6.3%), and increased upper-
  and lower-limb strength; low/moderate intensities and short rests were associated with
  larger fat-mass change.
- `iversen-2021-time-efficient`: supersets, drop sets and rest-pause roughly halve training
  time while maintaining volume, probably better for hypertrophy than strength, with limited
  longitudinal data.

**Thin.** The circuit meta-analysis compares circuit training with its own baseline and with
control groups, not with traditional set-rest-set training, so it does not show
circuits are as good as conventional training for strength or size. No evidence specific to
"HIIT-style" resistance classes was fetched.

**Recommendation to encode.** Offer circuits/supersets as a time-saving format for general
fitness and hypertrophy goals; do not offer them as the default for a strength goal.

## 12. Minimum effective dose (short on time, sparse gyms)

- `iversen-2021-time-efficient` (narrative review): prioritise bilateral multi-joint
  exercises; at minimum one leg-press-type movement (e.g. squat), one upper-body pull, one
  upper-body push; machines or free weights by availability and preference; minimum 4 weekly
  sets per muscle group at 6-15RM; restrict warm-up to exercise-specific warm-up sets.
- `androulakis-korakakis-2020-minimum-dose` (meta-analysis, 6 studies, trained men): one set
  of 6-12 reps at about 70-85% 1RM, 2-3 times per week, taken to failure, produced
  significant but suboptimal squat and bench 1RM gains over 8-12 weeks.
- `de-franca-2015-single-joint-added`: multi-joint-only training is a time-efficient option.
- `garber-2011-acsm-exercise-quantity`: less than the recommended amount still benefits.

**Thin.** Iversen 2021 is a narrative review; the "4 weekly sets" floor is the authors'
recommendation. The single-set evidence is in trained men, squat and bench press only.

**Recommendation to encode.** A "minimal" plan: one squat/leg-press pattern, one push, one
pull per session, 2-3 hard sets each, 2 sessions/week (≈4-6 weekly sets per major muscle).
Label it as enough to progress, slower than the full plan.

---

## Encodable defaults

Legend: **E** = number stated in a fetched abstract; **E~** = consistent with the evidence
but the exact value is a choice inside an evidenced range; **C** = convention / product
choice, not directly evidenced by anything fetched.

| Goal | Sets per exercise | Rep range | Rest (s) | RIR target | Weekly sets per muscle |
|---|---|---|---|---|---|
| Strength | 3 (2-3) **E** `currier-2026-acsm-position-stand` | 3-6 **E~** heavy loads ≥80% 1RM / ≤8RM / 1-6RM emphasis: `currier-2026-acsm-position-stand`, `lopez-2021-load-network`, `acsm-2009-progression-models`. The lower bound of 3 (rather than 1) is **C**. | 180 **E** (3-5 min; >2 min for trained) `acsm-2009-progression-models`, `grgic-2018-rest-interval-strength`; 120 for beginners **E~** (60-120 s sufficient if untrained) | 1-3 **C**, informed by `robinson-2024-proximity-failure-dose-response`, `grgic-2022-failure-nonfailure` (failure not needed for strength) | 6-10 per main lift/muscle **C**. Evidence only says more than "low" helps and returns diminish fast: `ralston-2017-weekly-set-volume-strength`, `pelland-2026-volume-frequency-dose-response` |
| Hypertrophy | 3 (2-4) **E~** multiple > single, 2-3 vs 4-6 not different: `krieger-2010-single-multiple-sets` | 6-12 default **E** `acsm-2009-progression-models`; up to ~20 allowed when sets are near failure **E** `baz-valle-2021-sets-volume-quantification`, `lopez-2021-load-network`, `schoenfeld-2017-low-high-load` | 90-120 **E~** (>60 s small benefit, none detected beyond 90 s) `singer-2024-rest-interval-hypertrophy`; 1-2 min `acsm-2009-progression-models` | 0-2 **C**, informed by `robinson-2024-proximity-failure-dose-response`, `refalo-2023-proximity-failure` | target ≥10 **E** `currier-2026-acsm-position-stand`, `bernardez-vazquez-2022-hypertrophy-umbrella` (trend only in `schoenfeld-2017-volume-dose-response`); floor 4 **E** (narrative) `iversen-2021-time-efficient`; an upper cap (e.g. 20) would be **C** |
| Endurance | 2-3 **C** | 15-20+ **E** (>15 reps at 40-60% 1RM) `acsm-2009-progression-models` | 45-60 **E~** (<90 s) `acsm-2009-progression-models`; indirect support `de-salles-2009-rest-interval` | 0-2 **C**; light-load sets need to be near failure to count: `baz-valle-2021-sets-volume-quantification`, `iversen-2021-time-efficient` | 6-10 **C** (no fetched evidence on weekly volume for endurance outcomes) |
| General | 2-3 **E~** `currier-2026-acsm-position-stand`, `krieger-2010-single-multiple-sets` | 8-12 **E** (novice recommendation) `acsm-2009-progression-models`; within 6-15RM `iversen-2021-time-efficient` | 60-120 **E~** (sufficient for untrained) `grgic-2018-rest-interval-strength` | 2-3 **C** (failure not required: `grgic-2022-failure-nonfailure`; self-ratings err by about a rep: `halperin-2022-predicting-repetitions-failure`) | 6-10 **C**, bounded below by floor 4 `iversen-2021-time-efficient` and above by the hypertrophy target of 10 |

Cross-goal defaults:

| Setting | Value | Status | Citations |
|---|---|---|---|
| Sessions per muscle per week | 2 where schedule allows; 1 acceptable if volume is kept | **E~** | `schoenfeld-2019-frequency-hypertrophy`, `grgic-2018-frequency-strength`, `currier-2026-acsm-position-stand`, `garber-2011-acsm-exercise-quantity` |
| Training days per week (beginner) | 2-3 | **E** | `acsm-2009-progression-models`, `garber-2011-acsm-exercise-quantity` |
| Split chosen from days/week | full body ≤3 days, upper/lower 4, PPL 5-6 | **C** (splits equivalent at equal volume: `ramos-campo-2024-split-full-body`) | |
| Exercise order | priority/multi-joint first | **E** | `nunes-2021-exercise-order`, `currier-2026-acsm-position-stand`, `acsm-2009-progression-models` |
| Load increase step | 2-10% once 1-2 reps over target | **E** | `acsm-2009-progression-models` |
| Rep-first (double) progression | add reps, then load | **E~** (both work; the combined scheme is **C**) | `plotkin-2022-load-repetition-progression`, `chaves-2024-overload-progression` |
| Machine vs free weight swap | equivalent for hypertrophy; strength is equipment-specific | **E** | `haugen-2023-free-weight-machine`, `heidel-2022-machines-free-weights` |
| Secondary-muscle set credit | 0.5 set | **E~** (one meta-regression) | `pelland-2026-volume-frequency-dose-response` |
| Minimal plan | squat/leg press + push + pull, ≥4 weekly sets per muscle | **E** (narrative review) | `iversen-2021-time-efficient`, `androulakis-korakakis-2020-minimum-dose` |

---

## Could not find (via PubMed abstracts)

- An NSCA position stand on resistance training prescription for healthy adults in general.
  Searches returned only the older-adults statement (`fragala-2019-older-adults`) and a youth
  statement (PMID 19620931, not used). ACSM 2009 and its 2026 update fill this role.
- A meta-analysis of partial vs full range of motion that isolates long-muscle-length
  partials (a "Wolf" ROM meta-analysis was searched for and not returned by PubMed).
- A meta-analysis of single-joint vs multi-joint exercise for hypertrophy.
- Trials or reviews fixing an upper limit for weekly sets, or directly testing very high
  volumes; a search for a 16/24/32-set trial returned nothing.
- Head-to-head trials of named splits (upper/lower vs push/pull/legs).
- Evidence comparing circuit or HIIT-style resistance sessions with conventional
  set-and-rest training for strength or hypertrophy.
- Weekly volume or sets-per-exercise evidence specific to local muscular endurance outcomes.
- A longitudinal trial showing RIR-based prescription improves outcomes versus other
  load-setting methods.
- The numeric low/medium/high weekly-set categories of Ralston 2017 (not in the abstract).
- Specific sets/reps/load dosing for older adults (in Fragala 2019 full text, not the abstract).

Fetched but not used as citations (redundant or off-target): PMIDs 30076500, 30236847,
33555822, 22292516, 33312273, 28497285, 33239350, 35165946 (a letter with no abstract).
