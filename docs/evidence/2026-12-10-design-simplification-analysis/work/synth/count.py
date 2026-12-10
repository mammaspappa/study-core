import re, sys, json, glob, os, collections
base = sys.argv[1]
vocab = ["keep","simplify","assume-default","robust-design","confirm-fact","huvudman-decision","legal-opinion","cut","defer"]
out = {}
rows_all = []
for f in sorted(glob.glob(os.path.join(base,"F*.md"))):
    name = os.path.basename(f).split("-")[0]
    lines = open(f,encoding="utf-8").read().split("\n")
    # find first table header with Proposal
    hdr_idx = None
    for i,l in enumerate(lines):
        if l.startswith("|") and "Proposal" in l:
            hdr_idx = i; break
    hdr = [c.strip() for c in lines[hdr_idx].strip().strip("|").split("|")]
    pcol = hdr.index("Proposal"); idcol = 0
    wcol = hdr.index("Who answers") if "Who answers" in hdr else None
    ecol = hdr.index("Effort saved") if "Effort saved" in hdr else None
    cnt = collections.Counter()
    i = hdr_idx+2
    while i < len(lines) and lines[i].startswith("|"):
        cells = [c.strip() for c in re.split(r"(?<!\\)\|", lines[i].strip().strip("|"))]
        if len(cells) < len(hdr):
            i+=1; continue
        p = cells[pcol].lower().strip("* `")
        m = None
        for v in vocab:
            if p.startswith(v): m=v; break
        cnt[m or ("?"+p[:30])] += 1
        rows_all.append({"field":name,"id":cells[idcol],"proposal":m or p, "who": cells[wcol] if wcol is not None else "", "effort": cells[ecol] if ecol is not None else ""})
        i+=1
    out[name]=dict(cnt)
print(json.dumps(out,indent=1,ensure_ascii=False))
tot = collections.Counter()
for v in out.values(): tot.update(v)
print(json.dumps(dict(tot),ensure_ascii=False), sum(tot.values()))
json.dump(rows_all, open(os.path.join(os.path.dirname(__file__),"rows.json"),"w"),ensure_ascii=False,indent=0)
