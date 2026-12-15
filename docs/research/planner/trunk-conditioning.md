# Trunk, carries and conditioning: evidence notes

Region: `trunk-conditioning`. Covers the 26 exercises whose movement pattern is
`trunk_flexion`, `trunk_rotation`, `trunk_stability`, `carry` or `conditioning`.
Machine-readable companion: `candidates/trunk-conditioning.json` (46 citations, 93 edges, 18 muscle scopes).

Method: PubMed E-utilities only (esearch, esummary, efetch abstracts). Every statement below is
limited to what the fetched abstract says. Citation ids in `code` refer to the JSON file.
Quotes in the JSON were checked by script as exact substrings of the whitespace-collapsed
efetch abstract text, 15-60 words each.

How to read the evidence labels on edges:

- `emg`: one study recorded both exercises (or a named close variant). EMG shows activation, not growth.
- `joint_action`: shared joint action / muscle function, or separately measured demand. No head-to-head comparison.
- `trial`: not used anywhere in this region. No longitudinal trial comparing two of these exercises was found.

The edge schema has no value for "similar measured metabolic demand". All conditioning edges
therefore use `joint_action` and say "not compared head-to-head" in the rationale. This is a
schema gap worth a decision by the planner lane.

---

## 1. Trunk flexion (crunch family, leg raises)

**Which muscles.** EMG studies agree that spine-flexion exercises activate rectus abdominis and
the obliques: curl-ups gave "sufficient and isolated" abdominal activation
(`konrad-2001-trunk-training-emg`), and a 12-exercise comparison recorded upper/lower rectus
abdominis, both obliques, rectus femoris and latissimus dorsi (`escamilla-2006-abdominal-emg`).
A synthesis of 87 EMG studies names spine flexion and rotation without hip flexion, plus added
load or incline, as the main selection factors, and says the studies were too inconsistent to
pool (`monfort-panego-2009-abdominal-emg-synthesis`). Evidence type: EMG, narrative synthesis.

**Hip flexors in leg raises.** Fine-wire and surface EMG show hip flexors are highly active
only when the hip flexes (sit-ups, leg lifts), and bilateral leg lifts also need the abdominals
(`andersson-1997-abdominal-hip-flexor`). Anatomy reference for iliopsoas as primary hip flexor:
`bordoni-2026-iliopsoas-anatomy`. The hanging straight leg raise produced very high rectus
abdominis and external oblique EMG (`mcgill-2015-hanging-leg-raise`); a hanging knee-up with
straps and a reverse crunch on a 30-degree incline were among the highest for abdominal EMG,
and the inclined reverse crunch also had high rectus femoris activity
(`escamilla-2006-abdominal-emg`).

**Stability ball crunch vs crunch.** Direct EMG comparison: the ball crunch exceeded the floor
crunch with the ball under the lower back and fell below it with the ball under the shoulder
blades (`sternlicht-2007-stability-ball-crunch`). The substitution is "good" only with that caveat.

**Loaded trunk flexion (cable crunch, ab crunch machine).** No EMG or training study of a cable
crunch or a selectorized ab crunch machine was found. The edges rest on device studies showing
that devices keeping crunch mechanics and adding resistance match or exceed a floor crunch
(`sternlicht-2003-abdominal-devices`) and on the synthesis above. Thin.

**Thin or missing here**
- Captain's chair: no PubMed EMG study found. Treated as the supported-forearm version of the hanging raise by joint action only.
- Flat (floor) reverse crunch: not tested; the measured variant was inclined 30 degrees.
- Hanging leg raise: the measured variants were a straight leg raise and a knee-up with straps.

## 2. Trunk rotation

**Which muscles.** In isometric axial rotation the external oblique, internal oblique,
latissimus dorsi and iliocostalis change activity with direction, while rectus abdominis and
multifidus do not (`ng-2001-axial-rotation-emg`). In seated, stabilised rotation the external
obliques and latissimus dorsi rise with effort and the erector spinae act as stabilisers
(`kumar-2002-axial-rotation-emg`). This supports obliques as primary for the pattern. It gives
only weak support for listing "abs" (rectus abdominis) as secondary in pure rotation: rectus
abdominis was active but not direction-specific.

**Thin or missing here (important)**
- No EMG study was found for the cable woodchop, the torso rotation machine, the Russian twist
  or the bicycle crunch. Every edge in this group is `joint_action`. The Kumar study's seated
  rotation tester is the closest analogue to the machine.
- Hip flexor involvement in the Russian twist and bicycle crunch is inferred from the leg
  position and `andersson-1997-abdominal-hip-flexor`, not measured.

## 3. Trunk stability (plank, side plank, roll-out, Pallof press, bird dog)

**Plank and side plank.** Front bridge mainly activates rectus abdominis, side bridge mainly the
obliques (`garcia-vaquero-2012-bridge-emg`). The side bridge reaches strengthening-level
activity for external oblique and gluteus medius (`ekstrom-2007-core-rehab-emg`), which supports
`abductors` as a secondary muscle for the side plank. Plank variations can be ranked by EMG:
suspended prone and suspended roll-out planks highest for abdominals, lateral planks highest for lumbar
erector spinae (`calatayud-2017-plank-progression`).

**Ab wheel roll-out.** A wheel roll-out was among the highest for rectus abdominis, internal
oblique and latissimus dorsi EMG (`escamilla-2006-abdominal-emg`); a Swiss-ball roll-out was
most effective for rectus abdominis, obliques and latissimus dorsi with low rectus femoris
activity (`escamilla-2010-swiss-ball-emg`); a slide device beat the crunch for abdominal EMG
(`youdas-2008-ab-slide-emg`). This supports abs primary with obliques and lats secondary.

**Bird dog.** In four-point kneeling the lumbar multifidus and gluteus maximus are the most
active and rectus abdominis is low (`stevens-2007-four-point-kneeling`). Fine-wire EMG: trunk
extension exercises activate deep multifidus more, but the bird dog does so with the least
erector spinae accompaniment (`lawrence-2026-multifidus-exercises`). Supports lower_back primary,
glutes secondary. "abs" as secondary is only weakly supported (obliques are active, rectus
abdominis is not).

**Pallof press.** The only Pallof-specific paper found states that the intensity of its
variations "is unknown" and ranks them by pelvis acceleration, not muscle activity
(`juan-recio-2025-pallof-press`). The oblique assignment rests on an analogue: a one-arm
standing cable press is limited by torso muscle activation
(`santana-2007-standing-cable-press`), plus the rotation EMG above. Thin.

**Do compound lifts cover the trunk? Mixed.**
- `oliva-lozano-2020-core-emg-review`: highest rectus abdominis, external oblique and erector
  spinae EMG found in free-weight exercises; highest internal oblique in core stability
  exercises; methods inconsistent between studies.
- `martuscello-2013-core-emg-review`: multifidus EMG greater in free-weight than ball/device
  exercises. This review covers multifidus, transverse abdominis and quadratus lumborum only,
  so it says nothing about rectus abdominis or the obliques.
- `nuzzo-2008-trunk-emg`: squats and deadlifts beat stability ball exercises
  for back extensors, with no difference in rectus abdominis or external oblique.
- Conclusion the app can state: heavy compound lifts are well supported for the back extensors;
  for the abdominals the EMG evidence is mixed and there is no longitudinal comparison.

**Abdominal hypertrophy (longitudinal).** Only one study found: 4 weeks of bodyweight curl-ups
increased MRI cross-sectional area of the trunk muscles studied
(`rutkowska-kucharska-2018-curl-up-mri`). Single group, short, small. No trial comparing
abdominal exercises for hypertrophy was found. Treat any hypertrophy claim for this region as
unsupported beyond this.

## 4. Carries

**Trunk.** Farmer's and suitcase carries raise rectus abdominis, external oblique, longissimus
and multifidus EMG versus matched holds; the suitcase carry adds loaded-side activity
(`ellestad-2024-loaded-carry-emg`). The farmer's walk activates gluteus medius
(`stastny-2015-farmers-walk-gluteus`). Carrying events challenge different abilities than
lifting events (`mcgill-2009-strongman-events`), which is why carry-to-deadlift edges are marked
suboptimal. A strongman session including farmer's walks and sled drags gave a physiological
response equivalent to a heavy lifting session (`harris-2016-strongman-physiological`).

**Grip and upper back: not found.** No fetched abstract measured forearm or trapezius activity
during a carry. `pratt-2020-deadlift-grip-emg` (forearm EMG by deadlift grip type) is an
analogue only. See the unsupported-muscle list below.

## 5. Conditioning drills

These substitutions rest on "similar whole-body, high-intensity interval demand". The sources
describe each drill's own cardiorespiratory or metabolic demand. **None is an equivalence trial**,
and protocols, populations and outcome measures differ between studies.

| Drill | Direct source for its demand | Caveat |
|---|---|---|
| battle-rope-waves | `ratamess-2015-battling-rope-metabolic` (highest oxygen cost of 13 exercises, with burpee), `fountaine-2015-rope-training` (vigorous intensity), EMG in `calatayud-2015-battle-rope-emg` | small acute studies |
| burpee | `ratamess-2015-battling-rope-metabolic`; `gist-2014-burpee-vs-sprint` (not significantly different from sprint cycling) | Gist used modified burpees |
| mountain-climber | `mcrae-2012-whole-body-interval` (one of four interchangeable interval exercises; fitness improved); `sturdy-2024-kettlebell-hift-epoc` (part of a bodyweight circuit) | never measured on its own |
| jump-squat | `sturdy-2024-kettlebell-hift-epoc` (part of a bodyweight circuit); jump mechanics in `hubley-1983-vertical-jump` | never measured on its own |
| jump-rope | `quirk-1982-rope-skipping` (high fraction of maximal oxygen uptake), `phongchin-2025-rope-skipping-hiie` (RCT, fitness improved), `singh-2022-jump-rope-meta` (meta-analysis) | meta-analysis is mostly under-18s |
| medicine-ball-slam | `faigenbaum-2018-medicine-ball-interval` | children only; slams were one of five exercises |
| sled-push | EMG in `maddigan-2014-sled-squat-emg`; acute responses in `baumann-2024-sled-push` | physiology data are in older adults; `harris-2016-strongman-physiological` used sled drags, not pushes |
| box-jump | none for metabolic demand; `dos-santos-2024-box-height` (take-off kinetics), `markovic-2007-plyometric-jump-meta` (jump training improves jump height), `arntz-2022-plyometric-hypertrophy` | edges rest on jump mechanics |
| kettlebell-swing (target only) | `farrar-2010-kettlebell-swing-oxygen` | heart rate overstates oxygen cost |

The two closest things to a head-to-head comparison: battling ropes and burpees measured in the
same acute protocol (`ratamess-2015-battling-rope-metabolic`), and kettlebell complexes versus a
bodyweight circuit with similar post-exercise oxygen consumption
(`sturdy-2024-kettlebell-hift-epoc`). Sled push versus back squat is a true EMG crossover
(`maddigan-2014-sled-squat-emg`) but compares muscle activity, not conditioning effect.

Box jump and jump squat: a force-plate study found box height from 0% to 80% of maximum had
little effect on take-off performance when a maximal jump was intended; the one difference
reported was higher peak force at the highest box in women (`dos-santos-2024-box-height`). The
push-off is therefore treated as the same movement. Landing loads were not examined in that abstract.

The JSON has no `pattern:conditioning` muscle scope on purpose: the drills share a training
purpose, not a set of prime movers, and the metabolic sources are not muscle evidence. Muscle
sources are attached per exercise only where a study measured that drill (sled push, battle
ropes, jump rope, jump squat via vertical-jump mechanics). `martuscello-2013-core-emg-review`,
`nuzzo-2008-trunk-emg`, `rutkowska-kucharska-2018-curl-up-mri` and `mcgill-2009-strongman-events`
support notes or edge rationales only, not muscle lists.

---

## Muscle lists in `exercises.ts` that the evidence does not support

Not edited. "Unsupported" means no fetched abstract measured it, not that it is wrong.

| Exercise id | Muscle | Status |
|---|---|---|
| `farmers-carry` | forearms (primary), upper_back (primary) | No carry study measured them. Plausible; deadlift-grip analogue only. |
| `suitcase-carry` | forearms (primary), upper_back (secondary) | Same as above. Obliques and abs are supported. |
| `sled-push` | glutes (primary) | Maddigan recorded rectus femoris, biceps femoris, gastrocnemius, erector spinae and deep abdominals, not gluteals. Calves are supported and arguably more than secondary (sled gave more gastrocnemius EMG than the squat). |
| `battle-rope-waves` | forearms, upper_back (secondary) | Not measured. Front delts are supported; obliques and lumbar erector spinae were also moderate to high but lower_back is not listed. |
| `jump-rope` | forearms (secondary) | Not measured. Calves supported; quads supported only for alternate-foot jumping, in adolescents. |
| `medicine-ball-slam` | lats, abs, triceps, glutes (all) | No slam EMG study found. The whole list is unsupported. |
| `burpee` | quads, chest, glutes, front_delts, triceps, abs (all) | No burpee EMG study found. |
| `mountain-climber` | abs, hip_flexors, front_delts, quads (all) | No EMG study found. |
| `box-jump` | hamstrings (secondary) | Jump studies report work at hip, knee and ankle, not hamstring activity. |
| `jump-squat` | (none unsupported) | Supported by vertical-jump mechanics, not a jump-squat-specific study. |
| `machine-torso-rotation`, `cable-woodchop`, `russian-twist` | abs (secondary) | Rectus abdominis was active but not direction-specific in rotation EMG. Weak. |
| `russian-twist`, `bicycle-crunch` | hip_flexors (secondary) | Inferred from leg position; not measured. |
| `bird-dog` | abs (secondary) | Rectus abdominis below 10% MVIC in four-point kneeling; obliques were active. |
| `pallof-press` | obliques, abs | No Pallof EMG study found; analogue only. |
| `captains-chair-leg-raise` | all | No study of this station found; inferred from hanging and supine leg raises. |
| `cable-crunch`, `machine-ab-crunch` | all | No study of these found; inferred from resisted crunch devices. |

## Coverage of the substitution graph

- 93 edges from the 26 exercises: 10 good, 72 acceptable, 11 suboptimal; 19 `emg`, 74 `joint_action`, 0 `trial`.
- Every exercise has at least 3 outgoing and at least 1 incoming edge from this file alone.
- Every required equipment item has at least one target that does not need it, and every
  exercise has at least one target that needs no equipment (a mat is optional).
- Cross-region targets used: `barbell-back-squat`, `bodyweight-squat`, `kettlebell-swing`,
  `conventional-deadlift`, `trap-bar-deadlift`, `back-extension`, `quadruped-hip-extension`,
  `bodyweight-calf-raise`.

## Could not find (searched, nothing usable in PubMed abstracts)

- EMG of the Pallof press, cable woodchop, torso rotation machine, Russian twist, bicycle crunch, captain's chair, cable crunch, selectorized ab crunch machine.
- Any EMG of the burpee, mountain climber or medicine ball slam.
- Forearm / grip or trapezius activity during farmer's or suitcase carries.
- Metabolic cost of the sled push in young trained adults, of the box jump, or of the mountain climber and jump squat in isolation.
- Adult data on medicine ball slam metabolic demand.
- Any longitudinal trial comparing abdominal exercises for hypertrophy, or comparing compound lifting alone with added direct abdominal work.
- Named papers from the task list not located by search: a Holmstrup 2020 carry paper (the 2024 Ellestad paper has Holmstrup as co-author and was used), a Winwood 2014 farmer's walk paper, a Cahill 2019 sled review. A Hindle 2019 strongman biomechanics review was found but its abstract gives no carry muscle data, so it was not cited.
- StatPearls anatomy chapters for the abdominal wall and back muscles were fetched, but their PubMed abstracts do not state muscle actions, so they were not used. Muscle function for flexion and rotation rests on EMG studies instead.

## Notes on study-type labels

The `studyType` enum has no value for single-group acute physiology studies. Fountaine 2015,
Farrar 2010, Quirk 1982, Faigenbaum 2018 and Rutkowska-Kucharska 2018 are labelled `cohort` for
want of a better fit. Baumann 2024 is labelled `rct` because participants were randomly
allocated, but it is a single acute session. Monfort-Pañego 2009 searched databases but could
not pool results and is labelled `narrative_review`.
