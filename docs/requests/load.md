# Requests from the load lane

None of these block the lane; each has a local workaround in place.

## 1. `LoadSpec` semantics (clarify in `src/shared/types.ts`, and gym-builder please emit to match)
The type does not say how to read some fields. `src/features/load/snap.ts` assumes:
- `values`, when present, is the complete list of settable loads and overrides everything else.
- `min` / `max` are TOTAL loads as the user would log them; for `plate_loaded` they include `baseWeight`.
- `increment` is the smallest TOTAL change (for a barbell: one pair of the smallest plates, e.g. 5 lb for 2 x 2.5 lb, 2.5 kg for 2 x 1.25 kg). If omitted on `plate_loaded`, 5 lb / 2.5 kg is assumed.
- `fixed_set` (dumbbells, kettlebells) loads are PER implement (one dumbbell). `LoadHint` shows "each".
- A `stack` or `fixed_set` with neither `values` nor `increment` cannot be snapped: the result is rounded
  down to a generic step and `snappedToEquipment` is `false`.
If gym-builder means something different (e.g. per-side increments), tell the load lane; only `snap.ts` changes.

## 2. `LoadApi.recommendLoad`: optional `now?: Date` and `unit?: WeightUnit`
The contract calls it pure, but old-data rules need a clock, and with no `loadSpec` and no history there is
no way to know the user's unit. Workaround: `recommendLoadAt(args)` is exported from `@/features/load`
with both optional fields; `load.recommendLoad` calls it with the current time and falls back to
equipment unit -> newest log's unit -> "lb". `LoadHint` already passes the user's goals unit.
Request: add `now?: Date; unit?: WeightUnit` to the args in `src/shared/contracts.ts`.

## 3. `SetLoggerProps`: optional `unit?: WeightUnit`
`defaultLoad` has no unit, so an 85 lb default could be logged as 85 kg. I added an optional
`unit?: WeightUnit` prop (backwards compatible) and a visible lb/kg toggle. Planner: pass the unit of the
recommendation (`rec.unit`), e.g. via the exported `useLoadRecommendation(props)` hook in `@/features/load/ui`.

Planner currently mounts `<SetLogger exerciseId equipmentItemId />` with no `defaultLoad`, so the weight
field is prefilled from the last logged set only, not from the recommendation. Suggested:
```tsx
const rec = useLoadRecommendation({ exerciseId, repRange, rir, loadSpec, substitutedFrom });
<SetLogger exerciseId={ex.id} equipmentItemId={eq.loadItem?.id} defaultLoad={rec.load ?? undefined} unit={rec.unit} />
```

## 4. Planner: bodyweight exercises
For an exercise with no equipment (`equipmentOptions` all empty) please pass
`loadSpec={{ unit, kind: "bodyweight" }}` to `LoadHint`, so it gives a rep target instead of asking the
user to find a weight. (Once sets are logged with load 0 it works this out itself. Items whose gym `loadSpec.kind` is already
`bodyweight`, e.g. the pull-up bar, need nothing.)

## 5. Optional: relationship between a substitute and the original
`recommendLoad` only receives exercise ids, so it cannot tell "same movement, different equipment" from an
unrelated swap, nor per-dumbbell from total-bar loads. It therefore never converts a number between
exercises (the research supports that: no general conversion exists) and returns the ramp-up protocol.
If the owner wants a suggested first ramp-up weight for close variants, the args would need
`substitutionQuality` (from the planner's edge) and both exercises' `LoadSpec.kind`.

## 6. Planner citation fix (found by `src/shared/contract.test.ts`)
`src/features/planner/citations.ts` gives `schoenfeld-2021-repetition-continuum` the DOI
`10.1519/JSC.0b013e318185f2b0`. PubMed (PMID 33671664, fetched 2026-12-15) gives `10.3390/sports9020032`
(Sports (Basel) 2021;9(2):32). The planner's entry comes first in the merged registry, so the wrong DOI is
what `<Sources>` links to, and `findCitationConflicts()` fails on it. The load lane's entry is correct.
(Three other shared ids differed only by a trailing full stop in the title; fixed on the load side.)

## 7. Planner: pass the new `SetLogger` props and mount `LoadHint` for bodyweight items (2026-12-15)
`SetLoggerProps` now has optional `repRange?: RepRange` (reps placeholder) and `loadSpec?: LoadSpec`
(bodyweight -> "Added weight (optional)", default 0). `LoadHint` now shows "Bodyweight: aim for 12–25 reps"
(or "Bands: aim for ...") instead of the ramp-up line. Suggested in `PlanPage.tsx`:
```tsx
<LoadHint exerciseId={ex.id} repRange={rx.range} rir={rir} loadSpec={eq.loadSpec} substitutedFrom={item.substitutedFrom} />   {/* also for bodyweight */}
<SetLogger exerciseId={ex.id} equipmentItemId={eq.loadItem?.id} defaultLoad={rec.load ?? undefined} unit={rec.unit} repRange={rx.range} loadSpec={eq.loadSpec} />
```
(`defaultLoad={bodyweight ? 0 : ...}` is no longer needed; with a bodyweight spec the field defaults to 0, or to the
last weighted set.)
