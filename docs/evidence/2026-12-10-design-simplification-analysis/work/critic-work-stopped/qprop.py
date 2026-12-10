import json,re,sys
r=json.load(open('../synth/rows_full.json'))
pref=sys.argv[1]; w=int(sys.argv[2]); hi=int(sys.argv[3])
for n in range(1 if pref!='WP' and pref!='G' else 0,hi+1):
    i=f"{pref}{str(n).zfill(w)}"
    pat=re.compile(r"(?<![A-Za-z])"+re.escape(i)+r"(?!\d)")
    out=[]
    for x in r:
        if pat.search(x['ID']):
            out.append(f"{x['field']}:{x['Proposal'].strip('* ')}")
    print(i, '; '.join(out))
