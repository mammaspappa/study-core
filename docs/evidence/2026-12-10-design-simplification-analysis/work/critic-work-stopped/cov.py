import re, glob, os, json, sys
base="/tmp/claude-0/s/347011750638/scratchpad/design-analysis/fields"
def table_rows(text):
    lines=text.split("\n")
    hdr=None
    for i,l in enumerate(lines):
        if l.startswith("|") and "Proposal" in l and "ID" in l:
            hdr=i;break
    rows=[]
    i=hdr+2
    while i<len(lines) and lines[i].startswith("|"):
        cells=[c.strip() for c in re.split(r"(?<!\\)\|", lines[i].strip().strip("|"))]
        rows.append(cells); i+=1
    hdrcells=[c.strip() for c in lines[hdr].strip().strip("|").split("|")]
    return hdrcells, rows
# id families
fam={
 "JF":("JF-",2,1,23),"Q":("Q-",2,1,41),"RDR":("RDR-",2,1,22),"W":("W-",2,1,30),"RSK":("RSK-",2,1,25),"WP":("WP",2,0,20),"G":("G",1,0,7)}
def expand(text):
    found=set()
    # ranges: X-01…X-05, X-01–X-05, X-01 to X-05, X-01-X-05
    for k,(p,w,lo,hi) in fam.items():
        pe=re.escape(p)
        num=r"(\d{%d})"%w if w>1 else r"(\d)"
        # explicit
        for m in re.finditer(r"(?<![A-Za-z])"+pe+num+r"(?!\d)",text):
            found.add(f"{p}{m.group(1)}")
        # ranges
        rng=r"(?<![A-Za-z])"+pe+num+r"\s*(?:…|\.\.\.|–|—|-|to|till)\s*(?:"+pe+r")?"+num+r"(?!\d)"
        for m in re.finditer(rng,text):
            a,b=int(m.group(1)),int(m.group(2))
            if a<b and b-a<40:
                for n in range(a,b+1):
                    found.add(f"{p}{str(n).zfill(w)}")
    for m in re.finditer(r"REQ-([A-Z]{3})",text):
        found.add("AREA-"+m.group(1))
    # bare area mentions like "REQ-ACC" or "ACC area"
    return found
allids=set()
for k,(p,w,lo,hi) in fam.items():
    for n in range(lo,hi+1): allids.add(f"{p}{str(n).zfill(w)}")
areas="ACC ASM AUD CON DAT DEV DOC ELG ENR FBK GOV INT MDR OPS PRV RND SAF SCH SEC STU WDR".split()
for a in areas: allids.add("AREA-"+a)
mode=sys.argv[1] if len(sys.argv)>1 else "idcol"
cov={}
for f in sorted(glob.glob(base+"/F*.md")):
    t=open(f,encoding="utf-8").read()
    h,rows=table_rows(t)
    name=os.path.basename(f)[:3]
    if mode=="idcol":
        txt="\n".join(r[0] for r in rows)
    elif mode=="row":
        txt="\n".join(" | ".join(r) for r in rows)
    else:
        txt=t
    for i in expand(txt): cov.setdefault(i,set()).add(name)
missing=sorted(allids-set(cov))
print(mode, "missing:", missing)
json.dump({k:sorted(v) for k,v in cov.items()},open(f"/tmp/claude-0/s/347011750638/scratchpad/critic/cov_{mode}.json","w"),indent=0)
