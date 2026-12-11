"""All-or-nothing exact-replacement apply.
Usage: python3 -I apply-edits-v2.py <dir> <edits.json> [<edits2.json> ...] [--head-check]
Each edit: {"file", "oldText", "newText", "cuts", "note"}; {"file", "newFile": true, "newText"} creates a file.
Edits are applied in order to the progressively edited text; each oldText must occur exactly once at that point
and differ from newText. With --head-check, each oldText must also occur exactly once in the ORIGINAL file and no
two edits of one file may overlap in the original (so order does not matter). Nothing is written if anything fails."""
import json, os, sys
args = [a for a in sys.argv[1:] if not a.startswith('--')]
head_check = '--head-check' in sys.argv
d, files = args[0], args[1:]
edits = []
for f in files:
    for e in json.load(open(f, encoding='utf-8')):
        e['_src'] = os.path.basename(f); edits.append(e)
orig, texts, bad, created = {}, {}, [], set()
spans = {}
for n, e in enumerate(edits, 1):
    p = os.path.join(d, e['file'])
    tag = (n, e['_src'], e['file'], e.get('cuts'))
    if e.get('newFile'):
        if os.path.exists(p) or p in texts:
            bad.append(tag + ('newFile exists',)); continue
        texts[p] = e['newText']; orig[p] = ''; created.add(p); continue
    if p not in texts:
        if not os.path.exists(p):
            bad.append(tag + ('missing file',)); continue
        texts[p] = open(p, encoding='utf-8').read(); orig[p] = texts[p]
    t = texts[p]; o = e['oldText']
    c = t.count(o)
    if not o or c != 1 or o == e['newText']:
        bad.append(tag + ('count=%d' % c, o[:160])); continue
    if head_check and p not in created:
        oc = orig[p].count(o)
        if oc != 1:
            bad.append(tag + ('head count=%d' % oc, o[:160])); continue
        s = orig[p].find(o); spans.setdefault(p, []).append((s, s + len(o), n))
    texts[p] = t.replace(o, e['newText'])
for p, sp in spans.items():
    sp.sort()
    for a, b in zip(sp, sp[1:]):
        if b[0] < a[1]:
            bad.append(('overlap in head', p, a[2], b[2]))
if bad:
    for b in bad: print('FAILED', b)
    sys.exit(1)
for p, t in texts.items():
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'w', encoding='utf-8').write(t)
print(f'applied {len(edits)} edits to {len(texts)} files ({len(created)} created)')
