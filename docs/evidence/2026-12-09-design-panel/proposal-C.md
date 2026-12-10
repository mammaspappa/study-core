<!-- Planning evidence, design panel 2026-12-09. Snapshot; not maintained. -->

# Proposal C — C-delivery-first

STANCE C — PRAGMATIC-DELIVERY-FIRST. Build the study system as the smallest robust change set on the existing Egenvård codebase, reusing as much as possible: Patient, SmsSchedule, AccessToken, FormResponse, WeeklyReview, the consent ledger pattern, audit log, pg-boss and 46elks. Port the hardened journalsystem ops and security pieces instead of re-inventing them. Run one dedicated single-tenant production instance for the whole Afa study, with every study surface behind DEPLOYMENT_MODE=study. Keep the MDR position intact with code-level invariants, not just disclaimers. The platform only stores, archives and communicates. Every send is either fixed in advance by the protocol or a human action. No participant data is ever computed over, ranked or flagged. Analysis, adherence and CONSORT statistics happen offline. Sequence the work against the real calendar: the platform is fixed first (G1). Phase 1 runs on a fully hardened instance (G2). Randomisation and the public interest form come only before the RCT (G3). Things deliberately NOT built: multi-study tenancy; an RLS rewrite (RLS is documented as not relied upon, and the app gets a least-privilege DB role); BankID or personnummer for participants; automated eligibility or scoring; dashboards of adherence or progress; automatic non-response reminders; any AI; use of the journal module for participants; a guardian-consent path; a REDCap or second-system integration. Each of these is recorded as an RDR with a 'what would change it' condition. Hard stop: if the sponsor's MDR qualification concludes the intervention is MDSW (MDR Art 82 / lag 2021:600), no further study-feature work is merged until the plan is re-baselined.

## D1 — Platform base, tenancy and environment topology

**Recommendation.** Base: /home/user/egenvard. New code goes to main through feature branches, with every study surface behind a new isStudyMode() next to isLimitedMode() in src/lib/deployment.ts. Tenancy: ONE dedicated single-tenant production instance ('afa') for the whole study, covering the pilot, the RCT and follow-up to 2029. It follows the existing org-per-stack model (docs/operations/multi-org.md: own database, own keys, own domain). The focus group uses only staging with synthetic data. Pilot and RCT are separated by SubStudy rows, not by separate instances. No multi-study tenancy is built. Environments: (1) dev = local machines and Claude Code containers, synthetic seed only. The public egenvarddev.terapistod.se host runs 'next dev' with NODE_ENV=development, which activates the mock BankID routes. It must be taken off the internet or put behind Caddy basic-auth plus an IP allowlist now, and it must never hold real data. (2) staging = a separate VM at the production provider. It runs the built image with prod-identical config and synthetic participants only. 46elks is used in dry-run mode (verify that 46elks supports dryrun) or with an allowlist of staff phones. Staging hosts focus-group demos, UAT, Playwright e2e, time-travel full-journey tests, the load test and restore drills. (3) prod = one VM running PostgreSQL 18 (its support window covers the whole follow-up; verify the EOL date) and a separate worker service. Deploys use only tagged releases via deploy-update.sh. Encrypted off-site WAL and base backups go to EU object storage with Object Lock. Hosting: a Swedish-owned IaaS provider in a Swedish data centre with ISO 27001 and an Art. 28 DPA. The shortlist is the one already in docs/deployment.md §1 (GleSYS / Binero / City Network / Bahnhof); the operator chooses before G0. The Backblaze B2 references in informationssakerhetspolicy.md are removed. Domain: a short, neutral domain with no health, therapy, employer or sector words, used for every SMS link. Sender: a dedicated two-way 46elks virtual number, never the alphanumeric 'Info'. Roles: the controller is the legal entity that is forskningshuvudman. Region Stockholm is assumed from the grant administration; confirm it against KI, given the CPF delat huvudmannaskap. The processor is ONE named legal entity that operates the platform. If that entity is Klara Psykiatri, name it as processor from day 1, so there is no change of processor mid-study. Sub-processors are the hosting provider and 46elks. Klara Psykiatri has no vårdgivare role inside the instance. Its staff get access only as named StudyMembers if they belong to the research team. Klara's post-project maintenance (SRC-APP-24) covers the platform code. The study instance itself is handed over and decommissioned (D11). Operations: a named human operator of the processor runs prod. Claude Code never touches prod or participant data.

**Rationale.** The study needs a hardened courier, not a new product. A single-tenant instance makes tenant isolation physical, which removes the most expensive defect class (RLS and tenancy) from the critical path. It also makes the archive handover clean: one controller, one database, one key set. A separate staging environment is the cheapest way to get UAT, drills and demos without exposing anything.

**Regulatory analysis.** RC-25 / GDPR Art. 28, 32, 44 ff.: processing in the EU by named sub-processors. The application promises 'säkra servrar inom EU' (SRC-APP-07, INT). Egenvård DPIA §5.1 and DPA §7.1 list the hosting provider as 'to be specified' (BL-40): it must be named by G0. RC-19 (Arkivlagen / BG-plan, EXT): one instance per controller gives an auditable archive package. RC-10: the link host is visible in every SMS, so a neutral domain is a privacy control (DPIA R3/R13 cover only sender names). DOS-lagen (SRC-LAW-06, EXT) applies to the participant pages served for a regional controller. MDR: topology does not change qualification, but study mode physically removes the journal and AI surfaces (RC-06, RC-11). The AI Act Art. 2(6) research exemption is irrelevant because AI is off (RC-28). Klara Psykiatri as later maintainer: under MDCG 2023-1 the in-house exemption would matter only if the software were a device. That is not the case if RDR-01 concludes 'not MDSW'.

**Alternatives rejected.**
- journalsystem as the base: It is a PDL journal with an interpretive AI stack, scoring labels and Fortnox, which would be MDR baggage, and it has no login-free token courier. Egenvård already has about 70% of the courier.
- Greenfield rebuild or another language/stack: There are only about 6 months to pilot go-live, and the reusable token, SMS, encryption and audit code would be lost. The mapped defects can be fixed in weeks.
- Shared multi-study / multi-controller instance: It needs real tenancy and a membership-based RLS rewrite (BL-04, BL-05, BL-11) and brings cross-controller leakage risk. One study does not need it.
- Separate pilot and RCT production instances: Ops work doubles, content and staff accounts must be migrated, and excluding pilot participants from the RCT becomes harder. SubStudy separation is enough.
- REDCap for questionnaires plus Egenvård for SMS: Two systems and two DPIAs. REDCap invites by email only, which fits poorly with an SMS-first 16–25 population. The linkage key would sit in two places, and REDCap SMS relies on US providers.
- US hyperscaler EU region: DPIA §5.1 says US providers are explicitly off-limits (CLOUD Act exposure), and the DPA and Art. 30 posture would have to change.

**Reuse.** /home/user/egenvard/docs/operations/multi-org.md; /home/user/egenvard/scripts/provision-org.sh; /home/user/egenvard/scripts/deploy-update.sh; /home/user/egenvard/docker/docker-compose.prod.yml; /home/user/egenvard/docker/Dockerfile; /home/user/egenvard/deploy/shared-proxy/docker-compose.yml; /home/user/egenvard/docker/Caddyfile; /home/user/egenvard/src/lib/deployment.ts; /home/user/journalsystem/scripts/deploy-update.sh; /home/user/journalsystem/docs/katastrofaterhamtning.md

**Risks.**
- The single VM is a single point of failure; a missed day is a protocol deviation. Mitigation: PITR with RPO < 5 min, an RTO < 4 h runbook, drills, and deviations logged by the system.
- Hosting procurement or the controller's IT-security review delays G2.
- The Klara Psykiatri role stays ambiguous (processor, vårdgivare, maintainer), which confuses the DPA and the journal-duty analysis.
- The public dev host stays exposed with the mock BankID provider active.

**Open questions.**
- Who is forskningshuvudman and GDPR controller in each ethics application: Region Stockholm (SLSO) or KI?
- Which legal entity operates the platform and signs the Art. 28 DPA? Is it Klara Psykiatri?
- Does Region Stockholm require hosting inside its own IT environment, or its own security review or pentest?
- Who pays for hosting, 46elks and the domain during 2027–2029?

## D2 — Domain model, roles and capability matrix

**Recommendation.** Add a study module (Prisma models plus src/lib/study/*) on top of the courier models. Every participant is one existing Patient row plus exactly one StudyParticipant row. The Patient row holds encrypted first name, phone, phoneHash and encryptedDateOfBirth; therapistId = Study.ownerTherapistId, the PI's account, kept only because the FK is NOT NULL. StudyParticipant holds all research state. All delivery FKs (SmsSchedule, AccessToken, FormResponse, WeeklyReview, ConsentRecord) keep working unchanged. New models (see the data model sketch): Study; SubStudy (focus_group | pilot | rct); EthicsApproval (EPM Dnr, decision date, lawVersion pre-/post-SFS 2026:1229, decision PDF SHA-256, scope over sub-studies, amendment chain); ProtocolVersion (frozen parameters and system release tag); TimepointDefinition; StudyArm (intervention | waitlist, masked A/B); StudyMember (Therapist × role × validFrom/validTo); ContentRelease, MaterialVersion, SmsTemplateVersion and InformationText (D6); ScreeningRecord; ResearchConsent (append-only); AllocationList and AllocationSlot; InterventionDay; ParticipantTimepoint; InboundSms; ReferralRecord; ProtocolDeviation; DataSubjectRequest. Extensions: AuditLog gets patientId and studyId; AccessToken gets purpose, smsScheduleId, materialVersionId and responsesReadById; SmsSchedule gets purpose, participantId, templateVersionId, claimId, claimedAt and notAfter, and its status gains expired and failed_unknown; FormResponse gets materialVersionId and itemCode with @@unique(accessTokenId, formFieldId); MaterialFormField gets itemCode and optionScores; WeeklyReview gets participantId, messageSha256, readTokenId, deliveryStatus, deliveredAt and firstOpenedAt. The participant lifecycle is a transition table in the PATIENT_STATUS_TRANSITIONS style: consented → baseline_complete → eligible_confirmed → (pilot: active_intervention | RCT: randomised → active_intervention or waiting → crossover_intervention) → follow_up → completed. Side states are excluded, intervention_stopped and withdrawn. Roles and capabilities live in one module, src/lib/study/permissions.ts, in the style of journalsystem src/lib/auth/permissions.ts, enforced by requireStudyAccess(capability) in every /api/study/* route. Capability matrix: pi = all, except a key-file export without a recorded co-approval. clinician = view contact, view participant data (raw answers and inbound SMS), confirm eligibility, send feedback, review the queue, record referrals and withdrawals. research_assistant = view contact, manage screening, record oral information and maturity assessment, send consent invites, trigger randomisation (never sees the sequence), manage send-time and goal preferences, resend questionnaires, record withdrawals; sees status but never response values or inbound SMS. statistician = pseudonymised, arm-masked export only; no identity and no participant UI. data_manager = record ethics approvals and protocol versions, import content and allocation lists, run exports, run the key-file export with PI co-approval, log data-subject requests, run gallring with a decision reference, read audit. auditor = audit log and aggregate status counts only. The platform operator has no application role (server access only, logged). Legacy patient routes that filter on therapistId are disabled in study mode, so access is never split between owner and team.

**Rationale.** Reusing Patient as the identity record keeps the change set small and keeps the proven delivery path intact. StudyParticipant isolates everything the study adds, so other Egenvård customers are unaffected. A single capability module gives one place to test HSLF-FS-style need-based access and the statistician's pseudonymised view.

**Regulatory analysis.** RC-14 is enforced by EthicsApproval-gated functions (the IUD's 'warranty checkbox' finally exists in code). RC-15/RC-16 are covered by ResearchConsent with text version and hash, method and maturity assessment. RC-17: Study.gdprBasis records 6(1)(e)+9(2)(j)+89(1) separately from ethical consent (SRC-LAW-02, IMY via SRC-GUIDE-04, EXT). RC-22: AuditLog.patientId lets loggutdrag and per-participant extracts work, as the Egenvård audit convention and HSLF-FS 2016:40 4 kap. need-based access (cited in DPA item 8) require. RC-24 / SPIRIT 2025 item 2: the protocol version is stored per participant and plan. CONSORT 2025 17–19: allocation records. GDPR Art. 25/89(1): the statistician capability sees no direct identifiers. RC-20: no employer or social-partner role or field exists.

**Alternatives rejected.**
- A separate Participant entity not linked to Patient: Every delivery FK, the encryption, STOPP and the scheduler key on patientId. Re-plumbing them would take months and add regression risk for no benefit.
- Study columns added directly on Patient: Pollutes the care model shared with other customers, gives unclear semantics, and makes it hard to separate research state from identity.
- Each sub-study as its own Study: Ethics approvals, content releases, staff and duplicate detection span pilot and RCT. One Study with SubStudies matches the three-application structure.
- Team access through PatientClinician: It is display-only today (BL-11) and per-patient. It cannot express study roles or time-bounded membership.
- Generic eCRF / EAV / CDISC model: Over-engineering for one study. MaterialVersion items with stable item codes already give a codebook.

**Reuse.** /home/user/egenvard/prisma/schema.prisma (Patient, ConsentRecord, AccessToken, SmsSchedule, FormResponse, WeeklyReview, AuditLog); /home/user/egenvard/src/lib/validation/schemas.ts (PATIENT_STATUS_TRANSITIONS pattern); /home/user/egenvard/src/lib/db/encryption.ts; /home/user/egenvard/src/lib/deployment.ts; /home/user/journalsystem/src/lib/auth/permissions.ts; /home/user/journalsystem/src/lib/api/with-api.ts (withApi/parseBody pattern; audit made transactional); /home/user/journalsystem/src/lib/api/errors.ts

**Risks.**
- Patient.encryptedName and encryptedPhone are required. Collect only the first name to minimise data.
- Confusion over the therapistId owner semantics. Document it, and disable every legacy route in study mode.
- Schema growth across 20+ models raises migration-smoke-test importance; the hand-authored migration discipline from journalsystem applies.
- Role misassignment, e.g. a research assistant given the clinician role. Mitigation: a time-bounded membership review in the quarterly logguppföljning.

**Open questions.**
- Who are the named PI, clinicians, research assistants, statistician and data manager? Can one person hold two roles?
- Will an external monitor, the DPO or Region IT need auditor access?
- Which sex/gender categories are used for stratification and the sex-specific analyses?

## D3 — Scheduling engine (daily SMS, DST, quiet hours, idempotency, crossover, timepoint windows)

**Recommendation.** Materialise plans on the server; do not build a recurrence engine. (a) When a participant enters an intervention phase, one transaction in src/lib/study/plan.ts creates 28 InterventionDay rows plus 28 SmsSchedule rows (purpose=daily_reminder). The trigger is eligibility confirmation in the pilot, randomisation for the RCT intervention arm, and crossover start for the wait-list arm. Each row's scheduledAt is the participant's preferredSendTime on its Europe/Stockholm local date (day 1 = the day after activation), converted with an IANA-aware helper (date-fns-tz or a Temporal polyfill). notAfter = the send-window close on that date. One audit row covers the plan, with the schedule IDs in its metadata (the /api/sms/plan pattern, minus its 20-item and distinct-material limits). Every row is fixed in advance and sent no matter what the participant did (RDR-02). (b) preferredSendTime is picked at onboarding from protocol options, e.g. every 30 minutes from 08:00 to 21:00, co-designed and frozen in ProtocolVersion. A change by the research assistant, or a 'byt tid' token page if co-design asks for one, cancels future pending rows and re-materialises them, with an audit row. (c) DST: compute per local date and never add 24 h in UTC. The send window does not contain the 02:00–03:00 transition, so non-existent or ambiguous local times cannot occur. Unit tests cover the last Sundays of March and October. (d) Quiet hours: a global send window (default 08:00–21:00; co-design may narrow it). processDueSchedules enforces it for every purpose, including retries, recoverStuckSms and manual resends. A row that cannot go out before notAfter becomes 'expired'. It is never sent at night, never carried over to the next day, and generates a ProtocolDeviation(kind=daily_sms_not_sent, detectedBy=system). (e) Idempotent dispatch: exactly one worker process (a separate compose service), plus an atomic claim: UPDATE … SET status='sending', claim_id, claimed_at WHERE id IN (SELECT … WHERE status='pending' AND scheduled_at<=now() ORDER BY scheduled_at FOR UPDATE SKIP LOCKED LIMIT 50) RETURNING, run via $queryRaw. The AccessToken is minted in the same transaction and linked to the InterventionDay. fetchWithTimeout is set to 15 s. 46elks status 'created' counts as in transit. A row stuck in 'sending' WITHOUT a providerMessageId is never auto-resent: it becomes failed_unknown plus a deviation (at-most-once). A row WITH a providerMessageId is reconciled through fetchSmsStatus. (f) Tokens: a daily link is valid until the end of its local study day plus ProtocolVersion.tokenGraceHours (default 12 h). maxAccesses counts submissions, not renders. A registration is attributed to its InterventionDay through the token, never through its timestamp. Tokens switch to base64url encoding (same 256 bits) so the reminder fits in one GSM-7 segment. (g) Wait-list crossover is automatic and time-based. A daily pg-boss job (tz Europe/Stockholm, 00:30) materialises the crossover plan for every waiting, non-withdrawn participant whose T1 window closed the day before. A coordinator worklist shows upcoming crossovers 7 days ahead, and a human may put an individual on hold (audited). The crossover never depends on whether T1 was answered (RDR-15). (h) Timepoints: ParticipantTimepoint rows are created at randomisation (pilot: at activation) from TimepointDefinition, anchored at randomisation by default. Proposed windows, to be confirmed by the sponsor: T0 between consent and randomisation, max 14 days; T1 day 28 [28,35]; T2 day 91 [84,105]; T3 day 182 [168,196]; T4 day 365 [351,395]. One invite (purpose=questionnaire_invite) goes out at window open at the preferred time, with a token valid until window close. There are no automatic reminders (D9). (i) Every boss.schedule() call gets an explicit tz 'Europe/Stockholm'. Feedback is never scheduled (D7).

**Rationale.** Rows created up front are deterministic, testable with an injected clock, and are themselves the record of the planned dose. Atomic claim plus a single worker removes the double-send defect (BL-12) with standard Postgres features. The send window and the at-most-once rule are design controls for a sleep intervention.

**Regulatory analysis.** RC-03 / IUD §Clinical Responsibility ('Does not generate alerts, reminders, or recommendations based on recipient interactions or unanswered materials'): the reminders are protocol-defined deliveries fixed at activation, independent of interactions. On the MDCG 2019-11 rev.1 decision step ('action on data different from storage, archival, communication or simple search', SRC-GUIDE-01, EXT) this is communication only. The crossover is time-based, not interaction-based. RC-12: IUD v2.3 must describe study scheduling as a new feature. CONSORT 2025 24a and CONSORT-EHEALTH 6a-ii (EXT): planned versus delivered versus opened per day is derivable from InterventionDay, SmsSchedule status and the token's first open. SPIRIT item 2: the plan references ProtocolVersion. RC-10: templates are neutral. LEK (2022:482) traffic data are unchanged (DPIA R13). The DPIA storage-limitation item on 72 h tokens changes to per-purpose expiry, so a DPIA update is needed in the same change.

**Alternatives rejected.**
- RRULE-style recurrence evaluated at send time: It is harder to audit what was planned versus sent, changes apply retroactively, and it is more new code. Pre-materialised rows are the CONSORT 24a record.
- 28 manual rows per participant through POST /api/sms: 4,480 clinician actions for the RCT, error-prone, and expanded in the browser's time zone.
- Extending /api/sms/plan: It expands dates client-side, allows at most 20 items and rejects repeated materials.
- Carrying a missed reminder over to the next day: It double-sends and blurs day attribution. A deviation record is more honest.
- Crossover triggered by completion of T1: A delivery conditional on an interaction collides with IUD §Clinical Responsibility, and it gives a response incentive that biases T1.
- Manual per-participant crossover by the research assistant: Staff burden and forgotten starts. The automatic job plus a hold option keeps human control at low cost.
- Automatically resending rows stuck in 'sending' with no provider ID: Risks a duplicate SMS, possibly late in the evening, in a sleep-focused intervention.

**Reuse.** /home/user/egenvard/src/lib/sms/scheduler.ts (processDueSchedules, recoverStuckSms); /home/user/egenvard/src/jobs/sms-worker.ts (patientregistret-export already uses tz); /home/user/egenvard/src/app/api/sms/plan/route.ts (transaction + single audit pattern); /home/user/egenvard/src/lib/tokens/generate.ts; /home/user/egenvard/src/app/api/integration/education/end-program/route.ts (cancel + revoke); /home/user/journalsystem/src/lib/resilience/fetch-with-timeout.ts; /home/user/journalsystem/src/lib/base-url.ts

**Risks.**
- A worker outage produces mass 'expired' days. Mitigation: heartbeat plus external dead-man alert within 5 minutes (D12).
- 46elks latency near window close, or carrier delays, cause late delivery. The deviation threshold is defined in the SOP.
- Prisma's lack of native SKIP LOCKED means raw SQL, which needs integration tests against real Postgres.
- Participants change phone number. Handled by a research-assistant update with an audit row and a phoneHash recompute.

**Open questions.**
- Which send-time options and window should be offered (co-design)? Are weekends included in the 28 consecutive days?
- Is day 1 the day after activation, or a fixed weekday such as the next Monday?
- How many grace hours should a daily link have? What is the protocol's 'registration counts for day N' rule?
- Should wait-list long-term follow-ups be anchored at randomisation or at crossover start? Is a post-crossover T1b wanted?

## D4 — Recruitment → information → identity assurance → consent → eligibility → enrolment (incl. 16–17-year-olds)

**Recommendation.** Use a human-mediated funnel with a minimal public surface. PILOT (industry channels, n≈20): no public form. Interested people contact the team, and a research assistant creates a staff-entered ScreeningRecord. RCT (adds social-media ads): one static interest page on the study domain. It has no pixels, no third-party scripts and no non-essential cookies, and ad links carry only a coarse channel code. The form asks for first name, mobile number, birth year, 'arbetar i detaljhandeln' yes/no, and a contact-consent tick, and it shows an Art. 13 notice. The page sends NO SMS, which closes the SMS-pumping and harassment vector. It is protected by a honeypot field, a minimum fill time, a Postgres-backed rate limit per trusted IP (journalsystem request-ip.ts) and phoneHash dedupe. Data are stored encrypted. Every participant then goes through these steps. (1) Research-assistant worklist → phone call: oral information following the approved 16 § script; protocol pre-screening questions recorded as raw answers, with no platform verdict; for 16–17-year-olds, a documented maturity assessment (assessor, date, method, outcome); identity confirmed by voice on the number dialled. (2) The research assistant sends a consent link by SMS (purpose consent_invite) to that same number. It opens a single-use token page, valid 7 days, showing the approved InformationText version: a layered summary plus the full text, and a youth version for 16–17-year-olds. Consent is given per scope (participation; SMS contact for 4 weeks plus follow-up to 12 months; questionnaires; optional interview contact) through an explicit 'Jag samtycker' action. The ResearchConsent row records: text id and SHA-256, ethics approval id, registry id (RCT), method=digital_after_oral, identityAssurance=phone_possession_plus_call, granterType=participant, a reference to the maturity assessment, the trusted IP, user agent and time. Only now are Patient and StudyParticipant created (the subjectType=waitlist pattern from journalsystem JournalIntakeToken). Paper consent remains possible (method=written; the sponsor archives the paper). (3) T0 baseline bundle via token. It includes sex/gender and the onboarding choices: send time and a personal goal from the catalogue. (4) A clinician or the PI confirms eligibility per protocol criterion, looking at the raw pre-screening and T0 answers. The system records the human decision per criterion and never computes an eligibility verdict (RDR-18). Ineligible participants become 'excluded' (CONSORT: excluded after consent). (5) Activation (pilot) or randomisation (RCT; D5). Minors: age is computed from date of birth at consent and at every contact (port journalsystem src/lib/validation/age.ts plus a recompute job like recompute-isminor.ts). Under 18 §, 16–17-year-olds judged to understand the research consent themselves. Those not judged to understand are excluded; no guardian path is built unless the EPM decision requires one. Guardians are not contacted by default (RDR-08). No phone OTP and no BankID (RDR-09): possession of the phone that received the link, plus the voice call, is the identity assurance described in the ethics application. The documented fallback is the journalsystem Idura BankID port, used if EPM or the controller demands more, or if personnummer becomes necessary for register linkage. No personnummer and no employer name are collected. For records that never enrol, non-personal CONSORT counts by reason are snapshotted. Their personal data stay until the controller's gallringsbeslut, then an operator command that requires the decision reference purges them. Hard gates in code: no ScreeningRecord, consent invite or participant creation unless SubStudy.status=enrolling, a covering EthicsApproval is recorded, the InformationText is approved under it, and, for the RCT, registryId is set.

**Rationale.** The application already promises written AND oral information, so the call is a fixed cost. Using it as identity assurance avoids BankID, personnummer and OTP infrastructure. Creating participants only at consent keeps people who never consent out of the identifiable participant tables. Keeping eligibility a human decision protects the MDR position at no cost.

**Regulatory analysis.** Etikprövningslagen (2003:460) 16–19 §§ (SRC-LAW-01, EXT). 17 § requires voluntary, explicit, specific and documented consent; prop. 2002/03:50 says implied consent is insufficient, hence the explicit button. 18 § covers 15–17-year-olds who understand (wording reworded by SFS 2026:1229 from 2027-07-01; the pilot probably falls under the old text and the RCT under the new). The rule is therefore configured per sub-study through InformationText and EthicsApproval, never hard-coded. EPM accepts e-consent if the right person consents after the information (SRC-GUIDE-03, EXT). IUD §Research Responsibility ('Does not recruit research participants', 'Does not obtain or replace informed consent') must be refined in IUD v2.3: the platform HOSTS sponsor-configured interest and consent forms, while recruitment, information and consent remain the sponsor's (RC-12). RC-17: the privacy notice states 6(1)(e)+9(2)(j)+89(1); the contact tick is not the legal basis. privacy-policy-sv §8: no third-party cookies, so no ad pixels. RC-21 (DOS-lagen, EXT) for the public pages. RC-18: IMY's DPIA criteria for minors and employees (EXT). RC-20: no employer field. RC-19 versus GDPR 5(1)(c),(e) for non-enrolled data: no gallring without a controller decision.

**Alternatives rejected.**
- Public self-screening with automatic eligibility from ISI/stress cut-offs: This is computed interpretation of scores. The Läkemedelsverket reply says score interpretation can require CE marking (SRC-GUIDE-02), and it breaches RC-04.
- BankID for every participant: Adds a sub-processor (Idura) that receives personnummer, works against minimisation and 'tröskelfri' use, and not every 16–17-year-old has BankID.
- SMS OTP on the public form: Creates an SMS-pumping and toll-fraud vector and adds no assurance beyond the later call to the same number.
- Existing clinician-created Patient plus intake token (/api/patients/[id]/intake-token): Creates identifiable records for people who have not consented, uses care-framed consent texts (v1.4, Terapistöd brand) and an under-16 guardian rule (BL-30).
- journalsystem require-dual-guardian.ts guardian path: Built on the FB 6:13 care-law frame. 18 § allows excluding minors judged not to understand; build it only if the EPM decision requires it.
- ConsentType rows (data_processing / sms_communication) as research consent: Models GDPR Art. 6(1)(a), which is the wrong basis for a public-authority controller (RC-17).

**Reuse.** /home/user/egenvard/src/lib/tokens/generate.ts; /home/user/egenvard/src/lib/consent/state-machine.ts (append-only pattern); /home/user/egenvard/src/components/admin/oral-consent-modal.tsx; /home/user/egenvard/src/components/patient/intake-form-renderer.tsx; /home/user/egenvard/src/lib/security/rate-limiter.ts (store moved to Postgres); /home/user/journalsystem/src/lib/consent/versions.ts (layered text, NON_STALE versions idea); /home/user/journalsystem/src/lib/validation/age.ts; /home/user/journalsystem/scripts/recompute-isminor.ts; /home/user/journalsystem/src/lib/validation/public-submission-schemas.ts; /home/user/journalsystem/src/lib/security/request-ip.ts; /home/user/journalsystem/src/lib/bankid/idura.ts (documented fallback only)

**Risks.**
- EPM judges phone possession plus a call insufficient. The fallback is the BankID port, about 4–6 weeks of work; keep it scoped in the backlog.
- Research-assistant capacity: an estimated 300–400 calls for 160 randomised.
- Young people share phones; a link answered by the wrong person. Mitigation: the call precedes the link, and the T0 page shows the first name.
- Maturity assessments for 16–17-year-olds are documented inconsistently. Mitigation: a structured form and a SOP.

**Open questions.**
- What are the exact inclusion and exclusion criteria? Are instrument cut-offs used, and on which items?
- Who performs the 18 § maturity assessment: the research assistant or a licensed clinician?
- Does the ethics application exclude 16–17-year-olds who are not judged mature, or does it require a guardian path?
- Is paper consent offered? Are pilot participants excluded from the RCT?
- What gallringsbeslut covers interest and screening data from people who never enrol?

## D5 — Randomisation

**Recommendation.** Allocate centrally by computer from a pre-generated, sealed list. An independent statistician, not involved in enrolment, generates a 1:1 permuted-block list with randomly varying block sizes (e.g. 2/4/6), stratified by self-reported sex/gender. Default strata are kvinna, man, and annat/vill ej ange (the third gets its own list); add an age band 16–19/20–25 only if the SAP wants it. The statistician keeps the seed and code. The list (CSV: stratum, seq, arm) is imported once by the data manager through scripts/study/import-allocation-list.ts. The script checks 1:1 balance per block and records the file's SHA-256, the statistician's name and the method text. It writes AllocationSlot rows with the arm encrypted using encrypt(). No UI or API ever lists slots. Reveal: when a participant is eligible_confirmed and T0 is complete, a research assistant clicks 'Randomisera'. One transaction then: takes the lowest unused seq in the participant's stratum (FOR UPDATE); sets usedByParticipantId and usedAt (a DB trigger forbids any other update to a used slot, and allocation slots cannot be deleted); sets the arm, randomisedAt, randomisedById and day0 on StudyParticipant; materialises the intervention plan or the waiting timepoints; writes a fail-closed study.randomise audit row (seq, stratum, actor). Only after that is the arm shown. The trial is open-label: participants are told their arm by SMS template or by phone. The allocation log export supports CONSORT and the statistician's verification at G3 and at data lock. The pilot is single-arm and not randomised. The module is validated on staging with a dummy list and synthetic participants. On prod, the statistician verifies the list hash and a reveal report before the first RCT consent.

**Rationale.** An external, sealed list is the methodologically strongest option and the smallest code: an import script, a table, a trigger and one transaction. It also keeps the platform an executor of a sponsor-supplied artefact, not an author of study design.

**Regulatory analysis.** CONSORT 2025 items 17a/17b/18/19 and SPIRIT 2025 item 22 (SRC-GUIDE-05/07, EXT): who generated the sequence (the named statistician), its type (stratified, permuted random blocks), the mechanism (central computer, locked list) and whether enrolling staff could see it (no). IUD §Research Responsibility ('Does not perform statistical analysis'): carrying out the sponsor's list is administration, and IUD v2.3 records it as a feature (RC-12). MDR: allocation is not processing of an individual's health data for that individual's medical benefit, so the MDCG step does not apply. RC-22/RC-24: the audit trail and the allocation log form the evidence chain.

**Alternatives rejected.**
- Simple in-app CSPRNG randomisation: Risks imbalance at n=160 and within the sex strata, which matters for the planned sex-specific analyses. The generator would not be independent.
- Permuted blocks generated in-app: The block structure would be visible to developers and Claude Code sessions, which weakens the CONSORT 17a independence claim.
- Minimisation: Algorithmic and harder to audit. Not needed for one stratification factor.
- External randomisation service (Sealed Envelope, REDCap): Another sub-processor, manual state sync and an outage dependency.
- Sealed envelopes or a manual list: No audit trail, and error-prone.
- journalsystem src/lib/security/sampling.ts (mulberry32): Non-cryptographic and seed-predictable.

**Reuse.** /home/user/egenvard/src/lib/db/encryption.ts; /home/user/egenvard/src/lib/db/audit.ts (strict variant); /home/user/egenvard/scripts/audit-triggers.sql (immutability trigger pattern); /home/user/journalsystem/src/app/api/group-sessions/[id]/dispatch/route.ts (all-or-nothing $transaction + per-participant audit pattern)

**Risks.**
- Sex/gender entered wrongly before randomisation. Rule: never re-randomise; record a deviation.
- A stratum's list runs out. The statistician supplies at least 2× the expected count per stratum.
- Allocation predicted from remembered history. Mitigated by random block sizes.
- Randomising before T0 is complete. Prevented by a hard gate.

**Open questions.**
- Which stratification factors and block sizes will be used? Is 'annat/vill ej ange' its own stratum or merged?
- Who is the independent statistician who generates the sequence?
- How is the arm communicated to the participant: a template SMS or a phone call?

## D6 — Intervention content, personal goal, versioning and freeze, terminology, no progress displays

**Recommendation.** Treat content as code and freeze it in releases. (a) All participant-facing content lives as reviewed JSON/Markdown under content/afa-20260248/<release>/ in the terapistod-material/v1 format of src/app/api/materials/export|import. This covers the daily checklist, three short educational pages per focus area, onboarding pages, the personal-goal catalogue, SMS templates with daily variants, the crisis footer and the information texts. A CLI imports it, computes SHA-256 per item, and creates immutable MaterialVersion and SmsTemplateVersion rows grouped in a ContentRelease (pilot-1.0, rct-1.0, …). The PI approves a release in-app, and only approved releases can be referenced by a ProtocolVersion. Released materials are locked: PUT /api/materials/[id] returns 409 in study mode. The editor's delete-and-recreate of fields is replaced by a stable-ID upsert anyway (BL-18). Every AccessToken and FormResponse stores materialVersionId, and the participant page renders the frozen version, never live content. (b) The daily checklist is one Material with three info headers (Återhämtning / Sömn / Mitt mål) and checkbox items with stable itemCodes (rec_*, slp_*, goal_done). The sleep part lists behavioural principles to tick. It has NO sleep-diary fields: the platform never sees bed or rise times, so it cannot compute sleep efficiency or a sleep window. Sleep-restriction titration stays out of the platform (RDR-16). (c) The personal goal is chosen once at onboarding from a PI-approved catalogue (single_choice with option keys). The daily item renders 'Jag gjorde mitt mål idag: {label}' by substituting the catalogue label at render time. The snapshot stores the key, so there is no free text (RDR-17). A goal change is made by the research assistant on request, with an audit row, from the next day. (d) Participant-facing dynamic text is factual only: 'Dag 5 av 28', 'Formulär 2 av 4'. In study mode, GroupProgressBar and the bundle percentage are not rendered. There are no streaks, counts of completed days, adherence percentages, badges or 'bra jobbat' text that depends on responses (RDR-14). Fixed, uniform encouraging copy that is the same for everyone is allowed if the focus group wants a motivating tone (SRC-APP-05). (e) A terminology lint test runs over content/ and the participant namespaces in src/messages/sv.json. Banned: behandling, terapi, terapeut, patient, diagnos, symtom, sjukdom, insomni, KBT-I, and effect or cure claims. Preferred: deltagare, program/stöd, utbildningsmaterial, vanor, återhämtning, sömnvanor. scripts/seed/materials.ts is never imported in study mode (BL-32), and alreadySubmittedDescription is reworded (BL-38). (f) Co-design path: the focus group shapes pilot-1.0, and the pilot shapes rct-1.0, which is the content described in the RCT ethics application (or in an ändringsansökan if it is finalised after submission). After G3 every content change is class Kritisk-Studie (D13). (g) SMS templates per purpose are neutral, carry only a link, and have no health words. The variant is chosen deterministically by day index, never by response. A unit test enforces 1 GSM-7 segment. Claude Code formats, imports and lints content. The PI, the clinicians and the focus group author it.

**Rationale.** Git-reviewed content plus immutable versions gives the ethics committee, the PI and CONSORT reporting exactly what each participant saw, with almost no new UI. The goal-label substitution is the only new rendering mechanism and is small.

**Regulatory analysis.** RC-02 / RC-04 / RC-05 / RC-08 / RC-09; CLAUDE.md MDR list ('progress bars', 'computed scoring'); IUD Compliance Commitment #1; ToS §3.4; materialguide-sv §1–§4; materialguide-ai §9 boundary tests, run per item and recorded in content-design.md. IUD §Research Instrument Framing item 2 (reconstruct what was delivered to whom, when) is met by MaterialVersion. CONSORT-EHEALTH 5-iii and CONSORT 2025 item 10 (EXT): version evaluated and dated changes. MDR Art. 2(12) (EXT): intended purpose includes 'promotional or sales materials or statements', so participant copy and ads must not claim prevention or treatment of disease. CJEU C-427/24 (secondary only) adds that the objective function matters too, hence the no-computation invariant. The IUD sponsor/platform split holds: the sponsor authors clinical content; the operator never does.

**Alternatives rejected.**
- Live editing in the admin editor: Delivered content cannot be reconstructed (BL-18), which contradicts the IUD's forensic-reconstruction claim and CONSORT-EHEALTH 5-iii.
- Free-text personal goals: Puts participant text into unencrypted fieldSnapshot (against DPIA wording), needs moderation and creates identification risk.
- Branching or adaptive content driven by checklist answers: RC-05 risk and unnecessary. The protocol defines the same content for everyone.
- Participant progress view, streaks or gamification: RC-02 and the CLAUDE.md list of patient-facing aggregation.
- Sleep diary with computed sleep efficiency or sleep window: Computing a personalised sleep prescription is a medical-purpose data action and the clearest MDSW trigger in CBT-I.
- A separate CMS: Another system and sub-processor, with no audit link to delivery.

**Reuse.** /home/user/egenvard/src/app/api/materials/import/route.ts; /home/user/egenvard/src/app/api/materials/export/route.ts; /home/user/egenvard/src/app/api/materials/[id]/route.ts; /home/user/egenvard/src/components/patient/page-renderer.tsx; /home/user/egenvard/src/app/[locale]/(patient)/material/[token]/page.tsx; /home/user/egenvard/src/components/patient/group-progress-bar.tsx (disabled in study mode); /home/user/egenvard/src/components/patient/bundle-renderer.tsx; /home/user/egenvard/docs/regulatory/adhd-parent-material-design.md (design-doc pattern); /home/user/egenvard/docs/regulatory/materialguide-ai.md (§9 tests); /home/user/egenvard/src/app/[locale]/(admin)/pages/group-test/page.tsx (dry-run walkthrough)

**Risks.**
- The focus group asks for streaks or gamification. It would need an RDR and would likely be refused; explain early.
- Content authoring slips past June 2027, which delays G2.
- PI approval becomes a bottleneck for every release.
- The fixed encouraging tone conflicts with materialguide-ai §4 rule 6. Resolve it in materialguide-sv v1.2 for research instances.

**Open questions.**
- Which final items go in each focus area, and what is the goal catalogue? Is an 'Annat' option needed?
- Is Swedish-only acceptable, or is an English version needed?
- What tone guidance comes out of the focus group, and how many daily SMS variants are wanted?

## D7 — Twice-weekly clinician feedback (channel, Veckoöversikt reuse, AI, worklist, fidelity, inbound, contamination guard)

**Recommendation.** Reuse the Veckoöversikt send pipeline, but put the message behind a token link. The clinician writes personal feedback in a study composer adapted from src/components/admin/weekly-review-panel.tsx. It shows the participant's raw checklist entries since the last feedback sent (window defaults to the last sentAt, fixing BL-24). It also offers an optional PI-approved static phrase bank from the content release, which the clinician inserts by hand; nothing is ever filled in from responses. Click-to-send by the named clinician stores the message encrypted in WeeklyReview (adding participantId, intervention day, length and SHA-256). It enqueues ONE neutral SMS (template feedback_notice, e.g. 'Du har ett nytt meddelande. Läs här: <länk>') carrying an AccessToken with purpose=feedback_read. That link opens a read-only page that renders the decrypted message and records the first open. Message content never passes through 46elks and never appears on a lock screen (RDR-03). Cadence: feedback days are fixed in the protocol (e.g. days 3, 7, 10, 14, 17, 21, 24, 28, i.e. twice a week) and frozen in ProtocolVersion. They drive a worklist, 'återkoppling planerad idag / försenad', computed only from the participant's day index and the clinicians' last send. It never uses response content or whether the participant registered. Server-side guards, with tests: a send is refused unless the participant is in active_intervention or crossover_intervention (contamination guard: wait-list participants get nothing while waiting), is not withdrawn, and the sender holds feedback.send. The consent check runs before the row is created. AI suggestions are OFF for the study (RDR-07): WEEKLY_REVIEW_AI_ENABLED=false and NEXT_PUBLIC_WEEKLY_REVIEW_AI_ENABLED=false in the instance env; the ai-suggest route returns 404 in study mode; Patient.aiSuggestionsEnabled is forced false for participants. Delivery status: port the journalsystem 46elks delivery webhook so weekly_reviews.providerMessageId becomes delivered or failed. Inbound replies go to D8. Fidelity export, per participant per intervention week: planned, sent, delivered and opened counts, sender role, and length, never the text.

**Rationale.** The send path, encryption and audit already exist. The read-token page is roughly one PR and keeps both the privacy promise (no health content in SMS) and the documented ToS/DPA control true. The worklist is only date arithmetic on the clinician's own actions.

**Regulatory analysis.** IUD §Veckoöversikt constraints 1–7: constraints 3, 4, 5 and 7 are kept. Constraint 6 ('No material access token is attached … plain text') must be amended in IUD v2.3 to allow a read-only message token that delivers only the clinician's message and no material. This is MDR-neutral: it is communication. ToS §10.2 and DPA §4.2.4 ('no health information in SMS') stay true, and DPIA R13 is mitigated. RC-07 click-to-send; RC-10 neutral SMS; RC-06/RC-28: with AI off, no AI Act Art. 50 duties arise in the study. IUD §Clinical Responsibility: a time-based worklist is not 'based on recipient interactions or unanswered materials'; IUD v2.3 records it explicitly as administrative cadence support (RC-12). CONSORT 2025 24a (EXT): fidelity of the human component. RC-20: content never goes to an SMS channel an employer could see.

**Alternatives rejected.**
- Plain-text SMS as Veckoöversikt does today: Least code, but personal sleep and stress feedback would sit in 46elks traffic history (up to 90 days, DPIA R13) and on lock screens of shared or employer-managed phones, including those of minors. It literally breaches ToS §10.2 and DPA §4.2.4.
- Auto-scheduled or response-templated feedback: Breaks IUD Veckoöversikt constraint 4 and RC-07. The platform would be generating recommendations.
- Mistral AI drafting: ai-agent-instructions-v1.md l.95-96 forbids advice on sleep schedule and activity, the legal items in ai-suggestion-feature-mdr-analysis §8 are still open, and it would need ethics, DPA and AI Act Art. 50 coverage.
- In-app chat: A new two-way surface with an implied real-time monitoring duty.
- E-mail delivery: The population is SMS-first, and it would need a new channel and bounce handling.

**Reuse.** /home/user/egenvard/src/app/api/patients/[id]/weekly-review/route.ts; /home/user/egenvard/src/components/admin/weekly-review-panel.tsx; /home/user/egenvard/src/components/admin/weekly-review-column.tsx; /home/user/egenvard/src/lib/tokens/generate.ts; /home/user/egenvard/src/lib/sms/client.ts; /home/user/journalsystem/src/app/api/webhooks/46elks/delivery/route.ts

**Risks.**
- Participants do not open the link, so feedback goes unread. The fidelity metric shows it, and co-design can tune the notice wording.
- Clinician workload is about 90 messages a week at peak (about 44 participants in an active phase).
- The phrase bank drifts into de facto templated feedback. Mitigation: PI review of the bank, and fidelity analysis of length and divergence.
- A token-page outage hides feedback. It is covered by health monitoring.

**Open questions.**
- Which days are the feedback days? What maximum length should messages have (we propose 800 characters)?
- Who are the clinicians, which entity employs them, and are they licensed (legitimerade)?
- Is a phrase bank wanted? Should participants be able to reply on the read page? We recommend no: SMS replies go to the review queue.

## D8 — Safety monitoring and referral routine within the MDR boundary

**Recommendation.** Build a human review queue with a completeness guarantee and no content-based logic. (a) The queue contains every participant-originated item during participation: daily checklists, questionnaires and inbound SMS. It is visible to clinicians and the PI only, oldest unreviewed first, paginated with a true total (replacing take:50 in /api/patients/unread-responses, BL-23) and team-wide. Each item is marked reviewed with reviewer and time (AccessToken.responsesReadAt plus a new responsesReadById; InboundSms.reviewedAt/By). Opening the feedback composer marks the items it displays as reviewed. (b) The only things that may be highlighted are item type, study code, phase and day, and age since submission (e.g. 'ej granskad > 2 arbetsdagar'). Never values, totals, cut-offs, keywords, sentiment, colour by answer or 'at risk' lists, and inbound SMS is never keyword-scanned (RDR-05). Study instruments show raw answers only (D9). (c) Completeness: a content-blind compliance monitor, safety_queue_sla in src/lib/compliance/monitors.ts and kinds.ts, counts unreviewed items older than the SOP limit for the PI and coordinator. Every review writes an audit row with patientId. (d) Inbound SMS: the webhook stores every message that is not STOPP, encrypted (InboundSms), matched to participants by phoneHash, and places it in the queue. A fixed, content-independent receipt reply goes out at most once per participant per 24 h, e.g. 'Tack för ditt meddelande. Det läses av studiepersonal vardagar. Behöver du akut hjälp, ring 112. Vill du prata med vården, ring 1177.' Its wording is part of the approved content release (RDR-04). (e) Crisis information appears in the footer of every participant page, in the information text and in onboarding: 112, 1177, Självmordslinjen 90101, and 'studien är inte en akuttjänst; meddelanden läses vardagar'. (f) No dedicated risk or suicide items are added (materialguide-sv §2). Signs of deterioration are whatever a clinician notices when reading raw entries and messages and in contacts, as defined in the sponsor's SOP. Claude Code drafts docs/studies/afa-20260248/sop-safety-monitoring.md; the PI owns and signs it. (g) Referral: the clinician records a ReferralRecord with date, recommendation (vårdcentral/1177, företagshälsovård, 112, other), how it was communicated, the participant's consent to any disclosure, an encrypted note, and a 'journalförd i vårdgivarens journal' flag with a reference. The platform sends nothing to any care provider. The clinician phones the participant, and any disclosure to care happens only with recorded consent. Referral to företagshälsovård is advice to the participant only, with no data to FHV, since FHV is procured by the employer. (h) Journal duty: the study system holds research records only, and Egenvård's journal module stays disabled in study mode. If the legal opinion due before G2 concludes that the clinician's assessment or referral is hälso- och sjukvård, the employing vårdgivare documents it in its ordinary journal, and the ReferralRecord stores only the reference (RDR-11).

**Rationale.** The application promises continuous monitoring by a clinician and a set referral routine. The MDR-safe and pragmatic way to keep that promise is to guarantee that humans see everything in time, not to have software judge anything. Reusing the existing unread mechanism and compliance monitors keeps this small.

**Regulatory analysis.** SRC-APP-06 (INT). IUD §Boundaries and §Clinical Responsibility; RC-03, RC-04. MDCG 2019-11 rev.1 (EXT): store and display is not an action on data beyond storage or communication. IUD v2.3 needs a subsection 'Study clinician review queue' that fixes the age-only ordering rule, records the content-independent receipt acknowledgement as communication, and reconciles 'not a participant monitoring system' (the platform does not monitor; humans review raw data). PDL 3 kap. 1 § and prop. 2007/08:126 (SRC-LAW-07, EXT): whether a journal duty applies is UNVERIFIED and needs a legal opinion. OSL 24 kap. 8 § and SOU 2023:76 on the outer secrecy boundary between research and care (EXT): disclosure only with consent. ToS §6.3 'not for emergencies' must be reflected in the participant information. RC-20 for FHV.

**Alternatives rejected.**
- Automated deterioration flags: ISI/PSS thresholds, keyword triage or severity sorting: Computed interpretation plus alerts. This is the core MDSW trigger, contradicts IUD §Boundaries ('NOT … a patient or participant monitoring system') and the Läkemedelsverket reply, and gives false reassurance (journalsystem risk-form-scoring.md deliberately has 'Inga automatiska varningar').
- Discarding inbound SMS as today: BL-13. Replies signalling distress would be lost, which is unacceptable given SRC-APP-06.
- Adding a suicide or risk screening item: Creates an acute 24/7 duty to act that the study is not staffed for, and materialguide-sv §2 bans it.
- Using Egenvård's journal module for referrals: Defects (BL-28 break-glass/aktivt val), it mixes PDL 10-year retention and spärr with research data, and it muddles the controller.
- Silent inbound queue without a receipt reply: A participant could believe someone reads in real time. The receipt carries the crisis information at the moment it is needed.

**Reuse.** /home/user/egenvard/src/app/api/patients/unread-responses/route.ts; /home/user/egenvard/src/app/api/patients/[id]/responses/[tokenId]/read/route.ts; /home/user/egenvard/src/components/admin/unread-responses.tsx; /home/user/egenvard/src/lib/compliance/monitors.ts; /home/user/egenvard/src/lib/compliance/kinds.ts; /home/user/egenvard/src/lib/compliance/orchestrator.ts; /home/user/egenvard/src/app/api/sms/webhook/route.ts; /home/user/journalsystem/docs/risk-form-scoring.md (H5 hazard pattern)

**Risks.**
- Review backlog during holidays or illness. The SOP names cover, and no intervention starts are planned for July.
- Participants or staff over-rely on the platform for acute safety. Information texts and the receipt reply say clearly that it is not an emergency service.
- The legal opinion concludes a journal duty applies, which roughly doubles documentation for clinicians.
- The receipt auto-reply is perceived as automation. Its scope is fixed in RDR-04 and the IUD.

**Open questions.**
- What does the SOP contain: review frequency, SLA, cover rota, escalation contacts, and the definition of 'allvarlig försämring'?
- Who commissions the legal opinion on journal duty and the secrecy boundary at referral, and by when?
- Which vårdgivare employs the study clinicians, and which journal would apply if needed?
- Is the receipt auto-reply wanted, and is its wording approved?

## D9 — Follow-up assessments (instruments, licensing, raw storage vs scoring, windows, non-response handling)

**Recommendation.** Each timepoint gets one questionnaire battery as a MaterialBundle from the frozen content release, stored as raw items. Instruments: ISI (7 items); PSS-10; the sponsor's chosen validated turnover-intention scale; sponsor-defined self-report sickness-absence items (no register linkage, so no personnummer); T0 demographics (sex/gender, age from date of birth, employment form, weekly hours, and no employer name); and an optional recovery-experience questionnaire if the SAP adds one. The primary recovery-behaviour outcome is the daily checklist registrations (InterventionDay). The ISI and PSS-10 structures are ported from journalsystem prisma/seed-forms.ts (buildIsiFields, PSS10_LABELS) into src/lib/study/instruments/ as scaffolding only. Before G2 the exact licensed Swedish wording named in the ethics application replaces them. Every field gets a stable itemCode (isi_1…isi_7, pss_1…pss_10) and explicit optionScores (the R14 pattern from journalsystem src/lib/forms/option-scores.ts; PSS-10 items 4, 5, 7 and 8 reverse-keyed as [4,3,2,1,0]), frozen into the response snapshot and the export. journalsystem's severity labels are NOT ported. The UI shows raw answers only: no totals, ranges or labels for study instruments, and no scoringGuide. All scoring is done offline (RDR-16). Windows and invites follow D3(h). Non-response: NO automatic reminders. The coordinator's factual non-responder list (logic from src/app/api/patients/unanswered-materials/route.ts, uncapped and unprioritised, covering open-window and expired tokens without responses) lets the research assistant pick participants and send a re-send (template questionnaire_resend). This is a human action, creates one SmsSchedule plus one audit row per participant, and only goes out inside the window and the send window. Research-assistant phone calls remain allowed per protocol (RDR-06). The pilot collects T0 and T1 only unless the protocol says otherwise. Submissions are validated server-side against field type, options and required; there is one response per (token, field); resubmission is blocked; bundle completion is audited.

**Rationale.** Bundles, tokens and encrypted responses already exist. Item codes and option scores make the export analysis-ready without any in-app computation. A human re-send from a factual list stays inside the IUD as written and is affordable at about 160 × 4 timepoints.

**Regulatory analysis.** SRC-APP-21 (INT): timepoints, ISI primary outcome, LMM ITT. RC-03 / RC-04. IUD §Unanswered Material Reporting ('factual … no automated follow-up'): a human-selected re-send is follow-up by a person, recorded per participant. BL-29: IUD §Subscale Scoring lists ISI while materialguide-sv §2 and materialguide-ai §2 ban standardised instruments. Resolve this in IUD v2.3 and materialguide-sv v1.2: in research instances, validated outcome instruments are allowed as raw items with no platform scoring or labels. Läkemedelsverket reply (SRC-GUIDE-02): showing individual answers without processing is a deciding circumstance against qualification. Licensing is UNVERIFIED (ISI is copyrighted; PSS-10 permissions; the turnover scale) and is a human task. CONSORT-EHEALTH 6a-ii. GDPR Art. 89(1) minimisation (no employer, no personnummer).

**Alternatives rejected.**
- Automatic reminders conditional on non-response: IUD §Clinical Responsibility forbids reminders 'based on … unanswered materials', and a carve-out sets a boundary precedent. Revisit only through an RDR plus IUD v2.3 if the pilot or early RCT follow-up falls below target.
- Unconditional fixed reminders to everyone: They confuse and annoy those who already answered, and their noise lowers trust in study SMS.
- External survey tool (REDCap): A second system, email-only invitations, and duplicated linkage keys.
- In-platform scoring with severity labels: Breaches RC-04. Läkemedelsverket: tests that interpret from scores must be CE-marked (SRC-GUIDE-02).
- Mechanical totals shown to clinicians: The IUD allows it, but it is not needed for this study. Leaving totals out means BL-20 (duplicated, locale-buggy scoring) does not need fixing and keeps the strongest position. Enable them only if the safety SOP requires totals.

**Reuse.** /home/user/egenvard/src/lib/materials/screening-instruments.ts (format); /home/user/journalsystem/prisma/seed-forms.ts (ISI ~L2225, PSS-10 ~L2186); /home/user/journalsystem/src/lib/forms/option-scores.ts; /home/user/journalsystem/tests/unit/forms/option-scores.test.ts; /home/user/egenvard/src/app/api/bundle-completion/route.ts; /home/user/egenvard/src/components/patient/bundle-renderer.tsx (keep 'Formulär X av Y', drop %); /home/user/egenvard/src/app/api/patients/unanswered-materials/route.ts

**Risks.**
- Attrition at 6 and 12 months among 16–25-year-old retail workers threatens ITT power, and manual re-sends and calls cost research-assistant time.
- Licence negotiation (ISI) delays G2.
- Reverse keying entered wrongly. Mitigation: a characterisation test and statistician review of the codebook.
- Instruments edited after release. Prevented by the release lock.

**Open questions.**
- What is the final instrument list, with licensed Swedish versions and licence holders?
- Which turnover-intention scale, and which sickness-absence items and recall periods?
- What are the exact windows, and what follow-up length is wanted for the pilot?
- Are incentives (e.g. gift cards) planned? If so, payment handling stays outside the platform.

## D10 — Withdrawal, STOPP, lost to follow-up, erasure requests

**Recommendation.** One service, withdrawParticipant(participantId, scope, channel, actor) in src/lib/study/withdrawal.ts, used by every path. It runs one transaction with a fail-closed audit row: append ResearchConsent(action=withdraw, scope, channel); set the status to withdrawn (or intervention_stopped); cancel all pending and sending SmsSchedule rows in scope; revoke all live AccessTokens in scope; cancel open ParticipantTimepoints in scope; and block feedback. Scopes: intervention_only stops daily reminders and feedback but keeps follow-up questionnaires; all_further_contact stops everything. Channels: (a) STOPP reply, with tolerant matching (trim, case-fold, strip punctuation, first word in {stopp, stop}). It applies to EVERY Patient row with that phoneHash (updateMany, not findFirst) and means all_further_contact. One fixed confirmation SMS follows: 'Du får inga fler SMS från studien.' (b) An 'Avsluta mitt deltagande' link on every participant page opens a token page with two scope buttons and no reason field. (c) Staff-recorded, on the participant's request by phone or e-mail; a reason is noted only if the participant volunteers one. Data already collected are kept and flagged (19 §: data collected before withdrawal may be used; EXT). The export carries withdrawal day, scope and channel so ITT can handle it. Lost to follow-up is not a system state: timepoints simply become 'missed' when windows close, the participant becomes 'completed' after the T4 window, and LTFU is classified offline. Erasure and other data-subject requests are logged as DataSubjectRequest and forwarded to the controller within 2 working days. The system never auto-deletes. If the controller decides on erasure (e.g. where 17(3)(d) does not apply), the data manager runs scripts/study/erase-participant.ts with the decision reference. It deletes or crypto-shreds the participant's rows and leaves a tombstone plus an audit row. Legacy discharge and pause routes are unreachable in study mode.

**Rationale.** One tested service gives the strongest guarantee that the immediate effect required by law actually happens on every path, and it reuses the existing end-program and STOPP code.

**Regulatory analysis.** RC-15 / Etikprövningslagen 19 § (EXT): withdrawal with immediate effect at any time; data collected before may be used. SRC-APP-02. GDPR: consent is not the basis (RC-17). Art. 21 objection does not apply where processing is necessary for a public-interest task (IMY, EXT), so withdrawal does not by itself mean erasure. Art. 17(3)(d), Arkivlagen and the BG-plan (RC-19, EXT): the controller decides. LEK: STOPP honoured. The DPA §8 erasure clause and IUD §Material Bundles…SMS STOPP must be updated. The participant information must state what STOPP and withdrawal mean.

**Alternatives rejected.**
- STOPP as an SMS-only consent withdrawal, as today: Ambiguous against a 19 § research withdrawal, and today it fails under RLS and for alphanumeric senders (BL-14).
- Asking for reasons: The application and EPM guidance say without stating reasons.
- Auto-deleting on withdrawal: Breaks ITT and archive law (RC-19), and 19 § allows prior data to be used.
- A single 'withdraw everything' meaning: Removes the option of continuing to answer follow-ups, which helps the ITT analysis.
- Separate implementations per channel: The current drift (BL-15: discharge cancels nothing; withdrawConsent cancels only 'pending') shows why.

**Reuse.** /home/user/egenvard/src/app/api/sms/webhook/route.ts (STOPP branch); /home/user/egenvard/src/lib/consent/state-machine.ts (withdrawConsent); /home/user/egenvard/src/app/api/integration/education/end-program/route.ts (cancel + revoke); /home/user/egenvard/src/app/api/patients/[id]/tokens/[tokenId]/revoke/route.ts; /home/user/journalsystem/scripts/retention-check.ts (dry-run / decision-gated deletion pattern)

**Risks.**
- Someone else sends STOPP on a shared phone. Accepted: we err on the side of stopping.
- A participant who wanted only fewer SMS sends STOPP. The information text and the withdrawal page explain the scopes.
- Controller and sponsor disagree on keeping data after withdrawal.

**Open questions.**
- Does the ethics application keep data after withdrawal, and does it offer an opt-out from using them?
- Is a single confirmation SMS after STOPP acceptable?
- What wording should the two withdrawal scopes use?

## D11 — Research data export and lifecycle (pseudonymised export, key file, blinding, CONSORT, retention, archive, OSL 24:8)

**Recommendation.** (a) The research export is an in-app job (capability export.pseudonymised) that produces a ZIP. Contents: participants.csv (study_code, sub_study, masked arm A/B or real arm, stratum, sex/gender, age_at_consent, status, withdrawal day/scope/channel, protocol_version, content_release); items_long.csv (study_code, timepoint, instrument_code, item_code, raw_value, option_score, material_version_sha256, submitted_day_rel, local weekday/hour); daily_long.csv (study_code, phase, day_index, sms_status, delivered_rel, first_open_rel, submitted_rel, item_code, value); feedback_events.csv (planned/sent/delivered/opened/length, no text); consent_events.csv; timepoints.csv (window, invited, resend count, completed); deviations.csv; consort_counts.csv (aggregate counts by stage and reason); codebook.json, generated from MaterialVersion items, types, option sets and optionScores; manifest.json (SHA-256 per file, parameters, git SHA/tag from /api/version, who generated it and when). Dates are relative to day 0 by default. There are no names, phones, dates of birth, free text, inbound SMS, feedback text or referral notes. A decryption failure aborts the export. The export is audited (study.export_generated with the file hash). (b) The key file (study_code ↔ first name, phone, date of birth, absolute day 0, consent dates) is a separate export behind export.keyfile, with the PI's co-approval recorded. It is delivered straight to the controller and is never held on the statistician's side. (c) Blinding: the arm is masked A/B by default; unmasking is a recorded action after the SAP is locked. (d) Adherence and feasibility (>70%), CONSORT flow and all statistics are computed offline. In-app, researchers see only factual counts per status, never per-participant percentages. (e) Lifecycle: study mode sets retentionMode=controller_decision. enforce-retention and cleanup-expired-tokens are disabled in the study instance; there is no automatic deletion of tokens, schedules, responses or audit rows, and FK RESTRICT stays (closes BL-16 and BL-17 for the study). Any gallring runs only through an operator script that requires a recorded decision reference. (f) Archive handover at G5: data lock, then the final export, the key file and a full archive package go to the forskningshuvudman under its BG-plan/arkivbeskrivning. The package holds all study tables as documented CSV/JSON, information texts and consent records, content releases, the allocation log, an audit extract, system documentation and release history. After the controller's written acceptance and gallringsbeslut, the operator decommissions the instance (DB destroyed, backups left to expire under Object Lock, keys destroyed) and writes a destruction record. (g) OSL 24:8 requests for allmänna handlingar and Art. 15 access requests are handled by the controller's registrator. The data manager produces a per-participant record extract for the controller's secrecy review, never directly for the requester. The /api/export Art. 20 route is replaced for the study; its bundle crash is fixed anyway (BL-25).

**Rationale.** One deterministic export job that can be tested against golden files serves the pilot analysis, the primary T1 analysis and the final lock. Turning the purge jobs off is a one-line mode switch that removes two high-severity defects from the study's path.

**Regulatory analysis.** RC-19, RC-20, RC-22, RC-24. GDPR Art. 5(1)(c),(e) and 89(1) pseudonymisation. Dataskyddslagen 3 kap. 6 § for archiving (EXT). Arkivlagen and Region Stockholm BG-plan Forskningsverksamhet v2.0 (EXT). KI DHP: consents are kept as long as identifiable data are (EXT). OSL 24 kap. 8 § (EXT). IUD §Research Responsibility ('Does not perform statistical analysis'). SPIRIT 2025 item 26 data management. CONSORT 2025 flow. ICMJE data-sharing statement (SRC-GUIDE-08).

**Alternatives rejected.**
- Reusing /api/export: It is identifying, crashes on bundles, and is not long-format.
- Direct database access for statisticians: No audit trail, identity exposure, and no codebook.
- In-app adherence or CONSORT dashboards: Platform-side analysis contradicts IUD §Research Responsibility and drifts toward aggregation.
- Keeping the instance running indefinitely after the project: Identifiable data would be kept indefinitely, against GDPR 5(1)(e).
- Automatic purge after N years: Arkivlagen and the BG-plan require a decision ('Ingen enskild anställd får fatta beslut om gallring', EXT).
- CDISC/SDTM export: Overkill for one academic RCT.

**Reuse.** /home/user/egenvard/src/app/api/export/route.ts (decryption/include patterns); /home/user/egenvard/src/lib/db/encryption.ts; /home/user/egenvard/src/jobs/sms-worker.ts (disable purge jobs in study mode); /home/user/egenvard/src/app/api/patients/[id]/access-log/route.ts (extract pattern); /home/user/journalsystem/scripts/retention-check.ts

**Risks.**
- Export defects found late. Validate on pilot data, with statistician sign-off at G3.
- The controller's archive-format requirements are unknown (e-arkiv/FGS).
- The key file leaks. It is a separate capability with co-approval, and it is never placed in exports.
- The arm is unmasked accidentally. Mitigated by masking by default and an audited unmask.

**Open questions.**
- What archive format and transfer channel does the controller require? When will the gallringsbeslut be issued?
- Who is the data manager?
- Will pseudonymised data be shared publicly (ICMJE data-sharing statement)?
- Will there be a separate primary-endpoint data lock at T1?

## D12 — Platform hardening prerequisites and journalsystem ports

**Recommendation.** BEFORE ANY STUDY FEATURE (G1): BL-01 (pnpm only: delete package-lock.json; Dockerfile and CI on pnpm --frozen-lockfile; drop 'next lint'; add typecheck and prepare scripts). BL-02 (upgrade next ≥16.5.x, next-auth 4.24.15, prisma 7.10.x, nodemailer, zod ≥4.6.6, tiptap, next-intl; audit gate at high). BL-03 (current Node LTS in Docker and CI, PostgreSQL 18 for new instances; verify EOL dates). BL-31 (remove the invoices block; integration tests in CI with a Postgres service). The journalsystem ci.yml (changes job, schema migration smoke test, docker build plus image scan). Branch protection with enforce_admins=true. BEFORE THE PILOT (G2): BL-04 (a LOGIN role app_runtime with DML only, no superuser and no DDL, via APP_DATABASE_URL; migrations as owner; DB grants deny UPDATE/DELETE on audit_log in addition to the triggers; RLS documented as not relied upon in the single-tenant instance, policies inert, RDR-13). BL-05 (public token routes through an explicit token-scoped service). BL-06 (bind to 127.0.0.1). BL-07 (key report outside the repo; .gitignore/.dockerignore). BL-08 (env templates plus journalsystem sync-env-prod.sh and env-parity.test.ts). BL-09 (createAuditEntryStrict inside transactions for every study write, AuditLog.patientId/studyId, trusted IP via request-ip.ts, token-page opens audited, per-participant rows for list views). BL-10 (mandatory TOTP via a two-fa-gate; mock BankID and dev-links routes unreachable outside local dev; secure cookies). BL-11 (study access model). BL-12 (D3). BL-13/BL-14/BL-15 (D8, D10). BL-16/BL-17 (D11 retention mode). BL-18/BL-19/BL-21/BL-22 (versioning, submission integrity; interaction logging disabled in study mode, since token opens and submissions are enough for CONSORT-EHEALTH 6a-ii, which removes the broken ConsentBanner path; progress bars off). BL-23/BL-24. BL-25 (crash fix). BL-26: port journalsystem backup.sh, basebackup.sh, wal-archive.sh, wal-restore.sh, pitr-restore.sh, restore-drill.sh, pitr-restore-drill.sh and wal-cleanup.sh, with EU Object Lock storage and one recorded restore drill each on staging and prod. BL-27: /api/health with DB plus worker heartbeat, /api/version, a 'today's reminders due/sent/delivered/expired' operator metric, a pruned cron-watchdog.sh, and alert.sh heartbeats to an EU external uptime/dead-man service; alertOnError is kept. BL-29 (doc fixes). BL-30. BL-32/BL-38. BL-33 (invoices lines out of rls-policies.sql; ON_ERROR_STOP=1). BL-34 (Postgres-backed limiter on the trusted IP; page-route limits). BL-35 ({ } grouping plus self re-exec plus deploy-script tests; deploy only tags). BL-36. BL-37 (the new instance uses egenvard/afa names). Also a separate worker service: the same image with a worker entrypoint; instrumentation.ts starts pg-boss only when RUN_WORKER=true. BEFORE THE RCT (G3): load test (160 sends in one minute plus 80 concurrent page loads on prod-sized staging); external light penetration test of the public surfaces (interest page, token pages, webhook); statistician-validated export; second restore drill; a11y re-check of RCT changes. NOT APPLICABLE in study mode (documented): BL-20 (totals hidden) and BL-28 (journal module disabled). PORT from journalsystem: request-ip.ts; webhooks/46elks/delivery (IP allowlist plus idempotent terminal guard, merged with Egenvård's STOPP branch, secret removed from the query string); fetch-with-timeout.ts; base-url.ts; api-key-compare.ts; scripts/lib/alert.sh (SMTP_PASS name fix); cron-watchdog.sh; sync-env-prod.sh plus env-parity.test.ts; deploy-update.sh guards plus deploy-script.test.ts; the backup/WAL/PITR chain plus katastrofaterhamtning.md; /api/health and /api/version; ci.yml; pull_request_template.md; .githooks/pre-commit; the doc-consistency.test.ts pattern; option-scores.ts (scores only); age.ts plus recompute-isminor.ts; the permissions.ts style; two-fa-gate.ts. DO NOT PORT: src/lib/ai/*; matchRange, getScoreLabel and the calculateScore labels; score-trend; goal-progress; consent v2.0 text; require-dual-guardian; PatientContact/consentToShare; Fortnox; Idura BankID (fallback only).

**Rationale.** Almost every high-severity defect blocks the pilot directly, because the pilot is the system validation. Doing them before G2 avoids validating a system that later changes. Most fixes are ports or small local changes that Claude Code can verify with tests.

**Regulatory analysis.** GDPR Art. 25 and 32. DPIA v2.4 R-mfa-gap. HSLF-FS 2016:40 logging and strong-authentication expectations (EXT applicability for a research instance; followed anyway as good practice). ToS §8.2 and CLAUDE.md claim RLS isolation and '18 RLS-protected tables', which ToS v2.2 and CLAUDE.md must correct (BL-29). RC-22 audit. RC-25 EU backup storage (not Backblaze). DPIA R11 must be revised: the platform now carries a primary outcome, so availability is critical. The Läkemedelsverket reply #6 (SRC-GUIDE-02) recommends lifecycle and risk discipline even for non-devices, which CI, tests and the risk file provide.

**Alternatives rejected.**
- Rewriting RLS into membership-based policies and running public routes under it: Weeks of work and high regression risk (BL-05) for little gain in a single-tenant instance. Least-privilege grants plus app-level capabilities plus physical isolation cover the threat.
- Keeping the superuser runtime connection: Any injection would mean full database and host compromise (COPY … PROGRAM), and the audit immutability could be bypassed.
- Fixing defects lazily as they come up: Participant data must not land on a stack with known critical advisories and a broken backup.
- Writing new ops tooling instead of porting: journalsystem's tooling was learned the hard way (env drift, deploy self-overwrite) and ships with tests.

**Reuse.** /home/user/journalsystem/src/lib/security/request-ip.ts; /home/user/journalsystem/src/app/api/webhooks/46elks/delivery/route.ts; /home/user/journalsystem/src/lib/resilience/fetch-with-timeout.ts; /home/user/journalsystem/src/lib/base-url.ts; /home/user/journalsystem/src/lib/security/api-key-compare.ts; /home/user/journalsystem/scripts/lib/alert.sh; /home/user/journalsystem/scripts/cron-watchdog.sh; /home/user/journalsystem/scripts/sync-env-prod.sh; /home/user/journalsystem/tests/unit/ops/env-parity.test.ts; /home/user/journalsystem/scripts/deploy-update.sh; /home/user/journalsystem/tests/unit/ops/deploy-script.test.ts; /home/user/journalsystem/scripts/basebackup.sh; /home/user/journalsystem/docker/pg-config/wal-archive.sh; /home/user/journalsystem/docker/pg-config/wal-restore.sh; /home/user/journalsystem/scripts/pitr-restore.sh; /home/user/journalsystem/scripts/restore-drill.sh; /home/user/journalsystem/scripts/pitr-restore-drill.sh; /home/user/journalsystem/scripts/wal-cleanup.sh; /home/user/journalsystem/src/app/api/health/route.ts; /home/user/journalsystem/src/app/api/version/route.ts; /home/user/journalsystem/.github/workflows/ci.yml; /home/user/journalsystem/.github/pull_request_template.md; /home/user/journalsystem/.githooks/pre-commit; /home/user/journalsystem/src/lib/auth/two-fa-gate.ts; /home/user/egenvard/src/lib/db/client.ts; /home/user/egenvard/scripts/rls-policies.sql; /home/user/egenvard/src/lib/db/audit.ts; /home/user/egenvard/src/instrumentation.ts

**Risks.**
- Major upgrades (Next, Prisma) break things on a codebase with few route tests. Write characterisation tests first.
- Pre-pilot scope is large. Track it weekly against 2027-06-30, code-complete.
- A runtime or DB EOL falls inside follow-up. One upgrade window is planned for Q4 2028, when no participant is in an intervention phase.

**Open questions.**
- Does Region Stockholm require its own security review or pentest, or log shipping to its SIEM?
- Is there a budget for an external penetration test before the RCT?

## D13 — Regulatory documentation and traceability system, change control, sponsor MDR qualification, trial registration, Claude Code trace upkeep

**Recommendation.** (a) IDs continue the scheme already in docs/studies/afa-20260248/traceability-matrix.md v0.1: SRC-<APP|ETH|PROT|FPI|REG|LAW|GUIDE|EGV>-nn; RC-nn; REQ-<AREA>-nnn (areas GOV, STU, ENR, CON, ELG, RND, SCH, INT, FBK, SAF, ASM, WDR, DAT, PRV, SEC, OPS, ACC, MDR, AUD, DOC); RDR-nn; RSK-nn (study risk file, ISO 14971-style, separate from the DPIA R-ids); BL-nn; WPnn; Gn; Q-nn; plus CHG-nnnn change records after G2 and the ProtocolDeviation table for deviations. Test titles carry IDs, e.g. 'REQ-SCH-004 never sends outside the send window'. Every citation carries VER/EXT/INT/PEND. EXT may support drafts, but any EXT citation a gate decision relies on must be checked by a human against riksdagen.se/eur-lex before that gate. (b) New documents in docs/studies/afa-20260248/: implementation-plan.md; traceability-matrix.md; regulatory-decision-records.md (RDR-01 sponsor MDR qualification and stop condition; 02 fixed-schedule reminders; 03 feedback read-token plus time-based worklist; 04 inbound storage plus receipt; 05 content-blind review; 06 human-initiated re-send; 07 AI off; 08 research consent model and minors; 09 identity assurance; 10 external allocation list; 11 journal duty and referral; 12 controller-decision retention; 13 single-tenant, least privilege, RLS not relied upon; 14 factual position text only; 15 time-based crossover; 16 raw instruments, offline scoring; 17 goal from catalogue; 18 human eligibility); risk-file.md; system-description-etik-v1.md and -v2.md (Swedish technical annex for each ethics application, versioned, with its hash recorded on EthicsApproval); sponsor-mdr-qualification-template.md; content-design.md; validation-plan.md and validation-report.md; change-control.md; data-management-plan.md (export spec and codebook); sop-safety-monitoring.md and sop-enrolment-consent.md (sponsor-owned drafts); archive-handover-plan.md; reviews/gate-GN-YYYY-MM-DD.md; human-review checklists. (c) Coordinated version bumps, each with a changelog block naming Afa Dnr 20260248, a review-history row and binds_to front matter: intended-use-declaration v2.3 (a 'Study instance features' section; amend Veckoöversikt constraint 6; refine Research Responsibility on hosted forms; reconcile 'not a participant monitoring system'; resolve the Subscale-scoring vs materialguide conflict; fix the Etikprövningslagen citation from §3 to 4 § p.2 / 6 §); ai-suggestion-feature-mdr-analysis v1.2 (disabled in study instances; fix the AI Act Annex III and Art. 50 citations); dpia v2.5 (R11 availability, R13 resolved, R-study-* risks, sub-processors, repaired history); article-30-records v2.2; data-processing-agreement v1.3 plus 'Bilaga Afa 20260248' (controller, processor, sub-processors, instructions including no individual data to employers, controller_decision retention, archive handover); terms-of-service v2.2 (§5.1 research staff, §8.2 RLS claim, §6.2/§10.1/§10.2 contradictions); research participant and youth privacy notices (controller-owned drafts); regelverk.md research section (Etikprövningslagen incl. SFS 2026:1229, GDPR Art. 89, OSL 24:8, Arkivlagen, DOS-lagen, lag 2021:600 / HSLF-FS 2021:32); materialguide-sv v1.2; breach-notification-procedure v1.1 (processor→controller within 24 h, PI step); informationssakerhetspolicy and riskanalys-journal (remove Anthropic, Backblaze and Fortnox); CLAUDE.md (RLS claim, withRLS name, study mode); correspondence (copy the Läkemedelsverket reply from journalsystem; follow up on the 46elks DPA; fix HSLF-FS 2021:52 to 2021:32). The controller's own study DPIA and RoPA are controller documents; Claude Code drafts input packs only. (d) Change control: Standard/Normal/Kritisk as in journalsystem andringsstyrning.md, plus Kritisk-Studie after G2. Kritisk-Studie triggers are any change to: participant-facing text (information, consent, SMS, checklist, pages, crisis info); send times, window or number of days; feedback cadence; instruments, items, timepoints or windows; eligibility; recruitment channels or ads; randomisation or strata; data collected or new data categories; recipients or sub-processors; retention or archiving; the safety routine; identity or consent method; enabling AI. Each needs a CHG record with the PI's written 'ändringsansökan behövs? ja/nej + skäl' BEFORE merge (RC-26). If the answer is yes, deployment waits until the EPM amendment decision is recorded. Bug fixes and security patches that do not change the participant experience are Normal, but are logged in the CONSORT-EHEALTH change log when deployed during an intervention phase. (e) Gates G0–G5 (see gates). Each gate gets a dated snapshot from a Claude Code boundary-audit workflow plus human sign-off. (f) Sponsor MDR qualification: the forskningshuvudman's representative and the PI sign it before G0, because it decides whether ANY sub-study is an Art. 82 investigation. It walks MDCG 2019-11 rev.1 for each system function: scheduled SMS, token checklist, educational pages, clinician feedback, questionnaires, allocation, export. For each it asks whether it is storage, archival, communication or simple search. It also states the intended purpose (for what, for whom, by whom, how, in which situations, with which limits; Läkemedelsverket #3). Recommended truthful framing: support for recovery and sleep habits among young employees (health promotion/lifestyle, MDR Recital 19); explicitly not diagnosis or treatment of insomnia or stress disorder. The same framing is used in ethics applications, information texts, ads and the registry entry. If the memo concludes MDSW: STOP. Either the sponsor changes the purpose or content, or runs the study as a clinical investigation under MDR Art. 82 with tillstånd under lag (2021:600) 2 kap. via Läkemedelsverket (etikprövningslagen 4 a §, EXT). In that case the sponsor is manufacturer of an investigational device configured outside Egenvård's IUD, with Annex XV-level documentation, ISO 14971 and IEC 62304, and the plan is re-baselined. (g) Trial registration gate: SubStudy(rct).registryId must be set before enrolment opens and is stamped on every ResearchConsent. The registry is ClinicalTrials.gov or ISRCTN, sponsor's choice, and its description must match the memo. (h) How Claude Code keeps the trace: the playbook's session protocol (read progress.md → pick a WP task → branch feat/wpNN-… → failing test with the REQ ID → implement → update the matrix row and affected docs with version bump and history row → PR template filled with change class, IDs, MDR checklist and ethics impact → CI guard → update progress.md after merge). Stop conditions: any change touching RC-01..RC-11, RC-20 or a Kritisk-Studie trigger without an approved RDR or CHG means stop and draft one for humans. A CI tripwire treats words such as progress, streak, average, trend, risk, alert or score in participant-facing, queue or scheduler code as needing an allowlist entry that cites an RDR. Claude Code never upgrades EXT to VER and never touches prod.

**Rationale.** The study's regulatory exposure is concentrated in a few judgement calls. Making each one an RDR, binding requirements to tests by ID and letting CI fail on drift gives overt and traceable evidence for little effort. That suits Claude Code sessions, which follow mechanical rules reliably.

**Regulatory analysis.** IUD Compliance Commitment #12 and ToS §3.5 (a new-feature MDR assessment for each feature) are made concrete through IUD v2.3 plus RDRs. MDR Art. 2(1), 2(12), Recital 19; MDCG 2019-11 rev.1; Art. 2(45), 82; lag (2021:600); HSLF-FS 2021:32 (SRC-LAW-08/09, SRC-GUIDE-01, all EXT). Läkemedelsverket reply (SRC-GUIDE-02, INT copy in journalsystem). EPM ändringsansökan guidance (SRC-GUIDE-03, EXT). SPIRIT 2025 items 2 and 31; CONSORT 2025 items 2, 3 and 10; CONSORT-EHEALTH 5-iii; ICMJE 'at or before the time of first patient consent' (SRC-GUIDE-05..08, EXT). SFS 2026:1229 in force 2027-07-01 (EXT), so the law version is recorded per EthicsApproval.

**Alternatives rejected.**
- Full IEC 62304/ISO 13485 QMS for the platform: The platform is not a device. Lightweight lifecycle and risk discipline (Läkemedelsverket #6) is proportionate, and a full QMS would cost the 2027 timeline.
- Traceability kept only in prose plans, as in journalsystem: Its prefixes collide, and no CI enforcement means drift. The matrix plus a guard test is cheap and checkable.
- Writing the MDR memo after the ethics applications: The memo decides which authority and which law apply. Doing it late risks a rejected or invalid application.
- Assessing ändringsansökan ad hoc: EPM gives no advance rulings, so the forskningshuvudman's documented assessment per change is the only defensible record.

**Reuse.** /home/user/egenvard/docs/studies/afa-20260248/traceability-matrix.md; /home/user/egenvard/docs/studies/afa-20260248/claude-code-playbook.md; /home/user/egenvard/docs/studies/afa-20260248/progress.md; /home/user/egenvard/docs/regulatory/intended-use-declaration.md; /home/user/egenvard/docs/regulatory/ai-suggestion-feature-mdr-analysis.md (memo template); /home/user/egenvard/docs/correspondence/lakemedelsverket-mdr-guidance-request.md; /home/user/journalsystem/docs/andringsstyrning.md; /home/user/journalsystem/docs/risk-form-scoring.md; /home/user/journalsystem/docs/software-lifecycle.md; /home/user/journalsystem/docs/läkemedelsverket-correspondance.md; /home/user/journalsystem/docs/adr/2026-08-07-sparr-vs-patientregistret.md; /home/user/journalsystem/docs/regulatory-review-2026-08-06.md; /home/user/journalsystem/docs/human-review-checklist-2026-08-21.md; /home/user/journalsystem/tests/unit/docs/doc-consistency.test.ts

**Risks.**
- The sponsor memo concludes MDSW, or is delayed past G0.
- EXT citations are not verified in time, because riksdagen.se and eur-lex were unreachable during planning.
- Document sprawl outpaces maintenance. The guard test plus the gate snapshots keep it bounded.
- The PI does not answer CHG ändringsansökan questions promptly, so changes stall.

**Open questions.**
- Who signs the MDR qualification memo for the forskningshuvudman, and when?
- Will the sponsor send an informal qualification question to Läkemedelsverket? It cannot give a förhandsbesked, but its answer is useful evidence.
- Which registry, and is the pilot registered too?
- Who verifies EXT legal citations: the region's legal department or an external adviser?

## D14 — Work breakdown and sequencing against the project timeline; Claude Code vs humans

**Recommendation.** Calendar, with three ethics applications matching the budget. 2026-12-09 → 2027-01-15: WP00, WP01 start; WP19 phase A (system description v1, RDR drafts, sponsor memo template, DPA annex draft, role memo, legal-opinion questions). 2027-01-15: ethics application 1, the focus group (system description optional as an attachment). G0 2027-01-29 and G1 2027-02-15. Feb–Apr 2027: WP02, WP05 (staging by 2027-03-15), WP06, WP07, WP08; WP03, WP04, WP13, WP15 start. About March 2027: focus groups after approval (EPM processing time UNVERIFIED), demoed on staging with synthetic data. 2027-04-15: ethics application 2, the pilot, with system description v1.1 and content v0.9. Apr–Jun 2027: WP09 pilot part, WP11, WP12, WP16 retention switch, WP17. 2027-06-30: code complete for the pilot plus pilot-1.0 approved. July 2027 (holidays): UAT and prod provisioning only; no participants. G2 target 2027-08-16 (no earlier than the pilot approval): pilot recruitment Aug–early Sep, intervention to about mid-Oct, T1 about late Oct. Sep–Nov 2027: WP14, WP09 public form, crossover in WP13, export v1 (WP16). 2027-10-01: ethics application 3, the RCT, under SFS 2026:1229, with system description v2 based on the running pilot. Pilot report and rct-1.0 by 2027-12-15, with an ändringsansökan if the content goes beyond the application. Trial registration Dec 2027. G3 target 2028-01-17. RCT recruitment 2028-01-17 → 2028-08-31, about 22 randomised a month, with research-assistant calls ≈ 2× that. G4 2028-08-31; crossovers done by about 2028-10-31; Q4 2028 is the only major-upgrade window. Last T4 window closes about 2029-10-01. G5 data lock 2029-11-15; archive handover by 2029-12-15; close 2030-01-01. Critical path: memo (G0) → hardening (G1/G2) → pilot approval → G2 → RCT approval → G3 by about Feb 2028 at the latest. A later start leaves no room for 12-month follow-up plus analysis. Fallback if the pilot approval slips past June 2027: run the pilot in Sep–Oct and submit the RCT application in parallel, adjusting content through an ändringsansökan. CLAUDE CODE does: all code, migrations, tests and CI (WP00–WP18); drafts of every document (WP19); runbooks; UAT scripts; the synthetic seed; export tooling; gate boundary-audit snapshots; tripwire and guard upkeep. HUMANS do: the MDR memo signature; ethics applications and amendments; entering decisions in the system; the legal opinion; contracts (DPA, hosting, 46elks DPA, instrument licences); the controller's DPIA and privacy notices; trial registration; generating the allocation list; authoring and approving content; focus groups; SOP sign-off and training; server provisioning, secrets and prod deploys; restore-drill sign-off; real-device a11y checks; all participant contact, feedback, safety review and referrals; logguppföljning; archive handover acceptance.

**Rationale.** The binding constraint is the calendar: 12-month follow-up of the last participant plus analysis before 2030-01-01. Every sequencing choice protects a G3 date in January/February 2028 while keeping the pilot as a genuine validation of the RCT system.

**Regulatory analysis.** RC-14 (each sub-study only after its approval); RC-23 (registration before the first RCT consent); RC-26 (amendment assessment). SFS 2026:1229 (EXT) means the RCT application, filed after 2027-07-01, falls under the amended law; the RCT information texts must be re-checked against the new 16–18 §§. RC-27 stop condition at G0. CONSORT-EHEALTH 5-iii: a frozen tag per phase.

**Alternatives rejected.**
- Combining focus group and pilot in one January application: It saves one approval cycle, but the pilot content does not exist until after the focus group, so an amendment would be needed anyway. Acceptable as the sponsor's alternative; the SubStudy/EthicsApproval model supports any split.
- Building randomisation and the public form before the pilot: The pilot needs neither. Deferring them shortens the critical path to G2 by about 4–6 weeks.
- Starting the pilot in June or July 2027: Swedish summer holidays mean no clinician cover for safety review.
- Filing the RCT application only after the pilot ends: The decision would come about Feb–Mar 2028 or later, and recruitment plus 12-month follow-up would overrun 2030-01-01.

**Reuse.** /home/user/egenvard/docs/studies/afa-20260248/progress.md; /home/user/egenvard/docs/studies/afa-20260248/claude-code-playbook.md; /home/user/journalsystem/docs/plans/access-control-remediation-progress.md (tracker pattern); /home/user/journalsystem/docs/plans/access-control-and-review-remediation.md (plan skeleton)

**Risks.**
- EPM processing times are longer than assumed (UNVERIFIED), especially over summer.
- RCT recruitment is slower than about 22 a month. Mitigation: start ad-based recruitment at G3 and keep partner channels active from the pilot.
- Pre-pilot engineering scope slips. Weekly burn-down; cut-line order: public form and randomisation are already deferred, and the phrase bank and goal-change page are optional.

**Open questions.**
- Does the sponsor accept the three-application split (focus group, pilot, RCT)?
- What are the planned dates for the focus groups and staff availability over summer 2027?
- What is the RCT recruitment-rate expectation, and does the partner channel capacity match it?

## Data model sketch

```prisma
// Prisma-level sketch. NEW models plus EXTENSIONS to existing egenvard models (prisma/schema.prisma). Every *encrypted* field uses encrypt() AES-256-GCM.

// ===== Governance =====
enum SubStudyKind { focus_group pilot rct }
enum SubStudyStatus { draft awaiting_approval approved enrolling closed_to_enrolment follow_up completed archived }
enum StudyRole { pi clinician research_assistant statistician data_manager auditor }

model Study {
  id               String   @id @default(uuid()) @db.Uuid
  code             String   @unique            // 'AFA-20260248'
  title            String
  funderReference  String                      // 'Afa Försäkring Dnr 20260248'
  forskningshuvudman String                    // legal entity (Q: Region Stockholm vs KI)
  controllerName   String
  gdprBasis        String                      // 'GDPR 6(1)(e)+9(2)(j)+89(1)' — not consent
  timezone         String   @default("Europe/Stockholm")
  retentionMode    String   @default("controller_decision")
  ownerTherapistId String   @db.Uuid           // Patient.therapistId for all participants (FK NOT NULL)
  startDate        DateTime @db.Date
  endDate          DateTime @db.Date
  subStudies SubStudy[]  members StudyMember[]  ethicsApprovals EthicsApproval[]  contentReleases ContentRelease[]
}
model SubStudy {
  id String @id  studyId String  kind SubStudyKind  code String @unique   // AFA-FG | AFA-P | AFA-R
  status SubStudyStatus  randomised Boolean  targetN Int?
  activeProtocolVersionId String?
  registryName String?  registryId String?  registeredAt DateTime?          // RCT gate (RC-23)
  enrolmentOpenedAt DateTime?  enrolmentClosedAt DateTime?
}
model EthicsApproval {
  id String @id  studyId String  epmDnr String @unique  kind String        // original | amendment
  amendsId String?  decisionDate DateTime @db.Date
  lawVersion String                                                       // '2003:460 (före 2027-07-01)' | 'SFS 2026:1229'
  decisionPdfSha256 String  summary String  recordedById String  recordedAt DateTime
  scopes EthicsApprovalScope[]                                             // m:n to SubStudy
}
model EthicsApprovalScope { ethicsApprovalId String  subStudyId String  @@id([ethicsApprovalId, subStudyId]) }
model ProtocolVersion {
  id String @id  subStudyId String  label String                           // pilot-1.0 | rct-1.0 | rct-1.1
  ethicsApprovalId String  documentSha256 String  effectiveFrom DateTime
  interventionDays Int @default(28)  feedbackDays Int[]  sendTimeOptions String[]
  sendWindowStart String  sendWindowEnd String  tokenGraceHours Int
  contentReleaseId String  systemReleaseTag String                         // e.g. study-rct-v1.0.0
  frozenAt DateTime  frozenById String  timepoints TimepointDefinition[]
}
model StudyMember { id String @id  studyId String  therapistId String  role StudyRole  validFrom DateTime  validTo DateTime?  grantedById String  @@unique([studyId, therapistId, role]) }
model StudyArm { id String @id  subStudyId String  code String  /* intervention|waitlist */  maskedCode String /* A|B */ }

// ===== Content versioning =====
model ContentRelease { id String @id  studyId String  label String @unique  manifestSha256 String  goalCatalogue Json  importedById String  importedAt DateTime  approvedById String?  approvedAt DateTime? }
model MaterialVersion { id String @id  materialId String  versionNo Int  contentJson Json  fieldsJson Json  contentSha256 String  contentReleaseId String?  frozenAt DateTime  @@unique([materialId, versionNo]) }
enum SmsPurpose { material daily_reminder questionnaire_invite questionnaire_resend feedback_notice consent_invite inbound_ack withdrawal_confirmation }
model SmsTemplateVersion { id String @id  contentReleaseId String  purpose SmsPurpose  variant Int  body String  sha256 String  gsm7Segments Int }
model InformationText { id String @id  subStudyId String  contentReleaseId String  audience String /* participant|youth_16_17 */  version String  summaryMarkdown String  bodyMarkdown String  sha256 String  approvedUnderEthicsApprovalId String  validFrom DateTime  validTo DateTime? }
// EXT MaterialFormField: + itemCode String?  + optionScores Json?   (editor PUT upserts by id; never delete+recreate)

// ===== Recruitment & consent =====
model ScreeningRecord {
  id String @id  subStudyId String  source String /* staff_entered|public_form */  channelCode String?
  encryptedFirstName String  encryptedPhone String  phoneHash String  birthYear Int?
  encryptedPrescreenAnswers String?                                       // raw answers, no verdict
  status String  /* new|contacted|consent_sent|consented|declined|unreachable|ineligible */
  oralInfoGivenById String?  oralInfoGivenAt DateTime?
  maturityAssessment Json?   /* {assessedById, assessedAt, method, outcome} for 16–17 */
  ineligibleReasonCode String?  createdAt DateTime
  gallringDecisionRef String?  purgedAt DateTime?
  @@index([phoneHash])
}
model ResearchConsent {   // append-only: DB trigger blocks UPDATE/DELETE
  id String @id  screeningRecordId String  participantId String?
  action String /* grant|withdraw */  withdrawalScope String?  channel String /* digital_link|written|staff_recorded|stopp_sms */
  informationTextId String  informationTextSha256 String  ethicsApprovalId String  registryId String?
  scopes Json  /* {participation, sms_contact, questionnaires_to_12m, interview_contact} */
  method String /* digital_after_oral|written|oral_recorded */  identityAssurance String /* phone_possession_plus_call|bankid */
  granterType String /* participant */  ageAtEvent Int  ipAddress String?  userAgent String?  recordedById String?  createdAt DateTime
}

// ===== Participant (1:1 with existing Patient) =====
enum ParticipantStatus { consented baseline_complete eligible_confirmed excluded randomised waiting active_intervention crossover_intervention intervention_stopped follow_up completed withdrawn }
model StudyParticipant {
  id String @id  patientId String @unique  subStudyId String  studyCode String @unique   // P-007 | R-0123
  screeningRecordId String @unique  protocolVersionId String  status ParticipantStatus
  sexGender String /* kvinna|man|annat|vill_ej_ange — stratum source */  ageAtConsent Int
  preferredSendTime String /* HH:MM */  personalGoalKey String?
  eligibilityDecision Json? /* [{criterion, met, decidedById, decidedAt}] — human only */
  armId String?  allocationSlotId String? @unique  randomisedAt DateTime?  randomisedById String?  day0 DateTime? @db.Date
  interventionStartDate DateTime? @db.Date  crossoverStartDate DateTime? @db.Date  crossoverHoldById String?
  withdrawnAt DateTime?  withdrawalScope String?  withdrawalChannel String?
}

// ===== Randomisation =====
model AllocationList { id String @id  subStudyId String  method String  generatedBy String  sourceFileSha256 String  importedById String  importedAt DateTime }
model AllocationSlot {   // trigger: usedByParticipantId/usedAt set once, never changed; no DELETE
  id String @id  listId String  stratum String  seq Int  encryptedArmCode String
  usedByParticipantId String? @unique  usedAt DateTime?
  @@unique([listId, stratum, seq])
}

// ===== Schedules =====
// EXT SmsSchedule: + purpose SmsPurpose @default(material) + participantId String? + templateVersionId String? + claimId String? + claimedAt DateTime? + notAfter DateTime?
// EXT enum SmsStatus: + expired + failed_unknown
// EXT AccessToken: + purpose String /* material|daily_checklist|questionnaire|feedback_read|consent|withdrawal */ + smsScheduleId String? @unique + materialVersionId String? + responsesReadById String?  (accessCount counts submissions; raw token base64url)
// EXT FormResponse: + materialVersionId String + itemCode String?  @@unique([accessTokenId, formFieldId])
model InterventionDay { id String @id  participantId String  phase String /* intervention|crossover */  dayIndex Int  localDate DateTime @db.Date  smsScheduleId String @unique  accessTokenId String? @unique  @@unique([participantId, phase, dayIndex]) }
model TimepointDefinition { id String @id  protocolVersionId String  code String /* T0..T4 */  anchor String /* consent|randomisation|crossover_start */  offsetDays Int  windowOpenOffset Int  windowCloseOffset Int  bundleMaterialVersionIds String[] }
model ParticipantTimepoint { id String @id  participantId String  code String  windowOpen DateTime @db.Date  windowClose DateTime @db.Date  status String /* scheduled|invited|completed|missed|cancelled */  inviteSmsScheduleId String?  accessTokenId String?  resendCount Int @default(0)  completedAt DateTime?  @@unique([participantId, code]) }

// ===== Clinician / safety / governance records =====
// EXT WeeklyReview (reused as feedback message): + participantId String? + interventionDayIndex Int? + messageSha256 String + readTokenId String? + deliveryStatus String? + deliveredAt DateTime? + firstOpenedAt DateTime?
model InboundSms { id String @id  providerMessageId String @unique  receivedAt DateTime  fromPhoneHash String  matchedPatientIds String[]  encryptedBody String  isStopp Boolean  ackSentAt DateTime?  reviewedAt DateTime?  reviewedById String? }
model ReferralRecord { id String @id  participantId String  recordedById String  recordedAt DateTime  contactDate DateTime @db.Date  recommendation String /* vardcentral_1177|foretagshalsovard|ring_112|other */  communicatedHow String  disclosureConsent String /* not_applicable|consented|declined */  encryptedNote String?  journalisedElsewhere Boolean  externalJournalRef String? }
model ProtocolDeviation { id String @id  participantId String?  kind String /* daily_sms_not_sent|sms_late|wrong_content_version|randomisation_error|other */  detectedBy String /* system|staff */  detectedAt DateTime  smsScheduleId String?  description String  assessedById String? }
model DataSubjectRequest { id String @id  participantId String?  kind String /* access|erasure|rectification|objection|osl_request */  receivedAt DateTime  receivedVia String  forwardedToControllerAt DateTime?  controllerDecisionRef String?  executedAt DateTime?  closedAt DateTime? }
// EXT AuditLog: + patientId String? @db.Uuid + studyId String? @db.Uuid  @@index([patientId, createdAt]); study writes use createAuditEntryStrict inside the same transaction; app_runtime role has no UPDATE/DELETE grant on audit_log
// Worker heartbeat: SystemConfig row 'worker.heartbeat' (timestamp) updated every minute; /api/health fails if stale > 3 min
```

## Work packages

### WP00 — Process scaffolding and traceability guard
- Goal: Make every later PR leave a regulatory trace that CI enforces, before any study code is written.
- Depends on: 
- Needed by: G1 (2027-02-15); start immediately
- Deliverables: .github/pull_request_template.md: the journalsystem sections plus change class, REQ/RC/RDR/BL IDs, the MDR-boundary checklist copied from CLAUDE.md, the 'ändringsansökan behövs?' question and the approver; .githooks/pre-commit (typecheck plus a guard against a schema change without a migration); package.json 'typecheck' and 'prepare' scripts; docs/studies/afa-20260248/regulatory-decision-records.md with RDR-01..RDR-18 drafts in ADR format (Context / Decision / Legal reasoning / What was NOT built / Consequences / Sources); tests/unit/docs/study-traceability.test.ts: REQ↔test titles, RDR approved before a dependent REQ is implemented, version header and history row in every touched regulatory doc, internal links resolve; tests/unit/study/boundary-invariants.test.ts: weekly-review-suggest.ts imports no study or journal tables; participant components never import scoring; terminology lint on participant sv strings and content/; tripwire word allowlist; traceability-matrix.md §4 REQ rows for areas GOV..DOC; playbook and progress.md finalised
- Key files: /home/user/egenvard/docs/studies/afa-20260248/traceability-matrix.md; /home/user/egenvard/docs/studies/afa-20260248/claude-code-playbook.md; /home/user/egenvard/docs/studies/afa-20260248/progress.md; /home/user/egenvard/package.json; /home/user/journalsystem/.github/pull_request_template.md; /home/user/journalsystem/.githooks/pre-commit; /home/user/journalsystem/tests/unit/docs/doc-consistency.test.ts
- Acceptance: Guard tests run in CI and fail on a deliberately seeded violation in each rule; Every REQ row names at least one SRC/RC and exactly one primary WP; The PR template is used by the first study PR
- Human only: The owner enables branch protection on main with enforce_admins=true and the required checks; The PI reviews the RDR drafts

### WP01 — Build, CI and dependency baseline
- Goal: Get a reproducible green build on a patched stack (BL-01, BL-02, BL-03, BL-31).
- Depends on: WP00
- Needed by: G1 (2027-02-15)
- Deliverables: pnpm as the only package manager: package-lock.json deleted; Dockerfile and CI use pnpm --frozen-lockfile; current Node LTS image; CI ported from journalsystem: changes job, eslint, typecheck, unit tests, integration tests with a Postgres service (invoices block removed), schema migration smoke test, docker build plus image scan, pnpm audit --prod gate at high, actions updated; Dependency upgrades: next ≥16.5.x, next-auth 4.24.15, prisma/@prisma/client 7.10.x, nodemailer, zod ≥4.6.6, @tiptap/core, next-intl, pg-boss current 12.x; /api/version (git SHA, build time) ported from journalsystem; Release tag v0.2.0 and a CHANGELOG entry
- Key files: /home/user/egenvard/.github/workflows/ci.yml; /home/user/egenvard/docker/Dockerfile; /home/user/egenvard/package.json; /home/user/egenvard/pnpm-lock.yaml; /home/user/egenvard/tests/integration/cross-module.test.ts; /home/user/journalsystem/.github/workflows/ci.yml; /home/user/journalsystem/src/app/api/version/route.ts
- Acceptance: CI green on main for 3 consecutive runs, with all required checks; pnpm audit --prod reports no critical or high findings, or each exception is documented with a reason and an expiry; Unit plus integration suites run in CI; the counts are recorded in progress.md
- Human only: Approve major-version upgrades; Configure GHCR and the repository secrets

### WP02 — Security and configuration hardening
- Goal: Close the configuration and security defects that must be fixed before any data exist (BL-04, 06, 07, 08, 10 part, 33, 34 part).
- Depends on: WP01
- Needed by: 2027-03-31 (before staging holds anything); G2
- Deliverables: app_runtime LOGIN role (DML only, no DDL or superuser) plus APP_DATABASE_URL in compose, the env templates and provision-org.sh; migrations run as owner; REVOKE UPDATE/DELETE on audit_log for app_runtime; RDR-13 implemented: RLS documented as not relied upon in a single-tenant study instance; rls-policies.sql cleaned (invoices removed) and applied with ON_ERROR_STOP=1; Port bound to 127.0.0.1; provisioning key report written outside the repo; .gitignore/.dockerignore updated; sync-env-prod.sh plus env-parity.test.ts ported (JOURNAL_SIGN_KEY, APP_DATABASE_URL, ELKS_SENDER_NUMBER, ALERT_* added; FORTNOX_* removed); Secure cookies; mock BankID and /api/patients/[id]/dev-links unreachable outside local dev; request-ip.ts used by audit and the rate limiter; Postgres-backed rate limiter; Caddy log filter redacting token paths; Referrer-Policy no-referrer and noindex on token pages; Human action list for the dev host (egenvarddev.terapistod.se) to be locked down
- Key files: /home/user/egenvard/src/lib/db/client.ts; /home/user/egenvard/scripts/rls-policies.sql; /home/user/egenvard/docker/docker-compose.prod.yml; /home/user/egenvard/scripts/provision-org.sh; /home/user/egenvard/.env.example; /home/user/egenvard/.env.prod.template; /home/user/egenvard/src/lib/auth/auth-options.ts; /home/user/egenvard/src/lib/auth/bankid-provider.ts; /home/user/egenvard/src/proxy.ts; /home/user/egenvard/src/lib/security/rate-limiter.ts; /home/user/egenvard/docker/Caddyfile; /home/user/journalsystem/src/lib/security/request-ip.ts; /home/user/journalsystem/scripts/sync-env-prod.sh; /home/user/journalsystem/tests/unit/ops/env-parity.test.ts
- Acceptance: An integration test proves app_runtime cannot DELETE or UPDATE audit_log or run DDL; BL-04, 06, 07, 08, 33 closed by regression tests whose titles carry the BL IDs; A spoofed first X-Forwarded-For hop does not change the audited IP or the rate-limit key; A token path does not appear in Caddy access logs (staging check)
- Human only: Lock down or take offline the public egenvarddev.terapistod.se 'next dev' host; Generate production secrets on the servers

### WP03 — SMS dispatch engine and 46elks integration
- Goal: Safe, idempotent, time-zone-correct SMS delivery with stored inbound messages (BL-12, BL-13, BL-14 part).
- Depends on: WP02
- Needed by: 2027-05-31; G2
- Deliverables: Atomic claim (FOR UPDATE SKIP LOCKED via $queryRaw), ORDER BY scheduled_at, claimId/claimedAt; SmsPurpose, notAfter, statuses expired and failed_unknown; send-window enforcement for every purpose including retries and recovery; at-most-once handling of stuck rows without a provider ID; fetchWithTimeout (15 s), requireBaseUrl, base64url tokens; all pg-boss schedules with tz Europe/Stockholm; SmsTemplateVersion rendering, with a test that each template is 1 GSM-7 segment; 46elks delivery webhook ported (IP allowlist plus idempotent terminal-state guard) and merged with Egenvård's STOPP branch; secret moved out of the query string; WeeklyReview delivery status updated; InboundSms storage (encrypted) and the RDR-04 receipt reply, at most once per participant per 24 h; tolerant STOPP matching via updateMany over all matching phoneHash rows; First unit and integration tests for the scheduler and the webhook
- Key files: /home/user/egenvard/src/lib/sms/scheduler.ts; /home/user/egenvard/src/lib/sms/client.ts; /home/user/egenvard/src/jobs/sms-worker.ts; /home/user/egenvard/src/app/api/sms/webhook/route.ts; /home/user/egenvard/src/lib/tokens/generate.ts; /home/user/egenvard/prisma/schema.prisma; /home/user/journalsystem/src/app/api/webhooks/46elks/delivery/route.ts; /home/user/journalsystem/tests/unit/webhooks/46elks-delivery.test.ts; /home/user/journalsystem/src/lib/resilience/fetch-with-timeout.ts; /home/user/journalsystem/src/lib/base-url.ts
- Acceptance: Two concurrent workers over 1,000 due rows produce zero double sends (integration test); DST tests for the last Sundays of March and October pass; no send is attempted outside the window, including retries; A simulated crash after a 46elks accept without a provider ID leads to failed_unknown plus a deviation, and no resend; A non-STOPP inbound message is stored and appears in the review queue; STOPP variants ('Stopp.', 'stop tack') withdraw every matching record
- Human only: Buy a 46elks two-way virtual number; register the webhook URLs and trusted IPs; Obtain the 46elks Art. 28 DPA (BL-39), or get the controller's written acceptance of the residual risk

### WP04 — Content versioning, instruments and participant page
- Goal: Make delivered content reconstructible and the participant page factual and frozen (BL-18, BL-22, BL-32, BL-36, BL-38).
- Depends on: WP02
- Needed by: Code 2027-05-15; G2
- Deliverables: MaterialVersion and ContentRelease models; stable-ID upsert in PUT /api/materials/[id]; 409 when a released material is edited in study mode; itemCode and optionScores on MaterialFormField; snapshot stores materialVersionId, itemCode and optionScores; readers trust the snapshot first; Content import CLI (scripts/study/import-content-release.ts) with a SHA-256 manifest; in-app release approval (PI); The participant page renders the frozen version, a 'Dag X av 28' header and goal-label substitution; GroupProgressBar and the bundle % are not rendered in study mode; Study instrument scaffolding for ISI and PSS-10 from journalsystem seed-forms (no labels), with a PSS-10 reverse-key characterisation test; Terminology lint; seed materials excluded in study mode; alreadySubmittedDescription reworded
- Key files: /home/user/egenvard/prisma/schema.prisma; /home/user/egenvard/src/app/api/materials/[id]/route.ts; /home/user/egenvard/src/app/api/materials/import/route.ts; /home/user/egenvard/src/app/[locale]/(patient)/material/[token]/page.tsx; /home/user/egenvard/src/components/patient/page-renderer.tsx; /home/user/egenvard/src/components/patient/group-progress-bar.tsx; /home/user/egenvard/src/components/patient/bundle-renderer.tsx; /home/user/egenvard/src/app/api/form-responses/route.ts; /home/user/egenvard/src/messages/sv.json; /home/user/egenvard/scripts/seed/materials.ts; /home/user/journalsystem/prisma/seed-forms.ts; /home/user/journalsystem/src/lib/forms/option-scores.ts
- Acceptance: Any delivered page can be re-rendered byte-identically from its MaterialVersion via the token (test); Editing a released material is refused; editing an unreleased one keeps the field IDs; No participant-facing component renders a percentage or a count of completed days (invariant test); BL-18, 22, 32, 36, 38 closed by regression tests
- Human only: Secure instrument licences and the exact licensed Swedish wording (ISI, PSS-10, turnover scale)

### WP05 — Operations: worker separation, monitoring, backups/PITR and environments
- Goal: Make the daily-SMS service observable and recoverable, and provision staging and prod (BL-26, BL-27, BL-35 part, BL-37).
- Depends on: WP01, WP02
- Needed by: Staging 2027-03-15; prod 2027-07-31; G2
- Deliverables: A separate worker compose service (same image, worker entrypoint); instrumentation.ts starts pg-boss only when RUN_WORKER=true; graceful shutdown; heartbeat row; /api/health with SELECT 1 and heartbeat freshness; an operator metric for today's reminders (due/sent/delivered/expired); compliance monitors for backup age and worker heartbeat; journalsystem backup, basebackup, WAL archive/restore, PITR and restore-drill chain ported (AES-256-CBC, EU object storage with Object Lock); WAL cleanup in cron; docs/operations/katastrofaterhamtning.md; alert.sh heartbeats plus an EU external uptime/dead-man service; cron-watchdog.sh pruned to Egenvård jobs; deploy-update.sh { } grouping, self re-exec and env-sync step, plus deploy-script tests; deploys only from tags; Staging provisioned (synthetic only) and prod provisioned (PostgreSQL 18, neutral domain, egenvard/afa naming); runbooks
- Key files: /home/user/egenvard/src/instrumentation.ts; /home/user/egenvard/src/jobs/sms-worker.ts; /home/user/egenvard/src/app/api/health/route.ts; /home/user/egenvard/src/lib/compliance/monitors.ts; /home/user/egenvard/docker/docker-compose.prod.yml; /home/user/egenvard/docker/pg-config/postgresql.conf; /home/user/egenvard/scripts/backup.sh; /home/user/egenvard/scripts/restore.sh; /home/user/egenvard/scripts/backup-verify.sh; /home/user/egenvard/scripts/deploy-update.sh; /home/user/journalsystem/scripts/basebackup.sh; /home/user/journalsystem/scripts/pitr-restore.sh; /home/user/journalsystem/scripts/cron-watchdog.sh; /home/user/journalsystem/scripts/lib/alert.sh; /home/user/journalsystem/docs/katastrofaterhamtning.md
- Acceptance: Killing the worker on staging raises an external alert within 5 minutes; A recorded PITR restore drill on staging and on prod demonstrates RPO < 5 min and RTO < 4 h; backup-verify succeeds monthly; the WAL volume stays bounded; BL-26, 27, 35, 37 closed
- Human only: Sign the hosting contract and DPA; create the servers, DNS, object storage, uptime account and secrets; Run and sign off the restore drills on prod

### WP06 — Study mode, team access, MFA and audit
- Goal: Enforce need-based, team-wide, audited access in a study instance (BL-09, BL-10, BL-11).
- Depends on: WP02
- Needed by: 2027-04-30; G2
- Deliverables: isStudyMode() in src/lib/deployment.ts; in study mode the journal, meetings, work blocks, Patientregistret, AI suggest, branching editor, Art. 20 export, integration API and legacy patient routes return 404 or are hidden; StudyMember model; src/lib/study/permissions.ts capability matrix; requireStudyAccess(); a /api/study/* wrapper (port of withApi/parseBody/ApiError); Mandatory TOTP gate for all study accounts (two-fa-gate pattern); createAuditEntryStrict (fails the transaction); AuditLog.patientId/studyId; a StudyAuditAction registry plus classifyAuditAction; per-participant audit rows for list views; loggutdrag per participant
- Key files: /home/user/egenvard/src/lib/deployment.ts; /home/user/egenvard/src/lib/db/audit.ts; /home/user/egenvard/src/lib/db/audit-actions.ts; /home/user/egenvard/src/app/api/patients/[id]/access-log/route.ts; /home/user/egenvard/src/components/admin/sidebar.tsx; /home/user/egenvard/src/lib/auth/auth-options.ts; /home/user/journalsystem/src/lib/auth/permissions.ts; /home/user/journalsystem/src/lib/auth/two-fa-gate.ts; /home/user/journalsystem/src/lib/api/with-api.ts; /home/user/journalsystem/src/lib/api/errors.ts
- Acceptance: A role × capability test covers every cell of the matrix; A lint test fails if any /api/study route lacks requireStudyAccess; An account without TOTP gets no study data; an audit-write failure rolls back the study write; BL-09, 10, 11 closed
- Human only: Create named per-person accounts; define the offboarding procedure

### WP07 — Study governance records and hard gates
- Goal: Make the ethics, protocol and registry prerequisites machine-enforced (RC-14, RC-23).
- Depends on: WP06
- Needed by: 2027-04-15; G2
- Deliverables: Study, SubStudy, EthicsApproval(+Scope), ProtocolVersion, StudyArm and TimepointDefinition models plus PI/data-manager UI to record approvals (Dnr, date, PDF hash, law version, scope), protocol versions and registry IDs; assertSubStudyEnrolling() used by screening, consent invite, participant creation, plan materialisation and randomisation; Compliance kinds ethics_approval_check, registry_check, dpa_review, safety_queue_sla (enum migration, seed row, kinds.ts, sv/en messages)
- Key files: /home/user/egenvard/prisma/schema.prisma; /home/user/egenvard/src/lib/compliance/kinds.ts; /home/user/egenvard/prisma/migrations/20260415120000_add_compliance_tasks/migration.sql; /home/user/egenvard/src/messages/sv.json
- Acceptance: Tests: no consent, participant or schedule can be created without a covering approval; an RCT without a registryId cannot open enrolment; Every governance record change is audited fail-closed
- Human only: The PI or data manager enters the real ethics decisions and uploads the decision PDFs; registers the trial

### WP08 — Public token path and submission integrity
- Goal: Make login-free routes correct under a least-privilege DB role, with trustworthy outcome data (BL-05, BL-19, BL-21, BL-34).
- Depends on: WP02, WP04
- Needed by: 2027-04-30; G2
- Deliverables: A token-scoped service resolving token → participant by explicit query on app_runtime; submissions authorised by the raw token, not the AccessToken UUID; Server-side value validation against type, options, required and min/max; unique (token, field); resubmission blocked; accessCount counts submissions; Interaction logging and ConsentBanner disabled in study mode; server timestamps everywhere; token-page open audited; Rate limits on page routes; noindex
- Key files: /home/user/egenvard/src/lib/tokens/generate.ts; /home/user/egenvard/src/app/api/form-responses/route.ts; /home/user/egenvard/src/app/api/bundle-completion/route.ts; /home/user/egenvard/src/app/api/interactions/route.ts; /home/user/egenvard/src/components/patient/consent-banner.tsx; /home/user/egenvard/src/hooks/use-interaction-tracker.ts; /home/user/egenvard/src/app/[locale]/(patient)/material/[token]/page.tsx
- Acceptance: Double-submit and replay tests produce one response per field; A link-preview fetch does not consume submissions; Under app_runtime, every public flow works end-to-end in an integration test; BL-05, 19, 21, 34 closed
- Human only: 

### WP09 — Recruitment, information, consent and enrolment
- Goal: Implement the D4 funnel: staff-entered for the pilot, plus a public interest page for the RCT.
- Depends on: WP06, WP07, WP08, WP03
- Needed by: Pilot part 2027-06-15 (G2); public interest page 2027-11-30 (G3)
- Deliverables: ScreeningRecord plus research-assistant worklist; UI to record oral information and the maturity assessment; consent invite; E-consent token page rendering the InformationText (layered summary plus full text, youth version); append-only ResearchConsent (trigger); Patient plus StudyParticipant created at consent; T0 gating; eligibility confirmation UI (raw answers, per-criterion human decision); onboarding choices (send time, goal); age recompute job; RCT only: static public interest page (honeypot, minimum fill time, rate limit, no SMS, Art. 13 notice, no third-party scripts); non-personal CONSORT snapshot; decision-gated purge of non-enrolled records; docs/studies/afa-20260248/sop-enrolment-consent.md draft
- Key files: /home/user/egenvard/src/lib/consent/state-machine.ts; /home/user/egenvard/src/lib/consent/versions.ts; /home/user/egenvard/src/components/admin/oral-consent-modal.tsx; /home/user/egenvard/src/components/patient/intake-form-renderer.tsx; /home/user/egenvard/src/app/api/intake/route.ts; /home/user/journalsystem/src/lib/consent/versions.ts; /home/user/journalsystem/src/lib/validation/age.ts; /home/user/journalsystem/scripts/recompute-isminor.ts; /home/user/journalsystem/src/lib/validation/public-submission-schemas.ts
- Acceptance: A Playwright journey on staging runs from screening to an activated participant; Each ResearchConsent row contains the text hash, ethics approval id and (RCT) registry id; no Patient row exists for a person who has not consented; No automatic eligibility verdict exists in code (invariant test); BL-30 closed
- Human only: Approve the information and consent texts (ethics); research-assistant call scripts; maturity-assessment procedure; Make the recruitment calls and record them

### WP10 — Intervention content releases
- Goal: Produce, review and freeze pilot-1.0 and rct-1.0 content with traceable MDR boundary tests.
- Depends on: WP04
- Needed by: pilot-1.0 by 2027-06-30; rct-1.0 by 2027-12-15
- Deliverables: content/afa-20260248/pilot-1.0/: checklist, educational pages, goal catalogue, SMS templates, crisis footer, information texts; imported and approved; docs/studies/afa-20260248/content-design.md (adhd-parent-material-design.md pattern; per-item materialguide-ai §9 tests; terminology table; co-design decision log); A reviewer export (HTML/PDF of the whole release) for the PI and for the ethics annex; rct-1.0 after the pilot, with a diff report against pilot-1.0
- Key files: /home/user/egenvard/docs/regulatory/adhd-parent-material-design.md; /home/user/egenvard/docs/regulatory/materialguide-sv.md; /home/user/egenvard/docs/regulatory/materialguide-ai.md; /home/user/egenvard/src/app/api/materials/import/route.ts
- Acceptance: The terminology lint and the 1-segment SMS test pass for the whole release; PI approval is recorded in-app, and the release hash appears in the ProtocolVersion; Every item has a recorded boundary test outcome
- Human only: The PI and clinicians author all clinical and educational content; focus-group co-design; reference-group review; The PI approves each release

### WP11 — Clinician review queue, inbound SMS and referral (safety tooling)
- Goal: Guarantee that every participant-originated item is seen by a clinician, with no content-based logic (BL-23).
- Depends on: WP06, WP03
- Needed by: 2027-06-15; G2
- Deliverables: /api/study/review-queue: all participant-originated items, oldest first, true totals, team-wide, paginated; mark reviewed with reviewer; Inbound SMS view (clinicians and PI only); ReferralRecord UI; ProtocolDeviation list; safety_queue_sla monitor (age-based, content-blind); crisis footer component; docs/studies/afa-20260248/sop-safety-monitoring.md draft
- Key files: /home/user/egenvard/src/app/api/patients/unread-responses/route.ts; /home/user/egenvard/src/app/api/patients/[id]/responses/[tokenId]/read/route.ts; /home/user/egenvard/src/components/admin/unread-responses.tsx; /home/user/egenvard/src/lib/compliance/monitors.ts; /home/user/egenvard/src/lib/compliance/orchestrator.ts
- Acceptance: With 500 unread items, all are reachable and the total is correct (BL-23 regression test); An invariant test shows queue ordering and highlighting never read response values or message text; Each review writes an audit row with patientId
- Human only: The PI signs the safety SOP; clinicians are trained; a cover rota is set

### WP12 — Clinician feedback channel
- Goal: Implement D7: click-to-send feedback behind a read token, with a cadence worklist, guards and fidelity data (BL-24).
- Depends on: WP06, WP03, WP13
- Needed by: 2027-06-15; G2
- Deliverables: Study feedback composer (raw entries since last feedback; optional phrase bank from the release); feedback_read token page; neutral notice SMS; first-open recording; history view; Cadence worklist by day index; arm/phase/withdrawal guard; consent check before the row is created; AI disabled (env, 404 in study mode, aiSuggestionsEnabled forced false)
- Key files: /home/user/egenvard/src/app/api/patients/[id]/weekly-review/route.ts; /home/user/egenvard/src/app/api/patients/[id]/weekly-review/ai-suggest/route.ts; /home/user/egenvard/src/components/admin/weekly-review-panel.tsx; /home/user/egenvard/src/components/admin/weekly-review-column.tsx
- Acceptance: A send to a waiting or withdrawn participant is refused (test); No message text appears in any SmsSchedule row or 46elks payload (test); BL-24 closed; RDR-03 and RDR-07 marked implemented
- Human only: The PI approves the phrase bank, if one is used

### WP13 — Scheduling: plans, timepoints and crossover
- Goal: Implement D3: protocol-fixed daily plans, questionnaire timepoints, automatic time-based crossover and coordinator worklists.
- Depends on: WP03, WP07, WP04
- Needed by: Intervention plans and timepoints by 2027-05-31 (G2); crossover by 2027-11-30 (G3)
- Deliverables: src/lib/study/plan.ts materialiser (InterventionDay plus SmsSchedule); preferred-time change with cancel and re-materialise; ParticipantTimepoint creation and invites; coordinator worklists (open windows, factual non-responders → human re-send, upcoming crossovers with hold); Crossover pg-boss job (tz Europe/Stockholm) [by G3]; An injectable clock and a staging time-travel harness that runs a full 12-month journey for synthetic participants
- Key files: /home/user/egenvard/src/lib/sms/scheduler.ts; /home/user/egenvard/src/jobs/sms-worker.ts; /home/user/egenvard/src/app/api/sms/plan/route.ts; /home/user/egenvard/src/app/api/patients/unanswered-materials/route.ts
- Acceptance: Simulating 160 participants over the full protocol sends every planned SMS exactly once and never outside the window; An invariant test shows plan, timepoint and crossover code never read FormResponse or Interaction; RDR-02, RDR-06 and RDR-15 marked implemented
- Human only: The sponsor confirms windows, send-time options and feedback days

### WP14 — Randomisation
- Goal: Implement D5: sealed list import, concealed central reveal, allocation log.
- Depends on: WP07, WP09, WP13
- Needed by: 2027-11-30; G3
- Deliverables: scripts/study/import-allocation-list.ts with a verification report; AllocationList/AllocationSlot plus immutability trigger; Reveal transaction (lowest unused seq per stratum, fail-closed audit, plan or timepoint materialisation); Allocation log export; UAT on staging with a dummy list
- Key files: /home/user/egenvard/src/lib/db/encryption.ts; /home/user/egenvard/src/lib/db/audit.ts; /home/user/egenvard/scripts/audit-triggers.sql; /home/user/journalsystem/src/app/api/group-sessions/[id]/dispatch/route.ts
- Acceptance: Two concurrent reveals in the same stratum get distinct consecutive slots; No API or UI returns unused slots (test); a used slot cannot be changed or deleted (DB test); The statistician verifies the list hash and a reveal report on prod before the first RCT consent
- Human only: The independent statistician generates and hands over the sequence file; The data manager imports it on prod

### WP15 — Withdrawal, STOPP and data-subject requests
- Goal: Implement D10 so that withdrawal takes immediate effect on every path (BL-14, BL-15).
- Depends on: WP03, WP06, WP13
- Needed by: 2027-05-31; G2
- Deliverables: src/lib/study/withdrawal.ts withdrawParticipant() (one transaction, scopes, fail-closed audit); STOPP channel wiring plus confirmation SMS; 'Avsluta mitt deltagande' token page (no reason field); staff-recorded path; DataSubjectRequest log; scripts/study/erase-participant.ts that requires a controller decision reference
- Key files: /home/user/egenvard/src/app/api/sms/webhook/route.ts; /home/user/egenvard/src/lib/consent/state-machine.ts; /home/user/egenvard/src/app/api/integration/education/end-program/route.ts; /home/user/egenvard/src/app/api/patients/[id]/tokens/[tokenId]/revoke/route.ts
- Acceptance: After withdrawal, no pending row in scope remains and every token in scope is revoked, across every purpose (test); Two Patient rows sharing a phone are both withdrawn by one STOPP; BL-14 and BL-15 closed
- Human only: The controller decides each erasure request

### WP16 — Research export and data lifecycle
- Goal: Implement D11: no automatic deletion; an analysis-ready pseudonymised export; a separate key file; an archive package (BL-16, BL-17, BL-25).
- Depends on: WP04, WP06, WP13
- Needed by: Retention switch by G2; export v1 by 2027-10-31; validated by G3; archive package by G5
- Deliverables: Study mode retentionMode=controller_decision: enforce-retention and cleanup-expired-tokens disabled [G2]; Export job (long CSVs, codebook.json, manifest with hashes, masked arm), key-file export behind co-approval, CONSORT aggregate counts, per-participant record extract for data-subject and OSL requests; Archive package builder; gallring script requiring a decision reference; /api/export bundle crash fixed; docs/studies/afa-20260248/data-management-plan.md (export spec and codebook)
- Key files: /home/user/egenvard/src/jobs/sms-worker.ts; /home/user/egenvard/src/app/api/export/route.ts; /home/user/egenvard/src/lib/db/encryption.ts; /home/user/journalsystem/scripts/retention-check.ts
- Acceptance: A synthetic full-study export matches golden files; a decryption failure aborts the export; No study row is deleted by any scheduled job (test); The statistician signs off the pilot export before G3; BL-16, 17, 25 closed
- Human only: The statistician reviews the codebook; the controller defines its archive format and gallringsbeslut

### WP17 — Accessibility and participant UX
- Goal: Make participant pages meet WCAG 2.1 AA (DOS-lagen) on mobile.
- Depends on: WP04, WP09, WP12
- Needed by: 2027-07-15; G2
- Deliverables: WCAG 2.1 AA fixes on the checklist, questionnaire, consent, feedback-read, withdrawal and interest pages; axe-core in Playwright CI; manual checklist; draft accessibility statement for the controller
- Key files: /home/user/egenvard/src/components/patient/page-renderer.tsx; /home/user/egenvard/src/components/patient/bundle-renderer.tsx; /home/user/egenvard/playwright.config.ts; /home/user/egenvard/tests/e2e/smoke.spec.ts
- Acceptance: Zero serious or critical axe violations on all participant routes; Manual iOS Safari and Android checks recorded in progress.md
- Human only: Real-device testing (iOS Safari and Android); The controller publishes the accessibility statement

### WP18 — Validation, release and freeze
- Goal: Validate the system on staging and through the pilot, and freeze tagged releases per phase.
- Depends on: WP03, WP09, WP11, WP12, WP13, WP15, WP16
- Needed by: UAT by 2027-07-31 (G2); validation report and RCT freeze by G3
- Deliverables: Synthetic seed; UAT scripts per REQ; Playwright journeys; load test (G3); validation-plan.md and validation-report.md (the pilot as system validation); Release process: tags study-pilot-v1.0.0 and study-rct-v1.0.0; release notes with a participant-impact flag; CONSORT-EHEALTH change log; deploy.yml from tags
- Key files: /home/user/egenvard/playwright.config.ts; /home/user/egenvard/.github/workflows/deploy.yml; /home/user/egenvard/CHANGELOG.md; /home/user/journalsystem/docs/git-workflow.md
- Acceptance: UAT signed by the PI, a research assistant and a clinician before G2; Validation report approved before G3; the tag is recorded in ProtocolVersion.systemReleaseTag; Load test: 160 sends within 4 minutes, p95 page load < 2 s
- Human only: UAT execution and sign-off; go/no-go decisions

### WP19 — Regulatory and governance documents
- Goal: Keep the regulatory position overt, documented and traceable, in phases tied to gates.
- Depends on: WP00
- Needed by: Phase A by 2027-01-15 (G0); B by G2; C by G3; D by G5
- Deliverables: Phase A (by 2027-01-15): system-description-etik-v1.md (Swedish); sponsor-mdr-qualification-template.md; RDR-01..18; IUD v2.3 draft; DPA v1.3 plus study annex draft; controller/processor role memo; legal-opinion question list; LMV informal-question draft (optional); Phase B (by G2): IUD v2.3 final; DPIA v2.5 plus a study-DPIA input pack; Art. 30 v2.2; ToS v2.2; research and youth privacy-notice drafts; regelverk research section; materialguide-sv v1.2; breach procedure v1.1; infosec/riskanalys sub-processor cleanup; citation fixes; risk-file.md; change-control.md; copy of the Läkemedelsverket reply; Phase C (by G3): system description v2 (RCT); RDR updates; DPIA re-check; registry data-item draft; CONSORT/SPIRIT mapping; Phase D (by G5): archive-handover-plan.md; final regulatory review snapshot
- Key files: /home/user/egenvard/docs/regulatory/intended-use-declaration.md; /home/user/egenvard/docs/regulatory/dpia.md; /home/user/egenvard/docs/regulatory/article-30-records.md; /home/user/egenvard/docs/regulatory/data-processing-agreement.md; /home/user/egenvard/docs/regulatory/terms-of-service.md; /home/user/egenvard/docs/regulatory/privacy-policy-sv.md; /home/user/egenvard/docs/regulatory/privacy-policy-child-sv.md; /home/user/egenvard/docs/regulatory/regelverk.md; /home/user/egenvard/docs/regulatory/materialguide-sv.md; /home/user/egenvard/docs/regulatory/breach-notification-procedure.md; /home/user/egenvard/docs/regulatory/informationssakerhetspolicy.md; /home/user/egenvard/docs/regulatory/riskanalys-journal.md; /home/user/egenvard/docs/correspondence/lakemedelsverket-mdr-guidance-request.md; /home/user/journalsystem/docs/läkemedelsverket-correspondance.md; /home/user/journalsystem/docs/andringsstyrning.md
- Acceptance: The traceability guard passes; every document has a version header and a history row; Every statute citation is marked VER/EXT/INT; every EXT that a gate relies on is VER before that gate; PI and controller sign-offs are recorded for the IUD, DPA annex, DPIA and SOPs
- Human only: Sign the sponsor MDR memo; submit ethics applications and amendments; get the legal opinion; sign the DPA and annex; approve the controller DPIA; publish privacy notices; verify EXT citations

### WP20 — Study operations and close-out
- Goal: Run the instance safely for about 3 years and close it out lawfully.
- Depends on: WP05, WP18
- Needed by: From G2 to G5
- Deliverables: Operator runbooks: daily delivery check, incident handling, deviation handling, logguppföljning on study actions (quarterly); Key-rotation and patch calendar (monthly security patches; major upgrades only in Q4 2028); Gate review snapshots; handover of code maintenance to Klara Psykiatri if it is not the operator; archive handover; decommission and destruction record
- Key files: /home/user/egenvard/docs/operations/logguppfoljning.md; /home/user/egenvard/docs/regulatory/key-rotation-procedure.md; /home/user/egenvard/docs/operations/backup-restore.md; /home/user/egenvard/scripts/rotate-field-encryption-key.ts
- Acceptance: Quarterly logguppföljning records exist; No unplanned major upgrade happens during an intervention phase; Destruction record signed after the controller's acceptance
- Human only: All production operations, rotations, drills and the decommissioning

## Gates
- **G0 Regulatory go and ethics-ready system description (target 2027-01-29)**: Sponsor MDR qualification memo signed by the forskningshuvudman's representative and the PI with the conclusion 'not MDSW'. A conclusion of MDSW triggers STOP and re-planning (RDR-01 / RC-27); Forskningshuvudman, GDPR controller, processor entity and sub-processors named; hosting provider selected (BL-40); system-description-etik-v1 approved by the PI; RDR-01..18 drafted and reviewed by the PI; Legal opinion commissioned on journal duty, the secrecy boundary at referral and the Klara Psykiatri role; Ethics application split and submission dates agreed
- **G1 Foundation green (target 2027-02-15)**: BL-01, BL-02, BL-03 and BL-31 closed; CI with required checks green on main; Branch protection with enforce_admins=true; PR template and the traceability and boundary guard tests live (WP00); Staging VM exists, holds synthetic data only, and the public dev host is locked down
- **G2 Pilot go-live (target 2027-08-16, never before the pilot ethics approval)**: EPM approval for the pilot recorded in the system (EthicsApproval with scope; information texts approved under it); DPA and study annex signed; 46elks DPA on file or residual risk accepted in writing by the controller; controller's study DPIA approved; IUD v2.3, DPIA v2.5, Art. 30 v2.2 and ToS v2.2 published; legal opinion received and RDR-11 approved; Every pre-pilot BL item closed (see D12); RDR-02..10 and 12..18 approved and implemented; Content release pilot-1.0 approved by the PI; instrument licences in place; UAT signed; accessibility audit passed and statement published; restore drills recorded on staging and prod; monitoring and external alerts live; Safety SOP signed; clinicians and research assistants trained with MFA enrolled; cover rota for the pilot period; Tag study-pilot-v1.0.0 deployed; gate review snapshot with no open MDR-boundary findings
- **G3 RCT go-live (target 2028-01-17)**: RCT EPM approval and any amendments recorded; law version (SFS 2026:1229) reflected in the information texts; Trial registered; registryId set on SubStudy(rct); the registry text is consistent with the MDR memo; Allocation list imported and verified by the independent statistician; randomisation and crossover UAT passed; Content release rct-1.0 approved; pilot validation report approved; export validated by the statistician on pilot data; Load test and external penetration test of public surfaces passed with no open high findings; second restore drill; DPIA re-check done; tag study-rct-v1.0.0 deployed; Kritisk-Studie change control in force
- **G4 Enrolment closed, follow-up mode (target 2028-08-31; crossovers complete about 2028-10-31)**: Enrolment closed in the system; last allocation logged; allocation log exported; Primary-endpoint (T1) data lock and export done if the SAP requires one; Upgrade window approved only for a period when no participant is in an intervention phase
- **G5 Data lock and archive handover (target 2029-11-15; handover by 2029-12-15)**: Last T4 window closed; all open data-subject requests closed; final deviations assessed; Final export, key file and archive package delivered to and acknowledged by the forskningshuvudman; Controller's gallringsbeslut received; decommission and destruction plan approved; final regulatory review snapshot

## Top risks
- The sponsor's MDR qualification concludes the intervention is MDSW, given the 'prevention' framing, ISI as primary outcome and CBT-I principles. That would make the study an Art. 82 clinical investigation needing tillstånd under lag (2021:600), adding months and invalidating the ethics route. → Signed memo at G0, before any application that describes the system. Truthful wellbeing/lifestyle framing used consistently in all texts, ads and the registry. Code invariants that keep the platform to storage, archival and communication (no computation, flags or adaptive sends). Optional informal question to Läkemedelsverket. Explicit stop condition.
- Calendar overrun: the RCT must start by about February 2028 for 12-month follow-up and analysis to finish before 2030-01-01. → Three-application sequence with fixed dates. Randomisation and the public form deferred to after the pilot. No July pilot. RCT application filed during the pilot, with an ändringsansökan for late content changes. Weekly burn-down against the 2027-06-30 code-complete date.
- The dormant platform's security and integrity defects (superuser runtime, critical advisories, broken backups, fail-open audit) reach participant data. → G1/G2 gates require every pre-pilot BL item to be closed with regression tests. No participant data on any instance before G2. External penetration test before G3.
- Missed, late or night-time daily SMS corrupt the primary outcome or disturb sleep. → Single worker plus atomic claim, a send window with notAfter, at-most-once recovery, heartbeat plus external dead-man alert, PITR, and every missed day logged as a system ProtocolDeviation for the analysis.
- A safety signal is missed: a distressed reply goes unread, or the review queue backs up during holidays. → Inbound SMS stored and queued, with a fixed receipt reply carrying crisis numbers. A complete, uncapped, age-ordered queue with an SLA monitor. Signed SOP with a cover rota. Crisis information on every page. Clear 'not an emergency service' information.
- Boundary creep: co-design or staff requests for streaks, adherence dashboards, automatic non-response reminders, AI drafting or score-based triage. → RDRs with 'what would change it' conditions. Boundary invariant tests and a tripwire allowlist in CI. PR template MDR checklist. Gate boundary-audit snapshots. Every exception needs an IUD v2.3 change.
- Legal ambiguity over journal duty for clinician feedback and referral, KI versus Region as controller, and the Klara Psykiatri role. → Legal opinion commissioned at G0 and required at G2. The design works under both outcomes: research records in the study system, any clinical documentation in the vårdgivare's own journal, and the journal module disabled.
- Ethics review rejects phone possession plus a call as identity assurance, or the handling of 16–17-year-olds. → Documented RDR-08/09 rationale in the system description. The BankID (Idura) port is kept as a scoped fallback of about 4–6 weeks. Youth information text. Exclusion rule for minors not judged mature.
- Follow-up attrition at 3, 6 and 12 months weakens the ITT analysis. → Human-initiated re-sends from a factual list and research-assistant calls. If follow-up response falls below target, an RDR plus IUD amendment can be proposed for content-free conditional reminders, without breaking the boundary silently.
- Process error in Claude Code sessions: a push to main, unverified legal citations treated as fact, or prod access. → Branch protection with enforce_admins on. Playbook stop conditions. EXT/VER marking, with only humans able to upgrade EXT to VER. Claude Code has no prod credentials. The progress tracker and guard tests keep sessions resumable and auditable.

## Non-negotiables
- No participant data on any instance before G2: pilot ethics approval recorded in the system, DPA and study annex signed, controller's study DPIA approved, every pre-pilot baseline defect closed.
- If the sponsor's signed MDR qualification concludes MDSW, no further study-feature work is merged until the plan is re-baselined (RC-27).
- The platform never computes over, ranks, flags, colour-codes or summarises participant responses or messages. No severity labels, cut-offs, keyword triage or risk lists. Scoring and all statistics happen offline.
- Every SMS is either fixed in advance by the frozen protocol (daily reminders, invites, crossover) or the result of a human action. Nothing is sent conditionally on whether or what a participant answered, except the content-independent STOPP confirmation and the inbound receipt scoped in RDR-04.
- Clinician feedback is always a click-to-send by a named clinician. It is never scheduled, batched, generated or templated from responses. No health content in SMS bodies.
- No AI processes study data. WEEKLY_REVIEW_AI_ENABLED=false and AI routes return 404 in the study instance.
- Participant-facing dynamic text is factual position only ('Dag X av 28', 'Formulär X av Y'). No progress bars, streaks, counts of completed days or response-contingent praise.
- No individual data, role, export or field relating to employers or union representatives. No employer name is collected. Referral to företagshälsovård is advice to the participant only.
- Withdrawal takes immediate effect on every path, never asks for a reason, and never auto-deletes data. Erasure happens only on a recorded controller decision.
- No automatic deletion of study data or audit rows. Gallring only through an operator command that carries the controller's decision reference.
- Every delivered page, SMS and consent references an immutable, hashed content or text version. Released content cannot be edited.
- The allocation sequence is generated outside the platform by an independent statistician and is never visible to enrolling staff before assignment.
- Each sub-study's participants can exist only under a recorded ethics approval, and RCT enrolment only with a registry ID. Both are enforced in code.
- Study write actions are audited fail-closed with the participant id. Audit rows are immutable at both trigger and grant level.
- Claude Code never accesses production or real participant data. Every change goes through a PR on a protected branch. Every statute citation keeps its VER/EXT status, and only humans upgrade EXT to VER.
- After G2, any change to participant-facing content, timing, measures, eligibility, arms, data flows or the safety routine needs the PI's recorded 'ändringsansökan behövs?' assessment before merge.
