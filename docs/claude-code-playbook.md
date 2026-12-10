# Claude Code playbook — Afa Dnr 20260248 study system

**Version:** 0.2 (DRAFT)
**Date:** 2026-12-09
**Binds to:** `implementation-plan.md` v0.3, `traceability-matrix.md` v0.2, `regulatory-decision-records.md` v0.2, `adr/2026-12-10-study-system-architecture.md`, and the root `CLAUDE.md`

## 1. Purpose

This playbook says how Claude Code sessions implement the plan so that every change can be traced to a requirement, a source and a test. It also says when a session must stop and hand a decision to a human. It complements the study repository's `CLAUDE.md`, which every session loads automatically, and does not repeat it. The plan set lives under `docs/` in this repository (`mammaspappa/study-core`). It was moved here on 2026-12-10 from the Egenvård branch `claude/kind-newton-x64czl`, where its earlier history remains.

## 2. Session protocol (every Claude Code session)

1. **Locate yourself.** Run `git branch --show-current` and `git status`. Never commit on `main`. One work package (WP) = one branch named `feat/afa-wpNN-<slug>` (or `fix/…`, `docs/…`). A WP may need several PRs; then use `feat/afa-wpNN-<slug>-partK`. Chain shell commands with `&&` so a failed step cannot leave you on another branch (journalsystem lesson, `docs/human-review-checklist-2026-08-21.md`).
2. **Read, in this order:** `docs/progress.md` (the first unchecked task is where to resume) → the WP section in `implementation-plan.md` → every RDR the WP cites in `regulatory-decision-records.md` → the WP's REQ rows in `traceability-matrix.md`. CLAUDE.md is loaded automatically. Do not re-litigate a decided RDR; if new facts contradict it, stop and report (step 6).
3. **Verify against the codebase.** Plan line numbers and some paths drift. Anchor on symbol names, and grep before you edit. Record "verified against the codebase on <date>" in the PR description.
4. **Work test-first, one task at a time:**
   - a. Write the failing test. Its `describe`/`it` title starts with the IDs it proves, e.g. `it("REQ-SCH-004 BL-12: claims a due row exactly once under concurrency", …)`.
   - b. Run it and see it fail.
   - c. Implement.
   - d. Run the WP's tests, then `pnpm typecheck && pnpm lint && pnpm test`.
   - e. Update the REQ/BL rows in `traceability-matrix.md`: Status, plus the Verification cell if the test file differs from the plan.
   - f. Tick the task in `progress.md` and add the commit hash.
   - g. Commit: `feat(study): <what> [REQ-SCH-004, BL-12]`.
5. **Keep the documents in the same PR.** If the WP's "Docs" list names a regulatory document, update it in the same PR, bump its version, and add a review-history row. The traceability guard test (WP00) fails CI when a REQ marked `implemented` has no test carrying its ID, or when a regulatory doc changed without a history row.
6. **Stop conditions.** Stop and hand back to the human — do not work around them — when the task would require any item in §3, or when a test, an RDR and the code disagree in a way the plan does not resolve. Write the problem under "Issues / decisions" in `progress.md` with the options you see and your recommendation, then end the session.
7. **Finish the session.** Push the branch and open a PR only when the owner has said so for this WP (journalsystem convention: "local commits only — do not push or open PRs without the owner's go-ahead"). Update `progress.md` (Log section, dated) before ending.

## 3. MDR and ethics tripwires (stop conditions)

These come from the boundary rules the study system adopts from Egenvård (CLAUDE.md "Things that look like ordinary feature requests but threaten the MDR position"; IUD v2.2), the study system's own intended-purpose statement, and the ethics constraints of this study (RC-01 … RC-28). If a task needs any of the following and no **approved** RDR covers exactly that scope, stop.

| # | Tripwire | Why | Constraint |
|---|---|---|---|
| T1 | Anything participant-facing that is computed from the participant's own responses or interactions: counts, percentages, streaks, progress bars, trends, scores, "bra jobbat"-type feedback triggered by data | Participant-facing aggregation / monitoring | RC-02 |
| T2 | Code that reads response **values** to decide whether, when or what to send, show, order or highlight | Interpretation / automated recommendation | RC-03, RC-04, RC-05 |
| T3 | Any automated outbound message whose sending depends on whether the participant responded or interacted | Interaction-based reminder | RC-03 |
| T4 | Showing a score, a threshold, a severity label or a colour derived from a score — to anyone — for a study instrument | Clinical interpretation | RC-04 |
| T5 | Calculating sleep efficiency, sleep windows, "time in bed" prescriptions or any other personalised health parameter | Typical MDSW function (CBT-I sleep restriction) | RC-01 |
| T6 | Adding any AI SDK, AI-provider variable or LLM call, or sending study data to an AI service | AI boundary, AI Act, sub-processor | RC-06, RC-28 |
| T7 | Sending a clinician-authored message without an explicit click by a named clinician, or scheduling one | Human-in-the-loop | RC-07 |
| T8 | Adding a journal, clinical-narrative or free-text clinical field, or porting Egenvård/journalsystem journal code | Research/care separation (RDR-11) | RC-11 |
| T9 | Changing participant-facing wording, SMS templates, send timing, measures, eligibility rules or the data captured **after the content freeze of the active phase** | Ethics amendment assessment | RC-26 |
| T10 | Writing therapeutic or efficacy claims anywhere (copy, comments, commits, PR text, changelog) | Intended purpose is set by statements | RC-09 |
| T11 | Exporting identifying data, or adding a recipient/role for data outside the research team (employer, union, reference group) | No individual data to employers | RC-20 |
| T12 | Weakening an audit write (catch-and-continue, removing a call, aggregate-only rows) | Audit trail | RC-22 |
| T13 | Deleting or anonymising study data, changing retention, or adding a purge job | Archive law | RC-19 |
| T14 | Adding a new sub-processor, third-party script, tracker, analytics or CDN on participant pages | Sub-processors, privacy | RC-25 |
| T15 | Creating, consenting or messaging a participant in a phase whose ethics approval or trial registration is not recorded as in force | Ethics gate | RC-14, RC-23 |
| T16 | Touching real participant data or production systems from a Claude Code session | Data protection | RC-22, RC-25 |
| T17 | Porting anything on the "never port" list (implementation-plan §10.3) — Next.js/RSC, Prisma, Egenvård retention/cleanup jobs, scoring labels, branching, progress bars, fire-and-forget audit | ADR; do-not-repeat register | RC-02 … RC-06, RC-19, RC-22 |
| T18 | Granting an app role DELETE, table access for `app_public`, or SELECT on answer values for `app_worker`/`queue_owner` | Database invariants I-03 … I-12 | RC-03, RC-19, RC-22 |

## 4. Change classes for this study

Adapted from `journalsystem/docs/andringsstyrning.md` §3. The class goes in the PR description.

| Class | Definition | Approval before merge | Extra evidence |
|---|---|---|---|
| **Standard** | Docs-only, dependency patch, refactor with no behaviour change, test-only | Owner (self-merge on green CI) | — |
| **Normal** | New or changed behaviour that does not touch participant-facing content, timing, data captured, access control, encryption, audit or retention | Owner | Tests carrying REQ IDs |
| **Kritisk** | Schema change; access control; encryption/keys; audit; retention/deletion; backups; public endpoints; SMS dispatch; randomisation; export | Owner + recorded risk assessment in the PR | Adversarial review (§6) + migration smoke test |
| **Kritisk-Studie** | From G2 (pilot ethics application submitted with system description v1.0) onwards: any change to participant-facing content, SMS text or timing, measures, eligibility, arms/schedule, data flows, or anything listed in §3 | Owner **and** the PI's written "ändringsansökan needed? yes/no + reason" (RC-26) | Entry in `implementation-plan.md` §13 change log; new tagged release; CONSORT-EHEALTH change note |

## 5. PR description template (study PRs)

WP00 adds this to `.github/pull_request_template.md`, mirroring the journalsystem template and adding the study sections:

```markdown
## What changed
## Why  (WP-NN, REQ-…, BL-…, RDR-…)
## Testing  (tests with IDs; typecheck; lint; unit; integration; e2e if participant-facing)
## Change class  Standard | Normal | Kritisk | Kritisk-Studie (+ risk assessment link)
## MDR boundary  (tick every line or explain)
- [ ] No participant-facing aggregation, score, streak or progress (T1)
- [ ] No logic reads response values to decide sends/shows/order (T2, T3)
- [ ] No scores/labels/thresholds shown for study instruments (T4, T5)
- [ ] AI not enabled or called with study data (T6)
- [ ] No therapeutic/efficacy claims in copy, code, commit or PR text (T10)
## Ethics / data impact
- [ ] Changes participant-facing content, timing, measures, eligibility or data flow → Kritisk-Studie, PI assessment attached
- [ ] Touches participant-data routes → per-participant audit verified
- [ ] Touches retention/deletion/export → RDR cited
## Docs updated  (regulatory docs + version/history rows; traceability matrix; progress.md)
## Deployment notes
```

## 6. Review and verification tooling

- **Every PR:** run `/code-review` at medium effort on the diff. Run `/security-review` for any Kritisk change.
- **Kritisk / Kritisk-Studie PRs:** run an adversarial review with a Workflow, if the owner has opted in. Use the lenses (a) MDR boundary, (b) data protection, (c) trial integrity and (d) correctness, with two refuters each. Record confirmed findings in the PR before merge. journalsystem's PR #224 review used this pattern and found 31 confirmed defects.
- **Before each gate (G0–G7):** run a boundary audit Workflow over the whole repository. It greps for the tripwire patterns (§3), checks the invariant tests and checks the traceability guard. It produces `docs/reviews/gate-GN-YYYY-MM-DD.md` as a dated snapshot. Use the format of journalsystem `docs/regulatory-review-2026-08-06.md`.
- **Participant flows:** test them with Playwright against a seeded instance with synthetic participants (WP18). Take screenshots at deviceScaleFactor 1 for checks and 2 for UAT evidence.

## 7. Data-handling rules for Claude Code sessions

- Development and test instances contain **synthetic participants only**. The seed must not contain real names, real phone numbers or personnummer. Use the 46elks dry-run or a mock adapter. Real SMS is sent only from the pilot and RCT production instances.
- Claude Code sessions never connect to the pilot or RCT production database and never read production logs that contain participant data. Production operations that need a shell are done by a named human operator, following the runbooks (WP20).
- Never paste tokens, phone numbers, encryption keys or `.env.prod` content into a session, a PR, an issue or a commit.
- The test suite must not depend on network access to 46elks, Idura or any other external service. Use adapters with fakes.

## 8. Human-only actions (Claude Code prepares; a named person does)

| Action | Owner (role) | Prepared by |
|---|---|---|
| Decide the open questions in `implementation-plan.md` §15 | PI / forskningshuvudman | — |
| Write and sign the sponsor's MDR qualification of the intervention (RDR-01) | Sponsor (PI + Region Stockholm/KI) | WP19 draft template |
| Submit ethics applications and amendments; record decisions | PI | WP19 technical annex |
| Sign the DPA and study annex; name the hosting provider; obtain the 46elks DPA | Controller + platform operator | WP19 drafts |
| Approve the study DPIA (controller) | Controller / DPO | WP19 input |
| Register the trial (registry ID) | PI | — |
| Generate the allocation sequence and hand it over sealed | Independent statistician | WP14 import tooling |
| Approve all participant-facing content and SMS templates (content freeze) | PI + clinicians | WP10 review export |
| Approve RDRs (sign-off column) | PI + platform operator | Claude Code drafts |
| Enable branch protection, set secrets, provision servers | Platform operator | WP01/WP02 runbooks |
| Production deploys, restore drills, logguppföljning | Platform operator | WP05/WP20 runbooks |
| Safety monitoring, feedback, referrals | Study clinicians | WP11/WP12 tooling |

## 9. Per-work-package starter prompts

Paste the prompt into a new Claude Code session in the study repository. Each one assumes the session protocol in §2. Replace `<…>` placeholders. Every prompt ends the same way: *"Stop and report per playbook §2.6 if a tripwire (§3) or an unapproved RDR blocks a task."*

| WP | Starter prompt |
|---|---|
| WP00 | "Implement WP00 from `docs/implementation-plan.md` §11 (tasks T02–T09; T01 is done). First read `docs/progress.md`, then the WP00 section and REQ-DOC-001…003, REQ-INT-008, REQ-MDR-001/002, REQ-OPS-010 in `docs/traceability-matrix.md`. Build the guard tests first, each with a broken fixture proving it fails. Do not write product code. Branch `chore/afa-wp00-scaffolding`." |
| WP01 | "Implement WP01 (toolchain, CI, supply chain). Node 26, pnpm 11 with minimumReleaseAge and allowBuilds, Vitest projects against PostgreSQL 18, blocking audit, SBOM + Trivy, dependency budget and deny-list test. No Next.js, Prisma or AI packages. Branch `chore/afa-wp01-toolchain`." |
| WP02 | "Implement WP02 (database foundation). Start with the privilege spike that must be green by 2027-02-19: roles per §7.5, `app_public` EXECUTE-only, no DELETE grants, append-only triggers incl. TRUNCATE, hash-chained audit that fails closed, catalogue tests with negative cases. Then crypto (port Egenvård `src/lib/db/encryption.ts`, add per-participant DEKs), staff sessions + mandatory TOTP, Idura port. RDR-19 and RDR-21 must be approved before REQ rows go to implemented. Branch `feat/afa-wp02-db-foundation`." |
| WP03 | "Implement WP03 (dispatch). Port journalsystem `src/lib/sms/client.ts`, `src/lib/resilience/fetch-with-timeout.ts` and the 46elks delivery webhook with its tests into `packages/sms`. Build the fake provider first, then the claim function owned by `queue_owner`, derived tokens, at-most-once states, reconciliation order (REQ-SCH-017), quiet hours, inbound storage + review item, tolerant STOPP. The spike tests (two-worker race, crash-after-accept, DST 2027-03-28 and 2027-10-31) come first. Branch `feat/afa-wp03-dispatch`." |
| WP04 | "Implement WP04 (content releases and participant web). Content schema and `studyctl content import` with SHA-256 manifests; web-participant on Fastify with auto-escaping server templates that work without JavaScript; `pub_*` functions only; GET never consumes a token; explicit Ja/Nej items; crisis block, vCard offer, 'Avsluta deltagande' on every page; CSP 'self'; template-context test (no counts/percentages/scores). Branch `feat/afa-wp04-participant-web`." |
| WP05 | "Implement WP05 (operations). Port the journalsystem ops chain listed in plan §10.1 into `ops/` with its tests (deploy-script, env-parity). Compose for caddy/web-participant/web-staff/worker/migrate/postgres:18; health and /version; dead-man heartbeat; daily dispatch metric; fake clock honoured only in staging. Write runbooks. No production access from this session. Branch `feat/afa-wp05-ops`." |
| WP06 | "Implement WP06 (staff web, roles). Members, delegations, the capability matrix with a table-driven role × route test, route inventory, two-person approval primitive, deny-list test for employer/union/funder roles and AI packages. Branch `feat/afa-wp06-staff-roles`." |
| WP07 | "Implement WP07 (governance records and gates). ProtocolConfig zod schema, ethics-approval records with two-person verification, gate triggers I-01/I-02, ändringsansökan activation block, release-activation record. RDR-12 must be approved. Branch `feat/afa-wp07-gates`." |
| WP08 | "Implement WP08 pilot part (T01–T06, T08). Consent-first funnel per RDR-12/RDR-13: staff-entered prospects with no health fields, call records, maturity assessment, single-use consent link, per-scope consent ledger, participant + DEK created in the consent transaction, age rules, human eligibility per criterion. The RCT interest page (T07) waits until after G3. Branch `feat/afa-wp08-enrolment`." |
| WP09 | "Implement WP09 (scheduling). Materialiser in `packages/core` with an injected clock; plans written in one transaction; invariant tests that nothing reads responses; DST suite for all 2027–2029 dates; send-time change; checklist attribution by token; time-travel harness. Branch `feat/afa-wp09-scheduling`." |
| WP10 | "Implement WP10 tooling (T01, T03, T04, T05 scaffolding). Checklist schema test, SMS one-segment test, reviewer export of a release, CODESIGN-LOG and CONTENT-DESIGN templates. Do NOT author participant content. Content comes from the PI and clinicians. Branch `feat/afa-wp10-content-tooling`." |
| WP11 | "Implement WP11 (clinician feedback) per RDR-05: guarded insert function (I-11), composer with raw data since the last feedback, neutral notice SMS + message-only read token, worklist from the protocol calendar only, fidelity fields. No AI. Branch `feat/afa-wp11-feedback`." |
| WP12 | "Implement WP12 (safety review support) per RDR-10: review items in the same transaction as each source event, value-blind queue view owned by `queue_owner` with a `pg_depend` test, oldest-first uncapped queue, count-only SLA monitor, coded safety/referral/harm records with no free text, receipt SMS behind a flag that stays off until RDR-04 is approved. Branch `feat/afa-wp12-review`." |
| WP13 | "Implement WP13 (instruments and assessments). Instrument YAML with item/option codes and explicit option scores (PSS-10 reverse-keying characterisation test); bare eligibility sum only for the reviewer (port `scoreValue`/`scoreResponses`, never labels); assessment events; arm-masked open-window list; human-confirmed protocol re-sends. Use placeholder wording until the PI supplies licensed text. Branch `feat/afa-wp13-assessments`." |
| WP14 | "Implement WP14 (randomisation) after G3, per RDR-14: `studyctl alloc import` with age decryption, commitment check and second-person verification; `alloc_owner` schema and `alloc.assign()` inside the eligibility transaction; OQ suite (test list under another key, 10,000 or more allocations, concurrency, leakage). Never generate a real sequence. Branch `feat/afa-wp14-allocation`." |
| WP15 | "Implement WP15 (withdrawal and rights) per RDR-15: one withdrawal service, self-service page, tolerant STOPP across all phone-hash matches, staff withdrawal, DSR register, `studyctl erase` via data-key destruction with tombstone, phone-change flow. Integration tests must prove zero sends after withdrawal, including in-flight claims. Branch `feat/afa-wp15-withdrawal`." |
| WP16 | "Implement WP16 (export and lifecycle) per RDR-18: export runs with hashes; outcomes (blinded, arm-revealing sets excluded) and process packages; day offsets; generated codebook; two-person key file; CONSORT counter with characterisation tests; locks; `retention plan/apply`; open-format archive package with a readability test; golden-file tests. Branch `feat/afa-wp16-export`." |
| WP17 | "Implement WP17 automated parts: axe checks across all participant routes and states in Playwright CI, plus a draft accessibility statement. List the manual checks for a human. Branch `feat/afa-wp17-a11y`." |
| WP18 | "Implement WP18 automation: validation-plan skeleton, soak/chaos test (200 × 28 days, worker kill, DST), load-test scripts, release-notes generator from CHG records. Do not contract or run external pen tests. Branch `feat/afa-wp18-validation`." |
| WP19 | "Draft the WP19 phase-<A/B/C> documents listed in plan §14. Draft only: never set VER, approval, ethics or registry fields. Every legal citation keeps its EXT/VER status. Branch `docs/afa-wp19-<phase>`." |
| WP20 | "Implement WP20 tooling: runbook checklists, deviation and reconciliation report commands, logguppföljning export. Never run against production. Branch `feat/afa-wp20-ops-conduct`." |

## History

| Date | Version | Change |
|---|---|---|
| 2026-12-09 | 0.1 | Session protocol, tripwires T1–T16, change classes, PR template, data handling, human-only actions |
| 2026-12-10 | 0.2 | Paths for `study-core`; T6/T8 re-targeted; T17–T18 added; per-WP starter prompts |
