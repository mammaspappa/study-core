# Implementation plan — study system for Afa Försäkring Dnr 20260248

**Version:** 0.3 (DRAFT)
**Date:** 2026-12-09
**Status:** Proposed. Not yet approved by the PI or the platform operator.
**Owner:** Platform operator (Q-03). Approved by the PI on behalf of the forskningshuvudman.
**Implements:** the system part of the approved Afa application Dnr 20260248 (`evidence/source-documents/afa-ansokan-dnr-20260248.pdf`) and its study design (`evidence/source-documents/studiedesign-rct.pdf`).
**Companion documents:** `traceability-matrix.md` (SRC → RC → REQ → RDR → WP → verification; baseline defects), `regulatory-decision-records.md` (RDR-01 … RDR-21), `claude-code-playbook.md` (how Claude Code executes this plan), `progress.md` (living status).

> **For Claude Code sessions.** Read `progress.md` first, then the WP section here, then the RDRs and REQ rows it cites. Follow `claude-code-playbook.md` §2 (session protocol) and §3 (stop conditions). Never fill in approval, verification (VER) or ethics fields. Those are for humans only.

---

## 1. Purpose and scope

This plan covers the **system** used in the study:

- the software and its configuration;
- the environments it runs in and how they are operated;
- the regulatory records that keep that system inside its boundaries.

**In scope:**

- recruitment entry for the pilot and the RCT;
- information, consent and eligibility;
- randomisation;
- daily SMS with the login-free checklist;
- clinician feedback;
- safety review support;
- follow-up questionnaires;
- withdrawal;
- research export and archive handover;
- operations from 2027-01 to decommissioning after 2030-01-01.

**Out of scope.** The plan supports these and supplies their system descriptions, but does not perform them:

- the research protocol and statistical analysis plan;
- the ethics applications themselves;
- focus groups and qualitative interviews (no platform data is involved);
- statistical analysis;
- publication;
- recruitment campaigns;
- the sponsor's clinical routines.

**Non-goal:** any clinical function in the platform. The platform stays the courier and filing cabinet (CLAUDE.md; IUD v2.2). Each place where the study design touches that boundary has a regulatory decision record (RDR).

## 2. Starting point (2026-12-09)

**The study** (SRC-APP-10 … -21, SRC-FLOW-01):

- **Population:** retail employees aged 16–25 with elevated stress and sleep problems.
- **Phase 1:** a focus group, then a pilot with about 20 participants.
- **Phase 2:** an RCT with 160 participants, randomised 1:1. One arm gets the 4-week SMS programme; the other is a wait-list that gets the programme after the 4-week measurement.
- **Programme content:** daily SMS links to a checklist covering recovery, sleep (CBT-I principles) and a personal goal. A clinician sends feedback twice a week.
- **Questionnaires:** T0, 4 weeks, 3 months, 6 months and 12 months.
- **Ethics:** three ethics applications are budgeted; none is decided yet (SRC-APP-08).
- **Timing:** project period 2027-01-01 → 2030-01-01. Etikprövningslagen changes on 2027-07-01 (SFS 2026:1229).

**The systems that exist today.**

- **journalsystem** (`mammaspappa/journalsystem`, active until 2026-09). Its SMS and form-sending functions, used at Klara Psykiatri, are the "färdig och säker it-infrastruktur" and "interna tester" the application refers to (SRC-APP-22/23; confirmed by the owner 2026-12-10). It is a PDL journal system. It carries interpretive features (score labels, trends, AI suggestions), and its own risk file says scoring is "sannolikt regel 11, klass IIa". The architecture review therefore rejected running the study on a fork of it.
- **Egenvård** (`mammaspappa/egenvard`) is the owner's research-oriented delivery platform. It has the right primitives (hashed SMS tokens, a 46elks client, encrypted responses, an append-only consent record, an immutable audit log, the clinician Veckoöversikt) and the right regulatory framing. However, it has been dormant since 2026-04-16 and its CI has never been green. It carries 40 baseline defects (`traceability-matrix.md` §5), including:
  - RLS inert in production;
  - delivered content that cannot be reconstructed;
  - SMS dispatch that is not concurrency-safe;
  - inbound replies discarded;
  - a safety-relevant queue capped at 50 items;
  - retention jobs that would destroy adherence evidence.

**Decision (2026-12-10, owner).** The study runs on a **separate, purpose-built study system**: TypeScript/Fastify over PostgreSQL 18 with database-enforced invariants, in a new private repository. Egenvård and journalsystem are code and document donors only. The hardened journalsystem components (46elks webhook and client, BankID via Idura, trusted-IP handling, timeouts, the backup/PITR/watchdog chain, CI and change-control patterns) are ported as code. This means the "interna tester" behind the SMS infrastructure carry over as tested modules, not as the running system. See `adr/2026-12-10-study-system-architecture.md` and RDR-22.

**Evidence base:**

- `evidence/2026-12-09-codebase-mapping/` (ten read-only mapping reports)
- `evidence/2026-12-09-design-panel/` (three independent designs plus two judges, decisions D1–D14)
- `evidence/2026-12-09-architecture-options/` (six architecture options including other languages, four judges, a critic)

## 3. Roles and responsibilities

Assumptions in *italics* are open questions (§15) until confirmed in writing at G0.

| Role | Holder | Responsibilities in this plan |
|---|---|---|
| Forskningshuvudman and GDPR controller | *Region Stockholm (SLSO / Centrum för psykiatriforskning); KI if the research is carried out in KI's activity, and Art. 26 if both (Q-02)* | Ethics applications; sponsor MDR qualification (RDR-01); study DPIA (DPO consulted); privacy notices; gallringsbeslut and archive; OSL/TF/Art. 15 handling; approval of RDRs and change records |
| PI | Martin Kraepelien | Protocol; content approval; delegations (maturity, eligibility, feedback); ändringsansökan assessments; safety SOP; signs RDRs for the forskningshuvudman |
| Platform operator and processor | *Klara Psykiatri AB, named from day 1 (Q-03)* | Runs the instance under an Art. 28 DPA plus a study annex; holds no study role; post-project maintenance of code, not data |
| Sub-processors | *Hosting, backup storage, 46elks (Q-04)* | Named in the DPA and Art. 30 before G0/G3 |
| Study clinicians | PI-appointed, legitimation recorded | Feedback, review queue, safety contacts and referrals per SOP. *Capacity (research staff vs care staff of a vårdgivare) to be fixed in writing (Q-08)* |
| Research coordinator / data manager | PI-appointed | Prospects, calls, consent links, arm-masked follow-up lists, exports (two-person rules) |
| Independent statistician | PI-appointed, with no enrolment, feedback or follow-up role | Allocation list, randomisation plan, blinded analysis, reconciliation |
| Implementer | Claude Code sessions under the owner's supervision | Code, tests, CI, document drafts and trace upkeep, following the playbook; never production, real data or approvals |

## 4. Regulatory position in one page

1. **The study system has its own intended purpose:** delivery, storage and audit of study data (`intended-purpose-statement.md`). Egenvård's IUD v2.2 is untouched. Every function is argued as storage, communication or simple search of individual raw data (MDCG 2019-11 rev.1 step 3, EXT). This follows the Läkemedelsverket reply: showing individual answers "utan att på något sätt behandla denna data" can be decisive (SRC-GUIDE-02). Where a function computes something, the computation is administrative and never about health: schedule times, CONSORT counts, or one bare eligibility sum shown to one reviewer. See RDR-02, RDR-08.
2. **The intervention's intended purpose belongs to the sponsor.** The sponsor signs an MDR qualification memo before the pilot application (G2). If it concludes MDSW, the plan stops and is re-baselined onto the MDR Art. 82 / lag (2021:600) tillstånd route (RDR-01, RC-27). **Honest limit:** a system built for one intervention cannot claim to be a neutral, general-purpose courier. Läkemedelsverket notes that context can qualify a data-collection tool (SRC-GUIDE-02 #3). If the intervention is MDSW, the study system is very likely part of the investigational device.
3. **Things the platform never does:**
   - interpret responses;
   - show participants aggregates of their own data;
   - send anything whose sending depends on what or whether a participant answered;
   - draft clinical text.

   The exceptions are content-independent acknowledgements (STOPP confirmation, inbound receipt), recorded in the study system's intended-purpose statement. See RDR-03, -04, -06, -07, -09.
4. **Clinician monitoring is a human routine** that the platform supports with a complete, content-blind review queue. The platform does not monitor anyone (RDR-10). Clinical assessments and referrals are documented in a vårdgivare's own journal, pending a legal opinion (RDR-11).
5. **Research ethics are enforced in code, not only on paper:**
   - no enrolment without a PI-verified approval covering the shown texts;
   - no RCT consent without a registry ID;
   - no activation of a release that needs an ändringsansökan until the amendment is recorded.

   See RDR-12, REQ-GOV-001…005.
6. **GDPR.** The legal basis is Art. 6(1)(e) + 9(2)(j) + 89(1); research consent is an ethical requirement, not the legal basis. Other commitments:
   - data minimisation before consent;
   - pseudonymised exports with day offsets;
   - no individual data to employers, unions or the funder (Afa is owned by the labour-market parties);
   - archive handover instead of auto-deletion (RDR-12, -15, -18, -21).
7. **Every legal citation in this plan set has a verification status.** None is verified against primary text yet, because the planning session could not reach riksdagen.se, lagen.nu or eur-lex. A gate cannot pass while it relies on an unverified source (REQ-DOC-005).

## 5. Study → system mapping

| Study element (source) | System capability | RDR | Primary WP |
|---|---|---|---|
| Ethics approval before each sub-study (SRC-APP-01) | Ethics-approval records with two-person verification; hard enrolment gates | RDR-12 | WP07 |
| Informed consent after written + oral information; withdraw any time (SRC-APP-02) | Oral-information record, versioned texts, per-scope consent ledger, three withdrawal channels | RDR-12, RDR-15 | WP08, WP15 |
| 16–25-year-olds incl. minors (SRC-APP-10) | Age from date of birth, maturity assessment, exclusion or guardian path per approval | RDR-13 | WP08 |
| Recruitment via industry channels; social media for the RCT (SRC-APP-20) | Staff-entered prospects (pilot); static interest page with no SMS and no trackers (RCT) | RDR-12 | WP08 |
| Randomisation 1:1 to programme or wait-list (SRC-APP-18, SRC-FLOW-01) | Imported independent list, grant-based concealment in `alloc.slot`, reveal within eligibility confirmation | RDR-14 | WP14 |
| Daily SMS with unique links for registration (SRC-APP-15) | Plans materialised in advance, at-most-once dispatch, per-row tokens, quiet hours | RDR-03 | WP03, WP09 |
| Three focus areas incl. CBT-I principles and personal goal (SRC-APP-14) | Daily checklist with stable item codes; no sleep parameters; catalogue goal echo | RDR-16, RDR-17 | WP10 |
| Content, tone and timing co-created (SRC-APP-16) | Content as code, co-design log, releases frozen per phase | RDR-06 | WP10 |
| Clinician feedback via SMS twice a week (SRC-APP-15) | Click-to-send composer, neutral SMS plus read link, protocol-calendar worklist, arm guard | RDR-05 | WP11 |
| Clinician monitors data; routine to catch and refer deterioration (SRC-APP-06) | Complete content-blind review queue, inbound SMS storage plus receipt, coded safety records, SOP | RDR-04, RDR-10, RDR-11 | WP12 |
| Questionnaires at start, 4 weeks, 3/6/12 months; ISI etc. (SRC-APP-21) | Capture-only instruments, windows, arm-masked human-confirmed re-sends | RDR-08, RDR-09, RDR-20 | WP13 |
| Wait-list gets the programme after the main measurement (SRC-APP-18) | Crossover fixed at allocation, clinician hold with deviation | RDR-03 | WP09 |
| Feasibility >70 % (SRC-APP-13) | Raw delivery/open/submit events exported; computed offline | RDR-18 | WP16 |
| LMM, ITT, sex-specific analyses (SRC-APP-09, -21) | Long-format pseudonymised export, codebook, blinded set, locks | RDR-18 | WP16 |
| No individual data to employers or unions (SRC-APP-03) | No such role or export; no workplace identifiers; offline aggregates with suppression | RDR-18 | WP06, WP16 |
| Tokens, GDPR, EU servers (SRC-APP-07) | Neutral domains, Swedish hosting, EU Object Lock backups, named sub-processors | RDR-21 | WP02, WP05 |
| Klara Psykiatri maintains the system after the project (SRC-APP-23, -24) | Processor role, code handover, data archived and deleted | RDR-21 | WP20 |

## 6. Gates and timeline

All dates are targets, and ethics processing times are unverified. At each gate, a dated review snapshot (`reviews/gate-GN-YYYY-MM-DD.md`) and a human-review checklist are produced. A gate cannot pass while a requirement or document it relies on cites an EXT source that no named human has verified.

| Gate | Target | Entry criteria (summary) |
|---|---|---|
| **G0** Roles and regulatory go | 2027-01-31 | Roles memo signed (forskningshuvudman, controller, single processor, sub-processors, hosting chosen). Ethics-application split and dates agreed (Q-01). Legal opinions commissioned (journal duty, OSL outsourcing, referral disclosure, orosanmälan). Sponsor MDR memo drafted. Architecture ADR approved. Dev host taken off the internet. |
| **G1** Engineering foundation | 2027-02-15 | CI green on a single lockfile with a blocking audit (no critical/high). Branch protection with enforce_admins. Trace, boundary and freeze guards live. No study feature merged before G1. |
| **G2** Pilot ethics application | 2027-03-31 | Sponsor MDR memo signed; an MDSW conclusion means STOP. Intended-purpose statement drafted and reviewed. System description v1.0 PI-approved and tagged, with every cited source verified. Primary-outcome definition settled (RDR-20). Draft adult and youth information texts. Instrument licences confirmed. **Kritisk-Studie change control starts.** |
| G2b Focus group | after its approval | Approval recorded. No participant data on the platform. Co-design log ready. |
| **G3** Pilot go-live | 2027-08-16 … 09-01 (not July) | Pilot approval recorded and PI-verified for the exact texts and release. DPA, annex, hosting and 46elks DPA signed. Controller DPIA signed. Intended-purpose statement approved. Art. 30 input, DPA and annex, adult and youth notices published. Journal-duty opinion received; RDR-11 approved. All pre-pilot BL items closed with tests. PITR drills on staging and prod. Monitoring and dead-man switch live. WCAG audit passed and statement published. Safety SOP signed. MFA enrolled. pilot-1.0 frozen. OQ/UAT signed. Pilot registered (recommended). |
| **G4** RCT application and freeze | 2027-10-01 … 12-15 | RCT application filed during the pilot under SFS 2026:1229 (EPL 16–18 §§ re-verified). Pilot technical validation report. rct-1.0 candidate with CHG and ändringsansökan assessments. Statistician's randomisation plan. System description v2.0. SAP estimands incl. post-crossover handling. Archive format agreed. |
| **G5** RCT go-live | 2028-01-17 … 02-15 (latest 2028-03-31) | RCT approval and amendments verified. Trial registered, and the registry-ID gate active. Allocation list hash in the TMF, staging OQ, two-person activation. rct-1.0 and app tag frozen. Pen-test highs closed. Load test, time-travel/DST suite and second restore drill passed. Export validated on pilot data. DPIA re-checked. |
| **GC** Change control | standing from G2 | Every PR carries its class and IDs. Kritisk-Studie changes need the PI's written ändringsansökan assessment, and code blocks activation until any amendment is recorded. CONSORT item-10 change log. |
| **G6** Enrolment closed and T1 lock | ≈2028-09 … 11 | Last allocation logged. Reconciliation done. T1 lock export and hashed dump. Deviations assessed. The single runtime-upgrade window (Q4 2028) is used only while no participant is in an active programme. |
| **G7** Final lock, archive, decommission | lock ≤ 2029-11-15; handover ≤ 2029-12-15 | Last T4 window closed. Review items and DSRs closed. Final export, key file and archive package receipted by the forskningshuvudman. Gallring and deletion only by recorded decision. Destruction record filed. Final regulatory review. |

**Recruitment arithmetic.** About 22 randomised per month means 160 are reached in roughly 7–8 months. Enrolment has a hard stop of about 2028-09-30, and the SAP pre-specifies how a late T4 is handled. If G5 looks likely to slip past 2028-03-31, raise an Afa extension or a shortened-T4 option by 2027-12. Coordinator calls and clinician time, not software, are the binding capacity constraint: an estimated 300–400 calls for 160 randomised.

## 7. Architecture

The decision and the alternatives are recorded in `adr/2026-12-10-study-system-architecture.md`. This section describes what is built.

### 7.1 Overview

```
 participants (SMS + browser, no login)                         staff (browser, MFA)
        │  neutral link host (HTTPS)                                    │ staff host (HTTPS, IP-allowlist optional)
        ▼                                                               ▼
 ┌──────────────┐   Caddy 2 (TLS, per-host routing, token paths and query strings redacted from logs)
 │    Caddy     │──────────────────────────────┬────────────────────────┐
 └──────────────┘                              │                        │
        │                                      │                        │
 ┌──────▼──────────┐                  ┌────────▼────────┐      ┌────────▼────────┐
 │ web-participant │ role app_public  │   web-staff     │      │ 46elks callbacks│ (IP allowlist + path secret,
 │ Fastify, no-JS  │ EXECUTE pub_* only│ Fastify, MFA    │      │ → web-participant│  pub_ingest_* functions)
 │ pages           │                  │ role app_staff  │      └─────────────────┘
 └──────┬──────────┘                  └────────┬────────┘
        │                                      │
        ▼                                      ▼
 ┌─────────────────────────── PostgreSQL 18 (internal network only) ─────────────────────────────┐
 │ schemas: ref · study · identity · consent · sched · resp · fb · inbound · safety · alloc ·     │
 │          wdr · audit · ops · export      append-only ledgers · hash-chained audit · gates     │
 └───────────────▲──────────────────────────────────────────────────▲─────────────────────────────┘
                 │ role app_worker (no SELECT on answer values)      │ role app_export (export runs)
        ┌────────┴────────┐                                  ┌───────┴────────┐
        │     worker      │── HTTPS ──► 46elks (SMS out,     │   studyctl     │ content import, allocation import,
        │ single leader,  │            dontlog=message)      │   (CLI)        │ export, key file, audit verify,
        │ no inbound port │── heartbeat ─► external dead-man │                │ retention apply, controller-decided erasure
        └─────────────────┘   switch at a second EU provider └────────────────┘
 Backups: base backup + WAL (encrypted) → EU S3-compatible storage with Object Lock at a second provider
```

### 7.2 Processes

| Process | Responsibility | DB role | Holds secrets |
|---|---|---|---|
| `web-participant` | Token pages: consent, checklist, questionnaires, feedback read, withdrawal, crisis block, (RCT) interest page; 46elks delivery-report and inbound webhooks | `app_public`: EXECUTE on `pub_*` functions only | Token-derivation verifier key only (no field key, no 46elks credentials) |
| `web-staff` | Staff login (MFA), study configuration, prospects, calls, consent links, eligibility, review queue, feedback composer, safety records, withdrawals, worklists, deviation lists | `app_staff`: table grants per capability, no DELETE | Field-encryption KEK, session key, Idura client secret |
| `worker` | Plan materialisation on activation events, outbox claim and dispatch, reconciliation, missed-window detection, daily metric, minor-status recompute, heartbeat | `app_worker`: no SELECT on answer values or free-text tables | 46elks credentials, token-derivation key, phone decryption |
| `studyctl` | Content-release import, allocation-list import and verification, exports, key file, audit-chain verification, retention apply, controller-decided erasure | `app_export` / `app_admin_cli` (two-person flags) | Per command, from the operator's session; never stored in the image |

### 7.3 Repository layout (new private repository, working name `study-core`)

```
study-core/
├─ CLAUDE.md                     study non-negotiables for Claude Code sessions
├─ docs/                         this plan set, ADRs, RDRs, intended-purpose statement, system descriptions,
│                                runbooks/, validation/, reviews/, changes/ (CHG-nnnn), evidence/
├─ content/afa-20260248/<release>/   texts (Markdown), checklist + instruments (YAML with item/option codes),
│                                SMS templates, goal catalogue, crisis block, INSTRUMENTS.md, CODESIGN-LOG.md
├─ db/migrations/NNNN_*.sql      SQL-first migrations (ON_ERROR_STOP), roles, grants, triggers, views, functions
├─ db/tests/                     catalogue and privilege tests (pgTAP or SQL run from Vitest)
├─ packages/core                 pure domain: phase transition table, schedule materialiser, consent/minor rules,
│                                STOPP normaliser, GSM-7 counter, codebook generator, CONSORT counter
├─ packages/db                   Kysely types (generated), role-specific pools, migration runner
├─ packages/crypto               AES-256-GCM field encryption with per-participant DEKs, HMAC blind index, token derivation
├─ packages/sms                  46elks adapter + fake, webhook parsing, phone normalisation (ported)
├─ packages/auth                 sessions, TOTP, Idura OIDC (ported), capability checks
├─ apps/web-participant · apps/web-staff · apps/worker · apps/cli (studyctl)
├─ ops/                          compose files, Caddyfile, postgres config, backup/WAL/PITR scripts (ported),
│                                watchdog, alerting, env sync, deploy script, provisioning
└─ tests/e2e · tests/load · tests/time-travel
```

### 7.4 Technology choices

| Concern | Choice | Notes |
|---|---|---|
| Language/runtime | TypeScript (strict) on Node 26 LTS; Node 27 LTS from G4 | Node 26 EOL 2029-04-30; Node 27 EOL ≈2030-04 (schedule "not final", UNVERIFIED). No major upgrade after G5. |
| HTTP | Fastify 5 | Hono is acceptable only via a WP00 ADR. Do not start on a framework release less than 30 days old. |
| Templates | Server-side, auto-escaping (e.g. TSX with an escaping runtime, or Eta with autoEscape) | Chosen in a WP00 ADR. Pages work without JavaScript. |
| DB access | Kysely + kysely-codegen; plain SQL migrations with a small runner (or dbmate), `ON_ERROR_STOP` | No Prisma, no `db push`. |
| Validation | zod | Shared between web and CLI. |
| Time | Temporal (native if available in Node 26, else `@js-temporal/polyfill`) or Luxon, behind an injected `Clock` | All local-time logic in `packages/core`. |
| Scheduling inside the worker | Explicit loops plus a small cron library with explicit `Europe/Stockholm` timezone | No external queue. pg-boss is acceptable via ADR. |
| Auth | DB-backed hashed sessions (8 h absolute, 60 min idle); TOTP (otplib); BankID via Idura OIDC (PKCE, nonce, JWKS via jose), ported from journalsystem | WebAuthn optional later. |
| Crypto | AES-256-GCM (ported from Egenvård `src/lib/db/encryption.ts`), per-participant data keys wrapped by a KEK; HMAC-SHA256 blind index for phone; HMAC token derivation | Keys sit on the same VM as the database; the DPIA says so (RDR-21). |
| Package manager | pnpm 11 workspace, frozen lockfile, `minimumReleaseAge`, `allowBuilds` allowlist | Budget: ≤ about 25 direct runtime dependencies. |
| Tests | Vitest (unit/integration against PostgreSQL 18), DB catalogue tests, Playwright (e2e, axe), k6 or autocannon (load) | CI runs everything against `postgres:18`. |
| Supply chain | Blocking `pnpm audit` at high, Renovate with minimum release age, SBOM + Trivy image scan, digest-pinned base images, signed tags | |
| Hosting | Docker Compose on a named Swedish IaaS VM; staging twin; Caddy 2 | A managed EU DBaaS is evaluated at G0 (Q-26) and adopted only if it supports RDR-19's role model. |

### 7.5 Database principles ("A6-lite", RDR-19)

| Role | Kind | Can do | Cannot do |
|---|---|---|---|
| `owner_migrate` | LOGIN, used only by the migrate container | DDL | Not available to any runtime process |
| `app_public` | LOGIN (web-participant) | EXECUTE `pub_resolve_token`, `pub_record_open`, `pub_submit_*`, `pub_consent_*`, `pub_withdraw`, `pub_ingest_dlr`, `pub_ingest_inbound`, `pub_interest_register` | Any direct table access |
| `app_staff` | LOGIN (web-staff) | Capability-scoped SELECT/INSERT/limited UPDATE (status columns) | DELETE; SELECT on `alloc.slot`; UPDATE of ledgers |
| `app_worker` | LOGIN (worker) | Outbox claim/update, token insert, delivery events, deviations, heartbeats | SELECT on `resp.answer`, `fb.feedback_message.body_enc`, `inbound.inbound_message.body_enc`; INSERT on feedback |
| `app_export` | LOGIN (studyctl export) | SELECT on research schemas, INSERT `export.export_run` | Writes elsewhere |
| `alloc_owner` | NOLOGIN | Owns `alloc.*` and `alloc.assign()` (SECURITY DEFINER, pinned `search_path`) | — |
| `queue_owner` | NOLOGIN | Owns worker-path and review-queue views / `BEGIN ATOMIC` functions | SELECT on answer and free-text tables, so value opacity can be proven via `pg_depend` |

Additional rules:

- Append-only triggers (UPDATE, DELETE and statement-level TRUNCATE) on `audit.event`, `consent.*`, `study.phase_transition`, `resp.answer`, `sched.delivery_event`, `ref.content_release`/`content_item`, `alloc.allocation`, `wdr.withdrawal`.
- Gallring runs only through `studyctl retention apply` under a recorded decision (RDR-18).
- Erasure ordered by the controller runs through `studyctl erase`, which destroys the participant's data key (crypto-shredding). The rows and the hash chain remain, but are unreadable (RDR-15).

### 7.6 Security architecture

- **Hosts and transport.** Two neutral hostnames: participant/link and staff. HSTS. CSP `default-src 'self'` on participant pages, with no third parties. `Referrer-Policy: no-referrer` and `noindex` on token pages. Caddy logs neither token paths nor query strings (fbclid/gclid stripped). The app binds only to the internal network.
- **Tokens.** Each token is HMAC(K_tok, slot_id ‖ purpose ‖ nonce), base64url-encoded, and only its SHA-256 is stored. A retry re-sends the same link. Validity is set per purpose. A GET never consumes a token; submission does. The user-agent class is recorded on opens so that link-preview bots can be excluded offline.
- **Staff.** MFA is mandatory before any participant data. Re-authentication is required before feedback sends and exports. The capability matrix is enforced server-side and in grants. Two-person actions:
  - ethics verification;
  - opening enrolment;
  - activating the allocation list;
  - the key-file export;
  - the unblinded export.
- **Secrets.** `.env.prod` mode 0600, outside the repository. Env-parity test. Keys are never in images or logs. The key ceremony and rotation follow the ported key-management runbook. Backups use a separate key, stored off-host.
- **Abuse.** Postgres-backed rate limits keyed on the trusted proxy hop (ported `request-ip.ts`). ALTCHA (self-hosted proof-of-work with an accessible fallback) on the RCT interest page only.

### 7.7 Environments and deployment

| Env | Purpose | Data | Notes |
|---|---|---|---|
| dev / CI | Development, unit, integration and catalogue tests | Synthetic only | PostgreSQL 18 required; the cloud-session setup script installs Node 26 and PG18 (REQ-OPS-010) |
| staging | UAT, OQ, time-travel runs, focus-group static prototypes, pen test | Synthetic + staff test phones | Same image tag and configuration as prod; the only place a fake-clock offset is honoured |
| prod | Pilot and RCT | Real participants | One instance if pilot and RCT share a controller; otherwise two instances sharing the phone-HMAC key (Q-02) |

Deploys run from signed tags only, through the ported `deploy-update.sh` pattern (`{}` grouping, re-exec guard, env sync), with rollback by image tag and a deploy log. Production access belongs to named operators (Q-23). Claude Code sessions never touch staging secrets or prod.

### 7.8 External services (sub-processors)

| Service | Role | Status |
|---|---|---|
| Swedish IaaS (GleSYS / Binero / City Network / Bahnhof / Safespring) | Hosting | Choose and contract at G0 (Q-04, BL-40) |
| EU S3-compatible storage with Object Lock, at a second provider | Backups, WAL | Contract by G3; Object Lock period documented (RDR-21) |
| 46elks AB | SMS out/in, delivery reports | Art. 28 DPA or the controller's written position (BL-39); `dontlog=message` on token-bearing and feedback SMS |
| Idura | BankID for staff (and optionally participants) | Register as a sub-processor before use; TOTP fallback |
| External uptime / dead-man monitor (EU) | Heartbeats | Counts and timestamps only, no personal data |

Nothing else. No analytics, CDN, error-tracking SaaS or AI provider.

### 7.9 Runtime lifecycle

- **Node:** 26 LTS until G4, then 27 LTS.
- **PostgreSQL:** 18 throughout (EOL ≈ 2030-11, UNVERIFIED).
- **Patch updates** are Standard-class changes, deployed outside the send window and logged by date for CONSORT-EHEALTH 5-iii.
- **Major upgrades** happen only at the pilot→RCT boundary, never after G5.

## 8. Data model

A sketch only. WP02 and later WPs implement it as SQL migrations. Personal and free-text fields marked `_enc` are AES-256-GCM-encrypted with the participant's data key.

### 8.1 Schemas and main tables

| Schema | Tables (key columns) |
|---|---|
| `ref` | `content_release` (code, sha256, git_sha, manifest, approved_by, approved_at, status). `content_item` (release, kind, key, lang, sha256, body). `instrument` (release, code, version, licence_ref). `instrument_item` (instrument, item_code, type, options[{option_code, label, option_score}]). `sms_template` (release, purpose, variant, body, segments) |
| `study` | `study` (forskningshuvudman, controller, gdpr_basis, tz). `sub_study` (kind focus_group/pilot/rct, status, registry_id, opened_by_1, opened_by_2). `arm` (code, has_crossover). `protocol_version` (sub_study, config jsonb validated by zod, release, sha256, amendment_required). `ethics_approval` (dnr, kind, decision_date, law_version, covers_*[], decision_sha256, mdr_memo_sha256, minor_consent_rule, entered_by, verified_by). `account`, `member` (role, valid_from/to, appointed_by), `delegation` (kind, granted_by). `phase_transition` (append-only) |
| `identity` | `prospect` (first_name_enc, phone_enc, phone_hmac, dob_enc, works_in_retail, channel_code, sub_study, status). `participant` (study_code, sub_study, arm, phase, first_name_enc, phone_enc, phone_hmac, dob_enc, dek_wrapped, send_time_local). `phone_change` |
| `consent` | `oral_information`, `maturity_assessment`, `consent_invite` (token_sha256, expires_at, used_at), `research_consent` (append-only: scope, granted, text ids + sha256, ethics_approval, protocol_version, registry_id, identity_method, age_at_consent, maturity_ref, ip_trusted, ua_class), `eligibility_decision` (criterion_code, met, reason_code, decided_by) |
| `sched` | `plan` (participant, kind intervention/crossover/assessments, activated_at, activated_by, release). `outbox` (purpose, study_day or timepoint, local_date, due_at, valid_until, status, lease_until, attempt, provider_message_id, template_version, release; UNIQUE (participant, purpose, study_day/timepoint)). `token` (outbox, purpose, sha256, valid_until, revoked_at, first_opened_at, consumed_at). `delivery_event` (append-only). `assessment_event` (timepoint, window_open, window_close, status). `contact_attempt` |
| `resp` | `submission` (token UNIQUE, participant, release, received_at). `answer` (append-only: submission, item_code, option_code, value_enc, option_score). `invalidation` (submission, reason, by) |
| `fb` | `feedback_message` (kind study_feedback/study_admin, category, body_enc, sha256, length, sent_by, outbox, token, sent_at, delivered_at, first_read_at) |
| `inbound` | `inbound_message` (phone_hmac, body_enc, received_at, matched_participants[]) |
| `safety` | `review_item` (source_kind, source_id, participant, created_at, reviewed_at, reviewed_by). `safety_contact`, `referral`, `harm` (coded fields only) |
| `alloc` | `list` (sha256 commitment, imported_by, verified_by, activated_by_1/2, status). `slot` (stratum, seq, arm_enc, used_at, used_by). `allocation` (append-only: participant, list, stratum, seq, arm, protocol_version, app_sha). Function `alloc.assign()` |
| `wdr` | `withdrawal` (scope, channel, effective_at, recorded_by, cancelled_sms, revoked_tokens). `dsr` (kind, received_at, forwarded_at, decision_ref, executed_at). `retention_decision` (gallringsbeslut ref, scope, dry_run_report, applied_at, applied_by). `erasure_tombstone` |
| `audit` | `event` (append-only, hash-chained: at, actor_kind, actor_id, actor_role, action, participant_id, sub_study_id, resource, metadata, prev_hash, hash) |
| `ops` | `deviation` (participant, kind, system_caused, outbox, detected_at, coded notes). `heartbeat`. `dispatch_daily`. `release_activation` (app SHA, content release, build, at) |
| `export` | `export_run` (kind, requested_by, approved_by_2, sha256, row_counts, codebook_version, release_codes, app_sha, cutoff) |

### 8.2 Participant phases

```
prospect ─(consent)→ consented ─(T0 + screening submitted)→ baseline_complete ─(human eligibility confirm)→
   pilot:  ─→ program_active ─(day 28)→ follow_up ─→ completed
   rct:    ─(alloc.assign in the same transaction)→ int_active ─(day 28)→ follow_up ─→ completed
                                                  └→ waiting ─(fixed crossover date)→ crossover_active ─→ follow_up ─→ completed
any phase ─→ withdrawn (scope leave_study)      consented/baseline_complete ─→ excluded (reason code)
```

Every transition is one transaction in `packages/core` with a transition-table check, a `study.phase_transition` row and a fail-closed audit row. `pause_program_sms` is a flag, not a phase (RDR-15).

### 8.3 Invariants proven in the database (tested by catalogue/integration tests)

| ID | Invariant | REQ |
|---|---|---|
| I-01 | No prospect, consent invite, research consent, participant or outbox row unless the sub-study is open with a verified ethics approval covering the active protocol version and texts | REQ-GOV-001 |
| I-02 | RCT: no consent invite or consent without a registry ID | REQ-GOV-002 |
| I-03 | Ledgers are append-only (UPDATE/DELETE/TRUNCATE blocked) | REQ-SEC-002, REQ-AUD-003 |
| I-04 | No app role holds DELETE on any study table | REQ-SEC-002 |
| I-05 | Worker-path and review-queue objects depend on no answer-value or free-text column (`pg_depend`) | REQ-MDR-001, REQ-SAF-002 |
| I-06 | UNIQUE (participant, purpose, study_day/timepoint) on outbox; UNIQUE token on submission | REQ-SCH-004, REQ-ASM-003 |
| I-07 | Arms are readable only through `alloc.assign()`; used slots are immutable | REQ-RND-002, REQ-RND-004 |
| I-08 | Audit hash chain verifies end to end (`studyctl audit verify`) | REQ-AUD-001 |
| I-09 | `release_id` NOT NULL on every outbox row, token, submission and consent | REQ-INT-002 |
| I-10 | An outbox row cannot be claimed for a withdrawn participant (claim function re-checks) | REQ-SCH-007, REQ-WDR-001 |
| I-11 | Feedback rows are insertable only by `app_staff`, through a function that checks the arm/phase guard | REQ-FBK-001, REQ-FBK-003 |
| I-12 | `app_public` has no table privileges | REQ-SEC-001 |

## 9. Functional design by journey

The decisions are fixed in the RDRs. This section shows how they fit together.

| # | Journey | Design (RDR) |
|---|---|---|
| 9.1 | Study set-up | The data manager creates study, sub-study, arms and protocol version (typed config). The PI and a second member verify the ethics approval. `studyctl content import` loads the release, which the PI approves in-app. Two people open enrolment (RDR-12; REQ-GOV-*). |
| 9.2 | Pilot entry | Staff enter prospects (minimal data). A delegated researcher calls, gives oral information, checks age and retail work, and — for 16–17-year-olds — records a maturity assessment. A clinician assesses acute risk (include/exclude) (RDR-12, RDR-13). |
| 9.3 | RCT entry | Adds the static interest page: no SMS, no third parties, abuse controls. Then the same call flow as the pilot (RDR-12). |
| 9.4 | Consent | A single-use 7-day link is sent to the called number. The page shows the approved texts (adult or youth) and their hashes. Each scope gets its own tick, then "Jag samtycker". The participant and their data key are created in the same transaction. A receipt page lets the participant re-read the texts (RDR-12). |
| 9.5 | Screening and T0 | One bundle after consent, with "Formulär X av Y" position only. A human eligibility decision is made per criterion. A bare sum is shown to the reviewer only if the protocol has a cut-off (RDR-08). |
| 9.6 | Activation / allocation | Pilot: confirming eligibility activates the plan. RCT: `alloc.assign()` runs in the eligibility-confirmation transaction and both arms' plans are materialised (the wait-list with a fixed crossover date). The allocation notice is queued inside the send window (RDR-14, RDR-03). |
| 9.7 | Daily programme | On the first page of the participant's own programme they choose a goal (catalogue) and a send time (in 15-minute steps within the window). They get 28 daily neutral SMS with a link. The checklist has three sections with explicit Ja/Nej per item and "Dag N av 28". There is a static crisis block, an "Avsluta deltagande" link, and an offer to save the sender as a contact (vCard) against unknown-sender filtering (RDR-06, RDR-16, RDR-17). |
| 9.8 | Feedback | The worklist follows the protocol calendar. The composer shows raw data since the last feedback. The clinician sends by click. The participant gets a neutral SMS and a read link. Feedback in the wrong arm is refused. AI is absent (RDR-05, RDR-07). |
| 9.9 | Inbound and review | Every inbound SMS is stored and matched to all participants with that phone hash. One static receipt per 24 h. Review items for every questionnaire, inbound message, withdrawal note and checklist week. The queue is oldest-first, complete and identical across arms. There is a count-only SLA monitor, and coded safety, referral and harm records (RDR-04, RDR-10, RDR-11). |
| 9.10 | Assessments | One invite when each window opens. Coordinators see an arm-masked list of open windows with no submission. Protocol-fixed re-sends are human-confirmed. Phone follow-up is recorded as a contact attempt (RDR-09). |
| 9.11 | Crossover | Time-based on the stored date. A 7-day pre-start worklist lets a clinician hold or postpone with a reason, which is recorded as a deviation (RDR-03). |
| 9.12 | Withdrawal | Via a link on every page, tolerant STOPP, or staff. One transaction cancels and revokes everything in scope. One confirmation SMS. Data subject requests (DSR) go to the controller (RDR-15). |
| 9.13 | Data out | `studyctl export`: outcomes package (blinded) and process package; codebook; key file (two-person); T1 lock and final lock with hashed dumps (RDR-18). |
| 9.14 | Close-out | Archive package in open formats with a checksum manifest, delivered decrypted to the controller's archive. Then the controller's receipt, deletion on written instruction, a destruction record and decommissioning. Klara Psykiatri keeps the code, not the data (RDR-18, RDR-21). |

**Message purposes and timing.** Every outbound SMS falls into one of these purposes. Nothing else is ever sent:

| Purpose | Trigger | Content |
|---|---|---|
| `consent_link` | Staff action after the call | Neutral text + single-use link |
| `allocation_notice` | Eligibility-confirmation transaction (RCT) | Frozen arm-specific text, inside the send window |
| `daily_checklist` | Plan materialised at activation | Neutral text + daily link (variant by day index) |
| `assessment_invite` | Plan materialised at activation | Neutral text + link at window open |
| `assessment_resend` | Coordinator-confirmed batch (protocol rule) | Same text as the invite |
| `feedback_notice` | Clinician click | "Du har ett nytt meddelande från studien: <länk>" |
| `admin_notice` | Clinician click (study_admin, categorised) | Neutral text + read link |
| `inbound_receipt` | Inbound SMS (≤ 1 per 24 h, after RDR-04 approval) | Static receipt with crisis numbers |
| `stopp_confirmation` | STOPP | Static confirmation |

## 10. Reuse and porting

Code moves between the owner's own repositories. Ownership and licence terms towards Klara Psykiatri and the forskningshuvudman are an open question (Q-21).

### 10.1 Port as code (with their tests)

| Source | What | Into |
|---|---|---|
| journalsystem `src/lib/security/request-ip.ts` | Trusted proxy hop for audit and rate limits | `packages/auth` / web apps |
| journalsystem `src/lib/resilience/fetch-with-timeout.ts`, `src/lib/base-url.ts`, `src/lib/security/api-key-compare.ts` | Timeouts, fail-loud base URL, constant-time compare | `packages/sms`, web apps |
| journalsystem `src/app/api/webhooks/46elks/delivery/route.ts` (+ `tests/unit/webhooks/46elks-delivery.test.ts`), `src/lib/sms/client.ts` (`normalizePhoneNumber`, `whendelivered`) | Delivery webhook with IP allowlist and terminal-state guard; E.164 normalisation | `packages/sms`, web-participant |
| journalsystem `src/lib/bankid/{idura,provider,index}.ts`, `src/lib/auth/bankid-state-cookie.ts`, `src/lib/auth/bankid-login.ts` (+ tests) | Idura OIDC with PKCE, nonce, JWKS | `packages/auth` (staff login; optional participant consent) |
| journalsystem `src/lib/utlatande-otp/index.ts` (+ tests) | OTP step-up, generalised with neutral SMS text | `packages/auth` (only if needed: RDR-12 fallback) |
| journalsystem `src/lib/validation/personnummer.ts`, `scripts/recompute-isminor.ts` (concept) | Age helpers; daily minor recompute | `packages/core`, worker |
| journalsystem `src/lib/forms/option-scores.ts`, `scoreValue`/`scoreResponses` from `src/lib/forms/scoring.ts` | Explicit option scores; bare mechanical sum | `packages/core` (eligibility sum only) |
| journalsystem `scripts/backup.sh`, `basebackup.sh`, `pitr-restore.sh`, `wal-cleanup.sh`, `restore-drill.sh`, `pitr-restore-drill.sh`, `docker/pg-config/wal-archive.sh`, `wal-restore.sh`, `scripts/cron-watchdog.sh` (pruned), `scripts/lib/alert.sh` (use the study's SMTP variable names), `scripts/sync-env-prod.sh` + `tests/unit/ops/env-parity.test.ts`, `scripts/deploy-update.sh` guard pattern + `tests/unit/ops/deploy-script.test.ts` | Operations chain | `ops/` |
| journalsystem `.github/workflows/ci.yml` patterns, `.github/pull_request_template.md`, `.githooks/pre-commit`, `tests/unit/docs/doc-consistency.test.ts` | CI and process guards | repo root |
| Egenvård `src/lib/db/encryption.ts` (AES-256-GCM, HMAC blind index) | Field encryption | `packages/crypto` (extended with per-participant DEKs) |

### 10.2 Port as concept or document pattern

- Egenvård: hash-only token storage (`src/lib/tokens/generate.ts`); the append-only consent ledger; the Veckoöversikt click-to-send pattern and composer (`src/components/admin/weekly-review-panel.tsx`); `recoverStuckSms` reconciliation idea; document formats of the IUD, the AI memo (MDCG walk), `adhd-parent-material-design.md` (per-item boundary tests), DPIA and Art. 30.
- journalsystem: ISI and PSS-10 item scaffolds in `prisma/seed-forms.ts` (wording replaced by the licensed Swedish versions; labels never ported); ADR, progress-tracker, change-control (`docs/andringsstyrning.md`), risk-file (`docs/risk-form-scoring.md`), human-review-checklist and regulatory-review formats; the Läkemedelsverket reply (`docs/läkemedelsverket-correspondance.md`) as evidence.

### 10.3 Never port

| Never port | Why |
|---|---|
| Egenvård `enforce-retention` / `cleanup-expired-tokens` | Destroy adherence evidence; conflict with archive law (BL-16, BL-17) |
| Egenvård and journalsystem scoring with labels (`matchRange`, `getScoreLabel`, `calculateScore`), score trends (`score-trend.tsx`), goal progress (`goal-progress.ts`), `form-journal-text.ts` | Clinical interpretation (RC-04) |
| Egenvård branching, `GroupProgressBar`, bundle percentage | RC-02, RC-05 |
| Any AI code (Egenvård `src/lib/ai/*`, journalsystem `src/lib/ai/*`) | RDR-07 |
| journalsystem `withApi` fire-and-forget audit | Audit must be transactional and fail-closed |
| journalsystem Fortnox, `PatientContact`/`consentToShare`, consent v2.0 text, FB 6:13 dual-guardian logic | Wrong purpose or legal basis; guardian path only if the ethics decision requires it (RDR-13) |
| Next.js, RSC, Server Actions, Prisma | ADR |

### 10.4 Baseline defects become a do-not-repeat specification

Egenvård's 40 baseline defects (`traceability-matrix.md` §5) are no longer work to fix for the study. Each one maps to the requirement that prevents it from recurring in the study system. For example: a superuser runtime (BL-04) → REQ-SEC-001; fail-open audit (BL-09) → REQ-AUD-001; capped review queue (BL-23) → REQ-SAF-002.

Fixing Egenvård itself is outside this plan. One Egenvård item is still recommended to the owner now: take the public dev host (`egenvarddev.terapistod.se`, mock BankID active) off the internet.

## 11. Work packages

**Conventions.**

- Task IDs are `WPnn-Tmm`.
- Code tasks are test-first: write the failing test (its title carries the REQ/BL IDs), run it, implement, run it again, update the matrix and `progress.md`, then commit (`claude-code-playbook.md` §2).
- Paths refer to the new repository (§7.3).
- **Traces** lists the REQ rows the WP turns `implemented`, the RDRs it needs `approved`, and the BL items it must not repeat.
- **Human** lists actions that Claude Code prepares but never performs.

**Order and parallel tracks.** The critical path runs WP00 → WP01 → WP02 → (WP03 ∥ WP06/WP07 ∥ WP04) → WP09 → WP08 → WP11/WP12/WP13/WP15 → WP16 → WP17/WP18 → G3. WP05 runs alongside from WP01. WP19 runs alongside throughout. WP14 and the RCT parts of WP08, WP09 and WP16 come after the pilot starts. WP20 runs from G3.

| WP | Title | Target | Gate |
|---|---|---|---|
| WP00 | Repository, governance and traceability scaffolding | 2027-01-15 | G1 |
| WP01 | Toolchain, CI and supply-chain baseline | 2027-01-31 | G1 |
| WP02 | Database foundation, roles, audit chain, crypto, staff auth | spike 2027-02-19, done 2027-03-05 | G3 |
| WP03 | SMS dispatch engine and 46elks | spike 2027-02-19, done 2027-03-12 | G3 |
| WP04 | Content releases and participant-web foundation | 2027-03-12 | G3 |
| WP05 | Operations and environments | staging 2027-03-15, prod 2027-07-31 | G3 |
| WP06 | Staff web, team roles and capability matrix | 2027-03-05 | G3 |
| WP07 | Study governance records and hard gates | 2027-03-12 | G3 |
| WP08 | Recruitment, information, consent, eligibility, enrolment | pilot part 2027-03-31; RCT page 2027-11-15 | G3 / G5 |
| WP09 | Protocol scheduling | pilot part 2027-03-24; crossover 2027-11-15 | G3 / G5 |
| WP10 | Content: checklist, goal, SMS templates, texts | pilot-1.0 freeze 2027-06-15; rct-1.0 2027-12-15 | G3 / G4 |
| WP11 | Clinician feedback | 2027-04-16 | G3 |
| WP12 | Safety review support | 2027-04-16 | G3 |
| WP13 | Instruments and assessments | 2027-04-30 | G2 (licences) / G3 |
| WP14 | Randomisation | 2027-11-15 | G5 |
| WP15 | Withdrawal, STOPP, DSR and erasure | 2027-04-16 | G3 |
| WP16 | Research export and data lifecycle | v1 2027-06-15; full 2027-12-15 | G3 / G5 |
| WP17 | Accessibility | audit 2027-06-30 | G3 |
| WP18 | Validation and release management | OQ/UAT 2027-07-15; RCT 2027-12-15 | G3 / G5 |
| WP19 | Regulatory documentation | phases A–D | G0, G2, G3, G4, G7 |
| WP20 | Operations during conduct and close-out | from G3 | G6, G7 |

**Milestone M1 (2027-03-31) — golden path green on staging.** The path runs: staff-entered prospect → call record → consent link → consent → screening/T0 → human eligibility → plan activation → 28 sends to the fake provider across a DST date → checklist submit → review queue → feedback send/read → STOPP cancelling everything. If M1 fails, cut to the pilot-minimum scope (ADR kill criteria).

---

### WP00 — Repository, governance and traceability scaffolding

- **Goal:** a repository where every later change is traceable and guarded from the first commit.
- **Depends on:** the owner creating the private repository (T01).
- **Traces:** REQ-DOC-001, -002, -003; REQ-INT-008 (lint skeleton); REQ-MDR-001, -002 (guard skeletons); REQ-MDR-005 (claims lint); REQ-GOV-006; REQ-OPS-010. Do not repeat: BL-01, BL-29, BL-31.
- **Reuse:**
  - journalsystem `tests/unit/docs/doc-consistency.test.ts`, `.github/pull_request_template.md`, `.githooks/pre-commit`;
  - ADR and progress formats;
  - `claude-code-playbook.md` §5.

**Tasks**

- [x] **T01 (human).** Create the private repository and give the Claude GitHub App access. *Done 2026-12-10: `mammaspappa/study-core`.*
- [x] **T02.** Move the plan set from Egenvård `docs/studies/afa-20260248/` into `docs/`, put the seed `CLAUDE.md` at the root, and leave a pointer README in Egenvård. *Done 2026-12-10; the history before the move is on the Egenvård branch `claude/kind-newton-x64czl`.*
- [x] **T03.** Write `tests/docs/study-traceability.test.ts`. It parses `docs/traceability-matrix.md` and enforces rules 1–5: every REQ has a source and a WP; `implemented` requires a test whose title carries the ID; `verified` requires evidence in `progress.md`; RDR approval comes before an `implemented` REQ; no ID is reused. It also lists EXT sources per gate.
- [x] **T04.** Write `tests/docs/regulatory-docs.test.ts`. It checks that every file under `docs/regulatory/` and every RDR, ADR and system description has a version header and a history row, and that internal links resolve.
- [x] **T05.** Write `tests/docs/terminology-lint.test.ts`. It checks the banned words, efficacy claims and Swedish diacritics in `content/` and participant templates, with an exemption list for EPM-approved texts and licensed instrument wording.
- [x] **T06.** Write `tests/study/boundary-invariants.test.ts` (skeleton; it grows per WP). It checks import rules, a dependency deny-list (no LLM SDKs, no analytics, no Next.js/Prisma), and the tripwire word allowlist in participant, queue and worker code.
- [x] **T07.** Write `tests/docs/freeze-guard.test.ts`. While `docs/freeze.json` declares a freeze, changes to `content/**` or participant routes fail unless a `docs/changes/CHG-nnnn.md` record references them.
- [x] **T08.** Add `.github/pull_request_template.md` (playbook §5), `docs/changes/CHG-template.md`, `docs/adr/` (move the architecture ADR here), and `CODEOWNERS` (informational).
- [ ] **T09.** Write the cloud-environment setup script that installs Node 26 and PostgreSQL 18. Propose it through the environment tools only with the owner's approval. Verify in a fresh session that the server reports 18. *Partly done 2026-12-10:* `scripts/setup-dev-env.sh` installs Node 26.15.0 (SHA-256-verified) and pnpm 11.29.0 from nodejs.org/npm. PostgreSQL 18.7 comes from the npm package `@embedded-postgres/linux-x64`, because PGDG apt is blocked. `scripts/dev-db.sh` runs the server as an unprivileged user (PostgreSQL refuses root). Both were verified in the planning session. Saving the script as the environment's setup script is still pending.

**Acceptance**

- All guard tests run in CI.
- The matrix and RDRs are parsed with no errors.
- A deliberately broken fixture fails each guard.

**Human**

- T01.
- Approving the environment change.
- Branch protection with `enforce_admins` on (T01 of WP01).

### WP01 — Toolchain, CI and supply-chain baseline

- **Goal:** a green, reproducible build before any feature.
- **Depends on:** WP00.
- **Traces:** REQ-SEC-008; REQ-OPS-004. Do not repeat: BL-01, BL-02, BL-03, BL-31, BL-35.
- **Reuse:** journalsystem `.github/workflows/ci.yml` (changes job, migration smoke test, audit gate) and `.githooks/pre-commit`.

**Tasks**

- [ ] **T01.** Set up a pnpm 11 workspace: frozen lockfile, `minimumReleaseAge`, `allowBuilds` allowlist, `engines` pinned to Node 26, `packageManager` field.
- [ ] **T02.** Configure TS strict, ESLint (flat config) and Vitest projects (unit / integration with a `postgres:18` service / db-catalogue). Add `typecheck` and `prepare` scripts and a pre-commit hook (typecheck, plus a guard against schema changes without a migration).
- [ ] **T03.** Write the CI workflow:
  - a docs-only `changes` job;
  - lint, typecheck, unit, integration and DB-catalogue jobs;
  - a migration smoke test on an empty PG18;
  - a blocking `pnpm audit --audit-level=high`;
  - an SBOM and a Trivy image scan;
  - a docker build with digest-pinned bases;
  - Node 24-based action runners.
- [ ] **T04.** Add Renovate config (minimum release age, grouped patches, no auto-merge of majors).
- [ ] **T05.** Write a dependency-budget test: at most 25 direct runtime dependencies per app, and deny-listed packages fail.
- [ ] **T06.** Write `docs/runtime-register.md`: Node 26 → 27 at G4, PostgreSQL 18, Fastify 5, with EOL dates marked UNVERIFIED where so.

**Acceptance**

- CI is green on the empty skeleton.
- The audit shows zero high or critical issues.
- Branch protection is on.

**Human:** enabling branch protection with required checks and `enforce_admins`.

### WP02 — Database foundation, roles, audit chain, crypto, staff auth

- **Goal:** the A6-lite database contract and secure staff access, proven by tests.
- **Depends on:** WP01.
- **Traces:** REQ-SEC-001…007; REQ-AUD-001…003; REQ-SEC-004; I-03, I-04, I-08, I-12. RDR-19 and RDR-21 must be approved. Do not repeat: BL-04, BL-05, BL-06, BL-07, BL-08, BL-09, BL-10, BL-33, BL-34.
- **Reuse:**
  - Egenvård `src/lib/db/encryption.ts`;
  - journalsystem `src/lib/security/request-ip.ts`, `src/lib/security/api-key-compare.ts`, `src/lib/bankid/*`, `src/lib/auth/bankid-state-cookie.ts`.

**Tasks**

- [ ] **T01.** Write the migration runner (or adopt dbmate) with `ON_ERROR_STOP`, plus the migration smoke test.
- [ ] **T02.** Create the schemas and roles (§7.5). Catalogue tests:
  - `app_public` has no table privileges;
  - no DELETE anywhere;
  - every SECURITY DEFINER function pins `search_path`;
  - no egress extensions.
- [ ] **T03.** Add append-only triggers, including statement-level TRUNCATE, with a generic test over the ledger list.
- [ ] **T04.** Build the hash-chained `audit.event`: same-transaction write; `studyctl audit verify`; per-participant rows; actor role. Fault injection: if the audit insert fails, the action rolls back.
- [ ] **T05.** In `packages/crypto`: AES-256-GCM, per-participant DEK wrapped by a KEK, HMAC phone index, token derivation. Add tests for rotation and decrypt-failure-is-error.
- [ ] **T06.** Staff accounts and DB-backed sessions (8 h absolute, 60 min idle). Mandatory TOTP before any data route. Port Idura OIDC with its tests. Re-authentication before sends and exports.
- [ ] **T07.** Trusted-IP extraction and a Postgres-backed rate limiter. Secure headers (HSTS, CSP, no-referrer).
- [ ] **T08.** Env templates and the env-parity test. Ensure the key report and secrets never enter the repository or image (`.gitignore`, `.dockerignore`, plus a test).
- [ ] **T09.** Compose test: the app containers carry no owner or superuser credentials.

**Acceptance**

- The catalogue and privilege tests are green.
- The audit chain verifies on a seeded run.
- A login without MFA cannot reach any data route.
- The spike criteria in the ADR (catalogue/privilege tests) pass by 2027-02-19.

**Human**

- Key ceremony for staging (synthetic).
- Idura tenant contract and sub-processor registration before Idura is used.

### WP03 — SMS dispatch engine and 46elks

- **Goal:** time-critical, at-most-once, response-independent dispatch.
- **Depends on:** WP02.
- **Traces:** REQ-SCH-004…007, -011, -013, -014, -016, -017; REQ-SAF-006; REQ-INT-009 (sender check); REQ-WDR-002 (STOPP ingest). RDR-03, RDR-04 and RDR-21 must be approved. Do not repeat: BL-12, BL-13, BL-14, BL-15.
- **Reuse:**
  - journalsystem `src/lib/sms/client.ts`, `src/lib/resilience/fetch-with-timeout.ts`;
  - the 46elks delivery webhook and its tests;
  - Egenvård `recoverStuckSms` (idea).

**Tasks**

- [ ] **T01.** Build the `packages/sms` adapter interface, a fake provider with a controllable clock and failure modes, and the 46elks adapter (`fetchWithTimeout`, `whendelivered` URL carrying the dispatch id plus HMAC, `dontlog=message` for token-bearing and feedback SMS).
- [ ] **T02.** Outbox claim. The view or `BEGIN ATOMIC` function `sched.claim_due()` is owned by `queue_owner`: SKIP LOCKED, lease, single leader via advisory lock, and gate re-check at claim time (phase, withdrawal, scope, sub-study, consent). Test it with two workers.
- [ ] **T03.** Send states: `sending` → 2xx stores the provider id; a definite 4xx is `failed` plus a deviation; a timeout or 5xx is `uncertain`.
- [ ] **T04.** Reconciliation, in order: delivery report by dispatch id → 46elks history by recipient and time window → operator queue. At most one resend inside the window, and only when non-acceptance is positively established. A row past `valid_until` becomes `missed` plus a deviation.
- [ ] **T05.** Send window and quiet hours apply to every purpose, including manual and retries.
- [ ] **T06.** Delivery-report and inbound webhooks: IP allowlist (`ELKS_TRUSTED_IPS`) plus path secret, constant-time compare, terminal-state guard. Inbound messages are stored encrypted and matched to all participants with that phone hash, and each creates a review item in the same transaction. STOPP is normalised with tolerance and calls the withdrawal service (WP15).
- [ ] **T07.** Startup check: in production the sender must be a reply-capable numeric number.
- [ ] **T08.** Crash-after-accept test: kill the worker after the provider accepts. Expect no duplicate and a correct reconciliation outcome.
- [ ] **T09.** DST property tests for 2027-03-28 and 2027-10-31, extended to all dates 2027–2029 in WP09.

**Acceptance:** the ADR spike passes by 2027-02-19 (race, crash-after-accept, DST). Zero duplicates across 10,000 simulated sends with injected failures.

**Human**

- Ordering the 46elks number.
- The 46elks DPA.
- Verifying on a staff phone that 46elks keeps query parameters on `whendelivered` (UNVERIFIED).

### WP04 — Content releases and participant-web foundation

- **Goal:** participants only ever see frozen, versioned content, served safely without login.
- **Depends on:** WP02.
- **Traces:** REQ-INT-001…003, -007, -012; REQ-ASM-003, -004; REQ-PRV-002, -003, -004, -006, -007; I-06, I-09. RDR-06 must be approved. Do not repeat: BL-18, BL-19, BL-20, BL-21, BL-22, BL-36.

**Tasks**

- [ ] **T01.** Content schema (Markdown plus YAML with item and option codes) and `studyctl content import`: SHA-256 per file, manifest, immutable release. The PI approves the release in staff-web.
- [ ] **T02.** web-participant skeleton (Fastify, server-side auto-escaping templates, no JavaScript needed). Token resolution through `pub_resolve_token`. GET never consumes a token. `first_opened_at` and UA class recorded.
- [ ] **T03.** Submission through `pub_submit_*`: validation against the frozen item definitions, UNIQUE per token, server timestamps, explicit Ja/Nej per checklist item, no empty rows. Corrections by invalidation only.
- [ ] **T04.** Base layout: versioned crisis block, "Avsluta deltagande" link, "Dag N av 28" / "Formulär X av Y" position only, offer to save the sender as a contact (vCard).
- [ ] **T05.** Headers and logging: CSP `'self'`, no third parties (network-assertion e2e), noindex, no-referrer. Strip and do not log query strings. Caddy redacts token paths.
- [ ] **T06.** Template-context test: no participant template receives a count, percentage or score.

**Acceptance:** e2e opens a token page with JavaScript disabled and submits it. Link-preview fetches consume nothing. The network log shows only first-party requests.

### WP05 — Operations and environments

- **Goal:** environments, backups, monitoring and deploys good enough for a three-year trial.
- **Depends on:** WP01 (runs in parallel).
- **Traces:** REQ-OPS-001…008, -010; REQ-SCH-012; REQ-GOV-008; REQ-PRV-001. RDR-21 must be approved. Do not repeat: BL-26, BL-27, BL-35, BL-03.
- **Reuse:** the journalsystem ops chain (§10.1).

**Tasks**

- [ ] **T01.** Compose files: caddy, web-participant, web-staff, worker, migrate, postgres:18. The app binds to the internal network. Use a staging overlay.
- [ ] **T02.** Port the backup chain: daily dump, weekly base backup, encrypted WAL archive to EU Object Lock storage, PITR restore, restore drills, WAL cleanup.
- [ ] **T03.** Health (DB `SELECT 1` plus worker heartbeat age), `/version` (git SHA, active releases), and an external dead-man switch.
- [ ] **T04.** A daily due/sent/delivered/missed metric and a 21:45 send audit that pages the operator.
- [ ] **T05.** Port the cron watchdog (pruned) and `alert.sh` (study SMTP variable names).
- [ ] **T06.** Deploy script: `{}` grouping, re-exec guard, env sync, tag-only deploys, rollback by tag, deploy log. Port the deploy-script tests.
- [ ] **T07.** Provisioning for a Swedish IaaS VM: ufw, SSH hardening, auditd, unattended upgrades. Key report outside the repository.
- [ ] **T08.** Fake-clock offset is honoured only when `STUDY_ENV=staging`. Startup refuses it in prod.
- [ ] **T09.** Runbooks: restore, PITR, SMS outage, daily dispatch check, release, key rotation.

**Acceptance:** staging is live by 2027-03-15. A recorded PITR drill on staging, and later on prod, meets RPO ≤ 5 min and RTO ≤ 4 h. Prod is live on PostgreSQL 18 by 2027-07-31.

**Human**

- Choosing the hosting and backup providers.
- DNS for the neutral domains.
- Secrets and the production key ceremony.
- Production deploys and drill sign-off.

### WP06 — Staff web, team roles and capability matrix

- **Goal:** each study role sees and does exactly what it needs.
- **Depends on:** WP02.
- **Traces:** REQ-STU-002, -003, -004; REQ-MDR-003; REQ-DAT-010; REQ-FBK-006. RDR-02 and RDR-07 must be approved. Do not repeat: BL-11.

**Tasks**

- [ ] **T01.** Member, role and delegation records. Appointment by the PI, audited. Membership ends when the account is deactivated.
- [ ] **T02.** Capability matrix (`packages/auth/capabilities.ts`) for pi, study_clinician, research_coordinator, data_manager, randomisation_custodian, statistician, monitor and operator. A table-driven test covers every route × role.
- [ ] **T03.** Route inventory: every route is listed with its capability, and an unlisted route fails the test.
- [ ] **T04.** Two-person approval primitive (request → second-person approve; both audited). Used by WP07, WP14 and WP16.
- [ ] **T05.** Deny-list test: no employer, union, reference-group or funder role, and no LLM SDK or AI environment variable.

**Acceptance:** the role × route matrix test is green, and the research coordinator cannot see answer values, inbound text or feedback text.

### WP07 — Study governance records and hard gates

- **Goal:** ethics, registration and change-control gates enforced in code.
- **Depends on:** WP06.
- **Traces:** REQ-GOV-001…005; REQ-STU-001; REQ-RND-007; I-01, I-02. RDR-12 must be approved.

**Tasks**

- [ ] **T01.** Study, sub-study, arm and protocol-version records. ProtocolConfig zod schema (offsets, windows, send window, quiet hours, feedback calendar, re-send rule, token validity, checklist reference-day rule, optional T1b).
- [ ] **T02.** Ethics-approval records: entered by one person, verified by the PI. Covers protocol, text and release IDs. Stores the decision and memo hashes, the law version and the minors' rule.
- [ ] **T03.** Gate triggers (I-01, I-02) and the two-person opening of enrolment.
- [ ] **T04.** Releases or protocol versions flagged "ändringsansökan krävs" stay inactive until a covering amendment is verified.
- [ ] **T05.** Release-activation record (app SHA, content release, build) for each sub-study phase.

**Acceptance:** gate tests prove that no creation path bypasses an unverified or uncovering approval.

**Human:** entering and verifying real approvals.

### WP08 — Recruitment, information, consent, eligibility, enrolment

- **Goal:** the human-mediated, consent-first funnel.
- **Depends on:** WP04, WP07.
- **Traces:** REQ-ENR-001…006; REQ-CON-001…009; REQ-ELG-001, -003. RDR-12 and RDR-13 must be approved. Do not repeat: BL-30, BL-21.
- **Reuse:** journalsystem `src/lib/validation/personnummer.ts` (age helpers); the minor-recompute concept.

**Tasks**

- [ ] **T01 (pilot).** Staff-entered prospects, with minimal data only. A test proves no health field exists before consent.
- [ ] **T02.** Oral-information record (script and text versions). Maturity assessment by a delegated member. Acute-risk include/exclude only.
- [ ] **T03.** Consent invite: single-use 7-day link to the called number. Pilot participants are blocked from the RCT by phone HMAC.
- [ ] **T04.** Consent page: adult or youth text with its hash, layered summary and full text, per-scope ticks, an affirmative act, and refusals recorded. Participant and data key are created in the same transaction. A receipt page lets the participant re-read the texts.
- [ ] **T05.** Age at consent from the date of birth: under 16 or 26 and over blocked; the minors' rule comes from the approval; daily `isMinor` recompute.
- [ ] **T06.** Eligibility decision per criterion with a reason code. Exclusion moves the participant to `excluded`.
- [ ] **T07 (RCT, after G3).** Static interest page: no SMS, ALTCHA, rate limit, +46 7x only, phone-HMAC dedupe, Art. 13 notice, channel code, query-string stripping.
- [ ] **T08.** Data from prospects who never join is handled only through a retention decision (WP16).

**Acceptance:** the pilot part of the M1 golden path. An e2e consent flow covers a 16-year-old with a maturity assessment and a blocked 15-year-old.

**Human**

- Call scripts.
- Approved texts.
- Delegations.
- Every call and every assessment.

### WP09 — Protocol scheduling

- **Goal:** response-independent plans materialised at activation.
- **Depends on:** WP03, WP07.
- **Traces:** REQ-SCH-001…003, -008…010; REQ-INT-005; REQ-ASM-008. RDR-03 must be approved.

**Tasks**

- [ ] **T01.** Materialiser in `packages/core`: intervention (28 days), crossover (fixed date), assessments (windows from ProtocolConfig). Computed in Europe/Stockholm with an injected clock. One transaction writes the plans, outbox rows and an audit row listing the IDs.
- [ ] **T02.** Static and integration invariants: nothing reads responses (import rule plus `app_worker` grants), and submitting or not submitting changes no plan.
- [ ] **T03.** DST suite for every transition date 2027–2029.
- [ ] **T04.** Participant send-time change, which rewrites only pending rows from the next local day, with an audit row.
- [ ] **T05.** Checklist attribution by token, using the frozen reference-day rule.
- [ ] **T06 (RCT).** Crossover hold or postpone with a reason, recorded as a deviation. A 7-day pre-start worklist.
- [ ] **T07.** Time-travel harness (staging): 160 or more synthetic participants over 400 days (used in WP18).

**Acceptance:** property tests show each planned SMS exactly once and inside the window. Crossover dates hold.

### WP10 — Content: daily checklist, personal goal, SMS templates, texts

- **Goal:** co-designed content, frozen and traceable.
- **Depends on:** WP04; humans author the content.
- **Traces:** REQ-INT-004, -006, -008…011; REQ-ACC-003; REQ-PRV-001. RDR-06, RDR-16 and RDR-17 must be approved. Do not repeat: BL-32, BL-38.

**Tasks**

- [ ] **T01.** Checklist schema test: three sections, Ja/Nej items, stable codes, no free text, no time or duration fields.
- [ ] **T02.** Goal catalogue and the goal-choice page (first page of the participant's own programme), stored encrypted as a code, with a static echo and weekly change with history.
- [ ] **T03.** SMS templates per purpose (§9 table): one GSM-7 segment test, variant chosen by day index only, STOPP footer, neutral wording.
- [ ] **T04.** Reviewer export (HTML/PDF) of each release, for the PI, the ethics annex and the reference group (content only, no data).
- [ ] **T05.** `CODESIGN-LOG.md` with decision IDs, and the per-item MDR boundary tests (pattern from `adhd-parent-material-design.md`) in `content/afa-20260248/CONTENT-DESIGN.md`.
- [ ] **T06.** Freeze pilot-1.0 by 2027-06-15 and rct-1.0 by 2027-12-15. Freeze guard on.

**Human**

- All authoring (PI, clinicians, focus group).
- Approving releases.
- Reference-group review (content only).

### WP11 — Clinician feedback

- **Goal:** click-to-send personal feedback behind a read link.
- **Depends on:** WP03, WP06.
- **Traces:** REQ-FBK-001…005, -007; I-11. RDR-05 and RDR-07 must be approved. Do not repeat: BL-24.
- **Reuse:** the Egenvård Veckoöversikt composer (concept).

**Tasks**

- [ ] **T01.** Feedback insert function with guards checked before the row is created: consent, phase, arm, withdrawal. `study_feedback` vs `study_admin` (category required). A refusal returns 409 and writes an audit row.
- [ ] **T02.** Composer showing raw data since the last feedback. Optional frozen phrase bank, inserted by hand. No totals.
- [ ] **T03.** Neutral notice SMS plus a message-only read token valid 14–30 days. The read page shows the crisis block and records `first_read_at`. Test that no feedback text reaches the outbox or provider payload.
- [ ] **T04.** Worklist from the protocol calendar and the clinicians' own sends only.
- [ ] **T05.** Fidelity fields (sent, delivered, read, length, SHA-256).

**Acceptance:** an e2e send and read. The wrong-arm send is refused. A test proves the worker cannot insert feedback.

**Human:** all feedback.

### WP12 — Safety review support

- **Goal:** every incoming item is seen by a named human, and the platform judges nothing.
- **Depends on:** WP03, WP04.
- **Traces:** REQ-SAF-001…005, -007; REQ-INT-012; I-05. RDR-04, RDR-10 and RDR-11 must be approved. Do not repeat: BL-23.

**Tasks**

- [ ] **T01.** Review items created in the same transaction as each source event. Test: exactly one per source.
- [ ] **T02.** Queue view (owned by `queue_owner`, value-blind, `pg_depend` test): oldest first, uncapped, paginated, exact count, team-wide. Mark-reviewed with an audit row.
- [ ] **T03.** `safety_queue_sla` monitor: counts only. Checklist weeks are excluded from the SLA.
- [ ] **T04.** Coded safety-contact, referral and harm records. Schema test: no free-text columns.
- [ ] **T05.** Inbound receipt (static, at most one per 24 h), built behind a flag that stays off until RDR-04 is approved.

**Acceptance:** the completeness invariants hold over the time-travel run.

**Human**

- The safety SOP.
- All reviews, contacts and referrals.
- Orosanmälan when required.

### WP13 — Instruments and assessments

- **Goal:** licensed instruments captured raw; follow-up without automated reminders.
- **Depends on:** WP04, WP09.
- **Traces:** REQ-ASM-001, -002, -005…007; REQ-ELG-002; REQ-SAF-008; REQ-PRV-005. RDR-08, RDR-09 and RDR-20 must be approved.
- **Reuse:** journalsystem ISI/PSS-10 scaffolds; `option-scores.ts`; `scoreValue`/`scoreResponses` (bare sum only).

**Tasks**

- [ ] **T01.** Instrument YAML with code, version, licence reference, item and option codes, and explicit option scores. Characterisation test for PSS-10 reverse keying.
- [ ] **T02.** `INSTRUMENTS.md` licence register: holder, scope incl. electronic administration and post-project maintenance, date. Gate G2.
- [ ] **T03.** Bare mechanical sum for the eligibility reviewer only, and only if the protocol cut-off exists. No label, no comparison. A snapshot test proves no other view renders an aggregate.
- [ ] **T04.** Assessment events per timepoint. An arm-masked list of open windows without a submission. Protocol-fixed re-sends, confirmed by a human in batch, with a contact attempt and audit row per participant.
- [ ] **T05.** Battery completeness test against the protocol: recovery questionnaire in both arms, tiling sickness-absence recall, concomitant care, demographics without employer.

**Human**

- Licences.
- Verbatim Swedish wording.
- Recall periods.
- Cut-offs.

### WP14 — Randomisation

- **Goal:** concealed allocation from an independent list.
- **Depends on:** WP07, WP08 (after G3).
- **Traces:** REQ-RND-001…006, REQ-RND-008; I-07. RDR-14 must be approved.

**Tasks**

- [ ] **T01.** `studyctl alloc import`: decrypt the list (age/X25519 recipient), verify the SHA-256 commitment, produce a balance report, require second-person verification.
- [ ] **T02.** `alloc` schema owned by `alloc_owner`, with no SELECT for app roles, and `alloc.assign()` (SECURITY DEFINER, pinned `search_path`). Arm codes sit in `alloc.slot` without a separate randomisation key; concealment rests on grants (RDR-14 custody decision). It runs inside the eligibility-confirmation transaction, fails closed when a stratum is exhausted, and writes an append-only allocation row.
- [ ] **T02a.** `pg_depend` test: `alloc.assign()` depends on no answer column except the demographics form's gender item; strata are non-health only (REQ-RND-008).
- [ ] **T03.** Allocation notice from frozen arm texts, queued inside the send window. Both plans materialised.
- [ ] **T04.** OQ suite: a separate test list, 10,000 or more simulated allocations, a concurrency test and a leakage test (no API or role reveals unused slots).
- [ ] **T05.** Reconciliation report (monthly and at each lock).

**Human**

- Generating the sequence (independent statistician).
- Custody: the list file arrives encrypted to the custodian; the residual risk that a database-owner operator could read `alloc.slot` goes into the risk file and the DPIA input.
- Two-person activation.

### WP15 — Withdrawal, STOPP, DSR and erasure

- **Goal:** withdrawal takes effect immediately everywhere; rights requests are handled lawfully.
- **Depends on:** WP03, WP09.
- **Traces:** REQ-WDR-001…007; I-10. RDR-15 must be approved. Do not repeat: BL-14, BL-15.

**Tasks**

- [ ] **T01.** `withdrawParticipant(scope, channel, actor)`: one transaction, idempotent, fail-closed audit. Cancels scheduled, claimed and uncertain rows; revokes tokens; ends plans; blocks feedback; stores the counts.
- [ ] **T02.** Self-service page: scope choice, no one-time code, no required reason.
- [ ] **T03.** Tolerant STOPP across all phone-hash matches. One confirmation SMS. Multi-match review list.
- [ ] **T04.** Staff-recorded withdrawal with the effective time.
- [ ] **T05.** DSR register with a 2-working-day forwarding deadline to the controller. Art. 20 export absent.
- [ ] **T06.** `studyctl erase`: controller decision reference required, dry-run then apply, destroys the data key, writes a tombstone and an audit row. Hash chain intact.
- [ ] **T07.** Phone change verified by a staff call. Tokens sent to the old number revoked. Deviation if a message reached a reassigned number.

**Acceptance:** integration tests show zero sends, zero valid tokens and no feedback after withdrawal, including in-flight claims.

### WP16 — Research export and data lifecycle

- **Goal:** analysis-ready, pseudonymised data; no wrongful deletion; a readable archive.
- **Depends on:** WP08–WP15.
- **Traces:** REQ-DAT-001…007, -009, -011, -012; REQ-FBK-007; REQ-ENR-005. RDR-18 must be approved. Do not repeat: BL-16, BL-17, BL-25.

**Tasks**

- [ ] **T01.** `studyctl export` writes an export-run record and an audit row with the file hash. Output is encrypted to the controller's recipient key.
- [ ] **T02.** Outcomes package (blinded A/B; arm-revealing datasets excluded until the SAP-lock CHG) and process package (daily, feedback events, delivery, deviations). Day offsets plus year-month instead of calendar dates. Codebook generated from the instruments.
- [ ] **T03.** Key file as a separate two-person export, to the controller only.
- [ ] **T04.** CONSORT counter: one pure module with characterisation tests.
- [ ] **T05.** Lock exports and hashed dumps (T1 lock and final lock).
- [ ] **T06.** `studyctl retention plan|apply`, driven by a decision reference. No other deletion path exists (catalogue test: no DELETE grants).
- [ ] **T07.** Archive package in open formats (CSV/JSON plus PDF/A) with a checksum manifest, delivered decrypted to the controller's archive over a secure channel. A readability test opens the package without processor keys.
- [ ] **T08.** Golden-file tests on a synthetic full study.

**Human**

- Approving exports.
- Receiving the key file and archive package.
- Retention decisions.

### WP17 — Accessibility

- **Goal:** WCAG 2.1 AA on every participant page.
- **Depends on:** WP04, WP08, WP10.
- **Traces:** REQ-ACC-001, -002.

**Tasks**

- [ ] **T01.** axe checks in Playwright CI over all participant routes and states.
- [ ] **T02.** Manual checks with VoiceOver (iOS) and TalkBack (Android) on real devices. Keyboard and zoom checks. The BankID third-party step is noted if used.
- [ ] **T03.** Draft the accessibility statement for the controller to publish.

**Human**

- Real-device checks.
- The external audit.
- Publishing the statement.

### WP18 — Validation and release management

- **Goal:** evidence that the system does what the ethics description says, before real participants.
- **Depends on:** all pilot WPs.
- **Traces:** REQ-SCH-015; REQ-OPS-007; REQ-SEC-009, -010; REQ-RND-005; REQ-DOC-007. Do not repeat: BL-35.

**Tasks**

- [ ] **T01.** `docs/validation/validation-plan.md`: OQ scripts per journey; the pilot as performance qualification; acceptance criteria (fewer than 2 system-caused missed windows per 100 sends; zero sends after withdrawal).
- [ ] **T02.** Soak and chaos test: 200 synthetic participants × 28 days on a compressed clock, the worker killed mid-send, both DST dates. Zero duplicates and zero unexplained misses.
- [ ] **T03.** Threat model and OWASP ZAP baseline before G3. External pen test before G3 (pilot surface) and G5 (full).
- [ ] **T04.** Load test before G5: 160 sends/min, webhook burst, 80 concurrent pages.
- [ ] **T05.** Release notes generated from CHG records, with CONSORT-EHEALTH change notes. Signed tags. `/version`.
- [ ] **T06.** Pilot technical validation report (G4).

**Human**

- UAT sign-off.
- Pen-test contracting.
- Gate approvals.

### WP19 — Regulatory documentation

Phases follow §14.

- **Traces:** REQ-GOV-007, -009, -010; REQ-MDR-004; REQ-DOC-004…006; REQ-SAF-009; REQ-ACC-002.

**Tasks**

- [ ] **T01 (human, G0–G2).** Verify every EXT source cited in the system description against the primary text, and set the status to VER with name and date.
- [ ] **T02.** Intended-purpose statement for the study system (`intended-purpose-statement.md`), with an MDCG 2019-11 rev.1 walk per function. Replaces the plan's earlier reliance on Egenvård IUD v2.3.
- [ ] **T03.** Sponsor MDR qualification memo template (RDR-01).
- [ ] **T04.** System description v1.0 for the pilot application, generated from the REQ and RDR set and tagged. Records that the system is new and reuses journalsystem components (RDR-22).
- [ ] **T05.** DPA v1.3-equivalent for the study plus study annex; sub-processor list; Object Lock and erasure clause.
- [ ] **T06.** Controller DPIA input pack: IMY criteria, risks including minors, employees, employer and funder disclosure, keys next to data, inbound text at 46elks, recruitment ads.
- [ ] **T07.** Art. 30 input; adult and youth participant privacy notices (6(1)(e) + 9(2)(j) + 89).
- [ ] **T08.** Research statute section, `regelverk-forskning.md`: EPL with SFS 2026:1229, GDPR Art. 89, DSL, OSL 24:8, Arkivlagen, DOS-lagen, lag 2021:600 / HSLF-FS 2021:32, AI Act, DSA Art. 28, NIS2 (Cybersäkerhetslagen 2025:1506).
- [ ] **T09.** Study risk file (RSK-nn, ISO 14971-style).
- [ ] **T10.** Safety and enrolment SOP drafts. Breach procedure with the processor → controller 24 h step.
- [ ] **T11.** Copy the Läkemedelsverket reply into `docs/evidence/`.
- [ ] **T12.** System description v2.0 (G4), archive plan, final review (G7).

**Human:** every signature and submission. The controller owns the DPIA, notices and statement.

### WP20 — Operations during conduct and close-out

**Traces:** REQ-OPS-008, -009; REQ-AUD-004; REQ-DAT-006, -008.

**Tasks**

- [ ] **T01.** Daily dispatch check, weekly deviation review, monthly allocation reconciliation, and quarterly logguppföljning, each with a runbook and evidence record.
- [ ] **T02.** Node 26 → 27 upgrade at the pilot→RCT boundary only, with re-validation and a CHG record.
- [ ] **T03.** Summer operator and clinician rota (Q-23).
- [ ] **T04.** T1 lock (G6) and final lock (G7). Archive handover, destruction record and decommissioning. Domain and number continuity per Q-24.

## 12. Verification and validation strategy

*Detailed per WP in §11 (especially WP18). In summary:*

- **Tests carry their IDs.** Every REQ has a test whose title includes the REQ ID, or a named inspection, demonstration or analysis record.
- **Invariant tests in CI:** boundary imports, route inventory, tripwire words, terminology, freeze guard.
- **Simulation:** an injectable clock plus a staging time-travel run of the full 12-month journey for at least 160 synthetic participants across all DST dates 2027–2029.
- **Qualification:**
  - OQ on staging before G3 and G5, including the randomisation OQ;
  - the pilot serves as performance qualification of the production configuration;
  - external pen test and load test before G5.
- **Pilot technical validation report** (G4). Its criteria include fewer than 2 system-caused missed send windows per 100 scheduled sends, and zero sends after withdrawal.

## 13. Change control

Change classes are Standard, Normal, Kritisk and Kritisk-Studie (`claude-code-playbook.md` §4).

- **Kritisk-Studie triggers (from G2):**
  - participant-facing text, ads or channels;
  - timing or frequency;
  - instruments, items or windows;
  - eligibility;
  - identity or consent method;
  - arms, strata or crossover;
  - data categories, flows or sub-processors (including AI);
  - the safety routine;
  - retention or archiving;
  - any feature on the CLAUDE.md MDR list (these also need a new IUD row).
- **Records.** Each such change gets a CHG record under `changes/CHG-nnnn.md`. It holds the class, IDs, risk assessment, and the PI's written "ändringsansökan behövs? ja/nej + skäl". If the answer is yes, code refuses to activate the release or protocol version until the amendment is recorded and verified (REQ-GOV-005).
- **Release notes** are generated from CHG records and carry the CONSORT-EHEALTH 5-iii change notes (REQ-DOC-007).
- **Approvals.** In a solo-owner repository, approvals are recorded in CHG and RDR records, not by CODEOWNERS alone, because a PR author cannot approve their own PR.

## 14. Regulatory documentation programme

| Phase | By gate | Documents |
|---|---|---|
| A | G0 / G2 | Roles and data-flow memo. Sponsor MDR qualification memo (template → signed). Intended-purpose statement for the study system. System description v1.0 (`system-description/v1.0.md`, tagged; hash on the ethics approval; states that the system is new and reuses journalsystem components — RDR-22). DPA plus study annex draft (processor and sub-processors). RDR-01…22 reviewed. Legal-opinion questions. Läkemedelsverket reply copied into `evidence/`. Every cited source verified. |
| B | G3 | Intended-purpose statement final (an MDCG walk for each function). Controller study-DPIA input pack (IMY criteria; minors; employees; employer and funder disclosure; keys next to data; inbound text at 46elks; recruitment ads; NIS2 flow-down). Art. 30 input. Adult and youth participant privacy notices. `regelverk-forskning.md` (EPL incl. SFS 2026:1229, GDPR Art. 89, DSL, OSL 24:8, Arkivlagen, DOS-lagen, lag 2021:600 / HSLF-FS 2021:32, AI Act, DSA Art. 28, Cybersäkerhetslagen 2025:1506). Content rules (adapted from Egenvård materialguide-sv). Breach procedure (processor → controller within 24 h). Key management. Runbooks. Safety SOP and enrolment SOP drafts. Content design doc. Validation plan. DMP and codebook spec. Risk file (RSK-nn). Accessibility statement draft. |
| C | G4 | System description v2.0. DPIA re-check. Registry text. Pilot validation report. Randomisation plan (statistician). Archive plan. |
| D | G7 | Archive package manifest. Final regulatory review. Destruction record. |

## 15. Open questions for the sponsor

Each question has the default this plan assumes until it is answered.

| ID | Question | Default assumed | Needed by |
|---|---|---|---|
| Q-01 | Which sub-studies does each of the three ethics applications cover, and when? | (1) focus group, (2) pilot, (3) RCT plus post-RCT interviews | G0 |
| Q-02 | Who is forskningshuvudman/controller per application (Region Stockholm/SLSO vs KI; Art. 26)? | Region Stockholm/SLSO | G0 |
| Q-03 | Who is the processor/operator (Klara Psykiatri AB?), what role do its staff have, and what procurement route applies (LOU)? | Klara Psykiatri AB as sole processor; staff hold no study role | G0 |
| Q-04 | Which hosting and backup providers? What is the status of the 46elks DPA? Is there a second SMS provider? | Swedish IaaS + Swedish/EU Object Lock; 46elks DPA pursued | G0 / G3 |
| Q-05 | Which recovery-behaviour questionnaire is given to both arms? What role do daily registrations play? | Questionnaire both arms; daily = process/adherence | G2 |
| Q-06 | Exact Swedish versions and licences of ISI, PSS-10, turnover, sickness absence and recovery instruments; recall periods; any register linkage (personnummer)? | Licensed verbatim versions; no personnummer | G2 |
| Q-07 | Eligibility criteria and cut-offs; exclusions (acute risk, ongoing treatment, language) | Cut-offs per protocol; acute risk assessed in the call | G2 |
| Q-08 | Do clinician feedback and referrals count as hälso- och sjukvård? Which vårdgivare's journal? What are the clinicians' employer and capacity? | Research record; referrals journaled by the clinician's vårdgivare | G3 |
| Q-09 | EPM consent route for 16–17-year-olds (own consent plus maturity; guardian path?); orosanmälan routine owner | Own consent; not-mature excluded; SOP covers orosanmälan | G2 |
| Q-10 | Is the identity assurance at consent acceptable (oral call + SMS link vs BankID)? | Oral call + SMS link | G2 |
| Q-11 | Randomisation plan: strata, block sizes, who is the independent statistician? | Gender (merged small categories); blocks 2/4/6 | G4 |
| Q-12 | Timepoint windows; re-send rule; T1b for the wait-list; estimands after crossover | T1 R+28 (7–10 d); T2 R+91 ±14; T3 R+182 ±21; T4 R+365 ±30; 2 re-sends | G2 / G4 |
| Q-13 | Feedback calendar; clinician staffing and deputy rota; SLA; pause/stop rules; DMC decision | Days 4, 7, 11, 14, 18, 21, 25, 28; SLA 1/2 working days; no DMC, harms reviewed by PI | G3 |
| Q-14 | Checklist reference day ("idag"/"igår"), send window, token validity, late-registration rule | Decided in co-design and frozen in pilot-1.0 | G3 |
| Q-15 | Participant languages (Swedish only, justified?); who publishes the accessibility statement? | Swedish only as an explicit eligibility criterion; the controller publishes | G2 |
| Q-16 | Recruitment channels; social-media ad rules (DSA Art. 28 for minors; no health targeting); channel codes; incentives (outside the platform) | Coarse channel codes; no profiling to minors | G4 |
| Q-17 | Archive authority and e-archive format; gallringsbeslut; Object Lock period | Region archive; format agreed by G4 | G4 |
| Q-18 | Which trial registry? Is the pilot registered too? | Register both | G3 / G5 |
| Q-19 | Research participant insurance | Sponsor resolves per application | G2 |
| Q-20 | Funder reporting format | Aggregate only, n<5 suppression | G4 |
| Q-21 | Code ownership and licence towards Klara Psykiatri and the forskningshuvudman (e.g. perpetual licence, source access, open licence such as EUPL-1.2); the owner's legal relationship with Klara Psykiatri AB; COI declarations; the contracting chain (who signs the DPA, sub-processor status of the owner's company) | Owner keeps the code; Klara and the forskningshuvudman get a perpetual licence with source access; COI declared | G0 |
| Q-22 | Owner capacity January–July 2027 and who funds it; funding for two pen tests, an accessibility audit and hosting | ≈ 0.8 FTE; costs in the project budget or Klara | G0 |
| Q-23 | Production operator and deputy for 2027–2029, incl. summers and the 07:00–21:45 send window; who holds production access | Named Klara staff, with the owner as deputy, which makes the owner a sub-processor | G0 / G3 |
| Q-24 | Who registers and holds the neutral domain and the 46elks number, and for how long after 2030; can the journalsystem Idura tenant and 46elks account be reused? | Registered by the controller or Klara; kept ≥ 5 years after close, then redirected to a static notice | G0 |
| Q-25 | Does Afa need to be told that the study runs on a new system reusing journalsystem components (grant terms UNVERIFIED)? How is this stated in the ethics applications? | The PI informs Afa; system descriptions state it plainly (RDR-22) | G2 |
| Q-26 | Self-managed Swedish IaaS VM, or a managed EU PaaS/DBaaS that Klara could run with less specialist skill (only if it supports RDR-19's role model)? | Self-managed VM with the ported journalsystem chain | G0 |
| Q-27 | NIS2 (Cybersäkerhetslagen 2025:1506) supply-chain and incident requirements passed down by the controller | Accepted in the DPA annex | G3 |
| Q-28 | Option-value questions: may an external server use the KI or Karolinska REDCap API (DET or polling, version freeze)? Can Karolinska Trial Alliance provide randomisation? | Ask now; answers do not block | G4 |

## 16. Risk register (summary)

The full study risk file (RSK-nn, ISO 14971-style hazards with design, protective and information controls) is a WP19 deliverable. Top risks:

| ID | Risk | Mitigation |
|---|---|---|
| RSK-01 | The sponsor's memo concludes the intervention is MDSW, changing the authority route and timeline | Memo before G2; stop condition; truthful framing audit (RDR-01) |
| RSK-02 | Baseline remediation and the study build slip past the pilot window | G1 kill criteria; randomisation and the public page deferred past the pilot; no July pilot |
| RSK-03 | A missed or duplicate daily SMS (protocol deviation in a sleep study) | At-most-once dispatch, quiet hours, dead-man switch, time-travel suite (RDR-03) |
| RSK-04 | A send after withdrawal | One withdrawal service; dispatcher re-check; integration tests (RDR-15) |
| RSK-05 | A distress message unseen | Inbound storage, receipt with crisis numbers, complete queue, SLA counts, SOP (RDR-04, RDR-10) |
| RSK-06 | Feature creep across the MDR boundary (scores, reminders, progress, AI) | Tripwires, invariant tests, RDR-before-REQ rule |
| RSK-07 | Allocation leakage | Independent list, dedicated key, no slot API, reconciliation (RDR-14) |
| RSK-08 | Primary-outcome design defect reaches the ethics application | RDR-20 before G2 |
| RSK-09 | Legal uncertainty on journal duty, OSL outsourcing and minors | Opinions commissioned at G0, needed at G3 |
| RSK-10 | 46elks DPA unresolved, or an SMS outage | DPA or written acceptance; adapter with a second provider |
| RSK-11 | Runtime EOL during follow-up | PostgreSQL 18 from the start; one Node upgrade window in Q4 2028 |
| RSK-12 | Unblinding through process data | Blinded export excludes arm-revealing datasets (RDR-18) |
| RSK-13 | Coordinator and clinician capacity | Staffing derived from about 22 per month; worklists; deputy rota |
| RSK-14 | Workplace contamination (colleagues in different arms) | Recorded as a protocol limitation; no workplace identifiers collected |
| RSK-15 | Greenfield schedule slip: the pilot system is not ready by early August 2027 | Kill criteria 2027-02-19 / 03-31 / 07-30 (ADR); pilot-minimum scope; randomisation and the public page deferred |
| RSK-16 | Klara Psykiatri cannot maintain the TypeScript + PostgreSQL stack | Written statement by 2027-01-31; Django variant pre-approved; managed DBaaS option (Q-26) |
| RSK-17 | SMS links distrusted (fraud warnings) or filtered as unknown sender (iOS) | Co-design the sender name and wording; "spara numret" vCard; information given in the call; read rates measured in the pilot |
| RSK-18 | Recycled or shared phone numbers answer the 3-, 6- and 12-month questionnaires | Name and age-band check on the questionnaire start page; contact attempt by phone for T4; deviations recorded |
| RSK-19 | Erasure versus immutable ledgers and Object Lock | Per-participant data-key destruction on a controller decision; backups expire under the documented lock period (RDR-15, RDR-21) |
| RSK-20 | Domain or number lapses after 2030, so old links can be hijacked | Ownership and continuity per Q-24; tokens expire; a static notice page after close |

## History

| Date | Version | Change |
|---|---|---|
| 2026-12-09 | 0.1 | Stack-independent sections: scope, roles, regulatory position, study→system mapping, gates G0–G7, change control, documentation programme, open questions, risks |
| 2026-12-10 | 0.2 | §7–§10 for the separate study system (owner decision): architecture, data model and invariants, journeys, reuse and porting |
| 2026-12-10 | 0.3 | §11 work packages WP00–WP20; §2/§4/§6/§14 re-based; Q-21…Q-28, RSK-15…RSK-20; moved to `mammaspappa/study-core` |
