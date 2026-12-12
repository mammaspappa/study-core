export const meta = {
  name: 'owner-decisions-i-j',
  description: 'Apply owner decisions (i) seed-key exception and (j) M1 slice dating, with version bumps, history rows and Binds-to alignment; edit agent plus refuting verifier; writes only scratch files',
  phases: [
    { title: 'Edit', detail: 'exact edits against HEAD 1e6465c' },
    { title: 'Verify', detail: 'refuting verifier; final patch' },
  ],
}
const P = '/tmp/claude-0/s/347011750638/scratchpad/ij'
const BRIEF = `Owner decisions of 2026-12-12 (the owner's words: "I and j as recommend"), answering questions (i) and (j) in docs/progress.md (entry "Owner direction: decisions (a)–(h), the journal conduit and the PDL wording", "New questions for the owner"). Apply exactly the recommended defaults, nothing more:

(i) Keys for \`studyctl seed\`: a written dev/CI/staging exception in the plan §7.2 key-custody rules. In dev, CI and staging only, \`studyctl seed\` receives the dev, CI or staging keys of each service whose domain functions it calls in-process with an injected Clock (WP05-T14); it never receives a production key. Places: plan §7.2 paragraph after the key-custody table ("Each service receives only its own column (§7.6)") — add the exception; the §7.2 \`studyctl\` row's Holds-secrets cell (already says it uses dev/CI/staging keys) — cite decision (i); REQ-SEC-007 Requirement cell in traceability-matrix.md (only the Requirement cell; do not touch Verification or Status) — add the exception and that production keys are never given to it; WP05-T14 — add a test that the production \`studyctl\` secret set contains no seed keys (the compose/env test of REQ-SEC-007); WP02-T10 (key-custody ADR task) if it lists what the ADR records — add the exception there; grep the doc set (docs/, Swedish documents too: G0 pack, roles memo, system description) for other statements that each service gets only its own keys and add the exception only where the statement would otherwise be false for staging.

(j) M1 schedule: date the consent, eligibility, enrolment and activation functions as an M1 slice on 2027-03-24. The golden path is: staff-entered prospect → call record → consent link → consent → screening/T0 → human eligibility → plan activation. So WP08-T01 (pilot prospects), T02 (call/oral-information record and maturity assessment), T03 (consent invite), T04 (consent page), T05 (age at consent) and T06 (eligibility) become "(M1 slice, 2027-03-24)" in their task headings, following the existing form "**T01 (M1 slice, 2027-03-24).**" (WP08-T01 is "**T01 (pilot).**": make it "**T01 (pilot; M1 slice, 2027-03-24).**"); WP09-T01 (materialiser = plan activation) is in the WP09 pilot part already dated 2027-03-24 — mark it as an M1 slice too for clarity. Add them to the plan §11 "M1 slices (dated 2027-03-24)" paragraph and adjust its sentence about the short staging DST run (which says these functions must be on staging by about 2027-03-27) so it says they are now M1 slices on 2027-03-24. The §11 WP table row for WP08: "pilot part 2027-03-31; RCT page 2027-11-15" becomes e.g. "pilot part 2027-03-31 (T01–T06 as M1 slices by 2027-03-24); RCT page 2027-11-15". Check the G0 pack ÄG-06 / §2 date table and the ADR kill-criteria row; change them only if they state the slice dates.

Versions (new change set, dated 2026-12-12): bump each document whose content changes once (plan 0.13→0.14, matrix 0.14→0.15, others only if changed) with one history row dated 2026-12-12 citing "owner direction 2026-12-12, decisions (i) and (j)" (Swedish: "ägarens inriktning 2026-12-12, beslut (i) och (j)"); set the Date/Datum line to 2026-12-12 for every bumped document. Then align every reference to a changed version: design-basis-method.md Binds-to names plan and matrix versions → bump the method once (Binds-to only; its history row says no wording change, so the owner's adoption of v0.4 covers it); design-basis-register.md Binds-to names method and matrix versions → bump the register once (Binds-to only; no ';' in its history line); the G0 pack §1 document list names method and register versions (and others) → update and bump the G0 pack once; docs/README.md status cells. The IPS Binds-to names no versions: do not touch the IPS. Do not write progress.md (the main session does).

Rules: never fill an [ATT FYLLA I], approval, VER, signature or 'Approved by' field; never edit docs/gates.json, docs/regulatory/rdr-01-status.json, CLAUDE.md or docs/intended-purpose-statement.md; no person named; no therapeutic or efficacy claim; no DBR range notation; Swedish documents in Swedish with å, ä, ö; retired vocabulary (no backticked \`claimed\`, no lease_until in plan, matrix, RDRs, playbook, IPS).`
const SETUP = (n) => `Work in a scratch clone: git clone -q /home/user/study-core ${P}/work/${n}/repo && ln -s /home/user/study-core/node_modules ${P}/work/${n}/repo/node_modules (HEAD 1e6465c). The repository /home/user/study-core is READ-ONLY for you. Python only with python3 -I. Tests: PATH=/opt/study-core-tools/node26/bin:$PATH ./node_modules/.bin/vitest run ; typecheck: PATH=/opt/study-core-tools/node26/bin:$PATH ./node_modules/.bin/tsc --noEmit.`
const SCHEMA = {
  type: 'object',
  properties: {
    editsFile: { type: 'string' }, editCount: { type: 'number' },
    done: { type: 'array', items: { type: 'string' } },
    notDone: { type: 'array', items: { type: 'string' } },
    versions: { type: 'array', items: { type: 'string' } },
    testRun: { type: 'string' }, typecheck: { type: 'string' }, patchFile: { type: 'string' },
  },
  required: ['editsFile', 'editCount', 'done', 'notDone', 'versions', 'testRun', 'typecheck'],
}
phase('Edit')
const ed = await agent(`You are the edit agent. ${SETUP('edit')}

${BRIEF}

Write your edits as a JSON array of {"file","oldText","newText","decision":"i|j|versions","note"} to ${P}/edits.json; each oldText unique at HEAD and non-overlapping. Check with python3 -I /tmp/claude-0/s/347011750638/scratchpad/scripts/apply-edits-v2.py <fresh clone> ${P}/edits.json --head-check, then run the suite and the typecheck in the applied clone. Return the structured result.`, { label: 'edit', phase: 'Edit', schema: SCHEMA })
phase('Verify')
const vr = await agent(`You are the refuting verifier. ${SETUP('verify')}

${BRIEF}

The edit agent wrote ${P}/edits.json and reported: ${JSON.stringify(ed).slice(0, 8000)}
Copy the edits file to ${P}/edits.pre-verify.json first. Then try to refute: is each decision applied completely (grep the whole doc set for statements that each service gets only its own keys, and for the WP08 pilot-part dates and the M1 slice list) and faithfully, with nothing beyond the recommended default? Are the task headings consistent in form, the M1 slices paragraph and the WP table row consistent with each other and with the ADR and G0 pack, the versions bumped once with Date lines set to 2026-12-12, history rows true, and every version reference (method and register Binds-to, G0 pack §1 list, README) aligned? Rules as in the brief. Fix the edits file in place; then apply it with --head-check to a fresh clone, run the suite and the typecheck, and write the diff against HEAD 1e6465c (git add -A -N . ':!node_modules' then git diff --binary HEAD -- . ':!node_modules') to ${P}/final.patch. Return the structured result with patchFile set and each correction under done.`, { label: 'verify', phase: 'Verify', schema: SCHEMA })
return { ed, vr }
