# Claude Code playbook — Afa Dnr 20260248 study system

**Version:** 0.10 (DRAFT) — in-document versions end at the G0 baseline tag (plan §13); from then on this working document is versioned by git commit and tag (design simplification cut 49)
**Date:** 2026-12-11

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
   - e. Update the REQ/BL rows in `traceability-matrix.md` only when a requirement's text, source or test path changes (the Verification cell if the test file differs from the plan). Never edit a Status cell except to `withdrawn` or `n/a`: status is derived (matrix §1; OD-1); check it with `pnpm trace:report`.
   - f. Tick the task in `implementation-plan.md` §11 with the commit hash, and update the WP's row in the `progress.md` Implementation status table.
   - g. Commit: `feat(study): <what> [REQ-SCH-004, BL-12]`.
5. **Keep the documents in the same PR.** If an RDR the WP cites names documents in its **Docs.** section, update them in the same PR; bump the version and add a history row only for a document that is signed, submitted or delivered to the controller, since a working document (the plan, the matrix, this playbook, `progress.md`, the checklist) is versioned by its commit and tag from the G0 baseline tag on. The regulatory-docs guard (WP00-T04) checks the version header and history row of the first kind; the traceability guard (WP00-T03, T12) derives each REQ's status and checks the matrix rules (matrix §1).
6. **Stop conditions.** Stop and hand back to the human — do not work around them — when the task would require an item in §3 that no RDR scopes exactly (§2.8), when T19 applies, or when a test, an RDR and the code disagree in a way the plan does not resolve. Write the problem under "Issues / decisions" in `progress.md` with the options you see and your recommendation, then end the session.
7. **Finish the session.** Push the branch and open a PR only when the owner has said so for this WP (rule taken from one journalsystem plan, `docs/plans/access-control-remediation-progress.md`; whether sessions should instead push the WP branch after each commit is an open owner decision, recorded in `progress.md` Issues). Update `progress.md` (Log section, dated) before ending.
8. **RDR approval semantics.** RDR approval gates status and activation, not code. (1) "RDR-nn must be approved" in a WP's Traces gates only (a) a REQ's derived status reaching `implemented` (matrix §1) and (b) enabling the function outside dev and CI. It does not gate writing or merging code and tests, and the REQ derives to `in-progress` meanwhile. (2) A task that hits a playbook §3 tripwire may be built only if an RDR (proposed or approved) scopes exactly that function. The function sits behind a default-off flag, and the release-activation record and a startup check refuse to enable the flag while that RDR is not `approved` (REQ-GOV-011). With no RDR at all, the session stops. (3) WP target dates are code-complete dates. A REQ reaches `implemented` only once its RDRs are approved and, for the areas RDR-01 lists, once the sponsor's preliminary position is recorded (G1).
9. **Regulatory questions: propose, record, and never decide for the controller.** A task may meet a question about what a rule requires that no source row, RDR, approval or register entry answers. In that case:
   - Follow `docs/regulatory/design-basis-method.md`. Take the first step of its §3 decision order that applies. For a stricter reading, all five criteria of the method's §4 must hold. A tripwire, change class or archive check still applies, and the method never replaces it.
   - Record every use of steps 2–5 as a `proposed` entry in `docs/regulatory/design-basis-register.md`, in the same PR as the design change it explains. Its first History line reads "YYYY-MM-DD proposed under method vX.Y". Cite the entry (DBR-nnn) in the REQ rows, RDRs and plan §15 Q rows that rest on it. The guard checks the back-citation.
   - Do not merge that PR into main until the owner's adoption is recorded in `progress.md`. The adoption may be added in the same PR.
   - An entry gates status and activation like an RDR (§2.8). Until the entry is `confirmed`, no REQ row that cites it derives to `implemented` (matrix §1; OD-1), and the function it shapes stays off outside dev and CI.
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
| **Kritisk-Studie** | From G2 onwards: any change to participant-facing content, SMS text or timing, measures, eligibility, arms/schedule, data flows, or anything listed in §3 | Owner **and** the forskningshuvudman's written "ändringsansökan needed? yes/no + reason", made by the PI under a recorded delegation (RC-26; REQ-GOV-006) | CHG record in `docs/changes/` plus a `CHANGELOG.md` entry citing the CHG, and a row in its "Ändringar efter studiestart" table (REQ-DOC-007); new tagged release; CONSORT-EHEALTH change note |

**Layers.** Before G2, participant-facing changes are Normal. From G2 to the content freeze of the active phase, they are Kritisk-Studie with a CHG record in `docs/changes/`; while the ethics decision is pending, the CHG records whether the change goes in as a komplettering to the pending application. After the freeze, tripwire T9 and the freeze guard apply as well.

**Archive check.** With Karolinska Institutet as forskningshuvudman (owner direction 2026-12-11; OD-9), a change to the storage method (hosting, backup or SMS provider, a database major-version migration or the archive export format), to records-handling routines, to retention, to the huvudman or to the operating arrangement is not applied before its CHG records KI's arkivansvarig's answer: archive impact yes/no, and whether KI consults Riksarkivet (arkivförordningen 6 §, SRC-LAW-05). The arkivansvarig decides whether KI consults Riksarkivet: under 6 § samråd bör precede a change of organisation or working methods, and ska take place in good time if activity is to be transferred to a private body (plan §13). A database major-version migration or a hosting move also records a readability check and a risk assessment of its effect on the records (RA-FS 2009:1 4 kap. 1 and 9 §§, 11 §, 13 § andra stycket; 6 kap. 3 § for a hosting move, which is a new uppdrag, and for a migration that KI's arkivansvarig treats as a driftsättning; SRC-LAW-25).

**Emergency security path.** Emergency security change (Kritisk). When a high or critical advisory has no fix that the normal rules allow, a CHG may add a time-boxed `auditConfig.ignoreGhsas` entry or a package-specific `minimumReleaseAgeExclude` entry in `pnpm-workspace.yaml` (setting names to be confirmed against the pnpm 11 docs). Each entry carries an expiry date that a test enforces, and the next Renovate cycle removes it. A major upgrade forced by security or EOL after G5 is a Kritisk-Studie change, with re-validation (a full OQ on staging and a time-travel re-run in CI on the new image), a dated CONSORT-EHEALTH 5-iii change note, a release-activation record and the PI's ändringsansökan assessment.

**Runtime upgrades.** Node 26 LTS until G4, then Node 27 LTS; PostgreSQL 18 throughout. The only runtime major-upgrade window is the pilot→RCT boundary (G4), with re-validation and a CHG record. There is no major upgrade after G5, except through the emergency security path (plan §13). If Node 27 LTS plus validation cannot complete before the rct-1.0 freeze (2027-12-15), the system stays on Node 26 and a CHG plans for Node 26 EOL (2029-04-30). The Fastify major version follows the WP01-T07 framework ADR.

## 5. PR description template (study PRs)

WP00 adds this to `.github/pull_request_template.md`, mirroring the journalsystem template and adding the study sections:

```markdown
## What changed
## Why  (WP-NN, REQ-…, BL-…, RDR-…)
## Testing  (tests with IDs; typecheck; lint; unit; integration; e2e if participant-facing)
- [ ] If `pnpm-lock.yaml` changed: lockfile diff reviewed (new or changed packages, install scripts, sources) (REQ-SEC-008)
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
- [ ] Changes storage, records routines, retention, archive format, the huvudman or the operating arrangement → archive check: the CHG records KI's arkivansvarig's answer (consult Riksarkivet: yes/no) before the change is applied (plan §13; OD-9)
## Docs updated  (regulatory docs + version/history rows; traceability matrix only when a REQ's text, source or test path changes, status is derived; progress.md)
## Deployment notes
```

## 6. Review and verification tooling

- **Every PR:** run `/code-review` at medium effort on the diff. Run `/security-review` for any Kritisk change.
- **Kritisk / Kritisk-Studie PRs:** run an adversarial review with a Workflow, if the owner has opted in. Use the lenses (a) MDR boundary, (b) data protection, (c) trial integrity and (d) correctness, with two refuters each. Record confirmed findings in the PR before merge. journalsystem's PR #224 review used this pattern and found 31 confirmed defects.
- **Before each gate (G0–G7):** write the one-page dated snapshot `docs/reviews/gate-GN-YYYY-MM-DD.md`: the `pnpm trace:report` output (derived REQ status and the rows held by an RDR, a DBR or rdr-01-status), the link to the green CI run on the gate commit (the invariant tests, boundary guards and traceability guard run on every PR), and the gate criteria ticked against the signed documents. **Boundary audit:** run the repository-wide boundary audit Workflow (grep for the tripwire patterns of §3, check the invariant tests and the traceability guard) only (a) before G3, on the frozen pilot-1.0 release; (b) at the rct-1.0 freeze in the G4 window, so that a defect is found before the RCT application and not at G5; and (c) after G4, for each Kritisk-Studie release that changes participant-facing code. Its findings go into the next snapshot. An extra audit may be run at any time. The snapshot also records the check of every design-basis entry's "Revisit if" triggers and the entries still awaiting confirmation. The design-basis method and register are rendered to PDF/A for delivery to the controller (`regulatory/design-basis-method.md` §7; WP19-T17). Use the format of journalsystem `docs/regulatory-review-2026-08-06.md`.
- **Plan set after the G0 baseline tag** (plan §13): no whole-plan review rounds; plan changes go through change control PR by PR, with the reviews above.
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
| Sign the preliminary MDR position (by G1) and the qualification memo (by G2) (RDR-01) | Sponsor (PI + KI) | WP19 memo outline (about 4–6 pages) |
| Set `docs/regulatory/rdr-01-status.json` and record passed gates in `docs/gates.json` | Named human, with the memo reference or gate snapshot | — |
| Run the 7-point claims check on the gate documents at G2, at G3 if the pilot is registered, and at G4, and the claims-check SOP on other written texts the project issues (RDR-01 item 4; DBR-025) | PI, or the role the PI names (MK-15b) | WP19 memo §6 |
| Approve and sign the intended-purpose statement | Issuer (Q-02) + PI | WP19-T02 |
| Submit ethics applications and amendments; record decisions; send a copy of each approval to Afa within two months of the decision (Afa's general terms §5 f, SRC-APP-29) | PI | WP19 technical annex |
| Sign the DPA and study annex; name the hosting provider; decide 46elks's role (a controller in its operator role, as 46elks publicly states, or a processor under a DPA requested from 46elks; SRC-GUIDE-29) and conclude the 46elks contract on that role, keeping the protections of plan §7.8 (RDR-21 pt 2; Q-04) | Controller (authorised representative) + platform operator; KI's authorised representative decides who signs the 46elks contract (Q-22; recommended default: the processor, unless KI signs directly) | WP19 drafts |
| Approve the study DPIA (controller) | Controller (authorised representative); DPO consulted | WP19 input |
| Register the trial (registry ID) | PI | — |
| Generate the allocation sequence and hand it over sealed | List generator (PI-appointed, Q-11; a research-group member outside enrolment, eligibility, feedback, follow-up and analysis, or KTA supplying a list file only) | WP14 import tooling |
| Approve all participant-facing content and SMS templates (content freeze) | PI + clinicians | WP10 review export |
| Approve RDRs (sign-off column) | PI + platform operator; controller signatory (authorised representative) for RDR-11, -15, -18, -21 | Claude Code drafts; a per-gate signature page is proposed and held for the archive check in CHG-0001 (cut 48) |
| Gallringsbeslut and erasure decisions | Gallring: a recorded KI decision, that is a row of KI's dokumenthanteringsplan, the PI's signed KI form "Bevarande eller gallring av forskningsdata", or a särskilt gallringsbeslut for a type that no row covers, taken by the role KI's arkivansvarig names (SRC-LAW-29); erasure: controller (authorised representative); two-person approval in web-staff | WP15/WP16 tooling |
| Confirm whether a separate Afa beslutsbrev exists (for example in Afa's FoU portal) and file it if so; low priority (J-12); Klara's Intyg om samarbete is on file (SRC-APP-27) | PI | — |
| Merge `claude/kind-newton-x64czl` into `main` by PR before any WP branch is cut | Owner | WP00-T02b |
| Set the plan baseline tag `plan-baseline-g0` before G0 (plan §13) | Owner | WP00-T13; Claude Code prepares the baseline change set |
| Enable branch protection, set secrets, provision servers | Platform operator | WP01/WP02 runbooks |
| Production deploys, restore drills, logguppföljning, the production-host checks of the monthly security re-test (REQ-SEC-010) | Platform operator | WP05/WP20 runbooks; WP18-T03 checklist |
| Safety monitoring, feedback, referrals | Study clinicians | WP11/WP12 tooling |
| Send the KI archive question list and record the answers in the G0 pack §7 | KI's arkivansvarig answers; the PI sends the list for KI | WP19-T15 draft (`governance/frågor-till-KI-arkivansvarig.md`) |
| File KI's registeranmälan before processing starts (SRC-GUIDE-24 §4.1; SRC-GUIDE-27) | PI | WP19-T07 answers |
| Confirm the owner's age-range direction (16–25 with minors) for the forskningshuvudman at G0 | PI | progress.md decision log; plan Q-09 |
| Adopt a design-basis entry (DBR) for development and CI | Owner, by a dated owner direction in `progress.md` with the clause "Adopts: DBR-nnn", after the owner has adopted the method | Claude Code drafts the entry as `proposed` (design-basis-method §6) |
| Confirm a design-basis entry before it is used outside dev and CI, or ask for less or more | The role for each framework (design-basis-method §6): the authorised representative (GDPR, dataskyddslagen, secrecy and disclosure, a lenient practice, any other framework), the arkivansvarig (archives), the registrator (OSL 5 kap. registration), the PI under the recorded delegation (scope of the ethics approval), the role in the G0 pack §7 "Svarar" column (a plan §15 Q row), the issuer with the PI (MDR intended purpose). The DPO is consulted and never confirms. | Claude Code delivers the method, the register and the owner directions as PDF/A with each gate snapshot and presents them in the G0 pack (PU-13, §8) and the PI question sheet |
| Withdraw an adopted design-basis entry, or supersede a confirmed one | Owner (withdraw an adopted entry: "Withdraws: DBR-nnn (reason)"); a confirmed entry is superseded only once its replacement is confirmed by the same roles | Claude Code drafts the superseding entry |
| Re-check the active and due conditional rows of the regulatory watch list before each gate (cut rows are not re-checked), and every design-basis entry's revisit triggers and points of no return | Named human | WP19-T17 |

## 9. Starter prompt

Paste this prompt into a new Claude Code session in the study repository, with the WP number filled in. The WP's tasks, dependencies, RDRs and REQ rows are in `implementation-plan.md` §11; the prompt does not repeat them (design simplification cut 47).

> "Implement WP<NN> of `docs/implementation-plan.md` §11, starting at its first unchecked task. Follow `docs/claude-code-playbook.md` §2: read `docs/progress.md`, the WP section, every RDR it cites and its REQ rows first; work on a branch `<feat|fix|docs|chore>/afa-wp<NN>-<slug>` from an up-to-date `main`; write each failing test first, titled with the IDs it proves. Never fill in approval, VER, ethics, registry or signature fields, and never edit `docs/gates.json` or `docs/regulatory/rdr-01-status.json`. Any participant-facing text you write is a `[PLATSHÅLLARE]` placeholder (§7). Do not touch production or real participant data. Where a design simplification is held for the archive check (`docs/changes/CHG-0001.md`), build what the plan states. Stop and report per playbook §2.6 if a tripwire (§3) has no RDR that scopes it exactly, or if T19 applies; an unapproved RDR blocks only `implemented` and activation (§2.8)."

Names a session needs:

- **Roles.** Study roles in the capability matrix (WP06-T02, REQ-STU-003): `pi`, `study_clinician`, `research_coordinator`, `data_manager`, `randomisation_custodian`, `list_generator` (unblinded; receives the reconciliation report; no enrolment, eligibility, feedback, follow-up or analysis role), `trial_statistician` (blinded; never receives the list, the reconciliation report or the key file), `qualitative_researcher` (capability `interview.list` only), `registrator` (controller staff; capability `register.extract` only; only if Q-38 adopts it), `operator`, plus a read-only `monitor` role only if a monitoring plan names a monitor (the PI answers at G0; REQ-STU-003). Database roles: `owner_migrate` (LOGIN, migrate only), `app_public`, `app_staff`, `app_worker`, `app_export` (LOGIN); `pub_owner`, `alloc_owner`, `queue_owner`, `retention_owner` (NOLOGIN). `app_admin_cli` does not exist.
- **ADRs still to be written.** `docs/adr/2027-01-framework.md` (WP01-T07: Fastify major version and template engine) and `docs/adr/2027-02-key-custody.md` (WP02-T10: which process holds which key, per flow, accepted by 2027-02-19). Neither file exists yet. Cite them in inline code, never as Markdown links.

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
| 2026-12-11 | 0.8 | KI re-base (owner direction 2026-12-11, "Karolinska Institutet is forskningshuvudman"; Region Stockholm stays the medelsförvaltare named in the application). §4 archive check under KI (OD-9): KI's arkivansvarig answers in the CHG, including whether KI consults Riksarkivet (arkivförordningen 6 §), before the change is applied; the samråd with Regionarkivet and its tillstyrkan go; the readability check rests on RA-FS 2009:1 (SRC-LAW-25). §5: the PR template line to match. §8: the sponsor is the PI and KI; 46elks's role is for KI's authorised representative to decide (SRC-GUIDE-29; Q-04), with no processor role assumed; gallring by a recorded KI decision (SRC-LAW-29); the samråd and informationsredovisning rows are replaced by sending the KI archive question list (WP19-T15); a new row for KI's registeranmälan (PI). §9: WP16 archive formats as KI's arkivansvarig states them, the strict list until then; WP19 phase A covers the KI question list; WP20-T07 withdrawn. Binds to plan v0.10, matrix v0.11, RDRs v0.10, the intended-purpose statement v0.5, the ADR v1.4, the checklist v0.6 and the KI question list v0.1. |
| 2026-12-11 | 0.9 | KI re-base review (consistency review of the re-base). §4: RA-FS 2009:1 pinpoints for a migration or a hosting move (4 kap. 1, 9, 11 and 13 § andra stycket; 6 kap. 3 § for a new uppdrag). §8: the PI sends Afa a copy of each ethics approval within two months (Afa's general terms §5 f, SRC-APP-29); who signs the 46elks contract is for KI's authorised representative, recommended default the processor; the Klara Intyg row is replaced by confirming a separate Afa beslutsbrev, if any (J-12). Binds to plan v0.11, matrix v0.12, RDRs v0.11, the method v0.4 (Binds-to corrected from v0.2), the intended-purpose statement v0.6, the ADR v1.5, the checklist v0.7 and the KI question list v0.2. |
| 2026-12-11 | 0.10 | Design simplification cuts applied (owner direction 2026-12-11, decisions 1–4, "Approve all 77"). Header: in-document versions end at the G0 baseline tag and the Binds-to line is dropped; §2 step 5 bumps the version and adds a history row only for a document that is signed, submitted or delivered to the controller (cut 49). REQ status is derived from evidence (OD-1; cut 12): §2 step 4e and step 5, §2.8, §2.9 and the PR template's Docs line. §4: the emergency re-validation runs the time-travel simulation in CI on the new image (cut 33), and a Kritisk-Studie change adds a `CHANGELOG.md` entry instead of a release-notes entry (cut 27). §5: lockfile-diff checkbox (cut 62). §6: a one-page gate snapshot with the `pnpm trace:report` output, and the repository-wide boundary audit only before G3, at the rct-1.0 freeze and for each Kritisk-Studie release after G4 (cut 19); no whole-plan review rounds after the G0 baseline tag (cut 18). §8: the MDR memo outline of about 4–6 pages (cut 20), the 7-point claims check (cut 68; DBR-025), the list generator (cut 13), the plan baseline tag (cut 18), the production-host checks of the monthly security re-test (cut 15), and the re-check of the active and due conditional watch rows only (cut 5); the per-gate signature page of cut 48 is held for the archive check (CHG-0001). §9: one generic starter prompt replaces the 21 per-WP prompts (cut 47); each prompt was compared with its WP in plan §11 and no instruction needed moving. The per-WP prompt edits of cuts 3, 8, 13, 15, 23, 27, 31, 32, 33, 35, 38, 41, 46, 50, 59, 62, 63, 65, 75 and 76 lapse with the table, and the hold notes those prompts would have carried for the held cuts 7 and 22 become one sentence of the new prompt: where a simplification is held for the archive check (CHG-0001), build what the plan states. The roles list names `list_generator` (cut 13) and adds a read-only `monitor` role only if a monitoring plan names one (cut 75). No [ATT FYLLA I] or signature field filled. |
