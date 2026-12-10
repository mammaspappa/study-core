<!-- Planning evidence, architecture options review 2026-12-09. Snapshot; not maintained. -->

# Advocate case — A3-greenfield-minimal-system

**Option.** A3: a greenfield, purpose-built minimal study system. Python 3.14, Django 6.1 then 6.2 LTS, PostgreSQL 18, server-rendered HTML, a single-purpose SMS dispatcher, Swedish IaaS. Concepts are ported from Egenvård and journalsystem, not code. The bash operations scripts are the exception and are reused almost verbatim.

**Summary.** Build a small new system for this one RCT and nothing else. Python 3.14 + Django + PostgreSQL 18 on a Swedish IaaS, two processes (web and SMS dispatcher), no JavaScript build chain, no AI, no journal module, no scoring, no branching, no progress displays. Target size is 8–12k lines of Python and templates. Egenvård today is about 49k lines of TS/TSX with 108 API route files and about 900 locked npm packages, it has 40 recorded baseline defects, and its CI is red.

The case rests on four points.

1. Regulatory surface. The code holds only storage, communication, display to named staff, and export. Its function list can be enumerated and checked by architecture contracts (import-linter) and tests. That maps directly onto the MDCG 2019-11 step 'action on data different from storage, archival, communication or simple search' and onto Läkemedelsverket's 'enbart samlar in och visar individuella svar … utan att på något sätt behandla denna data'. It also keeps Egenvård's commercial non-MDR position completely clear of a study whose intervention qualification is uncertain (prevention framing, CBT-I principles, ISI as primary outcome).

2. Lifetime. Django 6.2 LTS (supported to April 2030), Python 3.14 (to October 2030), PostgreSQL 18 (to November 2030) and Debian 13 LTS (to June 2030) all outlast project close on 2030-01-01. One stack freeze in mid-2027 lasts the whole trial. Every alternative stack needs at least one major runtime upgrade during the RCT or follow-up.

3. Supply chain and built-ins. About 30 runtime Python packages. Django's built-in CSRF, CSP, autoescaping, ORM, forms validation and migrations remove whole defect classes found in the Egenvård baseline.

4. Trial-first data model. Study, sub-study, allocation, outbox and content release exist from day one instead of being retrofitted onto Therapist/Patient.

The honest cost is time. Pilot-ready is about 2027-06-30 at P50 and 2027-08-15 at P85, not May 2027. The owner works mainly in TypeScript. The tested code the application describes is discarded.

## Languages and stack

| Component | Choice | Alternatives compared | Why |
|---|---|---|---|
| Language and runtime (the decision that drives everything else) | Python 3.14 (released 2025-10-07, EOL 2030-10) | Scores 1–5 are my judgement, not measurements. Criteria: A = support window to 2030-01 with no major upgrade after mid-2027; B = built-ins this app needs (auth, MFA hooks, CSRF, forms validation, migrations, i18n); C = supply-chain footprint; D = security record of the default configuration; E = Postgres scheduling and job fit; F = Swedish maintainability and handover to Klara Psykiatri; G = Claude Code fit; H = reuse of existing TS code; I = time to pilot.  | Stack | A | B | C | D | E | F | G | H | I | Sum | |---|---|---|---|---|---|---|---|---|---|---| | Python 3.14 + Django 6.2 LTS | 5 | 5 | 4 | 4 | 3 | 5 | 5 | 1 | 4 | **36** | | TypeScript on Node 26/27 + Hono + Kysely + pg-boss | 3 | 2 | 2 | 3 | 4 | 4 | 5 | 4 | 4 | 31 | | C# / .NET 10 LTS (ASP.NET Core Razor Pages + EF Core + Identity) | 3 | 4 | 4 | 4 | 3 | 4 | 4 | 1 | 3 | 30 | | Go 1.27+ (stdlib net/http + html/template + htmx + pgx + River) | 4 | 2 | 5 | 4 | 4 | 3 | 4 | 1 | 2 | 29 | | Elixir + Phoenix 1.8 + Oban | 3 | 4 | 4 | 4 | 5 | 1 | 3 | 1 | 3 | 28 | | Ruby on Rails 8.1 + Solid Queue | 1 | 5 | 3 | 4 | 4 | 2 | 4 | 1 | 4 | 28 |  Key evidence per row: - **Django:** 6.2 LTS releases April 2027 with extended support to April 2030. Django moves to annual releases from January 2028, and the 6.2 commitment stands. - **Node:** Node 26 reaches EOL in April 2029, which is before 12-month follow-up ends. Node 27 becomes LTS in October 2027, so the stack needs an upgrade mid-RCT. npm had the chalk/debug compromise (2025-09-08) and the Shai-Hulud worms (September and November 2025). Auth, MFA, CSRF and forms all have to be assembled from separate packages. - **.NET 10:** LTS ends 2028-11-14, in the middle of follow-up, which forces a .NET 12 upgrade. .NET 12 dates are UNVERIFIED. - **Go:** each release is supported only until two newer releases exist, so the toolchain must be bumped at least yearly (low risk under the Go 1 compatibility promise). Sessions, MFA, forms and admin views are hand-built. http.CrossOriginProtection (Go 1.25) is only a partial CSRF defence. River is still pre-1.0. - **Elixir:** Oban 2.24 offers per-entry cron time zones and unique jobs, which is ideal for this workload. The Elixir talent pool in Sweden and Klara Psykiatri's ability to maintain it are the weak points. OTP support windows are UNVERIFIED. - **Rails:** 8.1 security support ends 2027-10-10, before RCT recruitment, so at least two upgrades fall inside the trial. | Python is the only candidate whose runtime and framework support windows both reach past project close (2030-01-01) after a single early upgrade. It is the stack Swedish research environments, data managers and statisticians are most likely to read. It is among the best-supported languages for Claude Code. Its readability lowers the cost of the owner reviewing Claude-written code, even though the owner works mainly in TypeScript. Runner-up: a greenfield TypeScript/Hono build. Choose it if owner and Klara Psykiatri fluency must win (kill criterion K1). |
| Web framework | Django 6.1 (current feature release) now, upgraded to 6.2 LTS (6.2.1) in May–June 2027 before pilot go-live. Patch releases only after that, until April 2030. | Django 5.2 LTS: ends April 2028, which would force a 5.2→6.2 jump mid-RCT. Phoenix 1.8 (2025-08-05), ASP.NET Core 10, Rails 8.1, Hono, SvelteKit, React Router 7: see the language table. Next.js was rejected, because the RSC deserialization class (React2Shell, CVE-2025-55182, CVSS 10, unauthenticated RCE) exists only in RSC frameworks. | Built-in protections: CSRF, autoescaping, a parametrised ORM, server-side forms validation (closes the BL-19 defect class) and migrations. A built-in CSP (Django 6.0+) closes the CSP gap. Also included: sessions, password hashing and Swedish i18n with gettext. A move from 6.1 to 6.2 is a minor feature step. If 6.2 slips, staying on 6.1 until 6.2.1 is acceptable; the 6.1 security end date is UNVERIFIED. Django's security record is not spotless: CVE-2025-64459, an SQL injection through `_connector` dictionary expansion rated 'high', was fixed in 5.2.8 on 2025-11-05. Its high-severity issues have generally needed non-default API use with untrusted dict input. The Django admin is not enabled for participant models in production. |
| Front end (participant and staff) | Server-rendered Django templates, hand-written mobile-first CSS (under 20 kB), works without JavaScript. At most two small, self-hosted vanilla JS files pinned with SRI: the ALTCHA widget, and optionally htmx for the staff console. No npm and no build step. | React or Svelte SPA; Phoenix LiveView; htmx everywhere; Tailwind (needs a Node build chain). | Native form controls and semantic HTML make WCAG 2.1 AA (EN 301 549) easier to reach and to test. With no JS build chain, the npm supply-chain risk is gone entirely. Plain pages load fast on cheap phones over mobile data, which fits young retail workers who open SMS links. |
| Database | PostgreSQL 18 (EOL about November 2030; 5-year community policy) | PostgreSQL 17 (EOL about November 2029, before close-out); SQLite + Litestream (weaker role separation, no SECURITY DEFINER allocation function); managed DBaaS from a Swedish provider (availability and PITR guarantees UNVERIFIED). | The append-only audit and consent ledgers are enforced by grants and triggers. Separate schemas hold identity, allocation and audit. Concealed allocation runs as a SECURITY DEFINER function. Dispatch claims use FOR UPDATE SKIP LOCKED. A single dispatcher is guaranteed by advisory locks. PITR uses WAL. Version 18 removes the PostgreSQL upgrade that BL-03 flags for Egenvård's PostgreSQL 16 (EOL November 2028). |
| SMS dispatch and scheduling | A custom transactional outbox: OutboxMessage rows with unique keys, plus one `manage.py run_dispatcher` process on a 15-second loop. Single instance via pg_try_advisory_lock. A heartbeat goes to an external dead-man's switch. Local time is computed with the stdlib zoneinfo module (Europe/Stockholm). Estimated size about 400 lines plus property-based tests. | Django 6.0 `django.tasks` (ships only development/test backends and no worker); Procrastinate (Postgres-based); Celery + Redis (adds a broker and a sub-component); cron + management command; Oban or River in other stacks. | The study needs exactly-once-ish sends, quiet hours, a 'missed' state that is recorded as a protocol deviation, and reconciliation against 46elks after timeouts. A generic queue gives retries but not these semantics. A small outbox gives them explicitly, and every state transition can be tested. Dispatch runs as a separate process instead of inside the web server, which closes the BL-12 defect class. |
| SMS provider | 46elks with a virtual Swedish number as sender, so participants can reply and STOPP works. Delivery reports through the whendelivered webhook; inbound SMS through the number's sms_url; dryrun=yes in staging. | Sinch (Swedish, larger); Link Mobility; Twilio (US, CLOUD Act, and KI permits it only restrictively in REDCap). | 46elks is a Swedish telecom operator (subject to LEK 2022:482) with Swedish servers according to the vendor, it is what the grant assumes, and the SMS budget is sized for it. It is a plain REST API, so the language choice does not matter. Open point: 46elks's privacy policy asks customers to list it as a data controller for traffic data. Its DPA and processing location (a third-party register mentions Belgium) must be confirmed; this is the open BL-39 item. |
| Participant identity and staff strong authentication | Idura Verify (formerly Criipto) over OIDC for BankID, using the Authlib Django client with PKCE, nonce and JWKS id_token verification. SMS OTP fallback for participants without their own BankID. For staff: BankID via Idura, or WebAuthn/TOTP via django-allauth MFA, with mandatory MFA enforced by our own middleware. | Direct BankID relying-party agreement (needs an RP certificate and a bank agreement, too slow); Freja eID; Signicat; SITHS through the Region's identity provider for Region staff (availability for Klara Psykiatri clinicians UNVERIFIED); django-otp; Keycloak (another server to run). | Idura is a Danish, EU-based broker that journalsystem already integrates conceptually (the pattern in idura.ts ports to Python). It was renamed from Criipto in 2025 and is owned by Stø. OIDC is language-agnostic. Swedish banks set BankID rules for minors differently; for example, Handelsbanken says a child under 16 cannot order a new Mobilt BankID in the app, and SEB requires a guardian. An OTP plus researcher-verification path is therefore required for 16–17-year-olds. |
| Hosting and operating system | A Swedish IaaS. Preferred: Safespring, the SUNET academic cloud provider with S3 on Ceph. Alternatives: GleSYS or Elastx. Debian 13 (security support to 2028-08-09, LTS to 2030-06-30), Docker Compose with web, dispatcher, postgres and caddy, and a separate small monitoring VM at a second provider. | Region Stockholm in-house hosting (availability for a processor-run study system UNVERIFIED); EU regions of the hyperscalers (rejected by the CLOUD Act position of the existing DPIA); Ubuntu 24.04 (standard security support to May 2029). | Meets RC-25 (EU and named sub-processors) and the application's 'säkra servrar inom EU'. It aligns with the academic sector's existing provider. Debian 13 LTS covers the whole project. |
| Backups and PITR | Port journalsystem's bash pipeline almost verbatim: weekly pg_basebackup, WAL archived with gzip + AES-256 + a sha256 sidecar to S3 with Object Lock, a daily logical dump, PITR restore, and restore drills (/home/user/journalsystem/scripts/basebackup.sh, docker/pg-config/wal-archive.sh, scripts/pitr-restore.sh, scripts/wal-cleanup.sh, scripts/restore-drill.sh, scripts/lib/alert.sh). | pgBackRest (archived in April 2026, revived with a sponsor coalition in May 2026, so its continuity is uncertain); WAL-G; Barman. | The scripts depend only on pg_basebackup, openssl and an S3 CLI, so they survive the change of application language. They are already hardened (about 1,570 lines including the watchdog). They give an RPO of 5 minutes or less. Whether the chosen provider's S3 supports Object Lock is UNVERIFIED. |
| Abuse protection and no trackers | ALTCHA proof-of-work, self-hosted (the Python library has no dependencies; no cookies or fingerprinting per the vendor). A honeypot and a minimum fill time. Rate limits and a global OTP budget stored in Postgres. Swedish mobile numbers (+467…) only. CSP default-src 'self'. | Cloudflare Turnstile or hCaptcha (third-party trackers and US sub-processors, so excluded by F1); Friendly Captcha (EU SaaS, but another sub-processor). | Stops SMS pumping to premium international ranges, because no OTP is ever sent outside Swedish mobile ranges. Bots pay a CPU cost. No third party ever sees participant traffic. |
| Quality, test and supply-chain tooling | pytest + pytest-django; hypothesis for property tests of the scheduler and DST; time-machine for clock control; factory_boy for synthetic participants; Playwright for Python + axe-core for end-to-end and accessibility tests; mypy + django-stubs; ruff; import-linter contracts for the MDR boundary; uv with a hash-pinned lockfile; pip-audit/OSV gate; Renovate; CycloneDX SBOM per release; Trivy image scan; GitHub branch protection and signed tags. | unittest, Selenium, Poetry, pip-tools. | Each rule in the regulatory constraint register (RC) and each baseline lesson (BL) becomes an executable check whose test name carries the REQ, BL or RC ID, the same session protocol as the playbook. import-linter makes 'participant-facing code cannot reach response values or aggregates' an architecture rule that is checked in CI, not just a convention. |

## Architecture

SHAPE. One Django project, one PostgreSQL 18 database, two long-running processes (web and dispatcher), Caddy as TLS reverse proxy, and an off-host backup and monitoring chain. Target size is 8–12k lines of Python and templates and about 25 tables. Anything not needed for F1–F15 is left out: no journal, no AI, no branching rules, no scoring, no progress bars, no e-mail to participants, no invoicing, no multi-tenancy.

COMPONENTS
1. web (gunicorn). Binds to 127.0.0.1 only, behind Caddy; only ports 443 and 80 are exposed, which closes the BL-06 defect class. It has three surfaces, each a separate Django app with its own URL namespace and middleware:
   a) public, on a neutral domain with no health, employer or sector words (RC-10). It serves study information, interest registration with OTP, consent, questionnaires, the daily checklist at /d/<token>, withdrawal, a static crisis page and the accessibility statement. Strict CSP (default-src 'self'). Zero third-party requests. The only cookie is the strictly necessary CSRF/session cookie.
   b) staff, on its own subdomain. MFA middleware runs before every view, and views are scoped by role. In production the Django admin is limited to staff and role management by the operator; it never exposes participant models.
   c) hooks: /hooks/46elks/dlr and /hooks/46elks/inbound. Allowlisted to 46elks' published IPs using the last X-Forwarded-For hop added by Caddy (the journalsystem request-ip.ts rule), with an unguessable path segment. Idempotent, and always answers 200 for unknown IDs.
2. dispatcher (`manage.py run_dispatcher`, its own Compose service). Holds pg_try_advisory_lock so only one instance runs. Every 15 seconds it:
   - materialises OutboxMessage rows ahead of time; a unique key on (enrolment, kind, local_date or timepoint) means duplicates cannot be created;
   - claims due rows with UPDATE … WHERE id IN (SELECT … FOR UPDATE SKIP LOCKED LIMIT n);
   - runs a pre-send guard in the same transaction that marks the row 'sending': participant not withdrawn, sub-study open, enrolment phase active, inside the quiet-hours window;
   - calls 46elks with a 10-second timeout and whendelivered;
   - on HTTP success commits the provider ID. On a timeout or unknown outcome it sets 'uncertain' and never resends blindly. A reconcile step looks the message up in 46elks message history (same recipient, time range, body hash). If it is not found within 10 minutes and the window is still open, it resends once. When the window closes the row becomes 'missed' and a Deviation row is written;
   - writes a heartbeat row and pings the external dead-man's switch.
3. PostgreSQL 18 schemas:
   - app: participant research data.
   - identity: name, personnummer, phone, AES-256-GCM field encryption with its own key. Never joined into pseudonymised exports.
   - audit: AuditEvent, append-only and hash-chained. The app role has only INSERT and SELECT. Triggers block UPDATE, DELETE and TRUNCATE.
   - alloc: the allocation sequence. The app role can only EXECUTE alloc.assign().
   Roles: app_rw (LOGIN, no DDL, no superuser, which closes the BL-04 class), migrator, alloc_owner, readonly_monitor. RLS is not needed because each instance has one tenant; least privilege comes from grants and schemas.
4. Content repository (content/ in git):
   - SMS templates;
   - the three daily focus areas (Återhämtning, Sömn, Personligt mål);
   - the list of recommended activities for the personal goal;
   - information and consent texts, in Markdown with front-matter: version, language, EPM Dnr, approval date;
   - instruments as YAML: instrument code, version, source and licence, items with stable item codes, options with value codes.
   Each phase has a release manifest listing files with SHA-256 hashes. At deploy it is loaded into an immutable ContentRelease row.
5. Operations: journalsystem-derived bash for basebackup, encrypted WAL to Swedish S3 with Object Lock, the daily dump, PITR and restore drills, the watchdog and alerting. Plus unattended-upgrades, auditd, fail2ban and SSH hardening (provisioning blocks from egenvard scripts/provision-org.sh). The provisioning report is kept outside the repository (BL-07 lesson).
6. Monitoring VM at a second provider: uptime probes, a dead-man's switch for dispatcher and backup heartbeats, a TLS-expiry probe. Alerts go to a named operator rota by SMS (a separate 46elks sub-account) and by e-mail.

DATA MODEL (core)
- Study; SubStudy (phase focus_group|pilot|rct, EPM Dnr, approval date, protocol version, registry ID, ConsentPolicy, onboarding_open).
- ContentRelease; InstrumentVersion.
- Prospect (phone hash and encrypted phone, OTP verified at, ad channel code).
- Participant (random pseudo_id, sub-study, state machine: registered → screened → eligible/ineligible → consented → baseline_done → allocated → active → completed/withdrawn); Identity.
- ConsentRecord (append-only: text version, SHA-256 of the exact rendered text, Dnr, method, Idura transaction reference, age at consent); GuardianConsent; MaturityAssessment.
- EligibilityDecision; Assignment (timepoint and window); ResponseItem (append-only, raw value plus item and option codes).
- Allocation; ProgrammeEnrolment (wave intervention|waitlist_crossover, start date, preferred local time, personal goal encrypted).
- OutboxMessage; DeliveryEvent; AccessToken (HMAC hash only, linked to its outbox row and study day); PageEvent; ChecklistEntry; InboundSms.
- ReviewItem; FeedbackMessage; Referral.
- Withdrawal; ErasureCase; Deviation; ExportRun; StaffUser, Role and MFA device; AuditEvent.

CROSS-CUTTING MECHANISMS
- Boundary as code (RC-01 to RC-05, RC-11). import-linter contracts make `responses.values` importable only by `review.display`, `export` and `storage`; participant-facing apps cannot import it. A template-context test fails if any participant view passes a count, percentage, score or streak. A CI gate greps for the playbook tripwire patterns T1–T16 and for any LLM SDK dependency.
- Fail-closed audit (RC-22). The AuditEvent is written in the same transaction as the access it records; if the audit write fails, the request fails. This closes the BL-09 class.
- Ethics and registration gates (RC-14, RC-23). Only the PI role can set onboarding_open, and only once the Dnr and approval date are recorded, plus the registry ID for the RCT. A database trigger blocks creating a ConsentRecord or OutboxMessage for a closed sub-study.
- Wrong-arm guard (F6). A database trigger rejects outbox rows of kind daily_checklist or clinician_feedback unless the enrolment is in an active phase.
- Versioned delivery (F13). Every outbox row, rendered page and consent record stores the ContentRelease and template IDs.

ENVIRONMENTS AND DEPLOYMENT
- dev: local, synthetic seed only.
- staging: Swedish IaaS, synthetic participants, 46elks dryrun=yes or a fake 46elks server, fake Idura (local JWKS).
- production: one instance that hosts pilot and RCT as separate sub-studies.
Deploys happen only from signed git tags. Each deploy runs a migration smoke test, keeps the previous image for rollback, and takes a PITR restore point. Claude Code sessions never reach staging secrets or production (playbook §7).

F1–F15: per-need detail is in coverageOfNeeds. Architecturally:
- the outbox covers F5, F6, F8, F9, F10 and F14;
- the ledgers and gates cover F2, F4, F11 and F13;
- the review queue covers F7;
- the export spec covers F12;
- server-rendered HTML covers F15;
- public-surface hardening covers F1.

## Coverage of needs F1–F15

- **F1 Public information, interest registration, phone OTP, abuse protection, no trackers**: - **Information:** study pages come from the versioned content repository.
- **Interest form:** collects phone and age-band confirmation. The ad channel is taken from a `?k=` code: no cookies, no UTM trackers.
- **OTP:** 6 digits, 5-minute expiry, 60-second re-issue limit, 5 attempts and then lock (constants from journalsystem utlatande-otp), stored as a hash.
- **Abuse protection:**
  - Swedish mobile ranges (+467…) only, which blocks SMS-pumping fraud;
  - Postgres-backed limits per phone (3 per hour, 5 per day) and per trusted IP (10 per hour);
  - a global OTP budget per hour and per day that trips a circuit breaker and alerts the operator;
  - self-hosted ALTCHA proof-of-work, a honeypot and a minimum fill time;
  - a low prepaid 46elks balance (whether 46elks offers a spending cap is UNVERIFIED).
- **No trackers:** CSP default-src 'self'. A CI test fails if any participant template references an external origin.
- **F2 Versioned information and consent tied to each ethics approval, identity assurance, minors 16–17, documented consent**: - **Texts:** consent texts are content files carrying version, language, EPM Dnr and approval date. The SHA-256 of the exact rendered text is stored in an append-only ConsentRecord, together with method, identity assurance, age at consent and the Idura transaction reference.
- **Identity:** BankID via Idura OIDC (PKCE, nonce, JWKS verification). Fallback is SMS OTP to the verified phone plus a verification call recorded by a researcher, where the ethics approval allows it.
- **Per-sub-study consent policy:** self-consent age, whether a maturity assessment is required, and guardian mode (none, inform, one guardian or all guardians). It is configurable because SFS 2026:1229 rewords 18 § from 2027-07-01.
- **Minors:** a 16–17-year-old's consent stays pending until a named researcher records a MaturityAssessment, or until guardian consent is given through each guardian's own BankID link.
- **Receipt:** the participant gets a receipt link with the text, its hash and the time.
- **Optional:** a BankID signature of the consent summary, if Idura supports signing text with Swedish BankID (UNVERIFIED). Otherwise authentication plus an explicit click plus the stored text hash.
- **F3 Screening questionnaire and human eligibility decision**: - **Storage:** screening is an instrument version defined in YAML. Answers are stored raw with item codes.
- **Staff view:** shows the answers verbatim and factual fields only, such as age derived from the personnummer.
- **Decision:** EligibilityDecision is a mandatory human action by a researcher role: eligible or ineligible, a reason code and a note. No code path computes eligibility, and import-linter blocks the screening app from importing any decision logic.
- **Outcome text:** ineligible people get neutral, content-managed text.
- **F4 Baseline, concealed stratified/blocked 1:1 randomisation from an independent statistician's sequence, pilot single-arm**: - **Order:** the baseline assignment opens after consent. Randomisation is possible only when consent, eligibility and baseline submission are all recorded.
- **Sequence import:** the statistician generates the sequence off-system and uploads an encrypted file with a checksum through a statistician-only screen. A second person verifies the checksum, and the rows land in the alloc schema.
- **Allocation:** alloc.assign(participant, stratum) is a SECURITY DEFINER function. It locks and takes the next unused entry for the stratum, writes an immutable Allocation, and returns the arm. No application role can list future entries.
- **Reveal:** the reveal is audited. Database superuser access is limited to the independent operator, and its sessions are logged.
- **Pilot:** the pilot sub-study uses arm = single and never calls the function.
- **F5 Daily SMS for 28 days at participant-chosen local time, token links, daily checklist with goal echo, quiet hours, exactly-once-ish, delivery receipts, 46elks**: - **Send time:** chosen from 08:00–21:00 in 15-minute steps. Swedish DST switches happen at 02:00/03:00 (2027-03-28, 2027-10-31, 2028-03-26, 2028-10-29, 2029-03-25, 2029-10-28), so no allowed send time is ever skipped or doubled.
- **Materialisation:** 28 outbox rows per enrolment, with UTC instants computed per day through zoneinfo, and a unique key on (enrolment, kind, local_date).
- **Quiet hours:** a send is valid only between the chosen time and the end of the window, and never outside 08:00–21:00. Retries obey the same window. A missed window is recorded as 'missed' plus a Deviation, never sent late.
- **Token:** each message gets a fresh 256-bit token (`secrets.token_urlsafe(32)`), stored only as HMAC-SHA256 with a server-side pepper, on a neutral link host.
- **Page:** shows 'Dag N av 28', the three focus areas from the frozen content release, the participant's own goal verbatim, and static crisis information.
- **Submission:** one per token (unique constraint); a repeat POST returns the stored receipt. A GET only appends a PageEvent, so link previews never use up the link.
- **Exactly-once-ish:** unique materialisation, SKIP LOCKED claims, an 'uncertain' state with reconciliation against 46elks history, and at most one resend inside the window. Delivery reports are stored as DeliveryEvents.
- **Sender:** a 46elks virtual number, so replies and STOPP work.
- **F6 Clinician feedback twice a week by deliberate click, history, inbound replies shown, wrong-arm guard**: - **Writing and sending:** the clinician writes in the staff console and sends with an explicit POST. A confirmation step shows the pseudonym, arm, phase and text, and requires a re-authentication within the last 15 minutes. Nothing is scheduled or batched (RC-07). The audit row stores the clinician's identity and a hash of the text.
- **Wrong-arm guard:** a database trigger refuses clinician_feedback for enrolments that are not in an active intervention phase (intervention days 1–28, or active wait-list crossover).
- **Planned list:** a 'feedback planned' calendar computed from the start date only (for example Monday and Thursday), never from responses.
- **History:** a per-participant thread of feedback, inbound SMS and delivery events.
- **Inbound SMS:** every message is stored encrypted and linked by phone hash to the active enrolment. Unknown numbers go to an 'unmatched' queue. Nothing is discarded (BL-13 lesson).
- **F7 Complete review queue, referral record, static crisis info, no automated alerts, flags or thresholds**: - **Queue:** every checklist entry, questionnaire submission, inbound SMS and withdrawal creates a ReviewItem. The queue is first-in first-out by server receive time, shows the true total, and is paginated with no cap (BL-23 lesson). Nothing is ordered, coloured or filtered by content.
- **Review:** marking an item reviewed is audited. A Referral (destination type, date, note) is recorded by hand.
- **Crisis information:** identical for everyone, in the base template of every participant page. The clinicians must confirm the exact numbers and services.
- **Staff metric:** the dashboard passively shows the age of the oldest unreviewed item. No push alert is derived from participant data; adding one needs an RDR.
- **F8 Follow-up questionnaires at 4 weeks and 3, 6, 12 months with windows; validated Swedish instruments; item codes; raw storage; offline scoring**: - **Scheduling:** assignments are created at enrolment with the protocol's windows. Invitation SMS go out at fixed protocol times through the outbox.
- **Reminders for missing questionnaires:** either a staff click-to-send from the administrative list 'window open, not submitted', or a fixed, content-free reminder that is switched on only by an approved RDR (the RC-03 exception).
- **Instruments:** ISI, PSS-10, turnover intention, sickness absence, recovery behaviours, and demographics including sex and gender. Each is loaded from the validated Swedish version the research team supplies, with licence and citation in its YAML. The ISI and PSS-10 texts in journalsystem are placeholders only.
- **Storage:** raw values with item and option codes. Windows are evaluated by date only. No scoring exists in the system. The codebook is generated from the YAML.
- **F9 Wait-list crossover after the 4-week measurement**: - **Who is due:** a staff batch screen lists wait-list participants whose 4-week window has closed. The default trigger is date-based; whether submission is required is the protocol's choice.
- **Start:** one click per batch, all-or-nothing in one transaction, with one audit row per participant plus one batch row (the journalsystem group-dispatch pattern).
- **Result:** a new ProgrammeEnrolment of wave waitlist_crossover, using the same 28-day machinery and the RCT content release. Crossover deliveries are tagged by wave, so the analysis can tell them apart.
- **F10 Withdrawal by link, STOPP or staff, with immediate stop of all sends, data retained per 19 §, erasure case by case**: - **Link:** every participant page has a withdrawal link leading to a single confirmation. The participant picks a level: stop SMS, stop the intervention, or leave the study. No reason is asked.
- **STOPP:** the reply is normalised (trim, casefold, strip punctuation) and 'stopp' or 'stop' withdraws all SMS at once. Free text that only contains the word goes to the review queue for staff.
- **Staff:** staff record withdrawals received by phone or e-mail, with the channel.
- **Effect:** one transaction writes the Withdrawal, cancels every scheduled or claimed outbox row, revokes tokens and creates a ReviewItem. The dispatcher's pre-send guard re-checks, so a send cannot slip through.
- **Data:** already collected data are kept (19 §). An erasure request becomes an ErasureCase for the controller's decision under Art. 17(3)(d) and archive law. The application has no deletion code path.
- **F11 Research team roles, mandatory MFA, per-participant immutable audit, loggutdrag, systematic log review**: - **Roles:**
  - PI;
  - clinician;
  - research_assistant;
  - statistician: blinded export only, no identity data;
  - data_manager: exports, and the key file with a second person's approval;
  - monitor: read-only, including the audit log;
  - operator: technical only; no participant data except through a reasoned, audited break-glass.
- **MFA:** required for everyone, enforced by middleware. BankID via Idura, or WebAuthn/TOTP via django-allauth MFA.
- **Audit:** append-only and hash-chained, with a participant column, the trusted last-hop IP, actor, role, action and object. Written in the same transaction as the access.
- **Loggutdrag:** a per-participant log extract as CSV or PDF.
- **Log review:** screens with deterministic sampling and reviewer sign-off.
- **Chain check:** a monthly job verifies the hash chain.
- **F12 Pseudonymised long-format export, codebook, separate key file, blinded arm coding, CONSORT counts, raw adherence events, archive handover, no wrong auto-purges**: - **Export command:** `export_dataset --spec <version>` writes responses_long.csv; events_long.csv (SMS scheduled, sent, delivered, failed or missed; page opened; checklist submitted; feedback sent; inbound received; each with study_day, wave and content release); checklist_long.csv; allocation_blinded.csv (A/B); the codebook; and manifest.json (SHA-256 per file, git SHA, content release, spec version).
- **Key files:** the key file (pseudo_id to identity) is exported separately by data_manager, encrypted to that person's key. The arm-code key is held by an independent person.
- **CONSORT counts:** staff-only, computed from state transitions.
- **Adherence:** not computed in the system; it is derivable offline from the raw events.
- **Archive:** at close, an archive package (CSV, PDF/A copies of all text versions, the audit log, documentation) is handed to the forskningshuvudman. The archive format required by Region Stockholm is UNVERIFIED.
- **Purges:** no purge jobs exist. Deletion is possible only through a documented, two-person procedure after a gallringsbeslut.
- **F13 Content and SMS-template freeze per phase, release tags, dated change log, per-participant trace of delivered versions**: - **Content as code:** content lives in the repository with a release manifest per phase.
- **Freeze check:** CI fails if a frozen release's files change without a new release ID, a dated change-log entry, and an RC-26 'ändringsansökan needed?' assessment file signed off by the PI (the Kritisk-Studie change class).
- **Trace:** every outbox row, rendered page and consent record stores the ContentRelease and template IDs, which gives the per-participant trace CONSORT-EHEALTH 5-iii asks for.
- **Version:** system releases are signed git tags. The version shows in the staff footer and at /version.
- **F14 Three-plus years of operations: EU hosting, encrypted backups and PITR, monitoring and heartbeats, patching cadence, post-project maintenance**: - **Hosting and backups:** Swedish IaaS on Debian 13. Encrypted base backup plus WAL to S3 with Object Lock (RPO 5 minutes or less, target RTO 4 hours), a daily dump, a quarterly restore drill, and a PITR drill before each phase, all with recorded evidence.
- **Monitoring:**
  - dispatcher heartbeat (missed for 3 minutes → alert);
  - a send-completeness check at the close of every send window: due vs sent vs delivered vs missed. This is system health only; a missed send is logged as a protocol deviation;
  - backup and WAL freshness, disk, certificate expiry, external uptime.
- **Patching:** Django and Python security releases applied within 72 hours (critical within 24). Weekly unattended OS updates. Monthly maintenance at 03:00, outside the send window.
- **After the project:** a handover to Klara Psykiatri (see operationsAndMaintenance).
- **F15 WCAG 2.1 AA, mobile-first, Swedish participant language**: - **Pages:** semantic, server-rendered HTML with native controls that works without JavaScript, and CSS under 20 kB.
- **Testing:** Playwright + axe-core on every participant template in CI, plus manual VoiceOver and TalkBack checks before each phase.
- **Statement:** an accessibility statement (tillgänglighetsredogörelse) with a feedback channel, published on behalf of the controller.
- **Language:** Swedish, with a plain-language (klarspråk) review by the focus group. The system is i18n-ready (gettext plus per-language content files) but launches in Swedish only; see participantLanguages.

## Reuse

The principle is to port concepts, specifications and language-agnostic artefacts, not TypeScript code. No .ts file is carried over.

1) REUSED AS CODE (language-agnostic)
- Bash operations scripts from journalsystem, adapted for names and paths:
  - /home/user/journalsystem/scripts/backup.sh, basebackup.sh, pitr-restore.sh, wal-cleanup.sh, restore-drill.sh, pitr-restore-drill.sh;
  - /home/user/journalsystem/docker/pg-config/wal-archive.sh and wal-restore.sh;
  - /home/user/journalsystem/scripts/lib/alert.sh (rename SMTP_PASSWORD to fit our env);
  - cron-watchdog.sh, pruned of the Fortnox, bounce-poller and signature sections;
  - sync-env-prod.sh, with its env-parity rules re-expressed as a pytest;
  - the `{ … }` self-update and re-exec guard from deploy-update.sh.
- From egenvard: the ufw, SSH, fail2ban and auditd hardening blocks in /home/user/egenvard/scripts/provision-org.sh, with the BL-07 key-report fix. The Caddy configuration pattern.
- The 46elks trusted IP list (ELKS_TRUSTED_IPS) and the Idura environment and config conventions.

2) REUSED AS SPECIFICATION (rewritten as pytest, IDs kept)
- From journalsystem tests/unit: webhooks/46elks-delivery (14 cases: allowlist, terminal-state guard, always 200), utlatande-otp (19 cases: 5-minute expiry, 60-second re-issue, 5 attempts), idura and bankid/id-token (PKCE, nonce, JWKS), env-parity, deploy-script.
- From egenvard: tests/unit/tokens.test.ts and tests/integration/token-security.test.ts (256-bit token, hash-only storage), and tests/integration/audit-immutability.test.ts.

3) REUSED AS DESIGN CONCEPT
- From egenvard:
  - hashed login-free access tokens (src/lib/tokens/generate.ts);
  - the append-only ConsentRecord with method, guardian and oral-consent fields (prisma/schema.prisma);
  - STOPP as consent withdrawal (src/app/api/sms/webhook/route.ts);
  - the Veckoöversikt click-to-send with a message hash in the audit (src/app/api/patients/[id]/weekly-review/route.ts);
  - recoverStuckSms reconciliation against 46elks (src/lib/sms/scheduler.ts);
  - the compliance-task idea as operator checklists.
- From journalsystem:
  - request-ip.ts (last X-Forwarded-For hop);
  - the terminal-state-guarded update in the 46elks delivery route;
  - fetchWithTimeout and requireBaseUrl (fail loudly, no localhost fallback);
  - the versioned layered consent texts in consent/versions.ts;
  - the Mognadsbedömning concept and the recompute-isminor job (17-year-olds turn 18 during follow-up);
  - the group-dispatch pattern (all-or-nothing, per-participant audit) for crossover batches;
  - option-scores R14 only as a reminder to store option codes; scoring itself stays offline;
  - deterministic sampling for log review, but never for allocation.

4) REUSED AS PROCESS AND REGULATORY TEXT
- The playbook session protocol, the tripwires T1–T16, the change classes and the PR template, all of which are language-agnostic.
- From journalsystem: andringsstyrning.md, the ADR format, the risk-file pattern in risk-form-scoring.md (hazard, control, test), standards-compliance.md as a traceability matrix model, and the progress-tracker format.
- From egenvard: the reasoning structure of intended-use-declaration.md v2.2 (MDCG walk, Commitments) as the template for the study system's own intended-purpose statement; dpia.md risks R3, R10, R13 and R23 as seeds for the controller's study DPIA; lakemedelsverket-mdr-guidance-request.md as the template for a study-specific qualification question, with the HSLF-FS 2021:52 → 2021:32 citation fixed.

5) REUSED AS CONTENT PLACEHOLDERS ONLY
ISI and PSS-10 item texts from /home/user/journalsystem/prisma/seed-forms.ts. They must be replaced by the licensed, validated Swedish versions named in the ethics application.

EXPLICITLY NOT REUSED
Scoring and range labels (matchRange, getScoreLabel), all of journalsystem src/lib/ai/*, the Egenvård Veckoöversikt AI suggest, branching rules, GroupProgressBar and bundle percentages, the journal module, Patientregistret, the PatientContact/HR intake section, the dual-guardian FB 6:13 logic as a legal frame, and the seed material with efficacy claims (egenvard scripts/seed/materials.ts, BL-32).

WHAT THE LANGUAGE CHANGE COSTS
The TS fragments that could have been ported verbatim (request-ip.ts, idura.ts, utlatande-otp, the 46elks route, about 1–2k lines) must be rewritten. That is roughly 5–8 developer-days with Claude Code, offset by Django built-ins (auth, CSRF, forms, migrations, i18n) that would otherwise have to be assembled.

## Regulatory

MDR BOUNDARY
Strongest of all the options in clarity. Weaker in one structural respect.

Clarity:
- The system's own intended-purpose statement can be short and fully checkable: 'a research-administrative communication and data-collection tool. It sends protocol-fixed SMS at preset times, shows fixed content, collects and stores participants' answers unchanged, and lets named researchers and clinicians read them and send their own messages. It does not interpret, score, aggregate, prioritise or recommend anything.'
- For every function, the MDCG 2019-11 rev.1 question 'action on data different from storage, archival, communication or simple search' gets a provable 'no'. Proof: import-linter contracts, template-context tests, the tripwire grep gate, and gate audits over a codebase small enough to read in full.
- This answers both of Läkemedelsverket's points: 'enbart samlar in och visar individuella svar … utan att på något sätt behandla denna data … avgörande omständighet', and #6, which says to follow lifecycle and risk standards anyway.
- It also answers CJEU C-427/24 (secondary sources only), where the objective function counts and not only the presentation. There are no dormant features to explain away: no progress bars, no AI suggest, no branching, no subscale labels, no journal.

Structural weakness, stated plainly:
- A purpose-built system loses Egenvård's 'neutral courier' layering. Because the system exists only for this intervention, Läkemedelsverket's point #3 (context can qualify a data-collection tool) applies directly.
- The sponsor's qualification memo for the intervention (RC-13) therefore covers system and content together. There is no separate platform position to retreat to. Note that, per C-427/24, Egenvård's layering would not have been conclusive either.
- If the sponsor decides the intervention is MDSW, the greenfield system is the device. RC-27 is a stop condition, and the study would need Läkemedelsverket authorisation (tillstånd) under lag 2021:600 as an Art. 82 investigation.
- Net effect: the intervention's risk sits in one place. Egenvård's commercial non-MDR position and IUD v2.2 are not touched at all. No IUD v2.3, no RDR on GroupProgressBar or Veckoöversikt AI, and no new Egenvård MDR assessments are needed for study features.
- Framing discipline is still required: 'återhämtnings- och sömnvanor', not 'prevention/behandling' (RC-08, RC-09).

GDPR ROLES (to be confirmed by contract; the controller allocation is an open question)
- Controller: the forskningshuvudman named in the EPM applications. Region Stockholm through SLSO / Centrum för psykiatriforskning, and/or KI (shared huvudmannaskap). Legal basis Art. 6(1)(e) + 9(2)(j) + 89(1). Research consent is an ethics requirement, not the GDPR basis (RC-17).
- Processor: Klara Psykiatri as operator of the system, under an Art. 28 DPA with the controller. If the owner's company develops or operates the system, it becomes a sub-processor only if it has production access; the default is no developer access to production.
- Sub-processors (a short list):
  - the Swedish IaaS host and its S3 storage (for example Safespring);
  - 46elks (Swedish, LEK operator). Its privacy policy positions it as a controller for traffic data, so the DPA and processing location must be confirmed (BL-39 equivalent);
  - Idura (Danish, owned by Stø). Data location UNVERIFIED.
- Not present: AI providers, e-mail service providers, CDNs, analytics or captcha SaaS. That keeps the controller's study DPIA (RC-18, IMY's Art. 35(4) list clearly met: health data, minors and employees as vulnerable groups, new technology) small.

OSL AND ARCHIVES
- Records are the controller's allmänna handlingar (OSL 24:8). The system supports per-participant extracts for the controller's secrecy review.
- No gallring without a decision: there is no purge code at all (RC-19).

PDL
- The system keeps no patient journal and no PDL module, which avoids the HSLF-FS 2016:40 journal obligations. Its access-logging and log-review practices are applied anyway as good practice.
- Whether clinician monitoring or feedback is hälso- och sjukvård needing a journal is UNVERIFIED and needs a legal opinion. If yes, clinical assessments and referrals are documented in the clinicians' ordinary journal system. Moving information from research to care crosses a secrecy boundary and needs consent or another disclosure ground.

AI ACT
Not engaged: no AI anywhere. A CI dependency policy rejects LLM SDKs. RC-06 and RC-28 become moot.

DOS-LAGEN
WCAG 2.1 AA via EN 301 549 (presumption of conformity) and an accessibility statement published for the controller.

ETHICS DESCRIPTION STABILITY
- Good, because the design comes before the code. A versioned 'Systembeskrivning' (data flows, storage location, sub-processors, security measures, what participants see and receive) can be delivered by 2027-01-29 for the first applications and then frozen.
- Each ethics application cites a signed release tag. Any later change to participant-facing behaviour is Kritisk-Studie and needs the PI's RC-26 assessment.
- Risk: describing a system before it is built. Mitigation: the description covers only F1–F15 behaviours and is re-checked against the code at each gate (G1–G4).
- The RCT application probably falls under the amended Etikprövningslagen (from 2027-07-01). Consent rules are therefore configuration per sub-study, not code.

VALIDATION BURDEN
Low and proportionate. A requirements spec (F1–F15 plus RC-01 to RC-28) leads to a risk analysis, ISO 14971-style but without claiming device status. Hazards: missed send, duplicate send, wrong-arm feedback, lost inbound distress SMS, allocation leak, wrong content version, consent without identity, data loss, a send after withdrawal. Then a traceability matrix (REQ to test with IDs in the test names), installation and operational qualification on staging, and performance qualification during the pilot.

CITATION HYGIENE
The miscitations in the inherited Egenvård documents (BL-29) are not reused. Statutory text is cited only after primary-source checks (playbook WP19-T01).

## Trial integrity

ALLOCATION CONCEALMENT (CONSORT 2025 items 17a, 17b, 18, 19; SPIRIT 2025 item 22)
- The independent statistician generates the stratified, blocked sequence outside the system.
- The import is an encrypted file with a checksum, verified by a second person. It is stored in the alloc schema, owned by alloc_owner.
- The application can only call alloc.assign(participant, stratum). The function locks the stratum's next unused row, writes an immutable Allocation, and returns the arm.
- Enrolling staff cannot list, count or preview future entries; a test asserts that app_rw gets permission denied on SELECT from alloc.sequence.
- Assignment requires consent, an eligibility decision and a submitted baseline, so baseline answers cannot be influenced by the allocation.
- The reveal time, the user and the stratum are audited.
- Database superuser access belongs to an operator who has nothing to do with enrolment, and those sessions are logged (pgaudit or equivalent).
- Pilot: single arm, no allocation.

BLINDING
- Arms are exported as A/B codes. The arm-code key is held by a named independent person, so the statistician analyses blind.
- Clinicians and participants are necessarily unblinded.
- Research assistants who handle follow-up questionnaires use screens without arm information, where the protocol wants this.

INTERVENTION FIDELITY AND WRONG-ARM PROTECTION
- Daily SMS and clinician feedback can only be created for an active-phase enrolment; a database trigger enforces this, with tests.
- The wait-list arm gets nothing until a staff member deliberately starts crossover, and crossover deliveries are tagged by wave.
- Feedback events (clinician, time, text hash) make the 'twice a week' fidelity measurable offline (CONSORT 24a).

ADHERENCE AND USE (CONSORT-EHEALTH 6a-ii; the application's '>70 % genomförda moduler/svar')
- The raw, append-only, server-timestamped events (scheduled, sent, delivered, failed, missed, opened, submitted) let 'not delivered' be told apart from 'not opened' and 'not answered'.
- The system computes no adherence. Nothing is shown to participants.
- Link previews never consume a link, because a GET only appends an event.
- Expired tokens are never deleted, so the denominator survives (BL-16 lesson).

VERSION TRACEABILITY (CONSORT-EHEALTH 5-iii; CONSORT 10; SPIRIT items 2 and 31)
- Every delivery and every consent records the content release and template.
- System releases are signed tags with a dated change log.
- Changes after the freeze are Kritisk-Studie: the PI's ändringsansökan assessment, a new release, and a CONSORT-EHEALTH change note.
- The protocol version and EPM Dnr are stored per sub-study and per consent.

REGISTRATION GATE (ICMJE)
The RCT sub-study cannot open onboarding until a registry ID is recorded. Each consent stores it.

DATA QUALITY
- Server timestamps only; no client-supplied times (BL-21 lesson).
- Submissions are idempotent, one per assignment or token.
- Options are validated server-side against the instrument version.
- Window status is computed mechanically by date for the analysis.
- No silent drops of inbound messages or responses.

PROTOCOL DEVIATIONS
- Missed sends, sends after the window and failed deliveries after retries are written as Deviation rows, with an operator alert at the close of each window.
- A monthly deviation report goes to the PI.

CONSORT FLOW
Counts come from participant state transitions: registered, screened, eligible, consented, randomised per arm, received the intervention, withdrawn with level and channel, completed each timepoint.

## Security and supply chain

DEPENDENCY FOOTPRINT
- About 25–35 runtime Python packages including transitive ones: Django, psycopg, gunicorn, django-allauth[mfa] with fido2, Authlib with cryptography, argon2-cffi, PyYAML, altcha, plus a small HTTP client or stdlib urllib with timeouts.
- About 30 more in development: pytest, Playwright, mypy, ruff, hypothesis and similar.
- Compare egenvard's lockfiles, with about 901 package entries in pnpm-lock.yaml and 905 in package-lock.json. pnpm audit of the egenvard lock found 7 critical and 50 high advisories in December 2026 (BL-02).
- No npm, no JavaScript build chain, and no RSC deserialization surface. React2Shell (CVE-2025-55182, CVSS 10, unauthenticated RCE, actively exploited from December 2025) shows the RSC risk class. The 2025 npm compromises (chalk/debug on 2025-09-08; the Shai-Hulud worms in September and November 2025) show the npm ecosystem risk.
- Django is not immune: CVE-2025-64459 (SQL injection via `_connector` dictionary expansion, 'high', fixed 2025-11-05) is the kind of advisory the patch process must handle within 72 hours.

SUPPLY-CHAIN CONTROLS
- uv lockfile with hashes (pip --require-hashes semantics).
- pip-audit/OSV gate in CI that fails on high or critical.
- Renovate weekly, with security updates opened at once.
- CycloneDX SBOM attached to every signed release tag.
- Trivy scan of the images. Base images pinned by digest (python:3.14-slim on Debian 13) and rebuilt weekly.
- GitHub: branch protection with required checks, 2FA for all maintainers, signed tags, no long-lived deploy keys (pull-based deploys on the server).
- The vendored ALTCHA widget and the optional htmx file are self-hosted and pinned with SRI.

APPLICATION SECURITY BY CONSTRUCTION
- Django CSRF and autoescaping; built-in CSP (default-src 'self', no inline script); HSTS; secure, HttpOnly, SameSite cookies; Argon2 password hashing; server-side validation of every form.
- Mandatory MFA middleware for staff; re-authentication within 15 minutes before feedback sends, exports and key-file access.
- Least-privilege database roles: no superuser for the app (BL-04 class); identity data in its own schema with its own AES-256-GCM key; a separate HMAC pepper for tokens.
- Append-only, hash-chained audit with fail-closed writes.
- Trusted-proxy IP from the last X-Forwarded-For hop, for audit and rate limiting (BL-09, BL-34 lessons).
- Rate limits stored in Postgres, so they work across processes.
- 46elks webhooks: IP allowlist plus a path secret, no query-string secret in logs.
- The app binds to localhost only (BL-06); secrets in a 0600 env file outside the repository (BL-07); debug and mock routes do not exist in production builds (a settings check fails startup).

PRIVACY
- SMS text is neutral; the sender is a number; the link host is neutral (RC-10).
- The checklist page shows only the participant's own goal and fixed content. A token holder sees no phone number, name or answer history.
- A token page works for its day plus a protocol-set grace period, and can always be revoked.

ASSURANCE
- A threat model document; /security-review and an adversarial-review workflow on every Kritisk PR (playbook §6).
- An external penetration test before the pilot and again before the RCT, focused on token pages, OTP abuse, webhooks, allocation concealment and staff authorisation. The provider and cost are UNVERIFIED.
- A quarterly dependency and CVE review recorded in the change log.

TRADE-OFF ACCEPTED
Python's dynamic typing allows bug classes that TypeScript catches. Mitigated by mypy strict on all non-template code, django-stubs, high branch coverage on the dispatcher, allocation and consent modules, and hypothesis property tests.

## Operations and maintenance

ENVIRONMENTS
- dev: local, synthetic data.
- staging: Swedish IaaS, synthetic participants, 46elks dryrun or a fake, fake Idura. Used for the focus-group prototype, user acceptance testing and drills.
- production: one instance, pilot and RCT as separate sub-studies.
- A monitoring VM at a second provider.
- Deploys come only from signed tags. Each deploy runs a migration smoke test and a PITR restore point, keeps the previous image for one-step rollback, and runs a post-deploy smoke test: health, a dispatcher heartbeat within 60 seconds, and a synthetic token page render.

STACK LIFETIME PLAN (the core operational argument)
| Component | Supported until |
|---|---|
| Django 6.2 LTS | April 2030 |
| Python 3.14 | October 2030 |
| PostgreSQL 18 | about November 2030 |
| Debian 13 (security) | 2028-08-09 |
| Debian 13 (LTS) | 2030-06-30 |

Once the 6.1→6.2 step is done in May–June 2027, before the pilot, no major runtime, framework or database upgrade is needed until after project close (2030-01-01). Only security patch releases and OS updates follow. For comparison, the Egenvård stack (BL-03) needs Node and PostgreSQL major upgrades inside the study window.

DAILY AND WEEKLY OPERATIONS DURING ACTIVE INTERVENTION PERIODS
- Automatic send-completeness check at the close of each window, alerting the on-call operator by SMS and e-mail.
- The dispatcher heartbeat goes to a dead-man's switch; 3 minutes missed raises an alert.
- Weekly: backup and WAL freshness, disk use, certificate expiry, dependency alerts.
- Monthly: deviation report to the PI; audit chain verification; maintenance window at 03:00.
- Quarterly: restore drill with evidence; log review by the named reviewer (the logguppföljning procedure, adapted from docs/operations/logguppfoljning.md); DPIA and sub-processor review.
- Before each phase: PITR drill, accessibility re-test, penetration test re-test.

PATCHING SLA
- Django and Python security releases within 72 hours; critical ones within 24 hours.
- OS security updates unattended weekly, with reboots in the monthly window.
- Routine dependency updates in a monthly batch with the full regression suite.
- Security patches are Standard or Normal change class and need no ethics assessment. Only changes to participant-facing behaviour are Kritisk-Studie.

STAFFING
- One named operator plus one named deputy, for on-call during send windows.
- Realistic load: about 3 developer-days a month in 2028–2029, plus about 10 days a year for drills, penetration test re-tests and audits.
- No Claude Code session touches production (playbook §7). Production shell work follows runbooks done by named humans.

POST-PROJECT (FROM 2030-01-01) AND HANDOVER TO KLARA PSYKIATRI
- The archive package goes to the forskningshuvudman under the BG-plan. Production data are deleted only after archive receipt plus a gallringsbeslut, as a documented two-person procedure.
- Klara Psykiatri receives:
  - the repository (recommended under an open licence such as EUPL-1.2, so the controller can audit or fork it; this is the owner's decision);
  - runbooks, the architecture document, SBOMs, the threat model and the validation pack;
  - a 'how to run the next study' guide.
- Who can maintain it: any mid-level Python/Django developer or consultancy, which is a far larger Swedish pool than Elixir or Ruby. The code is small enough for one person to understand in about a week.
- Klara Psykiatri must name a technical maintainer or sign a service contract before the RCT. The application promises 'Klara Psykiatri ansvarar för att SMS-systemet hålls uppdaterat'. Klara Psykiatri AB's in-house technical capacity is UNVERIFIED, which makes this a kill-criterion item.
- Beyond 2030: the next upgrade is the Django 2028–2030 annual releases (each with 3 years of support) plus Python, PostgreSQL and Debian majors. One planned upgrade project every 2–3 years.

## Claude Code fit

FIT IS HIGH
- Python and Django are among the most heavily represented stacks in Claude's training data. Django's strong conventions (apps, models, forms, views, templates, migrations, settings) narrow the design space, which reduces variance between sessions.
- The target codebase of 8–12k lines fits comfortably in working context. Gate audits, meaning a full-repo review against the tripwires, are tractable in one Workflow run.

HOW SESSIONS WORK (playbook protocol, language-agnostic)
- One work package per branch.
- Test-first, with REQ, BL and RC IDs in test names or a `@pytest.mark.req('REQ-SCH-004')` marker.
- A traceability guard test (pytest) fails CI when a REQ marked implemented has no tagged test, or when a regulatory document changed without a history row.
- Kritisk PRs get /code-review plus /security-review and an adversarial Workflow review.
- progress.md is used for resuming work.

DETERMINISTIC VERIFICATION WITHOUT NETWORK
- A fake 46elks server as a pytest fixture: accepts sends, records them, replays delivery and inbound callbacks, and simulates timeouts to drive the 'uncertain' reconciliation path.
- A fake Idura OIDC provider with a local JWKS.
- time-machine for DST and window tests across the six transitions from 2027 to 2029.
- hypothesis property tests: there is never more than one daily send per local date; nothing is sent after withdrawal; nothing is sent outside 08:00–21:00; allocation stays balanced within each block.
- Concurrency tests that start two dispatchers against a real Postgres in CI (service container).
- Playwright for Python + axe-core for participant flows, with screenshots as UAT evidence.

BOUNDARY CHECKS CLAUDE CAN RUN ITSELF
- import-linter contracts.
- A template-context test that fails if any participant view passes a count, percentage, score or streak.
- A grep gate for the tripwires.
- A dependency deny-list (LLM SDKs, analytics, CDNs).
- A test asserting that app_rw cannot SELECT from alloc.sequence or UPDATE the audit tables.

WEAKER POINTS
- The owner works mainly in TypeScript, so reviewing Python diffs is slower at first. Mitigations: ruff with mypy strict, small PRs, a written 'Django patterns we use' guide in CLAUDE.md, and adversarial review Workflows that do not depend on the owner's fluency.
- Dynamic typing hides some errors until runtime, so coverage requirements are higher than in TypeScript.
- Django's admin and generic class-based views tempt shortcuts that leak data. CLAUDE.md forbids admin for participant models, and a test asserts it.

RESIDUAL HUMAN WORK CLAUDE CANNOT DO
Content approval, instrument licences, the sequence handover, DPAs, the ethics text sign-off, production deploys and penetration test scheduling (playbook §8).

## Participant languages

RECOMMENDATION: Swedish only for the pilot and the RCT.
- The eligibility criteria should say 'kan läsa och förstå svenska'.
- Record language at home as a demographic item, so the analysis and the report can describe who was excluded.
- Use plain Swedish (klarspråk) checked with the focus group.
- Revisit after the focus group. Young retail workers in Stockholm include many people whose first language is not Swedish, and the application's gender and equity framing makes exclusion by language a reportable limitation.

COST OF A SECOND LANGUAGE IN THIS OPTION
The code cost is small, because the system is i18n-ready from day one: all UI strings go through gettext, and content files are keyed by language. Expected effort is about 3–5 developer-days per added language: UI translation of about 150–250 strings, language selection, tests and accessibility re-checks. The real cost lies outside the code, and it is the same in every option:
1. Validated instrument versions in that language, plus licences. ISI and PSS-10 exist in several languages; turnover-intention and recovery-behaviour measures may not. Per-language availability is UNVERIFIED.
2. Translated information and consent texts, approved by EPM, each a versioned text tied to the Dnr.
3. Co-created translations of the SMS, checklist and focus-area content, frozen per phase.
4. Clinicians able to read inbound SMS and write feedback in that language. This is a hard constraint, because F6 is personal clinician feedback, and machine translation would bring AI back in (RC-06, RC-28).
5. Analysis: measurement invariance across language versions and a smaller per-language n.
Rough research-team cost: 10–25 person-days per language plus EPM review time (UNVERIFIED estimate).

IF A SECOND LANGUAGE IS WANTED
English is the cheapest candidate: validated versions are most likely to exist, and clinicians can usually work in it. Arabic, Somali, Tigrinya and similar would need right-to-left UI support (cheap in Django templates), validated instruments (uncertain) and clinicians with that language (staffing-dependent). If the focus group shows a need, pre-specify the language in the RCT ethics application rather than adding it as an amendment mid-RCT.

## Timeline

- Pilot ready by: Intermediate deliverables:
- 2027-01-29: system description ('Systembeskrivning') for the ethics applications, written from the design.
- 2027-02-26: clickable prototype for the focus group (real Django templates with fixture data on staging, sample SMS sent only to the research team's own phones).
- 2027-03-31 (milestone M1): golden path green end to end on staging.

Production-grade pilot system:
- 2027-06-30 at P50.
- 2027-08-15 at P85.
- 2027-06-01 is the earliest possible date, at P10.

A May 2027 pilot start is NOT realistic for a greenfield build. A June–August pilot is.
- RCT ready by: Code and validation:
- 2027-11-15 at P50.
- 2027-12-20 at P85.

The RCT increment covers randomisation and the sequence import, wait-list crossover, follow-ups at 3, 6 and 12 months, blinded export and full CONSORT counts, the RCT content freeze, and a second penetration test.

Recruitment start is set by the RCT ethics decision (probably under the amended law from 2027-07-01) and by trial registration, not by the system. That points to about December 2027 to February 2028.
- Effort: Pilot-ready: about 100–120 developer-days (20–24 person-weeks), with Claude Code writing most of the code and the owner deciding, reviewing and testing.

| Work item | Days |
|---|---|
| Scaffold, CI, staging, porting the ops scripts | 6–8 |
| Staff authentication, MFA, roles, audit | 8–10 |
| Content as code, instruments, consent texts | 8–10 |
| Public pages, OTP, abuse protection | 4–5 |
| Consent with Idura, OTP fallback and minors | 8–10 |
| Screening and eligibility, baseline | 3–4 |
| Outbox, dispatcher, webhooks, reconciliation, DST | 10–12 |
| Token pages and checklist | 5–6 |
| Clinician console | 8–10 |
| Withdrawal | 3 |
| Export (pilot) | 5–6 |
| Monitoring | 3–4 |
| Accessibility and end-to-end tests | 5 |
| Validation pack, threat model, runbooks | 8–10 |
| Penetration test and UAT fixes | 5–8 |

RCT increment: about 30–35 days.

Operations:
- about 3 days a month in 2028–2029, plus about 10 days a year for drills and audits;
- about 5–10 days to prepare the handover in late 2029.

External work: two penetration tests (about 5–10 consultant-days each; cost UNVERIFIED) and an accessibility review (about 3–5 days).

Research team: about 15–25 days for content, instrument licences, UAT and the sequence.
- Assumptions: Developer and decisions:
- The owner is available at about 0.8 FTE or more from 2027-01-04 to 2027-06-30.
- Klara Psykiatri and the owner accept Python/Django in writing by 2027-01-31.
- The controller and processor allocation is decided by 2027-02-15.

Agreements and ethics:
- DPAs with 46elks, Idura and the host are signed by 2027-04-30.
- The pilot ethics application is submitted in February or March 2027 and decided within about 60 days (EPM's average for new applications was 36 days in 2024; the statutory limit is 60 days).
- The sponsor's MDR qualification memo concludes the intervention is not MDSW (otherwise RC-27 stops the plan).

Content:
- Validated Swedish instrument versions and licences are supplied by 2027-03-31.
- Co-created content is frozen for the pilot by 2027-05-15.

Development process:
- No real participant data before go-live.
- No scope beyond F1–F15.
- Claude Code sessions follow the playbook protocol.

## Risks

- Schedule: a greenfield build misses a May–June 2027 pilot start. The P50 is 2027-06-30 and the P85 is 2027-08-15. → Tell the PI now that the pilot should be planned for late June to August 2027. Build in strict MVP order (golden path first). Check the M1 kill criterion on 2027-03-31. Keep a fallback: a remediated Egenvård, or a minimal manual pilot, can still be chosen until M1 without lost ethics work, because the system description describes behaviours, not code.
- The owner's limited Python fluency weakens review of Claude-written code, so defects reach production. → mypy strict, ruff and import-linter; small PRs; adversarial review Workflows on every Kritisk PR; an external penetration test before each phase; a 'Django patterns we use' section in CLAUDE.md; pairing review with a Python-literate consultant for the dispatcher, allocation and consent modules (about 3–5 days).
- Klara Psykiatri cannot maintain a Python system after the project, which breaks the application's promise. → Get written acceptance by 2027-01-31 (kill criterion K1). Use a boring, mainstream stack, a small codebase and a complete runbook set. Recommend an open licence, so the controller or any Python consultancy can take over. Require a named maintainer or service contract before the RCT.
- Duplicate or missed daily SMS. A missed send is a protocol deviation; a duplicate harms the participant experience. → Unique materialisation keys; SKIP LOCKED claims; the 'uncertain' state reconciled against 46elks history before any resend; at most one resend inside the window; 'missed' plus a Deviation row, never a late send; a completeness check at each window close; property tests and two-dispatcher concurrency tests; drills on staging with the fake 46elks.
- Wrong-arm exposure: feedback or daily SMS reaches a wait-list participant before crossover. → A database trigger lets these messages through only for enrolments in an active phase; the confirmation screen shows arm and phase; tests carry the RC-24 ID; the monthly deviation report covers it.
- Allocation concealment is breached through database access or a UI leak. → Separate alloc schema with access only through a SECURITY DEFINER function; app_rw has no SELECT (tested); superuser access is limited to an operator with no role in enrolment, and those sessions are logged; the sequence import is checksum-verified by a second person; the allocation is revealed only after the baseline.
- Identity assurance at consent fails for 16–17-year-olds without their own BankID, which blocks enrolment of minors. → An SMS-OTP path plus a researcher's verification call, described in the ethics application; a configurable consent policy per sub-study; guardian path through each guardian's own BankID; the PI decides whether minors are included in the pilot at all.
- Sub-processor agreements: the 46elks DPA (no reply since 2026-03-09, BL-39), 46elks's self-described controller role for traffic data, and Idura's data location. → Escalate now. Keep Sinch or Link Mobility as a second SMS provider behind an adapter interface. Keep the OTP-only consent path if Idura is late. Record the decisions in the DPIA.
- MDR qualification: the sponsor's memo, Läkemedelsverket or an ethics reviewer considers the CBT-I-derived content and the ISI primary outcome medical in purpose. In greenfield there is no separate platform layer to fall back on. → Treat RC-27 as a stop condition. Sign the sponsor's qualification memo before the first ethics application. Use wellbeing and recovery-habit framing in all copy, ads and the registry entry. Keep function-level evidence (import-linter, tests, gate audits) in the memo annex. Consider an informal question to Läkemedelsverket based on the existing letter template.
- The ethics system description drifts from the implementation. → The description is a versioned document in the repository, covering behaviours (F1–F15) and data flows only. It is re-checked at every gate. Any participant-facing change is Kritisk-Studie and needs the PI's RC-26 assessment and a new release tag.
- Validated instruments are late, or licences block use (ISI is copyrighted). → Treat the instruments as content files with licence fields. The build uses placeholders; the freeze needs the licensed text. The PI owns the licences, with a deadline of 2027-03-31.
- Single-person dependency for operations during send windows over three years. → A named operator and deputy; runbooks; external heartbeats; alert fan-out; Klara Psykiatri service contract; a quarterly drill rotation that includes the deputy.
- Dependency or framework vulnerabilities during the trial, for example another Django 'high' like CVE-2025-64459. → 72-hour patch SLA; pip-audit gate; Renovate; a small dependency set; no use of `**kwargs` dictionary expansion from request data into ORM calls (a ruff/semgrep rule); WAF-like limits in Caddy.
- Django 6.2 LTS slips past May 2027. → Go live on 6.1 (still security-supported) and move to 6.2.x in a planned Standard-class change before the RCT freeze. That is a minor feature step with deprecation warnings already resolved in 6.1.
- Building a second system next to Egenvård and journalsystem splits the owner's attention and makes long-term maintenance costlier. → Keep scope strictly to F1–F15. Share process artefacts (playbook, change classes, ops scripts) across the repositories. After the RCT, decide whether the study system's minimal patterns should feed back into Egenvård, or the reverse.

## Strongest counterargument

Greenfield is the riskiest bet on the one constraint that cannot move: a production-grade system for a pilot planned in May–August 2027, six months from today.

The grant application tells the funder that the system was developed with Klara Psykiatri, that a 'färdig och säker it-infrastruktur' exists, and that 'Interna tester har verifierat stabiliteten'. Greenfield throws that work away. One developer then rebuilds from zero, in a language that developer does not mainly use, with no production track record, and has to produce a validation pack from scratch.

Egenvård's 40 baseline defects are known and bounded, and each has a mapped work package. Greenfield's defects are unknown. Rewriting means rediscovering the edge cases the existing code already encodes: STOPP, link previews, the stuck-send recovery reconciled against 46elks, consent versioning.

The language switch also gives up:
- the owner's fluency;
- verbatim reuse of hardened TypeScript from journalsystem (request-ip.ts, idura.ts, utlatande-otp, the 46elks route);
- a single toolchain across the owner's three products.

It also adds a third codebase to keep alive for three years.

Commercially, Egenvård gains no reference study and no research-segment proof point, although that segment is the stated mission of Egenvård.

Institutionally, KI already offers REDCap for consent, questionnaires and randomisation. A purpose-built system duplicates part of what the research environment already supports, and that duplication may draw questions from the controller.

Finally, the clean-MDR argument cuts both ways. A system built for one intervention cannot claim to be a neutral courier. Läkemedelsverket's point #3 (context can qualify a data-collection tool) applies to it directly.

My answer:
- Most of the study-specific functionality is missing from Egenvård too: randomisation, recurring per-participant scheduling, the daily checklist, storage of inbound SMS, an uncapped review queue, research consent, item-coded long-format export, and per-delivery content versions. So remediation is also largely new code, written on a superuser-RLS, 900-package base that additionally has to switch off or justify the journal, AI, branching and progress features.
- Greenfield buys a stack that outlives the trial without major upgrades.
- The schedule risk is real. It is mitigated only by planning the pilot for late June to August and by enforcing the M1 kill criterion.

## Kill criteria

- K1 (2027-01-31). If Klara Psykiatri (named post-project maintainer) and the owner do not accept Python/Django in writing, switch to the same greenfield architecture in TypeScript (Hono + Kysely + pg-boss on Node 26, then Node 27 LTS), or to remediated Egenvård.
- K2 (2027-01-31). If the owner cannot commit about 0.8 FTE or more from January to June 2027, abandon greenfield. The effort does not fit in less time.
- K3 (2027-02-15). If the PI and the forskningshuvudman need the pilot live before 2027-06-01 (for example because the ethics timing or the funder requires it), greenfield cannot meet that date at P50, so choose the fallback option.
- K4 (2027-03-31, milestone M1). If the golden path does not pass in CI and on staging, abandon greenfield and fall back. The golden path runs: interest registration → OTP → consent (SMS-OTP path) → screening → human eligibility decision → baseline → 28 daily sends materialised and dispatched to the fake 46elks, including a DST date → checklist submit → review queue → clinician feedback send → STOPP withdrawal that cancels all sends. The system description remains usable after a fallback.
- K5 (any time). If the sponsor's MDR qualification concludes that the intervention is MDSW (RC-27), stop. Reassess the whole plan under MDR Art. 82 and lag 2021:600 tillstånd. That would need an IEC 62304 / ISO 14971 / ISO 13485-grade lifecycle, which none of the current options provides.
- K6 (2027-05-31). If the external penetration test finds high or critical issues that cannot be fixed and re-tested within 3 weeks, delay the pilot. If the delay goes beyond 2027-08-31, fall back.
- K7 (2027-04-30). If neither the 46elks DPA nor a DPA with an alternative EU SMS provider is signed, do not go live with real participants on any option.
- K8 (2027-09-30, before the RCT freeze). If the pilot showed more than 2 missed send windows per 100 scheduled sends that were attributable to the system, or any send after withdrawal, freeze the RCT build until the root cause is fixed and re-validated. If that cannot be done by 2027-11-30, reconsider.

## Verified facts

- [verified] Django 6.2 LTS is scheduled for April 2027, with end of mainstream support in December 2027 and end of extended (security) support in April 2030. The release notes promise security updates for at least three years. — djangoproject.com download roadmap and 6.2 release notes (search extracts; direct fetch blocked)
- [verified] Django moves to an annual release cycle from January 2028 (DEP 20). Every release gets 3 years of support, the LTS label is retired, and the 5.2 LTS and 6.2 LTS commitments stand. — djangoproject.com/weblog/2026/aug/10/annual-release-cycle; DEP 0020 (search extracts)
- [verified] Django 5.2 LTS support ends in April 2028. — djangoproject.com download page (search extract)
- [unverified] Django 6.1 security-support end date — not found
- [verified] Django 6.0 (2025-12-03) added built-in Content Security Policy support (SECURE_CSP) and a Tasks framework. Its built-in task backends are for development and testing only, and Django ships no worker. — docs.djangoproject.com/en/6.0/releases/6.0 (search extracts)
- [verified] Python 3.14 was released 2025-10-07, with end of life scheduled for 2030-10. Python 3.13's end of life is 2029-10. — devguide.python.org/versions, PEP 745, PEP 719 (search extracts)
- [verified] PostgreSQL supports each major version for 5 years. PostgreSQL 18's end of life is about November 2030 (Azure lists 14 November 2030). — postgresql.org versioning policy; Microsoft Azure version policy; Instaclustr (search extracts)
- [verified] .NET 10 LTS (released 2025-11-11) is supported until 2028-11-14. STS releases now get 24 months of support. — dotnet.microsoft.com/platform/support/policy; devblogs.microsoft.com (search extracts)
- [unverified] .NET 12 LTS release and end-of-support dates — not found in search
- [verified] Node.js moves to one major release per year from Node 27. Node 26 (April 2026) is the last release under the old model and reaches end of life in April 2029. Node 27 becomes LTS in October 2027 and reaches end of life in April 2030. — nodejs.org/en/blog/announcements/evolving-the-nodejs-release-schedule; socket.dev (search extracts)
- [unverified] Node 24 end of life is April 2028. — general knowledge only
- [verified] Rails 8.1 gets security fixes until 2027-10-10 (bug fixes ended 2026-10-10). Rails 8.0 security support ended 2026-11-07. — rubyonrails.org/2025/10/29/new-rails-releases-and-end-of-support-announcement (search extract)
- [verified] Each major Go release is supported until two newer major releases exist. Go 1.27 was released on 19 August 2026. — go.dev/doc/devel/release; endoflife.date/go (secondary, for the date)
- [verified] Go 1.25 added http.CrossOriginProtection (Sec-Fetch-Site/Origin-based CSRF protection). Commentators say it should not be the only CSRF defence. — go.dev/src/net/http/csrf.go; alexedwards.net/blog/preventing-csrf-in-go (search extracts)
- [verified] River is a Postgres-backed Go job queue with unique and periodic jobs. — pkg.go.dev/github.com/riverqueue/river (search extract)
- [verified] Phoenix 1.8.0 was released on 2025-08-05. Oban v2.24 allows a separate time zone per cron entry and has unique-job options. — phoenixframework.org/blog/phoenix-1-8-released; oban.hexdocs.pm/changelog (search extracts)
- [unverified] Erlang/OTP and Elixir security support windows — not checked
- [verified] Hono has zero dependencies, uses only Web Standards, and runs on Node.js through an adapter. — hono.dev/docs (search extract)
- [verified] CVE-2025-55182 (React2Shell) is a CVSS 10.0 unauthenticated RCE in React Server Components, disclosed 2025-12-03 and actively exploited. The Next.js advisory CVE-2025-66478 was merged into it as a duplicate. — rapid7.com, react2shell.com, offsec.com (search extracts)
- [unverified] CVE-2025-29927 is a Next.js middleware authorisation bypass from March 2025 (CVSS about 9.1). — background knowledge; not returned by the search
- [verified] Django CVE-2025-64459, a potential SQL injection through dictionary expansion of the `_connector` argument in QuerySet and Q, is rated 'high' by Django and was fixed in 5.2.8, 5.1.14 and 4.2.26 on 2025-11-05. — djangoproject.com/weblog/2025/nov/05/security-releases; nvd.nist.gov (search extracts)
- [verified] npm supply-chain incidents in 2025: the chalk/debug maintainer compromise (2025-09-08, at least 18 packages), the Shai-Hulud self-propagating worm (from 2025-09-14), and Shai-Hulud 2.0 (November 2025, more than 25,000 repositories). — sonatype.com, bleepingcomputer.com, wiz.io (search extracts)
- [verified] Egenvård's pnpm-lock.yaml has about 901 package entries and package-lock.json about 905. Egenvård has about 49,210 lines of TS/TSX under src/ and 108 API route files. — local count in /home/user/egenvard (2026-12-09)
- [verified] The journalsystem backup, PITR and alert bash scripts total about 1,573 lines (backup, basebackup, pitr-restore, cron-watchdog, wal-cleanup, wal-archive, wal-restore, alert.sh). — local wc in /home/user/journalsystem
- [verified] KI's REDCap FAQ allows Twilio for SMS only if the Request Inspector is turned off and the whole survey is not run through Twilio. — staff.ki.se/research-support/research-data-management/redcap/frequently-asked-questions-about-redcap (search extract)
- [verified] Idura is the 2025 rename of Criipto, a Danish eID broker, now owned by Stø (formerly BankID BankAxept). It offers eID login (Verify, OIDC) and eID signatures. Its SDK packages keep the @criipto names. — securityworldmarket.com, stoe.no, docs.idura.app (search extracts)
- [unverified] Where Idura processes data, and whether it supports signing free text with Swedish BankID — not found
- [verified] 46elks says it is a registered Swedish telecom operator under LEK 2022:482 with servers in Sweden. It offers a DPA on request, and its privacy policy tells customers to list 46elks as a data controller. A third-party register also mentions Belgium as a processing location. — 46elks.com/privacy-policy, 46elks.com/gdpr, eualternative.eu (search extracts)
- [verified] The 46elks SMS API supports whendelivered (a POST on every status change) and dryrun=yes (validates without sending and returns estimated_cost). — 46elks.com/docs/sms-delivery-reports; 46elks.com/docs (search extracts)
- [unverified] 46elks offers a spending cap per account — not checked
- [verified] Safespring is a Swedish IaaS/PaaS provider (OpenStack compute, Ceph S3) and SUNET's cloud provider for the Swedish academic sector, with data halls in Sweden. — safespring.com; SUNET and Indico CERN material (search extracts, partly 2020–2022)
- [unverified] Whether Safespring S3 supports Object Lock — not checked
- [verified] Debian 13 trixie gets regular security support until 2028-08-09 and LTS until 2030-06-30. Ubuntu 24.04 standard security maintenance runs to May 2029. — debian.org/releases/trixie; ubuntu.com/about/release-cycle (search extracts)
- [verified] pgBackRest was reported archived or unmaintained in April 2026, then resumed with a coalition of sponsors around May 2026. — postgresql.org mailing-list thread; percona.com blog (search extracts)
- [verified] django-allauth MFA supports TOTP, WebAuthn (passkeys) and recovery codes. No built-in setting to force MFA enrolment was found, so enforcement needs our own middleware. — docs.allauth.org and django-allauth.readthedocs.io (search extracts)
- [unverified] The Authlib Django client checks the id_token signature against the provider's JWKS and validates iss, aud, exp and nonce. — third-party tutorial only (mojoauth); official docs not seen
- [verified] ALTCHA is self-hosted proof-of-work with a zero-dependency Python library. The vendor says it uses no cookies or fingerprinting. — pypi.org/project/altcha; github.com/altcha-org/altcha (vendor claims)
- [verified] import-linter offers forbidden, layers and independence contracts for Python import architecture. — import-linter.readthedocs.io (search extract)
- [verified] Swedish BankID rules for minors vary by bank. For example, Handelsbanken says a child under 16 cannot order a new Mobilt BankID in the app, and SEB requires a guardian who is a customer for children over 11. — handelsbanken.se, seb.se, swedbank.se (search extracts)
- [verified] Etikprövningsmyndigheten's average handling time for new applications was 36 days in 2024. The statutory limit is 60 days. — regeringen.se consultation report on Etikprövningsmyndigheten (search extract)
- [verified] Stockholm DST transitions fall at 02:00/03:00 local time on 2027-03-28, 2027-10-31, 2028-03-26, 2028-10-29, 2029-03-25 and 2029-10-28, all outside the proposed 08:00–21:00 send window. — computed locally with Python zoneinfo Europe/Stockholm
- [verified] Läkemedelsverket's reply says that collecting and showing individual answers 'utan att på något sätt behandla denna data' can be a decisive circumstance (avgörande omständighet). Point #3: context can qualify an otherwise general data-collection tool. Point #6: follow quality-management, lifecycle and risk standards even for a non-device. — /home/user/journalsystem/docs/läkemedelsverket-correspondance.md lines 231–240
- [verified] Klara Psykiatri AB is listed at Pipersgatan 6, Stockholm (business directory). — eniro.se (search extract)
- [unverified] Klara Psykiatri AB's in-house technical staff, language skills and capacity to maintain the system — no source
- [unverified] Region Stockholm's archive delivery format for research data under BG-plan Forskningsverksamhet v2.0 — not checked
- [verified] Hosts that could not be fetched from this session: www.djangoproject.com, devguide.python.org and www.postgresql.org (plus riksdagen.se, lagen.nu, eur-lex.europa.eu and health.ec.europa.eu per the digests). These must be allowed in the session's network settings before facts are quoted in ethics or DPIA documents. — WebFetch ENOTFOUND in this session
