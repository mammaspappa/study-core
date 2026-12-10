<!-- Planning evidence, architecture options review 2026-12-09. Snapshot; not maintained. -->

# Advocate case — A2-egenvard-plus-study-core-service

**Option.** A2: Egenvård (TypeScript/Next.js) for content authoring and participant pages, plus a separate "Study Core" service written in Go. Study Core owns the enrolment state machine, consent ledger, randomisation, scheduling and SMS dispatch, safety review queue, clinician feedback, audit and export. It has its own PostgreSQL 18 database, and Egenvård holds no participant data.

**Summary.** A2 splits the system along the line the baseline defect register already draws. Egenvård's working parts stay: the content model and editor, the client-side participant renderer (PageRenderer is already a "use client" component that takes contentBlocks/formFields as props), the UI kit, next-intl sv/en, and the material export format terapistod-material/v1. Nearly every high-severity defect sits in the trial-critical core: SMS dispatch (BL-12 to BL-16), audit (BL-09), RLS and public routes (BL-04/05), consent (BL-30), retention (BL-17), export (BL-25), the review queue (BL-23) and team access (BL-11). A2 does not patch that core. It replaces it with a small, test-first Go service of roughly 9–13k LOC including tests.

Three choices make this more than a rewrite:
- **Participant pages become a static export served by Caddy.** No Node server sits on the participant path. Tokens travel in the URL fragment, so they never reach access logs, Referer headers or SMS link-preview bots. CSP connect-src 'self' blocks exfiltration from a compromised npm package.
- **Egenvård stores no participant personal data.** That shrinks its regulatory footprint to content authoring. Its non-MDR intended-use position (IUD v2.2) is untouched, and a Next.js CVE (CVE-2025-55182 CVSS 10, CVE-2025-29927 CVSS 9.1 for self-hosted standalone, which is Egenvård's output mode) cannot reach the trial database.
- **The MDR boundary is enforced in code, not only in prose.** Go package import rules are checked by an architecture test: the schedule, dispatch and participant-payload packages cannot import the answer-values package. Answer values are an opaque encrypted type that only the export writer and the staff review renderer can open. Reviewers can verify this objectively, which matters after CJEU C-427/24.

Go wins the language comparison on these grounds:
- a single static binary on a distroless image
- a stdlib that covers HTTP, crypto, contextual-escaping templates, embedded tzdata and CSV
- about 6 direct dependencies, the checksum database and govulncheck reachability analysis
- the Go 1 compatibility promise, which makes the short per-release support window (about one year) a routine bump
- the best fit for Claude Code's write-test-verify loop
- readability for a generalist maintainer at Klara Psykiatri after the project

The boundary carries most of A2's value and the language choice the least. That is why the kill criteria include falling back to the same boundary in TypeScript (A2-TS) if Klara Psykiatri cannot maintain Go. Pilot-ready target: 2027-05-31, latest 2027-07-15. RCT-ready target: 2027-10-31. Estimated effort: about 30 engineering-weeks, plus 25% contingency.

## Languages and stack

| Component | Choice | Alternatives compared | Why |
|---|---|---|---|
| Study Core service language | Go (1.26 now; track latest and latest-1; major bumps in Feb/Aug windows outside measurement points) | Scores 1–5 (5 = best). Criteria: M = maintainability by a generalist post-project / Swedish talent pool; L = runtime lifecycle 2027–2030; S = supply-chain footprint; C = correctness tooling for state machines and invariants; CC = Claude Code fit (generation plus fast verification loop); O = operations footprint; Lib = fit of libraries for Postgres, OIDC/BankID, crypto, time zones and CSV; U = upgrade burden. - Go: M4 L4 S5 C4 CC5 O5 Lib4 U4. Each release is supported only until two newer ones exist (about 12 months), but the Go 1 compatibility promise and GODEBUG settings (kept at least 2 years) make bumps near-trivial. Stdlib covers net/http, crypto/aes+GCM, crypto/hmac, crypto/subtle, html/template, encoding/csv and time/tzdata. pgx+sqlc give typed SQL. go-oidc is the OIDC library Idura's own docs name for Go. govulncheck reports only reachable vulnerabilities. Weakness: no sum types, so state machines need table-driven transitions plus exhaustiveness tests. - Elixir/Erlang OTP: M2 L3 S4 C4 CC3 O3 Lib4 U3. Supervision trees and Oban (a Postgres job queue; Pro is a paid licence) fit scheduling well, but OTP's strengths (massive concurrency, hot upgrades) do not matter at roughly 6,000 SMS over the trial. The talent pool is small. Elixir fixes bugs only on the latest minor and gives security patches for the last 5 minors. The OTP runtime has had a CVSS 10 pre-auth RCE (CVE-2025-32433, SSH daemon, in CISA KEV). It would not be exposed here, but it shows that runtime CVE exposure is real. - Kotlin/JVM (Ktor or Spring Boot): M4 L5 S2–3 C5 CC3–4 O3 Lib5 U3. Java 25 LTS is supported by Temurin until at least Sep 2033, the best lifecycle of all options. Sealed classes plus exhaustive `when` model state machines well. Against it: a heavier runtime and memory, slow Gradle builds that lengthen Claude Code loops, annotation magic in Spring that hides behaviour from reviewers, roughly 12–13-month OSS support per Spring Boot minor (secondary sources conflict), and large transitive dependency trees. The runner-up if Klara Psykiatri or Region Stockholm IT runs JVM shops. - Rust (axum/sqlx): M2 L4 S3 C5 CC3 O5 Lib3 U4. The strongest compile-time guarantees, but only the latest stable is patched on a 6-week train, async/tokio adds complexity, compiles are slow, and very few likely maintainers exist at a psychiatry provider. Overkill for an I/O-bound service at this volume. - Python (FastAPI or Django + Procrastinate/Celery): M5 L4 S2–3 C2–3 CC5 O4 Lib5 U3. The best-known language among researchers and statisticians; Python 3.14 is supported to Oct 2030. Against it: optional typing for an audit-critical state machine, a larger PyPI dependency surface, and runtime and package drift. A close second on maintainability; it loses on invariant enforcement and supply chain. - TypeScript/Node, baseline (same boundary, "A2-TS"): M4 L3 S2 C3 CC5 O4 Lib5 U3. One language with Egenvård, but Node 24 ends 2028-04-30 and Node 26 ends 2029-04-30 (two forced majors in the study). The npm ecosystem suffered the chalk/debug hijack (2025-09-08) and the Shai-Hulud worm (CISA: over 500 packages, 2025-09-23). Kept as the explicit fallback (kill criterion K3). | The service's hard problems are data-integrity problems: atomic claims, idempotency, fail-closed audit in the same transaction, DST-correct local dates and complete review queues. They are not concurrency or throughput problems. The best language is therefore the one that minimises hidden behaviour, dependencies and runtime surface, maximises how easily a future generalist can read the code, and gives Claude Code a sub-second compile-test loop with race detection, fuzzing and architecture tests. Go does that, and its short per-release support is offset by the compatibility promise. Go also lets package boundaries enforce the MDR invariants (T1–T5) mechanically. |
| Study Core data store | PostgreSQL 18 in a separate cluster/database owned by Study Core. Schemas: identity, research, ops, audit. Roles: sc_public, sc_staff, sc_worker, sc_migrator, sc_export, sc_monitor. The app roles have no DELETE grant on research tables. | PostgreSQL 17 (end of life about Nov 2029, before the 2030-01-01 project close). PostgreSQL 16 (Egenvård's current version, end of life about Nov 2028, in the middle of 12-month follow-up). A shared DB with Egenvård (rejected: two migration tools, Prisma and Go, on one schema; mixed security classes; reintroduces the RLS problems of BL-04/05). SQLite (rejected: PITR, concurrency, operator tooling). | PG 18 is the only current major whose 5-year community support (end about Nov 2030) covers the whole study, so no major upgrade is needed during follow-up. A separate database gives an independent backup/PITR regime, independent deploys, and grants that make 'no wrong auto-purge' structural: the application cannot DELETE. |
| Study Core DB access and migrations | pgx v5 connection pools (one pool per DB role in the same process: public handlers use sc_public, which may only EXECUTE SECURITY DEFINER functions), sqlc-generated typed queries, embedded forward-only SQL migrations. | GORM/ent (an ORM layer hides the SQL that auditors need to read), raw database/sql (more boilerplate), Prisma (TypeScript only). | SQL stays the reviewable source of truth. sqlc gives compile-time type checks, so Claude Code's errors surface at build time. Separate pools per role mean a bug in a public handler cannot read arbitrary tables. |
| Scheduling and SMS dispatch | A hand-rolled dispatch table (the dispatch row itself is the trial record), claimed with SELECT … FOR UPDATE SKIP LOCKED, and a single-leader worker using a Postgres advisory lock. Materialisation is deterministic, done in advance, and guarded by a UNIQUE (participant, kind, study_day) constraint. River is a possible library for non-trial background jobs only. | pg-boss in-process (Egenvård today: the worker starts in every Next process, runs on UTC cron and makes no claims, BL-12). River (Go, Postgres, transactional enqueue, unique jobs; time-zone handling of periodic jobs is UNVERIFIED). Oban (Elixir). Temporal (a heavy extra cluster). OS cron plus scripts (no transactional coupling). | Dispatch is about 300 lines of code whose correctness has to be auditable row by row. Owning it avoids a job library's semantics standing between the protocol and the evidence of what was sent. |
| Staff console (research team UI) | Server-rendered Go html/template (contextual auto-escaping), semantic HTML, strict CSP with no inline script, optionally one vendored and hash-pinned htmx file; no npm. | Egenvård Next.js staff UI behind a backend-for-frontend (rejected: it puts Next.js on the authenticated participant-data path and needs session propagation across services). A React SPA (rejected: a second build chain for staff). REDCap UI (only if K5 fires). | Authorisation, the arm guard, audit and UI then run in one process with one session model. About 15 screens. Accessible server-rendered HTML is simple to audit against WCAG. |
| Staff authentication (mandatory MFA) | BankID through the Idura OIDC broker, using coreos/go-oidc + golang.org/x/oauth2 with PKCE, nonce and JWKS verification. WebAuthn passkeys (go-webauthn) as the second path. Server-side sessions in Postgres: HttpOnly, Secure, SameSite=Strict, 8 h maximum, idle timeout, CSRF tokens. | Keycloak (another service to patch for 3+ years). next-auth v4 (TypeScript, maintenance mode, BL-10 defects). TOTP only (phishable; allowed only as an RDR-approved fallback). | Idura documents that any standard OIDC library works and names go-oidc. BankID plus passkeys gives phishing-resistant MFA without a password database. |
| Participant pages (F1, F2, F4, F5, F8, F10) | Egenvård React components (PageRenderer, a trimmed BundleRenderer, the radix UI kit, next-intl sv/en) built with Next.js `output: 'export'` into immutable, hash-named static directories served by Caddy. The token is read from location.hash and POSTed to the same-origin Study Core API. No cookies, no trackers, self-hosted fonts, CSP default-src 'self'. | Next.js standalone server without DB access (the fallback if the static export spike fails). Go-template participant pages (a full UX rewrite, slower focus-group iteration). Vite SPA (one more build tool). | This keeps the co-designable React UX and existing components while removing every server-side Node/RSC attack surface from the public path. Node becomes build-time only, so Node's end-of-life dates stop threatening participant uptime. |
| Content authoring and content freeze (F13) | The existing Egenvård Next.js app in a 'study-authoring' mode: internal or VPN-only, MFA mandatory, journal/AI/retention/branching disabled. It is extended with item codes, option codes, SMS templates, information texts and a crisis block. A new export, egenvard-content-release/v1 (an extension of the existing terapistod-material/v1 export), is committed to git (content-as-code), approved by PR and tag, then imported by `studyctl content import` with SHA-256 manifest verification. | YAML files only (no WYSIWYG preview for clinicians or co-design). REDCap instrument designer (no checklist/SMS UX). Authoring inside Study Core (rebuilds an editor that already exists). | Clinicians and focus groups see true previews. The frozen release is byte-identical in git, in Study Core and in what was rendered to participants, which gives CONSORT-EHEALTH 5-iii traceability. |
| Cryptography and keys | Go stdlib AES-256-GCM field encryption with a key ring (key id per ciphertext, for annual rotation); HMAC-SHA256 blind index on phone numbers; tokens of 256 bits derived as HMAC(K_tok, dispatch_id‖nonce), looked up by SHA-256 hash. filippo.io/age seals the allocation list and the export key file to named recipients. A daily audit hash-chain anchor is sent to the PI and data manager. | pgcrypto (keys travel into DB sessions). HashiCorp Vault (an extra service). Egenvård's format (compatible but not needed, since no data is shared). | Minimal, auditable primitives. Deterministic token derivation lets a retried SMS carry the same link (no double counting) without ever storing raw tokens. |
| Edge, deployment and runtime | Caddy 2 (TLS, routing, coarse rate limits), Docker Compose on EU VMs from a Swedish or EU-owned provider (to be named, BL-40), distroless static Go image pinned by digest, separate staging and production. Study Core runs as two containers: api (public and staff listeners on separate ports and hostnames) and worker (single replica, leader-locked). | Kubernetes (excess operations for one study). A bare systemd binary (trivial with Go; documented as the post-project fallback). nginx. | It matches the operator's existing Caddy/Compose knowledge from journalsystem and Egenvård, and the static binary keeps a low-operations escape hatch for Klara Psykiatri. |
| Backups, PITR and monitoring | Port the journalsystem bash chain (basebackup.sh, docker/pg-config/wal-archive.sh and wal-restore.sh, pitr-restore.sh, wal-cleanup.sh, cron-watchdog.sh, scripts/lib/alert.sh) to the Study Core cluster: encrypted to EU object storage, quarterly restore drill plus a PITR drill before each phase. Monitoring: /healthz, /readyz (DB, migrations, worker heartbeat), /version, a 21:45 local daily-send reconciliation, an external EU or self-hosted uptime monitor, and SMS/e-mail alerts. | pgBackRest/WAL-G (mature, but new to the operator). Egenvård's backup scripts (broken: no basebackup, PITR stub, BL-26). | These scripts are language-agnostic, already drilled in journalsystem (pitr-restore-drill.sh exists), and known to the owner. A missed daily send is a protocol deviation, so send reconciliation is a first-class monitor. |
| CI and supply chain | GitHub Actions. Go: go vet, staticcheck, govulncheck, `go test -race`, fuzz smoke, sqlc diff check, migration smoke test against a PG18 service container, architecture/invariant tests, SBOM (syft) plus image scan (grype or trivy). Egenvård: pnpm 11 with frozen lockfile and minimumReleaseAge (the journalsystem pattern), audit gate, Playwright plus axe accessibility tests, contract tests against shared JSON Schema/OpenAPI fixtures. Renovate for both. | Dependabot (fewer grouping controls). No scanning (status quo: all 22 Egenvård CI runs failed, audit failures ignored). | Go's checksum database and roughly 6 direct dependencies make the trial-critical service's supply chain small and inspectable. The remaining npm risk is confined to build time and a browser bundle constrained by CSP. |

## Architecture

COMPONENTS

1. Participant shell (built from the Egenvård repo, static).
- Public pages: study information, interest registration, privacy notice, accessibility statement (tillgänglighetsredogörelse).
- Token pages: /k (consent), /s (screening), /b (baseline), /d (daily checklist), /f (follow-up), /avbryt (withdraw).
- A static crisis block is rendered in the layout of every page, with a bundled fallback copy used when the API is unreachable.
- Links look like https://<neutral-host>/d#<43-char base64url token>. The hash is never sent to any server; the shell POSTs it in the request body.
- Each build is served from an immutable directory named by its build hash, and the shell sends X-Shell-Build so Study Core can record it.

2. Study Core (new Go repo, single binary).
- `studycore api` exposes a public JSON API on one port and a staff HTML console on another, each on its own hostname.
- `studycore worker` runs the materialiser, dispatcher, reconciler, daily send audit and invariant checks.
- `studyctl` is the CLI for the data manager and operator: content import, allocation import, export, audit-chain verify, staff provisioning, key rotation.
- Main packages:
  - enrolment: a table-driven state machine with an append-only transition log
  - consent: the ledger
  - ethics: approval and trial-registration gates
  - content: release import and verification
  - schedule: the materialiser
  - dispatch and sms46elks: the adapter, plus a fake for tests
  - tokens; capture: validation against the frozen schema
  - review: queue and referral
  - feedback; randomise; withdrawal
  - audit: hash chain, fail-closed
  - export; authn; authz (capability matrix); web/staff; api/public; ops
- Architecture tests (a go list -deps check) enforce that schedule, dispatch, api/public payload and feedback never import capture/values. Only export and web/staff/review may open the opaque answer type.

3. Content authoring: the Egenvård Next.js server in study-authoring mode.
- Internal or VPN-only, MFA mandatory.
- Its DB holds content only: no participant, phone or response data.
- It exports egenvard-content-release/v1, which goes into git via PR and tag.

4. Data stores.
- PostgreSQL 18 for Study Core, with schemas identity (encrypted name, phone, DOB, optional personnummer hash, phone blind index), research (pseudonymous study code and all study records), ops and audit.
- The small existing Egenvård Postgres database holds content.
- No shared database.

5. Edge: Caddy.
- Participant host: /api/p/* goes to the Study Core public port; everything else goes to the static shell.
- Staff host: goes to the Study Core staff port, optionally IP-restricted.
- Authoring host: internal only.
- Webhook paths are reachable only from 46elks IP ranges.

6. External services: 46elks (SMS out, delivery reports (DLR), inbound SMS; a virtual number so replies and STOPP work, BL-14), Idura OIDC (BankID for staff and for participant e-consent), EU object storage (encrypted backups), and an uptime monitor (self-hosted on a separate EU host, or an EU SaaS).

SERVICE BOUNDARY AND CONTRACTS (the contracts live in Study Core /contracts; Egenvård vendors a pinned copy, and CI in both repos validates shared golden fixtures)

C1 Content Release Bundle, egenvard-content-release/v1 (JSON Schema).
- Manifest fields: releaseId, study, phase, locales, createdAt, createdBy, sourceCommit, and items[] with kind, key, version and sha256.
- Item kinds: page, instrument, sms_template, information_text, crisis_block, goal_catalogue.
- Instruments carry instrumentCode, itemCode, type, options[{code, value, label{sv,en}}], required and min/max.
- SMS templates allow only whitelisted placeholders ({link}, {dag}, {av}). A GSM-7/UCS-2 segment count is precomputed and checked again on import.
- Information texts carry an ethics-approval binding.
- On import, Study Core rejects schema or hash mismatches, unknown placeholders, and terms from the forbidden-terms list (behandling, terapi, diagnos and efficacy phrases; RC-08/09).
- Activation requires an approval record: approver, date, and the PI's "ändringsansökan needed?" assessment (RC-26).

C2 Participant API, /api/p/v1 (OpenAPI 3.1, same-origin, Cache-Control: no-store, generic errors).
- POST interest/start {phone, pow} returns 202. POST interest/verify {phone, otp} returns a token.
- POST page/resolve {token} returns a PagePayload: {kind, releaseId, blocks, fields, position{day,of}|null, goalEcho|null, crisisBlock, alreadySubmitted, expiresAt, actions[]}.
- POST page/submit {token, idempotencyKey, answers[{itemCode, optionCode|text|number}]} returns accepted or duplicate.
- POST page/opened {token} creates a server-timestamped open event.
- Consent: POST consent/bankid/start {token}; GET consent/bankid/callback (owned by Study Core); POST consent/otp-sign {token, otp}.
- POST withdraw {token, scope: intervention_only | all_further_contact}. POST preferences {token, sendTimeLocal}, allowed only within the protocol window.

C3 Webhooks.
- POST /hooks/46elks/dlr?d=<dispatchId>&s=<HMAC>, protected by IP allowlist and HMAC.
- POST /hooks/46elks/inbound, protected by IP allowlist and a check that the destination is our number.

C4 Allocation list: CSV (stratum, seq, armCode), age-encrypted to the Study Core allocation recipient. Its SHA-256 commitment is recorded at import and handed to the statistician.

C5 Export package (see F12): files plus manifest.json with SHA-256 of each file. The key file is age-encrypted to the data manager. An audit row records the manifest hash.

C6 Ops endpoints: /healthz, /readyz, /version (git SHA, build time, active content releases per phase). There is also a read-only monitoring JSON for counts.

Events: no message bus. Every state change writes an append-only domain event in the same transaction as the change (outbox style). That event table is the single source for adherence, CONSORT counts, the per-participant version trace and export. Egenvård receives no events because it holds no participant state. Rejected alternatives:
- a shared DB: mixed security classes, two migrators, RLS complexity
- Kafka or NATS: operations burden
- Study Core as a dispatch-only sidecar with Egenvård as the system of record: this keeps the defective paths BL-04/05/09/19/21/23

DISPATCH DESIGN (F5)

1. At phase activation (intervention start or crossover), the materialiser deterministically creates 28 daily_checklist rows and the measurement invitations (4 w, 3 m, 6 m, 12 m). Each row gets its local date and a send_at in UTC computed with embedded Europe/Stockholm tzdata. Nothing in this computation takes response data as input.
2. Every 15 s, the worker runs SELECT … FOR UPDATE SKIP LOCKED LIMIT 20 over rows that are due and inside the quiet-hours window (for example 07:00–21:00, configurable per phase). Participant-chosen times are validated to lie inside this window, which also removes DST ambiguity. Inside the same transaction it:
   - re-checks the gates: participant status, active consent, not withdrawn, phase/arm matches the message kind, ethics approval in force, release active
   - derives the token
   - sets status to sending, increments the attempt counter and writes audit
3. It then calls 46elks with a 10 s timeout and whendelivered set to the dispatch-id URL.
   - 2xx: status becomes sent, with the provider id stored.
   - Definite 4xx: status becomes failed_permanent and a deviation is recorded.
   - Timeout or 5xx: status becomes unknown.
4. The reconciler resolves unknown rows from the DLR keyed by dispatch id, or retries with the same token while the local window is open (at most 3 attempts). Once the window closes, the row becomes missed and a system-generated protocol_deviation is written.
5. The 21:45 daily send audit compares expected, sent and delivered counts and pages the operator.

Property tests cover DST transitions on 2027-03-28, 2027-10-31, 2028-03-26, 2028-10-29, 2029-03-25 and 2029-10-28.

TRIAL STATE MACHINE

registered → otp_verified → screening_submitted → eligibility_decided(eligible|ineligible, by a named researcher) → consent_pending → (maturity_assessed | guardian_consented, for ages 16–17) → consented → baseline_submitted → allocated(intervention|waitlist; the pilot is single-arm) → intervention_active | waiting → crossover_active (wait-list) → follow_up → completed.

withdrawn(scope) and lost_to_follow_up are reachable from any active state. Every transition has an allow-list and is tested.

COVERAGE OF F1–F15 (details in coverageOfNeeds)

- F1, F2, F4, F5, F8, F10 participant side: static shell plus the C2 API.
- F2, F3, F4, F6, F7, F9, F10, F11, F12, F13 logic: Study Core.
- F13 authoring and freeze: Egenvård plus git.
- F14: Compose/Caddy/PG18 plus the ported journalsystem operations chain.
- F15: the shell (WCAG, mobile-first) and the server-rendered staff console.

## Coverage of needs F1–F15

- **F1 Public study information, interest registration, phone OTP, abuse protection, no trackers**: Static information pages in the shell (no cookies, no third-party scripts or fonts, CSP default-src 'self'). The interest form posts to /api/p/v1/interest/start. Defences against SMS pumping and bots:
- Swedish mobile numbers only (+46 7…).
- A self-hosted proof-of-work challenge computed in the browser (no reCAPTCHA or other tracker) plus a honeypot field.
- Per-IP and per-number rate limits in Postgres (shared across processes, fixing BL-34), plus Caddy rate limits.
- A global daily OTP budget with an operator alert on breach.
- OTPs are 6 digits, hashed, valid 10 minutes, at most 5 attempts.
Only minimal data is stored before consent. Interest records from ineligible people follow a controller gallring decision and are never purged automatically (RC-19).
- **F2 Versioned information/consent texts tied to each ethics approval; e-consent with identity assurance; minors 16–17 per 18 §; documented consent**: An ethics_approval record (EPM Dnr, sub-study, decision date, protocol version, bound information_text release) and a trial_registration record are hard gates: no consent, screening or SMS for a sub-study without them (RC-14, RC-23). The information text is a frozen content item. The consent record is append-only and stores:
- the text item hash and release id
- the method: BankID through Idura OIDC (authentication time and a personnummer HMAC from the id_token), or SMS OTP combined with a researcher-recorded oral information call
- the granter: participant or guardian
- the scopes consented
- age at consent, computed from DOB at the event
For 16–17-year-olds, consent stays pending until a named researcher records a maturity assessment (method, outcome, date). If the participant is judged not mature, the guardian path follows: guardian information links, and per-guardian BankID consent for both guardians where the approval requires it. The path can be switched off if the protocol excludes non-mature minors. The rule is data-driven per approval, because SFS 2026:1229 may change 18 § from 2027-07-01. GDPR basis is recorded separately as 6(1)(e)+9(2)(j); consent is never modelled as Art. 6(1)(a) (RC-17). Re-consent is triggered when a new approved text version is activated.
- **F3 Screening questionnaire; human eligibility decision**: Screening is a frozen instrument rendered by the shell, with raw coded answers stored. The staff console shows the raw answers to a researcher with the 'decide eligibility' capability. The decision (eligible/ineligible plus a reason code from a protocol list, and free text) is a named click, and both the read and the decision are audited. No automated eligibility exists beyond hard demographic bounds (age 16–25 from DOB), which are non-clinical and shown, not decided. No scores, cut-offs or colours (RC-04, T4).
- **F4 Baseline; concealed 1:1 randomisation (stratified/blocked; sequence by independent statistician); pilot single-arm**: The statistician generates the sequence offline and encrypts the CSV (stratum, seq, armCode) to the Study Core age recipient. `studyctl allocation import` stores encrypted slots and records the file's SHA-256 commitment, which goes back to the statistician. No endpoint or UI can list unconsumed slots.

A research assistant clicks 'Randomise' only when all preconditions hold: eligible, consent effective, baseline submitted, RCT approval and registration in force. In one transaction the system then locks the lowest unconsumed slot of the stratum, decrypts it, writes the allocation (slot id, actor, time, system version) and the audit row.

Strata are recorded at baseline from non-clinical variables (for example sex/gender and age band). If the statistician wants stratification by symptom severity, that needs an RDR, because applying a cut-off would be interpretation (T2/T4). After the trial the statistician verifies the consumed slots against the commitment. The pilot phase config is arms=[intervention] and randomisation=none.
- **F5 Daily SMS for 28 days at a participant-chosen local time; 256-bit hashed token links; daily checklist with 3 focus areas and the personal-goal echo; quiet hours; exactly-once-ish dispatch; delivery receipts; 46elks**: See the dispatch design in architecture. The send time is chosen at baseline within the protocol window and stored as a local wall-clock time. The UTC send instant is computed per local date from embedded tzdata. The schedule is fixed in advance and never depends on responses, which satisfies RC-03 and T3 by construction and is enforced by the import-rule test.

The token is base64url of HMAC-SHA256 over dispatch_id and a nonce (256 bits). It is looked up by SHA-256 hash, so a retry sends the same link. Validity ends at the close of the study day plus a protocol grace period. Opens are recorded as server-time events and are never consumed by link previews, because the token is in the fragment (fixes BL-21).

The checklist payload contains the frozen checklist items for the three focus areas, the participant's self-chosen goal (taken from encrypted preferences, not from answers) and factual position text 'Dag N av 28' derived from the schedule. Submissions are idempotent per token plus idempotencyKey and validated against the frozen schema (fixes BL-19). Delivery reports arrive by HMAC'd dispatch-id callbacks from the IP-allowlisted 46elks source. SMS bodies are neutral, with a neutral host and sender (RC-10), and Swedish text fits GSM-7 in about 1 segment with the 43-character token.
- **F6 Clinician feedback twice weekly, always click-to-send by a named clinician; history; inbound replies stored and shown; wrong-arm guard**: The staff console has a feedback worklist: participants in an active intervention or crossover phase, with the date of the last feedback sent. This is factual and based on clinician activity only; an RDR documents it. The composer is free text with a live GSM-7/UCS-2 segment counter and a maximum of 3 segments.

Sending is a POST by the logged-in clinician with a CSRF token. The server re-checks phase and arm (a wait-list participant during waiting gets 409), consent, withdrawal status and quiet hours. It stores the message encrypted with author, SHA-256 and the DLR status. The full feedback history per participant is shown and exported as events.

No templating from responses, no scheduling, no batching and no AI: the code is absent, not just disabled (RC-06/07, T6/T7). Inbound SMS go to an encrypted inbound_sms table, appear in the participant timeline and create a review item in the same transaction (fixes BL-13).
- **F7 Complete clinician review queue of all incoming data, referral record, static crisis information, no automated alerts/flags/thresholds**: Every submission and every inbound SMS is inserted through one function that also inserts its review_item in the same transaction. A deferred constraint and a nightly invariant query (submissions without a review item must be 0, otherwise the operator is paged) make the queue complete by construction.

The queue shows true totals, is paginated, and is ordered by age only, oldest first, never by content. Review marks are recorded per item by a named clinician, with per-participant audit. A referral record is clinician-entered: date, destination (ordinary care, företagshälsovård, 1177/112 advice), participant informed, and notes. If PDL applies, the clinical note goes to Klara Psykiatri's ordinary journal system, kept outside the study system.

Crisis information is a mandatory content item, rendered on every shell page including error states. No score, threshold, keyword scan or flag exists anywhere. The architecture test forbids the review package from computing over values; it may only render them. An optional unconditional, content-independent auto-acknowledgement of inbound SMS with static crisis text is possible only by RDR (RC-03).
- **F8 Follow-ups at 4 weeks, 3, 6 and 12 months with windows; ISI, PSS-10, turnover intention, sickness absence, recovery behaviours, demographics incl. sex/gender; validated Swedish versions; item codes; raw storage; offline scoring**: Measurement invitations are materialised at allocation with protocol windows (open and close dates). Tokens stay valid for the window. The instruments are frozen content items with instrumentCode and itemCode (for example isi_1 to isi_7, pss10_1 to pss10_10, with reverse-keyed items documented in the codebook). Answers are stored as option codes and values, never as label text, which fixes BL-20's Swedish-text matching, together with the item hash.

The platform does no scoring at all. Scoring and LMM/ITT analysis are done offline from the export. ISI and PSS-10 item texts come from the versions the ethics application approves; licences must be checked. journalsystem's seed definitions are a starting point only, since their wording is paraphrased (PSS-10 reverse keying not applied).

Whether to send reminders for unanswered questionnaires is an RDR decision. The default is none. A research assistant may send a manual, named, click-to-send reminder from a factual 'window open, not submitted' list.
- **F9 Wait-list crossover after the 4-week measurement**: At allocation, wait-list participants get a fixed crossover date: the close of the 4-week window, or a protocol-defined day. Optionally a research assistant clicks 'start crossover' after the 4-week measurement. Crossover is never triggered by the participant's submission, which avoids T3. The materialiser then creates the 28-day schedule with the same frozen release (or the release active for crossover, recorded). The arm guard blocks daily SMS and feedback for wait-list participants before crossover, through a DB check plus an application check.
- **F10 Withdrawal by link, STOPP or staff record; immediate stop of all sends; earlier data retained per 19 §; erasure case by case**: All three channels call one function, withdrawParticipant(scope, channel, actor). In one transaction it:
- writes the withdrawal record
- cancels every due, sending or unknown dispatch
- revokes all tokens
- blocks feedback
- transitions the state and writes audit

The link channel is /avbryt with an optional reason that is never required. STOPP matching is tolerant (Unicode case-fold, punctuation stripped, 'stopp', 'stop', 'STOPP.' and so on) and applies to all active enrolments with that phone blind index in the study, not just the first match (fixes BL-14). Staff withdrawals are recorded in the console.

Scopes are 'intervention only' and 'all further contact'. Data collected earlier is kept (19 §; ITT). Erasure requests open an erasure_case for the controller's decision under Art. 17(3)(d) and archive law. The application has no DELETE grant, so any executed erasure is a dual-control `studyctl` procedure with audit. An optional single confirmation SMS after STOPP requires an RDR.
- **F11 Research team roles, mandatory MFA, per-participant immutable audit, loggutdrag, systematic log review**: study_member rows (user, study, role, valid_from, valid_to) feed a capability matrix:
- PI: approvals, release activation, export authorisation.
- Clinician: identity and contact view, responses, feedback, review, referral.
- Research assistant: enrolment, eligibility, randomise, crossover, withdrawal; no clinical free text.
- Statistician: blinded, pseudonymised export only; no identity.
- Data manager: export, key file, allocation import.
- Monitor: read-only audit and CONSORT counts.
There is no employer or union role (RC-20).

MFA is mandatory: BankID through Idura or WebAuthn, with no password login.

Audit:
- audit_event has a participant_id column, a request id and a trusted client IP (last proxy hop).
- It is written in the same transaction as the action, so it fails closed (fixes BL-09).
- Reads are audited too.
- Rows form a hash chain with prev_hash; UPDATE/DELETE are revoked and guarded by a trigger; `studyctl audit verify` checks the chain; the daily chain head is anchored by e-mail to the PI and data manager.

Loggutdrag per participant is available as CSV/PDF. A quarterly log-review report covers accesses per user and action, off-hours access, access outside assignment, and exports, with a recorded reviewer sign-off (the HSLF-FS-style logguppföljning pattern).
- **F12 Pseudonymised long-format export, codebook, separate key file; blinded arm coding; CONSORT flow counts; adherence from raw events; archive handover; no wrong auto-purges**: `studyctl export --blind` is run by the data manager with the PI's authorisation recorded. It writes:
- data_long.csv: study code, phase, arm code A/B, timepoint, instrument, item, option code, value, release id, item hash, server time, token or dispatch id
- participants.csv: pseudonymised; sex/gender, age band, strata, status, dates
- events.csv: dispatch, attempt, DLR, open, submit, feedback sent, inbound, review, withdrawal; adherence (more than 70% of modules/responses) is computed offline from this file
- consent_events.csv
- codebook.csv and codebook.json, generated from the frozen releases
- the content_releases folder, changelog.md and manifest.json with SHA-256 of each file
key_file.csv.age (study code to identity) is a separate file, encrypted to the data manager. The arm-code mapping is sealed separately for unblinding.

CONSORT flow counts (assessed, excluded with reasons, randomised, allocated, received, lost, analysed) come from the state-machine log and are shown to staff only.

Archive handover to the forskningshuvudman at close uses the export plus the full audit log plus releases plus the change log in open formats. No purge job exists, because the application has no DELETE grant (BL-16/17 structurally impossible). Gallring happens only by recorded controller decision, through a dual-control CLI procedure (RC-19).
- **F13 Content and SMS-template freeze per phase, release tagging, dated change log, per-participant trace of delivered versions**: Content-as-code. Egenvård exports a release candidate. A PR in the content repo requires PI approval and the 'ändringsansökan needed?' assessment, and is then tagged content/<phase>-<semver>. `studyctl content import` verifies the manifest hashes, and activation is recorded in phase_activation as the triple (studycore version, content release, shell build hash).

Every dispatch, page payload, submission and open event stores the release id, item hash, Study Core git SHA and shell build id. Study Core refuses to activate a phase without a frozen, approved release and refuses edits to activated releases, because they are immutable. A dated change log (implementation-plan §13 style) plus a CONSORT-EHEALTH 5-iii change note is generated from phase activations and release diffs.
- **F14 Operations for 3+ years: EU hosting, encrypted backups plus PITR, monitoring and heartbeats, patch cadence, post-project maintenance by Klara Psykiatri**: EU VM(s) from a named Swedish or EU provider (BL-40, a human action). Backups use the ported journalsystem chain: weekly base backup, WAL archived every 5 minutes (gzip plus AES, to EU object storage with object lock), daily logical dump, quarterly restore drill, and a PITR drill before the pilot and before the RCT. RPO is under 5 minutes; RTO is under 4 hours (manual).

Monitoring: worker heartbeat table, a cron watchdog, the 21:45 daily-send reconciliation that pages on any missed or unknown send, an external uptime check on /readyz, and disk, certificate and backup-age checks.

Patching: monthly window (Go patch release, dependencies via Renovate, OS through unattended-upgrades); critical fixes within 72 h; Go majors in Feb/Aug outside measurement points; PG18 throughout. Runbooks, ADRs, a threat model and `studyctl` are handed over to Klara Psykiatri (see operationsAndMaintenance).
- **F15 WCAG 2.1 AA (DOS-lagen), mobile-first, participant language**: The shell reuses Egenvård's radix-based components (accessible primitives) in a mobile-first layout. CI runs Playwright plus axe on every page and state. Manual checks with VoiceOver on iOS and TalkBack on Android are done before each freeze. There are no time limits on forms, the error summary is announced, text is plain-language Swedish for 16–25-year-olds, and zoom is not blocked. The controller publishes the accessibility statement as a static page. The staff console is semantic server-rendered HTML checked with axe. Languages: Swedish by default; English is cheap because next-intl sv/en and Study Core's locale-neutral coded storage already exist; others are costed in participantLanguages.

## Reuse

REUSED AS CODE (TypeScript, Egenvård)
- Participant rendering: PageRenderer (already a "use client" component taking contentBlocks/formFields props; react-hook-form) and BundleRenderer, minus GroupProgressBar and the percentage display, which are deliberately excluded (BL-22, T1).
- The radix-based UI kit, Tailwind styling, the next-intl sv/en infrastructure and the messages files, after a copy review for care framing (BL-38).
- The material editor, the ContentBlock and MaterialFormField model, and the system-template format for instruments.
- The existing material export ($schema terapistod-material/v1). It is extended into egenvard-content-release/v1 by adding itemCode, option codes, SMS template, information text and crisis item kinds, and hashes.
- The DEPLOYMENT_MODE env-gating precedent (src/lib/deployment.ts), used for a 'study-authoring' mode that disables the journal, Veckoöversikt AI, branching, retention jobs and the participant routes.
- The only participant page that needs rewriting is the server page src/app/[locale]/(patient)/material/[token]/page.tsx (313 lines, direct Prisma queries). It becomes a static page that fetches from the Study Core API.

REUSED AS CODE (language-agnostic, from journalsystem)
- Operations scripts: basebackup.sh, docker/pg-config/wal-archive.sh and wal-restore.sh, pitr-restore.sh, pitr-restore-drill.sh, wal-cleanup.sh, cron-watchdog.sh, scripts/lib/alert.sh, sync-env-prod.sh, plus the deploy-update.sh { … } grouping and re-exec guard. They are retargeted from journalsystem/egenvard names to the studycore database.
- The CI pattern (docs-only skip, audit gate, migration smoke test, image scan).
- The PR template with its compliance section, extended with the playbook's MDR-boundary and ethics sections.
- Process documents as templates: andringsstyrning.md change classes, the software-lifecycle.md structure (IEC 62304-inspired, as LMV reply #6 recommends), the risk-file layout, the ADR format and the progress tracker.

REUSED AS DATA
- ISI and PSS-10 item structures from journalsystem prisma/seed-forms.ts, converted to coded instruments. Wording must be replaced by the ethics-approved validated Swedish versions, and licences checked.
- Test vectors from the Egenvård and journalsystem unit tests: token format, personnummer and Luhn cases, age-boundary cases, consent append-only behaviour. These are ported into Go table tests as a behavioural specification.

REUSED AS CONCEPT (re-implemented in Go, because the language changes)
- Token links with 256-bit randomness, hashed storage, expiry and revocation (from Egenvård).
- The append-only ConsentRecord with method and guardian fields (from Egenvård), combined with journalsystem's NON_STALE_CONSENT_VERSIONS re-consent idea and requireDualGuardianConsent states.
- The Veckoöversikt click-to-send constraints, reapplied as study feedback with an arm guard.
- The unread-responses queue idea, fixed: complete, true totals, team-wide.
- Unanswered-materials factual reporting.
- The STOPP flow, fixed: tolerant matching, all enrolments.
- From journalsystem: the 46elks IP-allowlisted delivery webhook with terminal-state-guarded updates; getTrustedSourceIp (last X-Forwarded-For hop); fetchWithTimeout; the Idura OIDC flow (PKCE, nonce, JWKS id_token verification); the utlatande-otp step-up for OTP e-consent; ageInYears and dobFromPersonnummer; the permissions.ts capability-helper style; journalsystem's requirePatientAccess guard shape, as a model for requireStudyCapability.
- The audit naming convention (resourceType.verb) and classifyAuditAction categories.

DELIBERATELY NOT REUSED
- Egenvård's pg-boss scheduler and worker, SMS webhook, validateToken, the /api/form-responses, /api/interactions and /api/bundle-completion routes, the consent state machine, /api/export, enforce-retention and cleanup-expired-tokens, RLS policies and withRLS, the journal module, branching, the scoring code, GroupProgressBar, and the Veckoöversikt AI stack. Not even disabled code paths are carried into Study Core.
- journalsystem's interpretive AI, score labels and trends, and FB 6:13 care-law consent framing.

NET EFFECT OF THE LANGUAGE CHANGE
- Code reuse is confined to the TypeScript side: renderer, UI, i18n, editor, export format.
- On the Study Core side, reuse is conceptual, plus test vectors and the bash/SQL operations assets. The defect register shows the reusable TypeScript core is mostly the part that needs rewriting anyway.
- Honest cost: roughly 3–4k lines of working-but-defective TypeScript logic (dispatch, consent, queue, audit, export) are replaced rather than patched.

## Regulatory

MDR BOUNDARY CLARITY

A2 gives the clearest boundary of the options I can see, because each regulated behaviour has exactly one implementation in one small service, and every capability is enumerated by the C2 API contract and the staff console routes. A new endpoint is a visible contract change that triggers the RC-12 per-feature MDR assessment in the PR template.

Code-level invariants are mechanically checkable, which matters because the CJEU (C-427/24, secondary sources) looks at what the product objectively does:
- an import-rule architecture test: schedule, dispatch, public payload and feedback cannot import capture/values
- answer values are an opaque encrypted type that only the export writer and the review renderer can open
- no scoring package exists
- no AI client exists
- a forbidden-terms lint runs on content import

Study Core's own intended purpose is the sponsor's research administration: enrolment, consent documentation, allocation, pre-scheduled communication, data capture, storage, audit and export. That maps onto MDCG 2019-11 rev.1's "storage, archival, communication or simple search". This answers Läkemedelsverket's point (the platform "enbart samlar in och visar individuella svar … utan att på något sätt behandla denna data"), and reply #3 (context can qualify a tool) is addressed in a study qualification memo.

Egenvård's IUD v2.2 stays almost untouched, because in this deployment Egenvård authors content and builds static pages but processes no participant data. Only a short IUD v2.3 note is needed. A2 also protects Egenvård's load-bearing non-MDR position from contamination by the study.

The intervention's qualification is still the sponsor's (RC-13). If the sponsor finds the intervention is MDSW (CBT-I-derived sleep content, "prevention av sjukfrånvaro", ISI as primary outcome), RC-27 is a stop condition: Art. 82 clinical investigation and tillstånd under lag 2021:600. A2 is the architecture best placed for that contingency. The device software would be Study Core plus a participant shell forked into the Study Core repo, about 10k LOC that can be put under IEC 62304/ISO 14971, without dragging Egenvård's whole 49k-line platform into MDR scope.

RDRs A2 needs (draft for PI sign-off):
- the feedback worklist based on time since the clinician's last send
- stratification variables restricted to non-clinical data
- no conditional questionnaire reminders, with manual named reminders allowed
- an optional STOPP confirmation SMS
- an optional unconditional inbound auto-acknowledgement
- the factual position text 'Dag N av 28'

GDPR ROLES AND SUB-PROCESSORS
- Controller: the forskningshuvudman named in each EPM application. Region Stockholm/SLSO and/or KI, open question Q-01; possibly joint controllers.
- Processor: Klara Psykiatri as operator of Study Core, the participant shell and the authoring instance, under an Art. 28 DPA plus a study annex. If Egenvård's authoring instance is operated by another entity, that entity processes only staff accounts and content, not research data. A2 thus removes a processor from the participant-data chain, provided all participant-facing hosting, including the static shell's access logs (IP addresses), stays with Klara Psykiatri.
- Legal basis: Art. 6(1)(e) + 9(2)(j) + 89(1) (RC-17). Pseudonymisation by study code; identity is held in a separate schema, and the key file is exported separately.
- Sub-processors:
  - EU hosting provider (to be named, BL-40)
  - 46elks (SE; Art. 28 DPA still missing, BL-39)
  - Idura (OIDC broker for BankID; EU domicile UNVERIFIED)
  - EU object storage for backups
  - an uptime monitor (self-hosted or EU)
- Excluded entirely: Mistral and any AI provider, CDN, analytics and Twilio. The study DPIA (RC-18) is the controller's; A2 supplies a per-boundary data-flow diagram and threat model as input.
- Archive law: no auto-purge is possible, because the application roles lack DELETE. Handover to the forskningshuvudman is in open formats (RC-19). OSL 24:8 secrecy-review requests are served by `studyctl` extracts.

ETHICS DESCRIPTION STABILITY

The ethics annex describes Study Core functions, data flows and the content-release mechanism, referencing release tags (studycore vX.Y, content/pilot-1.0). Cosmetic Egenvård authoring changes cannot alter study behaviour. Behaviour changes are visible as Study Core release diffs plus phase_activation triples, which makes RC-26 "ändringsansökan needed?" assessments concrete.

Phase 1 (from 2027-01-01) probably falls under the current Etikprövningslagen and the RCT under SFS 2026:1229 (in force 2027-07-01). The consent rules for minors are therefore data-driven per approval rather than hard-coded.

PDL: whether clinician feedback and referral count as hälso- och sjukvård is UNVERIFIED and needs a legal opinion. A2 keeps the research record in Study Core. Any journal note goes into Klara Psykiatri's ordinary journal system by manual documentation, with no integration, and Egenvård's journal module stays off.

VALIDATION BURDEN

Higher up front than patching, because Study Core is new code that must be validated from scratch: REQ-ID-tagged tests for every requirement, property tests for DST and the state machine, fuzz tests for STOPP normalisation, the token parser and the segment counter, kill -9 chaos tests during dispatch, restore and PITR drills, synthetic-participant UAT, an external pen test and a WCAG audit. Lower over 3 years, because the validated surface is about 10k LOC with near-complete tests, rather than a 49k-line platform whose trial-critical paths today have zero tests (BL-31).

This follows Läkemedelsverket's #6 advice (follow lifecycle and risk standards even when not a device) using journalsystem's software-lifecycle/risk-file templates.

## Trial integrity

Allocation concealment (CONSORT 2025 items 17–19, SPIRIT 22):
- The independent statistician generates the sequence and age-encrypts it to Study Core.
- No listing endpoint, report or UI exposes unconsumed slots.
- Allocation happens in one transaction, by locking the next slot in the stratum, only after an RA's 'Randomise' click with all preconditions met (eligible, consented, baseline submitted, approval and registration in force).
- Every reveal is audited with slot id, actor, time and system version.
- A SHA-256 commitment of the sequence file is recorded at import and held by the statistician, who verifies the consumed slots against it after the trial. This detects tampering even by DB administrators.
- Operator separation: Klara Psykiatri's operator is not part of the enrolling team, and DB superuser sessions are logged with pgaudit and auditd and reviewed quarterly.
- Stratification uses non-clinical variables by default; anything else needs an RDR.

Blinding: the trial is open-label for participants and clinicians, but export arm codes A/B are sealed separately from the mapping, so the statistician analyses blind until unblinding is recorded.

Contamination guard:
- The materialiser only creates daily_checklist dispatches for enrolments in intervention or crossover phases, enforced by a DB check plus an application gate re-evaluated at send time.
- Feedback sends to wait-list participants before crossover are refused (409).
- Each refusal is audited.

Protocol fidelity and CONSORT 24a / CONSORT-EHEALTH 6a-ii:
- Every dispatch, attempt, delivery report, server-timed open, submission, feedback, inbound message and review is an immutable event carrying participant, study day, release id, item hash, Study Core SHA and shell build id.
- Adherence (above 70% completed modules/responses) is computed offline from these raw events, never shown to participants.
- Missed sends become system-recorded protocol deviations. Human deviations are recorded in the console.

Version trace (CONSORT-EHEALTH 5-iii, CONSORT 10, SPIRIT 31):
- Content-as-code releases are approved by PR, tagged and imported immutably.
- phase_activation records the (studycore, content, shell) triple.
- A dated change log and change notes are generated.
- Study Core refuses to activate unapproved or edited releases.

ITT and withdrawal (19 §): withdrawal stops all contact immediately, earlier data is kept, and the reason is optional. Lost-to-follow-up is a distinct state.

CONSORT flow counts come from the state-machine transition log, so they reconcile exactly with the export.

Registration gate: no RCT consent before a trial-registration record exists (RC-23, ICMJE "at or before first consent").

Data integrity:
- Server timestamps only (BL-21).
- Idempotent submissions (BL-19).
- Answers stored as codes, independent of display language (BL-20).
- Hash-chained audit with a daily external anchor.
- No DELETE privilege for the application.
- Nightly invariant checks: every submission has a review item, no orphan dispatches, chain verifies.

## Security and supply chain

Attack-surface reduction is the main security argument for A2.

(1) The public participant path has no server-side JavaScript. Static files are served by Caddy, which removes exposure to the Next.js/RSC class of bugs: CVE-2025-55182 "React2Shell" (pre-auth RCE, CVSS 10, Next 15/16) and CVE-2025-29927 (middleware bypass, CVSS 9.1, self-hosted `next start`/standalone, which is Egenvård's output mode). Egenvård's locked dependencies currently carry 3–7 critical and 25–50 high advisories (BL-02).

(2) The Study Core public API runs on a dedicated pgx pool as DB role sc_public, which can only EXECUTE a few SECURITY DEFINER functions: resolve_token, submit, record_open, withdraw, otp. A handler bug cannot read other tables. It also gets Postgres-backed rate limits, per-token limits and generic errors.

(3) Tokens are in the URL fragment, so they never reach server or proxy logs, Referer headers or SMS link-preview fetchers. A strict CSP (connect-src 'self') stops a compromised npm package in the browser bundle from exfiltrating tokens or answers to another origin.

(4) The staff console is on a separate hostname and port:
- BankID through Idura OIDC (PKCE, nonce, JWKS-verified id_token) or WebAuthn
- no passwords
- server-side sessions with Secure/HttpOnly/SameSite=Strict, CSRF tokens, idle timeout and an 8 h cap
- optional IP restriction
- html/template contextual escaping and a nonce-free CSP with no inline script

(5) Webhooks require the 46elks source IP (last trusted X-Forwarded-For hop, the journalsystem pattern), an HMAC'd dispatch id in the delivery-report URL, and that inbound messages target our number. No shared secret travels in query strings.

(6) The authoring instance is internal or VPN-only, MFA mandatory, and holds no participant data.

(7) The database:
- the application has no DELETE privilege
- append-only tables have UPDATE revoked
- schemas are separated (identity, research, ops, audit) with column-level grants
- TLS is required between the app and the database, even on one host
- full-disk encryption at the host

(8) Keys:
- a FIELD key ring with key ids, rotated annually by `studyctl`
- separate keys for the phone blind index (HMAC), tokens (K_tok), the audit anchor and the allocation list (age X25519 private key)
- the export key file is encrypted to the data manager's age recipient
- secrets are file-mounted with 0600 permissions, never in git; journalsystem's env-parity test is ported, fixing BL-07/08

(9) Egress allowlist: only 46elks, Idura, object storage and the monitor.

Supply chain:
- Study Core has about 6 direct Go dependencies (pgx, sqlc as build-time codegen, go-oidc, x/oauth2, go-webauthn, filippo.io/age, x/text), each reviewed and pinned.
- go.sum is verified against the Go checksum database. govulncheck reports only reachable vulnerable symbols (fewer false positives, so real findings are not ignored), and runs in CI plus a weekly scheduled scan.
- Images are reproducible -trimpath builds on a distroless static base, with an SBOM (syft), an image scan (grype or trivy) and deploys pinned by digest.
- Renovate groups updates with a minimum release age.
- On the Egenvård side: pnpm 11 with frozen lockfile and minimumReleaseAge (already the journalsystem policy, which blunts fast-moving worm campaigns such as Shai-Hulud, over 500 packages per CISA on 2025-09-23, and the chalk/debug hijack on 2025-09-08), an audit gate at high severity, and no install scripts outside the allowBuilds list.
- npm risk remains at build time and in the client bundle. That is contained by CSP and by the absence of server execution.

Process:
- A STRIDE threat model per boundary is kept in the repo.
- /security-review and adversarial multi-lens review on every Kritisk PR.
- An external pen test before the pilot, budget UNVERIFIED.
- A vulnerability-disclosure page.
- Incident and breach procedure with the controller's 72-hour Art. 33 path.

## Operations and maintenance

Environments: dev (synthetic data only), staging (synthetic data, a production replica for UAT and drills), and production (pilot, then RCT; one Study Core instance with phase configuration, so participants of both sub-studies live in one audited system). Claude Code sessions never touch production (playbook §7).

Runtime footprint per production VM (EU provider to be named):
- Caddy
- studycore-api
- studycore-worker
- PostgreSQL 18
- the static shell directory
- the authoring app, on a separate internal VM or VPN-only

Total is roughly 2 vCPU and 4 GB. The Go containers use about 30–60 MB RAM each (estimate).

Backups and DR (the ported journalsystem chain):
- weekly base backup, encrypted WAL every 5 minutes, and a daily logical dump, all to EU object storage with object lock
- quarterly restore drills plus PITR drills before G2 (pilot) and G4 (RCT), with evidence in the repo
- RPO under 5 minutes, RTO under 4 hours

Monitoring:
- /readyz checked externally every minute
- worker heartbeat no older than 2 minutes
- the 21:45 local daily-send reconciliation
- nightly invariant checks
- backup age, disk use, certificate expiry and audit-chain verify
- alerts by SMS and e-mail through alert.sh

An on-call expectation applies during active intervention periods (operator response within 2 hours inside the send window, because a missed day is a protocol deviation). Otherwise next business day.

Patch cadence:
- monthly window: Go patch releases, dependencies via Renovate, Egenvård/Next patch releases, Caddy and OS
- critical CVEs within 72 hours
- Go major bumps in Feb/Aug, avoiding baseline, 4-week and 3-month measurement clusters; the compatibility promise makes these usually a one-line go.mod change plus CI
- Node for the shell and authoring: 24 now (EOL 2028-04-30), 26 by Q1 2028 (EOL 2029-04-30), then 28 after the project; Node is only a build-time and internal dependency
- PostgreSQL 18 for the whole study (EOL about Nov 2030); the major upgrade is a post-project task

3-year effort estimate: about 0.5–1 day per week during active recruitment and intervention, 2–3 days per month during follow-up-only periods, plus two drill days per year.

Post-project maintenance by Klara Psykiatri:
- Deliverables:
  - the Study Core repo with ADRs, threat model and runbooks (deploy, rollback, restore, PITR, key rotation, incident, archive handover, gallring by decision)
  - an OpenAPI/JSON Schema contract
  - the studyctl CLI
  - REQ-to-test traceability matrix
  - a handover course of about 3 days
- Required skills:
  - one backend developer with Go basics (the code avoids generics-heavy or clever constructs; 2–4 weeks of onboarding for a developer coming from Java, C# or TypeScript)
  - one frontend developer for the static shell (React/TypeScript) only when content UX changes
  - one sysadmin for Compose and Postgres
- Klara Psykiatri's actual in-house competence and stack are UNVERIFIED. Kill criterion K3 addresses this, with an A2-TS fallback that keeps the same boundary.
- Licensing and IP: a written agreement must give Klara Psykiatri and the forskningshuvudman perpetual rights to Study Core and to the participant-shell and authoring code used. An open licence such as EUPL-1.2 for Study Core would also help transparency. This is a human action.
- After archive handover (by 2030-01-01), research data is removed only by recorded controller decision. Study Core is multi-study by design (Study, sub-study and approval entities), so Klara Psykiatri can reuse it for later studies. The static binary also allows a bare-systemd deployment if Docker skills lapse.

## Claude Code fit

Strong fit, and this is one of A2's real advantages.

Go is a small, explicit language in which Claude Code produces idiomatic code reliably. The edit-compile-test loop takes seconds: `go test ./...`, `-race`, `go vet` and staticcheck. Errors are explicit values, so failure paths are visible in review. sqlc turns SQL mistakes into compile errors. html/template makes XSS-safe output the default.

Test strategy, following the playbook's test-first protocol with REQ and BL IDs in test names:
1. Table-driven unit tests for every state-machine transition (allowed and forbidden), consent rules per approval configuration, the 18 § paths, the segment counter (GSM-7/UCS-2) and STOPP normalisation. The last two are also fuzzed with `go test -fuzz`.
2. Property tests for the materialiser across the six 2027–2029 DST transitions and arbitrary send times inside the window.
3. Integration tests against a real PostgreSQL 18 (CI service container). Concurrency tests run N workers claiming the same rows, and must produce exactly one send per dispatch. A chaos test kills the worker between the provider accepting a message and the DB commit, and checks that reconciliation produces no duplicate token or SMS. A fake 46elks adapter covers 2xx, 4xx, timeout, 5xx, late DLR and duplicate DLR.
4. Architecture and invariant tests:
   - import rules: no package outside export and review imports capture/values; no package imports any HTTP client except sms46elks, idura and monitor; no AI SDKs in go.mod
   - a grep test for forbidden participant-facing terms in content fixtures
   - a test that the application DB roles lack DELETE
   - a test that every handler writes audit (route registry walk)
5. Contract tests: golden content bundles and PagePayload fixtures validated by Go (server) and by TypeScript (shell, through types generated from OpenAPI) in both CIs.
6. Playwright plus axe end-to-end tests: the shell against a staging Study Core seeded with synthetic participants, screenshots as UAT evidence, and the staff console's critical paths.
7. Golden-file tests for the export (CSV, codebook, manifest).
8. Migration smoke test (up from empty, and from the previous release).

Session decomposition maps cleanly onto Study Core packages (SC0–SC14), each a short-lived branch with clear interfaces, which suits Claude Code's single-WP sessions and the progress.md resume protocol.

Weaker spots:
- Two repos and two toolchains mean sessions must keep the contract in sync. Mitigation: contracts live in one place, are vendored with a CI check, and a contract-change PR template applies.
- Claude Code cannot visually judge participant UX or iOS Safari behaviour. Humans test on real phones before each freeze.
- A2 removes Prisma and Next server code from the participant-data path, so the most convention-heavy, version-churning part of the TypeScript stack (Next 16 RSC, Prisma 7, next-auth 4) is no longer where trial bugs can hide. That also reduces how much Claude Code depends on fast-moving framework knowledge.

## Participant languages

Recommendation: Swedish only for the pilot and the RCT, with English designed in but switched on only if the PI decides, and with eligibility stated in the ethics application as reading and understanding Swedish (or English). Reasons:
- informed consent under 16 § must be verifiably understood
- the instruments must exist as validated versions
- the 16–25 target group is well served by plain-language Swedish
- most decisively, the safety requirement F7: clinicians must be able to read every inbound SMS and free-text answer. A language the study clinicians cannot read silently weakens the safety queue.

The focus group (Q1 2027) should be asked explicitly whether Swedish-only excludes eligible young retail workers. If yes, choose languages by evidence, not by guess.

Cost per added language in A2:
- Study Core is language-neutral. Answers are stored as item and option codes, and locale is only a content-release dimension, so analysis is unaffected and the backend effort is near zero. This is a structural advantage over today's Egenvård scoring, which matches Swedish option text (BL-20).
- English: about 1–2 engineering weeks (next-intl sv/en already exists in the shell; locale selection at registration; locale-specific SMS templates; tests). Plus translation of information and consent texts and non-validated items, EPM approval, and licences for validated English ISI and PSS-10 versions (the originals are English).
- Each further Latin-script language (for example Polish, Finnish, Spanish): about 1 engineering week, plus translation and back-translation, cultural adaptation of the non-validated scales (turnover intention, recovery behaviours), EPM approval, availability of validated instrument versions (UNVERIFIED per language), and clinician reading capacity.
- RTL languages (Arabic, Persian/Dari): another week or so for logical-properties CSS, bidirectional text tests and screen-reader checks.
- Non-GSM-7 scripts (Arabic, Persian, Tigrinya, Somali uses Latin script) force UCS-2 SMS at 70 characters per segment, roughly 2–3 times the SMS cost of a daily message (budget: 5,000/15,000/5,000 kr per year).

Swedish å/ä/ö are in the GSM-7 basic set; this will be confirmed by a segment-count test against the 46elks dry-run.

## Timeline

- Pilot ready by: Target 2027-05-31: production-grade system, gate G2 passed (security review, PITR drill, UAT, WCAG check, pilot content frozen). Latest acceptable date with contingency: 2027-07-15. The actual pilot start also depends on the pilot ethics approval date and the DPA/DPIA sign-offs; EPM processing time is UNVERIFIED. Focus-group prototypes (Q1 2027) run on the existing Egenvård dev instance with synthetic content only, while Study Core is built in parallel.
- RCT ready by: Target 2027-10-31 (gate G4): randomisation import and allocation with commitment, stratification, blinded arm coding, fixed-date wait-list crossover, 3/6/12-month follow-up windows, CONSORT flow counts, trial-registration gate, RCT content freeze, and an upgrade window completed before recruitment. Recruitment is expected from about 2027-11 to early 2028, once the RCT ethics approval (likely under SFS 2026:1229 rules) and the trial registration are recorded. The system then runs unchanged through 12-month follow-up (about mid/late 2029) and archive handover before 2030-01-01.
- Effort: About 30 engineering-weeks of owner time plus Claude Code, before contingency; with 25% contingency, about 37 weeks.

Study Core, pilot scope (about 19 weeks):
- SC0 repo, CI, schema, audit chain, authorisation scaffold: 1.5
- SC1 Idura/BankID plus WebAuthn, sessions, RBAC, console shell: 2
- SC2 content release import and verify: 1
- SC3 interest registration, OTP, abuse controls: 1
- SC4 ethics gate and consent ledger, including minors: 2
- SC5 screening, baseline, eligibility UI: 1.5
- SC6 materialiser, dispatcher, 46elks adapter, delivery reports, inbound, STOPP, reconciliation: 2.5
- SC7 review queue, inbox, referral, feedback with arm guard: 2
- SC8 withdrawal and erasure case: 0.5
- SC9 export, loggutdrag, log-review report: 1.5
- SC10 operations (PITR port, monitoring, deploy, runbooks): 2
- SC11 security review fixes, UAT, console accessibility: 1.5

Egenvård side (about 6.5 weeks):
- EG0 green build (pnpm, CI, Next 16.5.x, Node 24): 1
- EG1 study-authoring mode, item/option codes, new content kinds, release export, MFA, internal deploy: 2
- EG2 static participant shell with fragment tokens, API client, crisis block, axe tests: 2.5
- EG3 focus-group prototypes: 1

RCT additions (about 4 weeks):
- SC12 randomisation and stratification: 1.5
- SC13 crossover, follow-up windows, CONSORT counts, registration gate: 1.5
- SC14 RCT freeze and upgrade window: 1

Two parallel streams (Study Core and Egenvård/ops), starting mid-December 2026, reach pilot-ready by late May 2027. My own estimate is that A2 costs about 4–6 weeks more up front than patching Egenvård in place, offset by not having to fix about 25 BL items in the old core. Human-only work (ethics annex, MDR qualification memo, DPA/DPIA, naming sub-processors, pen test, WCAG audit, content approval) runs in parallel and is not counted here.
- Assumptions: - One owner-developer working about 80% on this with Claude Code, plus a part-time operator from Klara Psykiatri from SC10.
- Kill-criterion spikes (static export, Go skeleton) pass by their dates.
- Idura test tenant and 46elks test account (dry-run, virtual number) are available in January 2027.
- The EU hosting provider is named and contracted by 2027-02-28.
- Ethics applications describe the A2 architecture as of the G0 system description (2027-01).
- No MDSW qualification of the intervention (RC-27). If that changes, the plan stops and is re-planned under MDR Art. 82 with a QMS.
- Volumes: about 560 daily SMS in the pilot, about 4,480 daily plus about 1,280 feedback SMS in the RCT, at most about 160 sends in the same minute.
- Swedish-only participant content.
- No REDCap mandate from the institution (K5).

## Risks

- Klara Psykiatri (or whoever maintains the system after 2030) cannot staff Go and TypeScript at the same time; the second language becomes orphaned. → Ask Klara Psykiatri in writing before 2027-01-31 about skills and contracting (K3). Keep the Go deliberately plain: no generics-heavy code, about 6 dependencies. Put the staff UI in Go so that TypeScript is reduced to the static shell and the authoring tool. Deliver a handover course and runbooks. Fallback A2-TS keeps the same boundary, contracts and tests, rewritten in TypeScript (Fastify/Kysely), if K3 fires before SC6.
- Schedule slip: building Study Core from scratch misses the May–August 2027 pilot window. → A pilot-minimum scope with randomisation, crossover and long follow-ups deferred to the RCT stream. Two parallel streams. Dated kill criteria K1, K2 and K4 with a pre-agreed fallback to in-place Egenvård fixes (A1). Weekly progress.md burn-down. 25% contingency in the estimate.
- Static export with Next.js 16 and next-intl (`output: 'export'`) hits a limitation (i18n routing, client-only data, build tooling). → A two-week spike in January 2027 (K2). Fallback: a Next standalone server with no DB credentials and no server actions, calling Study Core only, behind Caddy, kept on patched Next. Last resort: Go-template participant pages.
- Contract drift between Egenvård content exports, the shell and Study Core (schema changes, renderer expectations). → A single source of contracts in the Study Core repo, vendored and pinned in Egenvård with a CI diff check. Golden fixtures validated in both CIs. Contract changes are a Kritisk change class. Version fields (v1) with additive-only evolution after G2.
- Duplicate or missed daily SMS (provider timeouts, crashes, DST, quiet hours) turning into protocol deviations. → Atomic claims with SKIP LOCKED, the same derived token across retries, and an 'unknown' state reconciled from delivery reports keyed by dispatch id. A retry-only-within-window rule with system-recorded deviations. DST property tests. Chaos tests. The 21:45 reconciliation that pages the operator. A pre-pilot soak on staging with synthetic participants on real 46elks test numbers. Whether the 46elks list API can be filtered for reconciliation is UNVERIFIED, so the delivery-report path is primary.
- Re-implementation bugs in areas where Egenvård had (defective) working code: consent, audit, export. → Test-first with REQ/BL IDs, Egenvård and journalsystem test vectors ported as specification, adversarial multi-lens review on Kritisk PRs, an external pen test, and synthetic UAT scripts covering every F-requirement.
- Identity assurance at e-consent: BankID may be unavailable to some 16–17-year-olds, and BankID through Idura adds per-authentication cost. → A dual path: BankID or SMS OTP plus a researcher-recorded oral information call, with the choice set per ethics approval. Record the method on each consent row. BankID age availability and Idura pricing are UNVERIFIED and must be checked before the ethics annex.
- Insider access by the operator to the allocation key or identity data undermines concealment or confidentiality. → Separation of duties (the operator is not on the enrolment team). Commitment hash verified by the statistician. pgaudit plus auditd on superuser sessions, reviewed quarterly. Identity in a separate schema with column grants. The audit chain anchored daily to the PI and data manager.
- Go's short per-release support (about 12 months) or a breaking dependency forces upgrades during critical measurement periods. → A fixed Feb/Aug upgrade calendar avoiding measurement clusters, the compatibility promise and GODEBUG defaults pinned by the go.mod go line, Renovate with a minimum release age, and a staging soak before each production upgrade.
- Sub-processor and contract gaps (46elks DPA missing, hosting provider unnamed, Idura DPA, IP/licence rights for Klara Psykiatri) block G0/G2 regardless of architecture. → Human-action checklist items with owners and dates in G0. A2 minimises the list (no AI, CDN, analytics or Twilio). Licence terms for Study Core (for example EUPL-1.2) are agreed before first deploy.
- The sponsor qualifies the intervention as MDSW (RC-27), or Läkemedelsverket context reasoning (#3) qualifies the study system itself. → A stop condition: re-plan under MDR Art. 82 and lag 2021:600. A2's small, separately versioned Study Core plus a forked participant shell can be brought under IEC 62304/ISO 14971 without pulling Egenvård into MDR scope. Code-level invariants (no computation over answers) support the non-device argument for the platform parts.
- An institutional mandate (KI or Region Stockholm) to use REDCap for consent and data capture. → K5: re-scope Study Core to SMS scheduling and dispatch, the token checklist and the safety inbox, integrated with REDCap's API for consent and questionnaires. The boundary design already isolates these functions. REDCap SMS through Twilio would be a US sub-processor and is not used.

## Strongest counterargument

Introducing a second programming language and a second deployable for a single study of about 180 participants and about 6,000 SMS is accidental complexity. None of the hard problems are language problems:
- atomic dispatch claims
- fail-closed audit
- correct RLS or role separation
- an append-only consent ledger
- a complete review queue
- no purge jobs
- frozen content versions

All 40 baseline defects could be fixed in TypeScript with the same test-first discipline, and most of A2's real benefits could be had in one language. Those benefits are: a separate trial database, no participant data in the authoring tool, a static participant shell with fragment tokens, DB roles without DELETE, and import-rule invariant tests. A2-in-TypeScript, or even a disciplined A1, gets them without asking Klara Psykiatri to maintain Go and React for 3+ years after the grant ends.

Meanwhile, A2's "reuse" of Egenvård is mostly reuse of a renderer and an editor. The consent, dispatch, queue, audit and export logic is rewritten, so the project pays a rewrite cost of about 4–6 extra weeks under a hard pilot deadline and carries cross-service contract upkeep.

Beyond that, KI (redcap.ki.se) and Karolinska University Hospital (for Region Stockholm units) already run REDCap with institutional approval workflows. A sponsor could argue that consent, surveys, randomisation and audit belong there, leaving only the SMS checklist custom.

My response as advocate:
- I concede that the language choice is the least load-bearing part of A2.
- The service boundary and the static-shell design are what deliver the regulatory and security gains.
- I still prefer Go because its stdlib-heavy, low-dependency, single-binary profile and mechanically checkable package boundaries make the trial-critical service the easiest part of the system to verify, patch and hand over.
- The 2025 npm worm and hijack campaigns, and the Next/RSC critical CVEs, show where the residual risk concentrates.
- The plan builds in an honest exit: K3 switches to A2-TS with the same contracts if Go cannot be maintained, and K5 re-scopes around REDCap if the institution mandates it.

## Kill criteria

- K1: By 2027-01-31 the Study Core skeleton is not working end to end on staging: CI green with govulncheck, migrations on PG18, a hash-chained fail-closed audit, content-release import with hash verification, and a materialiser plus fake-46elks dispatcher passing the DST property tests and the concurrent-claim test. Action: abandon the Go service and switch to A1 (fix in place in Egenvård) or A2-TS.
- K2: By 2027-02-15 the static participant shell spike fails: Egenvård PageRenderer rendered from a Study Core PagePayload, sv/en, fragment token, axe-clean, on iOS Safari and Android Chrome. Action: fall back to a no-DB Next standalone shell; if that also fails by 2027-03-01, use Go-template participant pages, or A1 if the schedule cannot absorb it.
- K3: Klara Psykiatri (or the designated post-project maintainer) states in writing, by 2027-01-31, that it cannot staff or contract Go maintenance through at least 2030 and has no acceptable path to it. Action: switch Study Core to TypeScript (A2-TS) with the same boundary, contracts and tests before SC6 (dispatch) starts.
- K4: By 2027-04-15 the pilot-minimum scope is not feature-complete on staging: consent with ethics gate, screening and eligibility, baseline, daily dispatch with reconciliation, feedback with arm guard, complete review queue, three-channel withdrawal, export v1, PITR drill passed. Action: freeze scope, defer the remaining items to the RCT stream, and if the core still misses 2027-05-31, run the pilot on the fastest available fallback and record the system change in the ethics documentation.
- K5: The forskningshuvudman (KI or Region Stockholm) mandates REDCap for consent and data capture. Action: re-scope Study Core to dispatch, checklist and safety inbox with REDCap API integration; drop the duplicated consent and questionnaire functions.
- K6: The sponsor's documented qualification finds the intervention to be MDSW (RC-27), or Läkemedelsverket indicates the study system itself qualifies. Action: stop implementation of participant-facing features and re-plan under MDR Art. 82, lag 2021:600 and IEC 62304, keeping Egenvård outside the device boundary.
- K7: Measured dual-stack overhead (contract sync, cross-repo coordination, toolchain issues) exceeds about 25% of implementation session time across February–March 2027, as logged in progress.md. Action: consolidate to one language (A2-TS) at the next WP boundary.

## Verified facts

- [verified] Each major Go release is supported until two newer major releases exist; Go 1.26 was released in February 2026, ending support for Go 1.24, and Go 1.25 support ended 2026-08-19. — endoflife.date/go; go.dev/doc/go1.26; Microsoft Go devblog 2026-02-13 (search extracts)
- [verified] Go 1 compatibility promise: old programs keep working on new releases; potentially breaking changes are gated behind GODEBUG settings kept for at least two years (four releases) and defaulted from the go.mod go line. — go.dev/doc/godebug
- [verified] Importing Go's time/tzdata embeds the IANA time-zone database (about 450 KB) as a fallback for time.LoadLocation. — go.dev/src/time/tzdata/tzdata.go
- [verified] govulncheck reports only vulnerabilities in functions the program actually calls (static call-graph reachability), using the Go vulnerability database at vuln.go.dev. — pkg.go.dev/golang.org/x/vuln/cmd/govulncheck; arXiv 2511.20313
- [verified] Node.js 22 reaches end of life on 2027-04-30, Node.js 24 on 2028-04-30, and Node.js 26 on about 2029-04-30. — endoflife.date/nodejs; nodejs.org v22-to-v24 migration guide (secondary for Node 26)
- [verified] PostgreSQL supports each major version for 5 years; end-of-life is about end of 2028 for PG16, about Nov 2029 for PG17 (Azure: 2029-11-08) and about Nov 2030 for PG18 (Azure: 2030-11-14). — postgresql.org/support/versioning; Yandex Cloud and Azure version policies
- [verified] Eclipse Temurin supports Java 21 LTS until at least Sep 2031 and Java 25 LTS until at least Sep 2033. — adoptium.net/support; Oracle Java SE support roadmap
- [verified] Elixir applies bug fixes only to the latest minor branch and security patches to the last five minor branches; Elixir 1.20 supports OTP 27–29. — hexdocs.pm Elixir 'Compatibility and deprecations'
- [verified] CVE-2025-32433: pre-authentication RCE in the Erlang/OTP SSH server, CVSS 10.0, added to CISA KEV 2025-06-09; fixed in OTP-27.3.3, 26.2.5.11 and 25.3.2.20. — Tenable; Ubuntu security tracker; CIRCL
- [verified] Python 3.14 end of life is October 2030. — Anaconda support policy; itechtics (secondary; devguide.python.org not read directly)
- [unverified] Python 3.13 end of life is October 2029. — not confirmed by search results
- [verified] Rust ships a new stable release every six weeks, and only the latest stable receives patches; LTS channels exist only as proposals. — Rust release-process docs; internals.rust-lang.org LTS pre-RFC
- [unverified] Spring Boot minor releases get about 12–13 months of OSS support (secondary sources conflict); Spring Boot 4.0 GA in Nov 2025. — Spring Boot wiki 'Supported Versions' via secondary sites
- [verified] CVE-2025-55182 'React2Shell': pre-auth RCE in the React Server Components Flight protocol, CVSS 10.0, affecting React 19.0–19.2.0 and Next.js 15.x/16.x. — vercel.com/changelog/cve-2025-55182; Snyk advisory
- [verified] CVE-2025-29927: Next.js middleware/authorisation bypass, CVSS 9.1, affecting self-hosted `next start` / output: standalone deployments. — The Hacker News coverage (secondary)
- [verified] Egenvård's next.config.mjs uses output: 'standalone', and package.json pins next ^16.1.6, react ^19.2.4 and next-intl ^4.8.3. — /home/user/egenvard/next.config.mjs; /home/user/egenvard/package.json (read 2026-12-09)
- [verified] The npm chalk/debug packages were hijacked through maintainer phishing on 2025-09-08; the Shai-Hulud self-replicating worm compromised over 500 npm packages (CISA alert 2025-09-23), with a Shai-Hulud 2.0 wave in Nov 2025. — cisa.gov alert 2025-09-23; Sonatype; Palo Alto Unit 42
- [verified] Idura (formerly Criipto) offers SDKs for iOS, Android and JavaScript/React/Vue/Expo, and states that any standard OIDC library works, naming go-oidc (Go), Spring Security (Java) and Authlib (Python). — docs.idura.app/verify/integrations; docs.idura.app/verify/how-it-works/oidc-intro
- [unverified] Idura's legal domicile and data location are in the EU (Denmark). — not checked
- [verified] 46elks has no official SDK found for any language (community clients only); the API uses HTTP Basic auth; the whendelivered parameter makes 46elks POST form-encoded delivery status ('delivered' or 'failed') to a given URL. — 46elks getting-started repo; 46elks.com/docs/sms-delivery-reports (search extracts; 46elks.com could not be fetched from this session, so the host must be allowed for full verification)
- [unverified] 46elks preserves query parameters on the whendelivered callback URL (needed for dispatch-id/HMAC callbacks). — inferred from Egenvård code, which passes ?secret= in the whendelivered URL (src/app/api/sms/webhook/route.ts); not runtime-tested
- [unverified] 46elks list/filter API capability for reconciliation, account spend limits, and webhook source IP ranges. — 46elks.com not reachable from this session
- [verified] KI runs REDCap at redcap.ki.se (KI-ID with two-step verification, project approval by the REDCap administrator); Karolinska University Hospital offers REDCap to Region Stockholm units. — staff.ki.se REDCap pages; karolinska.se 'REDCap – datainsamling i kliniska studier'
- [unverified] REDCap SMS surveys run through Twilio (paid account, enabled by the local REDCap administrator); whether KI enables Twilio is not known. — IU, UCLA and Michigan REDCap Twilio guides; KI-specific status not found
- [verified] River is a Go + Postgres job queue supporting transactional enqueue, transactional completion and unique jobs; its periodic-job time-zone handling was not confirmed. — github.com/riverqueue/river; brandur.org/river
- [verified] Oban is a Postgres-backed Elixir job queue with cron-style periodic jobs and unique jobs; Oban Pro is a paid licence; Cron plugin time-zone behaviour not confirmed. — github.com/oban-bg/oban; hex.pm
- [unverified] next-intl supports static rendering through generateStaticParams/setRequestLocale; its compatibility with Next.js 16 `output: 'export'` is not documented authoritatively and needs a build spike (K2). — next-intl.dev routing/setup docs; Sitecore guide
- [verified] Egenvård's PageRenderer is a 'use client' component that takes contentBlocks and formFields as props, while the participant server page material/[token]/page.tsx (313 lines) queries Prisma directly. — /home/user/egenvard/src/components/patient/page-renderer.tsx; /home/user/egenvard/src/app/[locale]/(patient)/material/[token]/page.tsx (read 2026-12-09)
- [verified] Egenvård already exports materials as JSON with $schema 'terapistod-material/v1' (title, content, formFields without item codes). — /home/user/egenvard/src/app/api/materials/export/route.ts
- [verified] Egenvård's src holds about 295 TS/TSX files (about 49k lines). — find/wc over /home/user/egenvard/src on 2026-12-09
- [verified] The journalsystem operations chain exists and can be reused: scripts/basebackup.sh, pitr-restore.sh, pitr-restore-drill.sh, wal-cleanup.sh, cron-watchdog.sh, sync-env-prod.sh, scripts/lib/alert.sh, docker/pg-config/wal-archive.sh and wal-restore.sh. — ls /home/user/journalsystem/scripts and docker/pg-config (2026-12-09)
- [verified] Läkemedelsverket's reply says that software that only collects and shows individual answers 'utan att på något sätt behandla denna data' can be decisive for not being a device; that context can make a general data-collection tool a device (#3); and that it recommends lifecycle and risk standards anyway (#6). — /home/user/journalsystem/docs/läkemedelsverket-correspondance.md lines 231–240
- [verified] EU DST transitions within the study window fall on 2027-03-28, 2027-10-31, 2028-03-26, 2028-10-29, 2029-03-25 and 2029-10-28 (last Sundays of March and October). — computed from the EU summer-time rule; to be asserted against embedded tzdata in tests
- [unverified] Swedish å, ä and ö (and Å, Ä, Ö) are in the GSM 03.38 7-bit basic character set, so Swedish SMS do not force UCS-2. — general knowledge of GSM 03.38; to be confirmed by a segment-count test against the 46elks dry-run
- [unverified] Klara Psykiatri's in-house development competence and preferred technology stack. — not researched (no public source consulted, to avoid sending project details to external services)
- [unverified] Minimum age for Swedish BankID issuance for 16–17-year-olds; Idura per-authentication pricing; EPM processing times. — not checked
- [unverified] CJEU C-427/24 (2 July 2026) holds that a manufacturer's presentation is not conclusive and the product must objectively perform a medical-purpose function. — secondary sources via /tmp/claude-0/s/347011750638/scratchpad/digest-reg-mdr-trial.txt
