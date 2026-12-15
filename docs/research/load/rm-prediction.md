# 1RM prediction from repetitions-to-failure: accuracy and limits

Verified sources were fetched from PubMed on 2026-12-15. Numbers are from the abstract unless marked "full text". No systematic review or meta-analysis of the prediction equations was located in this session; evidence for equation accuracy is cross-sectional validation studies. The one meta-analytic source (Nuzzo 2024) covers reps at a given %1RM.

## Findings

**Equation forms (as printed in fetched full text)**
- Brzycki: w / (1.0278 - 0.0278 r), arithmetically w x 36 / (37 - r). Lander: w / (1.013 - 0.0267123 r). Lombardi: w x r^0.1. Mayhew: w / (0.522 + 0.419 e^(-0.055 r)). O'Connor: w (1 + 0.025 r). Wathen: w / (0.488 + 0.538 e^(-0.075 r)). Source: Table 2, full text of [mayhew-2008-equations-women-bench], which lists w (1 + 0.0333 r) under Welday, not Epley.
- Epley by name, w (1 + 0.0333 r) = w (1 + r/30), is stated (secondary) in the full-text introduction of [macarilla-2022-velocity-1rm]. Two fetched papers contained misprinted coefficients, so use the forms above.

**(a) Validation and typical error**
- Bench, 220 men: six equations correlated r = 0.82 to 0.98 with measured 1RM but most were significantly biased; at 10 reps or fewer Brzycki was most accurate; averaging two equations may reduce error [mayhew-1995-bench-equations-men].
- Bench, novice women, sets of 10 reps or fewer (n = 46, full text): mean bias Brzycki -2.0%, Epley-form (Welday) +0.5%, Lander -1.1%, Lombardi -0.9%, Mayhew +1.6%, O'Connor -3.7%, Wathen +0.7%; the between-person SD of the error was 9 to 11% for these seven [mayhew-2008-equations-women-bench]. Group means are right; individuals are often off by 10% or more.
- Knee extension at about 10 reps (18 adults with knee OA): Brzycki, Epley, Lander, Mayhew and Wathen were among the most accurate (typical error 3 to 4%); leg press was best served by a different set of equations (typical error 5.9 to 6.3%) [mcnair-2011-knee-oa].

**(b) Rep range**
- Linear equations should not be used beyond 10 reps (bench and leg press); 5RM predicted best, then 10RM, then 20RM (R2 0.993/0.976/0.955 bench) [reynolds-2006-multiple-rm].
- Bench, football players: predictions better at 3 to 5RM than above 6RM [brechue-2009-bench-football].
- Bench, 103 novice women, all sets of 2 to 30 reps (full text): Brzycki +26.7 +/- 101.7%, Lander +22.9 +/- 70.7%, Epley-form +5.3 +/- 11.0%, Mayhew exponential +1.2 +/- 9.0% [mayhew-2008-equations-women-bench]. Brzycki and Lander have denominators that approach zero at high reps.
- Mixed above 10 reps: at 70% 1RM on bench, Epley had lower error than Mayhew and Wathen in 20 trained lifters [nickerson-2020-epley-70pct]; and a population-fitted cubic was accurate (1.5 to 3.1% mean absolute difference) across 3 to 20 reps in trained postmenopausal women [kemmler-2006-cubic-postmenopausal].

**(c) Reps at a given %1RM: exercise and training status**
- Meta-regression, 269 studies, 7289 people. Mean reps to failure, from the tables in Figs 2 to 4 of the open full text [nuzzo-2024-reps-pct1rm-metareg]:

| %1RM | Bench press | Leg press | All exercises |
|---|---|---|---|
| 90 | 4.11 | 8.69 | 4.94 |
| 80 | 8.82 | 13.05 | 9.75 |
| 70 | 14.08 | 18.96 | 14.80 |
| 60 | 19.34 | 26.74 | 19.53 |
| 50 | 27.25 | 36.86 | 25.99 |

  Sex, age and training status did not clearly moderate the relationship. Leg-press estimates are imprecise (90%: 95% CI 3.71 to 20.39).
- At 80% 1RM, 138 men: bench 8.7 and 8.3 reps vs 15.6 and 17.0 for the lower-body lift (abstract: "leg strength (LP)") in low- and high-strength groups; strength level made no difference [kerksick-2014-bp-vs-lp-80pct].
- Free weights, 8 trained and 8 untrained men: more reps in back squat than bench or arm curl at 60% 1RM, smaller differences at 80 to 90%; minimal effect of training status [shimano-2006-reps-pct1rm-freeweight].
- Training type matters: on leg press at 70% 1RM, endurance runners did 39.9 reps vs 17.9 for weightlifters (n = 8 each) [richens-2014-endurance-vs-strength].
- Trained adults aged 73, 5 to 8 reps: all but one literature equation overestimated 1RM, most on leg press (5.4 to 12.9%, full text) [beia-2024-older-osteopenia].

**(d) Individual variability**
- Between-person SD of reps: 2.51 at 80% 1RM, 4.36 at 60% (full-text body) [nuzzo-2024-reps-pct1rm-metareg].
- Subject-specific load-reps models beat pooled ones (R2 0.97 to 0.98 vs 0.89 to 0.93) [mitter-2023-individual-load-reps].

## Where evidence is weak
- No systematic review of equation accuracy found; studies are cross-sectional and mostly bench press in young adults.
- LeSuer 1997, Wood 2002, Mayhew 1992, DiStasio 2014 and Hoeger 1987/1990 have no PubMed record found in this session; unverified, and no number here rests on them.
- Exercise-specific data exist only for bench and leg press (some squat, knee extension). In Nuzzo's full text the bench vs leg-press contrast was statistically clear only up to about 50% 1RM; at heavier loads the claim leans on Kerksick. Nothing fetched tests machine vs free weight as such.
- The 9 to 11% individual-error SD is from one study of novice women on bench press.
- Evidence above 10 reps is mixed and thin.

## Recommended rule for the app
1. **1 rep:** e1RM = weight.
2. **2 to 10 reps:** e1RM = w (1 + r/30) (Epley form). Brzycki, w x 36/(37 - r), is equally supported here [mayhew-1995-bench-equations-men] [mayhew-2008-equations-women-bench]; the two coincide at r = 10 and differ by under 4% below it (our arithmetic). Choosing Epley alone is an engineering choice: simpler, and it does not blow up at high reps.
3. **11 to 15 reps:** keep the same equation (no discontinuity) but flag low confidence; expect modest overestimation [mayhew-2008-equations-women-bench] [reynolds-2006-multiple-rm]. Never use Brzycki or Lander here. **Above 15 reps:** do not update stored e1RM. The 15 cut-off is an engineering choice.
4. **Confidence tiers (engineering choice):** high 2 to 5 reps [reynolds-2006-multiple-rm] [brechue-2009-bench-football]; medium 6 to 10; low 11 to 15. Prefer a recent e1RM from a set of 10 or fewer over a newer high-rep one.
5. **Uncertainty:** treat individual e1RM as +/-10% at one SD, so about a third of users fall outside it [mayhew-2008-equations-women-bench]; round suggested loads down (engineering choice).
6. **Lower body:** yes, leg press allows more reps at a given %1RM than bench [nuzzo-2024-reps-pct1rm-metareg] [kerksick-2014-bp-vs-lp-80pct], and squat does at lighter loads [shimano-2006-reps-pct1rm-freeweight]; generic equations therefore tend to overestimate leg-press 1RM [beia-2024-older-osteopenia]. Drop leg-press e1RM one confidence tier. Do not generalise to "machines" or upper-body machines; that is untested.
7. **Reps-from-%1RM lookup:** bench column for bench, leg-press column for leg press, "all exercises" column otherwise, as the authors advise [nuzzo-2024-reps-pct1rm-metareg].
8. **Personalise:** once a user has failure sets at two or more loads on a lift, fit their own curve [mitter-2023-individual-load-reps]; the data threshold is an engineering choice.
