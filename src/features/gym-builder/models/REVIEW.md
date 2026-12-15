# Brand/model catalog: lane-owner review (2026-12-15)

Per-brand files (`titan.ts`, `rogue.ts`, …) hold what each research pass read on the manufacturer's pages; each has a `<brand>-research.md` audit log. `index.ts` then applies the rules below, so the files stay a faithful record and the app only uses what passes review.

## Rules applied in `index.ts`
1. **Official sources only** (`OFFICIAL_SOURCE_PREFIXES`). A model with no official source is excluded (`EXCLUDED_BY_REVIEW`). A model with a mix keeps only its official sources; parts and notes that rested only on the removed source are dropped, and its load spec is cut back to the stack weight the official source prints (`TRIMMED_BY_REVIEW`).
   - Excluded: 9 Technogym Pure Strength entries (source: a retailer-hosted 2008–2012 catalogue PDF).
   - Trimmed: 18 Matrix entries (increments and starting resistances came from akfit.com, a Canadian retailer whose official status was not confirmed).
   - Accepted document hosts: `assets.johnsonhealthtech.com` (Matrix's parent company; the 2026 Matrix strength brochure), Hoist's own spec-sheet buckets, `static.precor.com`. Rogue is sourced from `roguecanada.ca` because `roguefitness.com` blocks automated reads.
2. **Per-arm or unclear starting resistance is not an empty weight.** `LoadSpec.baseWeight` is part of a logged total, so a figure printed "per arm" (Hammer Strength Iso-Lateral, Hammer hack squat) or where the page does not say (Precor Discovery independent-arm machines) is moved into `loadSpecNote`.
4. **Discontinued lines are low confidence** (all 11 Cybex entries).
5. **Rack-mounted belt-squat attachments are listed as "also available", not added** as a belt squat machine (Titan SquatMax-MD; Rogue and REP were already unmapped).
3. **Ambiguous stack figures are not used.** Life Fitness and Hammer Strength Dual Adjustable Pulley print one figure without saying per stack or combined.

## Conventions the research followed
- Selectorized: `max` = published stack weight; `increment`/`min` only when printed. Where a model is sold with standard and heavy stacks, the standard is recorded and the other is in `loadSpecNote` (confidence medium: the model name does not say which a gym bought).
- Cable machines: `max` is the number on the stack, not the felt load. Ratios (2:1, 4:1) are quoted in notes as the manufacturer prints them.
- Bars: `baseWeight` = bar weight; no `max` (no brand states a total that clearly includes the bar).
- Racks, benches: no load spec; `ratedCapacity` as published.
- **Not consistent across brands (open for the orchestrator):** a machine that does two movements (pec fly / rear delt, inner / outer thigh, leg press / hack squat) is entered as its first type with the second as a built-in part in the Precor, Matrix and Titan files. The Life Fitness, Technogym, Cybex and Hoist passes left such machines out and logged them in their research files.

## Spot-checks by the lane owner (plain curl, 2026-12-15)
Re-fetched and matched: Titan T-3 (1,100 lb rackable, pull-up bars included), Life Fitness Insignia Seated Leg Curl (260 lb standard stack), Hammer Strength Select Seated Leg Curl (295 lb), Cybex Eagle NX Leg Curl (205 lbs, page marked Discontinued), Precor Resolute Seated Leg Curl (160 lb), REP PR-1100 (700 lb), Hoist RS-2402 (270 lb), Rogue SML-2 (1,000 LB). Matrix: the 2026 brochure PDF was re-downloaded (byte-identical to the research copy) and the G7-S72 row reads 90 kg / 200 lb in its extracted text.
Technogym: not re-fetched by the lane owner. The research agent's extracted brochure text was read for one row (Selection 700 Leg Curl MNIC: "kg 80 lbs 160", "kg 125 lbs 250"), which matches the entry.
Every other entry was read only by its research agent.
