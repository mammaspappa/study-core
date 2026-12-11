export const meta = {
  name: 'ki-rebase-brief',
  description: 'Draft and verify the brief for re-basing the study plan set on Karolinska Institutet as forskningshuvudman (read-only; writes no repository file)',
  phases: [
    { title: 'Draft', detail: 'map every Region-specific item to its KI disposition with sources' },
    { title: 'Verify', detail: 'refute the mapping against the filed primary texts and the plan; return the corrected brief' },
  ],
}

const R = '/home/user/study-core'
const CTX = `CONTEXT. Repository ${R}: the plan set for the study system of Afa Försäkring Dnr 20260248 (pilot about 20, RCT 160; retail employees 16–25). Read ${R}/docs/progress.md first, in particular the owner directions dated 2026-12-11 under "Issues / decisions": "Karolinska Institutet is forskningshuvudman" (replacing the plan's working assumption Region Stockholm/SLSO in Q-02; KI confirms in writing at G0), and the owner's decisions 1–14 of the walk-through (archive formats now point at KI's and Riksarkivet's rules in CLAUDE.md; the re-base is to be done now; design-basis method adopted; 77 cuts approved; OD-2 and OD-3 dropped and letter F (samråd request to Regionarkivet) not sent; OD-9 keeps the plan §13 archive check under KI with KI's arkivansvarig confirming; OD-4, OD-5, OD-8, OD-10, OD-11, OD-12, OD-13 as recorded).

The plan set was written for a Region Stockholm forskningshuvudman. It contains about 900 Region-specific references in about 16 files outside docs/evidence/: docs/governance/frågor-till-juridisk-bedömning.md, g0-beslutsunderlag.md, samrådsunderlag-regionarkivet.md, roller-och-dataflöden.md, gallringsframställan.md, informationsredovisning-underlag.md; docs/implementation-plan.md; docs/verification/source-verification-checklist.md; docs/correspondence/utkast-2026-12-10.md; docs/traceability-matrix.md; docs/regulatory-decision-records.md (esp. RDR-18, RDR-21); docs/system-description/v1.0-utkast.md; docs/regulatory/design-basis-method.md; docs/claude-code-playbook.md; docs/adr/2026-12-10-study-system-architecture.md; docs/README.md; docs/changes/CHG-template.md; .github/pull_request_template.md; tests/docs/shared-wording.test.ts (SAMRAD_POINTS is pinned verbatim in implementation-plan.md and regulatory-decision-records.md). Find them with: grep -nE 'Region Stockholm|SLSO|Regionarkiv|BG-plan|ARK 2026/|RS 2019-0549|samråd|gallringsframställan|informationsredovisning|SRC-LAW-05|SRC-LAW-2[2-4]|SRC-LAW-28|JF-1[7-9]|JF-2[0-2]|SQ-[0-9]|tillstyrk|brev F|letter F|Region' (exclude docs/evidence/).

KI-side sources on file: arkivlagen and arkivförordningen (${R}/docs/evidence/primary-sources/auto-2026-12-10/se-statutes/), Riksarkivet's föreskrifter and register records (${R}/docs/evidence/primary-sources/auto-2026-12-10b/se-foreskrifter/riksarkivet/; RA-FS 1999:1 and 2002:1 are image scans: quote from the image, not the transcription), högskolelagen (SRC-LAW-20), OSL, TF, LOU, cybersäkerhetslagen. The source register row SRC-LAW-25 in docs/traceability-matrix.md already summarises the KI archive regime (arkivförordningen 14 §; RA-FS 1999:1 1, 3, 5–8 §§; RA-FS 2009:1; RA-FS 2026:2 replacing RA-FS 2009:2 from 2027-02-01; Riksarkivet's PM RA-KS 2026/00148 on formats). KI's own dokumenthanteringsplan is NOT on file (ki.se unreachable): anything that depends on it is a question for KI's arkivansvarig, never an assertion.

RULES for the brief:
- Never decide for the controller (KI). Where KI's rules are not on file, state a recommended default and route the question to the named KI role (authorised representative, arkivansvarig, registrator, PI; the DPO is consulted, never confirms), per docs/regulatory/design-basis-method.md §6.
- Do not propose changes to docs/evidence/, docs/gates.json or docs/regulatory/rdr-01-status.json, and no VER, approval or signature field.
- CLAUDE.md: the archive-format sentence has already been changed by the owner's decision. The first sentence of the "Archive rules" non-negotiable is conditional on a Region forskningshuvudman and stays as written unless you propose a change explicitly flagged "needs owner approval".
- Keep guard-read formats intact: "RDR-18 pt 11 row N" (tests/lib/basis.ts reads it), version headers and history rows (REQ-DOC-002), shared wording (tests/docs/shared-wording.test.ts), source-row status codes (EXT/PRIM/VER/INT/PEND). Where a pinned wording must change, give the new canonical text and say which test constant changes.
- Region Stockholm stays the medelsförvaltare named in the application (p.3); do not erase that fact. The consequences of KI as forskningshuvudman with the Region as medelsförvaltare (who pays and contracts Klara, who signs the processor agreement, whether Afa must be told) are open questions (Q-22, Q-25, JF-13, JF-15).
- Region-only documents (samrådsunderlag-regionarkivet.md, gallringsframställan.md, informationsredovisning-underlag.md, letter F and other Region letters in correspondence/) are not deleted: give a disposition (e.g. a header marking them not applicable under the owner direction of 2026-12-11, removal from active indexes and gate criteria), and say whether a KI counterpart is needed (e.g. a short question list for KI's arkivansvarig) and what it must contain without asserting KI rules that are not on file.
- Keep it proportionate: this is a small research project. Prefer removing Region machinery over inventing KI machinery; add a KI step only where a filed source or a plan safeguard (OD-9 archive check, ethics, GDPR, secrecy) requires it.
- No therapeutic or efficacy claims.`

const BRIEF = {
  type: 'object',
  properties: {
    principles: { type: 'string', description: 'Markdown: the KI basis in about 15 bullets — what changes, what stays, what becomes a question for KI, with sources' },
    archivePointsWording: { type: 'object', properties: {
      text: { type: 'string', description: 'new canonical English shared wording replacing SAMRAD_POINTS (one paragraph), to be pinned verbatim' },
      docs: { type: 'array', items: { type: 'string' } },
      testChange: { type: 'string' },
    }, required: ['text', 'docs', 'testChange'] },
    conceptMap: { type: 'array', items: { type: 'object', properties: {
      regionItem: { type: 'string' },
      disposition: { type: 'string', enum: ['replace', 'moot', 'question-for-KI', 'unchanged', 'keep-as-fact'] },
      kiHandling: { type: 'string' },
      sources: { type: 'string' },
      answerer: { type: 'string' },
    }, required: ['regionItem', 'disposition', 'kiHandling', 'sources', 'answerer'] } },
    idMap: { type: 'array', description: 'every affected Q-, JF- (with sub-questions), SQ-, REQ-, WP task, gate criterion, RDR point, SRC row, G0 checklist item (FH-, PU-, GB-, KP-, J-, SB-, P- fields) and letter', items: { type: 'object', properties: {
      id: { type: 'string' },
      file: { type: 'string' },
      disposition: { type: 'string', enum: ['replace', 'moot', 'question-for-KI', 'unchanged', 'keep-as-fact'] },
      newHandling: { type: 'string' },
      answerer: { type: 'string' },
    }, required: ['id', 'file', 'disposition', 'newHandling', 'answerer'] } },
    fileInstructions: { type: 'array', items: { type: 'object', properties: {
      file: { type: 'string' },
      actions: { type: 'array', items: { type: 'string' } },
      versionBump: { type: 'string' },
    }, required: ['file', 'actions', 'versionBump'] } },
    questionsForKI: { type: 'array', items: { type: 'object', properties: {
      question: { type: 'string' }, role: { type: 'string' }, recommendedDefault: { type: 'string' }, neededBy: { type: 'string' },
    }, required: ['question', 'role', 'recommendedDefault', 'neededBy'] } },
    reportItemsMoot: { type: 'string', description: 'design analysis report items (evidence/2026-12-10-design-simplification-analysis/report.md) that become moot or change under KI: entry labels, H rows, cuts, facts — for a progress.md note; the report itself is evidence and is not edited' },
    risks: { type: 'string' },
  },
  required: ['principles', 'archivePointsWording', 'conceptMap', 'idMap', 'fileInstructions', 'questionsForKI', 'reportItemsMoot', 'risks'],
}

phase('Draft')
const draft = await agent(`${CTX}\n\nTASK: Draft the KI re-base brief. Read every Region-specific passage in the files listed (use the grep), and the KI-side sources on file. Produce the brief in the schema. Cover every affected ID; group repetitive ones where the handling is identical but list the IDs. Each conceptMap and idMap entry cites the filed source or plan passage it rests on. Keep strings concise.`, { label: 'draft-brief', phase: 'Draft', schema: BRIEF })

phase('Verify')
const verified = await agent(`${CTX}\n\nTASK: You are the VERIFIER of the KI re-base brief below. Try to refute it, opening the sources yourself:\n1. Every legal claim about KI's archive regime is supported by the filed text it cites (arkivlagen, arkivförordningen, RA-FS 1999:1 from the image scan, RA-FS 2009:1, RA-FS 2026:2, Riksarkivet's PM) or is marked as a question for KI. Flag any claim that rests on KI's dokumenthanteringsplan or on memory.\n2. Completeness: re-run the grep and check that every Region-specific passage outside docs/evidence/ is covered by fileInstructions or the idMap. List anything missed.\n3. Nothing decides for KI; roles follow design-basis-method §6; the DPO never confirms.\n4. Guard formats survive (RDR-18 pt 11 row N; version headers and history rows; shared wording; status codes); the new archive-points wording is precise and the test change is stated.\n5. Proportionality: no new KI machinery without a filed source or an existing plan safeguard behind it.\n6. Consistency with the owner directions of 2026-12-11 and with CLAUDE.md.\nReturn the CORRECTED brief in the same schema (complete, not a diff), and in 'risks' append a section "Verifier changes:" listing what you changed and why.\n\nDRAFT BRIEF (JSON):\n${JSON.stringify(draft)}`, { label: 'verify-brief', phase: 'Verify', schema: BRIEF })

return { draft, verified }
