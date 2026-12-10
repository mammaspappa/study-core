"""Render the verified stricter-reading tables (run wf_f7f5616d-2bf) to Markdown.
Usage: python3 -I render-strict.py <workflow-result.json> <outdir>
The input is the workflow's return value; mergedTables (after gap-fill corrections) is used."""
import json, os, sys

res = json.load(open(sys.argv[1])); out = sys.argv[2]
os.makedirs(out, exist_ok=True)

def c(v):
    if isinstance(v, (list, dict)):
        v = '; '.join(map(str, v)) if isinstance(v, list) else json.dumps(v, ensure_ascii=False)
    return ('' if v is None else str(v)).replace('|', '\\|').replace('\n', '<br>')

def scope(t):
    if not isinstance(t, dict): return ''
    bad = [k for k, ok in t.items() if ok is False]
    return 'all pass' if not bad else 'fails: ' + ', '.join(bad)

OPEN = ('keep-question-conflict', 'keep-question-not-minor', 'keep-question-not-interpretive')
for fid, tab in zip(res['fields'], res['mergedTables']):
    path = os.path.join(out, fid + '.md')
    if not tab:
        open(path, 'w').write(f'# {fid}: stricter-reading pass\n\nNo verified table was returned for this field.\n'); continue
    items, subs = tab.get('items', []), tab.get('jfSubQuestions', [])
    L = [f'# {fid}: stricter-reading pass (owner direction 2026-12-10)', '',
         'Rendered from the final table of workflow run `wf_f7f5616d-2bf`: the stricter-reading pass, then a two-way verifier, then the completeness corrections the gap-fill agent made (`merged-tables.json` beside this file is the same data). Analysis only: nothing in the plan has been changed. Item IDs refer to the run-1 reconciled tables in `../agents/`. A row that is a reversal of a lenient run-1 default appears under "Lenient defaults reversed" whatever its decision.', '',
         '## Summary', '', tab.get('fieldSummary', ''), '',
         f"- Effort added by stricter defaults: {tab.get('effortAddedPD','')}",
         f"- Legal, DPO and analysis effort avoided: {tab.get('effortAvoidedPD','')}",
         f"- Questions closed: {tab.get('questionsClosedCount','')}", '']
    groups = [('Closed by the stricter reading', lambda i: i.get('decision','').startswith('stricter-default') and not i.get('reversesLenient')),
              ('Lenient defaults reversed', lambda i: i.get('reversesLenient')),
              ('Kept open', lambda i: i.get('decision') in OPEN)]
    for title, pred in groups:
        rows = [i for i in items if pred(i)]
        L += [f'## {title} ({len(rows)})', '']
        if not rows: L += ['None.', '']; continue
        L += ['| ID | Was | Decision | Reading | Design change | Effort | Scope tests | Closes | Residual question | Risk if stricter is wrong | Basis if entry | Confirmation needed from | Change control | Point of no return |', '|---|---|---|---|---|---|---|---|---|---|---|---|---|---|']
        L += [f"| {c(i.get('id'))} | {c(i.get('previousProposal'))} | {c(i.get('decision'))} → {c(i.get('newProposal'))} | {c(i.get('stricterReading')) or c(i.get('conflictNote'))} | {c(i.get('designChange'))} | {c(i.get('effortPD'))} | {scope(i.get('scopeTests'))} | {c(i.get('questionsClosed'))} | {c(i.get('residualQuestion'))} | {c(i.get('riskIfStricterIsWrong'))} | {c(i.get('basisIfEntry'))} | {c(i.get('confirmationNeededFrom'))} | {c(i.get('changeControl'))} | {c(i.get('pointOfNoReturn'))} |" for i in rows]
        L.append('')
    rest = [i for i in items if i.get('decision') == 'no-open-question' and not i.get('reversesLenient')]
    L += [f'## No open question ({len(rest)})', '', '| ID | Proposal | Handling | Basis if entry | Confirmation needed from | Change control | Point of no return |', '|---|---|---|---|---|---|---|']
    L += [f"| {c(i.get('id'))} | {c(i.get('newProposal'))} | {c(i.get('newHandling'))} | {c(i.get('basisIfEntry'))} | {c(i.get('confirmationNeededFrom'))} | {c(i.get('changeControl'))} | {c(i.get('pointOfNoReturn'))} |" for i in rest]
    L.append('')
    covered = [i for i in items if (i.get('decision','').startswith('stricter-default')) or i.get('reversesLenient') or i.get('decision') in OPEN or i.get('decision') == 'no-open-question']
    other = [i for i in items if i not in covered]
    if other:
        L += [f'## Other decisions ({len(other)})', '', '| ID | Decision | Proposal | Handling |', '|---|---|---|---|']
        L += [f"| {c(i.get('id'))} | {c(i.get('decision'))} | {c(i.get('newProposal'))} | {c(i.get('newHandling'))} |" for i in other]
        L.append('')
    L.insert(8, f'- Rows in this table: {len(items)}; JF sub-questions: {len(subs)}')
    if subs:
        L += [f'## JF sub-questions ({len(subs)})', '', '| JF | Sub | Question | Run 1 | Decision | Reading / design change | Effort | Residual | Who answers now |', '|---|---|---|---|---|---|---|---|---|']
        L += [f"| {c(s.get('jf'))} | {c(s.get('sub'))} | {c(s.get('question'))} | {c(s.get('run1Status'))} | {c(s.get('decision'))}{' (reverses lenient)' if s.get('reversesLenient') else ''} | {c(s.get('stricterReading'))} {('— ' + c(s.get('designChange'))) if s.get('designChange') else ''} | {c(s.get('effortPD'))} | {c(s.get('residualQuestion'))} | {c(s.get('whoAnswersNow'))} |" for s in subs]
        L.append('')
    log = tab.get('verificationLog') or []
    L += [f'## Verifier log ({len(log)} changed or added decisions)', '']
    if log:
        L += ['| ID | First pass | Final | Reason |', '|---|---|---|---|'] + [f"| {c(x.get('id'))} | {c(x.get('stage1Decision'))} | {c(x.get('finalDecision'))} | {c(x.get('reason'))} |" for x in log]
    else:
        L.append('None.')
    L += ['', '## Notes', '', tab.get('notes', '')]
    open(path, 'w').write('\n'.join(L).rstrip() + '\n')
    print(fid, len(items), 'items', len(subs), 'JF subs')
