import json,os
order=['rep-ranges','rir-rpe','progression','starting-load','rm-prediction']
alias={'acsm-2009-progression':'acsm-2009-progression-models','halperin-2022-rir-accuracy':'halperin-2022-rtf-accuracy-meta'}
override={
 # PubMed record has no abstract; read by a research subagent from a university repository page only, not re-checked.
 'graham-2021-rir-vs-fixed':{'verified':False},
}
seen={};out=[]
for t in order:
    f=f'docs/research/load/{t}.citations.json'
    if not os.path.exists(f): print('missing',f); continue
    for c in json.load(open(f)):
        if not c.get('pmid'): continue  # recalled-from-memory sources stay in the research JSON only
        cid=alias.get(c['id'],c['id'])
        if cid in seen:
            assert seen[cid].get('pmid')==c.get('pmid'),(cid)
            continue
        c=dict(c); c['id']=cid; c.update(override.get(cid,{}))
        c.pop('evidenceNote',None)
        c['title']=c['title'].rstrip('.')  # <Sources> adds the full stop; matches other lanes' copies
        if not c['verified']: c.pop('verifiedOn',None)
        seen[cid]=c; out.append(c)
keys=['id','authors','year','title','journal','doi','pmid','url','studyType','supports','verified','verifiedOn']
types={"meta_analysis","systematic_review","rct","crossover","emg","biomechanics","cohort","position_stand","narrative_review","textbook"}
lines=['import type { Citation } from "@/shared/types";','',
'/**',' * Citations owned by the load lane. Merged by src/shared/citations.ts.',
' * GENERATED from docs/research/load/*.citations.json (which also hold an evidence note per source).',
' * verified: true = PubMed record fetched in this project on the date shown, metadata matched, and the',
' * abstract (or open full text) read and found to support `supports`.',' */','export const CITATIONS: Citation[] = [']
for c in out:
    assert c['studyType'] in types,c
    if not c.get('url'): c['url']='https://www.worldcat.org/search?q='+c['title'].replace(' ','+') if not c.get('pmid') else f"https://pubmed.ncbi.nlm.nih.gov/{c['pmid']}/"
    lines.append('  {')
    for k in keys:
        if c.get(k) is None: continue
        lines.append(f'    {k}: {json.dumps(c[k],ensure_ascii=False)},')
    lines.append('  },')
lines.append('];');lines.append('')
open('src/features/load/citations.ts','w').write('\n'.join(lines))
print(len(out),'citations;',sum(c['verified'] for c in out),'verified;',[c['id'] for c in out if not c['verified']])
