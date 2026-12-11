"""Apply exact-replacement edits from the review workflow result.
Usage: python3 -I apply-edits.py <edits.json> <dir>
Each edit: {file, findingIds, oldText, newText}; oldText must occur exactly once."""
import json, os, sys
edits = json.load(open(sys.argv[1])); d = sys.argv[2]
texts, ok, bad = {}, 0, []
for n, e in enumerate(edits, 1):
    p = os.path.join(d, e['file'])
    if p not in texts:
        texts[p] = open(p, encoding='utf-8').read()
    t = texts[p]; c = t.count(e['oldText'])
    if c != 1:
        bad.append((n, e['file'], e['findingIds'], c, e['oldText'][:160])); continue
    texts[p] = t.replace(e['oldText'], e['newText']); ok += 1
for p, t in texts.items():
    open(p, 'w', encoding='utf-8').write(t)
print(f'applied {ok} of {len(edits)}')
for b in bad:
    print('FAILED', b)
