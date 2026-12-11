import json, sys
sys.path.insert(0, '/tmp/claude-0/s/347011750638/scratchpad/rev')
from lib import Doc, verify, hunks_small
from report_ops import build_report
from sheet_ops import build_sheet, build_readme

OUT = '/tmp/claude-0/s/347011750638/scratchpad/rev/'

REVIEW = open(OUT + 'review_section.md', encoding='utf-8').read().rstrip('\n')

allEdits = []
for builder in (build_report, build_sheet, build_readme):
    d = builder()
    eds = hunks_small(d)
    extra = []
    if d.name == 'report.md':
        last = d.orig[-1]
        # last line is unchanged; append section
        assert not d.changed(len(d.orig) - 1)
        tail = last[-60:]
        extra.append({'file': 'report.md', 'findingIds': ['ALL'], 'oldText': tail, 'newText': tail + '\n\n' + REVIEW})
    final = verify(d, eds, extra)
    expected = d.final_text()
    if extra:
        expected = expected[:-1] + '\n\n' + REVIEW + '\n'
    assert final == expected, d.name
    open(OUT + 'final-' + d.name, 'w', encoding='utf-8').write(final)
    allEdits.extend(eds + extra)
    print(d.name, len(eds) + len(extra), 'edits')

json.dump(allEdits, open(OUT + 'edits.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('total', len(allEdits))
