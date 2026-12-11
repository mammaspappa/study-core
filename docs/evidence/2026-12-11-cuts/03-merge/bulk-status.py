"""Cut 12 bulk change: in traceability-matrix §4, every REQ row whose last cell is planned/in-progress/implemented/verified gets '—'.
Usage: python3 -I bulk-status.py <repo>"""
import re, sys
p = sys.argv[1] + '/docs/traceability-matrix.md'
t = open(p, encoding='utf-8').read()
s = t.index('\n## 4. '); e = t.index('\n## 5. ', s)
body = t[s:e]; n = {}
def fix(m):
    st = m.group(2); n[st] = n.get(st, 0) + 1
    return m.group(1) + '—' + m.group(3)
body2 = re.sub(r'(?m)^(\| REQ-[A-Z]{3}-\d{3} \|.*\| )(planned|in-progress|implemented|verified)( \|)\s*$', fix, body)
open(p, 'w', encoding='utf-8').write(t[:s] + body2 + t[e:])
print('changed', n)
