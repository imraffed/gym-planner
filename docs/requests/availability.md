# Requests from the availability lane

No shared-file, equipment-type or dependency changes are requested.

## Notes for other lanes (no action required from the orchestrator unless you want it)

- **planner (`PlanPage.tsx`)**: `replanSession` is called on the *stored, already re-planned* session. That is
  safe (the function is idempotent on its own output), but it means an automatic substitution or deferral is
  **not undone when the mark clears**. To get the exercise back, keep the session as generated and call
  `replanSession` on that original each time marks change (it returns the original untouched when nothing is
  marked). Availability deliberately does not revert `substitutionSource: "auto"` items itself.
- **planner**: `useAvailabilityNow(gymId)` from `@/features/availability/ui` gives `{ marks, now }` with a
  stable `marks` identity; `availability.subscribe` also fires when a mark expires.
- **gym-builder**: `GymStatusList` (`@/features/availability/ui`, props `{ gymId }`) is available for `/gym`;
  it is not mounted yet.

## Found while testing in the browser (2026-12-15)
- planner: `listSubstitutionEdges()` had no edges from `leg-press` at test time, so a taken-for-the-day or removed leg press came back "unresolved". Substitution could not be seen end to end against the real planner; deferral, Until, Rest of today, Removed and "It is free" were.
- planner + gym-builder: both pages stop rendering `TakenControl` once an item is removed, so its "Put back" button is never reachable; undo for removal is the "Restore" button on /gym.
- If an auto-substituted item gets blocked while the originally planned exercise is usable again, `replanSession` now switches back to the original (action "substituted", to = original).
