# Requests from the gym-builder lane

**Status 2026-12-15:** the orchestrator has decided every item below (see "Orchestrator decisions" in `docs/CONTRACT.md`). Items 0–3 below are closed and kept for the record. **Items 4–8 at the end (brand/model catalog) are open.**

- 0 fixed in shared (`Object.hasOwn`). 0b: one type stays, lanes trust `loadSpec.kind`. 1: `stepper` added and now mapped in the PureGym and McFIT entries; `balance-trainer` and `foam-roller` declined. 2: option A, with a one-tap "Which kind does your gym have?" prompt after cloning (built). 3: not taken up.

## 0. Bug in a shared file: `isEquipmentTypeId` accepts prototype keys

`src/shared/equipment-types.ts` uses `id in EQUIPMENT_TYPES`, so `"constructor"`, `"toString"` and `"__proto__"` are reported as valid equipment type ids. Any lane validating untrusted ids (AI output, persisted state) is affected.

Fix: `return Object.hasOwn(EQUIPMENT_TYPES, id);`

Workaround in place: gym-builder checks `Object.hasOwn` itself (`isKnownType` in `store.ts`, and in `recognition.ts`), with a unit test.

## 0b. `leg-press-machine` covers two different machines

The one type is "Leg press (selectorized or 45° sled)" in category `selectorized`. A pin-stack press and a plate-loaded sled load differently. gym-builder defaults its `LoadSpec` to `stack` and the user can switch it to plate-loaded. Consider splitting into `leg-press-machine` (pin) and `leg-press-sled` (plate-loaded), or tell the load lane to trust `loadSpec.kind` over the category (noted in the shared notes).

## 0c. Types the photo flow is likely to meet (from reading the taxonomy, not from live detections)

No canonical id exists for: decline / sit-up bench, reverse hyper, combined machines (hip abduction+adduction, pec deck+rear-delt fly, leg extension+leg curl, lat pulldown+low row), plate-loaded leg curl / leg extension / calf raise, landmine separate from `t-bar-row`. These come back as "No matching type" and are not added unless the user picks a type. No action needed unless the planner wants them.

## 1. Equipment types to add to `src/shared/equipment-types.ts`

Met repeatedly while mapping what gym chains publish (see `src/features/gym-builder/catalog-research.md`). Today these are kept in each catalog entry's `unmapped` list and are **not** added to a gym, so plans cannot use them.

| Suggested id | Name | Category | Aliases | Seen in |
|---|---|---|---|---|
| `stepper` | Stepper (pedal stepper, not a revolving staircase) | cardio | `mini stepper` | PureGym, McFIT |
| `balance-trainer` | Balance trainer | accessory | `bosu` | Orangetheory, an Anytime Fitness club page |
| `foam-roller` | Foam roller | accessory | | Snap Fitness UK, an Anytime Fitness club page |

## 2. A decision on "unspecified" equipment (the bigger coverage gap)

Chains very often publish "cable machines" and "benches" without saying which kind. The taxonomy only has specific types (`cable-crossover` / `cable-single`; `flat-bench` / `adjustable-bench`), so we map neither rather than guess. Six chains list cables this way (Basic-Fit, JD Gyms, Snap US, Snap AU, McFIT, Equinox) and six list benches this way (PureGym, Snap US/UK/AU, Orangetheory, LA Fitness).

Options, orchestrator's call (planner is affected):
- **A.** Leave as is: the user adds the specific type by hand after cloning (current behaviour; the catalog UI lists these under "listed by the source but not added").
- **B.** Add an alias rule the planner agrees to: generic "cable machine" → `cable-single` (every cable exercise that needs one column still works) and generic "bench" → `flat-bench`. Safe direction (the lesser type), but it is still an inference, so we have not done it unilaterally.

## 3. Optional: per-plate counts in `LoadSpec`

`LoadSpec` has no slot for how many of each plate a gym has. We store the plate inventory as the `weight-plates` item with `kind: "fixed_set"` and `values` = plate denominations per single plate. If the load lane wants to cap the maximum loadable weight it would need e.g. `plateCounts?: Record<string, number>`. Not needed for v1.

## Brand/model catalog (2026-12-15): requests and decisions needed

4. **Load lane: cable ratios.** For cable machines the catalog's `max` is the number printed on the stack. Several models are 2:1 or 4:1 (felt load is a half or a quarter). We log the stack number, as the user sees it on the machine, and show the manufacturer's ratio as a note. If the load lane wants felt load, `LoadSpec` needs an optional `cableRatio`.
5. **Load lane: add-on weights.** Some stacks have add-on increment weights (Matrix Ultra 2.5/5/7.5 lb, Hoist 5 lb, Precor Vitality 5 lb), so the true smallest step is below `increment` and the true top is above `max`. They are notes today. An optional `LoadSpec.addOn?: number[]` would let the load lane use them.
6. **Taxonomy: combination machines.** Seen at nearly every commercial brand and left out of the catalog unless the first movement has its own type: leg extension / leg curl, hip abduction / adduction, pec fly / rear delt, biceps / triceps, pulldown / row. We enter them as the first type plus a built-in part of the second type, which works for planning. Say if you would rather have combo ids.
7. **Taxonomy: types met repeatedly with no id** (kept as "also available, not added"): rack lever / jammer arms (Rogue, REP, Titan), rack leg roller (Rogue, REP, Titan), rack-mounted leg extension / curl (Titan), plate-loaded leg extension and leg curl (Matrix, Titan), seated dip / triceps press machine (Precor, Matrix), reverse hyper (Matrix), vertical leg press (Titan), multi-station gyms.
8. **`row-machine-selectorized` is named "chest-supported".** Several pin-loaded rows (Life Fitness Insignia Row, Hammer Select Seated Row, Precor Diverging Low Row) publish stacks but their pages do not mention a chest pad, so they were left out. If any lever-arm pin-loaded row counts, they can be added.
