import json,re,sys
rows=json.load(open('rows.json'))
num=r'(\d+(?:\.\d+)?)'
def parse(s):
    s=s.replace('≈','').replace('~','').replace('about ','')
    # first range or single number followed by unit
    m=re.search(num+r'\s*[–-]\s*'+num+r'\s*(person-days|pd|dev days|developer days|days|day|person-day|lawyer-days|lawyer days|lawyer-day|external|consultant|coordinator|clinician-hours|person-weeks|reviewer days|vendor)?',s)
    if m:
        return float(m.group(1)),float(m.group(2)),(m.group(3) or '')
    m=re.search(num+r'\s*(person-days|pd|dev days|developer days|days|day|person-day|lawyer-days|lawyer days|lawyer-day|clinician-hours|person-weeks)',s)
    if m:
        return float(m.group(1)),float(m.group(1)),m.group(2)
    return 0,0,''
from collections import defaultdict
tot=defaultdict(lambda:[0,0])
for r in rows:
    lo,hi,u=parse(r['effort'])
    if 'counted' in r['effort'].lower() or 'included' in r['effort'].lower() or 'part of the T17' in r['effort']:
        continue
    if 'hour' in u or 'week' in u: continue
    tot[r['field']][0]+=lo; tot[r['field']][1]+=hi
for k,v in sorted(tot.items()): print(k, round(v[0],1), round(v[1],1))
