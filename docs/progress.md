# Progress — Afa Dnr 20260248 study system

**Living status doc.** If a session ends, read this file first to resume.

- **Plan:** `implementation-plan.md` v0.15 (draft)
- **Branch for planning work only:** `claude/kind-newton-x64czl`; WP branches start from `main` after WP00-T02b. (Earlier planning history is on the same branch in `mammaspappa/egenvard`.)
- **Scope rule:** commit and push planning documents as they are produced, so that a lost container loses nothing.

## How to resume

1. `git branch --show-current`.
2. Planning: the first Planning-status row that is not ✅ (now P10: before each gate a named human verifies that gate's load-bearing sources in `verification/source-verification-checklist.md` (plan §6; WP19-T01); Claude Code never sets VER).
3. Implementation: take the lowest WP whose dependencies are done (Work packages table) and work its first unchecked task in `implementation-plan.md` §11.
4. Results from background workflows are kept under `evidence/` once they arrive.
5. Forskningshuvudman: KI (owner direction 2026-12-11, below). The KI re-base was applied in e02c3c1 (plan v0.10, RDRs v0.10, matrix v0.11), and its consistency review followed (plan v0.11, RDRs v0.11, matrix v0.12; see the 2026-12-11 note "KI re-base applied (e02c3c1)" below). It needed no OD-0, because it applies a Q-02 answer, not a regulatory reading.
6. Design basis (as of 2026-12-11): the design simplification analysis is finished (P11), and the owner has taken every decision in its corrected report (`evidence/2026-12-10-design-simplification-analysis/report.md` §f): the method is adopted, all 77 cuts are approved and OD-1 to OD-13 are decided. See the owner directions of 2026-12-11 below, decisions 1–14 of the walk-through. Order of work: (a) the KI re-base (done in e02c3c1; consistency review applied); (b) apply the approved cuts, skipping the cuts that rest only on Region archive rules and flagging cuts 1 and 40; (c) draft the report's proposals as `proposed` register entries in the same PRs as their design changes, each then adopted by an "Adopts: DBR-nnn" clause in an owner direction; (d) the baseline change set before G0 (report §j step 3). For the PI meeting, read `frågor-till-PI.md` (same folder) together with the 2026-12-11 note "KI re-base applied (e02c3c1)", which lists the items that are moot or moved. Steps (b) and (c) were done on 2026-12-11 (entry "Design cuts applied" under Issues / decisions): 27 register entries (numbered 001 to 027) are `proposed`, and none is adopted. The owner adopts them with "Adopts: DBR-nnn" clauses. The held cuts wait in `changes/CHG-0001.md` for the answer of KI's arkivansvarig.

## Planning status

| Step | Summary | Status | Commit |
|---|---|---|---|
| P1 | Read-only mapping of egenvard, journalsystem and external regulatory sources (10 agents) | ✅ done — `evidence/2026-12-09-codebase-mapping/` | this commit |
| P2 | Source register, regulatory constraint register, baseline defect register | ✅ done — `traceability-matrix.md` §2, §3, §5 | this commit |
| P3 | Claude Code playbook — generic sections | ✅ draft — `claude-code-playbook.md` §2–§8 | this commit |
| P4 | Design panel: 3 independent proposals × D1–D14, 2 judges | ✅ done — `evidence/2026-12-09-design-panel/` | c1e0c3b |
| P5 | Broad architecture options review: 6 options incl. other languages and stacks, 4 judges, critic (requested by the owner 2026-12-09) | ✅ done — `evidence/2026-12-09-architecture-options/`. All four judges converge on a separate purpose-built study system: a thin server-rendered layer with no Next.js, over PostgreSQL 18 enforcing the invariants. Extending Egenvård in place ranked last or near last by all four. | this commit |
| P6a | Regulatory decision records RDR-01..21 (system-agnostic; from the panel verdicts) | ✅ draft v0.1 — `regulatory-decision-records.md` | this commit |
| P6b | Owner decisions 2026-12-10: separate system, TypeScript/Fastify, new private repo, existing system = journalsystem | ✅ recorded — `adr/2026-12-10-study-system-architecture.md` | 7e84a1c |
| P6c | Plan §7–§11 (architecture, data model, journeys, porting, WP00–WP20) | ✅ draft v0.3 | 190b030, 9fff9e2 |
| P6d | RDRs re-based + RDR-22; matrix re-based (157 REQs, BL → do-not-repeat); playbook v0.2 with per-WP prompts; intended-purpose statement v0.1; repo-seed CLAUDE.md | ✅ drafts | 9bdc826, 13d04f5, this commit |
| P6e | Move the plan to the new private repository | ✅ done 2026-12-10 — owner created `mammaspappa/study-core`; plan set moved to `docs/`, briefing to `CLAUDE.md` | this commit |
| P7 | Adversarial review of the plan (MDR, ethics/GDPR, trial methodology, codebase accuracy, Claude Code executability, completeness) | ✅ done 2026-12-10 — findings in batches 1 (mdr-boundary, codebase-accuracy, law-ethics-gdpr) and 2 (trial-methodology, executability-consistency, security-architecture, completeness) | — |
| P8 | Apply review fixes; final commit | ✅ done 2026-12-10 — batch 1 RDRs in 500a697; remaining fixes in 1b05725 | 1b05725 |
| P9 | Round 3: owner direction on the age range, SFS 2026:1229 primary text, Region Stockholm archive rules, regulatory horizon scan, primary-source fetch notes, G0 consistency | ✅ done 2026-12-10 — guards green | 74f7b69 |
| P10 | Citation check round 4: every SRC-LAW/SRC-GUIDE citation located and quoted against the primary texts (`verification/source-verification-checklist.md`); status code PRIM; confirmed corrections applied to the plan set and the Swedish G0 drafts; texts fetched in this round filed under `evidence/primary-sources/auto-2026-12-10b/`; guards treat PRIM like EXT; SRC-GUIDE-06 (CONSORT-EHEALTH) checked on 2026-12-10 against the owner-supplied article and V1.6.1 checklist and moved from EXT to PRIM | ◐ applied and committed 2026-12-10, guards green; VER by a named human pending (WP19-T01) | this commit |
| P11 | Design simplification analysis (owner request 2026-12-10): run 1, the owner's stricter-reading direction, run 2, and a four-lens review of the final documents; design basis method and register v0.2 | ✅ done 2026-12-11 — `evidence/2026-12-10-design-simplification-analysis/` (README, ARCHIVE.md, review-of-final/); awaiting owner decisions (OD-0 first) | bd6c2e3, 32a475d, d638f33 |
| P12 | Apply the 77 approved cuts (owner direction 2026-12-11, decisions 1–4): spec, edit and review runs; 27 register entries `proposed`; held cuts in `changes/CHG-0001.md` | ✅ done 2026-12-11 — `evidence/2026-12-11-cuts/`; questions for the owner, the IPS issuer, KI and the citation check in the entry "Design cuts applied" | this commit |

## Implementation status

### Work packages

Task checkboxes live in `implementation-plan.md` §11. This table shows which WP is active.

| WP | Branch | PR | Last commit | State | Date |
|---|---|---|---|---|---|
| WP00 | `claude/kind-newton-x64czl` | — | this commit | ◐ T02b, T09, T13 open | 2026-12-11 |
| WP01 | — | — | — | not started | — |
| WP02 | — | — | — | not started | — |
| WP03 | — | — | — | not started | — |
| WP04 | — | — | — | not started | — |
| WP05 | — | — | — | not started | — |
| WP06 | — | — | — | not started | — |
| WP07 | — | — | — | not started | — |
| WP08 | — | — | — | not started | — |
| WP09 | — | — | — | not started | — |
| WP10 | — | — | — | not started | — |
| WP11 | — | — | — | not started | — |
| WP12 | — | — | — | not started | — |
| WP13 | — | — | — | not started | — |
| WP14 | — | — | — | not started | — |
| WP15 | — | — | — | not started | — |
| WP16 | — | — | — | not started | — |
| WP17 | — | — | — | not started | — |
| WP18 | — | — | — | not started | — |
| WP19 | — | — | — | not started | — |
| WP20 | — | — | — | not started | — |

### WP00 — Repository, governance and traceability scaffolding (branch `claude/kind-newton-x64czl`)

| Task | Summary | Status | Commits |
|---|---|---|---|
| T01 | Private repository created by the owner (`mammaspappa/study-core`) | ✅ done 2026-12-10 | — |
| T02 | Plan set moved into `docs/`, root `CLAUDE.md`, pointer left in Egenvård | ✅ done 2026-12-10 | d271306 |
| T02a | Minimal toolchain so the guards run in CI (pnpm 11 workspace, strict `tsconfig`, Vitest `guards` project, CI job, pre-commit typecheck) | ✅ done 2026-12-10 | 4c2ed3b |
| T02b | Merge `claude/kind-newton-x64czl` into `main` by PR before any WP branch is cut | ☐ human | — |
| T03 | `tests/docs/study-traceability.test.ts` — matrix rules 1–5, plan ↔ matrix, ID existence, EXT list | ✅ done | this commit |
| T04 | `tests/docs/regulatory-docs.test.ts` — version header + history row; internal links | ✅ done | this commit |
| T05 | `tests/docs/terminology-lint.test.ts` — terms, claims, diacritics, exemptions | ✅ done (REQ-INT-008 and REQ-MDR-005 derive to in-progress while an RDR, a design-basis entry or rdr-01-status holds them; `pnpm trace:report` lists the holds) | this commit |
| T06 | `tests/study/boundary-invariants.test.ts` — dependency/env deny-lists, import rules, tripwires | ✅ skeleton (grows per WP) | this commit |
| T07 | `tests/docs/freeze-guard.test.ts` + `docs/freeze.json` | ✅ done | this commit |
| T08 | PR template, CHG template, CODEOWNERS (informational) | ✅ done | this commit |
| T09 | Dev environment: `scripts/setup-dev-env.sh`, `scripts/dev-db.sh` (Node 26.15.0, pnpm 11.29.0, PostgreSQL 18.7) | ◐ scripts verified locally; environment setup script not yet saved | this commit |
| T10 | Guard extensions from the 2026-12-10 review (RDR-01 status gate, IPS function rows, shared wording, placeholder marker, trigger-bypass lint and others; see plan WP00-T10) | ✅ done 2026-12-10 | this commit |
| T12 | Derived REQ status (OD-1): `deriveReqStatus`, rule 7(b) G1 check, `checkReqDbrGate` on derived status, `tests/lib/trace-report.ts`; matrix Status cells `—` | ✅ done 2026-12-11, in this change set | this commit |
| T13 | Plan baseline tag `plan-baseline-g0` before G0 (plan §13; design simplification cut 18) | ☐ human | — |

Every guard is proven by a broken fixture that must fail. The whole suite (`pnpm test`) passes locally on Node 26.15.0.

## Verification evidence

Matrix rules 2 and 3 (REQ status is derived, OD-1; owner direction 2026-12-11, decision (d)): a row here counts only if its REQ cell names the REQ, Checked by names the person who checked the evidence (not empty, not a dash, not Claude Code or another placeholder), Date holds a date (YYYY-MM-DD) and Result reads exactly `verified`. A REQ derives to `verified` only with such a row. An `H:` target in the matrix (evidence that is not a file, or a sign-off or approval) counts only through such a row that also names the document reference under Evidence ref.

| REQ | Evidence ref | Checked by | Date | Result |
|---|---|---|---|---|
| — | — | — | — | — |

## Log

- **2026-12-09** — The owner provided the approved Afa application (Dnr 20260248, 12 pp.) and `Studiedesign RCT.pdf`, and asked for an implementation plan for the study system. Regulatory considerations must be overt, documented and traceable; reuse of old code and concepts is allowed; implementation will be done with Claude Code. The mapping found that Egenvård is the intended platform but is not ready for an RCT (40 baseline defects, CI red since 2026-04). The owner asked for the architecture review to be scoped broadly, including other programming languages, and for files to be committed continuously.
- **2026-12-10** — Review batches 1 and 2 applied. The batch 1 RDR fixes (mdr-boundary, codebase-accuracy, law-ethics-gdpr) went in with 500a697. The remaining batch 1 fixes and all of batch 2 (trial-methodology, executability-consistency, security-architecture, completeness) were applied to the plan (v0.4), matrix (v0.3), RDRs (v0.4), intended-purpose statement (v0.2), ADR (v1.1), playbook (v0.3), `CLAUDE.md`, the PR template and this file. P8 stays open until the fixes are committed and the guards are green. Main changes:
  - a two-tier response-independence rule, with the canonical exception list in intended-purpose-statement §2;
  - tripwire T19 and the RDR-01 status file;
  - RDR approval gates status and activation, not code (playbook §2.8);
  - the task list is plan §11; this file has a Work packages table and a Verification evidence table;
  - new WP00 tasks T02a, T02b (human) and T10;
  - randomisation and trial statistician roles split; `qualitative_researcher` role;
  - placeholder and seeds rules; change-control layers; emergency security path.
- **2026-12-10** — Round 3 applied: owner direction (Q-09); SFS 2026:1229 transitional rule; Region Stockholm archive rules (samråd, retention map, formats, registration, utlån, custody; three Swedish drafts in `docs/governance/`); horizon scan (W-01…W-30 watch list); fetch notes; G0 drafts aligned. Plan v0.5, matrix v0.4 (188 REQs), RDRs v0.5, IPS v0.3, playbook v0.4, ADR v1.2.
- **2026-12-10** — Citation check round 4 applied: 37 source rows set to PRIM (primary text on file, every citation located and quoted in `verification/source-verification-checklist.md`; still unverified for every gate), 12 rows stay EXT with the missing item named in the Status cell; the corrections confirmed against the primary texts applied to the matrix v0.5, RDR v0.6, plan v0.6, IPS v0.4, ADR v1.3, playbook v0.5 and the Swedish G0 drafts; `extSources` now returns EXT and PRIM rows, and new guards check the status codes, that VER names a human and a date, and that no gate recorded in `docs/gates.json` relies on an unverified source (REQ-DOC-005). No VER, approval or sign-off field was filled in.
- **2026-12-10** — CONSORT-EHEALTH check (SRC-GUIDE-06): the owner supplied the JMIR 2011 article (PMC print) and the V1.6.1 checklist, filed in `evidence/primary-sources/manual/` (commit bb23376; SHA-256 rechecked). Every SRC-GUIDE-06 citation in the plan set was located in the PDFs and quoted with its PDF page in `verification/source-verification-checklist.md` v0.2, and SRC-GUIDE-06 moved from EXT to PRIM (38 PRIM and 11 EXT rows). PRIM counts as unverified for every gate, exactly like EXT: a named human still has to check the section and sign it off (WP19-T01). The confirmed corrections were applied to the matrix v0.6 (register row, SRC-GUIDE-05 crosswalk, W-24, subitem pinpoints on 12 requirements, new REQ-OPS-014 for a dated incident and outage log kept by the operator outside the system; 189 REQs), the RDRs v0.7 (RDR-09 pt 5 now cites 3b-i; RDR-18 pts 2, 4, 8 and 11), the plan v0.7 (§7.9, WP05, WP16-T02, WP20-T08) and the Swedish drafts samrådsunderlag and informationsredovisning v0.4. No VER, approval or sign-off field was filled in; `docs/gates.json`, `docs/regulatory/rdr-01-status.json` and `docs/evidence/` are unchanged.
- **2026-12-10** — The design basis is now documented, on the owner's direction. The method is in `regulatory/design-basis-method.md` v0.1 and the register in `regulatory/design-basis-register.md` v0.1, which has no entry yet. A guard, REQ-DOC-010 (`tests/docs/design-basis.test.ts`; plan WP00-T11), checks the register. Pointers were added to:
  - the plan v0.8 (§4 pt 8, §13, WP00);
  - the matrix v0.7 (REQ-DOC-010; 190 REQs);
  - the RDRs v0.8 (rule 5);
  - the playbook v0.6 (§2.9, §8);
  - the G0 pack v0.4 (§8);
  - `docs/README.md` (regulatory row);
  - the intended-purpose statement's Binds-to line (plan and matrix versions; no change to its content);
  - `CLAUDE.md`.

  The design simplification analysis (workflow run wf_49e893ec-6e7) was stopped before its completeness check so that the owner's direction of the same day (stricter reading by design) could be applied. A follow-up run applies the direction; every agent result of both runs is kept in `evidence/2026-12-10-design-simplification-analysis/`. No VER, approval or sign-off field was filled in, and `docs/gates.json` and `docs/regulatory/rdr-01-status.json` are unchanged.

- **2026-12-10** — The design basis method, register and guard were reviewed adversarially through three lenses (inquiry readiness; legal accuracy and roles; guard strength and consistency), each with a refuting verifier (workflow run wf_6cbe854f-091). The verifiers upheld all 48 findings: 37 in full and 11 in part. Fixes, keeping the version numbers with review history rows:
  - **Who decides.** The developer proposes and the owner adopts for the build only. The controller confirms by framework role (never the DPO), with a production gate that mirrors the RDR rule. Q rows and JF legal opinions stay with the forskningshuvudman.
  - **Change control.** Tripwires, change classes and the archive check apply under every step.
  - **Worked example corrected.** It now covers T13, the archive check, the minimisation conflict and the point of no return.
  - **Delivery.** The register goes to the controller as PDF/A at each gate and into the archive package (RDR-18 pt 8). Revisit triggers are checked at each gate (WP19-T17; playbook §6).
  - **Guard rewritten.** The guard now ties adoption to a dated owner direction naming the entry, and confirmation to controller-side roles. It requires "yes" to all five criteria and a cost within 3 PD, and requires evidence that exists, is dated, is quoted and names its checker. It also checks back-citations from REQ rows and RDRs, the lifecycle and cycles, and REQ rows that must wait for confirmation.
  - **Records.** The owner's practice-and-budget direction is recorded verbatim below (Issues / decisions), and the Swedish summary is now faithful to the English.

  Parts of three proposed fixes were rejected: an IPS history row for a Binds-to change (not the practice here), a sub-question regex (it would have broken valid JF-02 (i) citations), and a "within scope: yes/no" field (that is the PI's assessment, not the drafter's). See the decision entry "Owner decision needed (design basis)".
- **2026-12-10** — Fix verification of the design basis method (workflow run wf_23078995-a92). A closure check found the 48 review findings 18 closed and 30 partly closed. A fresh adversarial pass found 22 more (3 high, 12 medium, 7 low). All of them were applied in method and register v0.2, with new version numbers so that a confirmed register version names one text:
  - **Who confirms.** Roles by framework, with Q rows answered per the G0 pack §7, secrecy by the authorised representative, MDR by the issuer with the PI, and a lenient practice always including the authorised representative. The roles are anchored in roles memo §3.3 pt 12 (P-42) and the G0 pack (GB-41, criterion 18).
  - **Lifecycle.** A confirmed entry is superseded only once its replacement is confirmed. Adoption and withdrawal use "Adopts:" and "Withdraws:" clauses, and only after the method itself is adopted. No merge into main happens before adoption.
  - **Gates and delivery.** Points of no return are confirmed in time (G5 criterion). The register has a delivery table filled from the registrator's receipt, and the owner's directions are delivered with it. A JF sub-question closed by a confirmed entry leaves the G0 legal-opinion order (plan §6 G0, G0 criteria 3 and 16, JF §5). REQ-GOV-011 holds DBR-shaped functions behind flags, and REQ-DOC-005 adds the DBR checks to gate snapshots.
  - **Content.** Step 1 needs an approved RDR or a VER row. Step 4 is weighed against the cost of asking. Practice needs a filed level 1–3 source rated strong or moderate. §5 reserves the controller's own decisions. The worked example now cites GDPR Art. 5(1)(e), 17(3)(b) and (d), and 89(1), each added to the verification checklist. The owner's possible sub-processor role under Q-23 is stated.
  - **Guard.** It was extended to cover per-role confirmation, clause-based adoption, the cost format and threshold, the evidence hash and dates, change control, revisit triggers, Q-row back-citation, gap-free numbering, the delivery table and version order. It has 24 tests in this file.
  - **Version bumps.** The plan is now v0.9, the RDRs v0.9, the matrix v0.8, the playbook v0.7, the G0 pack v0.5, the roles memo v0.5, the JF list v0.4 and the checklist v0.3. The PR and CHG templates carry DBR lines.
- **2026-12-11** — The design simplification analysis is complete and archived. Every agent result is in `evidence/2026-12-10-design-simplification-analysis/`. Nothing in the plan set has been changed by it.
  - **Run 2 (`wf_f7f5616d-2bf`).** Run 2 applied the owner's direction "stricter reading by design". For each field, a stricter-reading pass ran, followed by a verifier. A synthesis, a completeness critic and a gap fill then produced the final report, the Swedish question sheet for the PI and the README. These are filed with the field tables in `fields-strict/` (commit bd6c2e3).
  - **Method update.** The method was written during run 2 and applied from its verifiers onward. `ARCHIVE.md` records how.
  - **Review of the final documents (`wf_00d43287-c50`).** The final documents were then reviewed against method v0.2 through four lenses: conformance, counts, source accuracy, and non-negotiables with the question sheet. Each lens had a refuting verifier. Of 96 findings, 93 were upheld in full or in part. All were applied: 216 text replacements to the report, sheet and README, plus nine corrections to the field tables.
  - **Main corrections:**
    - G4, A9 and A2 are withdrawn as stricter readings.
    - JF-17 a–c (utlån) go to a legal opinion.
    - Ordering only the JF-01 core (H27) needs a recorded amendment of G0 criteria 3 and 16.
    - Reminder option B would reverse RDR-09 and needs a revised RDR and a new IPS row.
    - Cutting the token-open audit row is T12, and is now owner decision OD-13.
    - Every proposed entry is now batched before its point of no return.
  - **Result:**
    - 119 proposed entries: 56 stricter readings, 53 robust designs and 10 practice.
    - Of 153 JF sub-questions, 69 are proposed closed by an entry and 13 close at step 1. 71 stay open: 7 legal opinion, 43 decisions, 12 facts and 9 conditional.
    - 36 huvudman decisions and 12 owner decisions.
    - Estimated saving against the plan: about 215–355 PD.
  - **Not yet adopted.** No proposal is adopted. The register stays empty until the owner adopts the method and then individual entries. No VER, approval or sign-off field was filled in, and `docs/gates.json` and `docs/regulatory/rdr-01-status.json` are unchanged.

- **2026-12-11** — A short summary of the study system for nontechnical researchers was written: `system-description/summary-for-researchers.md`, also kept as a shared doc. It describes the product only and makes no therapeutic claim. Against the plan and the intended-purpose statement, it was checked for accuracy, plain language and claims, and the corrections were applied. It states the age range as 16–25, which rests on the PI confirming 16–17-year-olds at G0 (Q-09).

## Issues / decisions

- 2026-12-12 — **Owner direction: Afa's terms and development funding.** The owner's words: "Record both, and also remove anything dealing with funding development of the system." When asked how far, the owner added: "My point is that the cost of development should never hinder the development of the system. The funding is not a concern of this project." Scope chosen: "Development only", so operating costs stay.
  - **Afa's terms.** The filed documents show the following:
    - The Afa agreement (SRC-APP-28) binds Region Stockholm, as medelsförvaltare, to Afa's general terms and says nothing about a system.
    - The terms (SRC-APP-29) require the projektresultat to be published openly (§14) and need Afa's exemption to protect it (§15). They do not mention software.
    - The application bases the intervention on "en redan existerande infrastruktur" (p. 8).

    The plan now reads Afa's openness and IP terms as binding the project's results (the intervention and method material, publications and the other projektresultat), not the study system's code. The licence question (Q-21) is about Klara Psykiatri's right to maintain the system after the project and KI's access to the source. Whether Afa reads its terms the same way is for the PI, through the departures-table row "Post-project scope narrowed to code" (Q-25). Changed: plan Q-21, RDR-22 pt 5, G0 pack ÄG-01 and §7 Q-21, and JF-13 e.
  - **Development funding.** No plan text deals with funding the system's development any more. The changes:
    - Q-22, ÄG-02, GB-16, P-12 and the roles memo §6.1 keep the owner's capacity (a schedule question) but drop "who funds it".
    - The departures row becomes "Unbudgeted operating IT costs": hosting, the external pen test and the monthly security re-tests.
    - Plan §5 says "Operating IT costs".
    - Letter E.3 and the K-20 descriptor drop "utveckling".

    Operating costs (pen test, security re-tests, hosting, Klara as operator, PDF/A tooling and web capture) stay with their defaults. No new text about development funding was added.
  - **Versions.**
    - Plan 0.15, RDRs 0.15, G0 pack 0.11, roles memo 0.10, JF list 0.9 and letters 0.7.
    - Method 0.8 and register 0.7 change their Binds-to only, so the owner's adoption of the method at v0.4 still covers its wording.
  - **Checks.** Guards: 135 tests, typecheck clean. No field filled in; `docs/gates.json`, `rdr-01-status.json`, CLAUDE.md and the IPS unchanged. Run records: `evidence/2026-12-12-afa-terms-and-development-funding/`.
  - **Left as they are.**
    - The checklist row "M SRC-GUIDE-31; P Q-21" ends "the licence is checked against the grant terms, Q-21"; it goes to the citation check.
    - The method quotes the owner's direction of 2026-12-10 ("a small project with a limited budget"). That concerns the cost of regulatory debate, not development funding, and the method's wording is adopted.

- 2026-12-12 — **Owner direction: decisions (i) and (j).** The owner's words: "I and j as recommend". Applied as the recommended defaults of the two questions in the entry of 2026-12-11 below:
  - **(i) Keys for `studyctl seed`.** In dev, CI and staging only, `studyctl seed` receives the dev, CI or staging keys of each service whose domain functions it calls in-process with an injected Clock. It never receives a production key, and the production `studyctl` secret set holds no seed key, proven by the compose/env test of REQ-SEC-007. The exception is written below the plan §7.2 key-custody table and in the `studyctl` row, REQ-SEC-007 and RDR-21 pt 7. WP02-T10 has the key-custody ADR record it, and WP05-T14 carries the test.
  - **(j) M1 schedule.** WP08-T01 to T06 (prospect, call record, consent link, consent page, age at consent, eligibility) and WP09-T01 (plan activation) are M1 slices dated 2027-03-24, so the short real-time staging run across 2027-03-28 has seeded participants with active plans. They are named in the §11 M1-slices paragraph, the task headings and the WP08 row of the §11 table. The G0 pack and the ADR state no slice dates and are unchanged.
  - **Versions.**
    - Plan 0.14, matrix 0.15 (Requirement cell only) and RDRs 0.14.
    - Method 0.7 and register 0.6 change their Binds-to only, so the owner's adoption of the method at v0.4 still covers its wording.
    - G0 pack 0.10 updates its §1 list and PU-13, and README status cells are updated.
  - **Checks.** Guards: 135 tests, typecheck clean. The IPS, CLAUDE.md, `docs/gates.json` and `rdr-01-status.json` are unchanged, and no field was filled in. Run records: `evidence/2026-12-12-owner-decisions-i-j/`.
  - **Left as they are.**
    - The checklist §3 header still says "Status (matrix v0.14)": matrix v0.15 changes no source status.
    - WP04-T01's heading has no M1-slice tag, although the M1-slices paragraph lists it; this was already so before.
    - Three per-key statements (token-derivation key "worker only"; roles memo F1a and its diagram on the 46elks keys) describe production flows and stay true.

- 2026-12-11 — **Owner direction: decisions (a)–(h), the journal conduit and the PDL wording.**
  - **Decisions (a)–(h).** The owner chose one option for each of the eight questions in the entry "Design cuts applied" (below), in a decision dialog:

    | | Question | Chosen option |
    |---|---|---|
    | (a) | M1 and the DST leg | "Split: CI + staging" |
    | (b) | `studyctl seed` | "Refuse in prod + injected clock" |
    | (c) | Where the RCT study page lives | "Always build the recruitment host" |
    | (d) | Evidence convention under derived status | "Tighten all four" |
    | (e) | CLAUDE.md Conventions line | "Yes, change it" |
    | (f) | Playbook format pointer | "Boundary audit report only" |
    | (g) | Claims check at G3 and G4 | "Add to G3 and G4" |
    | (h) | Crisis-block version | "Record both" |

    Applied in this change set (plan 0.13, matrix 0.14, RDRs 0.13, playbook 0.11, ADR 1.7, G0 pack 0.9, roles memo 0.9, JF list 0.8, MDR template 0.6, system description 0.7, checklist 0.9, summary 0.3; method 0.6 and register 0.5 change Binds-to only, so the owner's adoption of the method at v0.4 still covers its wording):
    - (a) M1 is green when the CI simulation in the release's built image (REQ-SCH-015) and the staging run are both green. The CI simulation covers the 28 DST sends and the soak's compressed 28 days. The staging run is the rest of the golden path in real time on backdated seeds, plus a short real-time run across the 2027-03-28 switch.
    - (b) `studyctl seed` runs only where both the environment configuration and a database marker say dev, CI or staging, and it backdates by an injected clock (new task WP05-T14; REQ-GOV-008; playbook seeds rule).
    - (c) The recruitment host is built for the RCT at G4 in any case, with a static study-information page and its own accessibility statement; the form follows only with paid ads (Q-16; DBR-027). The pilot keeps KI's own page by default.
    - (d) The guard, matrix §1 and every affected Verification cell are updated. Evidence targets are repository-root paths, and recurring records name folders instead of wildcards. Human-checked evidence (`H:`) and sign-offs count only through a dated Verification-evidence row, and an existing draft never counts. A row counts only if its Result cell reads exactly `verified` and the Checked-by cell names a person.
    - (e) CLAUDE.md line 52 is changed as worded in the question; nothing else in CLAUDE.md changed.
    - (f) The boundary audit's findings go in their own dated file in the layout of journalsystem `docs/regulatory-review-2026-08-06.md`, and the one-page gate snapshot links to it (playbook §6, where the bullet actually is).
    - (g) The 7-point claims check (RDR-01 item 4; DBR-025) is in the G3 row, if Q-18 registers the pilot, and in the G4 row.
    - (h) The crisis block is its own versioned content item. Each activation is an append-only row, and every `sched.token_open` row stores the version rendered (REQ-INT-012; RDR-18 pt 11 row 3, so no new information type).
  - **Journal conduit.** The owner asked whether a conduit between the study system and the clinicians' journal system would spare clinicians from switching between two systems. Answer: keep the study system journal-free, and if JF-01 finds journal duty, plan either a link with no data transfer (journaling rare) or a one-way copy triggered by one deliberate click of the named clinician (routine feedback is care). Never a two-way sync. The owner's words: "yes, draft those three additions" and "good, apply them with a–h and commit". Added: JF-01 i) and its "Varför" bullet, a paragraph in RDR-11 "Revisit when", plan §15 Q-08 (question and default) and G0 pack FH-05 and §7 Q-08. Nothing is decided or built. A built conduit needs an IPS §3 row and the T19 steps, a roles-memo data flow and a DPIA line, and the copy also needs the legal basis JF-01 i asks for. If it is ever chosen, REQ-STU-004 ("no … integration APIs") and the roles memo §8.3 bullet "Ingen journalmodul och ingen journalintegration" change with it.
  - **PDL wording check.** The owner's words: "You wrote above that under PDL 'a journal belongs to a care provider' can you double check" and "fix the wording in the plan texts too". The check (two independent checkers and a refuting verifier, against the PDL, HSL, OSL and prop. 2007/08:126 texts on file) found the following. The duty to keep a journal rests on the treating professional (PDL 3 kap. 3, 4 and 10 §§). The vårdgivare is controller and carries the organisational duties (2 kap. 6 §; HSLF-FS 2016:40). Each journalhandling stays tied to the vårdgivare in whose activity the care is given (prop. s. 78, 106). A state authority such as KI is a vårdgivare for care it is responsible for (1 kap. 3 §; prop. s. 50, 224). "KI is not a care provider" therefore holds only while nothing KI is responsible for in the study is care (JF-01). Retention is at least ten years after the last entry (3 kap. 17 §). Fixed: RDR-11, RDR-10 pt 5, RDR-05 pt 8, plan §3, §4 pt 4 and Q-08, JF-01 f, g, sources and §7, JF-03, JF-05, JF-23 f, roles memo §8.2, §8.3, F8 and §13, G0 pack FH-05 and §7 Q-08, system description §5, summary v0.3, matrix SRC-LAW-07 and SRC-LAW-21 (statuses unchanged), and checklist rows quoting the provisions. The IPS wording is listed under the pending IPS items below. In the same conversation the owner discussed building a journal into the study system and making the study system a module of journalsystem run by Klara. No decision was taken; the advice given was to keep separate systems, with Klara as operator of both if it runs the journal, connected by single sign-on and the conduit.
  - **New questions for the owner.** Both were decided on 2026-12-12 as recommended; see the owner direction "decisions (i) and (j)" above. The questions are kept as asked:
    - **(i) Keys for `studyctl seed`.** It calls the production functions with the dev, CI or staging keys of the service that owns each function, while REQ-SEC-007 and the key-custody table give `studyctl` only its own column. Default: a written dev/CI/staging exception in the key-custody table; production keys never.
    - **(j) M1 schedule.** The short staging run across 2027-03-28 needs seeded participants with active plans before that date, so the consent, eligibility, enrolment and activation functions of the WP08 and WP09 pilot parts must be on staging by about 2027-03-27. The §11 table dates the WP08 pilot part 2027-03-31. Default: date those functions as an M1 slice on 2027-03-24.
  - **Notes left (low).**
    - The database environment marker of WP05-T14 is configuration, not a study record, so it is outside the archive rule.
    - Some targets stay coarse under (d):
      - REQ-RND-005 completes on the OQ record without an `H:` sign-off;
      - REQ-OPS-008 and REQ-OPS-014 name the whole `docs/runbooks/` folder;
      - the root-path allowlist leaves out `.githooks/` and root files such as `package.json`, and fails closed.
    - Wording that still predates (c):
      - the Q-15 question text asks only about the participant pages and the staff web;
      - REQ-OPS-013, WP20-T06, RDR-02 Context and ADR line 87 say "interest page";
      - no text says when the RCT page is published relative to its first own review;
      - the pilot fallback page has no statement of its own.
    - The JF-03 sources line still labels OSL 12 kap. 2 § as unverified hearsay, although OSL is on file.
  - **Run records.** `evidence/2026-12-11-owner-decisions-a-h/` holds the (a)–(h) run, the conduit and PDL wording run and the PDL claim check, with every agent result. Guards: 135 tests, typecheck clean. `docs/gates.json`, `rdr-01-status.json` and the IPS are unchanged. No field was filled in.

- 2026-12-11 — **Design cuts applied.** The 77 cuts the owner approved (decisions 1–4, "Approve all 77") are applied to the plan set as follows. Run records: `evidence/2026-12-11-cuts/` (README).
  - **Dispositions.**
    - Applied: 54 cuts.
    - Applied in part: 9 cuts (4, 8, 17, 26, 38, 43, 46, 69, 71).
    - Held for the archive check: cuts 7, 22, 42, 48, 57, 60, 64 and 72, plus the held parts of 8, 43 and 69.
    - Flagged, not applied: cuts 1 and 40.
    - Moot under KI: cuts 34, 44 and 45.
    - Not made: cut 61 (OD-13).

    A held cut changes nothing yet. The plan keeps its requirement, with a note where the requirement is stated, and `changes/CHG-0001.md` lists each held cut with its archive subject and the places that change once KI's arkivansvarig has answered. Its answer columns, Ändringsansökan, Approved by and Release are blank.
  - **Register.** There are 27 entries, numbered 001 to 027, all `proposed` and none adopted; each is cited back by its REQ, RDR, Q and JF rows. The drafts C2 (cut 7) and A19 (cut 60) belong to held cuts. They are kept in `evidence/2026-12-11-cuts/held-entry-drafts.md` and are filed when their CHG-0001 rows are applied.
  - **Versions.**
    - Bumped once each, each with one history row: plan 0.12, matrix 0.13, RDRs 0.12, playbook 0.10, checklist 0.8, ADR 1.6, G0 pack 0.8, roles memo 0.8, JF list 0.7, KI question list 0.3, letters 0.6, MDR template 0.5, system description 0.6, summary 0.2 and register 0.4.
    - Binds-to only: IPS 0.7 and method 0.5. The method's wording is unchanged, so the owner's adoption of v0.4 covers it.
    - Under cut 49, in-document versions of the working documents end at the G0 baseline tag (WP00-T13, human).
  - **Guards and status.** Cut 12's code is in this change set (WP00-T12): REQ status is derived (`pnpm trace:report`), and the matrix Status cells read `—`. `pnpm test` passes 130 tests (ten shared-wording cases deleted by cut 49), and the typecheck is clean. `docs/gates.json`, `rdr-01-status.json` and `CLAUDE.md` are unchanged, and no field was filled in.
  - **L-14.** The texts that said KI's page "Servrar och lagring" is not on file are corrected (matrix SRC-GUIDE-28, checklist, roles memo §5.1 and §13, G0 pack PU-02, §1 and §9). Q-04 stays open.
  - **Questions for the owner.** The owner decided all eight on 2026-12-11; see the owner direction "decisions (a)–(h)" above. The questions are kept as asked:
    - **(a) M1 and the DST leg.** Cut 33 removes the fake clock from every image, but M1 (2027-03-31), the ADR kill criterion and ÄG-06 still require 28 sends across a DST date on staging, which real time cannot do by 2027-03-31. Default: the clock-dependent legs (the 28 sends across a DST date and the compressed soak) run in the CI simulation in the tag's built image (REQ-SCH-015); staging runs the rest of the golden path in real time on backdated seeds.
    - **(b) `studyctl seed`.** It now backdates staging data and ships in the production image, but no text refuses it in production as HEAD did for the fake clock. Default: the command refuses to run when the environment is prod, with a test, and the seeds use the production functions with explicit timestamps, not a clock offset.
    - **(c) Where the RCT study page lives.** If Q-16 decides on no paid ads, the recruitment host is not built (cut 37), but cut 35 puts the RCT's static study page "on a neutral host" (RDR-12 pt 1, roles memo F0, RDR-21 pt 6, plan §7.6). Default: KI's own research-recruitment page, as for the pilot, with the text in the RCT application. The alternative is to build the recruitment host anyway (about 1–2 PD).
    - **(d) Evidence convention under derived status.** `I:`/`D:` targets written relative to `docs/` or as globs never count as evidence, and an existing draft counts for a sign-off requirement (for example REQ-GOV-012). Separately, rule 3 counts any evidence line that contains "verified" (for example "not verified") and does not check the "Checked by" cell. Default: write repository-root paths without globs, accept a sign-off only through a Verification evidence row, and require the Result cell to read exactly "verified".
    - **(e) CLAUDE.md Conventions line** (optional, named in cut 12's human actions). Reword it to "… updates progress.md, and the traceability matrix when a REQ's text, source or test path changes (REQ status is derived, OD-1)".
    - **(f) Playbook §6 boundary audit.** Keep "Use the format of journalsystem docs/regulatory-review-2026-08-06.md" for the audit report only, or drop it.
    - **(g) G3 and G4 gate rows.** Should they list the 7-point claims check that RDR-01 item 4 and DBR-025 set at G3 (if Q-18 registers the pilot) and at G4? Default: yes.
    - **(h) Crisis-block activation record.** Cut 25 derives the crisis-block version a page showed from its activation history, but the data model has no such record. Default: a crisis-block item kind with its own approval and one activation row per version, decided in WP04 as a Kritisk change.
  - **Pending IPS wording, for the issuer with the PI at v1.0 before G2 (T19).** None of these was edited here.
    - Cut 13: "randomisation statistician" becomes "list generator" (§1 item 4 and the "By whom?" row; optionally the name of F-22).
    - Cut 54: §2, §3a and F-10 say a human sees "every incoming item" in the queue; checklist entries are now read in the composer (RDR-10 pt 1, DBR-026).
    - Cut 55: §3 must cover the earlier-feedback list before it is built.
    - Cut 38: F-16 after the PI's H6 decision.
    - Cut 35 and decision (c): F-14 (the RCT interest page) becomes the static study-information page on the recruitment host, with an optional interest form.
    - Decision (h): F-28 lists what each page open stores; it now also stores the crisis-block version rendered.
    - RDR-11 and the PDL wording check: §2 (line 42, "documented in a care provider's own journal") and the F-row MDCG walk ("belong in the care provider's own journal") become "documented by the clinician in the journal of the vårdgivare in whose activity the care is given".
    - Cut 22: F-24, once its CHG-0001 row is answered.
    - Cut 29 (optional): F-08 ("feedback SOP").
  - **For KI.**
    - H12: where a note of a safety call is kept (the journal of the vårdgivare in whose activity the care is given, or a brief note in KI's safety file outside the system), with the archive check by KI's arkivansvarig, before G3. No document asks it yet.
    - Whether the no-medical-claims clause goes into the operator agreement (RDR-01 item 4, DBR-025, MDR template §6.2). No decision list asks KI yet; the natural place is the operator-agreement step at G3.
    - Whether CHG-0001, which goes with the KI question list, is also needed in Swedish (for the PI).
  - **For the open citation check** (follow-up below):
    - SRC-LAW-13. Cut 5 closes W-13 as read, but six places and the two checklist rows still say MCFFS 2026:8, 2026:11 and 2026:12 are not read or not on file (JF-09 d and its source lines, G0 pack §9, roles memo §13, matrix SRC-LAW-13, checklist §3).
    - The source cells that say a source "stays EXT" because W-02, W-11 or W-21 has no primary text.
    - The SRC-GUIDE-15 Status cell.
  - **Left as they are (low).**
    - Five entries write evidence paths as `../evidence/…` (the guard accepts both forms).
    - JF-14 e and G0 pack FH-14 do not point to DBR-010 and DBR-020.
    - JF-02 g's default does not name H4's recommended form (a section of KI's DPIA).
    - Draft A19 lists SRC-LAW-05 as EXT, but the matrix has it as PRIM; correct it when A19 is filed.
    - Settled by decision (c): plan §7.6 now states the CSP for every host built, the recruitment host included.
    - The shared-doc copy of `system-description/summary-for-researchers.md` still says "an independent statistician"; the repo file now says "an independent person, the list generator" (cut 13). Update the shared doc the same way. Summary v0.3 also says that the clinician documents care in the journal of the vårdgivare in whose activity the care is given (PDL wording check); the shared doc needs that sentence too.

- 2026-12-11 — **KI page "Servrar och lagring" filed (L-14).** On the owner's request, the page and its English version are in `evidence/primary-sources/auto-2026-12-11/ki-research-data/` (`sv-servrar-och-lagring.html`, `en-servers-and-storage.html`; both updated 2026-12-08), with quotes in `manifest.json`. It is ITA's service catalogue (PaaS virtual server, SciShare, GPU server, colocation, central storage, S3, single-site S3, MFT), not a list of systems approved for research data. Facts that bear on the KI-hosting alternative (Q-04): a PaaS server is backed up by daily snapshots kept 30 days; ITA does not run applications, the orderer does; administration only from the KI network or VPN, and external parties need a support consultant account; colocation does not cover storage of research data (villkor 3.6); S3 has versioning and mirroring between two data halls, and the page mentions no object lock. The plan text that still says the page is not on file (SRC-GUIDE-28, checklist, roles memo §5.1, G0 PU-02) is corrected in the next change set, together with the cuts, so that each document gets one version bump.

- 2026-12-11 — **Owner direction (method v0.3 and v0.4).** The owner's words: "Add adopts to progress.md". Adopts: design-basis-method §2, §4, §6 and §7 (v0.4). This adopts the wording changes of v0.3 (KI re-base) and v0.4 (its review); the rules adopted at v0.2 are unchanged, including the threshold of about 3 person-days and negligible recurring effort. Entries are still adopted for development and CI only, and KI's controller-side roles confirm them before production. No register entry is adopted by this clause.

- 2026-12-11 — **KI re-base applied (e02c3c1), and its consistency review.** Commit e02c3c1 re-based the plan set on KI as forskningshuvudman (plan v0.10, RDRs v0.10, matrix v0.11). A consistency review followed the same day (plan v0.11, RDRs v0.11, matrix v0.12, checklist v0.7, G0 pack v0.7, roles memo v0.7, JF list v0.6, KI question list v0.2, letters v0.5, system description v0.5, playbook v0.9, IPS v0.6, ADR v1.5, method v0.4, register v0.3). Among its changes: Afa's signed agreement and general terms are registered as SRC-APP-28 and SRC-APP-29 and Klara's statement (SRC-APP-27) is INT, so "grant terms UNVERIFIED" is gone; the 46elks role follows RDR-21 pt 2 everywhere; the SPS cover and the recommended samlingsförsäkring are stated (Q-19); the KI question list has KA-01…KA-14 and its own answer register. No approval, VER, ethics, registry or signature field was touched.
  - **Run records.** The brief, rewrite and review runs (wf_24778fc6-a24, wf_af964d25-c5d, wf_f752174b-cea) are in `evidence/2026-12-11-ki-rebase/`, every agent result included. The review upheld 57 findings in full or in part (10 high, 28 medium, 19 low); all 341 edits were applied as returned, and the guards pass (133 tests, typecheck). Left for a human or a later fetch: KI's page "Servrar och lagring" is not filed (L-14; the text says so and asks KI under Q-04). The source-document README now cites the Afa agreement and terms as SRC-APP-28 and SRC-APP-29 (I-01).
  - **Method version.** `regulatory/design-basis-method.md` v0.3 (re-base) and v0.4 (review) change wording only, per its history; the owner adopted the rules at v0.2 (decisions 1–4). The owner adopted v0.4 the same day (owner direction "method v0.3 and v0.4", above).
  - **What the re-base makes moot or moves** (for this note only; the design report and `frågor-till-PI.md` in `evidence/2026-12-10-design-simplification-analysis/` stay unedited; KI's dokumenthanteringsplan v1.11 is on file, so items that waited for KI's plan are checked against it only by KI confirming the mapping):
    - Owner decisions: OD-2 and OD-3 are dropped, so D11 and D12 are moot and letter F is not sent; OD-9 is the operative archive check (D13; arkivförordningen 6 §; KI's arkivansvarig).
    - Report §(a) pt 9 and §(g): "Region huvudman: samråd and tillstyrkan first" is moot; item 1 "Default huvudman" (§i) is settled by the owner direction pending KI's confirmation.
    - Report §(b): JF-17 a–c are no longer a legal opinion and are covered by JF-02 (iv), d and e are moot, f and g go to C13; JF-20 d, e and JF-19 e become KI arkivansvarig questions (KA-07, KA-13, KA-12), and JF-20 d meets DHP 4.4 Kodnyckel; JF-22 b is a fact (arkivlagen 12 §); JF-07 d's Region format limb is moot.
    - Report §(e1): H1 becomes a KI-only confirmation plus the intyg question; H18 loses the ARK 112 rule 6 limb; H34 stays a KI decision before the first prospect; H5 and letter A follow the 46elks finding of 2026-12-11 (RDR-21 pt 2).
    - Report §(e2): facts 26, 27, 28 and 33 are moot; 29–32 become KI arkivansvarig questions, with DHP 2.6 Systemdokumentation as the proposal for row 28; fact 12 drops ARK 2026/92 §6.3–6.4.
    - Report §(e3): the JF-17 a–c legal opinion is moot.
    - Report §(f) cuts: 34, 44 and 45 are moot; cut 1 loses its JF-17 part and stays flagged for KI's acceptance of the G0 criteria 3/16 amendment; cuts 8 and 46 rest on the strict format defaults pending KI; cut 43 is applied with DHP rows, J and L staying KI decisions; cut 71 (letter C) is moot by default.
    - Report §(l): D4, D6, D7, D11 and D12 are moot and D14 loses its RSK-24 basis; D3, D5, D8, D9 and D10 are re-sourced to RA-FS 2009:1 and DHP rows; C10 and C12 run after a KI decision; C13 rests on RA-FS 2009:1 1 kap. 9–10 §§; C14 on the KI statistician and OSL 8 kap. 2 §; C15 on KI's decommissioning route; C16 and C19 on KI; D1 and D2 become KI decisions; E1 drops the RS §2.6 text.
    - Report §(j) and §(k): step 0 is moot; steps 3, 6 and 8 become the KI question list, KI decisions and KI's avveckling route; row 45 is cut and row 49 is replaced by D13.
  - **The PI question sheet (`frågor-till-PI.md`) under KI.** Item 2 is for KI only; item 10's "Regionarkivet genom samråd" clause is moot; item 35 loses the "regel 6 i samrådet" limb; items 45–47 are moot; item 48 → KA-04 and KA-14; item 49 → KA-03; item 50 → KA-02 (a KI decision, no tillstyrkan); item 51 → KA-01; item 52 → KA-07, KA-08, KA-09, KA-10 and KA-12; lines 109–143 read tillstyrkan and samråd as KI decisions. The PI also gets two KI items: KI's form "Bevarande eller gallring av forskningsdata" at project end and the registeranmälan.

- 2026-12-11 — **Owner direction (archive rule in CLAUDE.md).** The owner chose "Replace it as proposed" in the decision dialog. The first sentence of the "Archive rules" non-negotiable in CLAUDE.md, which applied only to a Region Stockholm forskningshuvudman, now reads: "With Karolinska Institutet as forskningshuvudman (owner direction 2026-12-11), no study record is gallrad without a recorded KI decision (arkivförordningen 14 §; RA-FS 1999:1; KI's dokumenthanteringsplan, SRC-LAW-29), and any change to storage, records routines, retention, archive format, the huvudman or the operating arrangement is not applied before its CHG records the archive check answered by KI's arkivansvarig (plan §13; OD-9)." The format sentences are unchanged.

- 2026-12-11 — **SMS provider comparison (owner: "maybe we need to move to another sms provider").** The result is in `evidence/2026-12-11-sms-provider-comparison/` (run wf_835dad01-794). Recommendation: don't switch now. Stay with 46elks on one deciding condition: before the study number is ordered at G0, 46elks gives a signable contract meeting GDPR Art. 28(3) for a dedicated study account. A split role is acceptable: operator-controller for LEK traffic data, processor for history, stored inbound bodies, callback data, hot logs and backups. Its llms.txt says a signed DPA is available on request.
  - **Why not switch now.** On the plan's hard technical requirements, 46elks is the only candidate whose documentation shows every primitive the design relies on, including a per-message no-log option (dontlog), which no alternative was found to offer. A switch would not change the traffic data that participants' own operators keep under LEK. The cost difference is about 1 kSEK over the project.
  - **If the condition fails.** If 46elks refuses or does not answer by G0, switch before the WP03 spike (2027-02-19), at about 1–3 days of document work and no code (no SMS code exists yet). Fallback order:
    1. KI's existing SMS Teknik "SMS Connect" arrangement (KI customer number 8337, offered by KI for study participants), only if KI and SMS Teknik confirm a PUB-avtal, API use from the processor's server, a dedicated number with replies routed to a URL, EU-only processing (snippets mention UK sub-processors), and the API equivalents. Its 2024 data exposure (snippets) goes into the NIS2 supply-chain assessment.
    2. A processor-DPA provider with EU-only hosting (GatewayAPI EU setup, iP.1, LEKAB or CM.com), all unverified on the hard requirements.
  - **Excluded on the evidence seen:** Sinch (independent controller for SMS; AWS and Google in its chain), LINK Mobility (AWS and Microsoft), Telia (controller stance; AWS), Bird (US), Infobip (UK entity), Tele2 (wholesale only).
  - **Possible override.** If KI must sign the SMS contract itself, KI's rule that its own agreements come first may point to SMS Teknik. Klara contracting 46elks as its sub-processor, with KI's prior authorisation, avoids that, but only KI can say whether that is acceptable.
  - **Next steps (human).** First check whether the 2026-03-09 request to 46elks (K-04, K-05) was ever sent. Then send the questions in the README to 46elks and KI procurement in the week of 2026-12-14, and rewrite letter A as a direct DPA request.
  - **Cheap hedges either way:** a portable number confirmed in writing at G0; provider-neutral wording of REQ-SCH-013/016 and RDR-03 pt 5; dedupe key UNIQUE (provider, provider_message_id); no live second provider.
  - **Sources.** The KI SMS Connect documents, KI's procurement pages (including the research-exception instruction) and PTS's list of notified operators are filed in `evidence/primary-sources/auto-2026-12-11/sms-procurement/`.

- 2026-12-11 — **Afa agreement, Afa's general terms and Klara's statement filed.** The owner supplied them; they are in `evidence/source-documents/` with SHA-256:
  - the signed "Avtal om beviljad forskningsfinansiering från Afa Försäkring", Dnr 20260248 (Afa and Region Stockholm as medelsförvaltare, Centrum för psykiatriforskning; signed by DocuSign 2026-12-09/10);
  - Afa's "Generella villkor för beviljade anslag till FoU-projekt", valid from 2025-12-10, which is bilaga 1 to the agreement;
  - Klara psykiatri AB's "Intyg om samarbete" (2026-05-18). This is SRC-APP-27, now on file.

  DocuSign's certificate of completion was received but not filed (signers' phone numbers, IP addresses, authentication IDs). It shows that both Region Stockholm signatories signed from KI e-mail addresses. The owner's view (2026-12-11) is that the agreement and the general terms constitute the decision. The texts still name a separate beslutsbrev, "beslutsbrev om att bevilja anslag till FoU-projekt med diarienummer 20260248" (agreement, Bakgrund). The terms count it as part of the Avtal (§2) and leave three things to it: the project period (§8), any other disposition period (§9) and the delrapport schedule (§12.2). The beslutsbrev prevails over the general terms (§1). Low priority: the application already gives the project period and budget, and the clauses the plan relies on are in the terms on file. The PI confirms whether a separate beslutsbrev exists, for example in Afa's FoU portal, and files it if so (J-12).

  Consequences for the plan (source-register rows follow in the KI re-base):
  - **Reporting departures (Q-25, JF-13).** If the project cannot be run according to the approved project plan and the departure can affect the results, the medelsförvaltare must tell Afa at once (§16.1). Departure from the project plan reported to and approved by Afa is a ground for Afa to end its commitment (§16.4 d), and so is failing to report new circumstances (§16.4 c). The PI's decision row by row (RDR-22 pt 5) now rests on these clauses.
  - **Ethics approval.** The medelsförvaltare and the projektledare see that ethics approval is obtained (§4 d, §5 e). A copy of each approval goes to Afa within two months (§5 f).
  - **Afa's access to project material.** On request, the projektledare gives Afa access to the full project material for review (§5 j), and Afa may follow and examine the project (§3). This is not access to the system: a request goes to the forskningshuvudman's registrar for a secrecy assessment (OSL), so the non-negotiable "no … funder access" stands.
  - **Employment and roles.** The projektledare is to be employed by the medelsförvaltare (Region Stockholm) unless Afa and the medelsförvaltare agree otherwise (§6). With KI as forskningshuvudman, the division of responsibility between KI and the Region needs a written agreement (KI guidelines §3; KI DHP "Intyg om ansvarsfördelning"). This is a question for KI's authorised representative and the PI (Q-02, JF-15).
  - **Publication and use.** Results are published open access within 6 months (§14); Afa may use the results freely (§15); no agreement with a commercial party may stop publication (§5 i); rights and obligations are not transferred without Afa's consent (§5 d).
  - **Reports.** A yearly delrapport (§12.2) and a final report within 90 days (§12.3); the funds can be used until 90 days after the project period (§9).
  - **Klara.** Its statement promises collaboration "efter närmare överenskommelse" and notes an existing collaboration on the technical platform. It is a declaration of intent, not a processor or service agreement (Q-03, Q-21).

- 2026-12-11 — **Sources fetched for the KI re-base (network widened at the owner's request).** The owner added dmeg.cessda.eu, ki.se, staff.ki.se, medarbetare.ki.se, 46elks.com, kammarkollegiet.se and afaforsakring.se to the environment, and workflow agents fetched the sources. 103 files are filed in `evidence/primary-sources/auto-2026-12-11/` with URL, date, SHA-256 and verified quotes (MANIFEST.md, manifest.json). Their source-register rows are added in the KI re-base. Findings that change the plan:
  - **KI's records management plan.** KI's dokumenthanteringsplan is public: v1.11, Dnr 1-1132/2024, decided 2024-12-12. Research is Verksamhetsområde 4, process 4.4, and its gallring rows cite RA-FS 1999:1. This answers much of what the brief had left to KI's arkivansvarig.
  - **KI's approved storage systems** are listed on the page "Lagra och dela filer". Whether a processor-hosted study system can be approved is still a question for KI.
  - **KI's DMP tool** is DMPonline at dmp.ki.se, reviewed by the Research Data Office.
  - **KI's own instructions are on file:** the DPIA instructions (Anvisningar för konsekvensbedömning avseende dataskydd, 1-282/2022), the instructions for information to the data subject, the instructions for registering a processing (the form questions, and the list of KI's common systems), Informationssäkerhetspolicy 1-227/2021, Anvisningar om informationssäkerhet 1-143/2025, Integritetsskyddspolicy 1-465/2018, and the Swedish original of the research-data guidelines 1-20/2021.
  - **46elks** publicly calls itself a data controller as a telecom operator (ePrivacy, LEK, GDPR Art. 95). It says no separate processor agreement is needed and publishes none. Its llms.txt says a signed DPA is available on request. Traffic data are kept 60 days (LEK/PTS); customer history is kept 90 days by default and can be shortened or switched off; hot logs are kept 14 days; servers are its own, in Sweden. This changes H5 and letter A: the processor-role question becomes "controller as operator, or a DPA on request".
  - **Research-participant insurance.** Kammarkollegiet's cover for non-employee research participants at a state authority is *Särskilt personskadeskydd* (terms 2025), which KI takes out itself (JF-11).
  - **Afa.** The public pages for grant holders (reporting and follow-up, personal data for researchers) are on file. The decision letter and its terms still have to come from the owner.
  - **Statutes now on file** from riksdagen open data: BrB 24:4, FL 16 §, KL 6:28, patientskadelagen, lag (2019:504) om ansvar för god forskningssed (a base act, not an amendment) and högskoleförordningen.
  - **CESSDA DMEG.** It is on file (CC BY-SA 4.0), as general DMP guidance.

- 2026-12-11 — **KI sources filed (input to the KI re-base).** The owner supplied two documents. They are filed in `evidence/primary-sources/manual/` with SHA-256 and registered as SRC-GUIDE-24 and SRC-GUIDE-25 (EXT; matrix v0.9, checklist v0.4):
  - KI's *Guidelines for research documentation and data management* (1-20/2021, English translation; the Swedish version prevails);
  - SND's *Checklist for Data Management Plans* v13, to which KI's Research Data Office refers.

  The guidelines add these points for the re-base:
  - **KI responsibility.** KI is responsible for the research data and documentation even when the funding is external (§3). The head of department has the ultimate responsibility for documentation, data management, storage and archiving (§3).
  - **Registration with KI's DPO.** Research that processes personal data must be notified to KI's DPO through registeranmalan.ki.se (§4.1).
  - **Approved systems.** Data may be stored only in KI-approved systems (§6.2). The study system, hosted by Klara, therefore needs KI's approval or a place on KI's list of approved systems. That list is not on file; this is a new question for KI.
  - **Retention.** Original data and documentation are kept at least ten years after publication or completion, and what is kept or discarded follows KI's document management plan (§5.1, §6.2). The plan is not on file.
  - **Data management plan.** KI recommends one and offers a web-based DMP system (§6). SRC-GUIDE-25 is the template.

  A third document followed: KI's *Data protection policy* page from the staff portal, registered as SRC-GUIDE-26 (EXT; matrix v0.10, checklist v0.5). For the re-base it confirms these points:
  - **Controller.** KI (202100-2973) is controller for research processing, research participants included.
  - **Retention.** Research personal data are kept after completion to comply with the Archive Act (relevant to Q-36, erasure versus archive).
  - **Data-subject requests.** Requests go to KI's registrar (RDR-18 pt 9).
  - **KI's own instructions.** KI has instructions for impact assessments and for information to the data subject, and a form to register a processing (cut 4, controller templates).

  KI also links to the CESSDA Data Management Expert Guide (https://dmeg.cessda.eu/Data-Management-Expert-Guide/; owner, 2026-12-11). It is general guidance for writing the data management plan, not a KI rule. It is not on file, because the host is not reachable from this environment. File the pages the DMP relies on if they are needed later.

- 2026-12-11 — **Owner direction (decision 14 of the walk-through, OD-13).** After a fuller explanation, the owner chose "Keep the audit row". Token-page opens keep one hash-chained audit row per token per day (REQ-AUD-002, do-not-repeat BL-09). Cut 61 is not made, and T12 is not triggered. All owner decisions in report §(f) are now taken; OD-6 and OD-7 were withdrawn earlier.

- 2026-12-11 — **Owner direction (decision 13 of the walk-through, OD-12).** The owner ticked all seven robust designs in the decision dialog, so each is built rather than put to the controller:
  - A26: the staff web meets DOS-lagen;
  - B28: GDPR Art. 18 restriction of processing in full, with its new IPS row written by a human under T19;
  - C6: the HSLF-FS 2016:40 staff-side safeguards, built whatever the answer to JF-01;
  - C16: the consent PDF/A renderer with a default-off consent-time trigger, switched on only if KI's archive requires it;
  - C18: monthly automated security re-tests from 2027 to 2029, and a review at G6;
  - F11: an enumerated coverage reason for every edit to an approved text, or an ändringsansökan;
  - MD2: a claims check on project texts.

  OD-13 (the token-open audit row) is still open: the owner asked for more detail.

- 2026-12-11 — **Owner direction (decisions 9–12 of the walk-through).** The owner answered in the decision dialog, choosing these options (report §f):
  - **OD-8:** "Switches, off by default". Functions resting on unconfirmed entries or unapproved RDRs ship behind flags (REQ-GOV-011). The flags stay off outside dev and CI until confirmation.
  - **OD-9:** "Keep the check under KI". The plan §13 archive check applies under KI, on arkivförordningen and Riksarkivet's rules (D13). KI's arkivansvarig confirms it.
  - **OD-10:** "Add the law flag". Law-based gate conditions can never be carried forward (B25). The gates.json schema change is made by a human.
  - **OD-11:** "Roles only, from now on". New repository documents name roles and leave personal names as [ATT FYLLA I] fields; the names live in the originals KI holds. Existing files are not changed.

- 2026-12-11 — **Owner direction (decisions 5–8 of the walk-through).** The owner answered in the decision dialog, choosing these options (report §f):
  - **OD-1:** "Derive it automatically". REQ status is derived from evidence rather than set by hand, and checkReqDbrGate reads the derived status.
  - **OD-2 and OD-3:** "Drop both". They are moot because KI is forskningshuvudman, and letter F (the samråd request to Regionarkivet) is not sent.
  - **OD-4:** "One key, erase by overwrite". This means a single KEK and erasure by overwrite, with a completeness test (C2). Erased data stay in the locked backups until they expire, and the privacy notice says so. It is confirmed in the key-custody ADR by 2027-02-19.
  - **OD-5:** "Use the permission checks". I-05 is proved through catalogue privileges (views, triggers, rules, readable-column allowlist) instead of a pg_depend closure. The invariant does not change.

- 2026-12-11 — **Owner direction (decisions 1–4 of the walk-through).** The owner answered in the decision dialog, choosing these options:
  - **Archive formats:** "Yes, point it at KI". The CLAUDE.md archive-format rule now names KI's and Riksarkivet's approved formats, and stays as strict until KI's archive officer confirms the list. The plan's own ARK 2026/92 references change in the KI re-base.
  - **KI re-base:** "Let the new model do it" (resume step 5).
  - **Method:** "Adopt v0.2 as written". Adopts: design-basis-method §2, §4, §6 and §7 (v0.2), with the threshold of about 3 person-days and negligible recurring effort (about one hour a year, no fee). Entries are adopted for development and CI only, and KI's controller-side roles confirm them before production.
  - **Cut list:** "Approve all 77". The cuts in report §(f) are approved. When they are applied, cuts that rest only on Region archive rules are moot under KI. Three cuts depend on others and are flagged, not applied as decided:
    - cut 1 needs KI to accept the amendment of G0 criteria 3 and 16;
    - reminder option B (cut 40) needs a revised RDR-09 and a new IPS row;
    - cut 61 follows OD-13.

  The proposals in the report become `proposed` register entries when their PRs are drafted. Each is adopted by an "Adopts: DBR-nnn" clause in a later owner direction, as method §6 requires.

- 2026-12-11 — **Owner direction (forskningshuvudman).** The owner's words: "Karolinska Institutet is forskningshuvudman". This is the build basis from now on and replaces the plan's working assumption of Region Stockholm/SLSO in Q-02. KI answers Q-02 formally (G0 pack §7) and confirms it in writing at G0, through its authorised representative, in the roles memo (P-01, P-02).
  - **Consequences applied in the KI re-base (e02c3c1):**
    - Region Stockholm's archive rules no longer apply (plan §13; roles memo §3.6). That covers the samråd with Regionarkivet and its tillstyrkan before G3, the gallringsframställan, the informationsredovisning, BG-plan 3.0, ARK 2026/112, ARK 2026/92, RS 2019-0549, and JF-17 to JF-22 as Region questions.
    - KI's dokumenthanteringsplan and Riksarkivet's regulations (SRC-LAW-25) apply instead: RA-FS 1999:1, RA-FS 2009:1, and RA-FS 2026:2 (technical requirements, in force 2027-02-01). They are not yet on file or checked.
    - Archive-format rules follow KI and Riksarkivet. The CLAUDE.md non-negotiable that names ARK 2026/92 needs the owner's approval before its wording changes.
    - **Controller.** KI is controller, with the task basis in högskolelagen 1 kap. 2 § (SRC-LAW-20). KI's authorised representative, registrator, arkivansvarig and DPO take the roles in method §6.
    - **Care.** KI is not a care provider. That supports the non-care model (JF-01); any care need goes to a regular care provider. *(Corrected 2026-12-11 by the PDL wording check: KI is not a vårdgivare in the study only as long as nothing KI is responsible for in it is hälso- och sjukvård, which is the plan's working assumption (JF-01). If JF-01 finds care in KI's activity, KI is vårdgivare for that part (PDL 1 kap. 3 §; prop. 2007/08:126 s. 50 and 224).)*
    - **Funding gap.** The application names Region Stockholm (Centrum för psykiatriforskning) as medelsförvaltare. Three things are open: who pays Klara, who signs the processor agreement, and whether Afa must be told (Q-22, Q-25, JF-13, JF-15).
    - **Effectively final.** Moving original records from KI to the Region later would need a statute, a regulation or a government decision (arkivlagen 12 §; report §b, JF-22 b).
    - **Design analysis.** Entries and decisions that rest on the Region rules are reviewed again in the re-base: the D and C archive groups, OD-2, OD-3 and H34. OD-9 (the archive check under KI) becomes the operative one.

- 2026-12-11 — **Open follow-ups (not started).**
  - The combined citation check of SRC-LAW-19, SRC-LAW-13, SRC-LAW-06, SRC-GUIDE-01, SRC-GUIDE-12 and SRC-GUIDE-15 against the texts filed in round 4.
  - Settled by design simplification cut 11 (2026-12-11): RDR-03 no longer says "TREND checklist not on file" and pins no TREND item; the PI chooses the pilot's reporting guideline, TREND being the plan's recommendation (RDR-03 pt 2; plan §14 phase C). The checklist and statement are filed in `evidence/primary-sources/manual/` (`trend-checklist-cdc-stacks-149677.pdf`, `trend-statement-des-jarlais-ajph-2004-94-3-361.pdf`); the SRC-GUIDE-15 Status cell, which still says they were not retrieved, is corrected in the citation check above.
  - `system-description/summary-for-researchers.md` is a copy of a shared doc. If the shared doc is edited, bring the repo copy into line.
  - No pull request to `main` has been opened; the owner has not asked for one.

- 2026-12-10 — **Owner decision needed (design basis).** Two things in `regulatory/design-basis-method.md` were drafted by Claude Code and still need the owner's adoption before any register entry can rest on them:
  1. **The five working criteria and the threshold of about 3 person-days** for the stricter reading (method §4).
  2. **Who decides** (method §2, §6, §7):
     - the developer proposes;
     - the owner adopts an entry for development and CI only;
     - the controller-side role for each framework confirms an entry before production: the authorised representative for GDPR, secrecy and any other framework; the arkivansvarig for archives; the registrator for OSL 5 kap. registration; the PI for the scope of the ethics approval; the IPS issuer with the PI for MDR. A plan §15 Q row is closed by the role in the G0 pack §7 "Svarar" column (method v0.2 §6). The DPO is consulted and never confirms;
     - no REQ row citing an entry is set to `implemented`, and no function shaped by it is enabled outside dev and CI, before confirmation.

  Decided 2026-12-11: the owner adopted the method as written (owner direction, decisions 1–4).

  Recommended: adopt both as written (method v0.2). The adoption is recorded here as an owner direction with the clause "Adopts: design-basis-method §2, §4, §6 and §7 (v0.2)"; the guard refuses any adopted entry before it. Until then, an entry may be proposed but not adopted.

- 2026-12-10 — **Owner direction (practice and budget).** The owner's words: "Not to question the results of your work, but it seems a bit excessive. As an example The list of JF:s is very long and contains a lot of subquestions. Without starting any major work, would it be feasible to assume some answers? Remember this is a small project with a limited budget, some corners might have to be cut, needless debate of regulations need to be avoided. Perhaps answers can be found by looking at what is being done already." The owner then asked for a thorough analysis before anything is cut, covering all fields that affect the design (the design simplification analysis). This direction is the basis for the practice steps of `regulatory/design-basis-method.md` §3.

- 2026-12-10 — **Owner direction (document the design basis).** The owner's words: "All these considerations: leaning on practice and defaulting to stricter if implication small, should be documented, so that any inquiry post design can be adequately answered."

  This is applied through:
  - **The method,** `regulatory/design-basis-method.md` (now v0.2). It sets out the decision order (settled, practice, stricter reading, robust design, lenient practice, ask) and the five criteria. It names what the method never decides. It also covers the recording duty, how the controller sees each entry, and how to answer an inquiry.
  - **The register,** `regulatory/design-basis-register.md` (now v0.2). Each question settled by practice, robust design or the stricter reading gets an entry `DBR-nnn` with:
    - the question;
    - the frameworks;
    - the readings;
    - the answer;
    - the evidence;
    - the criteria;
    - the cost;
    - the risk;
    - the revisit triggers;
    - who adopted it;
    - who confirmed it.
  - **The guard,** REQ-DOC-010 (`tests/docs/design-basis.test.ts`).

  Status rules (revised after review, 2026-12-10):
  - Claude Code drafts entries as `proposed`.
  - The owner adopts an entry for development and CI only, by an owner direction recorded here, dated and naming the DBR IDs.
  - The controller-side role for each framework confirms an entry. The DPO never confirms.
  - No REQ row citing an entry is `implemented`, and no function shaped by it runs outside dev and CI, before confirmation.
  - The register goes to the controller as PDF/A at each gate.

  The register has no entries yet. The first entries will come from the design simplification analysis, once the owner has decided which proposals to adopt.

- 2026-12-10 — **Owner direction (stricter reading by design).** The owner's words: "If there is a question that is difficult to answer but design implications are minor in scope (such as archiving an extra field from material that is already being archived), then perhaps we should solve that question via design and not legal advice or similar. Meaning we should always, in these instances, default to the stricter interpretation of the relevant regulatory framework."

  **How Claude applies it.** These are working criteria, not part of the direction, and the owner may adjust them. The rule closes a question by design only when all five hold:
  1. **The question is about interpretation**, that is, what a rule requires or whether it applies. It is not a fact that only a named party holds. It is not an approval, permit, registration, contract or role assignment. It is not a decision the law reserves to a named body: the ethics review authority, the forskningshuvudman, Regionarkivet's tillstyrkan, or the sponsor's RDR-01 memo.
  2. **One stricter reading satisfies every framework involved.** If the stricter reading under one framework conflicts with another, there is no single stricter reading, and the question stays open but is narrowed. Typical conflicts: archive retention against GDPR minimisation, or anything beyond what the approved application describes against the ethics approval.
  3. **The design change is minor.** It stays within the existing functions, so it adds no new intended-purpose-statement §3 row and does not trigger T19. It adds:
     - no new participant data item;
     - no new participant-facing text or step;
     - no new data flow, recipient or sub-processor;
     - no breach of a non-negotiable or invariant.

     The working threshold is about 3 person-days one-off, including tests and documentation, and negligible recurring effort.
  4. **The choice is reversible.** If a later answer allows less, the extra can be dropped without touching participant data.
  5. **The adopted reading is recorded** as an assumption ("stricter reading adopted by design"), so it can be relaxed later.

  The rule cuts both ways. Where an item was closed by assuming the lenient reading, and the stricter reading meets the criteria above, the stricter reading is adopted instead. The design simplification analysis applies the rule in a follow-up pass before its final report.

  **Canonical wording.** After the review of 2026-12-10, `regulatory/design-basis-method.md` §4 is the canonical wording of these criteria. It elaborates them: a definition of "stricter", more conflict pairs, no new data item about any data subject, tripwires, and the point of no return. The wording above is kept as first recorded. The criteria await the owner's adoption (see "Owner decision needed (design basis)" above).

- 2026-12-10 — **Open from the CONSORT-EHEALTH check.** WP16-T02 and RDR-18 pt 2 now export withdrawal, pause and reinstatement events (RDR-15 pt 4), but no REQ row or test carries them yet; the proposed REQ-DAT-017 was not applied. Decide after the design simplification analysis (2026-12-10) whether REQ-DAT-013 absorbs them or a new row is needed. REQ-OPS-014 (an operator-kept incident and outage log, outside the system) was added by the same check and is also up for that analysis.

- 2026-12-10 — **Owner direction (age range).** Age range (owner direction, 2026-12-10): plan for the approved range of 16–25 years, with 16–17-year-olds included (option C). This is the owner's direction, to be confirmed by the PI for the forskningshuvudman at G0; it is not a PI or sponsor approval. Options considered: A, 18–25 in the pilot and the RCT; B, 18–25 in the pilot and a decision at G4; C, 16–25 as approved. Option A would have removed the maturity assessment, the youth texts, any guardian path, the orosanmälan duty for participants under 18 and the CONSORT-C and SPIRIT-C items, but it would have departed from the approved application (SRC-APP-10) and narrowed its target group. Recorded in plan §15 Q-09 and RDR-13; the PI's confirmation is a G0 criterion.
- 2026-12-10 — **Age-range direction restated after the citation check (round 4).** The entry above is kept as recorded; its CONSORT-C/SPIRIT-C clause overstated what option A would have removed, because the extensions' stated scope is 0–19 years. The current wording: Age range (owner direction, 2026-12-10): plan for the approved range of 16–25 years, with 16–17-year-olds included (option C). This is the owner's direction, to be confirmed by the PI for the forskningshuvudman at G0; it is not a PI or sponsor approval. Options considered: A, 18–25 in the pilot and the RCT; B, 18–25 in the pilot and a decision at G4; C, 16–25 as approved. Option A would have removed the maturity assessment, the youth texts, any guardian path and the orosanmälan duty for participants under 18; CONSORT-C and SPIRIT-C (scope 0–19 years) might still have applied to 18–19-year-olds, which the PI would decide from the statement articles (SRC-GUIDE-14, EXT); but it would have departed from the approved application (SRC-APP-10) and narrowed its target group.
- 2026-12-10 — **Owner decision needed (horizon scan H-27):** should the default send time be jittered within its slot, and should a count-only alarm fire on the daily undelivered rate? Recommended: neither, unless the G3 handset checks or the pilot show traffic-pattern blocking; decide with 46elks's answer to letter A (plan Q-14, WP05-T04).
- 2026-12-10 — **Corrections to the round-3 change requests.** EPL 6 § (the forskningshuvudman's duty to prevent research without approval or in breach of conditions, and the two-year lapse), 38 § and 14 § second paragraph are existing law (since Lag 2019:1144 or earlier), not new in SFS 2026:1229, so they apply to the pilot too (SRC-LAW-01, EXT). The Borderline Manual on file is v5 (April 2026), not v4 (SRC-GUIDE-23, EXT).
- 2026-12-10 — New sponsor and controller decisions from round 3, recorded in plan §15: Q-37 (samråd with Regionarkivet), Q-38 (registration of study records), Q-39 (custody of the archive package), Q-40 (retention wording and frist start under BG-plan 3.0; SRC-LAW-05, EXT) and Q-41 (research use limitation under dataskyddslagen 4 kap. 3 §, SRC-LAW-03, EXT; horizon scan H-01; G0 opinion, principle settled before G2). Each Q row carries a recommended default and its gate.
- 2026-12-10 — **Owner decision needed:** should Claude Code sessions push the WP feature branch after each commit (never `main`) so that a lost container loses nothing? Recommended: yes; the PR is opened only when the owner says so. Until decided, playbook §2.7 stands.
- 2026-12-10 — New sponsor decisions needed, recorded in plan §15: Q-29…Q-36. Consistency notes for the G0 drafts in `docs/governance/` and `docs/regulatory/` (another job): statistician roles split; `qualitative_researcher` role; controller signatory; IPS issuer; mandatory 46elks Art. 28 contract; the sponsor-template fill-in IDs F-nn differ from the IPS row IDs F-nn.

- 2026-12-10 — The owner created `mammaspappa/study-core`. The plan set was moved into `docs/`, and the seed briefing became the root `CLAUDE.md` (WP00-T01/T02). Commit hashes in the table above before this entry refer to the Egenvård branch.

- 2026-12-10 — **Owner decisions:** (1) separate study system; (2) TypeScript/Fastify; (3) new private repository; (4) the application's "system developed with Klara Psykiatri" is journalsystem (→ RDR-22). The repository name was not given; the working name `study-core` is used.
- 2026-12-10 — `gh api user/repos` returned HTTP 403 "Resource not accessible by integration". The owner creates the repository; Claude then attaches it with `add_repo` and moves this folder (WP00-T02).

- 2026-12-09 — **Owner decisions needed before §7–§11 of the plan can be written:** (1) separate study system vs Egenvård; (2) application language (TypeScript/Fastify vs Python/Django), which depends on Klara Psykiatri's named maintainer; (3) where the new code lives; (4) what the application's "system developed with Klara Psykiatri" refers to (SRC-APP-22/23). The critic's further questions for the owner are in `evidence/2026-12-09-architecture-options/judges-and-critic.md`.

- 2026-12-09 — Gate numbering fixed from the panel's merged verdict: G0 roles and regulatory go; G1 engineering foundation; G2 pilot ethics application (system description v1.0, signed sponsor MDR memo, primary outcome settled); G3 pilot go-live; G4 RCT application and freeze; G5 RCT go-live; G6 enrolment closed + T1 lock; G7 final lock, archive and decommissioning; GC standing change control from G2. BL register and playbook updated to match.
- 2026-12-09 — The panel found that the daily checklist cannot be the between-arm primary outcome, because the wait-list arm has no checklist in weeks 1–4. Raised as RDR-20 / Q-05 for the PI.

- 2026-12-09 — The owner asked for the input PDFs to be committed. They are in `evidence/source-documents/` with SHA-256 hashes. Ethics decisions and approved protocol/participant-information versions go to the same folder once they exist.
