import json, shutil, os
SRC='/home/user/study-core/docs/evidence/2026-12-10-design-simplification-analysis/'
OUT='/tmp/claude-0/s/347011750638/scratchpad/rev/out/'
os.makedirs(OUT, exist_ok=True)
ns={}
code=''
for f in ['e1.py','e2.py','e3.py','e4.py','e5.py','e6.py','s1.py']:
    code+=open(f,encoding='utf-8').read()+'\n'
exec(code, ns)
R=ns['R']
texts={}
for fn in ['report.md','frågor-till-PI.md','README.md']:
    texts[fn]=open(SRC+fn,encoding='utf-8').read()
orig=dict(texts)
bad=0
for i,(fn,ids,old,new) in enumerate(R):
    c=texts[fn].count(old)
    if c!=1:
        print('FAIL',i,fn,ids,c,repr(old[:90])); bad+=1; continue
    # also check old occurs exactly once in original (to detect overlap with earlier edits)
    texts[fn]=texts[fn].replace(old,new,1)
print('edits',len(R),'bad',bad)
for fn,t in texts.items():
    open(OUT+fn,'w',encoding='utf-8').write(t)
json.dump([{'file':fn,'findingIds':ids,'oldText':old,'newText':new} for fn,ids,old,new in R], open(OUT+'edits.json','w',encoding='utf-8'), ensure_ascii=False, indent=0)
