# Research brief for tutorial technique claims (tutorials lane)

You are a research subagent for the "tutorials" lane of a gym-planner website. The owner requires
that ALL exercise claims shown to users are cited to high-quality scientific literature, and that
nothing is cited from memory.

## Hard rules
- Write ONLY the one output file you are given (under `src/features/tutorials/research/`). Edit no
  other file. Run no npm/next/git commands.
- A citation counts as **verified** only if, in this run, you actually fetched its PubMed page
  (`https://pubmed.ncbi.nlm.nih.gov/<PMID>/`) or DOI landing page, saw that authors / year / title /
  journal match, and read the abstract (or open full text) and it supports the claim sentence.
  If a fetch fails or the abstract does not clearly support the claim, either drop it or record it
  with `"verified": false` and say why in `note`. Never fill in PMIDs, DOIs, authors or findings from
  memory: copy them from the fetched page.
- Useful search route: PubMed E-utilities work without a key, e.g.
  `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&retmode=json&term=...`
  and `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=<PMID>&rettype=abstract&retmode=text`
  (curl via Bash is fine; it returns authors, title, journal, year, DOI and abstract in plain text).
  Fetching via efetch counts as fetching the PubMed record.
- Prefer position stands, systematic reviews/meta-analyses, technique reviews (e.g. NSCA Strength &
  Conditioning Journal, Sports Medicine), then biomechanics/EMG studies. Record the evidence type.
- EMG amplitude is not hypertrophy. Word `supports` as what the study measured ("higher EMG
  amplitude", "greater joint moment"), not as outcomes it did not measure.
- Do NOT assert injury-risk claims the literature does not support (e.g. blanket "knees past toes is
  dangerous", "behind-the-neck always injures shoulders"). If a popular claim is unsupported or
  contradicted, list it under `unsupportedClaims` with the source that bears on it.
- Aim for quality over quantity: roughly 8-14 verified sources for your region, each tied to
  concrete, usable technique statements.

## Output file format (JSON, valid, UTF-8)
{
  "region": "...",
  "citations": [
    {
      "id": "firstauthor-year-keyword",        // lowercase kebab, e.g. "escamilla-2001-squat-knee-biomechanics"
      "authors": "Escamilla RF",               // as on PubMed, max ~6 then "et al."
      "year": 2001,
      "title": "...",                          // exact
      "journal": "...",
      "doi": "...",                            // if shown
      "pmid": "...",
      "url": "https://pubmed.ncbi.nlm.nih.gov/<PMID>/",
      "studyType": "meta_analysis|systematic_review|rct|crossover|emg|biomechanics|cohort|position_stand|narrative_review|textbook",
      "supports": "One sentence: the specific claim this source supports, worded no stronger than the abstract.",
      "verified": true,
      "evidenceExcerpt": "<= 30 words quoted or closely paraphrased from the abstract that back the claim",
      "note": "anything a careful editor should know (population, load, limitations)"
    }
  ],
  "claims": [
    {
      "exercises": ["barbell-back-squat", "goblet-squat"],   // free-text exercise names ok if no id known
      "kind": "cue|mistake|muscles|setup",
      "statement": "User-facing sentence, hedged to what the evidence shows.",
      "citationIds": ["..."]
    }
  ],
  "unsupportedClaims": [
    { "claim": "...", "whatEvidenceSays": "...", "citationIds": ["..."] }
  ],
  "conventionCues": [
    "Common coaching cues for these exercises that you found NO direct evidence for; these will be shown as cues, not facts."
  ]
}

Finish by re-reading your JSON file to confirm it parses (e.g. `python3 -c "import json;json.load(open(PATH))"`),
then reply with a 10-line summary: number verified, number unverified, and the most important findings/caveats.
