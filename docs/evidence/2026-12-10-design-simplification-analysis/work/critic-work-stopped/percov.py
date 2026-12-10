import json,re
exec(open("cov.py").read().split("mode=sys.argv")[0])
r=json.load(open('../synth/rows_full.json'))
def explicit(text):
    found=set()
    for k,(p,w,lo,hi) in fam.items():
        pe=re.escape(p); num=r"(\d{%d})"%w if w>1 else r"(\d)"
        for m in re.finditer(r"(?<![A-Za-z])"+pe+num+r"(?!\d)",text):
            found.add(f"{p}{m.group(1)}")
    for m in re.finditer(r"REQ-([A-Z]{3})",text): found.add("AREA-"+m.group(1))
    return found
cov={}
for x in r:
    for i in explicit(x['ID']): cov.setdefault(i,[]).append((x['field'],x['Proposal'].strip('* '),x['ID'][:100]))
order=sorted(allids,key=lambda s:(re.sub(r'\d','',s),s))
for i in order:
    v=cov.get(i,[])
    if len(v)<=1: print(i,len(v),v)
