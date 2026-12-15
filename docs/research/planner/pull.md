# Pull region: evidence notes

Scope: the 33 exercises whose movement pattern is `vertical_pull`, `horizontal_pull`,
`shoulder_horizontal_abduction` or `elbow_flexion`. Machine-readable output is in
`candidates/pull.json` (39 citations, 183 edges, 25 muscle scopes).

Method: every record was fetched from PubMed E-utilities (esearch, esummary, efetch
abstract). Authors, year, title, journal and DOI come from the esummary record; each `quote`
was checked by script as a whitespace-normalised substring of the fetched abstract. Nothing
below goes beyond what the abstracts say. "EMG" means acute activation, not growth.

## Headline: how strong is the evidence

- Only 2 of 183 edges rest on a head-to-head training trial (incline curl and preacher curl,
  both directions).
- 31 edges rest on an EMG study that measured that contrast.
- 150 edges rest on shared joint action, and their rationales say so ("No head-to-head trial").
- No longitudinal trial was found comparing any two back exercises (pulldown vs pull-up, row
  vs row, grip variants) or any two rear-deltoid exercises.

## Vertical pull

| Claim | Type | Citation |
|---|---|---|
| The lats are a prime mover of pulling exercises (shoulder extension, adduction, internal rotation) | narrative review of EMG studies | `di-fonza-2026-latissimus-emg-review` |
| Pulldown grip width of 1 to 2 shoulder widths gives similar lat, trapezius and biceps activation | EMG, 15 men | `andersen-2014-pulldown-grip-width` |
| Pronated grip gives more lat activity than supinated in the pulldown, at either width | EMG, 12 men | `lusk-2010-pulldown-grip-orientation` |
| Wide grip in front of the head gave the highest lat activity of four pulldown variants | EMG, 10 men | `signorile-2002-pulldown-hand-positions` |
| Chin-up: more biceps and pectoralis major; pull-up: more lower trapezius | EMG, 25 adults | `youdas-2010-pullup-chinup-emg` |
| Pull-up grip variants are broadly similar over a full repetition | EMG, 19 men | `dickie-2017-pullup-variations` |
| Band pulldown gives marginally lower prime-mover activation than cable pulldown; "feasible" | EMG crossover, 29 adults | `iversen-2017-bands-multi-joint` |
| Pullover activates pectoralis major more than the lats | EMG, 8 men, barbell pullover | `marchetti-2011-pullover-emg` |

Thin or mixed:
- Pull-up versus lat pulldown: no head-to-head study retrieved (searches for the Doma 2013 and
  Hewit 2018 papers returned nothing in PubMed). Those edges rest on joint action.
- Signorile (wide beats close grip) and Andersen (width does not matter) disagree; the Di Fonza
  review calls grip-width effects "inconsistent". No rationale claims a width advantage.
- Lusk's pronated-over-supinated finding is from pulldowns; it is applied to the
  pulldown-to-chin-up edge by analogy and that edge is tagged `joint_action`.
- Assisted pull-up, plate-loaded pulldown, single-arm cable pulldown: no study of any of them
  found. Joint action only.
- Straight-arm pulldown: no study found at all. Its edges rest on the lat's shoulder-extension
  role. The only pullover EMG study used a barbell, not a dumbbell, and suggests the pullover
  is at least as much a chest exercise; every edge out of `dumbbell-pullover` to a pulldown is
  therefore `suboptimal`, and `straight-arm-pulldown` to `dumbbell-pullover` is `acceptable`
  with that caveat stated.

## Horizontal pull

| Claim | Type | Citation |
|---|---|---|
| Seated row and wide-grip pulldown share the highest lat-to-biceps ratio; seated row gives the most middle trapezius/rhomboid activity | EMG, isometric holds | `lehman-2004-latissimus-exercise-variations` |
| Inverted row: highest lat and upper-back activation with lowest lumbar load; bent-over row: largest lumbar load | EMG and spine modelling, 7 men | `fenwick-2009-rowing-exercises` |
| Free-weight bent-over row works the erector spinae harder than machine rows | EMG, 15 men (trunk muscles only) | `saeterbakken-2015-row-core-activation` |
| Inverted row activates lats, trapezius and biceps at strengthening levels | EMG, 26 adults | `youdas-2016-inverted-row-emg` |
| Suspended inverted row is not more activating than the fixed-bar version | systematic review of EMG | `aguilera-castells-2020-suspension-review` |
| Narrow-grip seated row favours lats, wide grip favours trapezius | HD-EMG, 14 men | `padovan-2025-seated-row-grip` |
| Band unilateral row gives marginally lower activation than cable row | EMG crossover | `iversen-2017-bands-multi-joint` |
| Free weights and machines give similar hypertrophy overall | meta-analysis, 13 studies | `haugen-2023-free-weight-vs-machine` |

Thin or mixed:
- Saeterbakken measured trunk muscles only, not the lats or trapezius. It supports "the lower
  back works harder in bent-over rows", nothing about the prime movers.
- Fenwick has 7 subjects; the Di Fonza review flags the inverted-row lat result as a single
  small study needing replication. Inverted-row edges are `acceptable`, not `good`.
- Haugen is a modality-level meta-analysis; its abstract names no rowing exercise. It is cited as
  background on machine and free-weight row swaps, and those edges stay `joint_action`.
- T-bar row, plate-loaded row, chest-supported dumbbell row, single-arm dumbbell row
  (prime-mover EMG), standing cable row (prime-mover EMG): nothing found.
- Rhomboids: the only measurement is Lehman's combined middle trapezius/rhomboid electrode
  site. The StatPearls rhomboid abstract states no action, so it was not used; rhomboid
  involvement rests on `mitchell-2024-extrinsic-back-muscles` (group-level statement).

## Shoulder horizontal abduction (rear deltoid)

| Claim | Type | Citation |
|---|---|---|
| The posterior deltoid is a horizontal abductor trained by the reverse fly; neutral grip gave higher activity than pronated | EMG, 19 men | `schoenfeld-2013-reverse-fly-hand-position` |
| Reverse pec deck activates the posterior deltoid more than the seated row or pulldown | EMG, 12 men | `franke-2015-deltoid-single-multijoint` |
| Prone horizontal abduction with external rotation gave the highest posterior deltoid activity of 7 exercises | fine-wire EMG, 10 subjects | `reinold-2004-external-rotation-emg` |
| Prone horizontal extension with external rotation is a top middle-trapezius exercise | EMG, 30 subjects | `ekstrom-2003-trapezius-serratus-emg` |
| Band reverse flyes: slightly lower posterior deltoid activity than dumbbells, more middle deltoid and upper trapezius; "feasible alternative" | EMG crossover, 29 adults | `bergquist-2018-bands-single-joint` |
| Middle trapezius retracts the scapula | anatomy | `ourieff-2023-trapezius-anatomy` |
| Pull-ups and suspension inverted rows ranked highest for posterior deltoid | systematic review of EMG | `rabello-2024-deltoid-activation-review` |

Thin or mixed:
- Face pull: no study found. All ten face-pull edges (in and out) rest on joint action and
  say "No EMG study of the face pull found".
- Band pull-apart: no study of the exercise by name. Bergquist's "reverse flyes with elastic
  bands" is the nearest match and is used as its evidence; this is an inference.
- Cable reverse fly: nothing found.
- Franke (reverse fly beats rows for rear deltoid) and Rabello (pull-ups rank highest) point
  in different directions. Only the Franke contrast is used for an edge, as `suboptimal`.
- The deltoid StatPearls abstract does not mention horizontal abduction and was not used.

## Elbow flexion

| Claim | Type | Citation |
|---|---|---|
| Biceps flexes the elbow and supinates; brachialis flexes in all positions; brachioradialis flexes | anatomy | `tiwana-2024-biceps-anatomy`, `plantz-2023-brachialis-anatomy`, `lung-2024-brachioradialis-anatomy` |
| Incline vs preacher dumbbell curl, 12 weeks: total elbow flexor growth similar; biceps slightly more with incline, brachialis and brachioradialis slightly more with preacher | within-subject trial, MRI, 21 adults | `kobayashi-2026-incline-vs-preacher` |
| Incline vs preacher, 9 weeks: only the preacher group's distal site grew significantly; no between-group difference | trial, 38 women | `zabaleta-korta-2023-regional-hypertrophy` |
| Cable curl with shoulder flexed vs extended, resistance profile matched: similar growth | within-subject trial, 15 men | `attarieh-2025-preacher-vs-bayesian` |
| Preacher curl in the stretched half of the range gave more distal biceps growth than the shortened half | within-subject trial, 19 women | `pedrosa-2023-initial-rom-curl` |
| Incline and standard dumbbell curls: similar biceps activation pattern; preacher: high activation over a short range | EMG, 22 subjects | `oliveira-2009-shoulder-position-curls` |
| EZ bar gave somewhat higher biceps and brachioradialis activity than dumbbells; straight vs EZ differ little | EMG, 12 subjects | `marcolin-2018-curl-variants` |
| Supinated grip gave higher biceps and brachioradialis excitation than neutral or pronated | EMG, 10 bodybuilders | `coratella-2023-curl-handgrips` |
| Elastic tubes vs dumbbells in elbow flexion: similar synergies, loads not interchangeable | EMG, 30 adults | `martin-ruiz-2026-dumbbells-elastic-tubes` |
| Elastic vs conventional resistance: similar strength gains | meta-analysis, 8 studies | `lopes-2019-elastic-vs-conventional` |

Multi-joint pulling versus curls (mixed):
- `gentil-2015-single-vs-multi-joint`: pulldowns alone and curls alone gave similar elbow
  flexor thickness gains (untrained men, 10 weeks).
- `gentil-2013-adding-single-joint` and `de-franca-2015-single-joint-trained`: adding curls to
  multi-joint work gave no extra arm growth (untrained and trained men).
- `mannarino-2021-row-vs-curl`: curls grew the elbow flexors about twice as much as dumbbell
  rows (10 untrained men, within-subject).
- These conflict. The two curl-to-chin-up edges are `acceptable`, tagged `joint_action`, and
  the rationale says the trials are mixed and that chin-ups were not the exercise tested.

Thin or mixed:
- Hammer curl: Coratella found the neutral grip gave lower, not higher, brachioradialis
  excitation than supinated. No rationale claims the hammer curl emphasises the forearm.
- Cable curl, machine curl, band curl as named exercises: no direct comparison with free-weight
  curls was found. The Nunes cable-versus-barbell preacher study did not come up in PubMed
  searches.
- Zabaleta-Korta's abstract reports no significant between-group difference despite its
  conclusion; it is cited only alongside Kobayashi.
- Lopes covers strength only, not hypertrophy. Band edges are `acceptable` when a band is the
  replacement.

## Coverage of the substitution graph

- All 33 exercises have at least 3 outgoing and 1 incoming edge.
- For every equipment id an exercise can require, at least one target avoids it (checked by
  script against `exercises.ts`).
- Every exercise except `band-lat-pulldown` has a dumbbell, band or no-equipment target. For
  `band-lat-pulldown` there is no honest dumbbell alternative; its targets are machine, cable
  or bar.
- `prone-t-raise` is the only no-equipment exercise in the region and no other was invented.

## Could not find

- Pull-up vs lat pulldown comparisons (Doma 2013, Hewit 2018).
- Inverted row comparisons by Snarr; cable vs dumbbell or barbell curl trial by Nunes;
  Botton deltoid study as first author (Franke 2015, on which Botton is second author, was
  used).
- Any EMG or trial data on face pull, straight-arm pulldown, band pull-apart by name, T-bar
  row, chest-supported row, plate-loaded machines, assisted pull-up machine.
- Any longitudinal hypertrophy trial of grip width or orientation on the pulldown.
- Any longitudinal trial comparing rear-deltoid exercises.

## Notes for the integrator

- `padovan-2025-seated-row-grip`: the abstract's citation line reads "2025 Sep 23 ...
  eCollection 2026 Oct" while esummary gives pubdate 2026 Oct. Year 2025 was used.
- Three records are dated 2026 (`di-fonza`, `kobayashi`, `martin-ruiz`); they are as fetched.
- `signorile-2002`, `franke-2015`, `oliveira-2009` and the five StatPearls chapters have no DOI
  in PubMed, so `doi` is omitted.
- `de-franca-2015-single-joint-trained` and `pedrosa-2023-initial-rom-curl` are background
  citations; the first is not referenced by any edge or muscle scope.
- Several rationales run to two or three short sentences rather than one.
