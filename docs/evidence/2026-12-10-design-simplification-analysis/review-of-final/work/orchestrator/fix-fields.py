"""Apply the verified field-table findings of review run wf_00d43287-c50 (C-02, C-16, S-04, S-13, S-17) to merged-tables.json."""
import json, sys
p = sys.argv[1]
d = json.load(open(p, encoding='utf-8'))
T = {t['field'].split(' ')[0][:3]: t for t in d['mergedTables']}
log = []
def one(xs, pred, what):
    hit = [x for x in xs if pred(x)]
    assert len(hit) == 1, (what, len(hit))
    return hit[0]
def rep(obj, key, old, new, fid):
    assert obj[key].count(old) == 1, (fid, key, old)
    obj[key] = obj[key].replace(old, new)
# C-02: stale F03 JF-21 row (WP16-T10) left beside its gap-fill replacement (WP16-T07)
f03 = T['F03']
stale = one(f03['items'], lambda i: i['id'] == 'JF-21; Q-17(d); REQ-DAT-016; WP16-T10', 'C-02')
f03['items'].remove(stale)
i = d['correctionsApplied'].index('F03-secrecy-records-archives: item JF-21; Q-17(d); REQ-DAT-016; WP16-T07 added')
d['correctionsApplied'][i] = 'F03-secrecy-records-archives: item JF-21; Q-17(d); REQ-DAT-016; WP16-T10 replaced (the replacement row cites WP16-T07)'
log.append('C-02: removed the stale F03 row "JF-21; Q-17(d); REQ-DAT-016; WP16-T10" (it still closed JF-21 d on a stricter reading); the gap-fill row citing WP16-T07 is the final one; correctionsApplied entry reworded.')
# C-16: two JF moves the report makes but the tables did not carry
s = one(f03['jfSubQuestions'], lambda s: s['jf'] == 'JF-21' and s['sub'] == 'e', 'C-16a')
s.update(decision='keep-question-not-interpretive', residualQuestion='Conditional: arises only if BankID signing is introduced (report §b).', whoAnswersNow='arkivansvarig, if triggered')
f02 = T['F02']
s = one(f02['jfSubQuestions'], lambda s: s['jf'] == 'JF-23' and s['sub'] == 'c', 'C-16b')
s.update(decision='keep-question-conflict', residualQuestion='Whether 1 kap. 6 § gives the SoL report precedence while Q-41 is open; VER of SRC-LAW-03 does not settle it (report §i 12).', whoAnswersNow='PUA authorised representative (H3)')
log.append('C-16: F03 JF-21 e set to open and conditional (arkivansvarig, if BankID signing is introduced); F02 JF-23 c set to keep-question-conflict (H3), as the report counts them.')
# S-04: OSL 12:3 does not exclude guardians; split the JF-03 a and JF-05 c limbs
f04 = T['F04']
x = one(f04['verificationLog'], lambda x: x['id'].startswith('JF-03(a)(f)'), 'S-04a')
rep(x, 'reason', '(a) stays on the statute reading, because involving the guardian conflicts with OSL 12 kap. 3 §.',
    '(a) The adult limb, and the absence of a form requirement, are step 1 once OSL 12 kap. 2 § is VER-signed. The 16–17 limb is interpretive (OSL 12 kap. 3 § with FB 6 kap. 11 §): open for the authorised representative, with the EPM FAQ "vem ska lämna samtycke" (level 2) as context.', 'S-04')
s = one(f04['jfSubQuestions'], lambda s: s['jf'] == 'JF-03' and s['sub'] == 'a', 'S-04b')
s.update(residualQuestion='Adults and form: step 1 once OSL 12 kap. 2 § (SRC-LAW-17) is VER-signed. 16–17 limb: interpretive (OSL 12 kap. 3 § with FB 6 kap. 11 §), open for the authorised representative.', whoAnswersNow='named verifier (adult limb); authorised representative (16–17 limb)')
f01 = T['F01']
s = one(f01['jfSubQuestions'], lambda s: s['jf'] == 'JF-05' and s['sub'] == 'c', 'S-04c')
s.update(whoAnswersNow='PI (EPL limb, entry F1); authorised representative (OSL 12 kap. 3 § limb)')
log.append('S-04: OSL 12 kap. 3 § gives guardians a possible role (FB 6 kap. 11 §) rather than excluding them; F04 JF-03 a and its log row split into an adult limb (step 1) and an open 16–17 limb for the authorised representative; F01 JF-05 c names the authorised representative for the OSL limb.')
# S-13: wrong attribution of the allmänt råd
f07 = T['F07']; n = 0
for coll in (f07['items'], f07['jfSubQuestions']):
    for o in coll:
        for k, v in o.items():
            if isinstance(v, str) and '4:4 allmänt råd' in v:
                v2 = v.replace('(MCFFS 2026:8 3 kap. 2, 4, 7 §§; 4:4 allmänt råd)', '(MCFFS 2026:8 3 kap. 2, 4, 7 §§; MCFFS 2026:11 4 kap. 4 § allmänt råd)')
                v2 = v2.replace('(3 kap. 2, 4 and 7 §§; 4:4 allmänt råd)', '(MCFFS 2026:8 3 kap. 2, 4 and 7 §§; MCFFS 2026:11 4 kap. 4 § allmänt råd)')
                assert v2 != v, (k, v[:200]); o[k] = v2; n += 1
assert n == 2, n
log.append('S-13: F07 JF-09 d: the allmänt råd on reporting threats and vulnerabilities is MCFFS 2026:11 4 kap. 4 §, not MCFFS 2026:8 (which has none).')
# S-17: Dir. 2026:116 is an inquiry, not a basis
it = one(f02['items'], lambda i: i['id'].startswith('RDR-21 pt 8 (inbound bodies at 46elks)'), 'S-17')
rep(it, 'stricterReading', '(TF 2 kap.; Dir. 2026:116)', '(TF 2 kap. 9 § första stycket med 6 §; H28; Dir. 2026:116 only as an open inquiry, W-19)', 'S-17')
log.append('S-17: F02 RDR-21 pt 8: the basis is TF 2 kap. 9 § with 6 § (H28); Dir. 2026:116 is only an open inquiry.')
d['reviewCorrections'] = {'run': 'wf_00d43287-c50', 'note': 'Applied by the orchestrator to the final tables after the adversarial review of the final documents; see ../review-of-final/.', 'corrections': log}
json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('\n'.join(log))
