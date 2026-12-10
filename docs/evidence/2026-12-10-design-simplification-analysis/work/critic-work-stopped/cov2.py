import re, glob, os, json
exec(open("cov.py").read().split("mode=sys.argv")[0])
def explicit(text):
    found=set()
    for k,(p,w,lo,hi) in fam.items():
        pe=re.escape(p); num=r"(\d{%d})"%w if w>1 else r"(\d)"
        for m in re.finditer(r"(?<![A-Za-z])"+pe+num+r"(?!\d)",text):
            found.add(f"{p}{m.group(1)}")
    return found
cov={}
ranges={}
for f in sorted(glob.glob(base+"/F*.md")):
    t=open(f,encoding="utf-8").read()
    h,rows=table_rows(t)
    name=os.path.basename(f)[:3]
    for r in rows:
        for i in explicit(r[0]): cov.setdefault(i,set()).add(name)
        e=expand(r[0])-explicit(r[0])
        for i in e: ranges.setdefault(i,[]).append((name,r[0][:120]))
missing=sorted(i for i in allids if not i.startswith("AREA") and i not in cov)
print("not explicit in ID column:",missing)
for m in missing:
    print(m, ranges.get(m,[])[:3])
