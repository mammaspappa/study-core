export const meta = {
  name: 'review-run2-report',
  description: 'Adversarially review the final design-analysis report and PI question sheet against design-basis-method v0.2, verify each finding, and return exact text edits (read-only; writes no files)',
  phases: [
    { title: 'Review', detail: 'four lenses: method conformance, counts and consistency, source accuracy, non-negotiables and the PI sheet' },
    { title: 'Verify', detail: 'one refuting verifier per lens' },
    { title: 'Edits', detail: 'turn upheld findings into exact replacements' },
  ],
}

const R = '/home/user/study-core'
const A = R + '/docs/evidence/2026-12-10-design-simplification-analysis'

const CTX = `CONTEXT. Repository ${R} (study system for Afa Dnr 20260248). Under review are the FINAL documents of a read-only design simplification analysis:
- ${A}/report.md (English, ~84 KB; sections (a)–(l) and "Completeness check")
- ${A}/frågor-till-PI.md (Swedish question sheet for one meeting with the PI and the forskningshuvudman's functions)
- ${A}/README.md
- ${A}/fields-strict/*.md and merged-tables.json (the final per-field tables these documents summarise; 643 item rows and 162 JF sub-question rows, 153 unique)
- ${A}/ARCHIVE.md explains how they were made (run 1, the owner directions, run 2 with verifier, synthesis, critic and gap fill).
The governing rules are ${R}/docs/regulatory/design-basis-method.md v0.2 and design-basis-register.md v0.2, the owner directions in ${R}/docs/progress.md (Issues / decisions), the G0 pack ${R}/docs/governance/g0-beslutsunderlag.md (§7 "Svarar" column names who answers each Q row), the JF list ${R}/docs/governance/frågor-till-juridisk-bedömning.md, the guard ${R}/tests/lib/basis.ts, and the plan set under ${R}/docs/ (implementation-plan.md, regulatory-decision-records.md, traceability-matrix.md, intended-purpose-statement.md). Primary texts on file: ${R}/docs/evidence/primary-sources/ and ${R}/docs/evidence/source-documents/.
You are reviewing, not editing: write no file in the repository (scratch files only under your own temp folder). The documents are proposals to the owner; nothing in them may present itself as a VER, an approval, a gate record, a register entry or a controller decision. Be adversarial: look for real defects that would mislead the owner, the PI or a later inquirer. Every finding needs evidence (file path plus line number or a short exact quote). Do not report style preferences. Cite the exact text to change so that a later agent can replace it.`

const FINDINGS = {
  type: 'object',
  properties: {
    summary: { type: 'string' },
    findings: { type: 'array', items: { type: 'object', properties: {
      id: { type: 'string', description: 'lens prefix plus number, e.g. M-01' },
      severity: { type: 'string', enum: ['high', 'medium', 'low'] },
      file: { type: 'string', description: 'report.md, frågor-till-PI.md, README.md or a fields-strict file' },
      location: { type: 'string', description: 'section and row or entry label' },
      exactText: { type: 'string', description: 'the exact current text that is wrong (short, copyable)' },
      problem: { type: 'string' },
      evidence: { type: 'string', description: 'file:line or quote proving the problem' },
      fix: { type: 'string', description: 'the corrected text or the change to make' },
    }, required: ['id', 'severity', 'file', 'location', 'exactText', 'problem', 'evidence', 'fix'] } },
  },
  required: ['summary', 'findings'],
}

const VERDICTS = {
  type: 'object',
  properties: {
    summary: { type: 'string' },
    verdicts: { type: 'array', items: { type: 'object', properties: {
      id: { type: 'string' },
      verdict: { type: 'string', enum: ['upheld', 'partly', 'rejected'] },
      reason: { type: 'string' },
      refinedFix: { type: 'string', description: 'the fix to apply if upheld or partly; empty if rejected' },
    }, required: ['id', 'verdict', 'reason', 'refinedFix'] } },
  },
  required: ['summary', 'verdicts'],
}

const LENSES = [
  { key: 'method', prefix: 'M', prompt: `LENS: CONFORMANCE WITH design-basis-method v0.2. Read the method in full first. Then check report §(k), §(l) (all 119 draft entries A1…G8, their basis, cost, change control, confirming role and point of no return), §(e1), §(f) owner decisions OD-0…OD-12, §(j), and the sheet's lists "Antaganden enligt strängare tolkning", "Robusta utformningar", "Antaganden som vilar på mildare praxis". Check, entry by entry where it matters:
1. Decision order (method §3): was practice no less strict (step 2, a filed level 1–3 source rated strong or moderate; the owner's own systems never suffice alone) available before a stricter reading was used? Is a "practice" entry backed by such a source?
2. Every stricter-reading entry meets ALL five §4 criteria as the method words them, especially criterion 3 (no new data item about any data subject, incl. staff, prospects, guardians; no text or step for participants or prospects; no new flow, recipient or sub-processor; no new function; no T19; no tripwire only a new RDR could scope; about 3 PD one-off and negligible recurring effort). Flag entries labelled stricter that add, e.g., a staff data item, a participant-facing text or step, a new recipient, or recurring human effort.
3. Confirming role per method §6 roles table; the DPO, the owner, the operator, Klara and processors never confirm. Q rows close only by the G0 pack §7 "Svarar" answerer (check the report's Q-row answerer list in §l against §7 row by row). JF closure follows method §3 ("proposed closed by DBR-nnn"; G0 criteria 3 and 16).
4. Reserved decisions (method §5) are not decided by the analysis; they appear as decisions with a recommended default.
5. Every entry with a point of no return is scheduled for confirmation before it (§j batches) — flag any entry whose point of no return can pass before its batch.
6. Change control: tripwires (notably T13 with the archive check) and CHG needs are named where they apply.
7. §l "Register formalities" match what tests/lib/basis.ts actually enforces (read the code; quote it).
8. Statements about the owner's role: the owner adopts for development and CI only, after OD-0.`},
  { key: 'counts', prefix: 'C', prompt: `LENS: COUNTS AND INTERNAL CONSISTENCY. Use a script (python3 -I) on ${A}/fields-strict/merged-tables.json to recompute: rows per field and per newProposal; rows by decision; reversals (reversesLenient); JF sub-questions per JF (de-duplicate across fields by jf+sub and compare to the lettered sub-questions in docs/governance/frågor-till-juridisk-bedömning.md). Compare with every count stated in report §(a), §(b) (all tables), §(k) (headings and tables), §(l) (role counts and group sizes — count the rows in each group table A–G), "Net effect", "Completeness check", README.md and frågor-till-PI.md (numbering, section counts such as "(62)"). Then check cross-references: every label used (A1…G8, H1…H34, fact 1…39, OD-0…OD-12, SQ-nn, D/E/F labels, sheet question numbers) is defined exactly once and referenced consistently; no item is said to be closed in one place and open in another; the JF table rows add up to the stated totals; the cut list §(f) PD ranges sum to roughly the stated ≈215–355 (state your sum); effort totals in (a)6 and Net effect agree. Where a difference is a counting convention that the text explains, it is not a defect. Report each real mismatch with the correct number and how you computed it.`},
  { key: 'sources', prefix: 'S', prompt: `LENS: SOURCE ACCURACY OF HIGH-IMPACT CLAIMS. Choose the claims that most affect the design, cost or a decision: every entry with cost ≥ 0.5 PD, every reversal of a lenient default, every recommended default in §(e1) H1–H34 that rests on a legal premise, the §(i) conflict resolutions, and every quotation. Verify each against the primary text on file (docs/evidence/primary-sources/, docs/evidence/source-documents/ — use grep and read the text around the hit) and against the plan documents it cites (RDR numbers, REQ rows, WP tasks, G0 criteria, matrix rows). In particular check: EPM Vägledning p.38 and p.39 quotes; MCFFS 2026:11 4 kap. 2, 18, 21, 24, 28, 29 §§ and their allmänna råd; MCFFS 2026:8 and 2026:12; OSL 10:2a, 10:27–28, 12:2–3, 25:13, 40:7 g, 24:8; BrB 24:4; EPL 6, 18, 19 §§ and SFS 2026:1229; ARK 2026/92 §6.3–6.4; ARK 2026/112 rules 5–6; BG-plan 3.0 §5; RS 2019-0549; Digg föreskrift kap. 6; DOS-lagen 11 §; LEK 9:27; TF 2:9, 2:13; GDPR Art. 16, 18, 19, 20(3), 25(2), 34; cybersäkerhetslagen 4:3; HSLF-FS 2016:40 4:2–3, 9–10; arkivförordningen 6 §. If a cited text is not on file, say so and judge whether the claim is presented as verified when it is not (a claim may rest on a search snippet only if the document says so). Report misquotes, wrong section numbers, wrong plan references, and conclusions that the cited text does not support. Do not use the web unless the filed text is missing and the claim is load-bearing; if you do, use only official hosts and note the URL.`},
  { key: 'rules', prefix: 'N', prompt: `LENS: NON-NEGOTIABLES, PROJECT RULES AND THE PI QUESTION SHEET. (1) Check every proposal (cuts §(f), entries §(l), H1–H34 defaults, owner decisions, §(j) order of work) against the non-negotiables in ${R}/CLAUDE.md and the plan's never-port list (implementation-plan.md §10): no interpretation (the bare eligibility sum under RDR-08 is the only exception — check G4/F-16 and H6, incl. any staff hand sum), no participant-facing aggregation, response independence tier A/B per intended-purpose-statement §2 (check H14 "T1 on signal", reminders option B/RDR-09, B26, any "on signal" or "on reply" trigger), clinician messages one click by a named clinician, no AI (check F10 "AI sentence" and anything else about AI), no sleep-parameter computation or clock-time fields, no journal/clinical free text, no employer/union/reference-group/funder access, I-01…I-12, archive rules (no study record in production before G3 tillstyrkan under a Region huvudman; archive check under T13; approved formats only), RDR-01/T19. Flag any proposal that would breach one, and any that the report says "keeps" a non-negotiable but in substance weakens it. (2) Check the documents make no therapeutic or efficacy claim and never present themselves as an approval, VER or decision. (3) frågor-till-PI.md: correct Swedish with å, ä, ö (no ASCII substitutes); every question states a recommended default so that "ja" closes it; each question is put to the role that answers it (G0 pack §7 for Q rows; method §6 roles for entries; the DPO only consulted); every item on the sheet matches the report (same default, same role, same label); questions are understandable to a PI who has not read the plan (internal labels are explained or paired with plain words); the sheet says that each listed assumption becomes a register entry confirmed before production and that silence is not confirmation. Report concrete defects with exact text.`},
]

phase('Review')
const reviewed = await pipeline(
  LENS_LIST(),
  (lens) => agent(`${CTX}\n\n${lens.prompt}\n\nNumber your findings ${lens.prefix}-01, ${lens.prefix}-02, … Return at most 40 findings, most severe first; if you have more, keep the most consequential and say in the summary what kinds you dropped.`, { label: `review:${lens.key}`, phase: 'Review', schema: FINDINGS }),
  (rev, lens) => {
    if (!rev || !rev.findings) return null
    if (!rev.findings.length) return { lens: lens.key, review: rev, verdicts: { summary: 'no findings', verdicts: [] } }
    return agent(`${CTX}\n\nYou are the VERIFIER for the "${lens.key}" review lens. Below are its findings. For EACH finding, open the cited files yourself and try to REFUTE it: is the quoted text really in the document as quoted, is it really wrong under the cited rule or source, is the proposed fix correct and does it avoid creating a new inconsistency elsewhere in the documents? Default to "rejected" when the evidence does not hold up; use "partly" when the problem is real but the fix is wrong or overstated, and give the refined fix. A refinedFix must be concrete text, consistent with design-basis-method v0.2 and with the rest of the report and sheet.\n\nFINDINGS (JSON):\n${JSON.stringify(rev.findings)}`, { label: `verify:${lens.key}`, phase: 'Verify', schema: VERDICTS })
      .then(v => ({ lens: lens.key, review: rev, verdicts: v }))
  },
)

function LENS_LIST() { return LENSES }

const all = reviewed.filter(Boolean)
const upheld = []
for (const r of all) {
  const byId = new Map(r.review.findings.map(f => [f.id, f]))
  for (const v of (r.verdicts && r.verdicts.verdicts) || []) {
    if (v.verdict === 'rejected') continue
    const f = byId.get(v.id)
    if (f) upheld.push(Object.assign({}, f, { verdict: v.verdict, verifierReason: v.reason, refinedFix: v.refinedFix }))
  }
}
log(`${all.reduce((n, r) => n + r.review.findings.length, 0)} findings, ${upheld.length} upheld in full or part`)

phase('Edits')
const EDITS = {
  type: 'object',
  properties: {
    edits: { type: 'array', items: { type: 'object', properties: {
      file: { type: 'string', enum: ['report.md', 'frågor-till-PI.md', 'README.md'] },
      findingIds: { type: 'array', items: { type: 'string' } },
      oldText: { type: 'string', description: 'exact text currently in the file; must occur exactly once (include enough context)' },
      newText: { type: 'string' },
    }, required: ['file', 'findingIds', 'oldText', 'newText'] } },
    notApplied: { type: 'array', items: { type: 'object', properties: { findingId: { type: 'string' }, why: { type: 'string' } }, required: ['findingId', 'why'] } },
    changeLog: { type: 'string', description: 'a short English list of what was corrected, for a "Review corrections" section' },
  },
  required: ['edits', 'notApplied', 'changeLog'],
}
const edits = upheld.length ? await agent(`${CTX}\n\nTASK: turn the verified findings below into EXACT text replacements for ${A}/report.md, ${A}/frågor-till-PI.md and ${A}/README.md. Read the three files first. Rules:
- Each edit's oldText must be copied exactly from the current file and occur exactly once in it (include surrounding words to make it unique); edits to one file are applied in the order given, each to the result of the previous one, so do not overlap them.
- Apply the verifier's refinedFix (not the reviewer's fix where they differ). Keep the documents' style: plain, short sentences; English in report.md and README.md; Swedish with å, ä, ö in frågor-till-PI.md.
- When a correction changes a count, label or default, change every place in the three files that states it, so that the documents stay consistent with each other.
- Add one edit that appends to the end of report.md a section "## Review corrections (2026-12-10)" summarising what was corrected and why, by finding ID.
- Do not change anything a finding does not require. Do not invent new analysis.
- If a finding cannot be fixed by text replacement or would need new analysis, list it under notApplied with the reason.

VERIFIED FINDINGS (JSON):\n${JSON.stringify(upheld)}`, { label: 'edits', phase: 'Edits', schema: EDITS }) : { edits: [], notApplied: [], changeLog: 'No upheld findings.' }

return { reviews: all, upheld, edits }
