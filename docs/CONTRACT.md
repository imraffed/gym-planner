# Gym Planner — project contract

Read this fully before writing anything. It is the single source of truth for how the
feature lanes fit together. The **orchestrator session** owns it; feature sessions follow it.

## Product
A website where you record the equipment your gym has (photos, manual entry, or a gym
catalog), and get workout plans tailored to exactly that equipment. During a workout you can
mark a machine as taken (for now / until a time / for the day / removed from the gym) and the
plan adapts with pre-planned, cited alternatives. Each exercise has photo/video tutorials,
an AI form check on your own video, and a recommended weight for your chosen rep range/goal.

**Priority order when goals conflict:** (1) correctness and sourcing of training content,
(2) the plan + alternatives working reliably, (3) everything else. The planner is the keystone.

## Stack (decided; do not change)
- Next.js 16 App Router + React 19 + TypeScript + Tailwind 4. **Next 16 differs from older
  versions: read `AGENTS.md` and the relevant guide in `node_modules/next/dist/docs/` first.**
- v1 is single-user and local-first: state lives in the browser via `createStore`
  (`src/shared/storage.ts`). No accounts, no database, no server-side user data.
- Static knowledge (exercises, substitution graph, tutorials, catalog, citations) is typed
  TypeScript data in the owning lane.
- AI calls go through route handlers in `src/app/api/<lane>/` using `src/shared/ai.ts`
  (Claude API; read the `claude-api` skill first). If `ANTHROPIC_API_KEY` is missing the
  route returns `aiUnavailableResponse()` and the UI must degrade gracefully (manual path).
- Tests: vitest (`src/**/*.test.ts`). Core logic is pure functions and must be unit-tested.

## Lanes and file ownership
| Lane | Owns (and ONLY these) | Route |
|---|---|---|
| gym-builder | `src/features/gym-builder/**`, `src/app/gym/**`, `src/app/api/gym/**` | `/gym` |
| availability ("taken") | `src/features/availability/**` | (components rendered inside `/plan` and `/gym`) |
| planner (plans + alternatives) | `src/features/planner/**`, `src/app/plan/**`, `docs/research/planner/**` | `/plan` |
| load (rep range/goal → weight) | `src/features/load/**`, `src/app/goals/**`, `docs/research/load/**` | `/goals` |
| tutorials | `src/features/tutorials/**`, `src/app/library/**`, `public/tutorials/**` | `/library` |
| form-check | `src/features/form-check/**`, `src/app/form-check/**`, `src/app/api/form-check/**`, `public/form-check/**`, `docs/research/form-check/**` | `/form-check` |
| orchestrator | everything else: `src/shared/**`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/sources/**`, `package.json`, configs, `docs/CONTRACT.md` | |

Rules:
1. **Touch only your lane's files.** All sessions share this one folder with no git, so an
   edit outside your lane can silently overwrite someone else's work. Commit nothing,
   `git init` nothing, switch no branch.
2. **Never edit shared files or `package.json`, never run `npm install`.** If you need a
   shared type changed, an equipment type added, or a dependency, write the exact request in
   `docs/requests/<lane>.md` AND put it at the top of your final report. Until it lands, work
   around it inside your lane (local adapter/type) so you are not blocked.
3. **Import other lanes only through `@/features/<lane>`** (their `index.ts`), using the
   signatures in `src/shared/contracts.ts`. Your `index.ts` must export an object typed with
   your `*Api` interface (e.g. `export const planner: PlannerApi`). If the other lane has not
   landed yet, code against the interface with a mock built from `src/shared/fixtures.ts`.
4. **No duplicated logic.** One owner per concept: inventory + `removed` → gym-builder;
   temporary marks, status, replan policy → availability; exercises, substitution graph, plan
   generation → planner; set logs, goals, load maths → load; cues/media → tutorials. If you
   need something another lane owns, call its API; do not re-implement it.
5. **UI:** use `@/shared/ui` (`Button`, `Card`, `Badge`, `PageHeader`, `Sources`). Mobile-first:
   this is used on a phone in a gym. Accessible labels, works in dark mode.
6. **Dev server:** exactly one runs, started by the orchestrator, at http://localhost:3000.
   Do NOT run `next dev` or `next build` yourself (they fight over `.next/`). Verify with
   `npx tsc --noEmit` (fix only errors in your lane; report others) and
   `npx vitest run src/features/<lane>`, and look at your pages on port 3000.
7. **Use subagents** (the Agent tool) for parallel research/build pieces inside your lane, as
   the product owner asked; you remain responsible for checking what they return.

## Sourcing rules (non-negotiable — the owner's words: "ALL CLAIMS ARE SOURCED AND CITED")
- Every exercise-science claim shown to a user (muscles trained, why X substitutes for Y,
  volume/rep/rest/load guidance, form cues, injury-risk statements) carries `citationIds`.
- A `Citation` (see `src/shared/types.ts`) may be `verified: true` **only if, in this
  project, you fetched its DOI/PubMed page, confirmed authors/year/title/journal match, and
  read the abstract (or full text) and it supports the `supports` sentence.** Never cite from
  memory. Recalled-but-unfetched sources are `verified: false` and the UI never shows them
  (`<Sources>` filters them out). A claim with no verified source must be reworded to what
  the evidence supports, or removed.
- Prefer meta-analyses/systematic reviews and position stands, then RCTs, then EMG/biomechanics
  studies; say what kind of evidence it is. EMG amplitude is not hypertrophy — do not overclaim.
  Where evidence is thin or mixed, say so in the text rather than inventing certainty.
- No fabricated data of any kind: no invented gym inventories, study results, or statistics.
- Citation ids are global: `firstauthor-year-keyword`. Put them in
  `src/features/<lane>/citations.ts`. Reusing another lane's citation id is fine and encouraged.
- This app gives general fitness information, not medical advice; say so where load/form advice appears.

## Cross-feature behaviour (who calls whom)
- `/plan` (planner) gets inventory from `gymBuilder.getInventory`, marks from
  `availability.listMarks`, computes `availability.availableTypeIds`, and generates/adjusts
  plans. It renders availability's `TakenControl` component next to each exercise and calls
  `availability.replanSession(...)` when marks change.
- "Removed from the gym" = `gymBuilder.setItemRemoved(itemId, true)` (called by availability's UI).
- Planner shows `load.recommendLoad(...)` per exercise, passing the item's `loadSpec`, and logs
  sets through `load.logSet`. It links each exercise to `/library/<exerciseId>`.
- Tutorials and form-check key everything on the planner's `ExerciseId`s. Form-check findings
  reference tutorial `FormCue.id`s.
- Fixture ids in `src/shared/fixtures.ts` are guaranteed to exist in the real library.

## Definition of done for any lane
`index.ts` exports the typed API; unit tests for core logic pass; `npx tsc --noEmit` is clean
for your files; your route works on a phone-width viewport on localhost:3000 with and without
data; every user-visible claim has a verified citation; `docs/requests/<lane>.md` lists any
open requests. Your final report states plainly what is done, what is not, what you could not
verify, and anything that needs the orchestrator.

## Stubs and shared components
Every lane already has a stub `src/features/<lane>/index.ts` (and `ui.tsx` for availability and
load) so cross-lane imports compile from day one. The owning lane replaces its stub and must
keep the exported names and prop types:
- `@/features/availability/ui` → `TakenControl(props: TakenControlProps)`
- `@/features/load/ui` → `LoadHint(props: LoadHintProps)`, `SetLogger(props: SetLoggerProps)`
- `index.ts` exports: `gymBuilder`, `availability`, `planner`, `load`, `tutorials`, `formCheck`.
Keep `index.ts` free of React/browser-only imports so it runs in vitest; UI goes in `ui.tsx`.
A lane that calls another lane's stub should behave sensibly on empty results (empty states),
because lanes land at different times.

## Orchestrator decisions (2026-12-15)
- **Shared types extended (all optional, additive):** `SessionItem.unit`, `SubstitutionEdge.evidence`,
  `FormCue.kind`, `FormFinding.kind`, `MediaAsset.reviewedBy/reviewedOn`, `recommendLoad` args `now`/`unit`.
  `LoadSpec` semantics are now documented on the type. `isEquipmentTypeId` uses `Object.hasOwn`.
- **Equipment types:** `stepper` (cardio) added. `balance-trainer` and `foam-roller` are NOT added: no
  exercise in the library uses them, and every non-cardio type must take part in the substitution graph.
- **"Unspecified" catalog equipment** ("cable machines", "benches"): not mapped. We do not infer a specific
  type from a generic listing; the user adds the specific type after cloning.
- **`leg-press-machine`** stays one type; lanes trust `loadSpec.kind`.
- **Uncited cues/findings:** allowed only when marked `kind: "coaching"` and shown labelled as a coaching
  convention. Anything worded as fact, risk or injury needs a verified citation or is removed.
- **Citation metadata:** `doi` and `url` must come from the fetched PubMed/publisher record, never be
  reconstructed. When in doubt set `url` to `https://pubmed.ncbi.nlm.nih.gov/<pmid>/` and omit `doi`.
- **Form check deep link:** `/form-check?exercise=<exerciseId>`.
- **Form check assets:** `@mediapipe/tasks-vision@1.4.0` is installed; its WASM is in `public/form-check/wasm/`.
- **Pose model:** `public/form-check/models/pose_landmarker_full.task` is downloaded and checksum-verified; load model and WASM locally only, no CDN.
- **Brand/model catalog (gym-builder owns it):** `EquipmentItem` gains optional `brand`, `model`, `modelRef`,
  `parentItemId`. A catalogued model maps to ordinary canonical items: its main type plus child items
  (`parentItemId`) for built-in features and chosen attachments, so the planner needs no change. Availability
  treats a child as busy/removed whenever its parent is. Model specs come only from fetched manufacturer pages.
