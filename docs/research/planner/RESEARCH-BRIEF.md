# Research brief for planner research agents

You are one of several research agents building the evidence library for a gym workout
planner. The product owner's rule: **ALL CLAIMS ARE SOURCED AND CITED; nothing from memory.**

## How to research (mechanical, verifiable)
Use `curl` against PubMed E-utilities (no API key; keep under 3 requests/second; do NOT send
any email address or personal identifier):
- search:   `curl -s "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&retmode=json&retmax=15&term=<url-encoded query>"`
- abstract: `curl -s "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=<PMID>&rettype=abstract&retmode=text"`
You may recall from memory that a paper *exists* in order to search for it, but every fact you
record (authors, year, title, journal, DOI, and what it found) must come from the fetched
record. If a record has no abstract, or the abstract does not clearly support the sentence,
drop it or reword the sentence to what the abstract says. Do not guess PMIDs.

Preference order: meta-analyses / systematic reviews / position stands, then longitudinal
RCTs comparing hypertrophy or strength, then EMG / biomechanics. EMG shows activation, not
growth: say "EMG" in the `supports` sentence when that is what it is. Where no head-to-head
trial exists, say so; a substitution may then rest on shared joint action / muscle function,
and needs an anatomy or biomechanics source that is in PubMed (StatPearls anatomy chapters
have PMIDs and abstracts-as-intro text; reviews of muscle function also work).

## Output: exactly two files, and touch nothing else
1. `docs/research/planner/<region>.md` — readable evidence notes: per topic, the claim, the
   evidence type, the citation id(s), what is thin or mixed, what you could not find.
2. `docs/research/planner/candidates/<region>.json` — machine-checkable, this shape:
```json
{
  "citations": [
    {
      "id": "firstauthor-year-keyword",          // lowercase kebab, e.g. "schoenfeld-2017-volume-dose-response"
      "pmid": "27433992",
      "doi": "10.1080/02640414.2016.1210197",    // from the fetched record; omit if none
      "authors": "Schoenfeld BJ, Ogborn D, Krieger JW",   // as PubMed lists; if >6 use first 3 + "et al."
      "year": 2017,
      "title": "...",                             // exact PubMed title
      "journal": "J Sports Sci",
      "studyType": "meta_analysis",               // meta_analysis|systematic_review|rct|crossover|emg|biomechanics|cohort|position_stand|narrative_review|textbook
      "supports": "One plain sentence stating the claim this app makes that the paper supports.",
      "quote": "A VERBATIM sentence or phrase (15-60 words) copied from the fetched abstract that backs the supports sentence."
    }
  ],
  "edges": [
    { "from": "exercise-id", "to": "exercise-id", "quality": "good|acceptable|suboptimal",
      "rationale": "One sentence shown to the user: why `to` can replace `from`, and what is lost if anything.",
      "citationIds": ["..."], "evidence": "trial|emg|joint_action" }
  ],
  "muscles": [ { "scope": "pattern:<movementPattern>" , "citationIds": ["..."] }, { "scope": "exercise:<exercise-id>", "citationIds": ["..."] } ]
}
```
The `quote` will be machine-checked as a substring of the PubMed abstract, so copy it exactly
(one contiguous span, no ellipses, no paraphrase). An entry whose quote is not found is discarded.
Citation ids are global across files; if two agents pick the same paper the same id pattern
(first author surname, year, 1-3 keyword words) makes them collide harmlessly.

## Edges (the substitution graph)
Exercise ids, names, patterns, muscles and equipment are in
`src/features/planner/data/exercises.ts` (read it; use ids exactly; do not edit it).
An edge `from → to` means "if `from` is unavailable, do `to`". Directions are separate
entries (A→B good does not imply B→A good, though often it does). Quality:
- `good`: same joint actions and prime movers, comparable loading; ideally a trial or EMG comparison.
- `acceptable`: same prime movers but a real difference (stability, range, loading ceiling, one head/region emphasised).
- `suboptimal`: keeps some of the target muscles but loses a primary one or cannot be loaded comparably.
Goals for the exercises in your region: every exercise has ≥3 outgoing and ≥1 incoming edge,
and for every piece of equipment an exercise needs, at least one of its targets does not need
that equipment (so "machine is taken" always has a way out; include a low-equipment option
where an honest one exists). Rationales must be modest and true to the cited evidence: no
"proven", no invented numbers. An edge resting only on anatomy must say so plainly, e.g.
"Same joint action (elbow extension) and prime mover; no head-to-head trial."
Every edge needs ≥1 citation id that appears in your `citations` list.

## Budget
Aim for 20-40 solid citations, not hundreds. Stop when your topics are covered. An honest
"thin evidence" note beats a long hunt. Finish by replying with: counts, the thinnest
claims, and anything you could not find.
