# Finding a starting load without a 1RM test

All citations were fetched from PubMed on 2026-12-15; claims are limited to what the fetched abstracts state. Details are in `starting-load.citations.json`.

## Findings

**Target zone for novices**
- Position stand: novices should use loads matching an 8-12 repetition maximum, 2-3 days per week, and add 2-10% once they can do 1-2 reps more than planned. [acsm-2009-progression-models]
- Meta-analysis (140 studies): strength gains in untrained people peak at a mean intensity of about 60% 1RM, versus about 80% in trained people. [rhea-2003-dose-response]
- Position stand: gradual progression of intensity and volume may reduce exercise risk. Its abstract gives no resistance load figure. [garber-2011-acsm-quantity-quality]

**Left alone, people pick light loads**
- Meta-analysis (18 studies, n = 368): self-selected loads average 53% 1RM (credible interval 49-58%), with little effect of experience, sex or age. [steele-2022-self-selected-meta]
- Novices chose 42-57% 1RM, all under 60%. [glass-2004-self-selected-novice] Untrained women chose lighter loads and lower effort than an imposed 75% 1RM. [focht-2007-self-selected-women] Trained women chose about 42% alone and about 51% with a trainer (cross-sectional, so an association). [ratamess-2008-self-selected-trainer]
- Nuance: the meta-analysis authors say about 53% 1RM for roughly 5-15 reps can still be enough for novices. Self-selected loads sit below the ~60% dose, not at a useless level. [steele-2022-self-selected-meta] [rhea-2003-dose-response]

**1RM versus multiple-RM testing**
- Systematic review (32 studies): 1RM testing is reliable (median ICC 0.97, median CV 4.2%) regardless of experience or familiarisation. [grgic-2020-1rm-reliability]
- But untrained men gained 3.8-11.2% in 1RM across four test sessions while experienced men did not, so a novice's first-day number is an underestimate. [ritti-dias-2011-experience-1rm]
- 1RM testing in 83 older adults produced 2 injuries, both in people with no lifting experience. [shaw-1995-1rm-injuries-elderly]
- A 10RM test was reliable (high ICC) in untrained young adults after one familiarisation session (leg press and chest press). [taga-2024-10rm-reliability-untrained]

**Warm-up sets**
- One 1RM-testing study used progressively heavier submaximal warm-up sets: 8 reps at about 50% then 3 at 70% of estimated 1RM (trained lifters, leg press). [abad-2011-warmup-1rm]
- Performance evidence is mixed: one crossover found no effect of warm-up on reps completed; another found small benefits when the warm-up included a set near the working load. [ribeiro-2014-warmup-rt-performance] [ribeiro-2020-specific-warmup]

**Rating reps in reserve (RIR)**
- Meta-analysis: people underpredict reps to failure by about 0.95 reps, are more accurate in sets of 12 or fewer and nearer failure, and training status barely matters. [halperin-2022-rir-accuracy]
- RIR ratings track bar speed in novices (r = -0.77) as well as experienced lifters. [zourdos-2016-rir-rpe-scale]

**Switching exercises**
- Dumbbell chest-press 1RM was 17% below barbell and 14% below Smith machine; barbell was about 3% above Smith. [saeterbakken-2011-chest-press-stability] A second study found the same order. [tillaar-2012-chest-press-sticking]
- The direction flips by exercise: bench was stronger with free weights, squat stronger on the Smith machine (significant in women only). [cotterman-2005-smith-vs-free]
- Meta-analysis: strength gains are specific to the trained modality. [haugen-2023-free-weight-vs-machine] In trained men, strength on a less stable variant rose most between the first and 7th session. [saeterbakken-2016-task-specificity]

## Where evidence is weak
- No fetched study tests an unsupervised, app-guided ramp-up, and none compares injury rates of 1RM versus multiple-RM testing in novices. The injury data come from one small sample of older adults.
- Warm-up studies measure performance in trained men, not injury.
- The fetched ACSM 2009 abstract does not contain the often-quoted "60-70% 1RM"; only "8-12 RM" is cited here.
- Cross-exercise data cover bench/chest press and squat, at 1RM, in small samples of mostly trained young adults. No fetched source gives conversions between unrelated exercises. Simpson et al. 1997 could not be found on PubMed and is not cited.
- That the dumbbell figures are both hands combined is our inference, not stated in the abstracts.

## Recommended rule for the app

**Ramp-up for an exercise with no history (show as text)**
1. Pick a weight you are sure you could lift 15 or more times. *Inference:* ACSM pairs more than 15 reps with 40-60% 1RM, the range people self-select anyway. [acsm-2009-progression-models] [steele-2022-self-selected-meta]
2. Do one set of the target reps (default 8-12, use 10). [acsm-2009-progression-models] These lighter sets double as the warm-up (*practice-based*; the progressive pattern mirrors [abad-2011-warmup-1rm]).
3. Rate how many more reps you could have done (RIR). [zourdos-2016-rir-rpe-scale]
4. Branch on RIR. Step sizes are *extrapolated* from ACSM's 2-10% between-session rule. [acsm-2009-progression-models]
   - 5 or more: add about 10% and repeat.
   - 4: add about 5% (or the smallest available step) and repeat.
   - 2-3: stop; this is the working weight.
   - 0-1, or target reps missed: stop; the working weight is the previous (lighter) load.
5. Rest 1-2 minutes between ramp sets. (ACSM's hypertrophy rest figure; its use here is *practice-based*.) [acsm-2009-progression-models]
6. The 2-3 RIR target is an *engineering choice*. People underpredict by about one rep, so the true margin is probably larger, which errs on the safe side. [halperin-2022-rir-accuracy]
7. Cap at 5 ramp sets. If the cap is hit, store the last completed load as the working weight and resume the same branching next session. Stop at once on pain or form breakdown and keep the last clean weight. *Practice-based, no citation.*
8. Never ask for a 1RM attempt. *Engineering choice* for unsupervised novices. [shaw-1995-1rm-injuries-elderly]
9. Expect quick increases over the first 3-4 sessions; apply the 2-10% rule whenever the user beats target reps by 1-2. [ritti-dias-2011-experience-1rm] [acsm-2009-progression-models]

**Substituted exercise (history exists only for a different exercise)**
- Every fraction here is an *engineering choice*; no paper supplies a general conversion.
- Same movement, different equipment (barbell, dumbbell, Smith, machine): first ramp set at 60% of the old working weight (total load; halve it per hand for dumbbells), then run the ramp above. Five sets can reach roughly 85-88% of the old weight, which covers the 14-17% gap measured in the one well-studied case; direction varies by exercise, so the ramp, not the fraction, decides the result. [saeterbakken-2011-chest-press-stability] [cotterman-2005-smith-vs-free]
- Different movement: ignore the old history and run the full ramp. *Engineering choice*, informed by modality-specific strength. [haugen-2023-free-weight-vs-machine]
- Tell the user the weight will likely climb over the first several sessions. [saeterbakken-2016-task-specificity]
