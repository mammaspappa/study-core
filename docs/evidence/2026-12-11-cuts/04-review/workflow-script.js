export const meta = {
  name: 'cuts-review',
  description: 'Adversarial review of the merged cut change set: one reviewer per cut cluster (or code/register lens) writes findings and exact fixes, a refuting verifier checks each finding; writes only scratch files',
  phases: [
    { title: 'Review', detail: 'reviewer per cluster or lens, findings plus fixes against the merged state' },
    { title: 'Verify', detail: 'refuting verifier per reviewer; keeps only upheld fixes' },
  ],
}
const DIR = '/tmp/claude-0/s/347011750638/scratchpad/cuts'
const FINDINGS = {
  type: 'object',
  properties: {
    name: { type: 'string' },
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          severity: { type: 'string', enum: ['high', 'medium', 'low'] },
          cuts: { type: 'string' },
          file: { type: 'string' },
          place: { type: 'string' },
          problem: { type: 'string' },
          fixInFile: { type: 'boolean' },
          needsHuman: { type: 'string' },
        },
        required: ['id', 'severity', 'cuts', 'file', 'place', 'problem', 'fixInFile'],
      },
    },
    followupsDecided: { type: 'array', items: { type: 'string' } },
    applyCheck: { type: 'string' },
    testRun: { type: 'string' },
  },
  required: ['name', 'findings', 'followupsDecided', 'applyCheck'],
}
const VERDICTS = {
  type: 'object',
  properties: {
    name: { type: 'string' },
    verdicts: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          verdict: { type: 'string', enum: ['upheld', 'upheld-modified', 'refuted'] },
          reason: { type: 'string' },
        },
        required: ['id', 'verdict', 'reason'],
      },
    },
    missedFindings: { type: 'array', items: { type: 'string' } },
    applyCheck: { type: 'string' },
    testRun: { type: 'string' },
  },
  required: ['name', 'verdicts', 'missedFindings', 'applyCheck'],
}
const R = args.reviewers
const reviewPrompt = (r) => `You are reviewer "${r.name}" of the merged design-cut change set in study-core.

Read ${DIR}/review-rules.md first and follow it. Your scope: ${r.scope}

Write your fixes to ${DIR}/reviews/${r.name}.json and return the structured result. Be thorough: grep the whole document set, read each changed passage in context, and look for what the edit groups could not see (cross-document drift, consequences outside the spec locations).`
const verifyPrompt = (r, f) => `You are the refuting verifier for reviewer "${r.name}" of the merged design-cut change set in study-core. Read ${DIR}/review-rules.md. The reviewer's scope was: ${r.scope}

The reviewer reported: ${JSON.stringify(f).slice(0, 12000)}
Its fixes are in ${DIR}/reviews/${r.name}.json. First copy that file to ${DIR}/reviews/${r.name}.pre-verify.json.

For each finding, try to refute it against the merged clone (${DIR}/work/merge/repo, read-only; make your own copy under work/verify-${r.name}/repo), the cut specs (spec-output.json, groups/*.json, notes.md) and the rules: is the problem real, is the fix correct and minimal, does it stay within the approved cut, does it break a rule (fields, names, claims, controller decisions, IPS, archive rule, held cuts), and does it read well? Default to refuted when the finding rests on a misreading. Edit ${DIR}/reviews/${r.name}.json so that it holds only the fixes of upheld findings, corrected where needed (upheld-modified). Re-run the apply check with --head-check on a fresh copy of the merged clone and the guards. Note anything important the reviewer missed under missedFindings (with a fix in the file if it is clear-cut, and say so).

Return the structured result.`
const results = await pipeline(
  R,
  (r) => agent(reviewPrompt(r), { label: `review:${r.name}`, phase: 'Review', schema: FINDINGS }),
  (f, r) => f ? agent(verifyPrompt(r, f), { label: `verify:${r.name}`, phase: 'Verify', schema: VERDICTS }).then((v) => ({ name: r.name, review: f, verify: v })) : { name: r.name, review: null, verify: null },
)
return results
