# Claim audit: does each abstract support its `supports` sentence?

Date: 2026-12-15. Independent audit of a seeded random sample of 60 citation records.

## Method

- Sample: records parsed from the four `citations.ts` files, sorted by id, then drawn with Python `random.Random("20261215-<lane>").sample(...)`: 30 of 211 planner, 12 of 65 load, 14 of 147 tutorials (one further tutorials record has no pmid and was not eligible), 4 of 6 form-check. No record was preferred or swapped out after the draw.
- Source: PubMed E-utilities `efetch` (`rettype=abstract`, `retmode=text`), one PMID per call with a pause. All 60 fetches succeeded and all 60 records have an abstract.
- Judgement: I read every abstract in full and compared it with the `supports` sentence as worded (direction, magnitude, population, kind of evidence, numbers). The verdict column is strictly abstract-based. For the two records whose abstracts lack the claim's details I also read the open PMC full text and say so in the reason.
- Reasons are paraphrased with at most one short verbatim phrase, rather than quoting each abstract.

## Counts

| lane | sampled | SUPPORTED | PARTLY | NOT SUPPORTED | NO ABSTRACT |
|---|---|---|---|---|---|
| planner | 30 | 30 | 0 | 0 | 0 |
| load | 12 | 9 | 3 | 0 | 0 |
| tutorials | 14 | 14 | 0 | 0 | 0 |
| form-check | 4 | 3 | 0 | 1 | 0 |
| total | 60 | 56 | 3 | 1 | 0 |

## Results

| # | lane | id | pmid | verdict | reason (only when not SUPPORTED) |
|---|---|---|---|---|---|
| 1 | planner | keogh-2017-injury-epidemiology | 27328853 | SUPPORTED |  |
| 2 | planner | calatayud-2015-battle-rope-emg | 25853917 | SUPPORTED |  |
| 3 | planner | ekstrom-2007-core-hip-emg | 18560185 | SUPPORTED |  |
| 4 | planner | ekstrom-2003-trapezius-serratus-emg | 12774999 | SUPPORTED |  |
| 5 | planner | garcia-vaquero-2012-bridge-emg | 22436839 | SUPPORTED |  |
| 6 | planner | schwanbeck-2020-free-weights-machines | 32358310 | SUPPORTED |  |
| 7 | planner | konrad-2001-trunk-training-emg | 12937449 | SUPPORTED |  |
| 8 | planner | schwanbeck-2009-smith-squat-emg | 19855308 | SUPPORTED |  |
| 9 | planner | kumar-2002-axial-rotation-emg | 12121688 | SUPPORTED |  |
| 10 | planner | bordoni-2026-gastrocnemius-anatomy | 30422541 | SUPPORTED |  |
| 11 | planner | maeo-2021-seated-leg-curl | 33009197 | SUPPORTED |  |
| 12 | planner | clark-2019-hack-squat-emg | 28704312 | SUPPORTED |  |
| 13 | planner | collins-2021-goblet-squat-emg | 34341315 | SUPPORTED |  |
| 14 | planner | attarieh-2025-preacher-vs-bayesian | 40082069 | SUPPORTED |  |
| 15 | planner | signorile-2002-pulldown-hand-positions | 12423182 | SUPPORTED |  |
| 16 | planner | kobayashi-2026-incline-vs-preacher | 42829982 | SUPPORTED |  |
| 17 | planner | speirs-2016-split-squat | 26200193 | SUPPORTED |  |
| 18 | planner | calatayud-2017-plank-progression | 28157133 | SUPPORTED |  |
| 19 | planner | pratt-2020-deadlift-grip-emg | 32446132 | SUPPORTED |  |
| 20 | planner | marchetti-2011-pullover-emg | 21975179 | SUPPORTED |  |
| 21 | planner | cogley-2005-pushup-hand-position | 16095413 | SUPPORTED |  |
| 22 | planner | stevens-2007-four-point-kneeling | 16896840 | SUPPORTED |  |
| 23 | planner | krieger-2010-single-multiple-sets | 20300012 | SUPPORTED |  |
| 24 | planner | currier-2026-acsm-position-stand | 41843416 | SUPPORTED |  |
| 25 | planner | grgic-2022-failure-nonfailure | 33497853 | SUPPORTED |  |
| 26 | planner | lin-2022-rope-jumping-biomechanics | 35626898 | SUPPORTED |  |
| 27 | planner | grgic-2018-rest-interval-strength | 28933024 | SUPPORTED |  |
| 28 | planner | coratella-2020-bench-press-chest-press | 31397215 | SUPPORTED |  |
| 29 | planner | di-fonza-2026-latissimus-emg-review | 42647355 | SUPPORTED |  |
| 30 | planner | iversen-2017-bands-multi-joint | 28628370 | SUPPORTED |  |
| 31 | load | haugen-2023-free-weight-vs-machine | 37582807 | PARTLY | Modality-specific strength change is supported; that one exercise's history "only partly predicts" another is the app's inference, not tested. See note A. |
| 32 | load | hickmott-2022-autoregulation-meta | 35038063 | SUPPORTED |  |
| 33 | load | schoenfeld-2021-repetition-continuum | 33671664 | PARTLY | Abstract supports only the wide-spectrum-of-loads clause; the 1RM and endurance clauses are absent from it (present in the full text). See note B. |
| 34 | load | reynolds-2006-multiple-rm | 16937972 | SUPPORTED |  |
| 35 | load | acsm-2009-progression-models | 19204579 | SUPPORTED |  |
| 36 | load | shaw-1995-1rm-injuries-elderly | 8542534 | SUPPORTED |  |
| 37 | load | saeterbakken-2016-task-specificity | 27671996 | PARTLY | Early gains (first to 7th session) in trained men are supported; "conservative start ... corrected within weeks" is the app's extrapolation. See note C. |
| 38 | load | schoenfeld-2017-load-meta | 28834797 | SUPPORTED |  |
| 39 | load | taga-2024-10rm-reliability-untrained | 39354928 | SUPPORTED |  |
| 40 | load | lopez-2021-load-network-meta | 33433148 | SUPPORTED |  |
| 41 | load | shimano-2006-reps-pct1rm-freeweight | 17194239 | SUPPORTED |  |
| 42 | load | halperin-2022-rtf-accuracy-meta | 34542869 | SUPPORTED |  |
| 43 | tutorials | jukic-2021-lifting-straps-deadlift | 33306977 | SUPPORTED |  |
| 44 | tutorials | selkowitz-2013-gluteal-vs-tfl-fine-wire | 23160432 | SUPPORTED |  |
| 45 | tutorials | lauver-2016-bench-angle-emg | 25799093 | SUPPORTED |  |
| 46 | tutorials | mcgill-2009-standing-torso-exercises | 19258883 | SUPPORTED |  |
| 47 | tutorials | lorenzetti-2018-how-to-squat-stance-foot-angle | 30026952 | SUPPORTED |  |
| 48 | tutorials | mcgill-2009-strongman-carries-trunk | 19528856 | SUPPORTED |  |
| 49 | tutorials | clark-2012-squat-muscle-activation-review | 22373894 | SUPPORTED |  |
| 50 | tutorials | lorenzetti-2012-restricted-unrestricted-squat-moments | 22801421 | SUPPORTED |  |
| 51 | tutorials | van-dyk-2019-nordic-hamstring-meta-analysis | 30808663 | SUPPORTED |  |
| 52 | tutorials | dasilva-2008-leg-press-variations-emg | 18545207 | SUPPORTED |  |
| 53 | tutorials | dicus-2023-rdl-reverse-hyper-cable-pull-through-emg | 37113509 | SUPPORTED |  |
| 54 | tutorials | schoenfeld-2014-long-lever-posterior-tilt-plank | 25325773 | SUPPORTED |  |
| 55 | tutorials | padovan-2025-front-vs-back-overhead-press-emg | 42713087 | SUPPORTED |  |
| 56 | tutorials | lee-2013-hip-rotation-side-lying-abduction | 23921296 | SUPPORTED |  |
| 57 | form-check | schoenfeld-2015-repetition-duration | 25601394 | SUPPORTED |  |
| 58 | form-check | aasa-2022-lumbar-alignment-lifters | 31718474 | SUPPORTED |  |
| 59 | form-check | straub-2024-squat-biomechanics | 38576836 | NOT SUPPORTED | Fails on the abstract only: it states just "clinical commentary" and level 5; every detail is in the full text, which supports it. See note D. |
| 60 | form-check | hales-2009-squat-deadlift-kinematics | 19910816 | SUPPORTED |  |

## Notes on the flagged records

- A. `haugen-2023-free-weight-vs-machine`: the specificity result is significant for free-weight tests and only a trend (p = 0.064) for machine tests. The meta-analysis compared training modalities; it did not test predicting one lift from another.
- B. `schoenfeld-2021-repetition-continuum`: the abstract speaks only generally (research does not support some presumptions of the continuum; adaptations obtainable across a wide spectrum of loading zones). I read the open full text (PMC7927075): it does state a clear 1RM advantage for heavier loads and calls the endurance evidence equivocal. Rated PARTLY rather than NOT SUPPORTED because the abstract carries one of the three clauses.
- C. `saeterbakken-2016-task-specificity`: the trial did not study starting loads or exercise substitution, so the practical clause does not follow from the abstract.
- D. `straub-2024-squat-biomechanics`: the abstract carries none of the depth bands, trunk-lean moment effects or the 10 degree trunk-versus-shin rule. I read the open full text (PMC10987311) and every element of the claim is there; the record's own code comment declares the full text as its source. This is not a bad citation, only one that cannot be confirmed from the abstract. Rated NOT SUPPORTED rather than PARTLY because the abstract carries none of the claim's content.

## Minor observations on records rated SUPPORTED

These did not change the verdict but are worth knowing:

- `schwanbeck-2020-free-weights-machines` (planner): one strength test did differ between groups (machine bench press rose more in the machine group, 13.9 vs 8.6%, p = 0.05). The claim says strength gains were similar, which is also the abstract's closing sentence, so I kept SUPPORTED; a stricter reader could call it PARTLY.
- `acsm-2009-progression-models` (load): the claim ties the 6-12RM hypertrophy emphasis to experienced lifters; the abstract's hypertrophy sentence names no training level.
- `ekstrom-2007-core-hip-emg` (planner): the `supports` text contains two overlapping sentences, and "bridges stayed below that level" has to be read as excluding the side bridge, which the same sentence says reached it. The abstract gives the threshold as 45% MVIC and says all other exercises fell below it.
- `coratella-2020-bench-press-chest-press` (planner): the triceps advantage over the machine is for the flat and decline press specifically; the abstract's own conclusion generalises to bench press variations, as the claim does.
- `kobayashi-2026-incline-vs-preacher` (planner): participants were untrained adults; the claim names no population. Differences were small to moderate (g 0.33 to 0.50), described in the claim as slight.
- `krieger-2010-single-multiple-sets` (planner): the abstract's wording is that multiple sets are associated with larger effect sizes (8 studies); the claim states it as a plain effect.
- `di-fonza-2026-latissimus-emg-review` (planner): the supporting sentence is in the Background of a narrative EMG review, not one of its findings.
- `taga-2024-10rm-reliability-untrained` (load): reliability was shown for leg press and chest press only, with more variability in females; the claim says "10RM test" generally.
- `halperin-2022-rtf-accuracy-meta` (load): numbers match (0.95 reps); the abstract also reports very high heterogeneity and calls the moderator effects slight or trivial, which the claim does not convey.

## Limits of this audit

- Sample only: 60 of 429 pmid-bearing records (about 14%). The 369 unsampled records were not checked.
- Abstract-level only, except the two full texts noted. Where a claim matches the abstract I did not check whether the full paper qualifies it.
- `lopez-2021-load-network-meta` and `lorenzetti-2018-how-to-squat-stance-foot-angle` carry an "Erratum in" notice on PubMed. I did not read the errata.
- Abstracts were fetched one PMID per call (with pauses and retries) rather than in batched id lists.
- Metadata (authors, title, journal, DOI) was not re-checked; that was out of scope.
- Single reader, no second rater. Borderline calls are the two inference clauses rated PARTLY; a more lenient reader could pass them, since the factual half of each is supported.
- I did not check how each citation is used in the app UI, only the `supports` sentence stored in the record.

## Appendix: sampling script

```python
import re, random, json, sys
root = sys.argv[1]
quota = {"planner":30,"load":12,"tutorials":14,"form-check":4}
SEED = 20261215
out = []
def field(block, name):
    m = re.search(name + r':\s*("(?:[^"\\]|\\.)*")', block, re.S)
    return json.loads(m.group(1)) if m else None
for lane, n in quota.items():
    src = open(f"{root}/src/features/{lane}/citations.ts").read()
    src = src[src.index("export const CITATIONS"):]
    starts = [m.start() for m in re.finditer(r'\bid:\s*"', src)]
    recs = []
    for i, s in enumerate(starts):
        b = src[s:(starts[i+1] if i+1 < len(starts) else len(src))]
        recs.append({"lane":lane, **{k: field(b,k) for k in ["id","pmid","title","studyType","supports","year"]}})
    withp = [r for r in recs if r["pmid"]]
    print(lane, "records", len(recs), "with pmid", len(withp), file=sys.stderr)
    withp.sort(key=lambda r: r["id"])
    rng = random.Random(f"{SEED}-{lane}")
    out += rng.sample(withp, n)
json.dump(out, open("sample.json","w"), indent=1)
```
