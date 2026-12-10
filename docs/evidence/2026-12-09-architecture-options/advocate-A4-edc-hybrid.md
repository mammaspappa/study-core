<!-- Planning evidence, architecture options review 2026-12-09. Snapshot; not maintained. -->

# Advocate case — A4-edc-hybrid

**Option.** A4 — Research-EDC hybrid. An institution-hosted REDCap holds the pseudonymised research record: screening, eligibility decision, baseline, randomisation, follow-ups, withdrawal, referral and export. A small purpose-built service, "Kurir", is run by Klara Psykiatri as processor. It holds identity, the key file, consent with BankID or OTP, 46elks SMS, the daily checklist, clinician feedback and inbound SMS. Kurir is written in Python 3.14 / Django LTS with PostgreSQL 18. TypeScript is the fallback language.

**Summary.** The idea is to split the study system along its regulatory and operational fault line. Each half then sits where it is cheapest to make it trustworthy.

1. REDCap holds every regulated trial-integrity function: the questionnaires, concealed randomisation, research-data audit, codebook/ODM export and archive format. Statisticians, monitors and EPM reviewers already know it. The institution hosts, patches, backs up and validates it at no licence cost.
   - The preferred instance is Karolinska Universitetssjukhuset's Region Stockholm REDCap. Its own rules (no personnummer/e-mail; kodnyckel kept outside REDCap) match this design exactly.
   - redcap.ki.se is used if KI is the forskningshuvudman.
2. Kurir carries only what REDCap cannot or must not do here:
   - BankID identity. KI's own guide says REDCap is not BankID-compatible.
   - Identifiers and the key file, which Karolinska forbids in REDCap.
   - EU SMS. REDCap's native SMS is Twilio/Mosio, both US companies, so it is not used.
   - The 28-day daily checklist with 256-bit tokens, clinician click-to-send feedback, inbound SMS, and the complete review queue.
3. Kurir is the single send authority. REDCap sends nothing: ASIs, reminders, Alerts and Twilio/Mosio are all disabled by design rule and by lint.
4. Kurir contains no scoring, branching, aggregation or AI code at all. Under Läkemedelsverket's "utan att på något sätt behandla denna data" test, the absence of the capability is the strongest evidence available.
5. Language: Python/Django is chosen over the existing TypeScript/Next.js because:
   - one Django LTS line covers the RCT through project close (6.2 LTS, April 2027 → April 2030);
   - the supply chain is about 15 direct dependencies, versus a Next.js tree with 3 critical and 25 high advisories (BL-02);
   - the built-in admin, auth, CSRF and migrations reduce custom staff-UI code;
   - the research team's data people read Python and PyCap.
6. Reuse from Egenvård/journalsystem is conceptual: about 2.4k lines of TypeScript re-expressed, with the BL register as the regression spec. The bash ops scripts and process scaffolding are reused nearly verbatim.
7. Timeline: system pilot-ready by 2027-05-31 and RCT-ready by 2027-11-30, for about 22–27 person-weeks.
8. The main weaknesses:
   - two systems and two processor chains;
   - an institutional dependency on API and Data Entry Trigger (DET) connectivity;
   - REDCap survey pages that do not fully meet WCAG 2.1 AA.

Each weakness has a dated kill criterion.

## Languages and stack

| Component | Choice | Alternatives compared | Why |
|---|---|---|---|
| Research data capture, randomisation, follow-up questionnaires, research audit, export/archive format | REDCap, institution-hosted (PHP 8 / MySQL-MariaDB, LTS track). Preferred: Karolinska Universitetssjukhuset's Region Stockholm instance if Region Stockholm/SLSO is forskningshuvudman; otherwise redcap.ki.se. Two projects: AFA-PILOT (single arm) and AFA-RCT (randomisation model with blinded allocation code). | Castor EDC (NL SaaS: EDC+ePRO+eConsent+randomisation, quote-priced; EU hosting region UNVERIFIED). Viedoc (Uppsala SaaS; ePRO and randomisation are priced add-ons; BankID eConsent UNVERIFIED). OpenClinica (Java; self-host or SaaS). LimeSurvey (PHP; no randomisation module or GCP audit). Building all forms, randomisation and export inside Kurir (more custom regulated code). REDCap Cloud/nPhase (commercial; adds a sub-processor). | There is zero hosting/patching/backup burden on the project, and no licence cost at institutional instances (KI/Karolinska fee terms UNVERIFIED). The randomisation module separates Setup, Dashboard and Randomize rights, and in v15+ offers blinded allocation and real-time-trigger randomisation. Production changes are logged, e-Consent 2.0 versioning is available, and MLM supports participant languages. The CDISC ODM/data-dictionary codebook suits archiving. Statisticians, monitors and EPM reviewers already know it, which keeps the ethics system description stable early. |
| Kurir application (identity, consent, SMS scheduling and dispatch, checklist, clinician queue and feedback, inbound SMS, key file, audit, export) | Python 3.14 + Django. The pilot release runs on 5.2 LTS (supported to April 2028). The RCT release runs on 6.2 LTS (April 2027 → April 2030), upgraded between pilot and RCT at the natural content-freeze boundary. Only patch releases are applied during RCT intervention windows. Type-checked with mypy --strict and django-stubs, linted with ruff. | (a) TypeScript on Node 24/26 LTS with Fastify or Hono plus Kysely and server templates, not Next.js. This allows a literal port of ~2.4k lines from egenvard/journalsystem and uses the owner's current skill, but brings an npm supply chain and two Node majors in the window (24 EOL 2028-04-30, 26 EOL April 2029). (b) Go with stdlib net/http, html/template, pgx and sqlc. This has the smallest dependency surface and a single binary, but every staff-UI, auth and admin screen is hand-built, yearly toolchain upgrades are needed, and the hiring pool is thinner. (c) C#/.NET 10 LTS or Kotlin/Spring Boot. Familiar to Region IT, but heavy for a service of about 6–8k LOC. (d) A PHP REDCap External Module. One system, but KI does not support EMs, Karolinska forbids the identifiers SMS needs, and the institution would control the release cadence. (e) Elixir/Phoenix. Excellent schedulers, but a very small maintainer pool for Klara Psykiatri. | One LTS line spans RCT recruitment, intervention and follow-up until project close. Django's security team and release process are mature. Built-in auth, CSRF protection, auto-escaping templates, migrations and an admin cut custom staff code. There are about 15 direct dependencies. Python is readable by the data manager/statistician and matches the REDCap tooling (PyCap). Claude Code is very strong in Python/Django. Switch condition: if the named post-project maintainer at Klara Psykiatri will only maintain TypeScript, choose (a) and keep the same architecture. |
| Participant-facing pages (study info, interest registration, consent, daily checklist, withdrawal, redirect to REDCap surveys) | Server-rendered Django templates in plain semantic HTML with self-hosted CSS. They work without JavaScript, with at most a few lines of progressive-enhancement JS. CSP is default-src 'self'. There are no fonts, CDN, analytics or reCAPTCHA. | React/Next.js (Egenvård today), HTMX-heavy pages, a native app, REDCap public surveys for registration (these use Google reCAPTCHA for bot protection). | WCAG 2.1 AA is easiest with native form controls. Pages are tiny for cheap phones and low data plans. There is no third-party request, which satisfies the F1 no-trackers rule and RC-25. Nothing on the page is computed from responses except the factual 'Dag N av 28' (RC-02). |
| Staff UI (review queue, feedback composer, enrolment and withdrawal, maturity assessment, content versions) | Django templates plus self-hosted HTMX for the queue and composer. Django admin is restricted to the data manager for back-office tables: content versions, phases, users. | React SPA; doing the staff work only inside REDCap (REDCap cannot send 46elks SMS or show inbound SMS); a commercial helpdesk tool (adds a sub-processor). | This is the least custom code. Clinicians get one chronological queue of all incoming data, with deep links into REDCap for questionnaire answers so the data is not duplicated. |
| Kurir database | PostgreSQL 18 (community support to about Nov 2030; UNVERIFIED, from the 5-year policy). Uses append-only audit tables guarded by triggers, SELECT … FOR UPDATE SKIP LOCKED for dispatch, and field-level AES-256-GCM via the 'cryptography' library plus an HMAC blind index for phone. | PG 17 (EOL about 2029), MySQL/MariaDB (matches REDCap, but weaker triggers and RLS), SQLite (no concurrent worker safety), managed DBaaS (adds a sub-processor). | One version covers the whole project. It has the mature primitives needed for exactly-once-ish claiming and immutable audit, and the journalsystem PITR tooling targets Postgres. |
| Scheduling and dispatch | An own outbox table, filled at enrolment and on time-change in one transaction. Each participant has 28 daily rows computed with zoneinfo 'Europe/Stockholm' (DST-safe) under a quiet-hours guard. One dispatcher process (a Django management command under systemd) claims rows with SKIP LOCKED and carries an idempotency key unique(participant, kind, local_date). 46elks is called with a 10 s timeout. The dispatcher writes a heartbeat row on every loop. | Celery + Redis (extra infrastructure and failure modes), procrastinate (Postgres queue library), the Django 6 Tasks API with the django-tasks DB backend, pg-boss (Node; Egenvård's current choice, which runs inside every web process — BL-12). | There are fewer moving parts to explain to a monitor. One process means no duplicate workers. An outcome that is unknown after a timeout becomes 'unknown' and is never re-sent blindly; it goes to reconciliation and an operator decision. A missed send is detectable within minutes, which matters because it is a protocol deviation. |
| Participant identity and consent | Idura (formerly Criipto) OIDC for Swedish BankID, via Authlib with PKCE, nonce and JWKS id_token verification. SMS OTP via 46elks for phone verification and as a protocol-approved fallback, combined with an RA verification call. Consent PDFs are rendered with WeasyPrint; the PDF SHA-256 and document-version hash are stored. Optionally, Idura Signatures for BankID-signed consent (cost UNVERIFIED). | REDCap e-Consent 2.0 (good versioning and PDF snapshots, but REDCap is not BankID-compatible per KI's own guide, and Karolinska forbids identifiers); Freja eID; Signicat; paper consent; GrandID. | EPM requires that the method confirms the right person consented after receiving the information. BankID gives verified identity and date of birth, so the 16–17 age rule can be applied to verified age. Keeping identity in Kurir keeps REDCap pseudonymised. |
| Staff authentication and MFA | Kurir: BankID via Idura as the primary staff login (counts as MFA), with WebAuthn passkeys or django-otp TOTP as fallback, all mandatory. REDCap: the institution's login and 2FA (Karolinska: password + 2FA; KI: KI-ID/eduID SSO). | Password + optional TOTP (Egenvård today: MFA optional, BL-10); SITHS card (Karolinska deliberately avoids it so external users can log in); a separate IdP (Keycloak). | MFA is mandatory with phishing-resistant options, and Klara Psykiatri and CPF staff can use their own BankID without an institutional account in Kurir. |
| SMS provider | 46elks (Swedish; servers reportedly in Sweden), with a numeric Swedish sender so STOPP replies work, delivery receipts via whendelivered, and an inbound webhook protected by IP allowlist plus a secret. | REDCap-native Twilio or Mosio (US companies; Mosio is one-way so it cannot receive STOPP; third-country transfer analysis needed); Sinch; GatewayAPI (DK). | EU and Swedish, already budgeted, and the team already has a working integration pattern (journalsystem delivery webhook). Total volume is about 11–12k messages over pilot, RCT and crossover. That is a planning estimate; the unit price is UNVERIFIED, and the total looks within the 25k SEK SMS budget. |
| Hosting and deployment | Two VMs at Swedish IaaS providers (to be named; closes BL-40). VM1 runs Kurir web, the dispatcher and PostgreSQL behind Caddy, with only 443 exposed and no published DB/app ports. VM2 is at a second provider or zone and holds the backup repository, the external monitor and the alert sender. Deployment uses Docker Compose with digest-pinned images, or plain systemd. Pilot and RCT run as separate production instances with separate keys, for a clean phase freeze. | Kubernetes (overkill for one service); Region Stockholm on-prem (procurement time unknown); US-owned EU regions such as Azure Sweden Central (CLOUD Act questions in the DPIA). | It is small, explainable in the DPIA and the ethics annex, and Klara Psykiatri can run it with a part-time operator. |
| Backups and PITR | pgBackRest with an encrypted repository and continuous WAL archiving to VM2 plus S3-compatible Swedish object storage, a weekly full backup, a quarterly restore drill and a documented RPO under 5 min. The journalsystem cron-watchdog and alert.sh patterns are kept for heartbeat and failure alerting. | Porting journalsystem's pg_dump + basebackup + encrypted WAL bash chain (proven, but more scripts to own); WAL-G; Barman. | A single mature tool does full/differential backups, WAL and PITR with built-in encryption. It fixes the BL-26 class of defects by construction. |
| Monitoring and alerting | Self-hosted on VM2: an external HTTPS check, a dispatcher-heartbeat check, a 'sends due before now−15 min are all submitted or terminal' check, a 'delivery receipts for today' check, a disk/backup-age check, and a REDCap-API reachability check. Alerts go by 46elks SMS and e-mail to the on-call person. Application logs contain no participant data. | SaaS uptime and APM (Better Stack, Datadog — US sub-processors); Prometheus + Alertmanager (heavier); none (today, BL-27). | A missed daily send is a protocol deviation and must page someone, without adding a third-country sub-processor. |
| REDCap configuration-as-code and integration glue | The REDCap data dictionary CSV, MLM translation files and allocation-table template are generated and kept in git. A Python 'redcap-lint' run in CI and nightly in Kurir compares live metadata (via the API) with the tagged dictionary. It fails on calculated fields or @CALCTEXT in study instruments, on branching that reads symptom items, on identifier-flagged fields in the Karolinska project, and on drift from the frozen version. Kurir's REDCap client is a thin requests/httpx wrapper (or PyCap). | Clicking everything in the Online Designer with no versioned source; REDCap project XML only. | This makes content freeze (F13) and the MDR rules (RC-04/05) checkable by machine on the REDCap side, which is where the platform cannot police itself. |
| Offline analysis and export | Statistician-side R or Stata on pseudonymised exports: the REDCap CSV/ODM plus Kurir's long-format event CSV with a codebook. Scoring and adherence are computed offline only. | In-system dashboards (forbidden on the participant side; not needed on the staff side). | RC-04 (raw storage, offline scoring) and F12 (adherence derived offline from raw events). |
| CI and supply-chain tooling | GitHub Actions (code only, never participant data). Dependencies are locked with hashes (uv lock or pip --require-hashes) and scanned with pip-audit and OSV-Scanner. Renovate runs weekly. A CycloneDX SBOM is produced per release. The container base image (Debian slim) is rebuilt weekly. Release tags are signed and images pinned by digest. Playwright (Python) with axe-core covers accessibility. | Self-hosted Forgejo/GitLab CI (more ops); Dependabot only. | This gives an auditable supply chain and matches the journalsystem practice (a required audit gate, unlike Egenvård's '|| true'). |

## Architecture

PRINCIPLE: two systems, one boundary, one send authority. Identity lives only in Kurir and research data only in REDCap; the two are linked by a random study_id.

1. REDCAP: the research system of record, pseudonymised.
   - Instance:
     - If the forskningshuvudman/controller is Region Stockholm (via SLSO), use the Karolinska/Region Stockholm instance. It is the same legal entity, so no PuB is needed. Its policy (no personnummer or e-mail; kodnyckel outside REDCap) is satisfied by design.
     - If KI is the controller, use redcap.ki.se.
   - AFA-PILOT project:
     - Events: baseline and 4-week (plus later points if the protocol says so); single arm.
   - AFA-RCT project:
     - Events: baseline, 4w, 3m, 6m and 12m.
     - Randomisation model: stratified and blocked, with the allocation table generated by the independent statistician and uploaded with Setup rights by the statistician only. RAs hold Randomize rights only; nobody in the team except the statistician holds Dashboard rights.
     - Blinded allocation code (A/B) in a text field.
     - Optional real-time trigger when consent is attested, the human eligibility decision is 'yes' and baseline is complete.
   - Instruments:
     - consent_attestation (version id, timestamp, method, age band, maturity-assessment outcome; no names)
     - screening (survey)
     - eligibility_decision (staff form, human)
     - baseline (survey)
     - followup_4w, followup_3m, followup_6m, followup_12m (surveys): ISI, PSS-10, turnover intention, sickness absence, recovery behaviours, demographics incl. sex/gender; validated Swedish versions; stable item codes
     - daily_checklist (repeating, API-imported, read-only)
     - withdrawal (date, channel, scope)
     - referral_record
     - serious_deterioration_log
     - protocol_deviation
     - erasure_request
   - Forbidden by design rule and by redcap-lint:
     - ASIs and their reminders, Alerts & Notifications, Twilio/Mosio
     - public survey links with reCAPTCHA
     - calculated fields, @CALCTEXT or piped scores in study instruments
     - branching on symptom items
     - any participant-facing computed text
   - Survey design for mobile: one question per page or simple radio layout, enhanced radio buttons, no matrix grids.

2. KURIR: Python/Django + PostgreSQL 18 behind Caddy; Klara Psykiatri is processor.
   - Data stores:
     - identity: phone (AES-256-GCM + HMAC index); BankID name/personnummer/DOB (encrypted)
     - key table study_id ↔ identity (the key file)
     - phases: ethics Dnr, approval date, protocol version, information-document version, trial-registry ID (gates RC-14 and RC-23)
     - document_versions (immutable, hashed)
     - consent_events and maturity_assessments
     - interest registrations and OTP challenges
     - schedule and outbox (send rows)
     - access tokens (SHA-256 of 256-bit base64url tokens, linked to the send row and day index, explicit validity window)
     - inbound_sms (encrypted), delivery_receipts, checklist_submissions (append-only, item codes, content_version_id, server timestamps), open events (raw, with user-agent class)
     - review_items and feedback_messages (named clinician, encrypted text, messageSha256, provider id, delivery state)
     - withdrawal_events
     - audit_log: append-only via trigger, hash-chained, with a participant column and one row per participant per read, so list views are not logged as aggregates
   - Modules:
     - public: static information, interest registration, OTP, consent
     - participant: token pages
     - staff: queue, composer, enrolment, withdrawal, maturity
     - dispatcher: a single process
     - integrations: 46elks, Idura, REDCap
     - export
   - There is no scoring, branching, aggregation or AI code. An architecture test asserts that the dispatcher and queue modules never import checklist or response values.

3. INTEGRATION CONTRACT: REDCap API over HTTPS, one least-privilege API user per project, token in Kurir's secret store, rotated yearly.
   - Kurir → REDCap:
     - create record (study_id + phase only)
     - import consent_attestation, daily_checklist (on submit and nightly), withdrawal
     - Export Survey Link for each invitation
   - Survey links are wrapped: the SMS carries only a Kurir 256-bit token on a neutral domain. Kurir validates the token and the time window, then redirects to the REDCap link. The SMS therefore never shows ki.se or karolinska.se (RC-10), and the short REDCap hash is never stored on the phone.
   - REDCap → Kurir:
     - The Data Entry Trigger (DET) POST is treated only as a hint.
     - A reconciliation poll runs every 2–5 min on last-modified records (dateRangeBegin) for eligibility, allocation, withdrawal, survey timestamps and completion. The poll is needed because DET retry behaviour is UNVERIFIED and DET does not fire on API imports (which also prevents loops).
   - Kurir is the only system that ever contacts participants, so it is the single kill point for withdrawal. Kurir never sees the allocation table, only allocations that have already been assigned.

4. ROLES AND CONTROLLERS:
   - Controller: the forskningshuvudman (Region Stockholm/SLSO or KI; open decision; joint control under Art. 26 if both decide).
   - REDCap: the controller's own system (Karolinska instance), or KI as processor/joint controller (KI instance).
   - Kurir: Klara Psykiatri as processor.
   - Kurir sub-processors: Swedish IaaS, 46elks, Idura.
   - Any real clinical referral is journaled by the receiving vårdgivare in its own PDL journal, not in either system.

5. DEPLOYMENT AND ENVIRONMENTS:
   - VM1: app, dispatcher, Postgres.
   - VM2: backup repository, monitor, alerting.
   - Environments: dev (synthetic data); staging (synthetic data plus an institutional REDCap test project); prod-pilot; prod-RCT (separate keys and databases; frozen tagged release per phase).

6. F-MAPPING (detailed under coverageOfNeeds):
   - Kurir: F1, F2 (identity and consent), F5, F6, F7 (queue), F10 (sends), F13 (Kurir content), F14 (Kurir ops).
   - REDCap: F3, F4, F8, F12 (research export and archive), F13 (instrument freeze).
   - Both: F9, F11, F15.

## Coverage of needs F1–F15

- **F1 Public information, interest registration, phone OTP, abuse protection, no trackers**: Kurir serves the static study information and a minimal registration form (phone, age-band confirmation, sector, 'jag har läst informationen'). Phone verification is an OTP sent by 46elks, 6 digits, 10-minute validity, max 3 attempts.

SMS-pumping and bot defences:
- only Swedish mobile numbers (+46 7x) are accepted;
- rate limits per number, per IP and per /24, kept in Postgres rather than an in-process Map (fixes BL-34);
- a honeypot field plus a minimum fill time;
- a daily global OTP budget circuit breaker that alerts the operator;
- a spending cap on the 46elks account.

There is no reCAPTCHA, analytics, external font or CDN; CSP is default-src 'self'. REDCap public surveys are deliberately not used for registration because their bot protection is Google reCAPTCHA.
- **F2 Versioned information and consent tied to each ethics approval; e-consent with identity assurance; minors 16–17 with guardian path; documented consent**: Each phase row carries the EPM Dnr, the approved protocol version and the information-document version. Document versions are immutable and hashed. Kurir refuses consent unless the phase is active and approved, and for the RCT also refuses until the trial-registry ID is set.

Consent flow:
1. The participant reads the approved version.
2. They authenticate with BankID via Idura (verified name, personnummer, DOB).
3. They give an explicit affirmative consent per item.
4. Kurir stores the consent event (document hash, timestamp, Idura transaction reference, method) and a PDF receipt the participant can download.
5. A consent attestation without names goes to REDCap.

If ethics approves an SMS-OTP fallback, it is combined with an RA identity-verification call recorded by the RA.

16–17-year-olds (age from the verified DOB): consent stays pending until a researcher's maturity assessment is recorded (assessor, date, method, outcome). The Egenvård under-16 rule is not reused. If the minor is judged not mature, the default is exclusion; if the protocol requires it instead, both guardians consent via BankID links, a concept port of journalsystem's require-dual-guardian logic.

The GDPR basis is recorded separately (Art. 6(1)(e) + 9(2)(j) + 89), so research consent is never modelled as Art. 6(1)(a).
- **F3 Screening questionnaire with a human eligibility decision**: The screening questionnaire is a REDCap survey. Kurir sends its link by SMS, wrapped behind a Kurir token.

The eligibility decision is a REDCap staff form completed by a named researcher. It has no calculated fields and no automated eligibility logic; redcap-lint enforces this. The REDCap log records who decided and when.

Kurir sends the baseline invitation only after it sees the human decision 'yes', through the reconciliation poll. Optionally an RA clicks to send it.
- **F4 Baseline, concealed 1:1 stratified/blocked randomisation from an independent statistician's sequence; single-arm pilot**: Baseline is a REDCap survey.

RCT randomisation uses the REDCap randomisation module:
- the statistician generates the sequence outside REDCap (R/Stata) and alone holds Setup rights to upload the production allocation table;
- RAs hold Randomize rights only, and nobody in the team except the statistician holds Dashboard rights;
- strata fields are required before randomisation;
- the allocation is stored as a blinded code (REDCap v15+ blinded model);
- an optional real-time trigger randomises as soon as consent is attested, eligibility is 'yes' and baseline is complete, which removes RA discretion over timing.

Kurir sees only allocations that have already been assigned and maps code → schedule template from versioned configuration. The pilot is a separate single-arm REDCap project with no randomisation module.

Residual risk: REDCap system administrators can technically view allocation tables. This is documented for CONSORT item 19, and the institution's admin access is itself logged.
- **F5 Daily SMS for 28 days at a participant-chosen local time; 256-bit hashed token links; checklist with 3 focus areas and the personal-goal echo; quiet hours; idempotent dispatch; delivery receipts; 46elks**: At onboarding the participant picks a send time and a personal goal from the approved list (stored as a code, then echoed as its text).

Scheduling: at intervention start Kurir creates 28 outbox rows. Each instant is computed with zoneinfo for Europe/Stockholm, so DST is handled. A quiet-hours window (e.g. 21:00–08:00, set by the protocol) is enforced both at scheduling and again at claim time, including for retries. Changing the send time cancels and re-creates the future rows in one transaction.

Dispatch:
- the single dispatcher claims rows with FOR UPDATE SKIP LOCKED and an idempotency key unique(participant, kind, local_date);
- it re-checks participant status, then mints a fresh 256-bit base64url token (only its SHA-256 is stored; each token is bound to its send row and day index);
- it calls 46elks with a 10 s timeout;
- a timeout or ambiguous result becomes 'unknown' and is reconciled, never blindly re-sent;
- a send more than 2 h late is marked 'missed' and alerted as a deviation.

Delivery receipts arrive via whendelivered and use idempotent terminal transitions (port of the journalsystem delivery webhook). The SMS body is neutral, e.g. 'Hej! Dagens lista: <neutral-domain>/d/<token> Svara STOPP för att avsluta', which fits one GSM-7 segment.

The checklist page shows:
- Återhämtning items;
- Sömn items;
- 'Ditt mål: <goal text>' with done / not done;
- the factual 'Dag 5 av 28';
- static crisis information and a withdrawal link.

Opening the page (GET) does not consume the token. Submissions are append-only with server timestamps, and edits are allowed until the protocol-defined validity end.
- **F6 Clinician feedback twice a week as a deliberate click-to-send; history; inbound replies stored and shown; wrong-arm guard**: The feedback composer is available only for participants whose intervention window is currently active. Wait-list participants before crossover, withdrawn participants and finished participants are blocked server-side, so feedback cannot go to the wrong arm or the wrong phase.

Each message is free text of up to 459 characters, written by a named, MFA-authenticated clinician and sent by a deliberate button press with a confirmation step. There is no scheduling, batching or rule-based sending (RC-07). The message is stored encrypted with its SHA-256, the 46elks id and its delivery state.

The composer shows the participant's complete feedback history and inbound SMS thread. Inbound SMS go through the 46elks webhook, are matched by phone HMAC, stored encrypted and shown in the thread and the review queue. Messages from unknown numbers go to an 'unmatched' queue.
- **F7 Safety: a complete clinician review queue (no silent caps), referral record, static crisis information, no automated alerts, flags or thresholds**: One chronological queue covers every incoming item:
- checklist submissions;
- inbound SMS;
- REDCap survey completions picked up by the reconciliation poll, shown as a deep link into REDCap rather than a copy.

The queue is paginated with exact total counts, and each item is marked reviewed by a named clinician. Ordering is by arrival time only: no prioritisation, highlighting, scores or value-based colours. The only counts are the clinician-side factual unreviewed count and age of the oldest item.

Referrals are recorded in REDCap (date, receiving service, the participant's consent to disclosure). Static crisis information appears on every Kurir page and in the REDCap survey header/footer text.

The participant information states the hours during which SMS replies are read. Whether to send a static auto-acknowledgement to inbound SMS needs its own RDR, because it is an interaction-triggered message.
- **F8 Follow-up questionnaires at 4 weeks, 3, 6 and 12 months with windows; validated Swedish instruments; item codes; raw storage; offline scoring**: These are REDCap surveys in longitudinal events, using validated Swedish versions (instrument licensing to be checked by the PI). Stable variable names act as item codes, kept in the git-versioned data dictionary.

Kurir sends the invitation SMS at protocol-fixed times relative to baseline or randomisation, each with a wrapped survey link and an open/close window.

REDCap ASIs and their 'if not completed' reminders are disabled because they are interaction-based (RC-03). Instead, an RA can send a reminder from a factual 'window open, not completed' list by deliberate click. An automated content-free measurement reminder would need its own RDR plus the sponsor's MDR memo.

There are no calculated fields; answers are stored raw and scored offline by the statistician.
- **F9 Wait-list crossover after the 4-week measurement**: The versioned schedule template for code B starts the 28-day intervention and the feedback eligibility on a fixed calendar rule: the day after the 4-week measurement window closes. Completion of the 4-week questionnaire is deliberately not a condition, so the start does not depend on an interaction.

Follow-up invitations for B continue on the original baseline-anchored schedule, or as the SAP specifies. The crossover start date is exported per participant.
- **F10 Withdrawal (link, STOPP, staff-recorded) with immediate stop of all sends; earlier data retained per 19 §; erasure case by case**: Withdrawal can come from three places:
- the withdrawal link on every Kurir page (with a confirmation step and no reason asked);
- an inbound STOPP, matched case-insensitively and ignoring punctuation and whitespace, across every participant row with that phone HMAC (fixes BL-14);
- an RA recording it in Kurir.

Each path runs one transaction: participant status is set to withdrawn, every scheduled send is cancelled, every token is revoked, and an audit row is written. A withdrawal record is then pushed to REDCap. The dispatcher re-checks status at claim time.

Withdrawals recorded directly in REDCap are picked up by the poll within about 5 minutes. The SOP makes Kurir the primary place staff record withdrawals.

Scope is recorded (stop the intervention only, or stop all further data collection). Earlier data is kept and flagged.

Erasure requests go to an erasure_request form and a controller decision (Art. 17(3)(d), Arkivlagen) executed manually under dual control. Neither system contains any purge job.
- **F11 Research team roles, mandatory MFA, per-participant immutable audit, loggutdrag, systematic log review**: Kurir roles:
- clinician
- research assistant
- data manager
- monitor (read-only, including audit and consents)
- PI
- operator (infrastructure only, no participant data)

REDCap: user rights per role. The statistician holds randomisation Setup rights and receives blinded exports only. MFA is mandatory in both systems (Kurir: BankID or passkey/TOTP; REDCap: the institution's 2FA).

Audit:
- Kurir's audit is append-only (UPDATE/DELETE blocked by trigger) and hash-chained, with one row per participant per read. A failed audit write aborts the request (fail-closed, fixes BL-09), and the trusted client IP comes from the last proxy hop.
- REDCap logs data changes, exports and per-URL page views, which can be filtered by record and exported via the API (logtype page_view/record).

A loggutdrag combines both systems' logs, filtered to one study_id, prepared by the data manager. The monthly log-review SOP is ported from journalsystem/Egenvård logguppföljning and covers both systems.
- **F12 Pseudonymised long-format export, codebook, separate key file, blinded arm coding, CONSORT counts, offline adherence, archive handover, no wrong auto-purges**: - REDCap export: CSV or CDISC ODM, already pseudonymised, with the data dictionary and codebook.
- Kurir long-format event export: one row per event (scheduled, submitted, delivered, failed, opened, checklist_submitted with item codes, inbound_received, feedback_sent, withdrawal) with study_id, UTC and local timestamps, day_index and content_version_id, plus a codebook generated from the schema.
- Key file: exported separately and encrypted (study_id ↔ identity), to the controller's key custodian only.
- Arm: a blinded code; the code→arm mapping is held by the statistician.
- CONSORT counts:
  - from Kurir: registered, OTP-verified, consented;
  - from REDCap: screened, eligible, randomised, followed up.
- Adherence: computed offline from raw events (the application's >70% definition).
- Archive package: REDCap ODM XML (metadata, data, audit) plus Kurir CSV, JSON Schema, PDF/A consent receipts, audit log and release manifest, handed to the forskningshuvudman (Region Stockholm BG-plan or KI DHP; accepted formats UNVERIFIED).
- Retention: Kurir has no retention jobs (closes the BL-16/17 classes by absence); thinning (gallring) happens only on a documented decision.
- **F13 Content and SMS-template freeze per phase, release tagging, dated change log, per-participant trace of delivered content versions**: Kurir: checklist items, SMS templates and information/consent documents are immutable versioned rows. Every send and submission stores its content_version_id and template_version_id, and each phase pins a git-tagged release. The CHANGELOG and the change log in implementation-plan §13 carry Kritisk-Studie entries with the PI's 'ändringsansökan needed?' assessment.

REDCap: the data dictionary is kept in git per tag, and REDCap's revision history snapshots each production change. The nightly redcap-lint drift check against the frozen tag alerts the data manager. The REDCap server version per date range is recorded in the change log for CONSORT-EHEALTH 5-iii, because the institution, not the project, controls REDCap upgrades.
- **F14 Operations for 3+ years: EU hosting, encrypted backups + PITR, monitoring and heartbeats, patch cadence, post-project maintenance**: REDCap: the institution hosts, backs up (Karolinska: daily), patches (LTS track) and monitors it. The project re-reviews user rights quarterly.

Kurir:
- hosting: Swedish IaaS, two VMs at different providers or zones;
- backups: pgBackRest, encrypted, continuous WAL, PITR, quarterly restore drill;
- monitoring: heartbeat and 'today's sends' checks with SMS/e-mail paging;
- patching: daily unattended OS security updates; Django/Python patch releases within 7 days (72 h if critical); weekly Renovate; weekly image rebuild; an annual external penetration test.

One major-framework upgrade is planned, between pilot and RCT (Django 5.2 → 6.2 LTS). The next one is planned for 2029 for post-project operation.

After the project, Klara Psykiatri maintains Kurir. REDCap stays with the research institution, which is also the archive owner. The REDCap licence would not allow a for-profit organisation to host it anyway.
- **F15 WCAG 2.1 AA, mobile-first, Swedish; cost of other participant languages**: Kurir pages use native HTML controls and work without JavaScript. They are covered by axe-core in Playwright CI plus manual NVDA, VoiceOver and TalkBack checks before each gate.

REDCap surveys do not fully meet WCAG 2.1 AA (UW–Madison evaluation; Aalto 2026 statement). Mitigations: simple question types, no matrix grids, a large-font theme, a manual assistive-technology test of every study instrument, and the known REDCap deviations listed in the controller's tillgänglighetsredogörelse.

Languages: Swedish only for pilot and RCT, with 'reads Swedish' documented as an inclusion criterion and a generalisability limitation. English is the cheapest second language if the focus group asks for it. REDCap MLM handles UI and instrument text, Django gettext handles Kurir, and validated English ISI/PSS-10 versions exist (licensing UNVERIFIED).

Each further language costs roughly 2–3 weeks plus an ethics amendment:
- validated instrument versions;
- co-designed checklist and SMS translations;
- information and consent texts approved by EPM;
- crucially, clinicians able to write the twice-weekly feedback in that language.

The system cost per language is small in A4; content, validation and clinician capacity dominate.

## Reuse

By design, A4 reuses concepts and process more than code. The study system is deliberately not the Egenvård Next.js app. This keeps Egenvård's commercial non-MDR intended-use declaration out of study-specific features (randomisation, ethics gates), and the dormant scoring, branching, progress-bar and AI code never ships in a study instance.

1. CONCEPT PORTS from TypeScript to Python, about 2.4k source lines measured in this session (roughly 1.5–2 developer-weeks):
   - egenvard src/lib/tokens/generate.ts (32-byte token, SHA-256 at rest, expiry, revocation);
   - the src/lib/sms/scheduler.ts state machine (pending → sending → delivered/failed/cancelled, consent gate, provider reconciliation), rebuilt with an atomic claim and quiet hours;
   - src/lib/sms/client.ts (the 46elks call), plus journalsystem src/lib/resilience/fetch-with-timeout.ts;
   - src/app/api/sms/webhook/route.ts (STOPP flow), hardened per BL-13/14;
   - journalsystem src/app/api/webhooks/46elks/delivery/route.ts (IP allowlist, idempotent terminal-status updateMany, provider timestamp);
   - journalsystem src/lib/security/request-ip.ts (trusted last hop);
   - journalsystem src/lib/bankid/idura.ts and provider.ts (Idura OIDC with PKCE, nonce and JWKS verification);
   - journalsystem src/lib/utlatande-otp/ (OTP step-up pattern);
   - the Egenvård Veckoöversikt send path (weekly-review/route.ts: 459-character cap, encrypted message, messageSha256 audit);
   - the append-only ConsentRecord idea and journalsystem Mognadsbedomning and require-dual-guardian (maturity and two-guardian path);
   - the src/lib/db/encryption.ts design (AES-256-GCM plus HMAC blind index).

2. TESTS AS SPECIFICATION: the BL register becomes the regression suite for Kurir. BL-09, 10, 12, 13, 14, 15, 16, 19, 21 and 23 each turn into a pytest case named with its BL ID, even though the code is new. Most other BL items (forms, scoring, materials editor, progress bar, journal, AI, retention, Art. 20 export, RLS on login-free routes) disappear because Kurir does not have those features.

3. NEAR-VERBATIM, LANGUAGE-AGNOSTIC REUSE:
   - journalsystem bash and ops patterns: cron-watchdog.sh, scripts/lib/alert.sh heartbeat and failure alerting, sync-env-prod.sh with the env-parity test idea, the deploy-update.sh {}-grouping and self-re-exec guard, the encrypted WAL scripts as a fallback to pgBackRest;
   - process scaffolding from playbook-generic.md: change classes (andringsstyrning), PR template with MDR and ethics checkboxes, ADR format, progress.md, traceability matrix with REQ/BL IDs, tripwires T1–T16;
   - regulatory text: IUD v2.2 §Research Instrument Framing as the template for a one-page Kurir intended-use statement; the Läkemedelsverket reply; the DPIA and Art. 30 structure.

4. REDCAP-SIDE REUSE:
   - KI's 'KI Mall – E-consent' templates if the KI instance is used;
   - instrument item lists for ISI and PSS-10 from journalsystem prisma/seed-forms.ts, re-checked against validated, licensed versions (including the reverse keying of PSS-10 items 4, 5, 7 and 8, applied offline only).

5. IF THE TYPESCRIPT FALLBACK IS CHOSEN: the files in point 1 are ported literally into a Fastify/Hono + Kysely service, not into Next.js. That saves about 1 week, but the npm supply-chain posture comes with it.

6. NOT REUSED: the Next.js app shell, Prisma schema, materials editor, branching, scoring, group-progress, Veckoöversikt AI, journal module, pg-boss-in-web-process, enforce-retention and cleanup-expired-tokens jobs.

## Regulatory

1. MDR BOUNDARY (clearest of the options because responsibility is split by function)
   - REDCap is a general-purpose research data-capture tool used here only to store and display raw answers. Under MDCG 2019-11 rev.1 it performs no "action on data different from storage, archival, communication or simple search". This holds as long as the project rules forbid calculated scores, @CALCTEXT, branching on symptom items, piped scores and ASIs/Alerts, and redcap-lint checks those rules by machine.
   - Kurir's functions are:
     - fixed-schedule message delivery, independent of responses;
     - storage of checklist ticks;
     - chronological display of raw items to clinicians;
     - human-authored, click-to-send messages;
     - mechanical STOPP keyword matching (an administrative withdrawal channel).
   - Kurir has no code capable of scoring, trending, flagging or recommending. It applies Läkemedelsverket's criterion literally ("enbart samlar in och visar individuella svar … utan att på något sätt behandla denna data … avgörande omständighet"). CJEU C-427/24 (secondary sources) says presentation alone is not conclusive, which makes this objective absence of function the best evidence.
   - Läkemedelsverket's #3 still applies: context can qualify a general data-collection tool. So the sponsor's signed qualification memo for the intervention is still required before the first ethics application (RC-13/RC-27). If the sponsor qualifies the intervention as MDSW, the study becomes an Art. 82 investigation needing a lag 2021:600 tillstånd, and A4 stops like every other option.
   - Remaining MDR-sensitive items, each needing an RDR:
     - a static auto-acknowledgement to inbound SMS;
     - any automated follow-up reminder (the default is RA click-to-send);
     - the STOPP confirmation SMS.
   - No AI is used (RC-06/RC-28 satisfied by absence).
   - Egenvård's own IUD v2.2 is not touched, because the study system is a separate product.

2. GDPR AND ROLES
   - Basis: Art. 6(1)(e) + 9(2)(j) + 89(1). Research consent (Etikprövningslagen 17 §) is recorded separately as an ethical requirement.
   - Controller: the forskningshuvudman (Region Stockholm/SLSO and/or KI; must be fixed in the first ethics application; Art. 26 arrangement if joint).
   - REDCap:
     - Karolinska instance: Region Stockholm's own system, no PuB within the same legal entity. Its policy requires pseudonymised data and the key outside REDCap, which this design meets.
     - KI instance with a Region controller: KI is processor or joint controller and an agreement is needed. With a KI controller it is internal.
   - Kurir: Klara Psykiatri is processor under an Art. 28 PuB with the controller. Named sub-processors:
     - a Swedish IaaS (still to be named; BL-40);
     - 46elks (Sweden; its DPA status is contradictory in public sources and unanswered since 2026-03-09, BL-39; an electronic-communications traffic-data role also applies);
     - Idura (BankID broker, EEA).
   - No third-country transfer: REDCap's Twilio/Mosio and reCAPTCHA are deliberately not used, and GitHub holds code only.
   - The DPIA is the controller's. It is mandatory (IMY criteria: health data, minors/employees, new technology). It covers both systems and the linkage, with the split as a named privacy measure: identifiers never enter the research database.
   - Art. 30 records: one activity per system.
   - Referral to care crosses a secrecy boundary (OSL 24:8), so the participant's consent is recorded at referral. Clinical documentation belongs in the receiving vårdgivare's PDL journal; whether study feedback triggers a PDL journal duty needs a legal opinion (UNVERIFIED).

3. ETHICS-DESCRIPTION STABILITY: high. The ethics annex can be written in February 2027 with fixed components:
   - "REDCap at <instance> (institutional ISMS)";
   - "Kurir: SMS and identity service run by Klara Psykiatri, EU-hosted";
   - "BankID consent; 256-bit login-free links; no automated alerts".

   This matches the application's own description of Klara's system as "färdig och säker it-infrastruktur för att skicka SMS och hantera svar". Focus-group co-design changes content (texts, items, timing) rather than architecture, so later changes are content amendments assessed under RC-26.

   The RCT application probably falls under SFS 2026:1229 (in force 2027-07-01). Consent texts and minor rules are therefore versioned per phase and not hard-coded.

4. VALIDATION BURDEN (split three ways)
   - The institution validates the REDCap platform: consortium validation package, institutional SOPs, Part 11-capable audit.
   - The team validates the REDCap project build: UAT scripts per instrument; a randomisation dry run with a dummy allocation table in a development project; redcap-lint.
   - Kurir is validated by its test suite, with REQ/BL IDs and a lightweight IQ/OQ per the journalsystem software-lifecycle approach.

   This is the smallest custom validated surface among the options.

5. DOS-LAGEN: the controller publishes one accessibility statement covering Kurir pages (target: full WCAG 2.1 AA) and REDCap surveys (known deviations listed with mitigation). This is weaker than a fully custom UI. See risks and kill criterion K4.

## Trial integrity

1. CONCEALMENT AND RANDOMISATION (CONSORT 17a/17b/18/19, SPIRIT 22)
   - The independent statistician generates the stratified, blocked sequence outside REDCap and uploads it with Setup rights held only by the statistician.
   - RAs hold Randomize rights only; nobody in the team except the statistician holds Dashboard rights.
   - Randomisation is impossible until the strata fields are complete.
   - The optional real-time trigger fires only on (consent attested AND human eligibility = yes AND baseline complete), which removes enrolling staff's control over timing.
   - Allocation is stored as a blinded code.
   - Kurir, the clinicians and the RAs never see the allocation table, only assignments already made.
   - REDCap admin visibility is documented as residual, and the admins are outside the research team.
   - The pilot is a separate single-arm project, so pilot participants cannot contaminate the RCT allocation table.

2. ARM SEPARATION
   - Arm codes map to versioned schedule templates in Kurir.
   - The feedback composer blocks participants outside an active intervention window, which guards against sending to the wrong arm.
   - Wait-list crossover uses a fixed calendar rule, not one based on completion.

3. FIDELITY AND ADHERENCE (CONSORT 24a, CONSORT-EHEALTH 6a-ii)
   - Raw events are kept for every send, delivery receipt, page open (with user-agent class, so link-preview bots can be excluded offline), submission, inbound SMS and feedback message (named clinician; two per week expected).
   - All of it is exportable in long format. Adherence (>70% per the application) is computed offline only and never shown to participants.

4. VERSIONS (CONSORT-EHEALTH 5-iii, CONSORT 10, SPIRIT 2/31)
   - Each send and submission carries content and template version ids.
   - Each phase runs a frozen, git-tagged Kurir release.
   - The REDCap data dictionary is git-tagged and checked nightly for drift.
   - The REDCap server version per date range is logged.
   - Every post-freeze change is Kritisk-Studie, with the PI's ändringsansökan assessment.

5. GATES (RC-14, RC-23): Kurir refuses consent and enrolment unless the phase row holds the EPM approval, and for the RCT also the trial-registry ID. REDCap projects move to production only at the gate.

6. PROTOCOL DEVIATIONS: a missed or late daily send is detected automatically within minutes and logged as a deviation, both in Kurir and in REDCap's protocol_deviation form.

7. INTENTION-TO-TREAT (ITT): data collected before withdrawal is kept and flagged (19 §).

8. DATA INTEGRITY
   - Timestamps are set by the server.
   - Submissions are append-only.
   - Follow-up timing comes from REDCap survey timestamps.
   - Kurir's API imports into REDCap never fire DET, so there are no feedback loops.

## Security and supply chain

1. REDCAP
   - Security and patch latency are the institution's responsibility. Ask for their patch SLA in writing.
   - REDCap has a steady advisory history. Examples:
     - CVE-2024-37394/37395/37396: stored XSS, including on public surveys, fixed in 14.2.1;
     - CVE-2024-56376: messenger XSS, fixed in 15.0.27 LTS and 15.4.3;
     - several blind SQL injection fixes in 2024–2025.
   - The participant-facing survey surface is therefore not under the project's control. Mitigation:
     - the instance stays on the patched LTS track;
     - the project uses no custom HTML or JS in surveys;
     - REDCap holds only pseudonymised data, so a REDCap breach exposes no names or phone numbers.
   - The single API user per project has minimal rights: export of specific instruments, import of daily_checklist, consent_attestation and withdrawal, and survey-link export. Its token is kept encrypted in Kurir's secret store and rotated yearly.

2. KURIR
   - Supply chain:
     - about 15 direct Python dependencies (Django, psycopg, cryptography, Authlib, django-otp, httpx, WeasyPrint, gunicorn), locked with hashes;
     - pip-audit and OSV-Scanner run as a blocking CI gate (no '|| true');
     - Renovate weekly, a CycloneDX SBOM per release, signed tags, digest-pinned images, weekly rebuild on Debian slim;
     - no third-party JS, CSS or fonts on any page.
   - Application controls:
     - 256-bit tokens, stored only as SHA-256 and bound to one send row and window;
     - the token is never used as a database id in the browser (fixes BL-19);
     - CSRF protection on all POSTs, CSP 'self', HSTS, secure cookies;
     - rate limiting in Postgres;
     - 46elks webhook protected by IP allowlist plus a constant-time secret check;
     - Idura OIDC with PKCE, nonce and JWKS id_token verification;
     - staff MFA mandatory via BankID or passkey, with optional TOTP fallback;
     - field-level AES-256-GCM encryption with a separate HMAC key, documented key rotation, and secrets outside the repository and the image (the BL-07 class is avoided).
   - Network: only 443 is exposed through Caddy; DB and app ports are bound to localhost (avoids BL-06).
   - The app's DB role is not superuser, with a separate migration role (avoids BL-04).
   - Audit is fail-closed and hash-chained.
   - Dev and staging environments hold synthetic data only. Claude Code sessions never touch production (tripwire T16).
   - An annual external penetration test, plus /security-review on every Kritisk pull request.

3. WHY PYTHON/DJANGO HERE
   - Compared with the existing Next.js stack (3 critical and 25 high npm advisories in the locked tree, BL-02), a minimal Django service has a far smaller transitive dependency graph.
   - It has a single LTS line through April 2030 and a long-established security-release process.
   - Go would be smaller still, but every staff-UI, auth and admin screen would be hand-written, and those custom screens are the larger risk.

## Operations and maintenance

1. DURING THE PROJECT (2027–2029)
   - REDCap: the institution runs it (hosting, backups, LTS upgrades, MFA, uptime). Karolinska states daily backups.
   - The study's REDCap duties sit with the data manager, about 0.5 day per week:
     - quarterly user-rights review;
     - dictionary freeze;
     - nightly drift-alert triage;
     - monthly log review;
     - export runs.
   - Kurir is run by Klara Psykiatri's named operator, about 0.5–1 day per week, more during recruitment peaks. Duties:
     - on-call for heartbeat, missed-send and 'unknown'-status alerts (a missed daily send is a protocol deviation);
     - daily unattended OS security updates;
     - Django/Python patch releases within 7 days (72 h if critical) via Renovate pull requests;
     - weekly image rebuild;
     - quarterly pgBackRest PITR restore drill with a recorded RTO (target under 4 h) and RPO (under 5 min);
     - yearly API-token and key rotation;
     - annual penetration test;
     - monthly reconciliation report: Kurir status vs REDCap withdrawal and allocation, which must show zero mismatches.
   - Runtime plan:
     - pilot on Django 5.2 LTS;
     - upgrade to 6.2 LTS between pilot and RCT (one planned major upgrade);
     - Python 3.14 (EOL October 2030) and PostgreSQL 18 (about November 2030, UNVERIFIED) need no major upgrade during the RCT;
     - patch releases only inside RCT intervention windows.
   - Cost: roughly 2 small VMs, object storage, 46elks traffic of about 11–12k messages in total (planning estimate; unit price UNVERIFIED), Idura per-transaction fees (UNVERIFIED) and the penetration test. REDCap is likely free at institutional instances (UNVERIFIED).

2. AT PROJECT CLOSE (2030-01-01)
   - Final exports and the archive package go to the forskningshuvudman: REDCap ODM XML with metadata and audit log, plus Kurir CSV, schema, PDF/A consent receipts, audit log and release manifest.
   - The key file goes to the controller's custodian.
   - Kurir's production data is deleted only on a documented gallringsbeslut after handover. There is no automated purge.

3. POST-PROJECT MAINTENANCE BY KLARA PSYKIATRI (the application's commitment)
   - Klara keeps Kurir, a service of roughly 6–8k LOC, with ADRs, a traceability matrix and runbooks. It can be maintained by any Python/Django developer, a large hiring pool in Stockholm, or by Claude Code sessions under the same playbook.
   - The next major upgrade falls in 2029–2030: Django moves to annual releases with 3-year support from 'Django 2028'.
   - REDCap stays at the research institution. The REDCap licence forbids for-profit organisations from holding a licence or self-hosting, so Klara could not take it over anyway.
   - Any post-project service by Klara outside research would need Kurir to grow its own forms and consent, or another EDC. This is a deliberate boundary: research records stay with the forskningshuvudman.
   - If Klara's maintainer is TypeScript-only, the documented fallback is the TypeScript variant of Kurir, decided before build starts, not mid-project.

## Claude Code fit

1. KURIR: an excellent fit. It is a small, greenfield, tightly specified service in a language and framework Claude Code handles very well.
   - TDD per the playbook: failing test first, named with REQ/BL IDs, then implementation; the traceability matrix and progress.md are updated in the same pull request.
   - Test tooling:
     - pytest and pytest-django;
     - Hypothesis property tests for DST and quiet-hours scheduling: for any send time and date across 2027–2029, the rule is exactly one send per local day and never inside quiet hours;
     - time-machine for clock control;
     - concurrency tests for SKIP LOCKED claiming, running two dispatchers in tests;
     - fakes for the 46elks, Idura and REDCap adapters, so the suite needs no network (playbook §7);
     - Playwright (Python) with axe-core for every participant page at mobile viewport, screenshots at deviceScaleFactor 1 for checks and 2 for UAT;
     - mypy --strict and ruff in CI.
   - MDR invariant tests:
     - an import-graph test: the dispatcher and queue never import checklist or response values;
     - a template test: participant templates contain no computed numbers except day position;
     - a migration test: no DELETE on study tables outside the dual-control script;
     - an audit fail-closed test.
   - /code-review on every pull request, /security-review on Kritisk ones, and an adversarial Workflow review at gates if the owner opts in.

2. REDCAP SIDE: partial fit, with honest limits.
   - Claude Code can generate and maintain:
     - the data dictionary CSV (instruments, item codes, validation, survey settings);
     - MLM translation files;
     - the allocation-table template (format only, never the sequence);
     - the redcap-lint script and its tests.
   - Claude Code cannot click through the REDCap Online Designer, the randomisation setup or the production move (no browser). Those are human steps by the data manager or statistician, following checklists Claude Code writes.
   - REDCap's source is licensed only to consortium members, so REDCap cannot be run in public CI. Integration is verified instead by:
     - contract tests against recorded API fixtures, using synthetic records only;
     - a scripted integration suite that a human runs, or a protected self-hosted runner runs, against an institutional REDCap test project before each gate: create record → export survey link → simulate a survey save → DET/poll detects it → randomise with a dummy table → import checklist → withdraw.

3. OVERALL: about 80% of the build effort is in Kurir, where Claude Code is strongest. The REDCap configuration is declarative and reviewable as diffs.

## Participant languages

1. RECOMMENDATION: Swedish only for the pilot and the RCT. Document "can read and write Swedish" as an inclusion criterion and as a generalisability limitation, since many young retail workers have another first language. Ask the Q1 2027 focus group explicitly whether an English option is wanted.

2. SYSTEM COST PER EXTRA LANGUAGE IN A4: low.
   - REDCap Multi-Language Management lets participants switch language on surveys. Translations are supplied by the project and changes need draft mode.
   - Kurir uses Django gettext catalogs and per-language content versions under the same immutable versioning. Estimate: under 1 developer-week for the first extra language, a few days for each one after that.

3. REAL COST PER LANGUAGE: about 2–3 weeks of work plus an ethics amendment.
   - Validated, licensed versions of ISI, PSS-10, the turnover-intention and sickness-absence items, and the recovery measures. Instrument availability and licensing per language is UNVERIFIED and is a PI task.
   - Translated, co-designed checklist texts and SMS templates, each frozen per phase.
   - Information and consent texts approved by EPM.
   - Clinicians able to write the twice-weekly personal feedback, and read inbound SMS, in that language. This is the binding constraint, and no system choice removes it.

4. ENGLISH is the cheapest second language: validated English versions of the main instruments exist, and the clinicians can probably write English. Other languages such as Arabic, Tigrinya, Somali or Persian are feasible in the system but are a staffing and validation project.

5. RIGHT-TO-LEFT LANGUAGES: Kurir would need RTL layout testing. REDCap's RTL support in MLM is UNVERIFIED.

## Timeline

- Pilot ready by: 2027-05-31: system ready for the pilot (G2), with REDCap AFA-PILOT in production and Kurir v1.0 frozen and tagged. First pilot participant June 2027 at the earliest, and only once the pilot ethics approval is in force (RC-14). Ethics application with the A4 system annex submitted around February 2027; EPM processing time UNVERIFIED.
- RCT ready by: 2027-11-30: system ready for the RCT, with REDCap AFA-RCT built, a randomisation dry run done with the statistician on a dummy table, and Kurir v1.1 on Django 6.2 LTS frozen and tagged. First RCT consent December 2027 to February 2028, gated on the RCT ethics approval (probably under the amended Etikprövningslagen from 2027-07-01) and the trial-registry ID.
- Effort: About 22–27 person-weeks to RCT-ready.

- Kurir core: 10–13 developer-weeks, Claude Code-assisted with human review. Covers public, consent, BankID/OTP, schedule and dispatcher, tokens and checklist, inbound SMS, review queue and composer, withdrawal, audit, export, ops.
- REDCap build for pilot and RCT: 4–5 data-manager weeks, with dictionary generation by Claude Code.
- Integration spike and contract suite: 1.5–2 weeks.
- Security hardening, penetration-test fixes and accessibility audit: 2 weeks.
- Regulatory and process documents: 4 weeks. Covers the ethics system annex, the sponsor MDR memo template, Kurir intended-use statement, DPIA input, Art. 30 records, PuB annexes, RDRs, accessibility statement, SOPs.
- Ops setup and restore drill: 1.5 weeks.

The pilot → RCT increment (Django 6.2 upgrade, wait-list schedule, randomisation wiring, pilot fixes) is included above at about 3–4 weeks.

Running effort during the trial is about 1–1.5 days per week across operator and data manager.
- Assumptions: - Controller and instance decided by 2027-01-31.
- The institutional REDCap team allows an external server-side API user and DET or polling from the Kurir host.
- The hosting provider is named and the 46elks and Idura agreements are signed by February 2027.
- One developer (the owner) works about 60% with Claude Code; a data manager and the statistician are available from February 2027.
- Focus-group outputs (texts, items, send-time options) are frozen by about April 2027 for the pilot.
- No MDSW qualification of the intervention by the sponsor (otherwise RC-27 stops the plan).
- Effort figures are planning estimates, not measurements.

## Risks

- The institutional REDCap team does not permit an external integration: no API token for a non-institutional server, no outbound DET, or a firewall blocks Kurir's host. → Ask in writing in December 2026 / January 2027 (redcap.karolinska@regionstockholm.se or redcap@ki.se). Run a 1-week connectivity spike against a test project before committing (kill criterion K1). Polling-only mode works without DET. Fallback: Castor or Viedoc via REST (quote and EU hosting to be verified), or move the questionnaires into Kurir (option collapses to a single system).
- The controller or the instance changes mid-project, e.g. the Karolinska instance is chosen but KI later becomes forskningshuvudman. → Decide before the first ethics application. The design keeps REDCap pseudonymised, so it works on both instances. Migrating via REDCap XML project export with data is possible but would be a Kritisk-Studie change.
- Status drift between the systems, e.g. a participant withdrawn in REDCap but still receiving SMS from Kurir. → Kurir is the only send authority, and the SOP makes Kurir the primary place staff record withdrawals. A REDCap-side withdrawal is picked up by the 2–5 min poll as well as by DET. The dispatcher re-checks status at claim time. A daily automated reconciliation report covering withdrawal, allocation and status mismatches must be zero; any mismatch pages the data manager.
- REDCap survey pages do not fully meet WCAG 2.1 AA (UW–Madison evaluation, Aalto 2026 statement), which creates DOS-lagen exposure and an older-looking user experience for a 16–25 target group. → Simple question types, no matrix grids, a large-font theme, enhanced radio buttons, and a manual assistive-technology test per instrument. Deviations are listed in the accessibility statement. Kill criterion K4: if core-flow failures cannot be fixed by configuration, move the follow-up questionnaires into Kurir, which costs about 3–4 extra weeks.
- Someone configures REDCap in a way that crosses the MDR or ethics boundary: an ASI reminder, an Alert, Twilio/Mosio, a calculated score piped to the participant, branching on ISI items, or an identifier field in the Karolinska project. → Written project design rules. Nightly redcap-lint over API metadata and dictionary drift. A gate checklist covering the ASI and Alert pages, which the API cannot see, checked manually. Only the data manager holds Project Design rights. New tripwires added to the playbook.
- Institution-controlled REDCap upgrades change behaviour (API, DET, randomisation UI) during the RCT, and the version cannot be frozen. → Ask the institution for their LTS-only policy and upgrade notice period. Re-run the integration suite after every REDCap upgrade. Record the REDCap version per date range in the change log for CONSORT-EHEALTH 5-iii.
- Kurir dispatch errors: duplicate or missed daily SMS after a crash or a 46elks timeout. → Idempotency key per participant, kind and local date. A timeout or ambiguous result becomes 'unknown' and is never auto-re-sent. Reconciliation against 46elks (whether its listing API supports this is UNVERIFIED), otherwise an operator decision. Heartbeat and 'today's sends' paging within 15 minutes. A late-send cutoff marks a deviation.
- Language change: the owner's productive stack is TypeScript, and Python/Django slows the build and makes the code harder for the current maintainer to own. → Decide the language before build starts, together with Klara Psykiatri's named maintainer. The TypeScript variant (Fastify/Hono + Kysely, not Next.js) is a pre-approved fallback with the same architecture. Claude Code writes idiomatic Django with mypy --strict. The codebase is small and documented with ADRs.
- 46elks has no Art. 28 DPA on record (BL-39), and public statements conflict (DPA 'on request' vs 'Directive 2002/58/EC' as the legal basis). → Human action by February 2027: obtain a signed DPA, or document 46elks' independent-controller role for traffic data in the DPIA. Alternative EU providers (GatewayAPI, Sinch EU) would need a new adapter of about 2–3 days.
- Identity assurance for participants without BankID (some 16–17-year-olds), or fallback paths that EPM does not accept. → Ask in the ethics application for BankID as primary plus an RA verification call with SMS OTP as fallback. Record the method per consent. Exclude participants who cannot be verified.
- An incomplete clinician review queue when questionnaire answers live in REDCap and the queue in Kurir. → The poll creates a review item for every REDCap survey completion (from survey timestamps), with exact counts and no caps. A weekly cross-check compares REDCap completions against Kurir review items. Clinicians have REDCap read access to the follow-up instruments.
- Two audit trails make loggutdrag and systematic log review harder (RC-22). → A per-participant loggutdrag procedure merges Kurir's audit with REDCap logging, both filtered by study_id (REDCap API logtype record/page_view). One monthly log-review SOP covers both. Every read in Kurir is logged per participant.
- The ethics description and DPIA become more complex because two processing environments and the linkage must be described. → Prepare one annex diagram and one data-flow table. Present the split as a privacy-by-design measure: the research database contains no identifiers and the key is held separately, which is exactly what the Karolinska REDCap policy requires.

## Strongest counterargument

The hybrid shifts the easy parts to REDCap and leaves the hard parts custom, while adding a seam.

Kurir must still do everything difficult:
- identity and BankID consent (REDCap cannot);
- identifiers and the key file (Karolinska forbids them in REDCap);
- 46elks SMS scheduling with DST, quiet hours and exactly-once-ish dispatch;
- 256-bit token pages and inbound SMS;
- the clinician queue and click-to-send feedback;
- per-participant audit, monitoring, backups and PITR.

REDCap removes the questionnaires, randomisation and research export, which are the parts a competent single system could build in perhaps 5–7 weeks.

In exchange the study gets:
- two processing environments and two processor chains in the DPIA and the ethics annex;
- two audit trails;
- a reconciliation seam where a withdrawal or allocation could be missed;
- a hard dependency on another organisation's REDCap policies (API tokens, DET, firewall, upgrade timing) that nobody on the team controls;
- survey pages that do not meet WCAG 2.1 AA, with a dated look for 16–25-year-olds, in a study that promises a non-stigmatising, motivating, co-designed experience;
- a PHP/MySQL platform with a steady XSS/SQLi patch stream, whose patch latency the team does not own;
- if Python is chosen, the loss of the owner's TypeScript fluency and of literal code reuse.

For n≈180 and one study, a single well-hardened system with one audit trail and one UX could be simpler to describe, validate and operate.

Why I still advocate A4: the parts REDCap removes are exactly where institutional familiarity and validation carry the most weight with statisticians, monitors, EPM and archive owners — allocation concealment, versioned instruments, research audit and ODM archive export. The seam is narrow (one study_id, five instruments over the API), and the dated kill criteria below switch to a single-system option early if it proves costly.

## Kill criteria

- K1 (by 2027-01-31): neither the Karolinska/Region Stockholm REDCap nor redcap.ki.se confirms in writing all three of: (a) this study and controller may use the instance; (b) an external server-side API user with import and export rights for specific instruments is permitted; (c) the API is reachable from the Kurir host, or DET can reach Kurir. Then switch to a single-system option, or to a commercial EDC only if a quote, EU hosting and an Art. 28 DPA are confirmed within 2 weeks.
- K2 (by 2027-02-28): the integration spike against a test project fails. The test covers: create record → export survey link → survey save detected by DET or poll → randomisation with a dummy table detected → checklist import → withdrawal detected. Failure means it does not run reliably in a 1-week soak (any lost or late-beyond-10-minute withdrawal or allocation event counts as failure).
- K3: the forskningshuvudman's DPO or the study DPIA rejects the two-environment split or the linkage design, or requires both systems under one processor.
- K4 (before G2): the accessibility audit of the configured REDCap surveys finds WCAG 2.1 AA failures in core participant flows that configuration cannot fix and the controller will not accept as declared deviations. Then the follow-up questionnaires move into Kurir, and A4 is re-costed against the single-system options.
- K5: the trial statistician, or a CTU review, judges REDCap's allocation concealment inadequate for this trial (e.g. admin visibility of the allocation table), and no institutional mitigation is offered.
- K6 (at design freeze, about 2027-02-15): the re-estimated Kurir effort exceeds about 75% of the best single-system option's total effort. At that point REDCap no longer removes enough to justify the seam.
- K7: the institution cannot commit to an LTS-only REDCap upgrade policy with advance notice during the RCT intervention period, or an upgrade breaks the integration more than once per phase.

## Verified facts

- [verified] KI runs REDCap at redcap.ki.se. Login is with KI-ID or eduID. Other Swedish and international academic users can log in but cannot create projects. Project requests are approved by a REDCap administrator, normally the same day. Contact: redcap@ki.se. — Search-engine extracts of staff.ki.se (Introduction to REDCap; Access to REDCap; FAQ). WebFetch to staff.ki.se was blocked in this session; the host must be allowed to re-check.
- [verified] Karolinska Universitetssjukhuset offers REDCap to care providers in Region Stockholm:
- data is stored on Region Stockholm servers and backed up every 24 h;
- login uses password plus two-factor authentication;
- only Region Stockholm employees can be project administrators, and invited external users are project members;
- clinical drug and device trials are reviewed before production;
- it may not be used as a quality register;
- contact: redcap.karolinska@regionstockholm.se. — Search-engine extracts of karolinska.se 'REDCap – datainsamling i kliniska studier'. WebFetch to www.karolinska.se was blocked; the host must be allowed to re-check.
- [verified] The Karolinska/Region Stockholm REDCap 'inte är utformat för att hantera identifierande personuppgifter, såsom personnummer och epost-adresser'. Data must be pseudonymised and the kodnyckel stored outside REDCap. Login deliberately does not use the e-tjänstekort, so that external parties can access it. — Search-engine extract of the karolinska.se REDCap page (Swedish wording quoted from the extract); fetch blocked.
- [verified] KI's REDCap e-consent guide:
- REDCap is not compatible with BankID, so another way to confirm the participant's identity is needed;
- KI provides 'KI Mall – E-consent (Svenska)' and an English template;
- e-consent may replace paper consent if guidelines are followed and the ethics approval covers it;
- e-consent may require identifiable data in REDCap. — Search-engine extracts of staff.ki.se/media/170138/download and medarbetare.ki.se/media/170285/download; fetch blocked.
- [unverified] KI activates REDCap external modules on request but does not support them. — Search-engine summary of KI REDCap pages; not seen verbatim.
- [verified] The REDCap randomisation module has three rights: Setup, Dashboard and Randomize. The allocation table is generated outside REDCap (R/SAS/Stata) and consumed top-down. Guides recommend that a statistician holds Setup and that the team stays blinded, including KI's guide. — Institutional guides: staff.ki.se/media/168266, WashU, UConn, Wake Forest, Wisconsin (search extracts).
- [verified] From REDCap v15:
- multiple independent randomisation models per project;
- a blinded/concealed allocation model using a plain text field;
- real-time-trigger randomisation when an instrument is saved and logic becomes true (optionally including survey respondents).
Duke reported these used in 211, 108 and 24 projects respectively as of 2025-06-19. — Yale REDCap Training 301 (2025); UChicago 'REDCap 16.1.14 New Features'; Duke scholars publication (search extracts).
- [verified] REDCap Automated Survey Invitation reminders re-send invitations if the participant has not completed the survey. This makes them interaction-based reminders in the sense of RC-03. — UW–Madison KB 121008; UConn ASI deep-dive guide (search extracts).
- [verified] REDCap's built-in SMS channels for survey invitations are the Twilio and Mosio integrations. Mosio is one-way: participants cannot reply to the SMS. — IU, Yale, UMich, Wake Forest REDCap guides (search extracts). That both companies are US-headquartered is general knowledge and was not checked in this session.
- [verified] REDCap's Data Entry Trigger sends an HTTP POST to one URL per project when a record or survey response is created or modified through the UI or a survey. API imports do not fire it. — REDCap KB (bdeveer.github.io RC-INTG-01), Samply integration docs, Calgary CCTS guide (search extracts).
- [unverified] Whether REDCap retries a failed Data Entry Trigger POST, and its exact payload fields. — No source found; the sources disagree on payload.
- [verified] The REDCap API method 'Export Survey Link' returns a unique survey URL per record, instrument, event and repeat instance. It requires API Export plus Survey Distribution Tools rights. Export Records can filter on last-modified date (dateRangeBegin). — REDCap KB RC-API-40 and RC-API-02; redcapAPI / REDCapR package docs (search extracts).
- [verified] REDCap eConsent 2.0 arrived in v14.5. One consent field holds the approved document; versions are added and viewable, and version numbers cannot be reused. Completed consents are saved automatically as PDFs in the File Repository's 'PDF Snapshot Archive', which cannot be disabled. — Yale 'Introducing eConsent 2.0' (2024-10-25); UConn step-by-step guide; UW–Madison KB 142489 (search extracts).
- [verified] REDCap Multi-Language Management lets surveys appear in several languages that respondents can switch between. All translations are supplied by the project; changes require draft mode in production. — Yale MLM decks (2023, 2025); Illinois, NYU, Wisconsin guides (search extracts).
- [verified] REDCap's system-level 2FA options include an authenticator app, e-mail, Twilio SMS/voice and Duo, chosen by the institution. — REDCap Control Center security settings page; IU, UT Southwestern, community KB (search extracts).
- [verified] Under the REDCap licence, a business or other for-profit organisation may not hold a licence or self-host. A commercial REDCap Cloud is licensed separately via nPhase. — projectredcap.org licence terms and FAQ (search extracts).
- [verified] REDCap requires MySQL or a derivative (MariaDB/Percona), not other SQL platforms. The 15.x line dropped PHP 7 and supports PHP 8.0–8.4. Releases come on LTS and Standard tracks; LTS 16.0.29 was released 2026-05-13. — projectredcap.org requirements page; institutional changelogs; BCM REDCap newsletter v16.0.29 (search extracts).
- [verified] REDCap security advisories:
- CVE-2024-37394/37395/37396: stored XSS including public surveys, fixed in 14.2.1;
- CVE-2024-56376: messenger stored XSS, fixed in 15.0.27 LTS and 15.4.3 Standard (2025-06-12);
- several SQL injection fixes in 2024–2025. — NVD entries; Trustwave SpiderLabs; Dark Reading; UConn February 2025 changelog (search extracts).
- [verified] REDCap surveys do not fully meet WCAG 2.1 AA:
- the UW–Madison evaluation (November 2023) found ARIA-bound labels, small default text and scaling issues;
- Aalto University's 2026 accessibility statement says the REDCap survey tool does not fully meet the requirements. — kb.wisc.edu/135801; aalto.fi accessibility statement for REDCap (search extracts).
- [verified] REDCap is Part 11-capable, but the institution is responsible for validating its instance and each project. — projectredcap.org regulated research page; NCATS working-group guidance (PMC); UW Part 11 service (search extracts).
- [verified] REDCap logging can include 'Page Views' (every URL visited per user), filterable by user and record, exportable, and available via API logtype page_view. — REDCap KB RC-LOG-01; UBC ARCS-14; epicentre-msf redcap R package (search extracts). How page views map to record IDs was not verified.
- [verified] REDCap public-survey bot protection uses Google reCAPTCHA. — Yale 'Safeguarding REDCap Public Surveys' (search extract).
- [unverified] The length and entropy of the REDCap survey-link hash ('s='). — No source found.
- [unverified] Castor offers EDC, ePRO/eCOA, eConsent and native randomisation, has an academic tier, and prices on quote. Its EU data-centre location was not confirmed. — castoredc.com marketing pages (search extracts).
- [unverified] Viedoc prices per study on quote, with ePRO and randomisation as add-ons. BankID-based eConsent was not confirmed. — viedoc.com pricing policy; Capterra (search extracts).
- [verified] Django 6.2 LTS: released April 2027, mainstream support to December 2027, extended support to April 2030. Django 5.2 LTS extended support ends April 2028. From 'Django 2028' releases are annual, each with 3 years of support. — djangoproject.com/download; Django weblog 2026-08-10 'annual release cycle' (search extracts).
- [verified] Node.js end-of-life dates: 22 on 2027-04-30, 24 on 2028-04-30, 26 in April 2029. From 27.x the plan is one major release per year, each becoming LTS. — nodejs.org release schedule and announcement; endoflife.date (search extracts).
- [verified] Python 3.14 receives security fixes until October 2030. — PEP 745; Anaconda support table (search extracts).
- [unverified] PostgreSQL 18 is supported until about November 2030, and PostgreSQL 17 until about November 2029. — PostgreSQL 5-year versioning policy, from memory; not checked in this session.
- [unverified] Each Go release is supported until two newer major releases exist, i.e. about one year. — Go release policy, from memory; not checked in this session.
- [verified] Idura (formerly Criipto, part of Stø) offers Swedish BankID. Integration is via its SDKs or any standard OpenID Connect library. Headless and CIBA flows are non-standard extras. — docs.idura.app Swedish BankID page; criipto.com (search extracts).
- [unverified] 46elks has servers in Sweden and supports webhooks for inbound SMS. Its DPA position is contradictory: 'signed DPA available on request' in llms.txt, while its GDPR page points to Directive 2002/58/EC. — 46elks.com/llms.txt and /gdpr; third-party listings (search extracts).
- [verified] The Egenvård and journalsystem source files worth porting conceptually total about 2.4k lines of TypeScript:
- egenvard tokens/generate.ts 104, sms/client.ts 132, sms/scheduler.ts 255, sms/webhook 165, weekly-review route 381, db/audit.ts 67, db/encryption.ts 126, jobs/sms-worker.ts 211;
- journalsystem 46elks delivery webhook 283, fetch-with-timeout 31, request-ip 43, bankid/* 366, bankid-login and state cookie 220. — wc -l run in this session on /home/user/egenvard and /home/user/journalsystem.
- [verified] Läkemedelsverket's reply: 'Om den programvara du beskriver enbart samlar in och visar individuella svar med hälsodata för terapeuten, utan att på något sätt behandla denna data, så kan det vara en avgörande omständighet …'. Answer #3: 'Ja, den omgivande kontexten kan medföra att ett annars generellt datainsamlingsverktyg bedöms som medicinteknisk produkt.' — /home/user/journalsystem/docs/läkemedelsverket-correspondance.md lines 231 and 239.
- [unverified] Whether REDCap at KI or Karolinska charges study fees, whether redcap.ki.se or the Karolinska REDCap allows API tokens for an external server and outbound DET, and which archive formats Regionarkivet accepts. — Not found. Ask redcap@ki.se, redcap.karolinska@regionstockholm.se and Regionarkivet.
