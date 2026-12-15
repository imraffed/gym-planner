# Push region: evidence notes

Scope: the 34 exercises whose movement pattern is `horizontal_push`, `chest_fly`,
`vertical_push`, `shoulder_abduction` or `elbow_extension`. Machine-readable version:
`candidates/push.json` (38 citations, 158 edges, 26 muscle scopes).

Method: every record was fetched from PubMed E-utilities on 2026-12-15. Authors, year, title,
journal and DOI in the JSON were taken from the fetched XML, not typed. Every quote was checked
as a verbatim substring of the abstract with the same normalisation as `tools/verify.py`, and
the project verifier (run with its output directed outside the repo) accepted all 38.

Reading guide: "trial" = longitudinal training study; "EMG" = acute activation only, which is
not growth; "joint action" = no comparison study, the edge rests on shared joint action and
prime mover.

## 1. Horizontal push

**Prime movers.** Pectoralis major and triceps are the most active muscles in the barbell bench
press, with the anterior deltoid active to a lesser degree (systematic review of EMG,
`stastny-2017-bench-press-emg-review`). The pectoralis major has the largest horizontal-flexion
moment arm at the shoulder (cadaver, `kuechle-1997-shoulder-moment-arms`) and has clavicular and
sternocostal heads (`solari-2023-pectoralis-major-anatomy`).

**Push-up vs bench press (trial).** Load-matched push-ups (40% 1RM equivalent) gave comparable
pectoralis and triceps thickness and strength gains over 8 weeks, n=18
(`kikuchi-2017-pushup-bench-press`). Band-resisted 6RM push-ups matched 6RM bench press for
strength over 5 weeks, with comparable EMG (`calatayud-2015-pushup-bench-press`; EMG also in
`calatayud-2014-push-exercises-emg`). Progressive push-up variations raised bench 1RM over 4
weeks, with no measurable thickness change in either group (`kotarsky-2018-calisthenic-pushup`).
A standard push-up loads the hands with about two thirds of body weight, a knee push-up about
half (`gouvali-2005-pushup-variants`).
*Thin:* the hypertrophy trial used light loads and small groups; nothing tests heavy bench
press against unloaded push-ups in strong lifters. Edges to `push-up` are therefore
"acceptable", not "good", and say that bodyweight caps the load.

**Free weight vs machine (meta-analysis + trials).** No difference in hypertrophy or directly
compared strength; strength gains are specific to the modality trained
(`haugen-2023-free-weight-machine`). The same in trained men, with pectoralis CSA measured and
bench press and shoulder press among the lifts (`hernandez-belmonte-2023-free-weight-machine`),
and in a mixed-sex 8-week trial (`schwanbeck-2020-free-weights-machines`).
*Thin:* none of these isolate plate-loaded machines or a specific chest press design; the
plate-loaded edges inherit the general free-weight-vs-machine finding.

**Barbell vs dumbbell vs Smith (EMG only).** Similar pectoralis and anterior deltoid activity
across the three; dumbbells lifted with less load and lower triceps activity
(`saeterbakken-2011-chest-press-stability`). Barbell and dumbbell bench "interchangeable" on
pectoralis and anterior deltoid EMG (`welsch-2005-pec-deltoid-three-lifts`). Smith vs free
weight differed only in medial deltoid (`schick-2010-smith-free-bench`). Chest press machine vs
free-weight bench: similar sternocostal excitation, lower clavicular, triceps and lateral
deltoid excitation on the machine (`coratella-2020-bench-press-chest-press`).
*Not found:* a longitudinal barbell-vs-dumbbell or Smith-vs-free-weight bench press hypertrophy
trial. The Schwanbeck 2020 trial is free weights vs machines in general, not Smith specifically.

**Incline vs flat.** Trial: similar strength gains; pectoralis thickness differed at one of
three sites, the upper site favouring incline, in untrained men training once a week
(`chaves-2020-incline-horizontal-bench`). EMG: 30° incline raises upper-pectoralis activity,
flat is highest for mid and lower pectoralis, above 45° activity shifts to the anterior deltoid
(`rodriguez-ridao-2020-bench-inclination`; also `coratella-2020-bench-press-chest-press`).
Incline ↔ flat edges are "acceptable" for that reason.

**Grip width (EMG only).** Narrow and medium grips give higher triceps activity than wide;
pectoralis similar; narrow grip lowers 6RM load (`saeterbakken-2021-grip-width`). Narrower grip
raised triceps and slightly lowered sternal pectoralis activity in isometric holds
(`lehman-2005-grip-width`). No training study of close-grip bench press was found.

**Dips.** One EMG and motion-capture study: bench dips mainly target the triceps and need more
shoulder extension; bar and ring dips give higher peak triceps activation (`mckenzie-2022-dips`).
*Thin / not found:* the abstract does not report chest activation, so the app's "chest" listing
for dips is not backed by a fetched abstract. No longitudinal dip study and nothing on the
assisted dip machine were found. All dip edges to presses are joint-action edges and say so.

## 2. Chest fly

**Prime mover.** Pectoralis major, by horizontal flexion of the raised arm
(`kuechle-1997-shoulder-moment-arms`).

**Fly vs press (EMG, mixed).** At 6RM the barbell bench press gave higher pectoralis, anterior
deltoid and triceps activation than dumbbell flyes (`solstad-2020-bench-press-dumbbell-flyes`).
An older study found no difference in pectoralis and anterior deltoid activation, only a
shorter activation time for the fly (`welsch-2005-pec-deltoid-three-lifts`). Dumbbell fly gave
low anterior and medial deltoid activity (`campos-2020-deltoid-shoulder-exercises`).

**Single-joint vs multi-joint for the chest (trial).** Over six months in trained women,
multi-joint programs grew the pectoralis more than a single-joint-only program
(`barbalho-2021-exercise-selection-women`). The abstract does not name the single-joint chest
exercise, so it is used only for "press can replace fly" (acceptable) and "fly for press"
(suboptimal).

*Not found:* any head-to-head of pec deck vs cable fly vs dumbbell fly, EMG or training. The
Rocha Júnior 2007 pec-deck-vs-bench EMG paper is not indexed in PubMed. Fly ↔ fly edges are
joint-action edges.

## 3. Vertical push

**Prime movers.** Middle and anterior deltoid are the most effective abductors/elevators of the
arm (cadaver moment arms, `ackland-2008-shoulder-moment-arms`); the triceps extends the elbow
(`tiwana-2023-triceps-anatomy`). Shoulder press gave the highest anterior deltoid EMG of four
exercises and medial deltoid EMG comparable to the lateral raise
(`campos-2020-deltoid-shoulder-exercises`).

**Barbell vs dumbbell (EMG only).** Dumbbells gave higher deltoid activity, lower 1RM, and lower
triceps activity than a standing barbell (`saeterbakken-2013-shoulder-press`).

**Barbell vs machine.** EMG in eight bodybuilders: barbell excited the shoulder muscles more
than a shoulder press machine (`coratella-2022-overhead-press`). Trial: barbell vs machine
training that included the shoulder press gave similar overall strength gains
(`hernandez-belmonte-2023-free-weight-machine`); deltoid size was not measured.

*Not found:* any study of the Smith machine shoulder press, the landmine press or the pike
push-up (PubMed searches returned nothing relevant), and no deltoid hypertrophy trial comparing
overhead press variants. Those edges are joint-action only. `pike-push-up` is rated
"suboptimal" as a replacement for loaded presses because nothing measures it and its load is
not adjustable; that rating is a conservative judgement, not a finding.

## 4. Shoulder abduction

**Prime mover.** Middle deltoid (`ackland-2008-shoulder-moment-arms`); lateral raise gave the
highest medial deltoid EMG together with the shoulder press
(`campos-2020-deltoid-shoulder-exercises`).

**Dumbbell vs cable (trial).** Within-participant, 8 weeks, n=24 trained lifters: similar
lateral deltoid thickness gains (`larsen-2025-dumbbell-cable-lateral-raise`).

**Band vs dumbbell.** EMG: comparable prime-mover activation in lateral raises with elastic
tubing and dumbbells at maximal resistance, in 16 female workers
(`andersen-2010-dumbbells-elastic`). Meta-analysis: similar strength gains from elastic and
conventional training in general (`lopes-2019-elastic-conventional`).

*Not found:* anything on a lateral raise machine; no band lateral raise training study; no
band-vs-cable comparison. *Thin:* "shoulder press can stand in for a lateral raise" rests on one
EMG study at 60% 1RM and is rated "acceptable".

## 5. Elbow extension

**Prime mover.** Triceps brachii, three heads, primary function elbow extension
(`tiwana-2023-triceps-anatomy`); the long head is biarticular
(`maeo-2023-overhead-triceps`), and the heads contribute differently as shoulder elevation
changes (`kholinne-2018-triceps-heads`).

**Overhead vs arm-at-side (trial).** Twelve weeks of cable extensions: overhead grew the whole
triceps and especially the long head more, with lighter loads (`maeo-2023-overhead-triceps`).
Hence pushdown → overhead is "good" and overhead → pushdown "acceptable".

**Overhead vs lying (EMG only).** Similar long- and lateral-head activation patterns in
overhead and lying dumbbell extensions (`alves-2018-triceps-shoulder-position`).

**Pressing vs triceps isolation (trials, mixed).** Bench press alone grew the lateral head but
not whole-triceps CSA, and grew the long head less than programs with the lying triceps press;
the lying triceps press alone grew the pectoralis less
(`brandao-2020-single-multi-joint-order`). Against that, adding single-joint arm work to
multi-joint training gave no extra arm size or strength in trained men
(`de-franca-2015-single-joint-added`, arm circumference only), and a review reports no
difference for the upper limbs (`gentil-2017-single-multi-joint-review`). Presses replacing
triceps isolation are therefore "acceptable", and isolation replacing a chest-and-triceps press
is "suboptimal" (chest is lost).

**Push-up hand position (EMG only).** Narrow hands raise triceps activity; pectoralis activity
is at least as high as with wide hands (`cogley-2005-pushup-hand-position`,
`kim-2016-pushup-palmar-width`).

*Not found:* any study of the triceps extension machine, band pushdowns, or cable-vs-dumbbell
overhead extension; no pushdown-vs-skull-crusher comparison; no training study of diamond
push-ups or bench dips. Those edges are joint-action only.

## Edge-set summary

- 158 edges from 34 exercises: 81 good, 66 acceptable, 11 suboptimal; by evidence 52 trial,
  38 EMG, 68 joint action.
- Every exercise has at least 3 outgoing and 1 incoming edge; for every equipment id an
  exercise lists, at least one target lists that id in none of its options; every exercise has
  a target needing at most dumbbells, bands or nothing.
- "Trial" edges often generalise: the push-up trials used a barbell bench press, and the
  free-weight-vs-machine evidence is not specific to each machine. Rationales say so where it
  applies.

## Side note for the lane owner (outside this region)

`tools/verify.py` reads the DOI from `.//ArticleIdList/ArticleId`. For PMC-indexed records
that list also contains the DOIs of cited references, and the last one wins, so the emitted DOI
can belong to a different paper (seen for PMIDs 37582807, 28170449, 33049982, 35936912,
40692697, 36293792, 34198674). The DOIs in `push.json` were taken from `ELocationID` or
`PubmedData/ArticleIdList` and match the PubMed text records. No tool file was changed.
