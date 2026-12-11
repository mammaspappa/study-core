import json, re, sys

BASE = '/home/user/study-core/docs/evidence/2026-12-10-design-simplification-analysis/'


class Doc:
    def __init__(self, name):
        self.name = name
        txt = open(BASE + name, encoding='utf-8').read()
        assert txt.endswith('\n')
        self.orig = txt[:-1].split('\n')
        self.new = list(self.orig)          # per original line: str or None (deleted)
        self.fids = [set() for _ in self.orig]
        self.after = [[] for _ in self.orig]  # inserted text blocks after line

    def _i(self, ln):
        return ln - 1

    def sub(self, ln, old, new, fid, count=1):
        i = self._i(ln)
        cur = self.new[i]
        assert cur is not None, (self.name, ln)
        n = cur.count(old)
        assert n == count, (self.name, ln, old, n, cur)
        self.new[i] = cur.replace(old, new)
        self.fids[i].update(fid if isinstance(fid, (list, set, tuple)) else [fid])

    def setline(self, ln, new, fid, expect=None):
        i = self._i(ln)
        if expect is not None:
            assert self.orig[i].startswith(expect), (self.name, ln, self.orig[i][:80])
        self.new[i] = new
        self.fids[i].update(fid if isinstance(fid, (list, set, tuple)) else [fid])

    def delete(self, ln, fid, expect=None):
        i = self._i(ln)
        if expect is not None:
            assert self.orig[i].startswith(expect), (self.name, ln, self.orig[i][:80])
        self.new[i] = None
        self.fids[i].update(fid if isinstance(fid, (list, set, tuple)) else [fid])

    def insert_after(self, ln, text, fid):
        i = self._i(ln)
        self.after[i].append(text)
        self.fids[i].update(fid if isinstance(fid, (list, set, tuple)) else [fid])

    def line(self, ln):
        return self.orig[ln - 1]

    def find(self, prefix):
        hits = [k + 1 for k, l in enumerate(self.orig) if l.startswith(prefix)]
        assert len(hits) == 1, (self.name, prefix, hits)
        return hits[0]

    def changed(self, i):
        return self.new[i] != self.orig[i] or self.after[i]

    def seg(self, i):
        parts = []
        if self.new[i] is not None:
            parts.append(self.new[i])
        parts.extend(self.after[i])
        return parts

    def final_text(self):
        out = []
        for i in range(len(self.orig)):
            out.extend(self.seg(i))
        return '\n'.join(out) + '\n'

    def hunks(self):
        n = len(self.orig)
        origtxt = '\n'.join(self.orig) + '\n'
        idx = [i for i in range(n) if self.changed(i)]
        ranges = []
        for i in idx:
            if ranges and i <= ranges[-1][1] + 1:
                ranges[-1][1] = i
            else:
                ranges.append([i, i])

        def old_of(s, e):
            return '\n'.join(self.orig[s:e + 1])

        def new_of(s, e):
            parts = []
            for k in range(s, e + 1):
                parts.extend(self.seg(k))
            return '\n'.join(parts)

        changed = True
        while changed:
            changed = False
            for r in ranges:
                s, e = r
                o = old_of(s, e)
                nw = new_of(s, e)
                cnt = origtxt.count(o)
                if cnt != 1 or nw == '' or o.strip() == '':
                    # extend upward if possible, else downward
                    if s > 0:
                        r[0] = s - 1
                    else:
                        r[1] = e + 1
                    changed = True
            # merge overlapping/adjacent
            ranges.sort()
            merged = []
            for r in ranges:
                if merged and r[0] <= merged[-1][1] + 1:
                    merged[-1][1] = max(merged[-1][1], r[1])
                    changed = True if r[0] <= merged[-1][1] else changed
                else:
                    merged.append(r)
            if len(merged) != len(ranges):
                changed = True
            ranges = merged
        res = []
        for s, e in ranges:
            f = set()
            for k in range(s, e + 1):
                f |= self.fids[k]
            res.append({'file': self.name, 'findingIds': sorted(f), 'oldText': old_of(s, e), 'newText': new_of(s, e)})
        return res


def verify(doc, edits, extra=None):
    txt = '\n'.join(doc.orig) + '\n'
    allE = list(edits) + (extra or [])
    for k, ed in enumerate(allE):
        c = txt.count(ed['oldText'])
        assert c == 1, (doc.name, k, c, ed['oldText'][:120])
        txt = txt.replace(ed['oldText'], ed['newText'])
    return txt


def hunks_small(doc):
    """One hunk per changed line where possible, then trim to a short unique snippet."""
    n = len(doc.orig)
    origtxt = '\n'.join(doc.orig) + '\n'
    ranges = [[i, i] for i in range(n) if doc.changed(i)]

    def old_of(s, e):
        return '\n'.join(doc.orig[s:e + 1])

    def new_of(s, e):
        parts = []
        for k in range(s, e + 1):
            parts.extend(doc.seg(k))
        return '\n'.join(parts)

    changed = True
    while changed:
        changed = False
        for r in ranges:
            s, e = r
            o = old_of(s, e); nw = new_of(s, e)
            if origtxt.count(o) != 1 or nw == '' or o.strip() == '':
                if s > 0:
                    r[0] = s - 1
                else:
                    r[1] = e + 1
                changed = True
        ranges.sort()
        merged = []
        for r in ranges:
            if merged and r[0] <= merged[-1][1]:
                merged[-1][1] = max(merged[-1][1], r[1])
            else:
                merged.append(r)
        if len(merged) != len(ranges):
            changed = True
        ranges = merged
    out = []
    for s, e in ranges:
        f = set()
        for k in range(s, e + 1):
            f |= doc.fids[k]
        O = old_of(s, e); N = new_of(s, e)
        out.append({'file': doc.name, 'findingIds': sorted(f), 'O': O, 'N': N})
    # trim
    cur = origtxt
    res = []
    for h in out:
        O, N = h['O'], h['N']
        p = 0
        while p < min(len(O), len(N)) and O[p] == N[p]:
            p += 1
        q = 0
        while q < min(len(O), len(N)) - p and O[-1 - q] == N[-1 - q]:
            q += 1
        st, en = p, len(O) - q

        def grow_left(i):
            if i <= 0:
                return 0
            i -= 1
            while i > 0 and O[i - 1] not in ' \n':
                i -= 1
            return i

        def grow_right(j):
            if j >= len(O):
                return len(O)
            j += 1
            while j < len(O) and O[j] not in ' \n':
                j += 1
            return j
        # snap to word boundaries
        while st > 0 and O[st - 1] not in ' \n':
            st -= 1
        while en < len(O) and O[en] not in ' \n':
            en += 1
        # table rows: start at the row label for readability
        if O[O.rfind('\n', 0, st) + 1:].startswith('|'):
            st = O.rfind('\n', 0, st) + 1
        # keep at least some context
        it = 0
        while True:
            snip = O[st:en]
            ok = len(snip) >= 12 and cur.count(snip) == 1 and origtxt.count(snip) == 1
            if ok:
                break
            if st == 0 and en == len(O):
                raise AssertionError(('cannot trim', O[:80]))
            st = grow_left(st)
            en = grow_right(en)
            it += 1
        newsnip = N[st:len(N) - (len(O) - en)]
        assert O[:st] == N[:st] and O[en:] == N[len(N) - (len(O) - en):]
        ed = {'file': doc.name, 'findingIds': h['findingIds'], 'oldText': O[st:en], 'newText': newsnip}
        assert cur.count(ed['oldText']) == 1
        cur = cur.replace(ed['oldText'], ed['newText'])
        res.append(ed)
    return res
