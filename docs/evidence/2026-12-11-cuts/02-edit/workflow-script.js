export const meta = {
  name: 'cuts-edit-plan-register',
  description: 'Write exact edits for the plan (four groups) and the register/CHG group from the verified cut specs, each checked by a refuting verifier; writes only scratch files',
  phases: [
    { title: 'Edit', detail: 'one agent per document group writes exact oldText/newText edits' },
    { title: 'Verify', detail: 'a refuting verifier per group checks every location and fixes the edits file' },
  ],
}
const DIR = '/tmp/claude-0/s/347011750638/scratchpad/cuts'
const GROUPS = args.groups
const EDIT_SCHEMA = {
  type: 'object',
  properties: {
    group: { type: 'string' },
    editsFile: { type: 'string' },
    editCount: { type: 'number' },
    locationsTotal: { type: 'number' },
    locationsImplemented: { type: 'number' },
    notImplemented: { type: 'array', items: { type: 'object', properties: { i: { type: 'number' }, cut: { type: 'string' }, reason: { type: 'string' } }, required: ['i', 'cut', 'reason'] } },
    integratorNotes: { type: 'array', items: { type: 'string' } },
    applyCheck: { type: 'string' },
    testRun: { type: 'string' },
  },
  required: ['group', 'editsFile', 'editCount', 'locationsTotal', 'locationsImplemented', 'notImplemented', 'integratorNotes', 'applyCheck'],
}
const VERIFY_SCHEMA = {
  type: 'object',
  properties: {
    group: { type: 'string' },
    verdict: { type: 'string', enum: ['upheld', 'corrected'] },
    corrections: { type: 'array', items: { type: 'string' } },
    remainingIssues: { type: 'array', items: { type: 'string' } },
    editCount: { type: 'number' },
    applyCheck: { type: 'string' },
    integratorNotes: { type: 'array', items: { type: 'string' } },
  },
  required: ['group', 'verdict', 'corrections', 'remainingIssues', 'editCount', 'applyCheck', 'integratorNotes'],
}
const editPrompt = (g) => `You are the edit agent for document group "${g}" in the study-core change set that applies the 77 approved design cuts.

First read ${DIR}/rules.md in full and follow it. Your input is ${DIR}/groups/${g}.json (locations with exact anchors at HEAD ee32ce3, the cut specs, overlaps, version map, DBR map${g.startsWith('g13') ? ', the register entries and the register task' : ''}). Read the parts of ${DIR}/notes.md that concern your cuts and files.

Write ${DIR}/edits/${g}.json and check it with the apply script and --head-check on a fresh scratch clone (rules.md). Implement every location. Read the surrounding text in the repository for each location before you write the edit, so the result reads well in context. If a location's change cannot be applied as written (e.g. it contradicts another location or a non-negotiable), implement the nearest correct form and say why in integratorNotes, or list it under notImplemented with the reason.

Return the structured result.`
const verifyPrompt = (g, r) => `You are the refuting verifier for document group "${g}" in the study-core change set that applies the 77 approved design cuts. The edit agent wrote ${DIR}/edits/${g}.json and reported: ${JSON.stringify(r).slice(0, 6000)}

Read ${DIR}/rules.md and ${DIR}/groups/${g}.json. First copy the edits file to ${DIR}/edits/${g}.pre-verify.json. Then try to refute the edits, location by location:
- Is every location implemented, faithfully to its change text and the cut definition, and nothing more? (Apply the edits to a fresh clone and read the changed passages in context; diff against HEAD.)
- Held cuts: only the hold note, never the held design. Flagged cuts: only the note. Moot/not-made: no edit.
- Overlapping locations merged with both intents.
- No [ATT FYLLA I] or approval/VER/signature field filled; no person named in new text; no therapeutic or efficacy claim; no decision taken for the controller; IPS content unchanged beyond Binds-to and history.
- DBR numbers as in dbrMap; no DBR number for the held drafts C2 and A19.
- Versions, Binds-to and the single history row per document, as fileOwnership says.
- Swedish text with å, ä, ö and correct grammar; English text clear; no duplicated or dangling sentences; cross-references (sections, IDs, criteria numbers) still correct after the edit.
- Retired vocabulary (cut 23).
- Apply check with --head-check passes; ${g.startsWith('g12') ? 'tests and typecheck as the group note says; ' : ''}run the guards that bear on your files in the clone and separate failures caused by these edits from failures that wait on other groups.

Fix every defect you find by editing ${DIR}/edits/${g}.json in place, and re-run the apply check on a fresh clone. Return the structured result: verdict "upheld" if you changed nothing, else "corrected", with each correction stated.`

const results = await pipeline(
  GROUPS,
  (g) => agent(editPrompt(g), { label: `edit:${g}`, phase: 'Edit', schema: EDIT_SCHEMA }),
  (r, g) => r ? agent(verifyPrompt(g, r), { label: `verify:${g}`, phase: 'Verify', schema: VERIFY_SCHEMA }).then((v) => ({ group: g, edit: r, verify: v })) : { group: g, edit: null, verify: null },
)
return results
