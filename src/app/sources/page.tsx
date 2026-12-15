import { ALL_CITATIONS } from "@/shared/citations";
import { PageHeader } from "@/shared/ui";

export default function SourcesPage() {
  // One entry per paper (keyed by PMID/DOI); lanes may cite the same paper for different claims.
  const byPaper = new Map<string, { c: (typeof ALL_CITATIONS)[number]; supports: string[] }>();
  for (const c of ALL_CITATIONS) {
    if (!c.verified) continue;
    const key = c.pmid ? `pmid:${c.pmid}` : c.doi ? `doi:${c.doi.toLowerCase()}` : c.id;
    const entry = byPaper.get(key);
    if (!entry) byPaper.set(key, { c, supports: [c.supports] });
    else if (!entry.supports.includes(c.supports)) entry.supports.push(c.supports);
  }
  const cites = [...byPaper.values()].sort((a, b) => a.c.authors.localeCompare(b.c.authors));
  return (
    <>
      <PageHeader
        title="Sources"
        subtitle="Every training claim in this app links to a study we fetched and checked against the claim it supports."
      />
      {cites.length === 0 ? (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">No verified sources yet.</p>
      ) : (
        <ol className="list-decimal space-y-3 pl-5 text-sm">
          {cites.map(({ c, supports }) => (
            <li key={c.id}>
              {c.authors} ({c.year}). {c.title}. <em>{c.journal}</em>.{" "}
              <a className="underline" href={c.url} target="_blank" rel="noreferrer">
                {c.doi ? `doi:${c.doi}` : `PMID ${c.pmid}`}
              </a>
              <ul className="mt-1 list-disc pl-5 text-zinc-600 dark:text-zinc-400">
                {supports.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}
