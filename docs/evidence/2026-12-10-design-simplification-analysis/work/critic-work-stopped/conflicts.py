import json,re,collections
r=json.load(open('../synth/rows_full.json'))
tok=re.compile(r"(REQ-[A-Z]{3}-\d{3}|WP\d{2}-T\d{2}|RDR-\d{2}(?: pt\.? ?\d+)?|\bF-\d{2}\b|\bQ-\d{2}\b|\bJF-\d{2}\b|\bRSK-\d{2}\b|\bW-\d{2}\b)")
m=collections.defaultdict(list)
for i,x in enumerate(r):
    ids=set(tok.findall(x['ID']))
    nids=len(ids)
    for t in ids:
        m[t].append((x['field'],x['Proposal'].strip('* '),nids,i))
strong={'cut','defer'}
for t,v in sorted(m.items()):
    props={p for f,p,n,i in v}
    fields={f for f,p,n,i in v}
    if len(fields)<2: continue
    # conflict: keep vs cut, or cut vs anything non-cut where both rows small (<=4 ids)
    small=[(f,p,n,i) for f,p,n,i in v if n<=4]
    sp={p for f,p,n,i in small}; sf={f for f,p,n,i in small}
    if len(sf)>=2 and (('cut' in sp and ('keep' in sp or 'robust-design' in sp)) or ('keep' in sp and 'defer' in sp) ):
        print(t, [(f,p,n) for f,p,n,i in small])
