"""Extract every agent result of a workflow run from its journal (run ID = the journal's folder name).
Usage: python3 -I da-extract.py <journal.jsonl> <outdir>"""
import json, os, re, sys

jpath, out = sys.argv[1], sys.argv[2]
run = os.path.basename(os.path.dirname(os.path.abspath(jpath)))
os.makedirs(out, exist_ok=True)

def cell(v):
    if isinstance(v, (dict, list)):
        v = json.dumps(v, ensure_ascii=False)
    s = '' if v is None else str(v)
    return s.replace('\\', '\\\\').replace('|', '\\|').replace('\r', '').replace('\n', '<br>')

def render(v, level=2):
    h = '#' * min(level, 6)
    lines = []
    if isinstance(v, dict):
        for k, x in v.items():
            lines.append(f'{h} {k}\n')
            lines.append(render(x, level + 1))
    elif isinstance(v, list):
        if v and all(isinstance(x, dict) for x in v):
            cols = []
            for x in v:
                for k in x:
                    if k not in cols:
                        cols.append(k)
            lines.append(f'{len(v)} rows\n')
            lines.append('| # | ' + ' | '.join(cols) + ' |')
            lines.append('|---|' + '---|' * len(cols))
            for i, x in enumerate(v, 1):
                lines.append(f'| {i} | ' + ' | '.join(cell(x.get(c)) for c in cols) + ' |')
            lines.append('')
        elif not v:
            lines.append('(none)\n')
        else:
            lines += [f'- {cell(x)}' for x in v] + ['']
    else:
        lines.append(f'{v}\n')
    return '\n'.join(lines)

events = [json.loads(l) for l in open(jpath)]
started, results = [], {}
for e in events:
    if e.get('type') == 'started':
        started.append(e)
    elif e.get('type') == 'result':
        results[e['agentId']] = e

index = [f'# Agent results: workflow run {run}', '',
         'Every agent\'s returned result, extracted verbatim from the workflow journal. '
         '`.json` is the raw result; `.md` is the same data rendered as tables. '
         'Agents are numbered in start order.', '',
         '| # | Label | Phase | Agent ID | Result size (bytes) | Tools used | Files |',
         '|---|---|---|---|---|---|---|']
for n, s in enumerate(started, 1):
    aid, label = s['agentId'], s.get('label') or s['agentId']
    slug = f'{n:02d}-' + re.sub(r'[^A-Za-z0-9._-]+', '-', label).strip('-')
    r = results.get(aid)
    if r is None:
        index.append(f'| {n} | {label} | {s.get("phase","")} | {aid} | not finished | | |')
        continue
    res = r.get('result')
    raw = json.dumps(res, ensure_ascii=False, indent=2)
    with open(os.path.join(out, slug + '.json'), 'w') as f:
        f.write(raw + '\n')
    tools = r.get('toolsUsed') or []
    tools = sorted(set(tools)) if isinstance(tools, list) else tools
    md = [f'# {label}', '',
          f'- Workflow run: {run}', f'- Phase: {s.get("phase","")}',
          f'- Agent ID: {aid}', f'- Tools used: {", ".join(tools) if isinstance(tools, list) else tools}',
          '- Content: the agent\'s returned result, verbatim (raw JSON beside this file).', '']
    md.append(render(res) if not isinstance(res, str) else res)
    with open(os.path.join(out, slug + '.md'), 'w') as f:
        f.write('\n'.join(md).rstrip() + '\n')
    index.append(f'| {n} | {label} | {s.get("phase","")} | {aid} | {len(raw.encode())} | '
                 f'{", ".join(tools) if isinstance(tools, list) else tools} | '
                 f'[json]({slug}.json), [md]({slug}.md) |')
with open(os.path.join(out, 'index.md'), 'w') as f:
    f.write('\n'.join(index) + '\n')
print(len(started), 'started;', len(results), 'finished')
