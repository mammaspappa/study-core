export const meta = {
  name: 'owner-decisions-a-h',
  description: 'Apply owner decisions (a)-(h) to the plan set: grouped edit agents with refuting verifiers, then an integrator (versions, history rows, tests) and a final reviewer; writes only scratch files',
  phases: [
    { title: 'Edit', detail: 'four groups of decisions, exact edits against HEAD 87d8af9' },
    { title: 'Verify', detail: 'refuting verifier per group' },
    { title: 'Integrate', detail: 'merge, version bumps and history rows, tests' },
    { title: 'Review', detail: 'final refuting review of the integrated diff' },
  ],
}
const DIR = '/tmp/claude-0/s/347011750638/scratchpad/ah'
const GROUPS = [
  { name: 'ab-time-and-seed', decisions: '(a) and (b)', hint: 'staging, M1, soak, the fake-clock removal of cut 33 and studyctl seed. You also own REQ-SCH-015, REQ-GOV-008 and REQ-OPS-007 Requirement cells if they need wording; group d rewrites only Verification cells.' },
  { name: 'cg-host-and-gates', decisions: '(c) and (g)', hint: 'the RCT recruitment host and the claims check at G3/G4; you own the plan §6 gate table rows G3 and G4.' },
  { name: 'def-evidence-claude-playbook', decisions: '(d), (e) and (f)', hint: 'the guard code (tests/lib/trace.ts, trace-report.ts, tests/docs/*), matrix §1 rules and every Verification cell that needs rewriting, CLAUDE.md line 52, and playbook §8. Run the full suite and the typecheck; every new guard branch needs a fixture that fails without it.' },
  { name: 'h-crisis-block', decisions: '(h)', hint: 'the crisis-block version record: plan §8.1, WP04-T04, REQ-INT-012 Requirement cell (group d owns Verification cells), RDR-10, RDR-18 pt 11 row 3, system description.' },
]
const EDIT = {
  type: 'object',
  properties: {
    name: { type: 'string' }, editsFile: { type: 'string' }, editCount: { type: 'number' },
    perDocument: { type: 'array', items: { type: 'object', properties: { file: { type: 'string' }, summary: { type: 'string' } }, required: ['file', 'summary'] } },
    notDone: { type: 'array', items: { type: 'string' } },
    integratorNotes: { type: 'array', items: { type: 'string' } },
    applyCheck: { type: 'string' }, testRun: { type: 'string' },
  },
  required: ['name', 'editsFile', 'editCount', 'perDocument', 'notDone', 'integratorNotes', 'applyCheck'],
}
const VERIFY = {
  type: 'object',
  properties: {
    name: { type: 'string' }, verdict: { type: 'string', enum: ['upheld', 'corrected'] },
    corrections: { type: 'array', items: { type: 'string' } },
    remainingIssues: { type: 'array', items: { type: 'string' } },
    perDocument: { type: 'array', items: { type: 'object', properties: { file: { type: 'string' }, summary: { type: 'string' } }, required: ['file', 'summary'] } },
    applyCheck: { type: 'string' },
  },
  required: ['name', 'verdict', 'corrections', 'remainingIssues', 'perDocument', 'applyCheck'],
}
const INTEGRATE = {
  type: 'object',
  properties: {
    patchFile: { type: 'string' }, conflictsResolved: { type: 'array', items: { type: 'string' } },
    versions: { type: 'array', items: { type: 'string' } },
    testRun: { type: 'string' }, typecheck: { type: 'string' }, checks: { type: 'array', items: { type: 'string' } },
    openIssues: { type: 'array', items: { type: 'string' } },
  },
  required: ['patchFile', 'conflictsResolved', 'versions', 'testRun', 'typecheck', 'checks', 'openIssues'],
}
const REVIEW = {
  type: 'object',
  properties: {
    findings: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, severity: { type: 'string', enum: ['high', 'medium', 'low'] }, decision: { type: 'string' }, place: { type: 'string' }, problem: { type: 'string' }, fixed: { type: 'boolean' } }, required: ['id', 'severity', 'decision', 'place', 'problem', 'fixed'] } },
    finalPatchFile: { type: 'string' }, testRun: { type: 'string' }, typecheck: { type: 'string' },
  },
  required: ['findings', 'finalPatchFile', 'testRun', 'typecheck'],
}
const editPrompt = (g) => `You are edit agent "${g.name}". Read ${DIR}/rules.md and ${DIR}/decisions.md. Your decisions: ${g.decisions}. Scope hint: ${g.hint}
Write ${DIR}/edits/${g.name}.json, check it with --head-check on a fresh clone, run the guards, and return the structured result.`
const verifyPrompt = (g, r) => `You are the refuting verifier for edit agent "${g.name}" (decisions ${g.decisions}). Read ${DIR}/rules.md and ${DIR}/decisions.md. The agent reported: ${JSON.stringify(r).slice(0, 8000)}
Copy ${DIR}/edits/${g.name}.json to ${DIR}/edits/${g.name}.pre-verify.json first. Then try to refute: is every place that states the old design changed (grep the whole doc set yourself), is each change faithful to the chosen option and nothing more, do the edits read well in context (Swedish grammar, cross-references), do they break a rule (fields, CLAUDE.md beyond (e), IPS, names, claims, controller decisions, archive rule, retired vocabulary), and do the guards pass? Fix the edits file in place and re-run the --head-check apply on a fresh clone and the guards. Return the structured result with perDocument summaries of the final edits.`
const results = await pipeline(
  GROUPS,
  (g) => agent(editPrompt(g), { label: `edit:${g.name}`, phase: 'Edit', schema: EDIT }),
  (r, g) => r ? agent(verifyPrompt(g, r), { label: `verify:${g.name}`, phase: 'Verify', schema: VERIFY }).then((v) => ({ group: g.name, edit: r, verify: v })) : { group: g.name, edit: null, verify: null },
)
phase('Integrate')
const integ = await agent(`You are the integrator for owner decisions (a)–(h). Read ${DIR}/rules.md and ${DIR}/decisions.md. The four groups' verified edits are ${DIR}/edits/ab-time-and-seed.json, cg-host-and-gates.json, def-evidence-claude-playbook.json and h-crisis-block.json (ignore *.pre-verify.json). Their reports: ${JSON.stringify(results).slice(0, 30000)}

1. Make a fresh clone at ${DIR}/work/integrate/repo (node_modules symlink as in rules.md). Apply all four files together with apply-edits-v2.py --head-check. If edits of different groups overlap or conflict, resolve them by merging both intents into one edit in the file that owns the text, and record each resolution.
2. Then, as the only agent allowed to: give every changed versioned document ONE version bump (plan 0.12→0.13, matrix 0.13→0.14, RDRs 0.12→0.13, playbook 0.10→0.11, ADR 1.6→1.7, G0 pack 0.8→0.9, roles memo 0.8→0.9, JF list 0.7→0.8, letters 0.6→0.7, MDR template 0.5→0.6, system description 0.6→0.7, checklist 0.8→0.9, KI list 0.3→0.4, register 0.4→0.5; only those actually changed), set Date/Datum to 2026-12-11, align Binds-to lines and the G0 pack §1 list and README status cells to the new versions (the IPS and method keep theirs unless a Binds-to there names a changed document version and must move — the IPS Binds-to no longer names versions), and add ONE history row per changed document in its table's format and language, summarising the changes from the groups' perDocument summaries and citing "owner direction 2026-12-11, decisions (x)…" / "ägarens inriktning 2026-12-11, beslut (x)". No ';' in register history lines. Do not write the progress.md log entry.
3. Run the full suite and the typecheck in the clone; fix what fails. Run node --experimental-strip-types tests/lib/trace-report.ts and check its output is sensible. Check: docs/gates.json, docs/regulatory/rdr-01-status.json unchanged; CLAUDE.md changed only in line 52 as decision (e) says; IPS unchanged; no [ATT FYLLA I] field filled (compare marker counts per file); no DBR range; retired vocabulary absent.
4. Write the complete diff of the clone against HEAD 87d8af9, including new files (git add -A -N . ':!node_modules' then git diff --binary HEAD -- . ':!node_modules'), to ${DIR}/integrated.patch. Return the structured result.`, { label: 'integrate', phase: 'Integrate', schema: INTEGRATE })
phase('Review')
const review = await agent(`You are the final refuting reviewer for owner decisions (a)–(h). Read ${DIR}/rules.md and ${DIR}/decisions.md. The integrated diff is ${DIR}/integrated.patch (the integrator's clone is ${DIR}/work/integrate/repo; copy it to ${DIR}/work/review/repo with cp -a and work there). Integrator report: ${JSON.stringify(integ).slice(0, 12000)}

Check the whole diff, decision by decision: is each chosen option applied completely (grep the doc set for leftovers of the old wording) and faithfully, with nothing beyond it; are documents consistent with each other; do cross-references resolve; are the history rows true and the versions consistent; Swedish and English quality; rules (fields, CLAUDE.md only line 52, IPS untouched, names, claims, controller decisions, archive rule). For the guard code under (d), check the logic and that every new branch is proven by a fixture that fails without it. Fix every real defect directly in your copy, re-run the suite and the typecheck, then write the final diff against HEAD 87d8af9 (including new files, excluding node_modules) to ${DIR}/final.patch. Return the structured result listing each finding and whether you fixed it.`, { label: 'review', phase: 'Review', schema: REVIEW })
return { results, integ, review }
