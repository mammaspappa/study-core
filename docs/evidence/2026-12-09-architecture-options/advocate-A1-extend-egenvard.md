<!-- Planning evidence, architecture options review 2026-12-09. Snapshot; not maintained. -->

# Advocate case — A1-extend-egenvard

**Option.** A1: Extend Egenvård in place. Single production language: TypeScript on Node 26 LTS, Next.js 16 App Router, Prisma 7.10.x (pinned), PostgreSQL 18 and pg-boss 12. The work closes the BL-01…BL-40 baseline defects, adds a study module behind DEPLOYMENT_MODE=study, splits the app into three containers from one image (participant-web, staff-web, worker) with one PostgreSQL role per container, and ports the hardened journalsystem pieces, which use the same stack, as code.

**Summary.** A1 keeps the language and framework Egenvård already uses and treats the study as a bounded module inside the existing repository (mammaspappa/egenvard). It is not a rewrite. It is still a large job: the study needs a new domain model, and the platform has 40 baseline defects to close or isolate first.

The case for A1 has six parts.
(1) The login-free parts the study needs already exist in this stack, in two forms. Egenvård has rough first versions:
- 256-bit hashed SMS tokens
- a 46elks client and scheduler
- the STOPP webhook
- AES-256-GCM field encryption with an HMAC blind index
- an append-only consent ledger
- an immutable audit table
- a clinician click-to-send SMS path (Veckoöversikt)
- an operator compliance dashboard

journalsystem, the sibling in the same stack, has hardened versions in production:
- trusted-IP extraction
- an IP-allowlisted 46elks webhook
- fetch timeouts
- Idura BankID over OIDC (PKCE, nonce, JWKS)
- mandatory-MFA gates and a role-to-capability module
- OTP step-up
- encrypted base backups, WAL and PITR
- a cron watchdog and env-parity checks
- deploy self-update guards, docs-aware CI and a PR compliance template

Porting is mostly copying code, not re-implementing it.
(2) The regulatory documents already cover a research-institution customer: the intended-use declaration v2.2 with its platform-vs-sponsor split, DPIA v2.4, the Art. 30 records and the DPA. The Läkemedelsverket reply was written about this platform family's score-free form collection. The study needs amendments to these documents (IUD v2.3, DPIA v2.5, a DPA study annex), not a new corpus.
(3) One production language, TypeScript, plus the SQL and Bash already in the repo. That keeps the skills Klara Psykiatri needs after the project to the most widely used language on GitHub. It is also what Claude Code and the owner already use daily, with established plan, progress, ADR and adversarial-review conventions.
(4) The risk that comes with the stack can be designed down:
- Next.js has had repeated critical RCEs in React Server Components (Dec 2025, Oct 2026).
- Each container gets its own least-privilege PostgreSQL role. The public role can only EXECUTE SECURITY DEFINER functions. The worker role has no SELECT on response-value columns, so the MDR "never decide sends from answers" rule is also enforced by database grants.
- Cache Components, Server Actions and Image Optimization are disabled.
- A monthly patch window follows Vercel's monthly security releases, with out-of-band fixes for criticals.
(5) Starting on PostgreSQL 18 and Node 26 means no database major upgrade before 2030. Only one planned Node upgrade (before 2029-04-30) and one or two framework upgrades are needed. They are scheduled outside measurement windows.
(6) A1 gives the earliest credible date for a production-grade pilot, about end of May 2027, which matches the timeline pressure.

The honest costs:
- 40 baseline defects (RLS is inert, audit fails open, dispatch is unsafe, delivered content cannot be reconstructed, retention purges data, CI has never been green) must be closed or isolated before any study work counts.
- About 49k lines of code that the study does not use (journal, meetings, Patientregistret, Leyr, editor, AI) still ship and must be shown to be unreachable in study mode.
- The study changes the commercial platform's own non-MDR documents.

The kill criteria are dated and measurable, so A1 can be abandoned early, by 2027-02-15 at the latest for the build gate, if inherited defects prove too costly.

## Languages and stack

| Component | Choice | Alternatives compared | Why |
|---|---|---|---|
| Participant-facing web (study information, interest registration, OTP, consent, daily checklist token pages, questionnaires, withdrawal) | TypeScript + Next.js 16 App Router on Node 26 LTS, run as the `participant-web` container (APP_SURFACE=participant, route allowlist in src/proxy.ts and authorisation in every handler). Pages are server-rendered with progressive enhancement and next-intl (sv default). Disabled: Server Actions, Cache Components ('use cache'), Image Optimization/sharp. | (a) A minimal TS HTTP server (Hono/Fastify + server-side templates) in the same repo. Much smaller framework attack surface, but the existing token page, renderer, i18n and component library would be rewritten. (b) SvelteKit or Astro. Lighter, but a second web framework. (c) Django/Python or Phoenix/Elixir. A second language and the Egenvård code could not be reused. (d) Go + templ/htmx. Smallest runtime surface, but a new language for Klara Psykiatri and nothing to reuse. | The token-link flow, page renderer, encrypted form submission and sv/en i18n already exist here (src/app/[locale]/(patient)/material/[token], src/lib/tokens/generate.ts). Next.js has a documented LTS policy and, since July 2026, a monthly security release programme, which gives a predictable patch cadence. Its RCE record is the main weakness. A1 contains that risk with a least-privilege DB role, avoids the vulnerable feature sets and keeps escape hatch (a) as a kill criterion: rewrite only the participant surface in Hono, still TypeScript, sharing the same packages. |
| Staff web (PI, clinicians, research assistants, statistician, data manager, monitor) | The same Next.js 16 codebase as the `staff-web` container (APP_SURFACE=staff) on a separate hostname. next-auth 4.24.15 credentials + TOTP (otplib) and BankID via Idura OIDC ported from journalsystem (src/lib/bankid/idura.ts, bankid-login.ts, bankid-state-cookie.ts, two-fa-gate.ts). MFA is mandatory and the session expires after 8 h. | (a) Better Auth (TS; its team now maintains Auth.js). The likely long-term target, but a migration with no study value before the pilot. (b) Keycloak (Java) as a separate IdP. A strong standard, but a new service to run. (c) A region or KI IdP (SAML/SITHS). Best for a long-lived regional deployment, but onboarding times are unknown. (d) Admin UI in Django or Retool. A second stack, or a US sub-processor. | The existing clinician UI, Veckoöversikt send path, review queue and compliance dashboard are here. journalsystem's hardened auth is the same framework (next-auth v4 + jose) and ports directly. next-auth v4 is security-maintained (4.24.15, July 2026) with no stated EOL. A migration to Better Auth is a planned post-pilot option, and a kill criterion applies if v4 patches stop. |
| Background worker (schedule materialiser, SMS dispatcher, delivery reconciliation, heartbeats, wait-list crossover, export jobs) | TypeScript `worker` container (a separate Node entrypoint from the same image) using pg-boss 12 only for cron triggers (tz Europe/Stockholm). Dispatch is our own claim loop: SELECT … FOR UPDATE SKIP LOCKED on scheduled_messages with a lease, plus a single-instance advisory lock. | (a) Go dispatcher service. Excellent for a long-running daemon, but it duplicates the domain, encryption and audit code in a second language. (b) Python Celery/RQ. Needs Redis, a second language and a second datastore. (c) Elixir Oban. Robust, but a new language. (d) pg_cron + PL/pgSQL only. Few moving parts, but the 46elks HTTP calls would have to run from the database. (e) graphile-worker (TS). A drop-in alternative if pg-boss stalls. | It shares the encryption, token, audit and template code with the web app, so there is one implementation of the SMS rules. Only PostgreSQL is needed, with no extra infrastructure. pg-boss is actively released but has a single maintainer, so it is reduced to a cron trigger behind a thin adapter. The correctness-critical claim, idempotency and recovery logic is our own SQL and is tested directly. Moving the worker out of src/instrumentation.ts (BL-12) is required anyway. |
| Database | PostgreSQL 18 (community EOL about November 2030), with separate LOGIN roles app_staff (RLS on study membership), app_public (EXECUTE on pub_* SECURITY DEFINER functions only), app_worker (no SELECT on response-value columns) and migrator/owner. Audit rows are insert-only with UPDATE/DELETE/TRUNCATE triggers and a SHA-256 hash chain. | PostgreSQL 16, as today: EOL November 2028, inside follow-up. PostgreSQL 17: EOL about November 2029, before project end. Managed DBaaS from an EU provider: less operations work, but another sub-processor and less control over WAL encryption. MariaDB or SQLite: not considered, because the RLS, SKIP LOCKED and tz handling are needed. | PG 18 means no database major upgrade during the project. Postgres tzdata (AT TIME ZONE 'Europe/Stockholm') is the authoritative DST calculation. Role and grant separation turns the MDR and data-protection rules into database facts that tests can prove. |
| Data access / ORM | Prisma 7.10.x, pinned (npm `latest` now points to 8.x). TypedSQL/$queryRaw is used for the claim loop and the pub_* functions. Migrations are hand-reviewed SQL. | Prisma 8 (RC; Prisma 7 keeps fixes for 18 months after 8 reaches GA). Drizzle or Kysely (lighter and SQL-first, but would mean rewriting 24 models and 22 migrations). Raw node-postgres. | The existing schema, migrations and withRLS() helper are Prisma 7. The upgrade to Prisma 8 is evaluated in summer 2027, before the RCT freeze, or else in a 2028 window. |
| SMS provider | 46elks REST API (Swedish, EU) through fetchWithTimeout. A virtual number is the sender so STOPP and replies work. whendelivered callbacks and inbound sms_url go to an IP-allowlisted webhook with a path secret. Tokens are base64url (43 characters) so a message fits one segment. | Twilio (US, excluded). Sinch (SE), Link Mobility (NO), GatewayAPI (DK): all usable through the same SmsProvider interface if the 46elks DPA (BL-39) fails. | Fixed by F5 and already integrated in both repos. An adapter interface keeps a provider switch to about a week. |
| Participant identity assurance | SMS OTP to the registered phone (journalsystem utlatande-otp generalised into ParticipantOtp: 5 min expiry, 60 s re-issue, 5 attempts). Optional BankID via Idura OIDC. A researcher-verified phone call with oral information recorded on the consent row. | Direct BankID RP API (needs a bank agreement and certificate handling). Freja eID, Signicat, GrandID. SMS OTP only (weaker for consent). | Etikprövningsmyndigheten (EPM) accepts electronic consent if the method confirms the right person. Oral information is required by the application anyway. The Idura integration already runs in journalsystem. |
| Bot and SMS-pumping protection | ALTCHA (MIT, self-hosted proof-of-work, no cookies, no third party). PostgreSQL-backed rate limits keyed on the trusted last X-Forwarded-For hop, the phone hash and the /24 prefix. Only +46 7x mobile numbers are accepted. A global daily OTP budget with an operator alarm and a hard cap. A honeypot field. | Cloudflare Turnstile, hCaptcha, reCAPTCHA (third-party scripts or trackers on participant pages, excluded by F1 and T14). No captcha (exposes the OTP budget). | Meets 'no trackers' and still defeats the main threat: international premium SMS pumping is blocked structurally by the +467 restriction. |
| Randomisation sequence generation | Done outside the system by the independent statistician in their own tool (for example R or Stata). The system imports a sealed allocation table through a statistician-only role, stores it encrypted with a SHA-256 receipt and reveals one slot per randomisation. | In-app CSPRNG generation (breaks the 'sequence generated by an independent statistician' requirement). REDCap randomisation module (KI offers it; would split the trial record across two systems). Sealed envelopes. | CONSORT 17a/18/19: whoever generates the sequence is independent and enrolling staff cannot see it. R or Stata stays on the statistician's desk and adds no maintained language to the system. |
| Research export and codebook | A TypeScript export job in the worker that writes long-format CSV, an event table, a state-transition table, a JSON and Markdown codebook generated from the instrument definitions, and a separately encrypted key file. Analysis is done offline in R, Stata or SPSS by the research team. | Python/pandas exporter (a second language). Direct database access for the statistician (breaks pseudonymisation and audit). REDCap export. | It uses the same definitions (item codes, content releases) as the runtime, so the codebook cannot drift from what was delivered. |
| Content (SMS templates, checklist items, recommended-activity list, information and consent texts, instruments, crisis information) | Content stored as code under content/afa-20260248/<substudy>/ (Markdown/JSON) and hashed into a ContentRelease manifest at build. The in-app editor is disabled in study mode. | Egenvård's in-app material editor (BL-18 destroys field identity on every save). A headless CMS such as Strapi or Directus (a new host or sub-processor and a second audit trail). | Every content change becomes a reviewed, tagged PR with a Kritisk-Studie classification. That gives the per-phase freeze and the CONSORT-EHEALTH 5-iii trace at almost no cost. |
| Hosting and operations | Docker Compose per instance (dev, staging/UAT, pilot-prod, rct-prod) on a Swedish/EU IaaS VM: the provider must be named (BL-40); candidates listed in docs/deployment.md are GleSYS, Binero, City Network and Bahnhof. Caddy for TLS and host routing. journalsystem's encrypted backup, WAL and PITR scripts to EU S3-compatible storage with Object Lock. cron-watchdog, alert.sh, and an external dead-man's switch on a separate EU host. | Kubernetes (too heavy for about 200 participants). Region Stockholm-hosted infrastructure (best data-locality story, unknown lead time; would be a kill criterion if required). PaaS with US parents (excluded). | The same model journalsystem already runs in production with the platform-admin tooling, and it can be run by one operator. |
| Quality and test tooling | Vitest (unit and integration against a real PostgreSQL 18 service container), fast-check property tests for scheduling, DST and claims, Playwright + axe-core for participant flows, dependency-cruiser and ESLint no-restricted-imports rules for the MDR invariants, a traceability guard test, a migration smoke test and pnpm 11 with frozen lockfiles. TypeScript 5.9, then TypeScript 7 (Go-native tsc) once Next.js and typescript-eslint compatibility is confirmed. | Jest or Cypress (no advantage). Writing the invariants as documentation only (not machine-checked). | Turns the regulatory tripwires (T1–T16) into failing builds and keeps the Claude Code edit, test and fix loop fast. |

## Architecture

REPOSITORY AND MODULES. A1 extends mammaspappa/egenvard: about 49k lines of TS/TSX in 295 files, about 5.3k lines of tests, last commit 3c53f49 on 2026-04-16.
- New domain code lives in src/lib/study/**. It covers enrolment, consent, allocation, plans, dispatch, questionnaires, review, withdrawal and export.
- Participant routes live under src/app/[locale]/(participant)/: /t/[token], /studie, /anmalan, /samtycke/[token] and /avbryt/[token].
- Staff routes live under src/app/(staff)/studie/**. The worker entrypoint is worker/index.ts.
- Frozen content lives in content/afa-20260248/** and the study documents in docs/studies/afa-20260248/**.
- DEPLOYMENT_MODE=study turns on a route allowlist and turns off journal, meetings, calendar, Leyr, Patientregistret, the material editor, branching, the GroupProgressBar, score totals and severity labels, and the Veckoöversikt AI. A test asserts that every non-allowlisted route returns 404 in study mode.

RUNTIME TOPOLOGY. Each instance runs one OCI image, built once per release tag, as three processes plus infrastructure:
- participant-web (APP_SURFACE=participant): public hostname with a neutral domain (RC-10), connects as DB role app_public. That role has no table privileges, only EXECUTE on pub_* SECURITY DEFINER functions: pub_register_interest, pub_issue_otp/verify_otp, pub_resolve_token(hash), pub_submit_checklist, pub_submit_questionnaire, pub_record_consent, pub_withdraw, pub_ingest_delivery_receipt and pub_ingest_inbound_sms. The 46elks webhooks land here under an IP allowlist and an unguessable path segment.
- staff-web (APP_SURFACE=staff): a separate hostname, MFA-only, optionally IP-restricted to the region or KI network. Connects as app_staff, with RLS keyed on study_members through app.current_user_id.
- worker: one instance holding a pg advisory lock. Connects as app_worker, which can read and write plans, scheduled_messages, tokens, heartbeats and the audit log but has no SELECT on response-value columns. Dispatch therefore cannot read answers; this is a database-level guard for tripwires T2 and T3.
- db: PostgreSQL 18 with encrypted, off-site WAL archiving. The migrate job runs as the owner role.
- caddy: TLS and host routing, bound to 127.0.0.1 upstreams (fixes BL-06).

INSTANCES. dev (synthetic data, 46elks dryrun), staging/UAT (synthetic), pilot-prod and rct-prod. Each production instance has its own database, keys, env and archive handover and runs one sub-study under its own ethics Dnr. Claude Code never connects to production.

DATA MODEL (new or reshaped)
- Study.
- SubStudy: focus_group | pilot | rct, with arms, minorPolicy, consent scopes and timepoint windows.
- EthicsApproval: EPM Dnr, decision date, scope, approved protocol version, approved text versions, active flag.
- TrialRegistration and ProtocolVersion.
- ContentRelease: git tag plus a per-file SHA-256 manifest.
- InformationText (immutable, hashed, linked to an EthicsApproval).
- Participant: pseudonymous study_code, with identity kept in a separate ParticipantIdentity table holding encrypted name, phone and DOB and the HMAC phone hash.
- EnrolmentState transition log: interest → screened → eligible | ineligible (human decision) → consented → baseline_done → allocated(arm) → active → completed | withdrawn_intervention | withdrawn_all | lost.
- ResearchConsent: append-only; granter is the participant or a guardian; records method, identity assurance and scopes.
- MaturityAssessment. GuardianConsent.
- AllocationTable and AllocationSlot (sealed) plus an Allocation reveal record.
- DailyPlan: start date and chosen local time.
- ScheduledMessage: unique on (participant, kind, study_day); stores send_at, status, lease, attempt log, providerMessageId, the encrypted raw token so retries resend the same link, and contentReleaseId.
- AccessToken, extended with purpose, scheduledMessageId, studyDay, contentReleaseId and an expiry at the end of the study day or window.
- ChecklistSubmission: raw booleans for the three focus areas plus the personal-goal version echoed back; one per token, server timestamps.
- QuestionnaireInstance (timepoint, window open/close) and ItemResponse (instrumentCode, itemCode, raw value).
- InboundSms (encrypted). FeedbackMessage (named clinician, arm guard, delivery status). ReviewItem. Referral.
- Withdrawal (scope, source). ErasureRequest (controller decision, legal ground).
- ExportRun (file SHA-256). StudyMember (role, validFrom/To).
- AuditLog with a participant_id column, an IP taken from the trusted last hop, insert-only access and a hash chain.

DISPATCH DESIGN
- The materialiser expands DailyPlans 7 days ahead. It computes send_at in Postgres as (local_date + local_time) AT TIME ZONE 'Europe/Stockholm'.
- Participants can only pick send times between 07:00 and 21:00, so the 02:00–03:00 DST gap never applies.
- The dispatcher runs every minute. It claims due rows with SKIP LOCKED, re-checks the gates (state, withdrawal, arm and phase, consent, quiet hours), records the attempt before calling the provider, sends, then stores the provider id.
- Recovery queries 46elks status before any resend. Retries outside quiet hours are dropped and recorded as deviations.
- A reconciliation job runs 30 minutes after each send slot and raises an operator alarm if any due message is not sent or delivered. The alarm is about system health only and never about participant behaviour.

BOUNDARIES
- Internet to participant-web: login-free and token-scoped. Internet to staff-web: MFA.
- 46elks to the webhook: IP allowlist. The worker calls the 46elks API outbound only.
- Statistician: one-way import of the sealed table. Exports go to the controller as encrypted files, with the key file sent separately.
- Platform vs sponsor (IUD §Research Instrument Framing): the platform delivers, stores and audits. Content, schedule parameters, eligibility decisions, the allocation sequence, analysis and the intervention's MDR qualification belong to the sponsor.

COVERAGE OF F1–F15
- F1: participant-web pub_* functions, ALTCHA, +467 restriction, Postgres rate limits.
- F2: InformationText, ResearchConsent, OTP/BankID, minorPolicy.
- F3: screening instrument plus a human eligibility action.
- F4: baseline instrument plus sealed allocation; the pilot is single-arm.
- F5: DailyPlan, materialiser, SKIP LOCKED dispatcher, tokens, checklist.
- F6: FeedbackMessage worklist, click-to-send, arm guard, inbound thread.
- F7: ReviewItem complete queue, Referral, static crisis information.
- F8: QuestionnaireInstance windows and raw ItemResponse.
- F9: date-based crossover transition.
- F10: withdrawParticipant().
- F11: StudyMember roles, mandatory MFA, audit, loggutdrag.
- F12: ExportRun, codebook, key file, no purges.
- F13: ContentRelease plus a per-row version trace.
- F14: PITR, monitoring, patch cadence.
- F15: axe-tested server-rendered pages.

Details per need are in coverageOfNeeds.

## Coverage of needs F1–F15

- **F1 Public study information, interest registration, phone OTP, abuse protection, no trackers**: Information pages are rendered from content-as-code, versioned per ethics approval. CSP is default-src 'self' with nonces; there are no third-party scripts, no analytics and only strictly necessary cookies. A test fails on any external origin in rendered HTML. The interest form asks for minimal fields and a neutral recruitment-channel code in the URL path (never an employer identity), then sends a 6-digit OTP through ParticipantOtp (ported from journalsystem src/lib/utlatande-otp with neutral SMS text). Abuse protection: ALTCHA self-hosted proof-of-work, only +46 7x mobile numbers accepted (stops international SMS pumping), Postgres-backed rate limits keyed on the trusted last X-Forwarded-For hop (journalsystem src/lib/security/request-ip.ts; fixes BL-34), phone hash and /24 prefix, a honeypot field, and a global daily OTP budget with an operator alarm and hard cap. Interest records from people who are never enrolled are kept until the controller decides on gallring; there is no auto-purge (RC-19).
- **F2 Versioned information and consent texts tied to each ethics approval; e-consent with identity assurance; minors 16–17 (18 §) with a guardian path; documented consent**: Each InformationText row is immutable and hashed, imported from content/ and linked to an EthicsApproval (EPM Dnr, decision date, sub-study). The page shows a layered summary with the full text and then asks for an explicit affirmative act. ResearchConsent is append-only and records: text version and hash; scopes (participation, SMS contact, follow-ups to 12 months, interview contact); method; identity assurance (sms_otp, bankid via Idura, or researcher_verified); the researcher who gave oral information; timestamps, IP and user agent. It is kept separate from the GDPR basis, Art. 6(1)(e)+9(2)(j) (RC-17). SubStudy.minorPolicy comes from the ethics decision. One value is self-consent for ages 15–17 when a recorded MaturityAssessment (assessor, date, method) finds the participant mature; otherwise both guardians receive information links and consent through OTP or BankID. Another value excludes minors. Age is computed from DOB at every consent and contact (port of journalsystem age.ts and recompute-isminor). A database function rejects participant creation, consent and any send unless an active EthicsApproval covers the sub-study and, for the RCT, a TrialRegistration exists (RC-14, RC-23). When a new text version is approved, a re-consent workflow follows the NON_STALE versions pattern. Egenvård's under-16 rule and its hard-coded Terapistöd texts (BL-30) are not used in study mode.
- **F3 Screening questionnaire; human researcher eligibility decision**: Screening is an instrument with item codes stored raw. The staff UI shows the participant's answers and mechanical facts (age from DOB) but no score, threshold or suggested outcome. A named researcher records eligible or ineligible with a reason code, and the audit log captures it. Any message to an ineligible person is sent only after a human click.
- **F4 Baseline questionnaire; concealed 1:1 stratified/blocked randomisation from an independent statistician's sequence; single-arm pilot**: Baseline is QuestionnaireInstance T0. The 'Randomisera' action is enabled only when consent and baseline are both complete. The statistician uploads the sealed allocation table through a statistician-only role; it is stored AES-GCM-encrypted and the SHA-256 receipt goes to the statistician. Allocation takes the next unused slot of the stratum under SELECT … FOR UPDATE. Strata use only the pre-specified fields (for example sex/gender, age band). Stratifying on a symptom band would need an RDR. No endpoint lists slots or the next allocation. The reveal (who, when, slot id) is audited, and arm codes are exported blinded as A/B. A pilot SubStudy configured as single-arm has no allocation step.
- **F5 Daily SMS for 28 days at a participant-chosen local time; 256-bit hashed login-free links; checklist with 3 focus areas incl. personal-goal echo; quiet hours; idempotent dispatch; delivery receipts; 46elks**: DailyPlan stores the start date and a chosen time between 07:00 and 21:00 in 15-minute steps. The materialiser writes ScheduledMessage rows, unique on (participant, kind, study_day), with send_at computed by Postgres tzdata for Europe/Stockholm. Property tests cover 2027-03-28 and 2027-10-31. The dispatcher uses SKIP LOCKED with a lease and a single worker under an advisory lock (fixes BL-12). Before sending it re-checks state, withdrawal, arm and phase, consent and quiet hours. It mints one token per message (generateAccessToken, 256-bit, SHA-256 stored, base64url encoded) and keeps the raw token encrypted on the row, so a retry resends the same link. Sends use fetchWithTimeout and whendelivered; the text comes from the frozen release, is neutral and fits one segment. The delivery webhook makes idempotent terminal-state updates (journalsystem pattern). The token page shows the three focus areas, the participant's own chosen goal verbatim (stored encrypted and never put in the SMS), factual position text 'Dag N av 28', one submission per token (unique constraint) and server timestamps only (fixes BL-19 and BL-21). Opens are logged as raw events, and link previews do not consume access. The nightly token cleanup and retention jobs are removed in study mode (fixes BL-16 and BL-17).
- **F6 Clinician feedback twice a week, always a deliberate click by a named clinician; history; inbound replies stored and shown; wrong-arm guard**: FeedbackMessage extends Egenvård's Veckoöversikt send path (src/app/api/patients/[id]/weekly-review/route.ts). The worklist lists intervention-active participants with days since this team's last feedback; it is administrative and derived from clinician sends, not participant interactions, and IUD v2.3 records it. Each participant has a thread combining past feedback, delivery status and inbound SMS. A send requires a POST from an MFA session; the clinician's user id, the message SHA-256 and the content are encrypted and stored. No scheduling or batch API exists, and an invariant test enforces that (RC-07). Server-side checks run before any row is created: consent, no withdrawal, and an arm-and-phase guard that refuses wait-list participants before crossover (fixes BL-24, the contamination risk). The AI suggest route is compiled out in study mode (RDR-07, RC-06). The conflict with RC-10 (neutral SMS) is decided in an RDR: either plain-text feedback, or 'Du har ett nytt meddelande' plus a token link to the text. A1 supports both.
- **F7 Safety: complete clinician review queue (no silent caps), referral record, static crisis information on every participant page, no automated alerts, flags or thresholds**: Every incoming datum (checklist, questionnaire, inbound SMS, free-text field) creates a ReviewItem in the same transaction. The queue lists every unreviewed item oldest-first with pagination, an exact COUNT(*) and the age since receipt; it never orders by content (fixes BL-23). Marking an item reviewed records the named clinician in the audit log. The Referral record holds the date, destination type (ordinary care, företagshälsovård, 1177) and encrypted free text. If the referral act counts as healthcare, it is also documented in Klara Psykiatri's own journal system, because the Egenvård journal module is off in study mode (Q-08). A crisis-information component (112, 1177, Självmordslinjen; numbers to be confirmed by the clinicians) sits in the participant layout, and a test asserts it appears on every participant route. Dependency-cruiser rules and grep invariants block score thresholds, colour severity and content-based ordering in src/lib/study/**. The worker role has no grants to read response values.
- **F8 Follow-ups at 4 weeks, 3, 6 and 12 months with windows; validated Swedish instruments; item codes; raw storage; offline scoring**: Instruments are code-defined with an instrumentCode, itemCodes, option values and the validated Swedish wording confirmed against licences (ISI, PSS-10, turnover intention, sickness absence, recovery behaviours, demographics including sex and gender identity per SRC-APP-09). ISI and PSS-10 items can be ported from journalsystem prisma/seed-forms.ts as a starting point, items only and no range labels, and must be replaced with the ethics-approved versions. QuestionnaireInstances T1–T4 get windows computed from the allocation date, and an invitation SMS goes out at window open on a fixed schedule. No automated reminders are sent by default (RC-03). A research assistant can send a one-click manual reminder, which is audited, or an RDR can scope a fixed, content-free reminder for IUD v2.3. Server-side validation, raw values only, and no totals in study views (fixes BL-20).
- **F9 Wait-list crossover after the 4-week measurement**: The worker performs a date-based state transition at the protocol-defined point (for example allocation date + 28 days + T1 window close). It does not depend on whether T1 was answered, which avoids an interaction-based trigger. It runs as an atomic fan-out with one audit row per participant (journalsystem group-dispatch pattern), creates the 28-day DailyPlan using the participant's chosen time, and lifts the feedback guard.
- **F10 Withdrawal (link, STOPP, staff-recorded) with an immediate stop of all sends; earlier data retained (19 §); erasure case by case**: withdrawParticipant(scope, source) runs as one transaction. It sets state to withdrawn_intervention or withdrawn_all, cancels every pending ScheduledMessage (rows in flight are flagged so recovery never resends), revokes all tokens, closes open questionnaire instances and writes the audit row fail-closed. Sources:
- the token page 'Avbryt deltagande' (confirmation only, no reason field)
- STOPP with tolerant matching (case and punctuation insensitive, the protocol's synonyms), applied to every participant record sharing the phone hash (fixes BL-14)
- staff recording, with an optional reason
The protocol defines what STOPP means. Earlier data stays, flagged. An ErasureRequest record captures the controller's decision and legal ground (Art. 17(3)(d), archive law); any actual erasure is a reviewed operator script that is audited and never automatic.
- **F11 Research team roles, mandatory MFA, per-participant immutable audit, loggutdrag, systematic log review**: StudyMember holds role (pi, clinician, research_assistant, statistician, data_manager, monitor, operator) and validFrom/To. A capability matrix lives in one module (port of journalsystem src/lib/auth/permissions.ts), enforced by requireStudyCapability() in every handler and by RLS on membership (fixes BL-11). The statistician sees no identity; research assistants see no clinician free text. MFA is mandatory (journalsystem two-fa-gate), and a test asserts that no data route works without it (fixes BL-10). Cookies are Secure and mock BankID is impossible outside dev. AuditLog gains a participant_id column, an IP from the trusted last hop, insert-only grants, UPDATE/DELETE/TRUNCATE triggers and a hash chain. It is written in the same transaction and fails closed, and list views write one row per participant shown (fixes BL-09). Loggutdrag is exported per participant. Logguppföljning is a quarterly compliance task with deterministic sampling (port of journalsystem sampling.ts) and a named reviewer.
- **F12 Pseudonymised long-format export with codebook and separate key file; blinded arms; CONSORT counts; adherence from raw events; archive handover; no wrong auto-purges**: ExportRun runs in the worker, triggered by the data manager or statistician; it is audited and records the SHA-256 of each file. Contents:
- long-format responses (study_code, arm A/B, timepoint, instrument, item_code, raw value, server submitted_at, content_release)
- message events (scheduled, sent, delivered, failed, opened, submitted)
- the state-transition log, from which researchers compute CONSORT counts offline
- feedback events
- a codebook generated from the instrument definitions
- an encrypted key file (study_code to identity) delivered separately to the controller
The statistician holds the arm unblinding key. There are no employer- or union-facing outputs or roles (RC-20). Study mode has no purge jobs; tests assert that enforce-retention and cleanup-expired-tokens are absent (fixes BL-16, BL-17 and BL-25). At sub-study end an archive package goes to the forskningshuvudman: data, audit, content releases, the code tag with its SBOM, and documentation, in a format agreed with Regionarkivet.
- **F13 Content and SMS-template freeze per phase, release tags, dated change log, per-participant trace of delivered content versions**: Content lives under content/afa-20260248/<substudy>/. CI builds a ContentRelease manifest of per-file hashes, and deploy registers it. The editor is off in study mode, so every content change is a Kritisk-Studie PR with the PI's written 'ändringsansökan needed?' assessment (RC-26). Releases are tagged afa-<substudy>-vX.Y.Z, and a study change log records each change. Every ScheduledMessage, AccessToken and response stores contentReleaseId, which gives the CONSORT-EHEALTH 5-iii trace. /api/version exposes the git SHA and content release.
- **F14 Operations for 3+ years: EU hosting, encrypted backups and PITR, monitoring and heartbeats, patching cadence, post-project maintenance**: Swedish/EU IaaS with the provider named before G0 (BL-40). Backups follow journalsystem's chain: daily logical, weekly base, continuous WAL; AES-256 encrypted, written to EU S3 with Object Lock; quarterly restore and PITR drills; RPO under 5 minutes (fixes BL-26). /api/health checks the database, /api/version exposes the build, and the worker writes a heartbeat row; an external dead-man's switch on a separate EU host and the cron-watchdog watch these. A per-slot send reconciliation alarm catches missed sends (fixes BL-27). Patching happens in a monthly window aligned with Vercel's monthly Next.js security release, critical out-of-band fixes ship within 72 h, and OS updates are unattended. Runtime plan: Node 26 LTS (EOL 2029-04-30), upgraded to the next LTS in a 2028 window; PostgreSQL 18 needs no major upgrade before 2030. Next.js, Prisma and next-auth major upgrades are scheduled outside the T1–T4 windows as Kritisk changes. Klara Psykiatri receives a handover pack of runbooks, CLAUDE.md, the traceability matrix and a training session.
- **F15 WCAG 2.1 AA (DOS-lagen), mobile-first, Swedish; consider other languages**: Participant pages are server-rendered and work without JavaScript, except ALTCHA, which has an accessible fallback path relying on rate limits. They are mobile-first, with 44 pt targets, dvh units and no session timeouts on checklist pages. axe-core runs in Playwright CI on every participant route, an external audit happens before the pilot, and the controller publishes an accessibility statement with a feedback channel (RC-21). The UI is Swedish, with an easy-to-read (lättläst) variant of the information texts for 16–17-year-olds. next-intl already supports more locales; see participantLanguages for costs.

## Reuse

No language change, so reuse is mostly at the code level. Rough estimate: 8–12k of Egenvård's about 49k lines are reused on the study path, and most of the rest is disabled in study mode.

FROM EGENVÅRD, REUSED AS CODE (hardened per the BL register)
- src/lib/tokens/generate.ts: 256-bit, SHA-256-stored tokens. Add purpose, scheduledMessageId, studyDay and base64url encoding.
- src/lib/db/encryption.ts: AES-256-GCM and the HMAC blind index.
- src/lib/db/audit.ts and audit-actions.ts: add participant_id, fail-closed writes, a trusted IP and a hash chain.
- src/lib/sms/client.ts and scheduler.ts: keep the provider calls and reconciliation; replace the claim loop.
- src/app/api/sms/webhook/route.ts: keep the STOPP to consent-withdrawal semantics; extend to inbound storage.
- The append-only ConsentRecord pattern and ConsentMethod enum, reshaped into ResearchConsent.
- The weekly-review send path: becomes FeedbackMessage.
- unread-responses plus responses/[tokenId]/read: become the complete ReviewItem queue.
- src/lib/compliance/*: monitors, the task orchestrator and kinds; add study kinds.
- src/app/api/patients/[id]/access-log: loggutdrag.
- The auth options: next-auth credentials + TOTP and the active-user re-check.
- src/lib/deployment.ts: the DEPLOYMENT_MODE pattern.
- The next-intl setup and UI component library.
- The provision-org.sh hardening blocks: ufw, SSH, fail2ban, auditd, unattended-upgrades.
- The key-rotation scripts.
- The Playwright scaffold.

FROM JOURNALSYSTEM, PORTED AS CODE (same stack)
- src/lib/security/request-ip.ts.
- src/app/api/webhooks/46elks/delivery/route.ts with its 14 tests.
- src/lib/resilience/fetch-with-timeout.ts, base-url.ts and api-key-compare.ts.
- src/lib/bankid/* (idura.ts, provider.ts), auth/bankid-login.ts and bankid-state-cookie.ts, re-targeted from User to Therapist or StudyMember, plus jose.
- auth/two-fa-gate.ts and auth/permissions.ts, adapted to study roles.
- api/with-api.ts and api/errors.ts, with the audit write made transactional instead of fire-and-forget.
- utlatande-otp, generalised into ParticipantOtp with neutral text.
- validation/age.ts, personnummer.ts and scripts/recompute-isminor.ts.
- forms/option-scores.ts. Optional: frozen option values for the offline codebook only, never shown.
- security/sampling.ts, for log review only and not for allocation.
- scripts/backup.sh, basebackup.sh, pitr-restore.sh, wal-cleanup.sh and docker/pg-config/wal-archive.sh / wal-restore.sh.
- cron-watchdog.sh (pruned) and lib/alert.sh (rename SMTP_PASSWORD to SMTP_PASS).
- sync-env-prod.sh and env-parity.test.ts.
- The deploy-update.sh { } grouping and re-exec guard, with deploy-script.test.ts.
- .github/workflows/ci.yml (docs-only skip, audit gate, migration smoke test, image scan) and the PR template.
- .githooks/pre-commit and tests/unit/docs/doc-consistency.test.ts.
- The atomic group-dispatch fan-out with per-participant audit, as a pattern for crossover.

FROM JOURNALSYSTEM, REUSED AS CONCEPT
- The andringsstyrning change classes, the ISO 14971 risk-file layout, the ADR format, plan and progress trackers, dated regulatory-review snapshots and the human-review checklist.
- The Läkemedelsverket reply, copied into egenvard/docs/correspondence.
- The JournalConsent granterType, scope and annulment ideas.
- ISI and PSS-10 item text, as a draft only.

NOT REUSED (MDR or legal-basis reasons)
- journalsystem: src/lib/ai/*, score labels (matchRange, getScoreLabel), score-trend, care-plan goal-progress, form-journal-text, the consent v2.0 text (a PDL notice), the FB 6:13 dual-guardian logic, intake PatientContact (employer contacts) and Fortnox.
- Egenvård, disabled in study mode: the material editor (BL-18), branching, GroupProgressBar (BL-22), computeScaleTotal views, the AI suggest feature, the journal, meetings, Leyr and Patientregistret.

## Regulatory

MDR BOUNDARY
A1 inherits the most developed non-MDR argument available: IUD v2.2, which says delivery, storage and audit are the platform's purpose and that an interventional study does not by itself push Egenvård into MDR scope. It also inherits the Läkemedelsverket reply. That reply is decisive only for collecting and showing individual answers without processing them, so it fits Egenvård's score-free design.

The study module must be assessed feature by feature against MDCG 2019-11 rev.1 step 3 ('action on data different from storage, archival, communication or simple search') and recorded in IUD v2.3 (RC-12). The features to assess:
- fixed-time recurring delivery
- checklist storage
- verbatim goal echo
- the complete review queue
- the feedback worklist (time since the clinician's own last send)
- sealed allocation import
- research consent
- inbound SMS storage
- date-based crossover

Features that would weaken the boundary are switched off in study mode and proven off by tests: GroupProgressBar percentages, score totals and severity labels, branching, AI drafting and unanswered-material prioritisation. Database grants make the worker physically unable to read answers. The intervention's own qualification (CBT-I-derived content, a 'prevention' framing) is the sponsor's decision, documented before the first ethics application (RC-13, RC-27). If it is MDSW the plan stops (an Art. 82 investigation under lag 2021:600).

Boundary clarity is good. The weakness is coupling: the commercial platform's IUD now carries study-driven amendments. Each one is written as a generic research-segment capability, never a study special case.

GDPR AND PDL
- Controller: the forskningshuvudman, Region Stockholm and/or KI, to be decided (Q).
- Basis: Art. 6(1)(e) + 9(2)(j) + 89(1). Ethical consent under 17 § is a separate requirement.
- Processor: the platform operator, to be named as a legal entity, and/or Klara Psykiatri.
- Sub-processors:
  - hosting (unnamed, BL-40)
  - 46elks (DPA requested 2026-03-09, unanswered, BL-39)
  - Idura, only if BankID is used; it is not in any register yet
  - EU S3 backup storage
  - an optional external uptime monitor
- Mistral, Anthropic and Backblaze are not used. The contradictory sub-processor lists in informationssakerhetspolicy.md must be corrected (BL-29).
- The study DPIA is the controller's, with Egenvård DPIA v2.5 as input (RC-18).
- The journal module stays off in the study instance, so the instance is not a PDL journal system. Any healthcare act, such as a referral judged to be care, is documented in Klara Psykiatri's own journal.

ETHICS DESCRIPTION STABILITY
High. The architecture can be described now: login-free token SMS, EU hosting, encryption, roles, audit, consent method and withdrawal. Nothing in A1's plan changes that description between the January 2027 application and the RCT. Content and timing changes go through Kritisk-Studie with the PI's ändringsansökan assessment. The one item that must be fixed first is naming the hosting provider and processor entities.

VALIDATION BURDEN
As a non-device there is no IEC 62304 or ISO 13485 conformity requirement. Following Läkemedelsverket's advice (#6), A1 adopts journalsystem's lightweight lifecycle: change classes, a risk file with study hazards, and a traceability matrix whose CI guard requires every REQ to have a test. The pilot is the documented system validation.

A1's burden is higher than a greenfield option in one respect: every BL item must be closed or shown unreachable, and inherited documentation drift must be fixed. That includes wrong citations: Etikprövningslagen §3 should be 4 §, HSLF-FS 2021:52 should be 2021:32, Annex III 5(c) is misused, and the DPA names a psychotherapist as controller.

## Trial integrity

Allocation concealment (CONSORT 17–19, SPIRIT 22). The independent statistician generates the sequence outside the system and imports it through a statistician-only role. It is stored encrypted with a SHA-256 receipt. No API, page or export lists slots or the next allocation. A slot is revealed only by the 'Randomisera' action after consent and baseline are complete, and the reveal (who, when, slot id, stratum) is audited. Arm codes are exported as blinded A/B.

Delivery fidelity (CONSORT 24a, CONSORT-EHEALTH 6a-ii). Every ScheduledMessage carries a lifecycle of scheduled, claimed, sent, delivered or failed, with provider timestamps. Every token records its server-side opens and submissions. Adherence is computed offline from these raw events, never shown to participants. The application's '>70 % genomförda' hypothesis can therefore separate 'not delivered' from 'not answered'.

Wrong-arm protection. A server-side arm-and-phase guard runs on every intervention SMS and every clinician feedback. A property test asserts that no wait-list participant receives intervention content before crossover. Crossover is date-based and atomic.

Version trace (CONSORT-EHEALTH 5-iii, CONSORT 10). Each sub-study runs on a frozen release tag. A ContentRelease id is stored on every send, token and response. A dated change log is linked to PRs and to the PI's ändringsansökan assessments.

Data integrity. Timestamps are server-side only, with one submission per token, DB constraints on item codes and values, a hash-chained append-only audit log, PITR, and quarterly restore drills recorded as evidence.

Gates. Recording consent, creating participants and sending messages are all blocked unless an active EthicsApproval exists, and for the RCT a TrialRegistration as well. The registry ID is stored on each consent.

Protocol deviations. A missed or late daily send raises an operator alarm, and the deviation is recorded automatically and exported.

Separation of roles. The research assistant enrols, the statistician sees no identity and generates the sequence, and the clinician gives feedback and reviews.

## Security and supply chain

Threat model and controls in A1

1. Framework RCE on a public surface. Next.js and React Server Components had critical unauthenticated RCEs in Dec 2025 (CVE-2025-55182/66478) and in Oct 2026 (an out-of-band fix in 16.4.1/15.5.28 for an RSC typed-array RCE affecting App Router + Cache Components, plus a librsvg/sharp RCE). Controls:
- participant-web holds only DB role app_public, which can run nothing except the pub_* SECURITY DEFINER functions. An RCE there can resolve tokens and insert answers but cannot list participants or read other people's data.
- staff-web runs on a separate host and container behind MFA.
- Cache Components, Server Actions and Image Optimization are disabled and sharp is removed.
- Authorisation runs in every route handler, not only in proxy.ts (the lesson of CVE-2025-29927).
- A strict CSP with nonces, HSTS, Secure cookies and no third-party scripts.
- Patches: a monthly window aligned with Vercel's monthly security programme, and out-of-band criticals deployed within 72 h with a tested rollback.

2. Inherited defects. Before any participant data, the BL items are closed or isolated:
- RLS made real through LOGIN roles and APP_DATABASE_URL (BL-04/05)
- port binding (BL-06)
- the key report kept out of the repo and image (BL-07)
- audit fail-open and spoofable IPs (BL-09)
- MFA and the BankID mock (BL-10)
- in-memory rate limits (BL-34)
- material RLS USING(true) (BL-36)
- the study-mode route allowlist, with a test that every non-allowlisted route returns 404

An external penetration test runs before the pilot and again before the RCT.

3. Secrets. FIELD_ENCRYPTION_KEY, HMAC_KEY and BACKUP keys live in a 0600 .env.prod healed by sync-env-prod. The paper key ceremony and annual rotation scripts already exist. JOURNAL_SIGN_KEY is not needed, because the journal is off. The webhook uses an IP allowlist plus a path secret, not a query string.

4. Supply chain:
- pnpm 11 with a single frozen lockfile (fixes BL-01), minimumReleaseAge of at least 1 day (the pnpm 11 default), and an allowBuilds allow-list against install-script worms (Shai-Hulud waves in Sept and Nov 2025 and May 2026).
- Renovate in weekly groups, with the Next.js security release tracked separately.
- A blocking audit gate at high severity, OSV and Trivy image scanning.
- A CycloneDX SBOM archived with each release, plus signed tags.
- GitHub Actions pinned by SHA and base images pinned by digest.
- Branch protection with the required checks.
- The current backlog (npm audit: 3 critical, 25 high; pnpm audit: 7 critical, 50 high) must be at zero before G1.

5. Residual risk accepted. A1's dependency tree is larger than a minimal greenfield service, because the full Egenvård package.json ships even with most routes disabled. If the pen-test or a quarter of advisories shows this matters, the escape hatch is to move participant-web into a pnpm-workspace app with minimal dependencies, still TypeScript and sharing packages/core. That is about 1–2 weeks.

## Operations and maintenance

OPERATIONS DURING THE PROJECT (2027-01 → 2030-01)
- A named platform operator, currently the owner, with a second named backup operator, runs the four instances with the runbooks from WP05 and WP20.
- Recurring evidence goes into Egenvård's compliance task dashboard:
  - monthly patch window (aligned with Vercel's monthly Next.js security release; out-of-band criticals within 72 h)
  - monthly backup verification and quarterly PITR or restore drills, with evidence
  - quarterly logguppföljning with a named research-team reviewer
  - annual key rotation
  - a DPIA, IUD and risk-file review before each gate
- Monitoring watches system health only: DB health, the worker heartbeat, send-slot reconciliation, disk and WAL pressure, certificate expiry and the cron watchdog. Alerts go by e-mail or SMS to the operator, and a dead-man's switch runs on a separate EU host.
- Production work that needs a shell is done by the operator, never by Claude Code.

PLANNED UPGRADES (Kritisk class, full regression, CONSORT-EHEALTH change note, never inside T1–T4 windows)
- Node 22 → 26 now; 26 → the next LTS in a 2028 window (Node 26 EOL 2029-04-30).
- Next.js 16 → the next major once 16 enters maintenance. The exact date is unverified; inferred about Oct 2027, so this is done before or just after the RCT freeze.
- Prisma 7 → 8 when 8 is GA and stable: summer 2027 or a 2028 window.
- next-auth v4 kept while it is security-maintained, with Better Auth as the planned migration.
- PostgreSQL 18 needs no major upgrade until after the project.

COST
- One small VM per production instance, plus a staging VM and an EU object store.
- SMS volume for the RCT is about 4,480 daily reminders, about 1,280 clinician feedbacks, plus invitations and OTPs: roughly 7–8k messages. One-segment tokens keep this inside the 25k SEK SMS budget; the per-message price is unverified.

POST-PROJECT MAINTENANCE BY KLARA PSYKIATRI
The application says Klara Psykiatri keeps the system updated and secure after the project. A1 makes that as easy as it can be:
- one production language (TypeScript), the most-contributed language on GitHub (Octoverse 2025), so the hiring and contracting pool is the widest;
- a stack shared with journalsystem, which Klara Psykiatri may already use (unverified);
- Docker Compose rather than Kubernetes;
- the CLAUDE.md, runbooks, traceability matrix and progress conventions that let a Claude Code session or a contractor pick up work.

After each sub-study, the instance is archived to the forskningshuvudman and decommissioned, or kept running as Klara Psykiatri's generic SMS-delivery platform under a new IUD scope.

Who can maintain it:
- any mid-level TypeScript/Node web developer with PostgreSQL experience, supported by Claude Code;
- an operator able to follow shell runbooks.

Not verified: whether Klara Psykiatri has this capacity in-house. Its written confirmation, or a maintenance contract, is a G0 prerequisite and a kill criterion.

## Claude Code fit

Very high, and the strongest practical argument for A1. TypeScript is the language Claude Code works best in.

The repo and its sibling already contain what a Claude Code session needs:
- CLAUDE.md files with explicit MDR tripwires
- the session playbook (branch per work package, test-first with REQ/BL IDs in test titles, the traceability guard, stop conditions T1–T16)
- journalsystem precedents: 241 test files, plan and progress trackers, the ADR format
- an adversarial-review Workflow that found 31 confirmed defects in journalsystem PR #224

Because the stack is shared, a session can read the hardened journalsystem implementation and port it with its tests instead of designing from scratch. typecheck, lint and test give a tight loop, and TypeScript 7's Go-native compiler (stable since 2026-07-08, 8–12x faster) can shorten it further once Next.js and typescript-eslint compatibility is confirmed.

TEST STRATEGY
1. Unit tests for pure modules: schedule expansion, the state machines, the capability matrix, STOPP matching, minorPolicy and the codebook generator.
2. Property tests with fast-check:
   - materialisation over arbitrary start dates crossing 2027-03-28 and 2027-10-31, with no duplicate or missing study days;
   - claim idempotency under random interleavings;
   - no wait-list intervention send before crossover.
3. Integration tests against a real PostgreSQL 18 service container in CI, run as each DB role:
   - app_public can only EXECUTE pub_* functions
   - app_worker cannot SELECT response values
   - RLS by study membership
   - audit immutability and the hash chain
   - withdrawal cancels and revokes everything in one transaction
   - concurrent workers never double-claim
   - the ethics and registration gates reject
4. Contract tests against a fake 46elks server: delivery receipts, inbound SMS, timeouts, 5xx errors, crash between the provider accept and the DB commit.
5. Playwright end-to-end tests with axe-core on every participant flow, at 375 px and 1280 px, Swedish copy and diacritics checked.
6. A soak and chaos test: 200 synthetic participants × 28 days on a compressed fake clock, with the worker killed mid-send. Acceptance: zero duplicates and zero unexplained misses.
7. Boundary invariants: dependency-cruiser rules, a grep for score thresholds or progress components in study code, the study-mode route allowlist test, and the no-third-party-origin test.
8. The traceability guard, env parity, migration smoke test and docs version/history test.

LIMITS: Claude Code cannot test real BankID or real 46elks (fakes and Idura test credentials are used; real SMS only in UAT by a human). It cannot touch production and cannot make the human decisions (RDR sign-off, content approval, ethics, DPA, sequence generation).

## Participant languages

Recommendation: Swedish only for both the pilot and the RCT.
- The inclusion criterion is 'kan läsa och förstå svenska'.
- An easy-to-read (lättläst) Swedish variant of the information and consent texts serves 16–17-year-olds and readers with less confidence in Swedish.
- The focus group in Q1 2027 should be asked explicitly whether another language is needed for young retail workers.

Cost of each extra language in A1:
- Platform side: small. next-intl already runs sv/en, and content-as-code makes a language one more folder per release. An LTR language such as English takes about 1–3 developer days (catalogue, locale routing, Playwright and axe runs per locale, an SMS template that fits one GSM-7 segment). An RTL language such as Arabic takes about 3–5 days for logical CSS properties and an RTL review.
- Study side: this dominates and is the same for every stack option.
  - Each language needs ethics-approved information and consent texts.
  - Each language needs validated instrument versions: ISI and PSS-10 exist in many languages, but turnover intention, sickness absence and recovery-behaviour items may be study-authored and would need translation and cognitive testing.
  - Each language needs co-created SMS and checklist content.
  - The binding constraint is clinicians able to give twice-weekly personal feedback in that language.
  - Language becomes a covariate in the analysis.
  - Non-Swedish SMS may need UCS-2 encoding, about halving the characters per segment and raising cost.

If the focus group shows a need, add English for UI and information only in a later ethics amendment. Never mix instrument languages without validated versions.

## Timeline

- Pilot ready by: 2027-05-28 target for a production-grade pilot-scope system, G2, about 60% confidence. 2027-06-30 at about 85% confidence. The pilot itself starts only when the pilot ethics approval, DPA, DPIA and named hosting are in place. The focus group in Q1 2027 uses clickable prototypes from the dev instance with synthetic data, so no production system is needed for it.
- RCT ready by: 2027-10-29 for the RCT-scope system, G3: sealed allocation, crossover, T2–T4 windows, blinded export, the Next.js major upgrade if needed, and the frozen RCT content release with pilot learnings. First RCT consent comes after the RCT ethics approval (probably under the amended Etikprövningslagen, in force 2027-07-01) and trial registration, realistically Nov 2027 – Jan 2028.
- Effort: About 33 owner-directed work-weeks to G2, plus about 9 to G3. Work is implemented mostly by Claude Code sessions and reviewed by the owner.
Breakdown to G2:
- WP00 process scaffolding: 1
- WP01 green build, dependency and runtime upgrades, CI: 2
- WP02 security hardening (DB roles and pub_* functions, audit, MFA, cookies, ports, secrets, route allowlist): 3.5
- WP03 dispatch engine and webhooks, inbound SMS, STOPP: 3
- WP04 content-as-code, checklist, instruments, validation: 3
- WP06 study model, roles and capabilities: 2
- WP07 consent, texts, OTP, BankID, minorPolicy: 3
- WP08 interest registration and abuse protection: 1.5
- WP11/12 feedback, review queue, referral: 2
- WP15 withdrawal and erasure workflow: 1
- WP16 export v1 and purge removal: 1.5
- WP05 backups, PITR, monitoring: 2
- WP18 end-to-end, soak, accessibility, UAT support: 2.5
- WP19 regulatory documents (IUD v2.3, DPIA input, DPA annex, Art. 30, RDRs, citation fixes): 3
- WP20 runbooks and naming: 1
Added for G3:
- allocation and crossover: 2
- T2–T4 windows and blinded export with codebook: 2
- framework major upgrade(s): 2
- RCT pen-test fixes and UAT: 2
- content freeze support: 1
Human time: owner/operator about 0.8–1.0 FTE Jan–May 2027 (parallel Claude Code sessions), about 0.4 FTE Jun–Oct 2027, about 0.1–0.15 FTE for operations 2028–2029. Plus PI and clinician content work, an independent statistician, an external pen-test (×2) and an accessibility audit, which the budget may not cover yet.
- Assumptions: - No MDSW qualification of the intervention (RC-27).
- Hosting provider and processor entities named, and the 46elks DPA resolved, by mid-Feb 2027 (G0).
- PI and clinicians freeze pilot content and validated Swedish instruments, with licences, by mid-April 2027.
- Pilot ethics approval by about May 2027.
- The owner is available near full-time Jan–May 2027.
- CI has a PostgreSQL service and Claude Code sessions can run Postgres locally.
- The region or KI does not require in-house hosting.
- Klara Psykiatri confirms its operator and maintainer role in writing.
- The pilot has no long follow-up; if it does, the T2–T4 work moves before G2.
- BL closure takes no more than the 6.5 weeks budgeted in WP01/02. This assumption is the most fragile.

## Risks

- The inherited defect load (BL-01…BL-40: CI never green, critical advisories, inert RLS, audit fails open, unsafe dispatch, destructive retention) costs more than the 6.5 weeks budgeted and squeezes study work before the pilot → WP01 and WP02 come strictly first and are timeboxed. Kill criterion: G1 by 2027-02-15. Defects outside the study path are isolated by the route allowlist and DB grants rather than fixed. Each BL is closed only with a regression test carrying its ID.
- A critical Next.js/RSC RCE on the participant-facing surface (precedents Dec 2025 and Oct 2026) → app_public has only the pub_* functions. staff-web runs on a separate host. The vulnerable feature sets (Cache Components, Server Actions, Image Optimization/sharp) are disabled. A monthly patch window and 72 h out-of-band fixes with rollback apply. Escape hatch: rewrite participant-web in Hono/Fastify, still TypeScript, in about 2 weeks.
- Missed or duplicate daily SMS, including DST errors and worker crashes, which are protocol deviations on the primary-outcome channel → Our own SKIP LOCKED claim with a lease, a unique (participant, kind, study_day) key, attempts recorded before the provider call, same-token retries, a provider status check before any resend, send times limited to 07:00–21:00, Postgres tzdata, fast-check DST tests, a 200×28 soak and chaos test as a gate, and per-slot reconciliation alarms.
- Turning on DB-role separation and RLS breaks the login-free flows, including STOPP, as BL-05 already shows → All public access goes through SECURITY DEFINER pub_* functions with integration tests run as app_public, and STOPP gets an end-to-end test. Roll out on staging behind a feature flag, then enforce.
- Regulatory coupling: study features amend the commercial platform's IUD, and a mistake could cost Egenvård its non-MDR position → IUD v2.3 study-mode addendum with a per-feature MDCG step-3 assessment, each feature framed as a generic research-segment capability. Boundary-weakening features are off in study mode, with tests. DB grants stop the worker reading answers. PR template MDR checklist. Gate audits.
- About 49k lines of unused code (journal, meetings, Patientregistret, Leyr, editor, AI) widen the attack surface and the validation burden → Study-mode route allowlist with a 404 test for everything else. DB roles grant nothing on non-study tables. Unused dependencies pruned where possible. Pen-test before G2 and G3. Escape hatch: a slim participant app in a pnpm workspace.
- Framework churn inside the 3-year window: a Next.js major (16 maintenance ends about Oct 2027, unverified), Prisma 8, Node 26 EOL 2029-04-30, next-auth v4 with no stated EOL → Start on PG 18 and Node 26. Plan upgrade windows outside T1–T4 as Kritisk changes with full regression and CONSORT-EHEALTH notes. Keep thin adapters (auth, job runner). Better Auth is the planned auth migration.
- Single-maintainer and maintenance-mode dependencies (pg-boss, next-auth v4) → pg-boss is limited to cron triggers behind an adapter; graphile-worker or a plain loop is the replacement. The correctness-critical claim logic is our own code. next-auth sits behind requireAuth so the provider can be swapped.
- Key-person risk: the owner plus Claude Code is the whole development team → Two named operators, runbooks, CLAUDE.md, the traceability matrix, progress logs, and handover training for Klara Psykiatri. Claude Code sessions are reproducible from the repo.
- Klara Psykiatri cannot maintain a TypeScript/Next.js/PostgreSQL stack after the project → Written confirmation or a maintenance contract at G0. A single production language with the largest talent pool. Compose-only operations. A kill criterion if this is refused.
- Clinician feedback by SMS conflicts with the neutral-SMS rule (RC-10, ToS §10.2, DPA §4.2.4), and message bodies stay in 46elks history → An RDR choosing between plain text with a content policy and a neutral notice plus token link. Both are implemented, link-wrapped is the default, and there is a DPIA entry.
- Identity assurance at consent for 16–17-year-olds without BankID, and guardian paths → SMS OTP plus a researcher-verified call with oral information recorded. A per-sub-study minorPolicy from the ethics decision. A maturity-assessment record. Exclude minors if the ethics decision requires it.
- Missing human prerequisites: no named hosting provider (BL-40), no 46elks DPA (BL-39), controller and processor roles undecided → Raised as G0 human actions now. Alternative EU SMS providers available behind the SmsProvider interface. Candidate Swedish IaaS providers already listed in docs/deployment.md.
- Etikprövningslagen amendment (SFS 2026:1229, in force 2027-07-01) changes consent wording mid-project → Consent policy and text versions are configured per sub-study, and the RCT texts are re-checked against the amended 16–18 §§ before the RCT application. Nothing is hard-coded.
- The sponsor qualifies the intervention as MDSW, so the study becomes an Art. 82 investigation → A sponsor qualification memo before the first ethics application. The design excludes T1–T5 features. If it is MDSW, stop and re-plan (applies to every option).

## Strongest counterargument

"Extend in place" is a rewrite wearing an old shell.

Egenvård has never run in production. All 22 CI runs failed, it has been dormant since 2026-04-16, and it carries 40 recorded baseline defects. Several of them sit on exactly the paths the study depends on: dispatch, tokens, audit, RLS, retention and content versioning.

The study also needs a new core domain that touches most tables: study, ethics gate, research consent, allocation, plans, windows, review queue and export. So A1 rewrites the hard parts anyway. It then keeps about 49k lines of unrelated multi-customer code (PDL journal, meetings, Patientregistret, Leyr, editor, AI) inside a trial-critical system. That code enlarges the attack surface, the dependency tree, the pen-test scope and the documentation that has to be correct.

It also ties the RCT's integrity to the commercial product's regulatory documents, and the product's non-MDR position to a research protocol.

Next.js is a large, fast-moving framework. Its RSC layer produced unauthenticated critical RCEs in Dec 2025 and Oct 2026, and its two-year support window forces at least one major upgrade during follow-up. That is a poor fit for a public, login-free surface that must run unchanged for about 30 months.

A greenfield minimal service, or KI's REDCap (e-consent, stratified randomisation and import, questionnaires) plus a small dedicated SMS service, would have a smaller attack surface. It would be quicker to validate and easier for Klara Psykiatri to understand.

Response, and when the counterargument wins. The alternatives have to rebuild everything A1 reuses as code: the token courier, the 46elks client and webhook, encryption, audit, consent ledger, roles and MFA, BankID, backups and PITR, monitoring, CI and the change-control machinery. A REDCap hybrid splits one participant's trail across two systems, so 'withdrawal stops every send at once', the per-participant audit and the content-version trace each need a cross-system integration.

The unused code can be contained with machine-checked controls: the route allowlist test and DB grants. The framework RCE risk is contained by the app_public role and the disabled features. The participant surface has an escape hatch in TypeScript.

The counterargument becomes decisive if the kill criteria trip:
- G1 is not reached by 2027-02-15;
- the soak test fails;
- the pen-test finds criticals in inherited code that cannot be isolated;
- the dispatch, consent and allocation rewrite turns out to exceed about 60% of the study-path code.

In that case the right move is a greenfield TypeScript service that copies the same hardened modules. That switch is cheap precisely because A1's ports are the same language.

## Kill criteria

- G1 not reached by 2027-02-15: a reproducible green CI with a single pnpm lockfile, typecheck, unit and integration tests against PostgreSQL 18, a blocking audit gate with zero critical or high advisories, and the migration smoke test. Then switch to a greenfield TypeScript service that ports the same modules.
- The DB-role and RLS hardening (app_public functions only, app_worker barred from response values, app_staff under RLS) cannot be made to pass its integration tests, including STOPP and the token flows, by 2027-03-15.
- The dispatch soak and chaos test (200 synthetic participants × 28 days on a compressed clock, worker killed mid-send, both 2027 DST transitions) is not passing by 2027-04-15 with zero duplicate sends and zero unexplained misses.
- The external pen-test before G2 finds critical or high issues in inherited, non-study Egenvård code that cannot be isolated by the route allowlist or DB grants within 2 weeks.
- By 2027-03-31 less than 50% of the pilot-scope REQ rows are implemented with tests. Then move F2 and F8 (consent and questionnaires) to KI REDCap for the pilot as a hybrid, or move pilot readiness to after 2027-06-30.
- More than 60% of the study-path code turns out to be new rather than reused or ported, measured at WP06/07 completion. Then A1 offers no structural advantage over a greenfield TypeScript service and the inherited surface is not worth carrying.
- Two or more critical unauthenticated Next.js/RSC advisories affecting participant-web within one quarter, or any critical patch that cannot be deployed within 72 h. Then rewrite participant-web on a minimal TypeScript server (Hono/Fastify) sharing packages/core.
- Klara Psykiatri declines in writing to operate or maintain a TypeScript/Next.js/PostgreSQL stack, or no maintenance contract can be arranged, by G0.
- The ethics review, DPIA or controller requires the study to run on region- or KI-owned infrastructure or a procured platform, so the Egenvård multi-customer deployment is not acceptable.
- The sponsor's qualification memo concludes the intervention is MDSW (RC-27). Stop the plan and re-plan as an Art. 82 investigation; Egenvård's non-MDR framing then becomes a liability.

## Verified facts

- [verified] Node.js 22 reaches EOL 2027-04-30. Node 24 EOL is 2028-04-30 (Maintenance since 2026-10-20). Node 26 entered LTS 2026-10-28 with EOL 2029-04-30. From Node 27 the project moves to one major a year: 27 enters LTS Oct 2027 with EOL Apr 2030, a schedule stated to be not final. — https://nodejs.org/en/blog/announcements/evolving-the-nodejs-release-schedule ; https://endoflife.date/nodejs
- [verified] PostgreSQL majors are supported for 5 years. PG 17 standard support ends about 2029-11-08 and PG 18 about 2030-11-14 (dates from cloud providers that follow the community policy). Egenvård currently uses postgres:16-alpine, EOL November 2028. — https://www.postgresql.org/support/versioning ; https://learn.microsoft.com/en-us/azure/postgresql/concepts-version-policy ; /home/user/egenvard/docker/docker-compose.prod.yml
- [unverified] Next.js support policy: the newest major is in Active LTS; on a new major the previous one moves to Maintenance LTS (critical fixes and security only) until 2 years after its initial release. Next.js 15 support ended about 2026-10-21. Next.js 16's end date, inferred as about Oct 2027, could not be checked because nextjs.org is blocked in this session. — https://nextjs.org/support-policy (fetch blocked, ENOTFOUND; search snippets only) ; https://www.herodevs.com/blog-posts/nextjs-eol-dates-version-support-timeline
- [verified] Vercel started a formal monthly Next.js security release programme in July 2026. An out-of-band release on 2026-10-14 (16.4.1 / 15.5.28) fixed two critical unauthenticated RCEs: one in React Server Components affecting 16.0.0–16.4.0 with App Router + Cache Components, and one in librsvg via sharp. — https://thehackernews.com/2026/10/nextjs-ships-out-of-band-patch-for-two.html ; https://labs.cloudsecurityalliance.org/research/csa-research-note-nextjs-use-cache-librsvg-rce-20261016-csa/ ; https://vpncentral.com/?p=253819
- [verified] The Dec 2025 React Server Components RCE (CVE-2025-55182, 'React2Shell') is tracked for Next.js as CVE-2025-66478. — https://nextjs.org/blog/CVE-2025-66478 (search result listing)
- [verified] npm registry on 2026-12-09: next latest 16.5.1; next-auth 4.24.15; @prisma/client 7.10.1, with dist-tag latest at 8.0.0-rc.42; pg-boss 12.41.0. Egenvård's lockfiles pin next 16.1.6 / 16.2.3 and next-auth 4.24.13. Audits: npm audit 3 critical / 25 high, pnpm audit 7 critical / 50 high. — /tmp/claude-0/s/347011750638/scratchpad/digest-eg-infra-quality.txt (registry queries and scratch-copy audits on 2026-12-09)
- [verified] Auth.js / next-auth is maintained by the Better Auth team since Sept 2025. v4 is in maintenance mode, with security fixes such as 4.24.15 in July 2026. No v4 end-of-life date has been published. — https://github.com/nextauthjs/next-auth/discussions/13252 ; https://better-auth.com/blog/security-update-july-2026
- [verified] Prisma ORM 7 receives bug fixes and security updates for 18 months after Prisma 8 reaches GA. Prisma 8's GA status was contradictory across sources (RC versus released) as of Dec 2026. — https://www.prisma.io/docs/orm/release-status ; https://www.prisma.io/docs/versioning-and-support
- [verified] pg-boss is actively released (12.x), maintained by a single person, uses PostgreSQL SKIP LOCKED for exactly-once job delivery, and requires Node 22.12+ and PostgreSQL 13+. — https://github.com/timgit/pg-boss ; https://raw.githubusercontent.com/timgit/pg-boss/12.37.0/README.md
- [verified] KI offers REDCap with an e-consent framework, a randomisation module (stratified, with an importable allocation table) and Twilio SMS, the last allowed only with Request Inspector off and not for whole surveys. This is relevant for the hybrid fallback. — https://staff.ki.se/research-support/research-data-management/redcap/frequently-asked-questions-about-redcap ; https://staff.ki.se/media/170138/download
- [verified] Idura Verify (formerly Criipto) is an OIDC provider supporting Swedish BankID, with a Node.js (Express) integration guide. journalsystem already has a working TypeScript integration (src/lib/bankid/idura.ts: PKCE, nonce, JWKS id_token verification via jose). — https://docs.idura.app/verify/integrations/ ; /home/user/journalsystem/src/lib/bankid/idura.ts
- [verified] TypeScript 7.0, the Go-native compiler, went stable on 2026-07-08 with about 8–12x faster builds. Tools that depend on the compiler API may break. — https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/ ; https://infoq.com/news/2026/08/typescript-7-released/
- [verified] TypeScript became the #1 language on GitHub by monthly contributors in August 2025 (Octoverse 2025). — https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/
- [verified] pnpm 11 defaults minimumReleaseAge to 1440 minutes. npm worm waves: Shai-Hulud in Sept 2025 (500+ packages) and Nov 2025 (about 796 packages), and Mini Shai-Hulud in 2026, including the TanStack compromise on 2026-05-11. — https://pnpm.io/blog/2025/12/05/newsroom-npm-supply-chain-security ; https://socket.dev/blog/pnpm-11-adds-new-supply-chain-protection-defaults ; https://socket.dev/glossary/shai-hulud.md
- [verified] ALTCHA is an MIT-licensed, self-hostable proof-of-work captcha with no cookies or third-party data sharing. It needs JavaScript (a Web Worker). Its GDPR claims are the vendor's own. — https://altcha.org/open-source-captcha/ ; https://github.com/altcha-org/altcha
- [verified] Egenvård codebase size: about 49,210 lines of TS/TSX in 295 src files and about 5,322 test lines. journalsystem: about 106,927 src lines and 241 test files. — wc -l over /home/user/egenvard/src, /home/user/egenvard/tests, /home/user/journalsystem/src (run 2026-12-09)
- [verified] Egenvård: all 22 CI runs (2026-04-14 → 16) failed, there are no git tags, main has no branch protection, and the last commit is 3c53f49 on 2026-04-16. — /tmp/claude-0/s/347011750638/scratchpad/digest-eg-infra-quality.txt (gh API, git log)
- [verified] Egenvård in production would run as the Postgres superuser (no APP_DATABASE_URL; app_user has no LOGIN), so RLS is inert. Public token routes and the STOPP webhook use the RLS-bound client without context. — /home/user/egenvard/src/lib/db/client.ts ; /home/user/egenvard/docker/docker-compose.prod.yml ; /home/user/egenvard/scripts/rls-policies.sql (code reading)
- [verified] Egenvård's pg-boss jobs run enforce-retention daily, deleting audit rows older than 5 years, which collides with the immutability trigger, and cleanup-expired-tokens hard-deletes expired tokens. Only patientregistret-export sets tz Europe/Stockholm. — /home/user/egenvard/src/jobs/sms-worker.ts ; /home/user/egenvard/scripts/audit-triggers.sql
- [verified] The EU DST transitions in 2027 fall on 2027-03-28 and 2027-10-31, the last Sundays of March and October. — Calendar computation (EU summer-time rule: last Sunday of March / October)
- [unverified] Etikprövningslagen (2003:460) is amended by SFS 2026:1229, in force 2027-07-01, including a reworded 18 § on minors. The primary text (riksdagen.se, lagen.nu) was not reachable. — /tmp/claude-0/s/347011750638/scratchpad/digest-reg-se-ethics-gdpr.txt ; https://svenskforfattningssamling.se/sites/default/files/sfs/2026-06/SFS2026-1229.pdf (via search)
- [unverified] Prisma 7 with @prisma/adapter-pg officially supports PostgreSQL 18. — Not found in this session
- [unverified] 46elks offers no idempotency key on POST /a1/sms, and its message-history listing can be filtered by recipient. The recovery design assumes neither. — Not checked; 46elks docs not fetched
- [unverified] The share of 16–17-year-old Swedish retail workers who have BankID (this affects the identity-assurance fallback). — Not found
- [unverified] Klara Psykiatri has, or can contract, TypeScript/Node/PostgreSQL maintenance capacity. Egenvård/Terapistöd is the 'system developed with Klara Psykiatri' that the application refers to (SRC-APP-22/23). — Afa application text (SRC-APP-22..24); no confirming document in either repo
- [unverified] Etikprövningsmyndigheten normally decides on a complete amendment application within 35 days (figure from a 2022 regional guide). No current figure was found for initial applications. — https://inte.regiondalarna.se/contentassets/2de6c1fe40f04fcf85817fc0652039dc/titel_-information-om-ansokningarna-...-_-etikprovningsmyndigheten.pdf
- [verified] nextjs.org, riksdagen.se, lagen.nu, eur-lex.europa.eu and health.ec.europa.eu are not reachable from this session (ENOTFOUND, outside the network allowlist). Facts from those hosts rest on search snippets. — WebFetch errors in this and earlier planning sessions
