# Claude Code playbook — Afa Dnr 20260248 study system

**Version:** 0.7 (DRAFT)
**Date:** 2026-12-10
**Binds to:** `implementation-plan.md` v0.9, `traceability-matrix.md` v0.8, `regulatory-decision-records.md` v0.9, `regulatory/design-basis-method.md` v0.2, `intended-purpose-statement.md` v0.4, `adr/2026-12-10-study-system-architecture.md` v1.3, `verification/source-verification-checklist.md` v0.3, and the root `CLAUDE.md`

## 1. Purpose

This playbook says how Claude Code sessions implement the plan so that every change can be traced to a requirement, a source and a test. It also says when a session must stop and hand a decision to a human. It complements the study repository's `CLAUDE.md`, which every session loads automatically, and does not repeat it. The plan set lives under `docs/` in this repository (`mammaspappa/study-core`). It was moved here on 2026-12-10 from the Egenvård branch `claude/kind-newton-x64czl`, where its earlier history remains.

## 2. Session protocol (every Claude Code session)

1. **Locate yourself.** Run `git branch --show-current` and `git status`. Never commit on `main`. One work package (WP) = one branch named `feat/afa-wpNN-<slug>` (or `fix/…`, `docs/…`). A WP may need several PRs; then use `feat/afa-wpNN-<slug>-partK`. WP branches start from an up-to-date `main`; planning and WP work never share a branch. Chain shell commands with `&&` so a failed step cannot leave you on another branch (journalsystem lesson, `docs/human-review-checklist-2026-08-21.md`).
2. **Read, in this order:** `docs/progress.md` (which WP is active) → the WP's first unchecked task in `implementation-plan.md` §11 → the rest of that WP section → every RDR the WP cites in `regulatory-decision-records.md` → the WP's REQ rows in `traceability-matrix.md`. CLAUDE.md is loaded automatically. Do not re-litigate a decided RDR; if new facts contradict it, stop and report (step 6).
3. **Verify against the codebase.** Plan line numbers and some paths drift. Anchor on symbol names, and grep before you edit. Record "verified against the codebase on <date>" in the PR description.
4. **Work test-first, one task at a time:**
   - a. Write the failing test. Its `describe`/`it` title starts with the IDs it proves, e.g. `it("REQ-SCH-004 BL-12: claims a due row exactly once under concurrency", …)`.
   - b. Run it and see it fail.
   - c. Implement.
   - d. Run the WP's tests, then `pnpm typecheck && pnpm lint && pnpm test`.
   - e. Update the REQ/BL rows in `traceability-matrix.md`: Status, plus the Verification cell if the test file differs from the plan.
   - f. Tick the task in `implementation-plan.md` §11 with the commit hash, and update the WP's row in the `progress.md` Implementation status table.
   - g. Commit: `feat(study): <what> [REQ-SCH-004, BL-12]`.
5. **Keep the documents in the same PR.** If an RDR the WP cites names documents in its **Docs.** section, update them in the same PR, bump their version and add a history row. The regulatory-docs guard (WP00-T04) checks that a version header and a history row are present; the traceability guard (WP00-T03) checks the REQ status rules (matrix §1).
6. **Stop conditions.** Stop and hand back to the human — do not work around them — when the task would require an item in §3 that no RDR scopes exactly (§2.8), when T19 applies, or when a test, an RDR and the code disagree in a way the plan does not resolve. Write the problem under "Issues / decisions" in `progress.md` with the options you see and your recommendation, then end the session.
7. **Finish the session.** Push the branch and open a PR only when the owner has said so for this WP (rule taken from one journalsystem plan, `docs/plans/access-control-remediation-progress.md`; whether sessions should instead push the WP branch after each commit is an open owner decision, recorded in `progress.md` Issues). Update `progress.md` (Log section, dated) before ending.
8. **RDR approval semantics.** RDR approval gates status and activation, not code. (1) "RDR-nn must be approved" in a WP's Traces gates only (a) setting a REQ to `implemented` and (b) enabling the function outside dev and CI. It does not gate writing or merging code and tests, and the REQ stays `in-progress` meanwhile. (2) A task that hits a playbook §3 tripwire may be built only if an RDR (proposed or approved) scopes exactly that function. The function sits behind a default-off flag, and the release-activation record and a startup check refuse to enable the flag while that RDR is not `approved` (REQ-GOV-011). With no RDR at all, the session stops. (3) WP target dates are code-complete dates. A REQ reaches `implemented` only once its RDRs are approved and, for the areas RDR-01 lists, once the sponsor's preliminary position is recorded (G1).
9. **Regulatory questions: propose, record, and never decide for the controller.** A task may meet a question about what a rule requires that no source row, RDR, approval or register entry answers. In that case:
   - Follow `docs/regulatory/design-basis-method.md`. Take the first step of its §3 decision order that applies. For a stricter reading, all five criteria of the method's §4 must hold. A tripwire, change class or archive check still applies, and the method never replaces it.
   - Record every use of steps 2–5 as a `proposed` entry in `docs/regulatory/design-basis-register.md`, in the same PR as the design change it explains. Its first History line reads "YYYY-MM-DD proposed under method vX.Y". Cite the entry (DBR-nnn) in the REQ rows, RDRs and plan §15 Q rows that rest on it. The guard checks the back-citation.
   - Do not merge that PR into main until the owner's adoption is recorded in `progress.md`. The adoption may be added in the same PR.
   - An entry gates status and activation like an RDR (§2.8). Until the entry is `confirmed`, no REQ row that cites it is set to `implemented`, and the function it shapes stays off outside dev and CI.
   - Never set an entry to `adopted` without an owner direction in `progress.md` that is dated and has the clause "Adopts: DBR-nnn", given after the owner adopted the method. Withdrawal needs "Withdraws: DBR-nnn (reason)". Adoption covers development and CI only.
   - Never fill in "Confirmed by". Only the controller-side role for each framework confirms (method §6). The DPO never confirms.
   - Never use the method for a decision that its §5 reserves. Those stay stop conditions (§2.6).
   - If an entry's basis no longer holds, write it under "Issues / decisions" in `progress.md`, draft a superseding `proposed` entry, then stop (§2.6). Examples: the practice source has changed, the rule has been amended, or a confirmation has been withdrawn.

## 3. MDR and ethics tripwires (stop conditions)

These come from the study system's boundary rules (study `CLAUDE.md` "Non-negotiables"; `intended-purpose-statement.md`; donor origin SRC-EGV-01, SRC-EGV-02) and the ethics constraints of this study (RC-01 … RC-28). If a task needs any of the following and no RDR scopes exactly that function, stop. If a proposed RDR scopes it, build it behind a default-off flag (§2.8). T19 has no RDR exception: it always stops the session.

| # | Tripwire | Why | Constraint |
|---|---|---|---|
| T1 | Anything participant-facing that is computed from the participant's own responses or interactions: counts, percentages, streaks, progress bars, trends, scores, "bra jobbat"-type feedback triggered by data | Participant-facing aggregation / monitoring | RC-02 |
| T2 | Code that reads response **values** to decide whether, when or what to send, show, order or highlight | Interpretation / automated recommendation | RC-03, RC-04, RC-05 |
| T3 | A send, cancellation, timing change or alert outside the two-tier rule. Response independence has two tiers. Tier A: no send, cancellation, timing change or alert that the system decides on its own depends on the content or the presence of a participant's response or interaction, except the tier-A exceptions listed in intended-purpose-statement §2, each with its RDR. Tier B: an action that may follow a response or interaction is taken only by a named staff member, with an audit row, or at the participant's own explicit request, and only if it is a tier-B action listed in intended-purpose-statement §2. Anything on neither list needs an RDR and a new row in intended-purpose-statement §3 first. | Interaction-based automation | RC-03 |
| T4 | Showing a score, a threshold, a severity label or a colour derived from a score — to anyone — for a study instrument | Clinical interpretation | RC-04 |
| T5 | Calculating sleep efficiency, sleep windows, "time in bed" prescriptions or any other personalised health parameter | Typical MDSW function (CBT-I sleep restriction) | RC-01 |
| T6 | Adding any AI SDK, AI-provider variable or LLM call, or sending study data to an AI service | AI boundary, AI Act, sub-processor | RC-06, RC-28 |
| T7 | Sending a clinician-authored message without an explicit click by a named clinician, or scheduling one | Human-in-the-loop | RC-07 |
| T8 | Adding a journal, clinical-narrative or free-text clinical field, or porting Egenvård/journalsystem journal code | Research/care separation (RDR-11) | RC-11 |
| T9 | Changing participant-facing wording, SMS templates, send timing, measures, eligibility rules or the data captured **after the content freeze of the active phase** | Ethics amendment assessment | RC-26 |
| T10 | Writing therapeutic or efficacy claims anywhere (copy, comments, commits, PR text, changelog) | Intended purpose is set by statements | RC-09 |
| T11 | Exporting identifying data, or adding a recipient/role for data outside the research team (employer, union, reference group) | No individual data to employers | RC-20 |
| T12 | Weakening an audit write (catch-and-continue, removing a call, aggregate-only rows) | Audit trail | RC-22 |
| T13 | Deleting or anonymising study data, changing retention, adding a purge job, or changing the storage method, archive format or retention map (these also need the §4 archive check) | Archive law | RC-19 |
| T14 | Adding a new sub-processor, third-party script, tracker, analytics or CDN on participant pages | Sub-processors, privacy | RC-25 |
| T15 | Creating, consenting or messaging a participant in a phase whose ethics approval or trial registration is not recorded as in force | Ethics gate | RC-14, RC-23 |
| T16 | Touching real participant data or production systems from a Claude Code session | Data protection | RC-22, RC-25 |
| T17 | Porting anything on the "never port" list (implementation-plan §10.3) — Next.js/RSC, Prisma, Egenvård retention/cleanup jobs, scoring labels, branching, progress bars, fire-and-forget audit; journalsystem `src/lib/consent/require-dual-guardian.ts` (FB 6:13 care-law logic); journalsystem `createAuditEntry` (catch-and-count, fail-open) and `withApi` fire-and-forget audit | ADR; do-not-repeat register | RC-02 … RC-06, RC-19, RC-22 |
| T18 | Granting an app role DELETE, table access for `app_public`, SELECT on answer values for `app_worker`/`queue_owner`, or any grant on `alloc.*` objects beyond `alloc_owner`; making `owner_migrate` or a superuser own a SECURITY DEFINER function; letting a ledger trigger pass on a session setting (GUC) | Database invariants I-03 … I-12 | RC-03, RC-19, RC-22 |
| T19 | Stop if `docs/regulatory/rdr-01-status.json` says `MDSW`, or still says `none` after G1 is recorded in `docs/gates.json`; if a change would edit that file (only a human sets it, with the signed memo reference); or if a change alters the intended purpose, claims, target group or intervention content, or adds a function that has no row in intended-purpose-statement §3 (RDR-01 "Revisit if"). | The study system's non-device position holds only together with a not-MDSW qualification of the intervention (RDR-01 stop condition) | RC-13, RC-27 |

## 4. Change classes for this study

Adapted from `journalsystem/docs/andringsstyrning.md` §3. The class goes in the PR description.

| Class | Definition | Approval before merge | Extra evidence |
|---|---|---|---|
| **Standard** | Docs-only, dependency patch, refactor with no behaviour change, test-only | Owner (self-merge on green CI) | — |
| **Normal** | New or changed behaviour that does not touch participant-facing content, timing, data captured, access control, encryption, audit or retention | Owner | Tests carrying REQ IDs |
| **Kritisk** | Schema change; access control; encryption/keys; audit; retention/deletion; backups; public endpoints; SMS dispatch; randomisation; export | Owner + recorded risk assessment in the PR | Adversarial review (§6) + migration smoke test |
| **Kritisk-Studie** | From G2 onwards: any change to participant-facing content, SMS text or timing, measures, eligibility, arms/schedule, data flows, or anything listed in §3 | Owner **and** the forskningshuvudman's written "ändringsansökan needed? yes/no + reason", made by the PI under a recorded delegation (RC-26; REQ-GOV-006) | CHG record in `docs/changes/` plus a release-notes entry; new tagged release; CONSORT-EHEALTH change note |

**Layers.** Before G2, participant-facing changes are Normal. From G2 to the content freeze of the active phase, they are Kritisk-Studie with a CHG record in `docs/changes/`; while the ethics decision is pending, the CHG records whether the change goes in as a komplettering to the pending application. After the freeze, tripwire T9 and the freeze guard apply as well.

**Archive check.** If a Region Stockholm authority is forskningshuvudman, a change to the storage method (hosting, backup or SMS provider, a database major-version migration or the archive export format), to records-handling routines, to retention, to the huvudman or to the operating arrangement records in its CHG the controller's arkivansvarig's answer to samråd needed: yes/no (RS 2019-0549 §2.1, SRC-LAW-24, EXT). If the answer is yes, the change is not applied before Regionarkivet's tillstyrkan. A database major-version migration or a hosting move also records a readability check and a risk assessment of its effect on the records (ARK 2026/92 §2.2, SRC-LAW-23, EXT).

**Emergency security path.** Emergency security change (Kritisk). When a high or critical advisory has no fix that the normal rules allow, a CHG may add a time-boxed `auditConfig.ignoreGhsas` entry or a package-specific `minimumReleaseAgeExclude` entry in `pnpm-workspace.yaml` (setting names to be confirmed against the pnpm 11 docs). Each entry carries an expiry date that a test enforces, and the next Renovate cycle removes it. A major upgrade forced by security or EOL after G5 is a Kritisk-Studie change, with re-validation (a full OQ and time-travel re-run on staging), a dated CONSORT-EHEALTH 5-iii change note, a release-activation record and the PI's ändringsansökan assessment.

**Runtime upgrades.** Node 26 LTS until G4, then Node 27 LTS; PostgreSQL 18 throughout. The only runtime major-upgrade window is the pilot→RCT boundary (G4), with re-validation and a CHG record. There is no major upgrade after G5, except through the emergency security path (plan §13). If Node 27 LTS plus validation cannot complete before the rct-1.0 freeze (2027-12-15), the system stays on Node 26 and a CHG plans for Node 26 EOL (2029-04-30). The Fastify major version follows the WP01-T07 framework ADR.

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
- [ ] `docs/regulatory/rdr-01-status.json` untouched; no study feature while it says MDSW, or none after G1 (T19)
## Ethics / data impact
- [ ] From G2: changes participant-facing content, timing, measures, eligibility or data flow → Kritisk-Studie, PI assessment attached
- [ ] Touches participant-data routes → per-participant audit verified
- [ ] Touches retention/deletion/export → RDR cited
- [ ] Changes storage, records routines, retention, archive format, the huvudman or the operating arrangement → archive check: the CHG records the arkivansvarig's samråd needed: yes/no (plan §13)
## Docs updated  (regulatory docs + version/history rows; traceability matrix; progress.md)
## Deployment notes
```

## 6. Review and verification tooling

- **Every PR:** run `/code-review` at medium effort on the diff. Run `/security-review` for any Kritisk change.
- **Kritisk / Kritisk-Studie PRs:** run an adversarial review with a Workflow, if the owner has opted in. Use the lenses (a) MDR boundary, (b) data protection, (c) trial integrity and (d) correctness, with two refuters each. Record confirmed findings in the PR before merge. journalsystem's PR #224 review used this pattern and found 31 confirmed defects.
- **Before each gate (G0–G7):** run a boundary audit Workflow over the whole repository. It greps for the tripwire patterns (§3), checks the invariant tests and checks the traceability guard. It produces `docs/reviews/gate-GN-YYYY-MM-DD.md` as a dated snapshot. The snapshot also records the check of every design-basis entry's "Revisit if" triggers and the entries still awaiting confirmation. The design-basis method and register are rendered to PDF/A for delivery to the controller (`regulatory/design-basis-method.md` §7; WP19-T17). Use the format of journalsystem `docs/regulatory-review-2026-08-06.md`.
- **Participant flows:** test them with Playwright against a seeded instance with synthetic participants (WP18). Take screenshots at deviceScaleFactor 1 for checks and 2 for UAT evidence.

## 7. Data-handling rules for Claude Code sessions

- Development and test instances contain **synthetic participants only**. The seed must not contain real names, real phone numbers or personnummer. Use the 46elks dry-run or a mock adapter. Real SMS is sent only from the pilot and RCT production instances.
- Claude Code sessions never connect to the pilot or RCT production database and never read production logs that contain participant data. Production operations that need a shell are done by a named human operator, following the runbooks (WP20).
- Never paste tokens, phone numbers, encryption keys or `.env.prod` content into a session, a PR, an issue or a commit.
- The test suite must not depend on network access to 46elks, Idura or any other external service. Use adapters with fakes.
- Claude may write participant-facing text only as clearly marked placeholders prefixed `[PLATSHÅLLARE]`. A content release that contains the marker can be imported only into dev, CI and staging as a placeholder release. It can never be PI-approved, frozen or activated, and the freeze guard refuses the marker in frozen paths. UI labels fixed verbatim in an RDR (for example "Avsluta deltagande", "Jag samtycker") are exempt.
- Seeds, fixtures, and time-travel or load tooling create data only through the same functions and gates as production code. They never use `session_replication_role`, `ALTER TABLE … DISABLE TRIGGER` or an environment-flag bypass. Synthetic ethics-approval, registry and verification rows in dev, CI and staging databases are allowed and must be marked synthetic. "Never fill in approval or ethics fields" applies to real records and documents.

## 8. Human-only actions (Claude Code prepares; a named person does)

| Action | Owner (role) | Prepared by |
|---|---|---|
| Decide the open questions in `implementation-plan.md` §15 | PI / forskningshuvudman | — |
| Sign the preliminary MDR position (by G1) and the qualification memo (by G2) (RDR-01) | Sponsor (PI + Region Stockholm/KI) | WP19 draft template |
| Set `docs/regulatory/rdr-01-status.json` and record passed gates in `docs/gates.json` | Named human, with the memo reference or gate snapshot | — |
| Approve and sign the intended-purpose statement | Issuer (Q-02) + PI | WP19-T02 |
| Submit ethics applications and amendments; record decisions | PI | WP19 technical annex |
| Sign the DPA and study annex; name the hosting provider; conclude the mandatory 46elks Art. 28(3) contract (RDR-21 pt 2) | Controller (authorised representative) + platform operator | WP19 drafts |
| Approve the study DPIA (controller) | Controller (authorised representative); DPO consulted | WP19 input |
| Register the trial (registry ID) | PI | — |
| Generate the allocation sequence and hand it over sealed | Randomisation statistician | WP14 import tooling |
| Approve all participant-facing content and SMS templates (content freeze) | PI + clinicians | WP10 review export |
| Approve RDRs (sign-off column) | PI + platform operator; controller signatory (authorised representative) for RDR-11, -15, -18, -21 | Claude Code drafts |
| Gallringsbeslut and erasure decisions | Controller (authorised representative), two-person approval in web-staff | WP15/WP16 tooling |
| Supply Klara Psykiatri's Intyg (SRC-APP-27) | PI | — |
| Merge `claude/kind-newton-x64czl` into `main` by PR before any WP branch is cut | Owner | WP00-T02b |
| Enable branch protection, set secrets, provision servers | Platform operator | WP01/WP02 runbooks |
| Production deploys, restore drills, logguppföljning | Platform operator | WP05/WP20 runbooks |
| Safety monitoring, feedback, referrals | Study clinicians | WP11/WP12 tooling |
| Request samråd with Regionarkivet, file the gallringsframställan and record the tillstyrkan | Controller's arkivansvarig (authorised representative) | WP19-T15 drafts |
| Enter the study system in the controller's informationsredovisning | Controller's arkivredogörare | WP19-T16 |
| Confirm the owner's age-range direction (16–25 with minors) for the forskningshuvudman at G0 | PI | progress.md decision log; plan Q-09 |
| Adopt a design-basis entry (DBR) for development and CI | Owner, by a dated owner direction in `progress.md` with the clause "Adopts: DBR-nnn", after the owner has adopted the method | Claude Code drafts the entry as `proposed` (design-basis-method §6) |
| Confirm a design-basis entry before it is used outside dev and CI, or ask for less or more | The role for each framework (design-basis-method §6): the authorised representative (GDPR, dataskyddslagen, secrecy and disclosure, a lenient practice, any other framework), the arkivansvarig (archives), the registrator (OSL 5 kap. registration), the PI under the recorded delegation (scope of the ethics approval), the role in the G0 pack §7 "Svarar" column (a plan §15 Q row), the issuer with the PI (MDR intended purpose). The DPO is consulted and never confirms. | Claude Code delivers the method, the register and the owner directions as PDF/A with each gate snapshot and presents them in the G0 pack (PU-13, §8) and the PI question sheet |
| Withdraw an adopted design-basis entry, or supersede a confirmed one | Owner (withdraw an adopted entry: "Withdraws: DBR-nnn (reason)"); a confirmed entry is superseded only once its replacement is confirmed by the same roles | Claude Code drafts the superseding entry |
| Re-check the regulatory watch list rows due before each gate, and every design-basis entry's revisit triggers and points of no return | Named human | WP19-T17 |

## 9. Per-work-package starter prompts

Paste the prompt into a new Claude Code session in the study repository. Each one assumes the session protocol in §2. Replace `<…>` placeholders. Every prompt ends the same way: *"Stop and report per playbook §2.6 if a tripwire (§3) has no RDR that scopes it exactly, or if T19 applies; an unapproved RDR blocks only `implemented` and activation (§2.8)."*

Names the prompts use:

- **Roles.** Study roles in the capability matrix (WP06-T02, REQ-STU-003): `pi`, `study_clinician`, `research_coordinator`, `data_manager`, `randomisation_custodian`, `randomisation_statistician` (unblinded; receives the reconciliation report; no analysis role), `trial_statistician` (blinded; never receives the list, the reconciliation report or the key file), `qualitative_researcher` (capability `interview.list` only), `registrator` (controller staff; capability `register.extract` only; only if Q-38 adopts it), `monitor`, `operator`. Database roles: `owner_migrate` (LOGIN, migrate only), `app_public`, `app_staff`, `app_worker`, `app_export` (LOGIN); `pub_owner`, `alloc_owner`, `queue_owner`, `retention_owner` (NOLOGIN). `app_admin_cli` does not exist.
- **ADRs still to be written.** `docs/adr/2027-01-framework.md` (WP01-T07: Fastify major version and template engine) and `docs/adr/2027-02-key-custody.md` (WP02-T10: which process holds which key, per flow, accepted by 2027-02-19). Neither file exists yet. Cite them in inline code, never as Markdown links.

| WP | Starter prompt |
|---|---|
| WP00 | "Implement the unchecked tasks of WP00 (see the checkboxes in `docs/implementation-plan.md` §11). First read `docs/progress.md`, then the WP00 section and its REQ rows. Each guard gets a broken fixture that must fail. Do not write product code. Branch `chore/afa-wp00-<slug>` from an up-to-date `main`." |
| WP01 | "Implement WP01 (toolchain, CI, supply chain). Node 26, pnpm 11 with minimumReleaseAge and allowBuilds, Vitest projects against PostgreSQL 18, blocking audit, SBOM + Trivy, dependency budget and deny-list test. No Next.js, Prisma or AI packages. Write the framework ADR (T07, `docs/adr/2027-01-framework.md`) and the T08 CI checks: the deployed Node major inside each framework's support matrix, a transitive package-count ceiling, a lockfile-diff review on any `pnpm-lock.yaml` change. Also T09: the PDF/A toolchain and veraPDF in CI (dev-only). Branch `chore/afa-wp01-toolchain`." |
| WP02 | "Implement WP02 (database foundation). Start with the privilege spike that must be green by 2027-02-19: database roles per plan §7.5 (listed above), `app_public` EXECUTE-only, no DELETE grants, append-only triggers incl. TRUNCATE, hash-chained audit that fails closed, catalogue tests with negative cases. Also: write the key-custody ADR (T10) by 2027-02-19; definer hardening (`pub_owner`); `retention_owner` trigger rule; audit chain via `audit.chain_head`. Then crypto: port journalsystem `src/lib/db/encryption.ts` with its HMAC-key validation (32-byte keys; decryption failure throws) and add per-participant DEKs. Then staff sessions + mandatory TOTP and the Idura port. RDR-19 and RDR-21 must be approved before REQ rows go to implemented. Also T11: `db/retention-map.yaml` and the catalogue tests for mappings and comments. Branch `feat/afa-wp02-db-foundation`." |
| WP03 | "Implement WP03 (dispatch). Port journalsystem `normalizePhoneNumber` and `fetch-with-timeout.ts` into `packages/sms`; the 46elks delivery route is a concept only, so write its tests anew against `pub_ingest_dlr` and the fake provider. Typed send outcomes; two-step send (§8.4 of the plan); webhook authentication per REQ-SCH-013; inbound dedupe by provider id; tolerant STOPP handed to the `WithdrawalPort` (implemented by WP15-T00). `client.ts`'s null returns and 'Info' fallback are not carried over. Build the fake provider first, then the claim function owned by `queue_owner`, derived tokens, at-most-once states, reconciliation order (REQ-SCH-017), quiet hours, inbound storage + review item. The spike tests (two-worker race, crash-after-accept, DST 2027-03-28 and 2027-10-31) come first. A provider-reported block maps to `undelivered` and is never resent (T10). Branch `feat/afa-wp03-dispatch`." |
| WP04 | "Implement WP04 (content releases and participant web). Content schema and `studyctl content import` with SHA-256 manifests; web-participant on Fastify with auto-escaping server templates that work without JavaScript; `pub_*` functions only; GET never consumes a token; explicit Ja/Nej items; crisis block, vCard offer, 'Avsluta deltagande' on every page; CSP 'self'; template-context test (no counts/percentages/scores). Any participant-facing text you write is a `[PLATSHÅLLARE]` placeholder (playbook §7). Branch `feat/afa-wp04-participant-web`." |
| WP05 | "Implement WP05 (operations). Port the journalsystem ops chain listed in plan §10.1 into `ops/` with its tests (deploy-script, env-parity), and adapt it to postgres:18 (T10). Compose for caddy/web-participant/web-staff/worker/migrate/postgres:18; per-service secrets; only caddy publishes ports; health and /version; dead-man heartbeat; daily dispatch metric; erasure register and audit anchors; fake clock honoured only in staging. Write runbooks. No production access from this session. Branch `feat/afa-wp05-ops`." |
| WP06 | "Implement WP06 (staff web, roles). Members, delegations, the capability matrix for the study roles listed above with a table-driven role × route test, route inventory, two-person approval primitive, deny-list test for employer/union/funder roles and AI packages. Branch `feat/afa-wp06-staff-roles`." |
| WP07 | "Implement WP07 (governance records and gates). ProtocolConfig zod schema, ethics-approval records with two-person verification, gate triggers I-01/I-02, ändringsansökan activation block, release-activation record listing the enabled default-off flags with their approved RDRs, and a startup check that refuses a flag whose RDR is not approved (REQ-GOV-011). RDR-12 must be approved. Branch `feat/afa-wp07-gates`." |
| WP08 | "Implement WP08 pilot part (T01–T06, T08, T09). Consent-first funnel per RDR-12/RDR-13: staff-entered prospects after self-referral with no health fields, call records, maturity assessment, single-use consent link to the called number (one number per participant), per-scope consent ledger with required and optional scopes, participant created in the consent transaction with the prospect's data key, age rules with `ageOn(dob, today)` and the injected clock, human eligibility per criterion (acute risk only after consent), the interview-invitation list for `qualitative_researcher`. The RCT interest page (T07) waits until after G3. Branch `feat/afa-wp08-enrolment`." |
| WP09 | "Implement WP09 (scheduling). Materialiser in `packages/core` with an injected clock; plans written in one transaction; invariant tests that nothing reads responses; DST suite for all 2027–2029 dates; send-time change; checklist attribution by token; time-travel harness. Branch `feat/afa-wp09-scheduling`." |
| WP10 | "Implement WP10 tooling (T01, T03, T04, T05 scaffolding). Checklist schema test, SMS one-segment test, reviewer export of a release, CODESIGN-LOG and CONTENT-DESIGN templates. Do NOT author participant content. Content comes from the PI and clinicians. Any participant-facing text you write is a `[PLATSHÅLLARE]` placeholder (playbook §7). Branch `feat/afa-wp10-content-tooling`." |
| WP11 | "Implement WP11 (clinician feedback) per RDR-05: guarded insert function (I-11), composer with raw data since the last feedback (no counts, tallies or grids), neutral notice SMS + message-only read token, worklist from the protocol calendar only, fidelity fields. No AI. Branch `feat/afa-wp11-feedback`." |
| WP12 | "Implement WP12 (safety review support) per RDR-10: review items in the same transaction as each source event, value-blind queue view owned by `queue_owner` with a `pg_depend` test, oldest-first uncapped queue, count-only SLA monitor, coded safety/referral/harm records with no free text, receipt SMS behind a flag that stays off until RDR-04 is approved, deviation capture (T06). Branch `feat/afa-wp12-review`." |
| WP13 | "Implement WP13 (instruments and assessments). Instrument YAML with item/option codes and explicit option scores (PSS-10 reverse-keying characterisation test); bare eligibility sum only for the reviewer: write the new `sumOptionScores` in `packages/core/src/eligibility-sum.ts` (explicit scores only, throws, no fallback, import allowlist); journalsystem scoring is concept only; never labels; assessment events; arm-masked open-window list; human-confirmed protocol re-sends. Any participant-facing text you write is a `[PLATSHÅLLARE]` placeholder (playbook §7). Branch `feat/afa-wp13-assessments`." |
| WP14 | "Implement WP14 (randomisation) after G3, per RDR-14: `studyctl alloc import` with age decryption, commitment check and second-person verification; `alloc_owner` schema and `alloc.assign()` inside the eligibility transaction; grant-based custody, no randomisation key; `stratum_code` derived at baseline_complete; `alloc.assign(participant_id)` takes no stratum argument; OQ suite (a separate test list, 10,000 or more allocations, concurrency, leakage); reconciliation report to the randomisation statistician only. Never generate a real sequence. Branch `feat/afa-wp14-allocation`." |
| WP15 | "Implement WP15 (withdrawal and rights) per RDR-15. Start with T00 (M1 slice, 2027-03-24): core `withdrawParticipant` behind the `WithdrawalPort`. Then one withdrawal service, self-service page, tolerant STOPP, multi-match pause, staff withdrawal, `withdraw_optional`, `reinstate_erroneous_withdrawal`, DSR register, `studyctl erase` via data-key destruction with tombstone (erase needs the DSR decision ref and a gallring basis ref), phone-change flow. Test the two-step send interleavings. Integration tests must prove zero sends after withdrawal and no provider request starting after the withdrawal commit. Branch `feat/afa-wp15-withdrawal`." |
| WP16 | "Implement WP16 (export and lifecycle) per RDR-18: exports requested and approved in web-staff, run by `studyctl export --run`; export runs with hashes; blinded allowlist for the outcomes package, plus the process package; tombstoned participants excluded by query; day offsets; generated codebook; two-person key file; CONSORT counter with characterisation tests; locks; `retention plan/apply` as the only destruction path, including key destruction; open-format archive package with a readability test over every manifest file; golden-file tests with known arms. Archive export in ARK 2026/92 formats (XML or vertical-bar CSV, PDF/A, UTF-8 text; never JSON or Markdown; SRC-LAW-23, EXT) with format and readability tests, the retention-map refusal in `retention.apply()`, the PDF/A consent record (T10) and, only if Q-38 adopts it, the register extract (T09). Branch `feat/afa-wp16-export`." |
| WP17 | "Implement WP17 automated parts: axe checks (`wcag22aa`) across all participant routes and states in Playwright CI, plus a draft accessibility statement. List the manual checks for a human. Branch `feat/afa-wp17-a11y`." |
| WP18 | "Implement WP18 automation: validation-plan skeleton, soak/chaos test (200 × 28 days, worker kill, DST), load-test scripts, release-notes generator from CHG records, the ported-module provenance table for the system description (T07, RDR-22). Do not contract or run external pen tests. Also T10: the schema document at each release tag. Branch `feat/afa-wp18-validation`." |
| WP19 | "Draft the WP19 phase-<A/B/C> documents listed in plan §14. Draft only: never set VER, approval, ethics, registry or signature fields, and never edit `docs/gates.json` or `docs/regulatory/rdr-01-status.json`. Every legal citation keeps its EXT/PRIM/VER status; PRIM counts as unverified, like EXT. Phase A also covers the samrådsunderlag, the gallringsframställan and the informationsredovisning input (Swedish drafts in `docs/governance/`). Branch `docs/afa-wp19-<phase>`." |
| WP20 | "Implement WP20 tooling: runbook checklists, deviation and reconciliation report commands, logguppföljning export. Never run against production. Also T06 web captures (WARC/WACZ) and T07 pilot avställning. Branch `feat/afa-wp20-ops-conduct`." |

## History

| Date | Version | Change |
|---|---|---|
| 2026-12-09 | 0.1 | Session protocol, tripwires T1–T16, change classes, PR template, data handling, human-only actions |
| 2026-12-10 | 0.2 | Paths for `study-core`; T6/T8 re-targeted; T17–T18 added; per-WP starter prompts |
| 2026-12-10 | 0.3 | Review batches 1–2: two-tier T3; T17/T18 extended; T19 (RDR-01 stop condition); RDR approval semantics (§2.8); task list in plan §11; branch rule; change-control layers, emergency security path and runtime rule (§4); placeholder and seeds rules; role and ADR names for the prompts (§9); §8 roles (controller signatory, issuer, randomisation statistician); starter prompts updated |
| 2026-12-10 | 0.4 | Round 3: archive check in §4 and the PR template; T13 covers storage and archive formats; human-only actions for samråd, informationsredovisning, the age-range confirmation and watch-list re-checks; `registrator` role; WP prompts updated (archive formats, WCAG 2.2, blocked deliveries) |
| 2026-12-10 | 0.5 | Citation check round 4: binds to the updated plan set and the source-verification checklist; the WP19 prompt names the PRIM status (unverified, like EXT) |
| 2026-12-10 | 0.6 | Owner directions of 2026-12-10: §2.9 (settle regulatory questions by `regulatory/design-basis-method.md` and record each in `regulatory/design-basis-register.md`); §8 adds adopting a DBR entry (owner) and confirming one (forskningshuvudman or controller); binds to plan v0.8, matrix v0.7, RDRs v0.8 and the method v0.1 |
| 2026-12-10 | 0.6 | Review of the design basis method before first use, still a draft. §2.9 now covers who decides: the owner adopts for the build only, the controller-side role confirms, never the DPO, and an entry gates status and activation like an RDR. It also says that tripwires and change control still apply, and that a session stops when an entry's basis no longer holds. §6: the gate snapshot checks the DBR revisit triggers and open confirmations, and the register goes to the controller as PDF/A. §8: rows for adopting, confirming and withdrawing or superseding entries. |
| 2026-12-10 | 0.7 | Design basis method v0.2: §2.9 adds the method version in History, no merge into main before the owner's adoption, "Adopts:" and "Withdraws:" clauses, and stop after drafting a superseding entry. §8: confirming roles by framework as in method §6, supersession of a confirmed entry only once the replacement is confirmed, and gate re-checks of revisit triggers and points of no return. Binds to plan v0.9, matrix v0.8, RDRs v0.9, the method v0.2 and the checklist v0.3. |
