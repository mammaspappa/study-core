# ADR 2026-12-10 — The study runs on a separate, purpose-built study system

**Version:** 1.7
**Status:** Accepted by the owner on 2026-12-10, through the decision questions in the planning session. PI acknowledgement is pending (G0).
**Decision date:** 2026-12-10
**Related:** `implementation-plan.md` §7–§11; `intended-purpose-statement.md` v0.7; RDR-02, RDR-19, RDR-22; evidence in `evidence/2026-12-09-architecture-options/` (six advocate cases, four judges, critic) and `evidence/2026-12-09-design-panel/`.

## Context

The approved application (Dnr 20260248) needs a login-free SMS system. That system must run a 28-day daily checklist, clinician feedback, questionnaires up to 12 months, randomisation, and a research export. It must do so without crossing the MDR boundary, under Swedish research-ethics, GDPR, archive and accessibility law. The application refers to infrastructure "utvecklad tillsammans med vårdgivaren Klara Psykiatri" whose stability "interna tester har verifierat". The owner confirmed on 2026-12-10 that this means **journalsystem**, which sends SMS and forms at Klara Psykiatri.

The first plan assumed the study would run on Egenvård, the owner's research-oriented delivery platform. The read-only mapping found Egenvård dormant since 2026-04 with red CI and 40 baseline defects (`traceability-matrix.md` §5). The owner then asked for the architecture review to be scoped broadly, including other programming languages.

## Options considered

Six options were each argued as strongly as possible by an advocate and scored by four judges: regulatory, trial integrity, engineering/operations, delivery. A critic then reviewed the outcome.

| Option | Stack | Outcome |
|---|---|---|
| A1 Extend Egenvård in place | TypeScript, Next.js 16, Prisma | **Rejected.** Ranked last or near last by every judge. Reasons: 40 inherited defects on the study path; Next.js React Server Components on the login-free public surface for about 30 months (critical unauthenticated RCEs Dec 2025 and Oct 2026; RSC/Server Actions cannot be switched off by configuration); about 49k lines of unrelated multi-customer code in a trial-critical system; the study would have to amend Egenvård's own non-MDR declaration. |
| A2 Egenvård shell + Go study-core service | Go + TypeScript | **Rejected as specified.** Three toolchains for post-project maintenance; tokens readable only with JavaScript. Its boundary ideas are grafted in (derived tokens, per-process roles). |
| A3 Greenfield minimal system | Python 3.14 / Django 6.2 LTS (compared with Phoenix, Go+htmx, Rails, .NET, slim TS) | **Not kept ready** (cut 58 of the design simplification analysis, owner direction 2026-12-11). Same architecture as the decision, in Python; it was the formal alternative if Klara Psykiatri's named maintainer required Python in writing by 2027-01-31. If that happens, the owner re-plans; no Django variant is maintained in advance. |
| A4 REDCap hybrid | REDCap + small SMS service | **Rejected.** Participant-facing REDCap surveys do not meet WCAG 2.1 AA. It would mean two systems of record, and it depends on institutional API and firewall permissions. Written questions to the KI and Karolinska REDCap teams are drafted but not sent by default (owner direction 2026-12-11, cut 71 of the design simplification analysis; the PI decides, Q-28); REDCap matters mainly if this ADR's G0 trigger fires. |
| A5 Fork of journalsystem | TypeScript, Next.js | **Rejected.** It would need deletion of 35–50% of a 107k-line patient-record system whose own risk file (`docs/risk-form-scoring.md` §9) says scoring with interpretation labels *may* qualify as MDSW and, if so, would probably be rule 11 class IIa; no formal qualification has been made. It also inherits the Next.js public surface and fire-and-forget audit. |
| A6 Database-centric | PostgreSQL 18 + thin layer | **Adopted in "lite" form.** The database enforces invariants, ledgers and privileges. The full PL/pgSQL state machine is rejected because the maintainer skill is scarce. |

The critic listed options no advocate examined. Each is recorded here as rejected or deferred, with the reason:

| Option | Why not (now) |
|---|---|
| 1177 Stöd och behandling (Inera) | Programme content is owned by the regions; the platform is "delvis förenlig" with WCAG 2.1 AA; it does not support the trial's randomisation, export and protocol schedule; onboarding is a regional decision. |
| formr / m-Path / other research frameworks | Not designed for Swedish SMS providers or BankID; their R/OpenCPU or app-based delivery adds dependencies and sub-processors; no Swedish archive/OSL fit. |
| Managed EU PaaS / DBaaS (Scalingo, Aiven, UpCloud, Elastx) | **Dropped** (cut 58 of the design simplification analysis, owner direction 2026-12-11): the self-managed VM with the ported journalsystem chain is the hosting form; the role, grant and SECURITY DEFINER model of RDR-19 is a known friction point on managed database services. |
| Institutional randomisation (Karolinska Trial Alliance / ALEA) | **Deferred.** In-system concealed allocation from an independent list (RDR-14) is a central-computer type of mechanism; its sequence generation, concealment and access can be reported under CONSORT 2025 items 17a–19 (SRC-GUIDE-05, EXT). Using KTA instead would add a second system on the allocation path. KTA is asked only for a list file, as the list generator, if no independent person in the research group can take that role (Q-11; Q-28's KTA part is folded into Q-11); allocation in KTA's own tool is not proposed (I-07). |
| SMS-reply checklist ("J N J") | It would remove the web path but drop item codes, versioned content, accessibility and the crisis block, and inbound bodies would be stored at the provider. Rejected. |
| Concierge pilot (semi-manual pilot, build only for the RCT) | Rejected. The application states the pilot is run "för att verifiera den tekniska stabiliteten" (SRC-APP-17), so the pilot must run on the system the RCT will use. |
| Managed BankID consent signing (Scrive / Idura Signatures) | **Deferred.** It is the fallback if the ethics decision demands BankID-level consent evidence (RDR-12). It adds a sub-processor, and not every 16–17-year-old has BankID. If it is ever introduced, the signed document is a final PDF/A-2 before signing, signed under PAdES, validated before handover and never converted afterwards (archive handling per KI's arkivansvarig; JF-21 e). |
| KI-hosted or KI-approved infrastructure (SRC-GUIDE-24 §5, §6.2; SRC-GUIDE-27; SRC-GUIDE-28) | **Kept open.** KI's rules require personal data to be stored only in KI-approved systems ("Personuppgifter i forskning", SRC-GUIDE-27, EXT) and sensitive information only in systems approved for the purpose (Anvisningar 1-143/2025 §2.2, SRC-GUIDE-28, EXT). KI tells researchers to use a KI-approved system for research data (page "Skapa, samla in och lagra forskningsdata", SRC-GUIDE-28) and requires research documentation in approved systems (SRC-GUIDE-24 §5, EXT); its guidelines call approved storage important (§6.2). So the processor-hosted system needs KI's approval at G0 in any case. KI hosting becomes the preferred hosting if KI requires it, which would also remove the LOU question for the processor (Q-03, Q-04). |
| C#/.NET (Razor Pages) | Comparable to Django, but .NET 10 LTS ends 2028-11 (UNVERIFIED), which forces an upgrade during follow-up. There is also no reuse. |

## Decision

1. **The study runs on a separate, purpose-built study system (working name "Study Core").** This one system is the record for both the pilot and the RCT. Egenvård and journalsystem are **code and document donors only**. Neither runs in the study path. Egenvård's intended-use declaration v2.2 is **not** amended. The study system gets its own intended-purpose statement (`intended-purpose-statement.md`).
2. **Language: TypeScript** (owner's choice, 2026-12-10).
   - Runtime: Node 26 LTS for the pilot; Node 27 LTS from the pilot→RCT boundary (G4). There are no major runtime upgrades after G5, except a security- or EOL-forced upgrade under the plan's §13 emergency path. If Node 27 LTS plus validation cannot complete before the rct-1.0 freeze (2027-12-15), the system stays on Node 26, and a CHG plans for Node 26 EOL (2029-04-30). Node 27's EOL of April 2030 comes from the Node.js schedule, which is marked "not final" (UNVERIFIED).
   - Libraries: Fastify (5 or 6, per the WP01-T07 framework ADR, `docs/adr/2027-01-framework.md`) with auto-escaping server-side templates; Kysely; plain numbered SQL migrations run with `ON_ERROR_STOP`; zod; otplib; jose only if the deferred BankID port is triggered (plan §7.4; cut 31 of the design simplification analysis).
   - At most about 25 direct runtime dependencies. pnpm 11 with `minimumReleaseAge` and an `allowBuilds` allowlist.
   - **No Next.js, React Server Components, Server Actions or Prisma** on any path.
   - SQL is the second language, used only for schema, roles, constraints, triggers, views and a few narrow functions.
3. **Database: PostgreSQL 18, "A6-lite".**
   - One LOGIN role per process. The participant role may only EXECUTE a small set of functions. No app role has DELETE.
   - Append-only triggers, including statement-level TRUNCATE, on: audit, consent, state transitions, answers, delivery events, content releases, allocations, withdrawals, deviations and safety records.
   - A hash-chained audit, written in the same transaction as the action, so it fails closed.
   - Ethics- and registration-gate triggers.
   - Allocation through a SECURITY DEFINER function owned by a NOLOGIN role.
   - Worker and review-queue paths built as views and SECURITY DEFINER SQL functions owned by the NOLOGIN `queue_owner`, which has no SELECT on answer or free-text tables, so its privileges constrain them (RDR-19 pt 5). The transitive `pg_depend` test (I-05, `db/tests/value-opacity.sql`) proves the "never decides on answer values" property for database objects only; TypeScript consumers are covered by route, sort-parameter and template-context tests.
   - Participant state transitions live in **one TypeScript module**, one transaction per transition.
4. **Processes**, one OCI image per release tag:
   - `web-participant`: neutral host; pages work without JavaScript.
   - `web-staff`: separate host; MFA mandatory.
   - `worker`: one worker, which takes a session advisory lock at start and refuses to run beside a second; no inbound port; sole holder of the 46elks credentials.
   - `studyctl`: CLI for content import, allocation import, export, key file, audit-chain verification and controller-decided erasure.

   These run under Docker Compose with Caddy on a named Swedish IaaS VM, plus a staging twin with synthetic data only.
5. **Repository: a new private repository** (owner's choice, 2026-12-10; working name `study-core`). The plan documents move there. Egenvård keeps a pointer.
   - The integration could not create the repository (HTTP 403, "Resource not accessible by integration"), so the owner creates it (WP00-T01).

## Legal and regulatory reasoning

- A small, separately versioned system keeps the regulatory surface equal to the study's functions. Every function can be walked through MDCG 2019-11 rev.1 individually (RDR-02). That surface can also be brought under IEC 62304 / ISO 14971 practice if the sponsor's memo ever concludes MDSW (RDR-01). A large multi-purpose platform could not.
- **Honest limit.** A system built for one intervention cannot claim to be a neutral, general-purpose courier. Läkemedelsverket notes that context can qualify a data-collection tool (SRC-GUIDE-02 #3). The study system's own non-device position therefore rests on two things:
  - its functions being storage, communication and simple search of raw individual data (step 3);
  - the sponsor's qualification of the intervention (RDR-01).

  If the intervention is MDSW, the study system is very likely part of the investigational device, and the stop condition applies.
- Keeping Egenvård out of the study path means its commercial non-MDR declaration is not re-litigated by a research protocol, and vice versa.

## What did NOT change

- The regulatory decisions RDR-01 and RDR-03 … RDR-18, RDR-20 and RDR-21. They were written system-agnostically; the 2026-12-10 review renamed a few donor model names in their invariants to study-schema objects.
- The requirement areas, gates G0–G7, the change classes and the open questions.

## Consequences

- Egenvård does not become the research-segment reference case for this study. That is the commercial cost the owner accepted on 2026-12-10.
- The baseline-defect register (BL-01…BL-41; BL-41 added by the 2026-12-10 review) changes role. It is now a **do-not-repeat specification**: each defect maps to a requirement that prevents it in the study system (`traceability-matrix.md` §5).
- About 25 owner-supervised weeks are needed to pilot readiness, plus 6–8 weeks for the RCT increment, at roughly 0.8 FTE of owner time from January to June 2027 (Q-22). UAT readiness is planned around 2027-06-30 (P50) and production readiness for G3 by early August 2027 (P85). Randomisation, the public interest page and the long follow-up windows are deferred past the pilot. The pilot therefore serves as validation evidence for pilot paths only. RCT-only paths are covered by the RCT UAT on staging before G5, which is also their staging OQ and the G5 walkthrough, and by the time-travel run (plan WP18-T01, T08; a risk-based validation plan of five pages or fewer). Any timepoint the pilot protocol includes ships in pilot-1.0 (Q-12).
- Klara Psykiatri must name a maintainer and a deputy, at least one of whom is not the owner, and accept the TypeScript + PostgreSQL stack in writing by 2027-01-31 (Q-03, Q-23). If the statement names no one besides the owner, the single-maintainer risk is stated in the G0 pack (KP-02).
- The ethics system descriptions and any information to the funder must describe the system as it actually is: a new system reusing journalsystem components. That is RDR-22.
- With Karolinska Institutet as forskningshuvudman (owner direction 2026-12-11; KI confirms at G0, Q-02), KI makes sure, before it procures or takes the system into operation, that the system allows records to be transferred to other systems and gallrade (arkivförordningen 19 a §; SRC-LAW-05, EXT). The system exports everything in the formats KI states throughout its life, and every change to storage, records routines, retention, archive format, the huvudman or the operating arrangement passes the archive check, answered by KI's arkivansvarig in its CHG (OD-9; plan §6, §13; RDR-18).

## Kill criteria and revisit triggers

| When | Trigger | Action |
|---|---|---|
| 2027-01-31 | Klara Psykiatri's maintainer refuses TypeScript in writing | The owner re-plans before WP02 starts; no pre-approved Django variant is kept (cut 58 of the design simplification analysis, owner direction 2026-12-11) |
| 2027-02-19 | Dispatcher and database-privilege spike not green: two-worker race, crash-after-accept, DST properties for 2027-03-28 and 2027-10-31, catalogue privilege tests | Cut the database layer to constraints, ledgers and privileges only; re-plan dispatch |
| 2027-03-31 | Golden path (staff-entered prospect → call → consent link → screening/T0 → human eligibility → 28 sends to the fake provider across a DST date → checklist submit → checklist shown in the feedback composer → feedback → STOPP cancelling all sends and reaching the review queue) not green, where green means both parts pass: the 28 sends across a DST date in the CI simulation inside the release's built image (REQ-SCH-015), and the rest on staging in real time on backdated seeds plus a short real-time run across the 2027-03-28 DST switch (owner direction 2026-12-11, decision (a); dated M1 slices in plan §11 keep this path reachable) | Cut to pilot-minimum scope (e.g. export polish) |
| 2027-07-30 | System not production-ready | Pilot-minimum scope; long follow-up windows and randomisation move to the RCT stream; a timepoint the pilot protocol includes is never deferred (Q-12) |
| any time | Sponsor memo concludes MDSW (RC-27) | STOP; re-plan: the RCT, and possibly the pilot, becomes a clinical investigation under MDR Chapter VI; the route is analysed at re-baseline (RC-27) |
| G0 | The controller requires KI hosting or a mandated platform, or KI does not approve the processor-hosted system for storing research data (SRC-GUIDE-24 §6.2) | Re-plan hosting; REDCap (staff-side only) if mandated |
| any time | npm supply-chain incident in the thin layer's dependencies | Consider a Go thin layer over the same database contract (A2-style) |

## Sources

`evidence/2026-12-09-architecture-options/` (all six cases, `judges-and-critic.md`), `evidence/2026-12-09-design-panel/`, `evidence/2026-12-09-codebase-mapping/`, `evidence/source-documents/`.

## History

| Date | Version | Change |
|---|---|---|
| 2026-12-10 | 1.0 | Decision recorded after the broad architecture review and the owner's answers |
| 2026-12-10 | 1.1 | Corrections after review: journalsystem risk-file wording (A5); runtime fallback and the Fastify ADR; Django switch before WP02; M1 slices; pilot PQ scope; append-only list; BL register range; Decision 3 queue-path bullet aligned with RDR-19 pt 5 (SECURITY DEFINER, `queue_owner`, database objects only); decision unchanged |
| 2026-12-10 | 1.2 | Round 3: neutral MDR route in the MDSW kill trigger; utlån and the samråd with Regionarkivet as hosting triggers; archive note on BankID signing; consequences of the Region Stockholm archive rules |
| 2026-12-10 | 1.3 | Citation check round 4: CONSORT 2025 gives reporting items, not design rules (p. 6), so in-system allocation is described as reportable under items 17a–19 rather than as meeting CONSORT |
| 2026-12-11 | 1.4 | KI re-base (owner direction 2026-12-11, "Karolinska Institutet is forskningshuvudman"): the BankID signing archive note goes to KI's arkivansvarig (JF-21 e); the hosting option reads KI-hosted or KI-approved (SRC-GUIDE-24 §6.2); the archive consequence cites arkivförordningen 19 a § and the archive check under KI (OD-9); the G0 hosting trigger drops the utlån limb and adds KI's approval of the system. The decision and the owner's choices are unchanged |
| 2026-12-11 | 1.5 | KI re-base review: the KI-hosted option cites KI's storage rules where they are stated (SRC-GUIDE-27; SRC-GUIDE-28, Anvisningar §2.2; SRC-GUIDE-24 §5), with §6.2 calling approved storage important rather than requiring it; Related cites the intended-purpose statement v0.6. The decision and the owner's choices are unchanged |
| 2026-12-11 | 1.6 | Design simplification cuts 13, 21, 23, 31, 32, 54, 58 and 71 applied (owner direction 2026-12-11, decisions 1–4, "Approve all 77"). Cut 54: on the M1 golden path the checklist is read in the feedback composer, and the review queue is reached through the STOPP message. Cuts 31 and 58: the Django variant (A3) is no longer kept ready, so a written refusal of TypeScript means the owner re-plans before WP02 (the trigger is unchanged); the managed EU PaaS/DBaaS option is dropped; Klara Psykiatri names a maintainer and a deputy, at least one of whom is not the owner; the M1 cut example drops BankID; jose is listed only for the deferred BankID port. Cut 13: KTA is asked only for a list file, as list generator, if no independent person in the research group can take that role (Q-11). Cut 71: the REDCap questions are drafted but not sent by default; the PI decides (Q-28). Cut 23: one worker that takes a session advisory lock instead of a single leader. Cut 21: on an MDSW conclusion the route is analysed at re-baseline (RC-27). Cut 32: RCT-only paths are covered by the RCT UAT on staging and the time-travel run. Related cites the intended-purpose statement v0.7. The decision and the owner's choices are unchanged |
| 2026-12-11 | 1.7 | Owner decision (a) of the walk-through after the cut change set (owner direction 2026-12-11, decisions (a)–(h)). Kill-criteria row 2027-03-31: "green" means that both parts pass: the 28 sends across a DST date in the CI simulation inside the release's built image (REQ-SCH-015), and the rest of the golden path on staging, in real time on backdated seeds, plus a short real-time run across the 2027-03-28 DST switch. No image gets a clock offset (cut 33). The decision and the owner's choices are unchanged |
