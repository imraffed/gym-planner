# Progressive overload and staleness (load lane)

All sources below were fetched from PubMed on 2026-12-15 (abstracts; full text where noted). Ids refer to `progression.citations.json`.

## Findings

**(a) ACSM load-increase guideline**
- The 2009 ACSM position stand abstract recommends a 2-10% load increase once the person can do the current workload "for one to two repetitions over the desired number". The 2002 stand's abstract has the same sentence. [acsm-2009-progression] [kraemer-2002-progression]
- The 2009 full text (read from a university-hosted PDF copy) adds two qualifiers: the lower end of 2-10% is for small-muscle-mass exercises and the higher end for large-muscle-mass exercises, and the extra reps should be achieved on two consecutive sessions. ACSM grades this statement evidence category B and supports it with a single 1999 review, so it is consensus guidance, not a tested dose. [acsm-2009-progression]
- The same full text lists increasing reps at the current load as a valid way to apply overload, alongside increasing load. [acsm-2009-progression]

**(b) NSCA "2-for-2" rule**
- This is a textbook heuristic (Baechle & Earle, Essentials of Strength Training and Conditioning): add load when two extra reps are achieved in the last set on two consecutive sessions. I could not fetch the textbook, so it is recorded as unverified. [baechle-2008-essentials]
- A fetched narrative review names the two-for-two rule as a recognised load-adjustment method, says it may suit novices, and warns it may be limiting if used exclusively long term. [suchomel-2021-intensity-methods]
- I found no trial that tests the 2-for-2 rule against another progression trigger. It is in effect the same rule as the ACSM full-text statement above.

**(c) Load progression vs repetition progression**
- RCT, 43 trained adults, 8 weeks, lower body only, sets to failure: adding load (reps held at 8-12) and adding reps (load held) gave similar hypertrophy, strength and endurance; 1RM slightly favoured load (2.0 kg, interval spanning zero) and rectus femoris growth slightly favoured reps. [plotkin-2022-load-vs-reps]
- Within-subject trial, 39 untrained young adults, 10 weeks, leg extension: 1RM and vastus lateralis cross-sectional area rose similarly with either progression, no between-protocol difference. [chaves-2024-overload-progression]
- Follow-up analysis of 37 untrained participants: individuals differed in which model grew more muscle (about 34% better with reps, 19% better with load, 35% no difference). [scarpelli-2025-individual-response]

**(d) Double progression**
- Plainly: I found no experiment that tests "double progression" as such (reps up within a range, then load up and reps back to the bottom). It is a practice-based combination of the ACSM trigger in (a) and the finding in (c) that rep progression and load progression both work. The app should describe it that way.

**(e) Autoregulated progression and jump size**
- Non-randomised comparison of 23 college football players over 6 weeks: autoregulatory progressive resistance exercise (APRE) improved bench and squat strength more than fixed linear progression. [mann-2010-apre]
- Meta-analyses disagree. One (8 studies, 166 athletes) found autoregulation better than fixed loading for maximal strength (effect size 0.64); another (6 load-autoregulation studies, trained people) found no significant difference from percentage-based loading (mean difference 2.07 kg, p = 0.09). [zhang-2021-autoregulation-meta] [hickmott-2022-autoregulation-meta]
- Jump size: the only fetched numeric guidance is ACSM's 2-10%, smaller for small-muscle exercises and larger for large-muscle exercises. Absolute plate increments by body region (upper vs lower) come from the NSCA textbook, which I could not fetch. [acsm-2009-progression] [baechle-2008-essentials]

**(f) Time off**
- Meta-analysis of 103 studies: stopping resistance training reduces submaximal strength (SMD -0.62), maximal force (-0.46) and power (-0.20), with a dose-response to duration; losses are larger in people over 65 and in inactive people. [bosquet-2013-training-cessation]
- Systematic review of elite rugby and American football players: strength can be maintained for up to 3 weeks of detraining, decay accelerates after that (5-16 weeks); mean strength decrease 14.5% across detraining periods averaging 7.2 weeks. [mcmaster-2013-decay-rates]
- RCT in 20 resistance-trained young men: no decrease in leg press strength after 2 weeks off. [hwang-2017-two-week-detraining]
- RCT in 14 young men (bench press): 6 weeks on / 3 weeks off cycles ended with similar size and strength to continuous training at 24 weeks. [ogasawara-2013-periodic-training]

## Where evidence is weak
- No direct test of double progression or of the 2-for-2 trigger; no trial compares jump sizes (e.g. 2.5% vs 5% vs 10%).
- Load-vs-reps trials are short (8-10 weeks), lower body only, in young adults; one trained to failure, the other used untrained people.
- APRE evidence is small, in male college athletes, and the key study was not randomised; meta-analyses conflict.
- Detraining numbers come mostly from elite male team-sport athletes and 1RM tests. The Bosquet abstract gives no weekly decay rate. Nothing fetched gives a tested "reduce by X% after Y weeks" rule.
- No fetched source gives a number for how much to reduce load after failed sessions.

## Recommended rule for the app

Double progression (rep range `[lo, hi]` comes from the rep-range note):
1. **Increase load** when the user reaches `hi` reps on every working set, or `hi + 1-2` on the last set, in **two consecutive sessions**. Source: ACSM full-text trigger (category B) [acsm-2009-progression]; same as the unverified textbook 2-for-2 [baechle-2008-essentials].
2. **By how much**: within ACSM's 2-10%. [acsm-2009-progression] Engineering defaults inside that band: about 2.5% for small-muscle/single-joint exercises, 5% for upper-body compound lifts, 5-10% (default 5%) for lower-body compound lifts; round to the nearest loadable increment and never exceed 10%. The direction (smaller for small muscle mass) is from ACSM; the exact split is an engineering choice.
3. After increasing, set the rep target back to `lo` (engineering choice; practice convention).
4. **Hold load** when reps are inside the range but the trigger is not met; ask for one more rep. Rep progression at fixed load is supported. [plotkin-2022-load-vs-reps] [chaves-2024-overload-progression]
5. If the smallest loadable jump exceeds 10%, keep adding reps (up to `hi + 2`) before jumping (engineering choice).
6. **Reduce load** by 5-10% when the first working set falls below `lo` in two consecutive sessions (engineering choice; no paper gives this number).

Staleness (weeks since the exercise was last logged):
- **Under 3 weeks**: use the last load unchanged. [mcmaster-2013-decay-rates] [hwang-2017-two-week-detraining] [ogasawara-2013-periodic-training]. Between 2 and 3 weeks, hold rather than increase (engineering choice).
- **3 to under 6 weeks**: reduce 10%, confidence medium.
- **6 to under 12 weeks**: reduce 15%, confidence low. Anchored on the 14.5% mean loss at about 7 weeks. [mcmaster-2013-decay-rates]
- **12 weeks or more**: reduce 20%, confidence low, treat the next session as a calibration session.
- Age 65+ or a user with little training history: move one tier more conservative; direction from [bosquet-2013-training-cessation], size is an engineering choice.
- The 3-week threshold and the 14.5% anchor come from papers; the tier boundaries and the 10/15/20% steps are conservative engineering choices.
