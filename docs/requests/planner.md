# Requests from the planner lane

Earlier requests 1 and 3 (`SessionItem.unit`, `SubstitutionEdge.evidence`) have landed in
`src/shared/types.ts` and the planner now sets both. Open items, none blocking:

1. **`PlannerApi` has no way to report unfilled slots or weekly volume.** The planner exports
   `explainPlan(args): PlanReport` (gaps, per-item reason, weekly sets per muscle) next to
   `planner`. Add it to `PlannerApi` if another lane wants it.
2. **`Citation.studyType` has no value for single-session lab / acute physiology studies.** About
   ten planner citations are labelled `cohort` (or `crossover`/`rct`) as the nearest fit; they are
   listed in `docs/research/planner/README.md`. A value such as `"acute_study"` would be more honest.
3. **Rationales are sometimes two or three short sentences**, not the single sentence the
   `SubstitutionEdge.rationale` comment asks for, because the caveat ("no head-to-head trial",
   "bodyweight caps the load") is part of the claim. Say if you want them cut to one.
4. **Shared browser profile:** the in-app browser storage (gyms, marks, plan) is shared by every
   session testing on localhost:3000, so one session's test data shows up in another's checks.
