import json,sys,re
d=json.load(open('/home/user/study-core/docs/evidence/2026-12-10-design-simplification-analysis/fields-strict/merged-tables.json'))
pat=re.compile(sys.argv[1])
keys=sys.argv[2].split(',') if len(sys.argv)>2 and sys.argv[2] else ['decision','stricterReading','designChange','basisIfEntry','effortPD','questionsClosed','confirmationNeededFrom','changeControl','pointOfNoReturn']
fld=sys.argv[3] if len(sys.argv)>3 else None
for t in d['mergedTables']:
    f=t['field'][:3]
    if fld and f!=fld: continue
    for it in t['items']:
        if pat.search(it['id']):
            print('==',f,it['id'][:200])
            for k in keys:
                print('  ',k,':',str(it.get(k))[:1500])
