import json,sys,re
d=json.load(open('/home/user/study-core/docs/evidence/2026-12-10-design-simplification-analysis/fields-strict/merged-tables.json'))
pat=re.compile(sys.argv[1])
keys=['decision','stricterReading','designChange','basisIfEntry','effortPD','questionsClosed','confirmationNeededFrom','changeControl','pointOfNoReturn','conflictNote','riskIfStricterIsWrong']
for t in d['mergedTables']:
    f=t['field'][:3]
    for it in t['items']:
        s=json.dumps(it,ensure_ascii=False)
        if pat.search(s):
            print('==',f,it['id'][:200])
            for k in keys:
                print('  ',k,':',str(it.get(k))[:1200])
