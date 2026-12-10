<!-- Planning evidence, architecture options review 2026-12-09. Snapshot; not maintained. -->

# Advocate case — A5-journalsystem-based

**Option.** A5: run the study on journalsystem. Build a hard "study edition" fork of journalsystem v1.1.0 (TypeScript, Next.js, Prisma, PostgreSQL). Delete the interpretive and care-only modules at source rather than disabling them with flags. Add new research modules. Klara Psykiatri operates the fork as processor for the forskningshuvudman.

**Summary.** A5 builds the study system as a dedicated fork of journalsystem (v1.1.0; HEAD 60ec39a of 2026-09-01) instead of Egenvård. It keeps the TypeScript stack, after a broad comparison with Python/Django, Go, .NET and Elixir.

The case rests on one asymmetry: the platform qualities are hard to retrofit and hard to prove, and journalsystem already has them working and exercised. It has:
- mandatory MFA, with BankID through Idura OIDC verified by JWKS, PKCE and nonce;
- per-participant audit with patientId, retainUntil and a trusted-IP helper;
- encrypted dumps, basebackups and WAL archiving, with PITR scripts and restore drills;
- watchdog and heartbeat alerting, a self-re-exec guard in the deploy script, and env-parity sync;
- a dependency audit that blocks CI on high advisories;
- ISO 14971, IEC 62304, change-control and DPIA document templates;
- 89 of 89 recent CI runs green, two tagged releases and a deployed test organisation.

In Egenvård the same things exist mostly on paper: defects BL-01 to BL-40, and 22 of 22 CI runs failed.

What journalsystem lacks is the courier core: a recurring daily-SMS outbox, inbound SMS and STOPP, daily tokens, randomisation, research consent and research export. Every option has to build these largely new, because Egenvård's versions are defective (BL-12 to BL-19).

The MDR exposure is real and must be stated plainly. Journalsystem's own risk file (§9) says its scoring and labels "kan kvalificera … sannolikt regel 11, klass IIa". Its compliance matrix lists MDR as "Under bedömning". The Läkemedelsverket answer explicitly does not cover journalsystem's scoring. So A5 does not switch interpretive features off; it deletes them:
- all six AI features, scoring, labels and trends, and care-plan goal progress;
- utlåtande/intyg, prescriptions, Patientregistret, invoicing/Fortnox, and the PDL journal.

The fork gets its own name, intended-use declaration and version line. It computes nothing on participant data in the app (stricter than Egenvård's IUD), and it proves the deletion with architecture-invariant tests.

Research data never sit in a PDL journal. If a legal opinion finds that the study clinicians provide hälso- och sjukvård, that care is journaled in the vårdgivare's own system, which could be a separate standard journalsystem deployment for Klara Psykiatri.

Timeline: pilot-ready 2027-05-31, RCT-ready 2027-10-31, about 28–36 developer-weeks with Claude Code, given one dedicated developer and G0 decisions by 2027-01-31.

## Languages and stack

| Component | Choice | Alternatives compared | Why |
|---|---|---|---|
| Core web app, staff UI and API | TypeScript (6.x in the repo; TS 7 native compiler, stable since 2026-07-08, used only as a faster typecheck tool) with Next.js App Router, React 19, Zod 4 and journalsystem's withApi/parseBody/ApiError conventions. Upgrade at once to the latest patched 16.x (≥16.4.1 clears today's critical RCE advisories; 16.5.x is current). Move to Next 17 only when it is GA and before the RCT freeze where possible. | Python/Django 5.x LTS: built-in admin, auth, i18n and migrations, slow LTS churn, familiar to researchers, but zero code reuse; auth, audit, ops and BankID would have to be rebuilt (about 10+ extra weeks). Go: small dependency tree, static binary, very low CVE surface, but slow UI work and zero reuse. C#/.NET LTS: mature and long LTS; Region Stockholm IT familiarity is UNVERIFIED, and there is no reuse. Elixir/Phoenix: excellent for scheduling and reliability, but few maintainers in Sweden for Klara Psykiatri to hire. Kotlin/Spring: heavy for a 2–3-person system. | About 50–60 k lines of exercised platform code, plus ops scripts and process documents, survive the fork; no other language keeps them. Claude Code built this repository (291 PRs) under a CLAUDE.md with recorded gotchas, so the agent workflow is proven here. TS/React is the most widely available web skill set for Klara Psykiatri's post-project maintainers (a reasonable market assumption, UNVERIFIED). The cost is Next.js's high CVE churn; it is handled by a smaller attack surface and a patch SLA (see security). |
| Participant-facing pages (daily checklist, questionnaires, consent, withdrawal) | Server-rendered HTML forms in the same Next.js app that work without client JavaScript. They are served on a separate neutral hostname (RC-10) with a Caddy and proxy route allowlist and no staff cookies. The static study information pages are plain HTML served directly by Caddy. | A separate Astro or Hugo site (also fine for the info pages; adopt it if the content team prefers it). A SPA (more JavaScript and supply chain, worse on old phones). A native app (contradicts the 'no login' threshold-free design, SRC-APP-07). | No-JS forms are the most robust and accessible option on cheap phones, and they shrink the React Server Components attack surface (React2Shell-class bugs). Serving static info pages from Caddy means no application code runs for anonymous public traffic apart from the registration POST. |
| Runtime | Node.js 26 LTS (LTS since Oct 2026, EOL Apr 2029), replacing journalsystem's node:22.23.2-alpine (Node 22 EOL 2027-04-30). The fallback is Node 24 (EOL 2028-04-30) if the WP0 spike shows Prisma 7 or Next 16 problems on 26. | Node 24: better tested, but its EOL falls in the middle of RCT interventions in April 2028. Bun or Deno: faster, but Prisma, Next and next-auth compatibility is less certain, and it would add a second runtime to patch. | With Node 26 the single runtime upgrade before 2030 falls in Q1 2029. By then only follow-up questionnaires are being sent and no daily intervention SMS is running, so a regression has the least effect on the protocol. Node moves to one major release a year from Node 27 (2027). |
| Database | PostgreSQL 18 (EOL about 2030-11) in a fresh instance, with field-level AES-256-GCM, an HMAC blind index on phone, and DB triggers that make audit, consent, content-release and response tables append-only. | Keep PG 17 (EOL about 2029-11-08: a forced major upgrade during 12-month follow-up and archive handover). Managed Postgres at a hyperscaler (CLOUD Act, an extra sub-processor). SQLite (no PITR or WAL archiving tooling of the kind journalsystem has). | A new instance has no data to migrate, so starting on 18 avoids any major upgrade before project close. The journalsystem WAL, basebackup and PITR scripts work across major versions with only image changes; verify this in WP0. |
| ORM and migrations | Prisma 7 (kept), with hand-authored migrations, journalsystem's schema-migration smoke-test CI job, and a pre-commit guard that blocks schema changes without a migration. | Drizzle or Kysely: lighter and closer to SQL, but every retained model and test would have to be rewritten. Raw SQL: too slow to change. | The retained models (User, Patient as participant, FormTemplate, FormRecipient, AuditLog, Mognadsbedomning, Guardian) and about 240 test files already target Prisma. Immutability lives in SQL triggers, not in the ORM, so the guarantees do not depend on Prisma. |
| Background dispatcher (daily SMS, follow-ups, feedback sends, receipts reconciliation) | A TypeScript worker built from the same image and run as a separate compose service (`worker`). It uses a Postgres outbox table with a UNIQUE idempotency key (enrollment, study_day, kind) and claims rows by lease with `FOR UPDATE SKIP LOCKED`. At claim time it re-checks withdrawal, arm, phase and quiet hours in the same transaction, and it reconciles with 46elks before any resend. | pg-boss (Egenvård's choice): it gives retries but not the domain idempotency or claim-time checks we need, and it ran inside every Next process (BL-12). Host cron every minute (journalsystem's pattern): a cold container per minute is too coarse and heavy. A Go sidecar: tiny dependency tree, but duplicates the data model in a second language. Temporal or BullMQ+Redis: more infrastructure for one job type. | Exactly-once-ish delivery needs a domain key and claim-time policy checks whatever library is used. About 300–500 lines of owned TypeScript, covered by concurrency tests, is easier to validate and maintain than an extra framework. |
| Time zone and DST | Luxon (or the Temporal polyfill/native Temporal, decided in an ADR) with an explicit Europe/Stockholm zone. Study days are stored as local dates; send instants are computed per day. Property-based tests (fast-check) cover the DST changes on 2027-03-28/10-31, 2028-03-26/10-29 and 2029-03-25/10-28. | Hand-rolled Intl arithmetic (error-prone). Storing only UTC times (breaks across DST: participants would get messages an hour off for half the year). | F5 requires the participant's chosen local time across DST, and a missed or shifted send is a protocol deviation. |
| Staff authentication and MFA | Keep next-auth 4.24 (now in security-and-urgent-fix maintenance under Better Auth since Sept 2025). BankID through Idura OIDC (journalsystem src/lib/bankid/*, verified with jose) is the required login for all study roles. Email OTP and recovery codes remain only as a break-glass fallback, approved by the PI (ADR). The 8 h absolute and 60 min idle session limits are kept. | Migrate to Better Auth now (churn before the pilot). Keycloak (one more service to patch). Region SSO with SITHS or eTjänstekort (access for a private processor is UNVERIFIED). Restoring TOTP enrolment (journalsystem's documented future upgrade): acceptable as a second option. | Mandatory MFA (F11) is already enforced by the requires2FASetup gate, and BankID counts as MFA. The OIDC/BankID code uses jose and depends little on next-auth, so a later auth-library migration does not touch identity assurance. |
| Participant identity at consent | Idura BankID OIDC (acr urn:grn:authn:se:bankid) gives the strongest evidence and yields personnummer, so age can be checked for the 16–25 eligibility. Fallback: SMS OTP to the registered number plus a researcher-verified phone call with oral consent recorded (the method enum digital/oral/written is reused). | Freja eID or Signicat (also OIDC brokers; Signicat was researched in journalsystem docs). A direct BankID relying-party agreement (needs a bank RP contract and certificate; slower). Token-only consent (does not meet EPM's 'right person' requirement). | EPM accepts electronic consent when the method confirms the right person, and Idura is already integrated and tested in journalsystem. A fallback is needed because not every 16–17-year-old has BankID (UNVERIFIED share). |
| SMS provider | 46elks (Swedish, EU) on a dedicated Swedish virtual number, which is needed for inbound replies and STOPP. Delivery receipts use whendelivered, and inbound messages use the number's sms_url webhook. The webhook is protected by IP allowlist plus a secret, with a timing-safe comparison. Message text stays neutral, and the sender must never be 'Klara Psykiatri' (RC-10). | Sinch or Link Mobility (Nordic, larger, new integrations). Twilio (US; CLOUD Act; REDCap's SMS path at KI requires a Twilio account). | The integration already exists in both repositories, the provider is EU-based and budgeted in the application, and inbound handling is supported. The Art. 28 DPA (BL-39) is a human action for any option. |
| Abuse and bot protection on public registration | ALTCHA (MIT, self-hosted proof-of-work, no cookies or tracking) plus Postgres-backed rate limits per trusted IP, per phone HMAC and per global hourly OTP budget (a circuit breaker that alerts). Only +46 mobile prefixes are accepted. A honeypot field is added. OTP lifetime, re-issue and attempt limits reuse the utlatande-otp constants (5 min / 60 s / 5). | Friendly Captcha (EU SaaS, but an extra sub-processor). hCaptcha or reCAPTCHA (third-party trackers; rejected under F1). The in-memory limiter alone (per process; the worker and app do not share it). | SMS pumping is a direct cost and abuse risk. All controls stay first-party, so F1 'no trackers' holds. |
| Randomisation sequence generation | The independent statistician generates a stratified permuted-block list in R (blockrand or randomizeR) and encrypts it to the app's public key (age/X25519). A statistician-only route uploads it. The app stores one encrypted row per stratum and index and reveals exactly one row per allocation. | An in-app CSPRNG block generator (conflicts with 'sequence by an independent statistician'). The REDCap randomisation module at KI (its allocation table must also be built outside REDCap and imported; it would split identity across two systems). External sealed-envelope services (an extra sub-processor). | This satisfies CONSORT 17a/17b/18/19: the generator is independent, the reveal is central and computerised, and enrolling staff cannot see the sequence. |
| Offline scoring and analysis | R (lme4 for linear mixed models, ITT), run by the statistician on CSV long-format exports plus a codebook. Scoring scripts (ISI total, PSS-10 with reverse-keyed items 4/5/7/8) live in a separate versioned analysis repository, outside the platform. | Python/pandas/statsmodels (equally fine; the statistician chooses). In-app scoring (rejected: it moves the platform away from 'enbart samlar in och visar individuella svar'). | It keeps all computation on health data out of the platform (RC-04, SRC-GUIDE-02), and the export stays language-neutral. |
| Hosting, deploy and backups | A single-tenant Docker Compose stack (caddy, app, worker, db, scripts) provisioned by journalsystem's provision-org.sh / platform-admin on a Swedish- or EU-owned VPS (provider chosen at G0; BL-40). Backups go to an EU-owned S3 endpoint with Object Lock, replacing the Backblaze entry in journalsystem's sub-processor register. There is a staging instance with synthetic data. | Kubernetes (overkill for about 200 participants). Vercel or other US PaaS (CLOUD Act; rejected). Region Stockholm-hosted infrastructure (preferable if offered; availability for this project is UNVERIFIED). | The scripts exist, have been exercised (restore, PITR and full-DR drills) and need only configuration changes. Single tenancy matches one controller and one study. |
| CI and supply chain | GitHub Actions (the existing workflows, with a docs-only skip, a schema smoke test, docker build and a blocking `pnpm audit --prod --audit-level=high`). pnpm 11 with minimumReleaseAge 24 h, an allowBuilds allowlist and overrides. Added: a CycloneDX SBOM per release, Renovate grouped to Next.js's monthly security release, and image digest pinning. | Self-hosted GitLab in the EU (more operations work). npm with no release-age policy (weaker). | The policy machinery already exists. After the deletion the dependency list shrinks (drop ssh2-sftp-client, imapflow, mailparser, the CDN-tarball xlsx and diff, and probably react-markdown). |
| Testing | Vitest unit and integration tests against a real PostgreSQL 18 service container. Playwright on WebKit and Chromium at mobile viewports with axe-core, plus manual tests on real iOS and Android devices. fast-check for time and quiet-hours properties. Architecture-invariant tests (forbidden modules and symbols, route-manifest allowlist, crontab template without --delete). | Jest (no benefit over the existing Vitest 4). Cypress (no WebKit; journalsystem's CLAUDE.md warns that Blink emulation misreports iOS behaviour). | It reuses about 240 test files and the repository's TDD conventions. The invariant tests turn the MDR boundary from prose into CI-enforced fact (CJEU C-427/24 Diagramm Halbach: objective function matters, not only presentation). |

## Architecture

PRODUCT IDENTITY. A new repository (working name "studieplattform", plus a neutral participant brand) is forked from mammaspappa/journalsystem at v1.1.0 / 60ec39a. It has its own SemVer line starting at 2.0.0, its own CLAUDE.md (the RC-01…RC-28 register copied in verbatim, rebased onto the fork's IUD by an RDR) and its own intended-use declaration v1.0. That declaration lists every function removed relative to journalsystem.

DELETED AT SOURCE (not flagged). Roughly 35–50 % of the 107 k TS lines go:
- src/lib/ai/** and all six AI routes and components;
- scoring.ts label and range output, score-trend.tsx, scoringGuide rendering and seeded interpretation ranges;
- care-plan and goal-progress;
- utlåtande/intyg and recipient flows;
- prescriptions, Läkemedelsverket and ATC data;
- Patientregistret/SOSAR and SFTP;
- invoicing and Fortnox;
- utredning and group programs (the pattern is kept);
- meetings and calendar;
- the PDL journal module, spärr, aktivt val and break-glass;
- the fuzzy-priority todo list;
- PatientContact HR/school information sharing (it violates RC-20);
- retention-check --delete in provisioning.

RETAINED PLATFORM CORE:
- auth: credentials with argon2, email OTP and recovery codes, the BankID/Idura OIDC login bridge, the 2FA gate and session limits;
- permissions, rebuilt for study roles;
- withApi, parseBody and errors;
- request-ip and rate-limit (extended to Postgres for public routes);
- field encryption and HMAC;
- AuditLog with patientId (used as participant id), retainUntil, log-review UI and sampling;
- FormTemplate, Field (plus optionScores and a new item `code`), FormSending, FormRecipient (256-bit hashed tokens, delivery status, providerMessageId) and FormRecipientResponse (encrypted value plus fieldSnapshot);
- the /formular/[token] page and submit route;
- the 46elks client and delivery webhook;
- the OTP library (generalised from utlatande-otp);
- Guardian, Mognadsbedomning and the JournalConsent patterns;
- /api/health, /api/version and the admin health dashboard;
- every ops script and every process document.

NEW STUDY MODULES (src/study/*, each with REQ and RC IDs in tests):
(1) Study registry. Study, SubStudy (phase focus|pilot|rct, design single_arm|parallel_waitlist, epmDnr, approvalDate, protocolVersion, registryId) and ContentRelease. A server-side ethics gate refuses consent or enrolment unless the sub-study is open (RC-14, RC-23).
(2) Recruitment. InterestRegistration with phone OTP and ALTCHA.
(3) Consent. ParticipantInformationVersion (immutable, per locale, text hash, EPM Dnr) and ResearchConsent (append-only; granterType participant|guardian; method; identity evidence; info-version hash; annulment by soft flag). Mognadsbedomning gets a new scope, research_participation.
(4) Screening and baseline. Immutable instrument versions and EligibilityDecision, made by a named researcher.
(5) Randomisation. AllocationSequence (encrypted rows) and Allocation (reveal transaction).
(6) Intervention engine. Enrollment (arm, phase intervention|crossover, local send time, quiet-hours policy), DailyPlan (28 local dates), SmsOutbox (idempotency key, lease, status chain due→claimed→accepted→delivered|failed|cancelled, contentReleaseId, template hash), DailyToken (hashed, valid for that study day plus grace), ChecklistEntry (3 focus areas plus a snapshot of the PersonalGoal echo) and PersonalGoal (chosen from a versioned list).
(7) Clinician feedback. FeedbackMessage, sent by a deliberate click by a named clinician, with a wrong-arm guard. InboundSms (everything stored, encrypted) and a tolerant STOPP parser.
(8) Safety. ReviewItem, written in the same transaction as every incoming datum, plus a Referral record. A static crisis-information component sits on every participant page.
(9) Follow-up. FollowUpWindow (4 w, 3 m, 6 m, 12 m).
(10) Crossover. A transactional batch fan-out, using the GroupProgram dispatch pattern.
(11) Withdrawal. WithdrawalEvent (link, STOPP or staff; scope sms|intervention|research) and ErasureRequest (a case record for the controller's decision).
(12) Export. Long-format CSV, codebook, separate key file, blinded arm codes, CONSORT count views, raw adherence events and a SHA-256 manifest.
(13) Archive handover package.

DATA STORES AND BOUNDARIES. One PostgreSQL 18 database. Identity fields (name, phone, personnummer, guardian details) are encrypted and joined only through an internal UUID. Exports carry only a study code. The key file is a separate export restricted to the data-manager role. The allocation list is encrypted per row. Append-only triggers protect audit_log, research_consents, content_releases, information versions and form responses; corrections are new rows with a reason.

TRUST BOUNDARIES. Caddy terminates TLS for two hostnames:
- Participant host (neutral domain): only /d/[token], /f/[token], /samtycke/[token], /avsluta/[token], /api/p/* and the static info pages. No session cookies. Strict CSP with self only.
- Staff host: login and staff routes. Optional IP allowlist. BankID required.
The 46elks webhooks are IP-allowlisted plus a secret, and they are the only unauthenticated POSTs besides the participant token routes and the registration POST.

DEPLOYMENT. Two compose stacks on a Swedish- or EU-owned VPS, provisioned with provision-org.sh / platform-admin:
- Staging: synthetic data; used for focus-group prototypes, validation and restore drills.
- Production: pilot plus RCT as sub-studies in one database.
Services: caddy, app (loopback-bound), worker, db (WAL archiving gzip+AES to EU S3 with Object Lock), and a scripts profile for cron (daily dump, weekly basebackup, WAL cleanup, 6-hourly watchdog, heartbeats). There is no retention-delete cron.

OPTIONAL SECOND INSTANCE. Only if the G0 legal opinion finds that study clinicians perform hälso- och sjukvård, a standard journalsystem org for Klara Psykiatri's own clinical documentation. No integration with the study database; referrals are handled manually under the OSL 24:8 boundary.

F1–F15 COVERAGE IN BRIEF (details in coverageOfNeeds):
- F1: Caddy static pages plus the registration API with OTP, ALTCHA and Postgres rate limits.
- F2: versioned information texts, Idura BankID or OTP plus oral consent, Mognadsbedomning, guardian path, ethics gate.
- F3: immutable screening instrument plus a human EligibilityDecision.
- F4: baseline plus sealed-list reveal; the pilot is single-arm.
- F5: worker plus outbox, local-time and DST engine, quiet hours, daily tokens, receipts.
- F6: click-to-send feedback with history, InboundSms and the arm guard.
- F7: ReviewItem queue with exact counts, Referral, static crisis info, no alerts.
- F8: FollowUpWindow with item-coded raw instruments.
- F9: crossover fan-out.
- F10: WithdrawalEvent cancelling everything in one transaction.
- F11: study roles, BankID MFA, transactional per-participant audit, loggutdrag.
- F12: export, codebook, key file, CONSORT views, archive package, no auto-purge.
- F13: ContentRelease freeze plus per-delivery version references.
- F14: the existing backup, PITR and monitoring stack, plus send reconciliation.
- F15: no-JS server-rendered pages, WCAG 2.1 AA tests and an accessibility statement.

## Coverage of needs F1–F15

- **F1 Public study information, interest registration, phone OTP, abuse protection, no trackers**: Caddy serves the static info pages directly on the neutral participant host: no cookies, no third-party origins, CSP default-src 'self', and no analytics, so there is nothing to consent to. The registration form posts to /api/p/register, which creates an InterestRegistration (encrypted phone, HMAC blind index, consent-to-contact flag). It then sends a 6-digit OTP through 46elks using the generalised utlatande-otp library (5 min expiry, 60 s re-issue, 5 attempts then lock) with neutral text such as 'Din kod: 123456'; the journalsystem text reveals the document type and must not be reused. Abuse controls: ALTCHA proof-of-work (MIT, self-hosted), a honeypot, Postgres-backed rate limits per trusted IP (request-ip.ts takes the last XFF hop), per phone hash and per global hourly OTP budget, an alerting circuit breaker, and a +46 mobile prefix allowlist. Every request is audited. New work: about 1.5–2 weeks.
- **F2 Versioned information/consent texts tied to each ethics approval; e-consent with identity assurance; minors 16–17 with guardian path; documented consent**: ParticipantInformationVersion holds sub-study, locale, version, EPM Dnr and a SHA-256 of the text; it cannot be edited after activation (DB trigger). The structure follows journalsystem consent/versions.ts (layered summary plus full text), but no wording is reused. The consent flow at /samtycke/[token] reuses the /intag/[token] page pattern: information is shown before the consent step, each consent item needs an explicit affirmative action, and BankID via Idura OIDC is the identity step (PKCE, nonce, JWKS-verified id_token, personnummer gives age). Fallbacks: SMS OTP plus a researcher-verified call, or oral or written consent recorded by a named researcher with a note. ResearchConsent is append-only and stores the information-version hash, method, identity evidence, age at consent, trusted IP and timestamp; annulment is a soft flag with a reason, following JournalConsent. The GDPR legal basis (6(1)(e)+9(2)(j)) is a separate field, so research consent is never modelled as Art. 6(1)(a) (RC-17). For 16–17-year-olds, a Mognadsbedomning with the new scope research_participation records the named researcher's judgement of understanding under 18 §. If the young person is judged not to understand, the Guardian rows and the adapted require-dual-guardian logic implement 'vårdnadshavarna informeras och samtycker'. The rules are versioned configuration per EPM decision, because SFS 2026:1229 rewords 18 § from 2027-07-01. recompute-isminor handles participants who turn 18 during follow-up. The ethics gate in the consent service refuses any consent unless the sub-study is open, has an EPM Dnr and approval date, and (for the RCT) a registryId (RC-14, RC-23). The participant receives a consent receipt (pdfkit retained) behind a token link.
- **F3 Screening questionnaire; human researcher eligibility decision**: Screening is an immutable FormTemplate version sent as a FormRecipient token link; raw answers are stored with fieldSnapshot and item codes. Researchers see the raw answers and record an EligibilityDecision (eligible / not eligible / needs contact, a free-text reason, the protocol criteria version, named researcher, timestamp). The system computes no eligibility, score or label; the only derived fact shown is age from personnummer, which is administrative. Invariant tests forbid any comparison of response values in src/study (lint rule plus forbidden-import test).
- **F4 Baseline; concealed 1:1 stratified/blocked randomisation from an independent statistician's sequence; pilot single-arm**: Baseline is an immutable instrument set. The statistician generates the list in R, encrypts it to the app public key and uploads it through a statistician-only route. The app stores one encrypted AllocationSequence row per (stratum, index) and has no list or read endpoint for future rows. allocate(participant) runs in a single transaction that requires eligibility = eligible, a valid consent and a committed baseline. It locks the stratum counter (SELECT … FOR UPDATE), decrypts one row, writes the Allocation (arm, sequence index, revealedAt, revealedBy) and audits allocation.reveal. Enrolling research assistants see only the result. Arm codes in exports are blinded. Pilot sub-studies have design = single_arm, so allocation is skipped.
- **F5 Daily SMS for 28 days at participant-chosen local time (DST), 256-bit hashed login-free token links, daily checklist with 3 focus areas and personal-goal echo, quiet hours, idempotent exactly-once-ish dispatch, delivery receipts, 46elks**: Enrollment stores the local send time (HH:MM) in Europe/Stockholm. At start, the 28 DailyPlan local dates are created, and the worker computes each UTC instant with Luxon or Temporal. Property tests cover the 2027–2029 DST days. Quiet hours (protocol-configured window, e.g. 08:00–21:00) apply to first sends and to retries; a send that cannot be made inside the window is deferred or dropped as the protocol defines, and the decision is logged. Each SmsOutbox row has the UNIQUE key (enrollmentId, studyDay, kind). The worker claims due rows with FOR UPDATE SKIP LOCKED and a lease, re-checks withdrawal, arm, phase and quiet hours in the same transaction, and calls 46elks with fetchWithTimeout. It then stores providerMessageId. If the worker crashes after 46elks has accepted a message, lease expiry triggers reconciliation against 46elks (by stored id or message lookup) before any resend. Delivery receipts arrive through the existing whendelivered webhook, which is idempotent and guarded against overwriting terminal states. DailyToken uses form-tokens.ts (32 random bytes, SHA-256 stored) and is valid for that study day plus a protocol grace period. GET /d/[token] renders without consuming the token, so link previews do no harm; the participant's POST is idempotent (UNIQUE per token). The page is server-rendered and works without JavaScript. It shows the three areas Återhämtning, Sömn and Personligt mål; the last echoes a snapshot of the participant's PersonalGoal chosen from a versioned list. Factual position text only (for example 'Dag 5 av 28'); no streaks, progress or percentages (RC-02). The sender is a 46elks virtual number with neutral text and the link (RC-10).
- **F6 Clinician feedback twice a week, deliberate click-to-send by a named clinician; history; inbound SMS replies stored and shown; wrong-arm guard**: From the participant view, which shows raw checklist entries, questionnaire answers and inbound SMS in time order, a clinician writes free text (at most 3 segments) and clicks Skicka. Send-now is the only option; scheduling, batching and templates that fire on rules do not exist (RC-07). In the same transaction the server checks: allocation arm = intervention, or crossover phase active; enrollment in an active window; no withdrawal; within quiet hours. The message is then enqueued as an outbox row with kind = feedback. The text is stored encrypted with a SHA-256 hash in the audit row, and a per-participant history of sent and failed messages with delivery status is shown. A static protocol roster (for example 'Återkopplingsdagar: tisdag och fredag') is displayed; there are no data-driven 'due' flags. No AI exists in the fork (RC-06 and RC-28 do not apply). Every inbound SMS is stored as InboundSms (encrypted, phone HMAC) and linked to every enrollment matching that phone hash; duplicates are listed, never resolved by findFirst. It appears in the participant timeline and creates a ReviewItem. Whether feedback goes as plain SMS text or behind a token link is decided in an ADR plus a DPIA entry, because 46elks retains message bodies (dontlog semantics are UNVERIFIED).
- **F7 Complete clinician review queue (no silent caps), referral record, static crisis info on every participant page, no automated alerts/flags/thresholds**: A ReviewItem is written in the same transaction as every incoming datum: checklist submission, questionnaire submission, inbound SMS and withdrawal. The queue lists all unreviewed items in receivedAt order with an exact total count and cursor pagination. It never uses take without a total, and it never sorts or filters by response values. journalsystem's todo/compute.ts, with its take: 50 caps and fuzzy priority, is deleted, not reused. A named clinician marks each item 'granskad', which is audited. A Referral record holds date, free-text reason, a destination category (ordinary care, företagshälsovård, emergency information given) and a follow-up note, all entered manually. A static, ethics-approved crisis box (for example 1177, 112 and a national support line) is rendered on every participant page regardless of data. The only queue metric shown is a time fact (age of the oldest unreviewed item), used to support the sponsor's SOP. Invariant tests assert that there are no alert, notification, threshold or scoring symbols in src/study.
- **F8 Follow-ups at 4 weeks, 3, 6 and 12 months with windows; ISI, PSS-10, turnover intention, sickness absence, recovery behaviours, demographics incl. sex/gender; validated Swedish versions; item codes; raw storage; scoring offline**: A FollowUpWindow is created per enrollment from the protocol offsets, with open and close dates; each opening is enqueued as an outbox row sending a FormRecipient link. Instruments are immutable FormTemplate versions with a new FormTemplateField.code column (ISI_1…ISI_7, PSS_1…PSS_10, and so on). Values are stored raw and encrypted with fieldSnapshot. scoring.ts and all scoringGuide ranges are removed, so nothing is summed or labelled in the app. ISI and PSS-10 item text can seed the templates from journalsystem seed-forms.ts only after the validated Swedish versions and licences named in the ethics application have been checked; ISI licensing is UNVERIFIED. Turnover intention, sickness absence, recovery behaviours and demographics (sex and gender as separate items, SRC-APP-09) are authored from the approved protocol. Reminders inside a window are content-free and depend only on completion status, never on values. This needs an explicit RDR/IUD exception (RC-03); otherwise the protocol uses fixed reminders sent to everyone. The template-edit route that deletes and recreates fields (shared defect JS-D1) is disabled for released instruments by a DB trigger.
- **F9 Wait-list crossover after the 4-week measurement**: Once a wait-list participant's 4-week window has closed (answered or expired), a research assistant confirms a crossover batch. The fan-out reuses the GroupProgram dispatch pattern: prisma.$transaction, all-or-nothing gates with a 409 listing blocking participants (for example withdrawn), one Enrollment with phase = crossover and a new DailyPlan per participant, one audit row per participant and one batch row. Crossover enrollments pin the content release current at crossover and record it per delivery.
- **F10 Withdrawal (link, STOPP, staff-recorded) with immediate stop; earlier data retained per 19 §; erasure case by case**: Three entry points create a WithdrawalEvent with a scope (sms_only | intervention | research_participation): (a) /avsluta/[token] on every participant page, with an OTP step-up to prevent forwarded-link misuse; (b) an inbound STOPP, parsed tolerantly (STOPP/STOP/Stopp/stopp with surrounding whitespace or punctuation) and applied to every enrollment matching the phone hash; (c) staff recording with method and optional reason, never required. In the same transaction the system cancels all pending outbox rows, revokes all tokens and closes or retains follow-ups according to scope, and the worker re-checks at claim time, so a row already claimed cannot slip through. One neutral confirmation SMS is sent unless the participant declines. Data collected earlier remains under 19 §. An Art. 17 request becomes an ErasureRequest case for the controller under Art. 17(3)(d) and Arkivlagen; nothing is deleted automatically.
- **F11 Research team roles, mandatory MFA, per-participant immutable audit, loggutdrag, systematic log review**: permissions.ts is rebuilt around capabilities for PI, clinician, research assistant, statistician, data manager, monitor and operator. Examples: the statistician may upload the sequence and export but has no participant identity view; the RA handles recruitment, consent, screening and allocation trigger but no feedback; the clinician has review, feedback and referral; the monitor has read-only access plus audit; there are no employer or union roles (RC-20). BankID through Idura is required for all staff, with email OTP and recovery codes as a PI-approved fallback. The 2FA gate and the 8 h / 60 min session limits are kept. AuditLog already has patientId, practiceId, retainUntil and a (patientId, createdAt) index. Study routes write audit rows inside the business transaction; withApi's fire-and-forget audit (shared defect JS-D2) is not used for study data. An append-only trigger protects the log, and retainUntil comes from the controller's decision rather than a hard-coded 5 years. Loggutdrag per participant and log review use the existing audit UI, audit-labels, sampling.ts and off-hours detection, following logguppfoljning.md.
- **F12 Pseudonymised long-format export, codebook, separate key file, blinded arms, CONSORT counts, adherence from raw events, archive handover, no wrong auto-purges**: The export job (data manager or statistician) writes a long-format CSV with study_code, arm_code_blinded, event_type, item_code, value_raw, timestamp_utc, local_date, study_day, content_release, instrument_version and template_hash. It also writes a codebook (CSV plus JSON with item code, Swedish label, options and values, instrument, version and source) and a separate encrypted key file (study_code to identity) restricted to the data manager. The unblinding file goes to the statistician only after database lock. CONSORT counts come from SQL views over state transitions (registered, verified, screened, eligible, consented, allocated, started, completed 4 w/3 m/6 m/12 m, withdrawn by scope). Raw adherence events (enqueued, accepted, delivered, first_open by server time, submitted) are exported and computed offline against the >70 % feasibility definition. Each export carries a SHA-256 manifest and an audit row. The archive handover package (CSV, PDF/A of information and consent versions, audit extract, codebook, change log) goes to the forskningshuvudman. The retention-check --delete cron is removed, and a test asserts the provisioning crontab template contains no --delete and that src/study contains no deleteMany outside the ErasureRequest workflow.
- **F13 Content and SMS-template version freeze per phase, release tagging, dated change log, per-participant trace of delivered content versions (CONSORT-EHEALTH 5-iii)**: A ContentRelease (SemVer, git tag, content hash) bundles SMS templates, checklist items, the personal-goal list, information texts and instrument versions. It is frozen by a DB trigger, so any change means a new release. Every outbox row, token, checklist entry and response references contentReleaseId and template hash, so delivered content can be reconstructed exactly. /api/version exposes the git SHA and build time. A dated study change log plus the CHANGELOG record each change. The PR template gets the fields change class (Standard/Normal/Kritisk from andringsstyrning.md), REQ/RC IDs, participant-facing impact, and 'ändringsansökan needed? (forskningshuvudman's assessment)' (RC-26). Releases are tagged before the pilot (v2.0.0) and before the RCT (v3.0.0).
- **F14 Operations for 3+ years: EU hosting, encrypted backups and PITR, monitoring/heartbeats (missed daily send = protocol deviation), patching cadence, post-project maintenance by Klara Psykiatri**: The study runs on a Swedish- or EU-owned VPS. Backups reuse the existing chain: daily pg_dump with AES-256-CBC (PBKDF2), weekly basebackup and continuous WAL (gzip+AES with a SHA-256 sidecar) to EU-owned S3 with Object Lock. pitr-restore.sh and the restore, PITR and full-DR drill scripts run quarterly on staging. Monitoring: /api/health, the admin health dashboard, cron-watchdog.sh (6-hourly) and alert.sh heartbeats with a dead-man's switch for backups, WAL and the worker loop. New: a daily send reconciliation for each local day, run at 22:00 and again at 07:00 next day, that compares expected, enqueued, accepted and delivered sends and alerts and opens a ProtocolDeviation record on any mismatch. An external uptime check is added. Patching follows Next.js's monthly security release cadence; critical advisories are fixed within 72 h and highs within 14 days. Node 26 is upgraded in Q1 2029; PostgreSQL 18 needs no major upgrade before close. Post-project maintenance by Klara Psykiatri is covered in operationsAndMaintenance.
- **F15 Accessibility WCAG 2.1 AA (DOS-lagen), mobile-first; participant language Swedish (consider others)**: Participant pages are server-rendered, semantic HTML forms that work without JavaScript. They lay out down to 320 px, use 44 px touch targets, dvh units (journalsystem's iOS lessons), visible focus, labelled controls and role=status/alert banners. Accessibility is checked with axe-core in Playwright (WebKit and Chromium) in CI, manual VoiceOver and TalkBack passes on real devices, and an external WCAG 2.1 AA / EN 301 549 audit before the pilot. The controller publishes an accessibility statement with a feedback channel. The participant UI is Swedish; the cost of other languages is in participantLanguages.

## Reuse

FROM JOURNALSYSTEM (same language, reused as code). Kept unchanged or nearly so:
- Platform: auth stack (credentials-provider with argon2, email-otp, recovery-codes, two-fa-gate, session limits); src/lib/bankid/* and auth/bankid-login.ts plus bankid-state-cookie.ts (Idura OIDC, PKCE, nonce, JWKS via jose, single-use login tickets); api/with-api.ts, errors.ts and client-errors.ts; security/request-ip.ts, api-key-compare.ts and sampling.ts; db/encryption.ts and auto-decrypt; resilience/fetch-with-timeout.ts and base-url.ts.
- SMS: sms/client.ts (46elks, whendelivered, E.164) and the 46elks delivery webhook with its 14 tests.
- Forms: form-tokens.ts (256-bit, SHA-256) and the FormTemplate, Field, Sending, Recipient and Response models with fieldSnapshot, the /formular/[token] page and the form/submit route (validation, expiry, completion checks).
- OTP: the utlatande-otp library (generalised; constants kept; SMS text rewritten).
- Consent and minors: the Guardian and Mognadsbedomning models; require-dual-guardian logic, re-targeted to 18 §; recompute-isminor.ts; the AuditLog model and log-review UI.
- Monitoring: /api/health, /api/version and admin health.
- Ops, unchanged apart from configuration: provision-org.sh, post-provision.sh, deploy-update.sh (with the { } grouping and self-re-exec), sync-env-prod.sh with env-parity.test.ts, backup.sh, basebackup.sh, wal-archive.sh and wal-restore.sh, pitr-restore.sh, the restore and DR drills, cron-watchdog.sh (pruned of the Fortnox, bounce-poller and signature sections) and alert.sh.
- CI and hooks: ci.yml (changes job, blocking audit, schema smoke test, docker), schema-change-comment.yml and .githooks/pre-commit.
- Process documents, as templates with new IDs: andringsstyrning.md, software-lifecycle.md (IEC 62304), risk-form-scoring.md (ISO 14971 structure, including '§2.4 Vad systemet INTE gör'), dpia.md, registerforteckning.md, personuppgiftsbitraden.md, isms-scope.md, logguppfoljning.md, incidenthantering.md, katastrofaterhamtning.md, the ADR format, the plan and progress-tracker skeletons, the human-review checklist, the dated regulatory-review format and doc-consistency.test.ts.

Kept as pattern only:
- GroupProgram dispatch, for the crossover fan-out.
- JournalConsent's granterType and annulledAt fields.
- consent/versions.ts layering, now stored in the database.
- The /intag/[token] page structure.

Content requiring verification before use: ISI and PSS-10 item text from seed-forms.ts (check validated Swedish versions and licences; journalsystem's PSS-10 has no optionScores and ignores reverse keying, which does not matter because scoring is offline).

Explicitly not reused, deleted from the fork:
- All AI (provider, hardening, provenance, snapshots, parser, suggestions, summary, utlåtande agents).
- Label output from scoring.ts and matchRange, score-trend, care-plan goal-progress and form-journal-text.
- Todo compute, which has silent caps and fuzzy priority.
- The consent v2.0 wording (a PDL information notice, wrong legal basis).
- PatientContact HR/school sharing.
- Fortnox and invoices, prescriptions and LMV import, Patientregistret and SFTP, the journal module, spärr, aktivt val and break-glass, meetings and calendar, and the retention-check --delete cron.

FROM EGENVÅRD (same language, so small pieces could be copied as code, but mostly reused as concept because its implementations are defective):
- The SmsSchedule and AccessToken delivery concept and its neutral SMS message builder (RC-10).
- STOPP semantics, re-implemented across all phone-hash matches (BL-14).
- The Veckoöversikt click-to-send UX and hash-audit pattern for F6, without the AI.
- ConsentRecord fields (method, oral-consent note, guardian identity).
- The platform-vs-sponsor intended-use structure, the MDCG walk-through style, and DPIA risks R3/R13/R15 as input to the fork's own IUD and DPIA.
- The RC-01…RC-28 register and the BL lessons as a negative checklist.

No language change, so nothing has to be translated between stacks. The fork stays TypeScript/Prisma, and every reused journalsystem test carries over directly.

## Regulatory

MDR BOUNDARY: CLEAR IF THE DELETION IS REAL, WEAK IF FEATURES ARE ONLY FLAGGED OFF.

Journalsystem as it stands is not a safe base. Its risk-form-scoring.md §9 says the scoring and label function 'kan kvalificera som medicinteknisk produkt … sannolikt regel 11, klass IIa'. Its standards-compliance.md lists MDR as 'Under bedömning', with a qualification target of H1 2026 that has not been met. The Läkemedelsverket correspondence carries a 2026-04-02 note that its arguments cover only score-free collection, not journalsystem.

A5 does not inherit that product. It defines a new product:
- Interpretive and decision-support code is removed from the source tree.
- No computation on participant health data happens in the app (no sums, labels, trends, progress or prioritisation).
- The fork has its own intended-use declaration v1.0, with the removed functions listed, and a written MDCG 2019-11 rev.1 walk-through per function: scheduled communication, token storage, clinician-authored messages, raw questionnaire storage and display, administrative counts for CONSORT done offline.
- CI invariant tests prove the deletion: forbidden modules and symbols, a route-manifest allowlist, and no value comparisons in src/study.

This matches Läkemedelsverket's decisive circumstance ('enbart samlar in och visar individuella svar … utan att på något sätt behandla denna data'). It also answers CJEU C-427/24 (objective function, per secondary sources): a disabled flag leaves the function objectively present, deleted code does not.

A runtime-flag variant (A5a) is rejected for this reason.

Residual exposures, stated plainly:
(1) Lineage perception. A reviewer reading 'derived from journalsystem' may conflate the fork with an EHR under MDR assessment. Mitigation: a separate name, an IUD, a removed-function list, and a re-targeted informal letter to Läkemedelsverket.
(2) A5 gives up Egenvård's multi-sponsor general-purpose courier argument (IUD v2.2 §Research Instrument Framing, ToS §3.3, Recital 19 general-purpose software). A study-specific fork is harder to separate from the intervention it delivers. If the sponsor qualifies the intervention as MDSW, the fork is the investigational device: an Art. 82 investigation requiring Läkemedelsverket tillstånd under lag (2021:600) (RC-27, a stop condition). In that scenario, journalsystem's IEC 62304 class-B lifecycle and ISO 14971 templates make the technical documentation more achievable than in Egenvård. The trade-off cuts both ways.
(3) The intervention's own qualification (CBT-I-derived sleep content, the 'Prevention av sjukfrånvaro' framing, ISI as primary outcome) belongs to the sponsor and does not depend on the platform choice. Ads, information sheet and registry text must describe recovery and sleep-habit behaviour support, not prevention or treatment of a disease.
(4) Completion-status-only reminders for follow-up questionnaires need an explicit, recorded exception: an RDR plus IUD text. Without it, use fixed reminders.

PDL AND THE VÅRDGIVARE ROLE.
Journalsystem is a PDL journalsystem whose Practice is a vårdgivare. Putting research participants into it as patients would carry several consequences:
- psychiatric-patient status, against the application's 'icke-stigmatiserande' aim;
- PDL 10-year retention, which conflicts with the research archive rules;
- possible Patientregistret reporting;
- spärr and aktivt val semantics;
- a care controller for what are research records.

A5 therefore deletes the journal module from the study fork. The single Practice row represents the study, under the forskningshuvudman as controller. Klara Psykiatri's role is processor and operator (personuppgiftsbiträde) for the research data, not vårdgivare in this system.

Whether the clinician's twice-weekly feedback and referral routine is hälso- och sjukvård (PDL 3 kap. 1 §) is UNVERIFIED and needs a legal opinion at G0:
- If yes, the vårdgivare (Klara Psykiatri or SLSO) documents care in its own journal. That can be a separate standard journalsystem deployment, provisioned in about a day with platform-admin and with no data link to the research database. The research-to-care transfer stays a deliberate, consented, logged disclosure across the OSL 24 kap. 8 § boundary.
- If the opinion goes further and says the whole study is care, the mature journal module is an asset of A5 that other options lack. It would still be deployed as a separate instance, to avoid mixing controllers in one database.

Klara Psykiatri's care-provider status is taken from the application (INT); it was not independently verified. Whether a region may engage a private care provider as processor without procurement (LOU) is UNVERIFIED and must be settled at G0.

GDPR ROLES AND SUB-PROCESSORS.
- Controller: the forskningshuvudman, which is Region Stockholm via SLSO/CPF or KI. The delat huvudmannaskap may make them joint controllers under Art. 26; to be decided at G0.
- Legal basis: Art. 6(1)(e) + 9(2)(j) + 89(1) (RC-17). Research consent under EPL 17 § is an ethical requirement, not the legal basis.
- Processor: Klara Psykiatri, under an Art. 28 DPA with the controller.
- Sub-processors: the VPS host (Swedish or EU-owned; named at G0 per BL-40); EU-owned S3 for backups (replacing Backblaze from journalsystem's register); 46elks (DPA outstanding, BL-39); Idura (Danish, owned by Stø; receives personnummer at consent and staff login); an EU SMTP relay for staff OTP; an uptime/heartbeat service (EU, provider to be confirmed).
- No AI sub-processor: AI is removed, so AI Act Art. 50 and Art. 4 do not apply (RC-28).
- The study DPIA (RC-18) is triggered by several IMY criteria: health data, minors, employees and new technology. It uses journalsystem's DPIA template with D-style IDs and lists employer/union disclosure, wrong-arm messaging and SMS-body retention at 46elks as explicit risks.

ETHICS DESCRIPTION STABILITY.
The system description for the EPM applications can be written now, by 2027-01-31. Every platform control it cites (MFA, audit, encryption, backups, hosting topology) already exists and is documented, and the study functions are specified at function level, not product level. Post-approval changes go through andringsstyrning classes plus the RC-26 'ändringsansökan needed?' assessment in every PR. The pilot falls under current EPL; the RCT probably under SFS 2026:1229 (from 2027-07-01). Consent rules are versioned configuration, not code.

VALIDATION BURDEN.
The retained core has 240 test files and drill scripts, but after the deletion it must be re-verified (regression suite plus targeted operational qualification). The study modules need full validation: a written test protocol mapping REQ to tests, an OQ report, and the pilot as PQ, which closes journalsystem's 'IEC 62304 5.7 Systemtest Delvis' gap. The burden is moderate. It is lower than Egenvård's, where the BL-01…BL-40 defects must be fixed and then validated. It is higher than a hosted SaaS such as KI's REDCap, which however covers neither login-free daily SMS nor click-to-send feedback.

## Trial integrity

Allocation concealment (CONSORT 2025 items 17a, 17b, 18 and 19; SPIRIT 22):
- The independent statistician generates the stratified, blocked sequence in R and uploads it encrypted.
- The app reveals one row at a time, only inside the allocate() transaction. That transaction requires a confirmed eligibility decision, a valid research consent and a committed baseline.
- No UI or API lists future allocations.
- The reveal is audited with who, when and sequence index.
- Research assistants who enrol participants see only the result.
- The operator's theoretical database-level access is documented as a separation of duties: the operator does not enrol participants, and audit plus SQL-level logging cover it.

Blinding:
- Participants and clinicians cannot be blinded, given wait-list and feedback.
- The statistician receives blinded arm codes, and the unblinding file is released only after database lock.

The pilot is configured single-arm. The RCT sub-study cannot open until a trial registryId is set (ICMJE; RC-23), and each consent and allocation row stores the protocol and information versions (SPIRIT 2/31, CONSORT 2/3).

Wrong-arm guard: feedback and intervention sends check arm and phase on the server in the same transaction as the send. A wait-list participant cannot receive intervention SMS or clinician feedback before crossover. Tests cover direct API calls, races with withdrawal, and crossover boundaries.

Intervention fidelity and adherence (CONSORT 24a; CONSORT-EHEALTH 6a-ii):
- These come from raw server-side events: outbox enqueue, provider accept, delivery receipt, first token open by server timestamp (link-preview safe), submission, and feedback sent with its delivery.
- The participant cannot set any timestamp.
- Adherence against the >70 % definition is computed offline.

Version control (CONSORT-EHEALTH 5-iii; CONSORT 10):
- Frozen ContentReleases, with per-delivery references to the release and template hash.
- Tagged code releases and /api/version.
- A dated change log with the forskningshuvudman's ändringsansökan assessment.
- After each phase freeze, only Standard-class technical changes go in without a new release. Runtime upgrades are scheduled where the protocol impact is smallest (Node in Q1 2029, during follow-up only).

Data integrity:
- Append-only triggers on responses, consents, audit and content.
- Corrections are new rows with a reason.
- Idempotent submissions: one per token, enforced by a UNIQUE constraint, which fixes the check-then-insert race in the current journalsystem submit.
- Immutable instrument versions: the template-edit delete-and-recreate defect is blocked by trigger.
- Item codes and fieldSnapshot.

Protocol deviations: a missed or late daily send is detected by the daily reconciliation job, which alerts and creates a ProtocolDeviation record exported with the data. Intention-to-treat is supported, because withdrawal never deletes earlier data (EPL 19 §) and every state transition is timestamped for CONSORT flow counts.

Separation from employers and unions (RC-20): no such roles, no export path, and group-level results produced offline only.

## Security and supply chain

CURRENT POSTURE, MEASURED TODAY (2026-12-09). pnpm audit on a copy of journalsystem's lockfile, which has not changed since 2026-09-01:
- Production dependencies: 4 critical, 17 high, 32 moderate, 3 low.
- Including dev dependencies: 4 critical, 23 high, 42 moderate, 4 low.
- The criticals include three Next.js RCEs: next/og ImageResponse (fixed ≥16.3.6), Image Optimization with SVG, and 'use cache' typed arrays (both fixed ≥16.4.1). The fourth is cross-spawn on Windows.
- Highs include Next.js SSRF and Server Actions DoS, zod <4.6.6, nodemailer, sharp/librsvg, fast-uri and source-map-js.

journalsystem's CI blocks on `pnpm audit --prod --audit-level=high`, so main would fail CI today until upgraded (inferred, not run). Three months without maintenance produced this drift. The comparable figure for Egenvård is 7 critical and 50 high (pnpm). WP0 therefore starts with the dependency upgrade (Next ≥16.5.x, zod ≥4.6.6, nodemailer ≥10.0.6, sharp ≥0.35.5), with a zero-high gate.

STACK RISK, STATED PLAINLY. Next.js and React Server Components are a high-value, high-churn target:
- CVE-2025-55182 'React2Shell' (CVSS 10, Dec 2025, actively exploited).
- The 2025 middleware authorisation bypass.
- A monthly security release program since July 2026, plus out-of-band critical fixes (Oct 2026).
- Next 16 Maintenance LTS runs about two years from its initial release (2025-10-21), so a Next 17 upgrade is likely during the trial.
- next-auth v4 receives security and urgent fixes only, under Better Auth (since Sept 2025).
This applies equally to Egenvård. Only a non-Next option (Django, Go) escapes it, at the cost of all reuse.

MITIGATIONS:
(a) Smaller surface:
- no next/og;
- images.unoptimized: true and no remote image patterns;
- no 'use cache' or Server Actions; mutations go through route handlers with Zod;
- output standalone;
- Caddy route allowlists per hostname;
- participant pages with no staff cookies and no client JavaScript needed.
(b) Patch SLA: critical within 72 h, high within 14 days, monthly window aligned with Next's release. Renovate grouped by ecosystem. pnpm 11 minimumReleaseAge 24 h, allowBuilds allowlist, overrides. A CycloneDX SBOM per release, and Docker base images pinned by digest.
(c) Dependency cut by the deletion: drop ssh2-sftp-client, imapflow, mailparser, the CDN-tarball xlsx and diff, and probably react-markdown. Keep one password hasher (argon2).

APPLICATION CONTROLS, mostly existing:
- mandatory MFA, with BankID required for staff;
- 8 h absolute and 60 min idle sessions;
- AES-256-GCM field encryption with an HMAC blind index;
- the trusted-IP helper for audit and rate limits;
- app port bound to loopback;
- env templates with an autofill denylist for keys, and 0600 permissions on .env.prod;
- tokens of 256 bits stored as SHA-256 and kept out of logs (Caddy log redaction for /d/, /f/, /samtycke/, /avsluta/);
- 46elks webhooks with IP allowlist plus a secret and timing-safe comparison;
- an OTP step-up for withdrawal and phone change;
- ALTCHA, Postgres rate limits and an OTP budget breaker against SMS pumping.

New controls:
- transactional audit for study routes (replacing fire-and-forget);
- append-only triggers;
- DB role separation (app role without DDL; migrator role separate).
journalsystem has no RLS (single-tenant, app-level scoping). A5 accepts that: one controller and one study per instance, and adds DB-level immutability instead.

BACKUPS: AES-256-CBC with PBKDF2 at 100 k iterations, Object Lock, and restore drills. The S3 target moves from the US-owned Backblaze to an EU-owned provider, and backup keys are held by the controller-approved custodian.

ASSURANCE: an external penetration test before the pilot (it is still open in journalsystem's improvement plan), a repeat before the RCT, and yearly. Vulnerability disclosure follows docs/vulnerability-disclosure.md. CERT-SE subscription.

## Operations and maintenance

DURING THE PROJECT (2027–2029). Klara Psykiatri runs the instance as processor under an SLA in the Art. 28 DPA. A named technical lead plus a deputy are required. Recurring work:
- Daily: the automated send reconciliation (22:00 and 07:00) and heartbeat alerts by e-mail and webhook.
- Weekly: review of watchdog and backup status.
- Monthly: patch window aligned with Next.js's security release; logguppföljning sample per logguppfoljning.md.
- Quarterly: restore and PITR drill on staging.
- Yearly: penetration test, DPIA and risk-file review, regulatory review snapshot.
- Phase gates: G2 pilot freeze, G3 RCT freeze, then 12-month follow-up close.

Planned upgrades:
- Next 16 to 17 when GA. Policy implies 16 leaves maintenance about 2027-10-21; budget 1–2 weeks, ideally before the RCT freeze.
- Node 26 to the next LTS in Q1 2029, when only follow-ups are running.
- PostgreSQL 18 runs to about 2030-11, so no major upgrade is needed.
- A possible next-auth to Better Auth migration (about 1 week) if v4 fixes stop.

Expected effort: 0.5–1 day a week of operations, plus 4–6 weeks over three years for majors and incidents.

The existing tooling carries most of this: platform-admin fleet commands (deploy, health, backup verification, encrypted key vault), deploy-update.sh with the self-modification guard and env sync, cron-watchdog, and alert.sh. All are proven on journalsystem's test organisation.

POST-PROJECT (from 2030-01-01). The application says Klara Psykiatri keeps the system up to date. Steps:
1. Put the study instance into read-only mode.
2. Produce the archive handover package for the forskningshuvudman (Arkivlagen; Region Stockholm BG-plan Forskningsverksamhet). Nothing is gallrad without the controller's decision.
3. Decommission the database after written confirmation, or keep the codebase as a re-validatable platform for future studies.

WHO CAN MAINTAIN IT. After the deletion the codebase is about 45–60 k lines of mainstream TypeScript, React, Next.js, Prisma and PostgreSQL, with a curated CLAUDE.md, ADRs, plan and progress templates, change control, and CI gates that enforce typecheck, tests, audit and doc consistency. A single mid-level TS developer or a small Swedish consultancy using Claude Code can maintain it. This is the most widely available skill profile (UNVERIFIED market claim).

Structural weakness: journalsystem has had no upstream maintenance since 2026-09-01. The fork has no upstream and owes no merge effort, so all security responsibility moves to Klara Psykiatri. Key-person risk from the original maintainer must be covered by documentation and a named successor before G2.

## Claude Code fit

Very good; this is the strongest practical argument for A5.

Track record: Claude Code built journalsystem: 291 PRs, plan files with agentic banners, TDD checkbox tasks, and progress trackers that let a new session resume. The 50 most recent commits span 9 days, which shows the throughput the workflow supports. The repository's CLAUDE.md records the gotchas that matter for agent work: verify the branch before pushing, chain commands with &&, hand-author migrations with `prisma migrate diff`, restart the dev server after `prisma generate`, the pkill self-kill trap, and pnpm 11 release-age quirks.

The fork starts with that CLAUDE.md, adds the RC-01…RC-28 register verbatim, and adds a 'study MDR boundary' section listing deleted functions that must never be reintroduced.

The deletion phase suits Claude Code well. It is mechanical, guided by an explicit keep-list, and has a tsc plus vitest loop (about 240 test files) as a safety net. Every deleted module takes its tests with it; any test that breaks outside the deleted area is a real coupling to investigate. Turbopack's all-routes-500 failure mode is caught by the pre-commit typecheck.

The new modules are well-bounded, data-model-first work with pure-function cores (time math, STOPP parser, consent gate, allocation reveal, export mapping), which Claude Code implements reliably test-first.

TEST STRATEGY:
(1) Unit (Vitest): fast-check properties for local-time to UTC across 2027–2029 DST and quiet hours; STOPP parser tables; consent and ethics-gate matrices (sub-study status × age × maturity × method); wrong-arm guard; codebook and export golden files.
(2) Integration against a real PostgreSQL 18 service in CI:
- two or three worker processes racing on the same outbox, which must produce exactly one provider call per key;
- a crash after provider accept, simulated with a mocked 46elks (nock or msw), which must reconcile without double-sending;
- withdrawal while a row is claimed;
- webhook replay idempotency;
- append-only trigger enforcement;
- allocation concurrency per stratum.
(3) E2E (Playwright, WebKit and Chromium, mobile viewports): registration with OTP, consent with BankID mocked at the OIDC layer, the daily checklist with JavaScript disabled, withdrawal, and clinician feedback. axe-core runs on every participant page.
(4) Architecture invariants: a forbidden-symbols and forbidden-modules test (ai, matchRange, getScoreLabel, ScoreTrend, evaluateGoalProgress, scoringGuide rendering); a route-manifest allowlist checked against the build output; a CSP test with no third-party origins; a crontab template with no --delete; no deleteMany in src/study outside erasure.
(5) Traceability, adapting doc-consistency.test.ts: every REQ and RC ID in the trace matrix is referenced by a test; every compliance document has a version header and a history row; env parity holds.
(6) Operations: restore, PITR and DR drill scripts on staging, plus a synthetic 28-day schedule run in accelerated time.
(7) Human-only: real iOS and Android device passes, screen-reader passes, pen test, and the pilot as PQ.

Where human judgement is required and Claude Code must stop:
- MDR and PDL decisions;
- information and consent texts;
- instrument versions and licences;
- ethics-impact assessments;
- the sub-processor contracts.
These go into a dated human-review checklist ('Why human:'). Branch protection with required checks prevents agent pushes to main; enforce_admins should be turned on for the fork, because journalsystem once had an accidental direct push to main.

## Participant languages

Today: journalsystem is Swedish-only and has no i18n framework, while Egenvård has next-intl for Swedish and English. Clinicians and the research team can stay on a Swedish UI.

Recommendation: run the pilot and RCT in Swedish only, with the eligibility criterion 'reads and understands Swedish' decided by the PI. Add English only if the focus group (Q1 2027) or recruitment-channel data show a real need. Retail workers aged 16–25 include many second-language speakers (UNVERIFIED share). The binding constraint, however, is validated instruments and ethics-approved translations, not code. Adding a language mid-RCT changes the study population and needs an ändringsansökan, so it should be decided before the RCT freeze.

Costs in A5:
(1) One-time scaffolding, about 3–5 developer-days: next-intl (or a typed dictionary) on the participant route group only, a locale field on ParticipantInformationVersion, ContentRelease items and SMS templates, and the participant's chosen locale stored on the Enrollment. The language a participant received is then part of the per-delivery content trace.
(2) Per left-to-right language (for example English, Somali, Tigrinya): about 1–2 developer-days for wiring and QA. The real cost lies outside the system: professional translation of the information and consent texts, SMS templates, checklist and goal list, EPM approval of the translations, and validated versions of ISI, PSS-10 and the other outcome measures. Validated ISI and PSS-10 translations exist for several languages (UNVERIFIED per language). Turnover intention and recovery-behaviour items may have none, which could make data across languages non-comparable for the primary outcome.
(3) Right-to-left languages (Arabic, Persian/Dari): another 3–5 days once for dir=rtl layout, mirrored components and accessibility re-testing.
(4) SMS: non-Latin scripts switch to UCS-2 encoding, which cuts a segment from 160 to 70 characters. Daily-SMS cost roughly doubles or triples per participant for those languages (SRC-APP-25 budgets 5k/15k/5k kr), and the messages must be shortened.
(5) Clinician feedback in another language requires clinicians who write it. That is a staffing question, not a system one.

## Timeline

- Pilot ready by: 2027-05-31: technical readiness (gate G2: frozen release v2.0.0, OQ report, pen-test findings closed, DPIA signed, accessibility audit passed, restore drill passed). The first pilot participant (n≈20, single arm) follows only after the pilot sub-study's EPM approval is registered in the ethics gate; realistically June 2027. Earlier deliverables: a system description and data-flow annex for the ethics applications by 2027-01-31; clickable participant-page prototypes on staging with synthetic data for the focus group by 2027-02-28.
- RCT ready by: 2027-10-31: RCT release v3.0.0 frozen, with pilot learnings folded in and the randomisation module, crossover, follow-up windows and export validated. RCT recruitment can start in about November 2027, subject to RCT ethics approval (probably under the amended Etikprövningslag from 2027-07-01), trial registration before the first RCT consent, the statistician's sealed sequence, and the forskningshuvudman's ändringsansökan assessment of pilot-driven changes. Follow-up runs to about late 2029; close 2030-01-01.
- Effort: About 28–36 developer-weeks to RCT-ready, for one senior TypeScript developer working with Claude Code:
- WP0, fork, deletion, rename, dependency upgrade, Node 26, PG 18, CI green and invariant tests: 3 weeks.
- WP1, study registry, roles, BankID-only staff login and ethics gate: 2 weeks.
- WP2, public info, registration, OTP and abuse controls: 2 weeks.
- WP3, research consent with minors and guardians: 3 weeks.
- WP4, instruments with item codes, screening, eligibility and baseline: 2 weeks.
- WP5, worker, outbox, DST and quiet hours, daily tokens, checklist and personal goal, receipts: 4 weeks.
- WP6, inbound SMS, STOPP and withdrawal: 1.5 weeks.
- WP7, feedback click-to-send, review queue and referral: 2.5 weeks.
- WP8, content releases and per-delivery trace: 1 week.
- WP9, ops instance, reconciliation and heartbeats: 1 week.
- WP10, accessibility and validation (OQ), pen-test fixes: 3 weeks.
Pilot scope, about 25 weeks: WP0–WP10 apart from randomisation and crossover.
After the pilot: WP11, randomisation: 1.5 weeks. WP12, crossover and follow-up windows: 1.5 weeks. WP13, export, codebook, key file, CONSORT views and archive package: 2 weeks. Pilot fixes and RCT re-validation: 2–3 weeks.
Alongside: about 6–8 weeks of regulatory documentation (fork IUD, MDCG walk-through, DPIA, Art. 30 record, sub-processor register, risk file, trace matrix, validation protocol), part developer and part PI, DPO and legal.
Operations 2027–2029: 0.5–1 day a week, plus about 4–6 weeks for major upgrades and incidents.
- Assumptions: - One dedicated developer (≥0.9 FTE) from 2027-01-04, plus a part-time reviewer with authority over regulatory text.
- G0 decisions by 2027-01-31: controller and forskningshuvudman; Klara Psykiatri's processor role and the procurement question; the PDL legal opinion on clinician feedback; hosting provider; sponsor MDR qualification of the intervention as non-device; acceptance of the fork as a distinct product.
- 46elks DPA, Idura contract and virtual number in place by 2027-03-31.
- Validated instrument versions and licences confirmed by 2027-03-15.
- Focus-group content (SMS texts, checklist items, goal list) delivered by 2027-04-01.
- The Next.js and Node upgrades in WP0 complete without major breakage, verified in a spike in week 1.
- Swedish only.
- EPM processing times allow a pilot approval in about May–June 2027 (UNVERIFIED).
Slippage of any G0 decision moves G2 day for day.

## Risks

- Lineage perception: an EPM reviewer, a Läkemedelsverket inspector or a DPO sees 'built on an EHR whose own risk file says it likely qualifies as Rule 11 class IIa' and questions the non-device position. → Give the fork a separate product name, its own IUD v1.0 with a removed-function list and an MDCG 2019-11 rev.1 walk-through per function, and record CI invariant tests as objective evidence. Re-target the informal Läkemedelsverket letter to the study system. Describe functions, not the 'journalsystem' brand, in the ethics applications.
- Incomplete deletion: dead imports, seeded scoringGuide ranges, label text inside template descriptions, or a surviving AI route leave an interpretive function objectively present. → Work from a keep-list, not a delete-list. Use a forbidden-symbols and forbidden-modules test, a route-manifest allowlist against the build output and a seed audit test (no scoringGuide), and remove the AI provider environment variables from templates. A second Claude Code session reviews the deletion adversarially before G1.
- PDL misframing: participants registered as patients of a psychiatric care provider (stigma, PDL retention, possible Patientregistret reporting, care controller for research data). → Delete the journal module, Patientregistret, spärr and aktivt val from the fork. The Practice row represents the study under the forskningshuvudman. All UI and export copy says 'deltagare'. Obtain the G0 legal opinion, and journal any care in a separate vårdgivare instance.
- No upstream: journalsystem has had no maintenance since 2026-09-01, leaving key-person dependency on the original author; Klara Psykiatri inherits a large codebase. → Cut the codebase to about 45–60 k lines, curate CLAUDE.md and the ADRs, and name a maintainer and deputy in the DPA/SLA before G2. Require quarterly 'cold start' exercises in which a fresh Claude Code session plus the deputy carries out a patch release from the docs alone.
- Next.js and RSC critical CVEs during the trial (React2Shell-class; three critical Next RCEs are open in the current lockfile), plus a forced Next 17 upgrade when 16 leaves maintenance. → Upgrade first in WP0 with a zero-high CI gate. Minimise the attack surface (no next/og, unoptimised images, no use cache or Server Actions, route allowlists, no-JS participant pages). Apply the 72 h / 14 day patch SLA, group Renovate updates, and budget the Next 17 upgrade before the RCT freeze.
- The courier core (outbox, DST, quiet hours, inbound, STOPP) does not exist in journalsystem and must be built new; a dispatch bug causes missed or duplicate daily sends, which are protocol deviations. → Design it fresh with domain idempotency keys and claim-time checks, not by porting Egenvård's defective scheduler. Back it with property tests, multi-worker race tests and crash-after-accept tests, the daily reconciliation job with deviation records, and an accelerated 28-day synthetic run on staging before G2.
- A defect shared with Egenvård: the form-template PUT deletes and recreates fields, so instruments can change after release. → Disable editing of released instruments with a DB trigger and an API 409. A new instrument version means a new template row. Item codes, fieldSnapshot and contentReleaseId on every response.
- Fire-and-forget audit in withApi loses rows under failure, which weakens loggutdrag and the forensic trail. → Study routes write audit rows inside the business transaction, with an append-only trigger. A test fails if any study route uses the asynchronous audit path.
- Wrong auto-purge: journalsystem provisioning installs a monthly retention-check --delete cron (audit rows older than 5 years, journal and invoice deletion). → Remove it from the fork's provisioning. retainUntil comes from the controller's decision. A test checks the crontab template. Gallring happens only on a controller decision, through the archive handover.
- Sub-processor gaps: a US-owned backup store (Backblaze) in the journalsystem register, the missing 46elks DPA (BL-39), Idura not registered in either repository, and an unnamed VPS host (BL-40). → Move to an EU-owned S3 with Object Lock, and run the G0 human checklist for DPAs (46elks, Idura, VPS, S3, SMTP, uptime). Write a new sub-processor register for the fork, marked [VERIFIERA] until signed.
- Identity assurance gaps for 16–17-year-olds without BankID, and 18 § changes under SFS 2026:1229 from 2027-07-01. → Fall back to SMS OTP plus a researcher-verified call and a recorded oral or written consent. Record the maturity judgement in Mognadsbedomning (research scope) and support the guardian path. Make the rules versioned configuration per EPM decision, and re-check them against the amended law before the RCT freeze.
- If the sponsor qualifies the intervention as MDSW, the fork becomes the investigational device (Art. 82 plus lag 2021:600 tillstånd), and the timeline slips by months. → Treat this as the stop condition RC-27 at G0. If it triggers, journalsystem's IEC 62304 class-B lifecycle and ISO 14971 templates give a head start on technical documentation, but the plan must be re-baselined.
- Calendar risk: about 25 developer-weeks of pilot scope in about 21 calendar weeks of 2027 before 2027-05-31. → Start WP0 in December 2026 if a developer is available. Cut the pilot scope to single-arm (randomisation, crossover and full export after the pilot), freeze participant content by 2027-04-01, and run weekly progress against the plan. Kill criterion 6 applies.
- In-memory rate limiter per process: the app and worker do not share it, and limits reset on restart. → Back the public registration, OTP and withdrawal step-up limits with Postgres. Keep the in-memory limiter only as a first-line throttle.

## Strongest counterargument

A5 brings an EHR's legal identity and its interpretive heritage into a study whose whole regulatory defence is 'the system does not process the data'. It then spends its first month deleting 35–50 % of that EHR. The deletion removes the very functions (journal, scoring, AI) that made journalsystem mature, and leaves a single-study custom product with no upstream, built from a codebase its own documents place 'under assessment' as a probable class IIa device.

Everything the study actually needs from a courier must still be built new in A5: recurring local-time SMS, outbox, inbound SMS, STOPP, daily tokens, the review queue, research consent, randomisation and export. Meanwhile the platform hardening that is A5's real advantage is portable to Egenvård; the reuse mapping already lists it as small or medium ports. Request-ip, the 46elks webhook, Idura BankID, the backup, WAL and PITR chain, alert.sh, sync-env-prod and the deploy guards all fall in that category.

Egenvård also has the stronger MDR story: a general-purpose, multi-sponsor courier with a written platform-versus-sponsor split (IUD v2.2, ToS §3.3), a sent Läkemedelsverket enquiry about exactly its score-free model, and next-intl for languages. A single-study fork cannot claim to be general-purpose software (Recital 19). If the intervention is ever judged a device, the fork is the device.

So the counterargument holds that A5 trades a clearer regulatory narrative for operational maturity that could be transplanted. My rebuttal is about where the risk concentrates over three months. Transplanting about 15 hardening pieces into a codebase that currently cannot build, and then validating them, is the less predictable path. Building about 10 new study modules test-first on a platform with 89 of 89 recent CI runs green is the more predictable one. The MDR narrative is rebuilt with an explicit removed-function declaration and CI-enforced invariants.

If the G0 reviewers do not accept that rebuilt narrative, A5 should lose. Kill criterion 1 says so.

## Kill criteria

- G0, by 2027-01-31: the sponsor's MDR and legal review, or an external regulatory adviser, finds that a fork derived from journalsystem cannot credibly be presented as a distinct non-device product. Also kill if the DPO or forskningshuvudman rejects running research data on a codebase derived from an EHR. Then switch to the Egenvård-based or a greenfield option.
- WP0 not done by 2027-01-31: the deletion (keep-list complete, invariant tests green, zero high or critical production advisories after upgrading to patched Next ≥16.4.1/16.5.x) is not finished, or more than about 30 % of the retained tests need rewriting because of hidden coupling to deleted modules.
- By 2027-03-15 the outbox and dispatcher prototype fails any of these: DST and quiet-hours property tests, the multi-worker race test (exactly one provider call per key), or the crash-after-accept reconciliation test.
- By 2027-02-28 neither Klara Psykiatri nor the forskningshuvudman commits to owning a forked codebase with no upstream, with a named maintainer and deputy in the DPA/SLA. Also kill if the region cannot engage Klara Psykiatri as processor without a procurement that cannot finish in time.
- The controller requires the study to run on a region- or KI-hosted platform (for example KI REDCap), or forbids hosting outside the region's infrastructure, so any self-operated system is ruled out.
- The 2027-04-15 progress review projects more than 4 weeks of slip against G2 (2027-05-31) even after cutting the pilot to single-arm minimal scope.
- The G0 legal opinion requires care documentation and research data in the same system under one vårdgivare controller. A5's two-instance separation then fails its premise and must be re-planned, because mixing controllers in one single-tenant database is not acceptable.
- The sponsor qualifies the intervention as MDSW (RC-27). This stops the plan for every option and requires re-baselining as an Art. 82 investigation.

## Verified facts

- [verified] journalsystem HEAD is 60ec39a 'feat(auth): BankID-inloggning för kliniker (#291)', dated 2026-09-01. Egenvård's latest commit is 2026-04-16. — git log in /home/user/journalsystem; GitHub REST repos/mammaspappa/{journalsystem,egenvard}/commits
- [verified] journalsystem has tags v1.0.0 (released 2026-08-24) and v1.1.0 (released 2026-08-26). The latest PR number is 291. — GitHub REST repos/mammaspappa/journalsystem/tags, /releases, /pulls
- [verified] Of the last 100 GitHub Actions runs of journalsystem (2026-08-24 to 2026-09-01): CI succeeded 89 times, Schema change notice succeeded 10 times, and Deploy failed once. — gh run list -R mammaspappa/journalsystem -L 100
- [verified] journalsystem size: 569 files under src/, about 106.9 k TS/TSX lines, 241 test files, 70 Prisma models. — Local count in /home/user/journalsystem
- [verified] journalsystem Docker base images are node:22.23.2-alpine and postgres:17-alpine. — /home/user/journalsystem/docker/Dockerfile, Dockerfile.db
- [verified] pnpm audit on journalsystem's lockfile today (2026-12-09): production 4 critical / 17 high; including dev 4 critical / 23 high / 42 moderate / 4 low. The criticals include three Next.js RCEs, fixed in ≥16.3.6 and ≥16.4.1. — pnpm audit on a copy of package.json, pnpm-lock.yaml and pnpm-workspace.yaml in /tmp/claude-0/s/347011750638/scratchpad/js-audit
- [verified] journalsystem CI blocks the build on `pnpm audit --prod --audit-level=high`, so a re-run of main today would fail until dependencies are upgraded. The failure is inferred, not executed. — /home/user/journalsystem/.github/workflows/ci.yml L90-91
- [verified] journalsystem has no inbound-SMS or STOPP handling (only the 46elks delivery webhook), no job queue (host crontab plus a scripts container) and no randomisation or study-arm code. — Local grep of src/app/api/webhooks, scripts/provision-org.sh cron block, digest-js-reuse-code
- [verified] journalsystem provisioning installs a monthly `retention-check.ts --delete` cron, which deletes audit_log rows past retainUntil, plus invoices and journal entries. — /home/user/journalsystem/scripts/provision-org.sh L784; scripts/retention-check.ts
- [verified] Form tokens are 32 random bytes as hex, and only the SHA-256 hash is stored. — /home/user/journalsystem/src/lib/form-tokens.ts
- [verified] Form template PUT deletes and recreates all fields (the same defect class as Egenvård BL-18). Responses keep a fieldSnapshot. — /home/user/journalsystem/src/app/api/form-templates/[id]/route.ts ~L116-123; prisma/schema.prisma FormRecipientResponse
- [verified] withApi writes audit fire-and-forget (a void async IIFE after the response is built). — /home/user/journalsystem/src/lib/api/with-api.ts L143-161
- [verified] 2FA is mandatory through the requires2FASetup gate unless BankID login was used or the dev skip flag is set. Email OTP is the only enrollable second factor; sessions have an 8 h absolute cap and a 60 min idle timeout. — /home/user/journalsystem/src/lib/auth/auth-options.ts ~L290-320; CLAUDE.md
- [verified] The Att göra/todo builder uses fixed take caps (30/50/100) and a fuzzy-logic priority score, so it is unsuitable for F7. — /home/user/journalsystem/src/lib/todo/compute.ts
- [verified] journalsystem has a Mognadsbedomning model (assessedBy, finding mature/partial/immature, scope, encrypted note, validUntil) and Guardian/JournalConsent with granterType and annulledAt. — /home/user/journalsystem/prisma/schema.prisma
- [verified] journalsystem's own documents: risk-form-scoring.md §9 'kan kvalificera … sannolikt regel 11, klass IIa'; standards-compliance.md MDR 'Under bedömning', with a qualification target of H1 2026 that is unmet. — /home/user/journalsystem/docs/risk-form-scoring.md §9; docs/standards-compliance.md
- [verified] The Läkemedelsverket correspondence carries a 2026-04-02 note that its arguments apply only to Terapistod's score-free form collection, not to journalsystem's scoring and labels. — /home/user/journalsystem/docs/läkemedelsverket-correspondance.md (top note)
- [verified] journalsystem's sub-processor register lists Backblaze for backups and Scaleway/OVHcloud/Anthropic as AI sub-processors. It leaves the VPS provider unnamed ('per organisation'). — /home/user/journalsystem/docs/personuppgiftsbitraden.md
- [verified] Node.js: Node 24 EOL April 2028. Node 26 released April 2026, LTS October 2026, EOL April 2029. One major release per year from Node 27 (2027). — nodejs.org blog 'Evolving the Node.js Release Schedule' (search snippet; page not fetched)
- [verified] PostgreSQL supports each major version for 5 years: PG 17 until about 2029-11-08, PG 18 until about 2030-11-14. — postgresql.org versioning policy plus Azure version policy (search snippets)
- [verified] Next.js support policy: the latest major is Active LTS until the next major ships; each major stays in Maintenance LTS for two years after its initial release. 16.x was released 2025-10-21, and no Next 17 release had been found as of December 2026. — nextjs.org/support-policy (search snippets; fetch blocked)
- [verified] Next.js has run a regular security release program since July 2026 (releases in Jul, Aug, Sep and Nov 2026, plus an out-of-band critical fix on 2026-10-14). — nextjs.org blog and Netlify/Vercel changelogs (search snippets)
- [verified] CVE-2025-55182 'React2Shell' (React Server Components Flight deserialization, CVSS 10.0) was disclosed 2025-12-03 and affected Next.js App Router (CVE-2025-66478 was merged into it). It was actively exploited. — react2shell.com, Microsoft Security blog, JFrog (search)
- [verified] TypeScript 7.0, with the Go-based native compiler, became stable on 2026-07-08. — devblogs.microsoft.com/typescript 'Announcing TypeScript 7.0' (search snippet)
- [verified] Auth.js/NextAuth has been maintained by the Better Auth team since September 2025, with security and urgent fixes only for existing users. — better-auth.com blog; github.com/nextauthjs/next-auth discussion #13252 (search)
- [verified] Idura is the renamed Criipto, owned by Stø (formerly BankID BankAxept). It offers Swedish BankID through standard OIDC (acr urn:grn:authn:se:bankid). — docs.idura.app (search snippets)
- [verified] ALTCHA is an MIT-licensed, self-hostable proof-of-work CAPTCHA with no cookies or fingerprinting (its GDPR claims are self-described). — altcha.org, github.com/altcha-org/altcha (search)
- [verified] 46elks sends delivery reports through the whendelivered callback and receives inbound SMS on virtual numbers through sms_url. — 46elks.com/docs (search snippets; 46elks.com fetch blocked)
- [unverified] 46elks' `dontlog` parameter keeps the message text out of history. The exact semantics were seen only on a third-party API mirror. — apis.io mirror (search); official docs not fetched
- [verified] For REDCap at KI, the allocation table must be created outside REDCap and imported; Twilio SMS needs the project's own Twilio account; KI does not support external modules. — staff.ki.se REDCap FAQ and randomisation guide (search snippets)
- [verified] EU DST dates (last Sunday rule): 2027-03-28 and 2027-10-31; 2028-03-26 and 2028-10-29; 2029-03-25 and 2029-10-28. — Computed locally with Python under the last-Sunday-of-March/October rule
- [unverified] Klara Psykiatri is a vårdgivare (care provider) able to act as processor for a region research controller without a procurement. — Afa application text only (SRC-APP-23/24); procurement question not checked
- [unverified] Whether study-clinician monitoring, feedback and referral is hälso- och sjukvård that creates a PDL journal duty. — digest-reg-se-ethics-gdpr (no authoritative guidance found)
- [unverified] Prisma 7 and Next.js 16 run cleanly on Node 26. — Not tested; WP0 spike
- [unverified] Validated Swedish ISI and PSS-10 versions and their licence terms match the item text in journalsystem seed-forms.ts. — Not checked against instrument publishers
