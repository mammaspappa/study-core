"""Field-table parts of review findings C-18, S-02, S-07 and N-03 (run wf_00d43287-c50) that the edits step could not apply."""
import json, sys
p = sys.argv[1]
d = json.load(open(p, encoding='utf-8'))
T = {t['field'][:3]: t for t in d['mergedTables']}
log = d['reviewCorrections']['corrections']
def one(xs, pred, what):
    hit = [x for x in xs if pred(x)]; assert len(hit) == 1, (what, len(hit)); return hit[0]
# C-18
i = one(T['F01']['items'], lambda i: i['id'].startswith('JF-21; REQ-DAT-016; WP16-T10; Q-17(d)'), 'C-18')
assert i['effortPD'].count('(≈3 against run 1)') == 1
i['effortPD'] = i['effortPD'].replace('(≈3 against run 1)', '(≈2–3 against run 1)')
log.append('C-18: F01 C16 cost against run 1 stated as ≈2–3 PD, as in the report.')
# S-02
s = one(T['F03']['jfSubQuestions'], lambda s: s['jf'] == 'JF-22' and s['sub'] == 'b', 'S-02')
s.update(decision='keep-question-not-interpretive',
         residualQuestion='Conditional: only if the huvudman changes after data exist (plan default: no change). Moving originals Region→KI needs avhändande by decision of regionfullmäktige (arkivlagen 15 §; RS 2019-0549 §2.9; RDR-18 pt 13) plus samråd (RS §2.1); KI→Region needs a statute, a föreskrift or a regeringsbeslut (arkivlagen 12 §); a copy disclosure after secrecy review avoids both.',
         whoAnswersNow='huvudman (regionfullmäktige for Region→KI), only if the huvudman changes')
n = 0
for t in d['mergedTables']:
    for it in t['items']:
        if 'JF-22 b' in it['questionsClosed']:
            it['questionsClosed'] = [q for q in it['questionsClosed'] if q != 'JF-22 b']; n += 1
log.append(f'S-02: F03 JF-22 b is conditional (regionfullmäktige decides avhändande Region→KI, arkivlagen 15 §), not closed by D4; removed from {n} questionsClosed list(s).')
# S-07
i = one(T['F01']['items'], lambda i: i['id'].startswith('REQ-ENR-005; REQ-CON-002 (refusals of non-joiners)'), 'S-07')
i['designChange'] = 'None. The plan stands: a declined consent is kept per person in coded form under Samtycken (gallringsframställan row A; retention map rows 5 and 7; REQ-CON-002 "Refusals are recorded"), and identity is removed only under a gallringsbeslut (REQ-ENR-005).'
i['residualQuestion'] = 'SQ-19 as filed: are call notes, maturity assessments and unused consent links of people who never join recruitment data (row A) rather than Samtycken? Keeping declines only as counts (EPM FAQ, level 2) would be a T13 change to rows 5 and 7 and row A, decided by the arkivansvarig and the PI before the first prospect (G3; H34).'
i['newHandling'] = 'The plan is kept: the stricter EPM reading conflicts with archive preservation (criterion 2), so the question stays, narrowed to SQ-19 as filed.'
log.append('S-07: F01 decliner row aligned with its verifier log and the filed SQ-19: the plan keeps a coded per-person declined-consent record (row A; REQ-CON-002); counts only would be a T13 change.')
# N-03
i = one(T['F07']['items'], lambda i: i['id'].startswith('REQ-AUD-002; REQ-AUD-004'), 'N-03')
assert i['changeControl'] == 'none'
i['changeControl'] = 'T12 (removes an audit write; reverses REQ-AUD-002 and do-not-repeat BL-09); owner decision (OD-13)'
log.append('N-03: F07 token-open audit cut needs T12 and owner decision OD-13.')
json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('\n'.join(log[-4:]))
