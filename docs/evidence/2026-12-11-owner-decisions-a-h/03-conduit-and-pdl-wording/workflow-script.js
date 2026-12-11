export const meta = {
  name: 'conduit-and-pdl-wording',
  description: 'On top of decisions (a)-(h): add the three journal-conduit drafts and fix the PDL wording found by the claim check, folding history notes into this change set; edit agent plus refuting verifier; writes only scratch files',
  phases: [
    { title: 'Edit', detail: 'conduit additions, PDL wording fixes, two (c) leftovers' },
    { title: 'Verify', detail: 'refuting verifier; final patch' },
  ],
}
const P = '/tmp/claude-0/s/347011750638/scratchpad'
const SETUP = `Make a scratch clone: git clone -q /home/user/study-core ${P}/post/work/<name>/repo && ln -s /home/user/study-core/node_modules ${P}/post/work/<name>/repo/node_modules && cd ${P}/post/work/<name>/repo && git apply ${P}/ah/final.patch (this puts the clone in the state after owner decisions (a)–(h), not yet committed). The repository /home/user/study-core is READ-ONLY for you. Python only with python3 -I. Tests: PATH=/opt/study-core-tools/node26/bin:$PATH ./node_modules/.bin/vitest run ; typecheck: PATH=/opt/study-core-tools/node26/bin:$PATH ./node_modules/.bin/tsc --noEmit.`
const RULES = `Rules: never fill an [ATT FYLLA I], approval, VER, signature or 'Approved by' field; never edit docs/gates.json, docs/regulatory/rdr-01-status.json, CLAUDE.md or docs/intended-purpose-statement.md (T19: pending IPS wording is the issuer's); no person named; no therapeutic or efficacy claim; never decide a regulatory question for KI, the PI or another role (a question keeps its recommended default; the conduit is not decided or built, only named as the planned answer if JF-01 finds journal duty, and needs an IPS §3 row and the T19 steps before any build); source statuses stay as they are (never VER; adding provisions or glosses to a source row is fine); Swedish documents in Swedish with å, ä, ö; no DBR range notation; do not write progress.md (the main session does). Versions: this is the same change set as decisions (a)–(h). Documents already bumped in it (plan 0.13, matrix 0.14, RDRs 0.13, playbook 0.11, ADR 1.7, G0 pack 0.9, roles memo 0.9, JF list 0.8, MDR template 0.6, system description 0.7, method 0.6, register 0.5) get NO new bump: extend their existing 2026-12-11 history row for that version with a short sentence on what you changed (cite "owner direction 2026-12-11, journal conduit" for the conduit and "the PDL wording check of 2026-12-11" for the fixes). A document not yet bumped in this change set (e.g. the source-verification checklist, 0.8 at HEAD, or the letters) gets one bump and one history row; then align every reference to its current version (G0 pack §1 list, README status cells, Binds-to lines that name it; the checklist §3 header that names the matrix version should name v0.14).`
const SCHEMA = {
  type: 'object',
  properties: {
    editsFile: { type: 'string' }, editCount: { type: 'number' },
    done: { type: 'array', items: { type: 'string' } },
    notDone: { type: 'array', items: { type: 'string' } },
    testRun: { type: 'string' }, typecheck: { type: 'string' },
    patchFile: { type: 'string' },
  },
  required: ['editsFile', 'editCount', 'done', 'notDone', 'testRun', 'typecheck'],
}
phase('Edit')
const ed = await agent(`You are the edit agent. ${SETUP.replace(/<name>/g, 'edit')}

Tasks (all three):
A. Journal conduit: apply the three additions drafted in ${P}/post/conduit-drafts.md exactly in substance (JF-01 new sub-question i) and its "Varför det spelar roll" bullet; RDR-11 "Revisit when" paragraph; plan §15 Q-08 question and default cells, G0 pack FH-05 Vad and §7 row Q-08). Adjust wording only where needed to fit the surrounding text after decisions (a)–(h) and the PDL fixes in B (e.g. write "the journal of the vårdgivare in whose activity the care is given" rather than "the vårdgivare's journal").
B. PDL wording: fix every plan-text place listed in ${P}/post/pdl-fixes.md (section "Plan-text places to fix"), using the verified precise statements and quotes in the same file. Find each place by its text (line numbers there are before (a)–(h)). This includes: RDR-11 and its echoes (clinician journals in the journal of the vårdgivare in whose activity the care is given; employer/capacity binary gets the caveat that the duty follows care given by a listed professional and that the forskningshuvudman can itself be the vårdgivare); 'at least ten years' (PDL 3 kap. 17 §) wherever a flat 10-year PDL retention is stated in the plan set; the stale 'not in the source register' notes in the JF list (OSL 12 kap., OSL 2 kap. 1 §, HSL 2 kap. 3 §, PDL 2 kap. 6 § and 3 kap. 17 §); the SRC-LAW-07 row in the matrix (glosses for 1 kap. 3 § and 3 kap. 3 §, 3 kap. 4 and 10 §§, prop. 2007/08:126 s. 50, 78, 106, 224); the SRC-LAW-21 row (add HSL 2 kap. 1 §, the definition of hälso- och sjukvård, on file under evidence/primary-sources/auto-2026-12-10b/se-statutes/); the 'EXT — verifieras mot primärkälla' labels on PDL 3 kap. 1 § where the text is on file (use the JF-01 label 'primärtext finns i evidence; EXT tills en namngiven person verifierat'); the checklist 'Ten-year retention' row label. Do NOT edit history rows or dated log entries of earlier versions (history stays history); progress.md is the main session's. Quote statutes only with words verified in the files on file.
C. Two leftovers of decision (c): REQ-SEC-009 and WP18-T03 say the G5 delta review covers 'the interest page'; now the RCT recruitment host is always built (decision (c)), so write 'the recruitment host's pages (the study-information page and, if built, the interest form)' or equivalent.

${RULES}

Write your edits as a JSON array of {"file","oldText","newText","task":"A|B|C","note"} to ${P}/post/edits.json, each oldText unique in the post-(a)–(h) file and non-overlapping; check with python3 -I ${P}/scripts/apply-edits-v2.py <fresh post-(a)–(h) clone> ${P}/post/edits.json --head-check (the --head-check then means 'unique in the post-(a)–(h) state'). Run the suite and the typecheck in the applied clone. Return the structured result.`, { label: 'edit', phase: 'Edit', schema: SCHEMA })
phase('Verify')
const vr = await agent(`You are the refuting verifier. ${SETUP.replace(/<name>/g, 'verify')}

The edit agent wrote ${P}/post/edits.json for three tasks (A: the journal-conduit additions of ${P}/post/conduit-drafts.md; B: the PDL wording fixes of ${P}/post/pdl-fixes.md; C: two decision-(c) leftovers, REQ-SEC-009 and WP18-T03 'the interest page'). Its report: ${JSON.stringify(ed).slice(0, 10000)}

Copy the edits file to ${P}/post/edits.pre-verify.json first. Then try to refute, task by task: are all three conduit additions present and faithful (nothing decided or built; IPS row and T19 named as preconditions)? Is every place in pdl-fixes.md's list fixed, with statements that match the verified precise statements and quotes word for word against the statute files on file (docs/evidence/primary-sources/auto-2026-12-10/se-statutes/SFS-2008-355_Patientdatalagen_konsoliderad.txt and the HSL file under auto-2026-12-10b), and did the agent grep for further places with the same imprecision ('vårdgivare' + 'egen journal', 'its own ordinary journal', '10 år', '10-year', 'ten-year', 'KI is not a care provider', 'inte vårdgivare', 'forskningspersonal'/'vårdpersonal' binaries)? Are history rows extended (not re-bumped) for documents already bumped in this change set, and are new bumps and their references aligned? Rules: ${RULES}

Fix the edits file in place. Then make a fresh post-(a)–(h) clone, apply the final edits with --head-check, run the suite and the typecheck, and write the combined diff of that clone against HEAD 87d8af9 (git add -A -N . ':!node_modules' then git diff --binary HEAD -- . ':!node_modules') to ${P}/post/combined.patch; it must contain the (a)–(h) changes plus yours. Return the structured result with patchFile set, listing each correction you made under done.`, { label: 'verify', phase: 'Verify', schema: SCHEMA })
return { ed, vr }
