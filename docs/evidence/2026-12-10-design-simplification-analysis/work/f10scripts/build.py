import json, sys
w = sys.argv[1]
items = json.load(open(w + '/items.json'))
rest = json.load(open(w + '/rest.json'))
def cell(s):
    s = str(s).replace('|', '\\|')
    return s.replace('\n', '<br>')
out = []
out.append('# F10 — Governance, contracts, procurement, insurance, grant conditions, gates, change control, staffing and budget: final reconciled analysis\n')
out.append('Reconciler output, 2026-12-10. Analysis only: no file in study-core, egenvard or journalsystem was edited. Items are cited by plan ID, not by line number.\n')
out.append('Checked by the reconciler on 2026-12-10 against files on disk: the EPM fee table (`EPM-vanliga-fragor_all-FAQ.txt`), the EPM Stödmall forskningspersonsinformation 2026-07 and Vägledning p.50, BG-plan Forskningsverksamhet 3.0 §5, dataskyddslagen 4 kap. 3 §, LOU 1 kap. 15 § and 19 a kap. 2, 11 and 15 §§, the approved application (pp.2–3, 7–11), g0-beslutsunderlag §3, `docs/gates.json`, WP07-T01/T05, REQ-GOV-003/-004/-011, REQ-SEC-009/-010, WP18-T03, REQ-DOC-005/-007, the watch list W-01…W-30, ADR row A3, and the RDR approval-table rule. Web: WebSearch (standard) on 2026-12-10 for the KI–Region joint guidance (staff.ki.se/choosing-the-responsible-research-principal-for-the-ethical-application; news.ki.se/new-guidance-for-choosing-an-applicant-entity-for-the-research-where-ki-collaborates-with-region-stockholm). staff.ki.se is outside this session\'s network, so only search snippets were used.\n')
out.append('Positions are aligned with the fields already reconciled: F01 (Q-01, insurance, EPM fees, option (b) cut); F02 (Art. 26, JF-23, DPIA template); F03 (archive regime, JF-17, JF-02 h two-contract design); F04 (JF-01, Q-08, DMC, TMF deviation log); F06 (list-generator role, Q-28 cut); F07 (one external pen test before G3, Q-27(a), W-13, RSK-16, Q-23 staffing); F08 (send-window alerting).\n')
out.append('## Summary\n')
out.append(rest['summaryParagraph'] + '\n')
out.append('### Key points\n')
out.append(rest['fieldSummary'] + '\n')
out.append('## Final table\n')
out.append('| ID | Summary | Affects design | Existing practice (source) | Proposal | Handling | Risk if wrong | Effort saved | Who answers |')
out.append('|---|---|---|---|---|---|---|---|---|')
for i in items:
    ad = ('yes' if i['affectsDesign'] else 'no') + ' — ' + i['designImpact']
    ep = i['existingPractice'] + '\n*(strength: ' + i['practiceStrength'] + ')*'
    rk = '**' + i['riskIfWrong'] + '** — ' + i['riskNote']
    out.append('| ' + ' | '.join(cell(x) for x in [i['id'], i['summary'], ad, ep, '**' + i['proposal'] + '**', i['proposedHandling'], rk, i['effortSaved'], i['whoAnswers']]) + ' |')
out.append('')
out.append('## Over-engineering\n')
for n, o in enumerate(rest['overEngineering'], 1):
    out.append(f"{n}. **{o['what']}**  \n   Why: {o['why']}  \n   Proposal: {o['proposal']}  \n   Effort saved: {o['effortSaved']}")
out.append('')
out.append('## Gaps in the plan\n')
for g in rest['gapsInPlan']:
    out.append('- ' + g)
out.append('')
out.append('## Challenge log\n')
out.append('| Objection | Outcome | Reason |')
out.append('|---|---|---|')
for a, b, c in rest['challengeLog']:
    out.append('| ' + ' | '.join(cell(x) for x in [a, b, c]) + ' |')
out.append('')
out.append('## Web sources (accessed 2026-12-10)\n')
out.append('- [KI: choosing the responsible research principal for the ethical application](https://staff.ki.se/choosing-the-responsible-research-principal-for-the-ethical-application) (search snippet only; host not reachable from this session)')
out.append('- [KI news, 2025-09-26: new guidance for choosing an applicant entity where KI collaborates with Region Stockholm](https://news.ki.se/new-guidance-for-choosing-an-applicant-entity-for-the-research-where-ki-collaborates-with-region-stockholm) (search snippet)')
out.append('- [KI: requirements for KI to be listed as research principal in doctoral projects](https://staff.ki.se/research-support/clinical-research/clinical-study-registration-and-reporting-at-ki/ethics-and-compliance-clinical-studies/requirements-for-ki-to-be-listed-as-research-principal-in-doctoral-projects) (search snippet; fetch failed, host outside the session network)')
out.append('')
from collections import Counter
c = Counter(i['proposal'] for i in items)
out.append('## Proposal counts\n')
out.append(', '.join(f'{k}: {v}' for k, v in sorted(c.items())) + f' (total {len(items)} items).\n')
open(sys.argv[2], 'w').write('\n'.join(out))
print('written', len(items))
