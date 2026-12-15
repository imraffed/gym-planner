#!/usr/bin/env python3
"""
Mechanical citation verification for the planner lane.

For every candidate citation in docs/research/planner/candidates/*.json this script
re-fetches the PubMed record (E-utilities efetch, XML) and checks:
  1. the PMID resolves and the title matches the candidate title,
  2. first author surname and year match,
  3. the candidate `quote` is a verbatim substring of the fetched abstract.
Only entries passing all three are emitted as verified. Authors/year/title/journal/DOI in
the output are taken FROM PUBMED, not from the candidate. The human/agent step that
remains (and was done by the lane owner) is reading that quote+supports pair for sense.

Usage: python3 docs/research/planner/tools/verify.py <cache_dir> <out_json>
"""
import json, re, sys, time, glob, os, urllib.request, difflib, html
import xml.etree.ElementTree as ET

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
cache_dir, out_path = sys.argv[1], sys.argv[2]
os.makedirs(cache_dir, exist_ok=True)

def norm(s):
    s = html.unescape(s or "")
    s = s.replace(" ", " ").replace(" ", " ")
    s = re.sub(r"[‐-―−]", "-", s)
    s = re.sub(r"[‘’]", "'", s)
    s = re.sub(r"[“”]", '"', s)
    return re.sub(r"\s+", " ", s).strip().lower()

def loose(s):
    return re.sub(r"[^a-z0-9]+", "", norm(s))

def fetch(pmids):
    todo = [p for p in pmids if not os.path.exists(f"{cache_dir}/{p}.xml")]
    for i in range(0, len(todo), 50):
        chunk = todo[i:i+50]
        url = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&retmode=xml&id=" + ",".join(chunk)
        xml = urllib.request.urlopen(url, timeout=60).read().decode("utf8")
        root = ET.fromstring(xml)
        for art in list(root):
            pm = art.find(".//PMID")
            if pm is not None:
                open(f"{cache_dir}/{pm.text}.xml", "w").write(ET.tostring(art, encoding="unicode"))
        time.sleep(0.5)

def text(el):
    return "".join(el.itertext()) if el is not None else ""

def parse(pmid):
    p = f"{cache_dir}/{pmid}.xml"
    if not os.path.exists(p): return None
    art = ET.parse(p).getroot()
    book = art.tag == "PubmedBookArticle"
    title = text(art.find(".//ArticleTitle")) or text(art.find(".//BookTitle"))
    abstract = " ".join(text(a) for a in art.findall(".//Abstract/AbstractText"))
    authors = []
    for a in art.findall(".//AuthorList[@Type='authors']/Author") or art.findall(".//AuthorList/Author"):
        ln, ini = text(a.find("LastName")), text(a.find("Initials"))
        if ln: authors.append(f"{ln} {ini}".strip())
        elif text(a.find("CollectiveName")): authors.append(text(a.find("CollectiveName")).strip())
    year = text(art.find(".//JournalIssue/PubDate/Year")) or text(art.find(".//JournalIssue/PubDate/MedlineDate"))[:4] or text(art.find(".//ArticleDate/Year")) or text(art.find(".//Book/PubDate/Year")) or text(art.find(".//ContributionDate/Year"))
    eyear = text(art.find(".//ArticleDate/Year"))
    journal = text(art.find(".//Journal/ISOAbbreviation")) or text(art.find(".//Journal/Title")) or (text(art.find(".//Book/BookTitle")) + " [Internet]. " + text(art.find(".//Book/Publisher/PublisherName")) if book else "")
    # The article's own DOI only: ELocationID, else the record-level id list. (A descendant
    # search would also pick up DOIs of the paper's cited references.)
    doi = ""
    for e in art.findall(".//Article/ELocationID"):
        if e.get("EIdType") == "doi": doi = (e.text or "").strip()
    if not doi:
        for e in art.findall("./PubmedData/ArticleIdList/ArticleId") + art.findall("./PubmedBookData/ArticleIdList/ArticleId"):
            if e.get("IdType") == "doi": doi = (e.text or "").strip()
    return dict(title=title.strip().rstrip("."), abstract=abstract, authors=authors, year=year, eyear=eyear, journal=journal, doi=doi, book=book)

cands = {}
edges, muscles = [], []
for f in sorted(glob.glob(f"{ROOT}/candidates/*.json")):
    if os.path.basename(f).startswith("_"): continue
    region = os.path.basename(f)[:-5]
    d = json.load(open(f))
    for c in d.get("citations", []):
        c["_region"] = region
        cands.setdefault(c["id"], []).append(c)
    for e in d.get("edges", []): e["_region"] = region; edges.append(e)
    for m in d.get("muscles", []): m["_region"] = region; muscles.append(m)

# The same paper found by two agents under two ids: keep one id per PMID (alphabetically first)
# and point every edge / muscle reference at it.
by_pmid = {}
for cid in sorted(cands):
    for c in cands[cid]: by_pmid.setdefault(str(c.get("pmid")), cid)
alias = {cid: by_pmid[str(cs[0].get("pmid"))] for cid, cs in cands.items()}
for cid, canon in alias.items():
    if cid != canon: cands[canon].extend(cands.pop(cid))
for x in edges + muscles: x["citationIds"] = list(dict.fromkeys(alias.get(c, c) for c in x.get("citationIds", [])))

fetch(sorted({str(c["pmid"]) for cs in cands.values() for c in cs if c.get("pmid")}))

ok, bad = [], []
for cid, cs in sorted(cands.items()):
    pmids = {str(c.get("pmid")) for c in cs}
    if len(pmids) > 1:
        bad.append((cid, f"same id used for different PMIDs {sorted(pmids)}")); continue
    cs = [x for x in cs if x["id"] == cid] + [x for x in cs if x["id"] != cid]
    c = cs[0]
    rec = parse(str(c.get("pmid")))
    if not rec: bad.append((cid, "PMID did not resolve")); continue
    problems = []
    ratio = difflib.SequenceMatcher(None, loose(rec["title"]), loose(c.get("title", ""))).ratio()
    if ratio < 0.9: problems.append(f"title mismatch ({ratio:.2f}): pubmed='{rec['title']}'")
    first = norm(rec["authors"][0].split(" ")[0]) if rec["authors"] else ""
    if rec["authors"] and " " in rec["authors"][0] and len(rec["authors"][0].split(" ")) > 3: first = norm(rec["authors"][0])  # collective author
    if not first or loose(first) not in loose(c.get("authors", "")): problems.append(f"first author mismatch: pubmed='{rec['authors'][:1]}'")
    years = {rec["year"], rec["eyear"]} - {""}
    if str(c.get("year")) not in years: problems.append(f"year mismatch: pubmed={sorted(years)}")
    quotes = [x["quote"] for x in cs]
    if not all(norm(q) in norm(rec["abstract"]) for q in quotes if q): problems.append("quote not found verbatim in abstract")
    if not all(len(q or "") >= 40 for q in quotes): problems.append("quote missing/too short")
    cd = [x.get("doi", "").strip().lower() for x in cs if x.get("doi")]
    if rec["doi"] and any(d != rec["doi"].lower() for d in cd): problems.append(f"doi mismatch: pubmed={rec['doi']} candidate={cd}")
    if problems: bad.append((cid, "; ".join(problems))); continue
    au = rec["authors"]
    ok.append(dict(
        id=cid, authors=", ".join(au) if len(au) <= 6 else ", ".join(au[:3]) + ", et al.",
        year=int(c["year"]), title=rec["title"], journal=rec["journal"], doi=rec["doi"], pmid=str(c["pmid"]),
        # one paper found by two agents for two claims: keep both claim sentences
        studyType=c["studyType"], supports=" ".join(dict.fromkeys([c["supports"].strip()] + [x["supports"].strip() for x in cs[1:] if x["id"] != cid])), quote=c["quote"], regions=sorted({x["_region"] for x in cs}),
        altSupports=[x["supports"] for x in cs[1:]],
    ))

json.dump(dict(aliases={k: v for k, v in alias.items() if k != v}, verified=ok, rejected=[dict(id=i, why=w) for i, w in bad], edges=edges, muscles=muscles), open(out_path, "w"), indent=1)
print(f"verified {len(ok)}  rejected {len(bad)}  edges {len(edges)}")
for i, w in bad: print("REJECT", i, "::", w)
