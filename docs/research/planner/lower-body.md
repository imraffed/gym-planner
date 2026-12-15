# Lower body: evidence notes

Region: every exercise whose movement pattern is squat, lunge, hip_hinge, hip_extension,
knee_extension, knee_flexion, hip_abduction, hip_adduction or plantar_flexion (50 exercises).
Machine-checkable data: `candidates/lower-body.json` (55 citations, 245 edges, 46 muscle scopes).

Method: PubMed E-utilities (esearch, then efetch of the abstract in text and XML). Authors, year,
title, journal and DOI were copied from the fetched XML by script. Every quote was checked by script
to be a contiguous substring of the fetched abstract in both renderings. Nothing below is from memory;
where the abstract did not state something, the claim was dropped or reworded.

Reading the `evidence` field on edges: `trial` and `emg` are used only when the cited study compared
those two exercises (or a named close equivalent, stated in the rationale). Everything else is
`joint_action` and says "no head-to-head trial" in the rationale. EMG shows activation, not growth.

## 1. Squat pattern (quads, glutes; adductors secondary)

| Claim | Evidence | Citation |
|---|---|---|
| Squat training grows the knee extensors, adductors and gluteus maximus, more with full than half depth; rectus femoris and hamstrings did not grow | RCT, MRI, n=17 | `kubo-2019-squat-depth` |
| Squat vs hip thrust: similar gluteal growth; squat grew quadriceps and adductors more | RCT, MRI, untrained | `plotkin-2023-hip-thrust-squat` |
| Squat vs leg press: squat transferred more to squat strength; both improved functional outcomes | RCT, 10 wk | `rossi-2018-squat-leg-press` |
| Squat has higher quadriceps and hamstring EMG than leg press; leg-press foot height did not change knee forces | EMG / biomechanics | `escamilla-2001-squat-leg-press` |
| Lunge vs inclined leg press: comparable RF and VL thickness gains | within-subject RCT, n=8 | `amanuma-2025-lunge-leg-press` |
| Front vs back squat: similar overall recruitment; less knee moment and trunk lean in front squat | EMG / biomechanics | `gullett-2009-front-back-squat`, `yavuz-2015-front-squat-emg` |
| Free-weight squat has higher EMG than Smith squat in some muscles | EMG, n=6 | `schwanbeck-2009-smith-squat-emg` |
| Free weights vs machines: no difference in hypertrophy; strength is modality-specific | meta-analysis; RCT | `haugen-2023-free-weight-machine`, `schwanbeck-2020-free-weights-machines` |
| Belt squat: lower gluteus maximus EMG than back squat | EMG | `evans-2019-belt-squat-emg` |
| Hack squat: lower trunk muscle EMG than back squat despite higher loads | EMG (trunk only) | `clark-2019-hack-squat-emg` |
| Goblet squat: more quadriceps EMG than landmine squat | EMG | `collins-2021-goblet-squat-emg` |
| Adductor magnus is largely a hip extensor; squat and deadlift load it | anatomy; modelling | `jeno-2026-adductor-magnus-anatomy`, `collings-2026-adductor-forces` |

Thin or mixed:
- Rossi 2018 is cited for strength transfer only. Its abstract reports no per-muscle hypertrophy, so
  it is not used for a growth claim.
- Schwanbeck 2020 compared free weights with machines in general. The abstract does not say which
  machines, so it is used only as modality-level support.
- The Smith vs free-weight EMG study had six participants.
- Plotkin 2023 is cited from the journal record (PMID 37877099). PubMed also lists a 2026 correction
  (PMID 43017308) whose abstract gives no detail; worth a look before relying on exact numbers.

Not found: any study of the pendulum squat; lower-limb (quadriceps, glute) EMG or growth data for the
hack squat; leg-press foot-position effects on muscle growth. Edges to and from the hack squat and
pendulum squat rest on shared joint action only.

## 2. Lunge / single-leg pattern

| Claim | Evidence | Citation |
|---|---|---|
| Step-ups show the highest gluteus maximus EMG; lunges and split squats are also "very high" | EMG systematic review | `neto-2020-glute-emg` |
| Unilateral vs bilateral training: no hypertrophy difference; strength is specific | meta-analysis (9 studies, "limited literature") | `kassiano-2025-unilateral-bilateral` |
| Rear-foot-elevated split squat vs back squat: similar strength gains | RCT, 5 wk, n=18 | `speirs-2016-split-squat` |
| Lateral step-up and lunge reach strengthening-level vastus medialis EMG at bodyweight | EMG | `ekstrom-2007-core-hip-emg` |
| Single-limb squat and deadlift give high gluteus maximus and medius EMG | EMG | `distefano-2009-gluteal-emg` |

Thin: no hypertrophy trial of the Bulgarian split squat, step-up or reverse lunge specifically. The
only lunge growth data is Amanuma 2025 (eight untrained women). Lunge-family swaps are joint-action
edges backed by the EMG review and the unilateral/bilateral meta-analysis.

## 3. Hip hinge (glutes, hamstrings, lower back)

| Claim | Evidence | Citation |
|---|---|---|
| Across deadlift variants, erector spinae and quadriceps EMG exceed gluteus maximus and biceps femoris; in the RDL the hamstrings exceed the erector spinae | EMG systematic review | `martin-fuentes-2020-deadlift-emg` |
| Trap (hex) bar vs straight bar: more vastus lateralis, less biceps femoris and erector spinae EMG | EMG | `camara-2016-hex-bar-emg`, `andersen-2018-deadlift-variants-emg` |
| Trap bar lowers lumbar and hip moments and raises the knee moment | biomechanics | `swinton-2011-hex-bar-deadlift` |
| RDL and 45° back extension beat the seated back extension machine for gluteus maximus EMG; erector spinae EMG equal across all three; back extension highest for biceps femoris | EMG crossover | `andersen-2021-hip-extension-emg` |
| Hamstring EMG highest in RDL and glute-ham raise (vs leg curl, good morning) | EMG | `mcallister-2014-hamstring-emg` |
| Cable pull-through: lower lumbar extensor and hamstring EMG than RDL | EMG | `dicus-2023-hinge-emg` |
| Kettlebell swing: hip-hinge pattern with substantial glute and low-back activation; swing and RDL both semitendinosus-biased with very high hamstring EMG | EMG / biomechanics | `mcgill-2012-kettlebell-swing`, `zebis-2013-hamstring-emg` |
| Kettlebell swing training raised half-squat 1RM and jump height | RCT, 6 wk (no hypertrophy measure) | `lake-2012-kettlebell-training` |
| Dumbbell single-leg RDL: very high gluteus maximus and biceps femoris EMG | EMG | `mo-2023-single-leg-rdl` |

Thin or mixed:
- No longitudinal hypertrophy trial was found comparing any two hinge exercises (deadlift vs trap bar,
  RDL vs good morning, RDL vs back extension). Every hinge edge is EMG or joint action.
- The Dicus 2023 abstract reports no glute result for pull-through vs RDL; the edge says only what was lower.
- Tsaklis 2015 rated the deadlift and kettlebell swing "low intensity" for the hamstrings in track and field athletes,
  whereas Zebis 2013 reported very high hamstring EMG for the swing. Mixed; loads differed.
- Erector spinae as a prime mover rests on EMG (Andersen 2021, Martín-Fuentes 2020). The StatPearls
  "Anatomy, Back, Muscles" abstract does not state the joint action, so it was not used.

Not found: good morning vs anything beyond the one EMG study; a trial of the back extension machine.

## 4. Hip extension, glute focus

| Claim | Evidence | Citation |
|---|---|---|
| Many hip-extension exercises (hip thrust, squats, leg press, kneeling hip extension) grow the gluteus maximus | systematic review + meta-analysis | `krause-neto-2025-glute-hypertrophy` |
| Hip thrust has higher gluteus maximus and biceps femoris EMG than back squat | EMG | `contreras-2015-hip-thrust-emg` |
| ...but growth was similar in the one trial | RCT | `plotkin-2023-hip-thrust-squat` |
| Hip thrust has the highest gluteus maximus EMG vs barbell and hex bar deadlift | EMG crossover | `andersen-2018-deadlift-variants-emg` |
| Bridges and quadruped hip extension activate the glutes more than the TFL | fine-wire EMG | `selkowitz-2013-gluteal-tfl-emg` |
| Bodyweight bridges stay below 45% MVIC; quadruped arm/leg lift reaches it for gluteus maximus | EMG | `ekstrom-2007-core-hip-emg` |

Thin: nothing in PubMed was found on the hip thrust machine, dumbbell hip thrust, or the cable or
machine glute kickback as such. Those edges are joint action (hip extension) only, supported by the
meta-analysis statement that single-joint hip extension grows the gluteus maximus. The glute bridge
is rated suboptimal as a replacement for loaded thrusts because of the Ekstrom EMG result.

## 5. Knee extension

| Claim | Evidence | Citation |
|---|---|---|
| Leg extension grows the rectus femoris more; Smith squat grows the vastus lateralis more | two RCTs | `zabaleta-korta-2021-regional-hypertrophy`, `kassiano-2026-squat-leg-extension` |
| Leg extension with less hip flexion (reclined) grows the rectus femoris more; vastus lateralis no different | within-participant RCT | `larsen-2025-leg-extension-hip` |
| Reverse Nordic training increased rectus femoris thickness, CSA and fascicle length | single group, no control | `alonso-fernandez-2019-reverse-nordic` |

Consequence for the graph: `leg-extension -> squat-pattern` edges are `acceptable` with a stated
rectus femoris caveat, and `smith-machine-squat -> leg-extension` is `suboptimal` (glutes lost).

Thin: the reverse Nordic evidence is one uncontrolled study. No study compares it with leg extension.
No PubMed anatomy record with an abstract stating the rectus femoris's biarticular action was found;
the pattern scope rests on the trials above and on Kubo 2019 ("knee extensor muscles").

## 6. Knee flexion

| Claim | Evidence | Citation |
|---|---|---|
| Seated leg curl grows the hamstrings more than prone leg curl (biarticular heads) | within-subject RCT, MRI | `maeo-2021-seated-leg-curl` |
| Nordic and hip-extension training both lengthen BFlh fascicles and grow the semitendinosus; hip extension grows BFlh more | RCT, n=30 | `bourne-2017-nordic-hip-extension` |
| Hip extension selectively activates the long hamstrings; Nordic preferentially the semitendinosus | EMG + fMRI | `bourne-2017-hamstring-activation` |
| Lying leg curl activates the distal hamstrings more than the stiff-legged deadlift | EMG | `schoenfeld-2015-hamstring-regional-emg` |
| Nordic and stability-ball ("fitball") leg curl are both high-intensity for the hamstrings | EMG | `tsaklis-2015-hamstring-emg` |
| Hamstrings act in hip extension and cross the knee; gastrocnemius assists knee flexion | anatomy | `hu-2026-hamstring-anatomy`, `bordoni-2026-gastrocnemius-anatomy` |

Thin or not found:
- No longitudinal trial of RDL or stiff-leg deadlift vs leg curl for regional hamstring growth was
  found. (Frouin 2024 trained both together, so it cannot separate them; not cited.)
- No trial of Nordic vs machine leg curl. No glute-ham raise or stability-ball training study.
- Zebis 2013's "supine leg curl" is not a machine leg curl, so it is not mapped to `lying-leg-curl`.
- The Bourne 2017 training abstract says only "hip extension (HE)" training, without naming the
  exercise. The `back-extension <-> nordic-hamstring-curl` edges are therefore labelled `joint_action`
  and the paper is not attached to `exercise:back-extension` (the companion EMG paper, which does
  name the 45° hip extension, is).

## 7. Hip abduction

| Claim | Evidence | Citation |
|---|---|---|
| Gluteus medius and minimus are the hip abductors; TFL assists | anatomy | `shah-2023-gluteus-medius-anatomy`, `trammell-2023-tfl-anatomy` |
| Highest gluteus medius EMG: side bridge with abduction, standing abduction with resistance at the ankle, side-lying abduction | EMG systematic review | `macadam-2015-hip-abduction-emg` |
| Side-lying abduction was best of 12 exercises for gluteus medius | EMG | `distefano-2009-gluteal-emg` |
| Lateral band walks: moderate to high gluteus medius EMG, more so with the band at the ankles or feet | narrative review | `gonzalez-de-la-flor-2025-band-walks` |

Not found: any study of the hip abduction machine (EMG or growth), and no hypertrophy trial for any
abduction exercise. All abduction edges are joint action. The EMG data are from bodyweight or band
rehab exercises normalised to MVIC, which says little about loaded training.

## 8. Hip adduction

| Claim | Evidence | Citation |
|---|---|---|
| Medial thigh muscles mainly adduct the hip | anatomy | `ramage-2023-medial-thigh-anatomy` |
| Copenhagen adduction is a high-intensity adductor longus exercise | EMG | `serner-2014-hip-adduction-emg` |
| 8 weeks of Copenhagen adduction: large gain in eccentric adduction strength | RCT, footballers (strength only) | `ishoi-2016-copenhagen-adduction` |
| Copenhagen gives the highest modelled forces across most adductors; lying leg lift is lower; squat and deadlift load adductor magnus | EMG-assisted modelling, n=15 | `collings-2026-adductor-forces` |
| Squat training increases adductor volume | RCTs | `kubo-2019-squat-depth`, `plotkin-2023-hip-thrust-squat` |

Mapping to check: Collings 2026 calls its exercise a "lying leg lift". It is mapped here to
`side-lying-hip-adduction` (two `emg` edges with `copenhagen-plank`); the abstract does not describe
the exercise further.

Not found: any study of the adduction machine or cable adduction, and no adductor hypertrophy trial
of a dedicated adduction exercise. `machine-hip-adduction -> barbell-back-squat` is offered as
`suboptimal` on the strength of the squat trials; the mechanism (adductor magnus as hip extensor) is
an inference from the anatomy source and is worded as "probably".

## 9. Calves

| Claim | Evidence | Citation |
|---|---|---|
| Standing (knee straight) beats seated (knee bent) for gastrocnemius and whole triceps surae growth; soleus growth similar | within-subject RCT, MRI, n=14 | `kinoshita-2023-calf-raise` |
| Training in the stretched part of the range grew the gastrocnemius more (leg-press calf raise) | RCT, young women | `kassiano-2023-calf-rom` |
| Gastrocnemius is biarticular: plantarflexes the ankle and assists knee flexion | anatomy | `bordoni-2026-gastrocnemius-anatomy` |

Consequence: any straight-knee calf raise is a `good` replacement for the seated machine, but the
seated machine is `suboptimal` for a straight-knee raise.

Thin or not found: no PubMed abstract was found that states the soleus's monoarticular anatomy in so
many words; the soleus point rests on Kinoshita 2023. No head-to-head study of Smith, dumbbell,
leg-press or single-leg bodyweight calf raises against each other; those edges are joint action.

## 10. Cross-cutting sources

- Bodyweight or light-dumbbell replacements cite `schoenfeld-2017-low-high-load`: similar hypertrophy
  across loads when sets go to failure, greater 1RM gains with heavy loads. Every rationale that leans
  on it carries the "taken to failure" condition.
- Machine/free-weight and unilateral/bilateral swaps cite `haugen-2023-free-weight-machine` and
  `kassiano-2025-unilateral-bilateral` as modality-level evidence, not exercise-specific evidence.

## Coverage

- 50 exercises; each has at least 3 outgoing and 1 incoming edge (checked by script).
- For every equipment id an exercise can need, at least one target has an option without it.
- Every exercise with equipment has a dumbbell, kettlebell or no-equipment target.
- Edge quality: 100 good, 127 acceptable, 18 suboptimal. Evidence: 15 trial, 41 emg, 189 joint_action.
- One out-of-region target is used: `side-lying-hip-abduction -> side-plank` (Ekstrom 2007 EMG).
- Two `good` edges go to an exercise whose listed primary muscles omit one of the source's
  (`back-extension -> romanian-deadlift`, `machine-back-extension -> romanian-deadlift`, lower back).
  Both rest on Andersen 2021 finding no erector spinae EMG difference; downgrade if the data model's
  primary list should win.

## Notes on the JSON

- 55 citations is above the brief's 20-40 aim; the region covers nine patterns and 50 exercises.
- `amanuma-2025-lunge-leg-press`: the quote names the two exercises compared. The abstract's finding
  sentence ("comparably effective") is 14 words, under the 15-word minimum, so it could not be used.
- `maeo-2021-seated-leg-curl` and `kinoshita-2023-calf-raise` are within-subject trials (one leg per
  condition). Their abstracts do not state randomization, so `studyType` is `crossover`, the nearest
  allowed value, not `rct`.
- `zabaleta-korta-2021-regional-hypertrophy`: the quote covers the rectus femoris half of the finding;
  the vastus lateralis half is in the same abstract sentence but was cut to avoid non-breaking spaces.
- Ekstrom 2007's "quadruped arm/lower extremity lift" is a bird dog, so it is not attached to
  `exercise:quadruped-hip-extension`.
- No `muscles` scope is given for `hack-squat` (the only study is trunk EMG) or `pendulum-squat`.

## Thinnest claims (worth a human look)

1. Pendulum squat, hack squat (leg muscles), hip thrust machine, dumbbell hip thrust, glute kickbacks,
   hip abduction and adduction machines, cable abduction and adduction: no exercise-specific study found.
2. Reverse Nordic: one uncontrolled study.
3. Lunge vs leg press: eight participants.
4. Hinge pattern: EMG only, no hypertrophy comparisons.
5. Adduction machine replaced by squats: inference from squat trials plus anatomy.
6. Two 2026-dated records (Kassiano squat vs leg extension; Collings adductor forces) and StatPearls
   chapters carry the year PubMed lists for the current record.
