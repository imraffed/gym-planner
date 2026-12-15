// Orchestrator audit: compares every citation's PMID/DOI/title/year with the PubMed record.
// Usage: node scripts/verify-citations.mjs   (network: NCBI E-utilities, sends PMIDs only)
const lanes = ["gym-builder", "availability", "planner", "load", "tutorials", "form-check"];
const norm = (s) => (s ?? "").toLowerCase().replace(/<[^>]+>/g, "").replace(/[^a-z0-9]+/g, " ").trim();
let problems = 0, total = 0, noPmid = 0;
for (const lane of lanes) {
  const { CITATIONS } = await import(`../src/features/${lane}/citations.ts`);
  const withPmid = CITATIONS.filter((c) => c.pmid);
  noPmid += CITATIONS.filter((c) => c.verified && !c.pmid).length;
  total += CITATIONS.length;
  const recs = {};
  for (let i = 0; i < withPmid.length; i += 150) {
    const ids = withPmid.slice(i, i + 150).map((c) => c.pmid).join(",");
    const r = await fetch(`https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&retmode=json&id=${ids}`);
    Object.assign(recs, (await r.json()).result);
    await new Promise((r) => setTimeout(r, 400));
  }
  for (const c of withPmid) {
    const rec = recs[c.pmid];
    const issues = [];
    if (!rec || rec.error) issues.push("PMID not found");
    else {
      const doi = rec.articleids?.find((a) => a.idtype === "doi")?.value;
      if (c.doi && doi && c.doi.toLowerCase() !== doi.toLowerCase()) issues.push(`doi ${c.doi} != pubmed ${doi}`);
      if (c.doi && !doi) issues.push(`doi ${c.doi} but pubmed has none`);
      const a = norm(c.title), b = norm(rec.title);
      if (!(a.startsWith(b.slice(0, 40)) || b.startsWith(a.slice(0, 40)))) issues.push(`title mismatch: pubmed "${rec.title}"`);
      const y = Number((rec.pubdate || "").slice(0, 4)), ey = Number((rec.epubdate || "").slice(0, 4));
      if (y && Math.abs(y - c.year) > 1 && !(ey && Math.abs(ey - c.year) <= 1)) issues.push(`year ${c.year} != ${y}`);
      const fa = norm(rec.sortfirstauthor).split(" ")[0];
      if (fa && !norm(c.authors).includes(fa)) issues.push(`first author "${rec.sortfirstauthor}" not in authors`);
      if (c.url?.includes("doi.org/") && doi && !c.url.toLowerCase().includes(doi.toLowerCase())) issues.push(`url does not match pubmed doi`);
    }
    if (issues.length) { problems++; console.log(`[${lane}] ${c.id} (PMID ${c.pmid}, verified=${c.verified})\n   - ${issues.join("\n   - ")}`); }
  }
  console.log(`== ${lane}: ${CITATIONS.length} citations, ${withPmid.length} with PMID`);
}
console.log(`\n${problems} citations with problems out of ${total}; ${noPmid} verified citations have no PMID (not checked here).`);
