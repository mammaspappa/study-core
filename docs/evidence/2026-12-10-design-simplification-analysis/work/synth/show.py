import json,sys
rows=json.load(open('rows_full.json'))
want=sys.argv[1]; n=int(sys.argv[2]) if len(sys.argv)>2 else 260
cols=sys.argv[3].split(',') if len(sys.argv)>3 else ['Handling']
for r in rows:
    p=r['Proposal'].lower().strip('* `')
    if p.startswith(want):
        print(r['field'],'|',r['ID'][:110],'|',' || '.join(r.get(c,'')[:n].replace('<br>',' ') for c in cols))
