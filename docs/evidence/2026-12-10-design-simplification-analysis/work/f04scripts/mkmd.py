import json, sys
src, out = sys.argv[1], sys.argv[2]
d = json.load(open(src))
def cell(s):
    return str(s).replace('|', '\\|').replace('\n', '<br>')
L = []
L.append('# F04 — Care vs research boundary, clinician feedback and participant safety: final reconciled analysis')
L.append('')
L.append('Reconciler output, 2026-12-10. Analysis only; no file in study-core, egenvard or journalsystem was edited. Items are cited by plan ID. "Verified" means the reconciler read the primary text on file under `docs/evidence/primary-sources/` (study-core) or the plan text on 2026-12-10. No web page was fetched in this reconciliation; web findings are the analyst\'s and the challenger\'s WebSearch snippets of 2026-12-10, and neqscale.com and www.iterapi.se were unreachable from those sessions (the hosts would need allowing in the session network settings). Positions are aligned with the already reconciled fields F01 (orosanmälan coverage), F02 (JF-23 route, RDR-05 pt 8) and F03 (JF-02 h, Q-36 erasure footprint).')
L.append('')
L.append('## Summary')
L.append('')
L.append(d['fieldSummary'])
L.append('')
L.append('Counts: ' + ', '.join(f"{k} {v}" for k, v in sorted(__import__('collections').Counter(i['proposal'] for i in d['items']).items())) + f" ({len(d['items'])} items).")
L.append('')
L.append('## Table')
L.append('')
L.append('| ID | Summary | Affects design | Existing practice (source) | Proposal | Handling | Risk if wrong | Effort saved | Who answers |')
L.append('|---|---|---|---|---|---|---|---|---|')
for i in d['items']:
    aff = ('yes — ' if i['affectsDesign'] else 'no — ') + i['designImpact']
    ex = i['existingPractice'] + f" [strength: {i['practiceStrength']}]"
    risk = i['riskIfWrong'] + ' — ' + i['riskNote']
    L.append('| ' + ' | '.join(cell(x) for x in [i['id'], i['summary'], aff, ex, '**'+i['proposal']+'**', i['proposedHandling'], risk, i['effortSaved'], i['whoAnswers']]) + ' |')
L.append('')
L.append('## Over-engineering')
L.append('')
for n, o in enumerate(d['overEngineering'], 1):
    L.append(f"{n}. **{o['what']}** Why: {o['why']} Proposal: {o['proposal']} Effort saved: {o['effortSaved']}.")
L.append('')
L.append('## Plan gaps')
L.append('')
for g in d['gapsInPlan']:
    L.append('- ' + g)
L.append('')
L.append(open(sys.argv[3]).read())
open(out, 'w').write('\n'.join(L) + '\n')
print('written', out, len(d['items']), 'items')
