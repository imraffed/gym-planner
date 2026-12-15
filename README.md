# Gym Planner

Workout plans built around the equipment your gym actually has, and what is free right now.

- **My gym**: record equipment by hand (generic types, or 204 sourced brand models across 10 brands), start from a gym chain's published equipment list, or from photos (needs a server and an API key).
- **Workout**: plans from popular evidence-based templates, filled with exercises your equipment allows. 143 exercises and 702 pre-planned, cited alternatives; you can also choose your own swap and get a gentle note if it is a weaker match.
- **Taken**: mark a machine taken for now, until a time, for the day, or removed from the gym. Strength sessions move the exercise later; circuits swap it straight away.
- **Goals**: pick a goal and rep range and get a weight to load, snapped to what the equipment can be set to.
- **Exercise library**: written tutorials with cited form cues for every exercise, and embedded videos from official channels where available.
- **Form check**: analyses a side-view video of a set on your device and reports a short, fixed list of measurable things. The video never leaves the device.
- **Sources**: every training claim links to a study that was fetched and checked.

General fitness information, not medical advice.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # unit tests
npm run typecheck
```

Optional, for the AI features (photo recognition, AI rewording of form-check notes): copy `.env.example` to `.env.local` and set `ANTHROPIC_API_KEY`. Without it those features show a clear "not available" state and everything else works.

## Deploy

**GitHub Pages (static, current live setup).** Every push to `main` runs `.github/workflows/deploy-pages.yml`: type check, tests, then a static export served under `/<repo-name>`. A static host cannot run server code, so the two AI endpoints are left out of that build and the app hides those features.

**A server host (Vercel, Fly.io, any Node host)**, if you want the AI features: `npm run build && npm start`, with `ANTHROPIC_API_KEY` set. `src/proxy.ts` rate-limits the AI endpoints (`AI_RATE_LIMIT_PER_10_MIN`, default 20 per client; `AI_RATE_LIMIT_GLOBAL_PER_DAY`, default 2000). On serverless hosts that limit is per instance, so also set a spend limit on the API key.

## Things to know

- **Single user, local-first.** There are no accounts and no database. Gyms, plans, logs and form-check results live in the browser's storage on that device and do not sync.
- **Evidence.** 430 citations, all with metadata matching PubMed (`node scripts/verify-citations.mjs`). An independent read of a random 60 against their abstracts is in `docs/research/claim-audit.md`; the rest have not had that second read. Most substitution edges rest on shared joint action rather than head-to-head trials, and the app labels which is which.
- **Not yet verified:** photo recognition and AI rewording against the live API; the app on a real phone; form-check accuracy on loaded barbell lifts (no published validation exists); the embedded third-party videos against the written cues.
- **No tutorial images yet.** Pages show written tutorials and third-party video only.
- **Brand catalog.** Model specs come from manufacturer pages; most entries were read by a research agent and one per brand was re-checked. Where a spec is not published the app uses a typical default and says so.

## Layout

`docs/CONTRACT.md` describes how the code is organised: one folder per feature under `src/features/`, shared types in `src/shared/`, and each feature's public API in its `index.ts`. Research notes are under `docs/research/`. `tools/token-widget/` is an unrelated macOS menu-bar utility that tracks token usage for the build sessions.
