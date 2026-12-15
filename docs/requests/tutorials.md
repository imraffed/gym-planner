# Requests from the tutorials lane (to the orchestrator)

Status 2026-12-15. Resolved items are kept for the record.

## Open

1. **Owner decision: Higgsfield plan/credits.** The connector is connected but refuses image
   generation on this account ("Requires basic plan or higher"; plan free, 0 credits). No AI
   images exist; pages show a labelled "Photos and video not available yet" note, or third-party
   video where one exists. Connector quote: 1 credit per 1k image on the default model.
   Start + end image for all 143 exercises = 286 images = about 286 credits before rejects; at
   an assumed 30-50% reject/regenerate rate for anatomy and technique errors, budget about
   370-430 credits. A 5-exercise pilot is 10 images (about 10-15 credits). Video not priced.

2. **Human review of third-party videos.** 37 external videos on 26 exercises (official channels
   of NASM, ACE, NSCA, UCLA Recreation, Missouri State University Campus Recreation, Mayo
   Clinic; two public-domain US government clips on Wikimedia Commons as links). Each id, title
   and channel was confirmed with YouTube oEmbed. **Nobody has watched them** against the written
   cues. `MediaAsset.reviewedBy/reviewedOn` are left unset until someone does.

3. **Same paper under two ids across lanes.** About 50 papers are cited by both planner and
   tutorials under different ids (different `supports`: muscles worked vs technique), so
   `/sources` lists them twice. Nine had the *same* id; because `getCitation` keeps the first
   declaration, my `supports` was shadowed by the planner's, so I renamed mine (see the header
   of `src/features/tutorials/citations.ts`). Suggest `/sources` de-duplicates by PMID and
   shows every `supports`, or the registry allows several `supports` per citation.

4. **One verified citation has no PMID:** `contreras-2011-to-crunch-or-not` (Strength and
   Conditioning Journal, doi 10.1519/SSC.0b013e3182259d05; not indexed in PubMed). Verified by:
   Crossref metadata fetched for the DOI (title, authors, journal, 2011 match), and the
   publisher's free full text opened via the DOI; the claim is supported by its Practical
   Applications and Conclusion sections (the published summary only states the aim).

## Resolved
- `FormCue.kind` and `MediaAsset.reviewedBy/reviewedOn` added to shared types: `kind` is set
  on every cue (`data/helpers.ts`), tested.
- Planner citation DOIs corrected by the orchestrator.
- Form-check deep link `/form-check?exercise=<id>` is shown only for
  `formCheck.supportedExerciseIds()`.
