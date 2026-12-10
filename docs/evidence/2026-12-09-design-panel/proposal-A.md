<!-- Planning evidence, design panel 2026-12-09. Snapshot; not maintained. -->

# Proposal A — A-regulatory-first

STANCE A, regulatory boundary first. The study runs on /home/user/egenvard in a dedicated single-study instance with a hard DEPLOYMENT_MODE=study. Egenvård stays a courier and filing cabinet: delivery, storage and audit only. Everything that would interpret, prioritise, adapt or nudge stays with named humans who act under the sponsor's protocol. Five principles hold the design together. (1) Protocol schedules are materialised in advance and never react to what participants answer, or fail to answer. (2) Outcome instruments are stored raw. The platform computes no study scores, shows no labels or thresholds, and gives participants no progress feedback. (3) Safety monitoring is a review queue that guarantees completeness and is ordered by time only. (4) Clinician feedback is always a click-to-send by a named clinician and is delivered behind a token link, so no health content sits in SMS bodies. AI drafting is off. (5) Code enforces the gates for ethics approval, trial registration and content freeze. Paper warranties are not enough. Where a convenience feature would widen the regulatory surface, the plan picks the human-triggered or minimal variant and records what would justify revisiting it. Examples: automatic questionnaire reminders, keyword triage of replies, sleep-window calculation, BankID, guardian data, free-text goals, AI. All statute quotes from the digests are search-extract level. The plan marks them UNVERIFIED and makes human verification of each cited source a gate entry criterion.

## D1 — Platform base, tenancy and environment topology

**Recommendation.** Base: /home/user/egenvard, not journalsystem. Tenancy: one dedicated, single-tenant production instance for the whole Afa project (Study code AFA-20260248). Focus group, pilot and RCT are SubStudy records inside it. No other customer's data, and no Klara Psykiatri care patients, may ever be on this instance. Add DEPLOYMENT_MODE=study to src/lib/deployment.ts (isStudyMode()). It hard-disables, with routes returning 404 and the UI hidden: journal and journal amendments, meetings and work blocks, Patientregistret export, Veckoöversikt AI suggest, MaterialBranchRule branching, GroupProgressBar and the bundle percentage bar, fine-grained interaction tracking (scroll_depth/time_milestone/section_view plus the ConsentBanner), the journalsystem integration API (/api/integration/*), data_sharing consent, calendar feeds, and the BankID mock routes. Environments: (1) local dev plus CI ephemeral Postgres, synthetic seed only. (2) afa-staging (validation): same Swedish provider, separate DB, keys, domain and 46elks sub-account; synthetic data and staff test phones only; used for UAT, focus-group prototype demos, randomisation dry-runs and pen testing. (3) afa-prod: the only place participant data ever exists. The pilot runs in afa-prod, so the pilot also validates the production configuration. The existing egenvarddev.terapistod.se (next dev, mock BankID active) never receives participant data. Hosting: a Swedish-owned IaaS in a Swedish data centre with ISO 27001, selected by procurement and named in the DPA. Candidates: GleSYS, Binero, City Network and Bahnhof per docs/deployment.md §1, plus Safespring as an academic-sector option. Encrypted base backups and WAL go to a second Swedish provider with S3 Object Lock. No US-headquartered provider in any data path, so Backblaze B2 and Anthropic are removed from the ported docs. Participant links use a neutral, non-health domain chosen in co-design (not terapistod, egenvard, psykiatri or klara). The sender is a Swedish virtual mobile number, because an alphanumeric sender cannot receive STOPP; startup env validation fails in study mode if ELKS_SENDER_NUMBER is unset. Roles: Region Stockholm (SLSO) is forskningshuvudman and sole GDPR controller; KI joins only through an Art. 26 arrangement if the PI's employment requires it. Klara Psykiatri AB is the named processor/operator under an Art. 28 DPA plus study annex, with the hosting provider, backup provider and 46elks as sub-processors. Klara operator staff hold no StudyMember roles and have no routine participant-data access. Study clinicians are research staff appointed by the PI, acting for the forskningshuvudman, not Klara care staff. At close the instance is decommissioned after archive handover (D11). Klara's post-project maintenance covers the code base, not study data. What would change this: if the controller mandates its own eCRF (e.g. KI REDCap) for outcome data, questionnaires move there and Egenvård keeps SMS and checklist only. If the sponsor's MDR memo (D13) concludes MDSW, a device-grade environment and QMS track is added.

**Rationale.** Egenvård already has the courier primitives: hashed AccessTokens, SmsSchedule, encrypted FormResponse with fieldSnapshot, append-only consent, immutable audit_log. Its documented regulatory frame is the platform-vs-sponsor split (IUD §Research Instrument Framing), which is exactly what keeps an interventional study from pulling the platform into MDR scope. A single-study instance makes isolation physical, makes the archive package one coherent set, and lets study mode remove every module whose presence would need its own assessment. A smaller enabled surface means fewer IUD rows, DPIA risks and tests to maintain. Running the pilot in production turns the pilot into the formal system validation that journalsystem's IEC 62304 5.7 gap shows is otherwise missing.

**Regulatory analysis.** GDPR Art. 28 (processor contract, sub-processor approval), Art. 32 (security), Chapter V/Art. 44 (no third-country transfer). DPIA v2.4 §5.1 says US AI/hosting providers are 'explicitly off-limits'. DPA v1.2 §7.1 lists hosting as 'to be specified' and must name the provider (DPA line ~190). IUD v2.2 §Research Instrument Framing, table at l.119: the platform's MDR qualification is the operator's; the study's is the sponsor's. CLAUDE.md §Multi-customer model: research segment uses Art. 9(2)(j) and is contingent on Etikprövning. Care/research separation: SOU 2023:76 notes an outer secrecy boundary between care and research when research is a separate branch of activity (search extract, UNVERIFIED-verbatim), so keeping care patients and the journal module out of the instance avoids crossing it. Arkivlagen (1990:782) and the Region Stockholm BG-plan Forskningsverksamhet v2.0 treat research records as the region's allmänna handlingar (Regionarkivet guidance, search extract, UNVERIFIED-verbatim), which favours a separable instance. AI Act Art. 2(6) research exemption is likely unavailable because Klara maintains the system after the project (digest reg-mdr-trial; UNVERIFIED-verbatim); AI is off anyway (D7). DOS-lagen (2018:1937) applies to participant pages run for a region (Digg guidance, § numbers UNVERIFIED). MDCG 2023-1 in-house exemption (Art. 5(5)) is irrelevant unless a device is involved, but transfer to another entity would break it (D13 contingency).

**Alternatives rejected.**
- journalsystem as base: It is journal-centred (PDL), ships interpretive AI (FEATURE_STANCE 'interpretive'), score labels (matchRange/getScoreLabel), score trends and goal-progress evaluation. Its own MDR position is 'Under bedömning' (standards-compliance.md), and it has no login-free token courier. Using it would import clinical semantics into a research system.
- Shared multi-customer or multi-study Egenvård instance: Tenancy is a single Therapist owner per Patient. RLS is not active at runtime (superuser DATABASE_URL in docker-compose.prod.yml). Archive handover and gallring need a separable data set per forskningshuvudman. Any cross-customer leak would hit a vulnerable population.
- Separate pilot and RCT production instances: Doubles operations and key ceremonies. The pilot would not validate the RCT production configuration. Excluding pilot participants from the RCT needs shared phone hashes.
- Klara Psykiatri as controller or as the care provider delivering the intervention: Turns study contacts into hälso- och sjukvård under Klara (PDL journal duty, 10-year PDL retention, care secrecy). That conflicts with the research-controller and archive model and mixes the processor role with clinical responsibility.
- Keep using the egenvarddev host for the pilot: It runs next dev publicly with NODE_ENV=development, which activates the mock BankID provider. Its hosting provider is unknown and it has no backups.

**Reuse.** /home/user/egenvard/src/lib/deployment.ts; /home/user/egenvard/docker/docker-compose.prod.yml; /home/user/egenvard/scripts/provision-org.sh; /home/user/egenvard/docs/operations/multi-org.md; /home/user/egenvard/deploy/shared-proxy/docker-compose.yml; /home/user/journalsystem/scripts/deploy-update.sh; /home/user/journalsystem/scripts/sync-env-prod.sh; /home/user/journalsystem/docs/personuppgiftsbitraden.md

**Risks.**
- Procurement of hosting under the region's rules (LOU) delays G3, because Klara buys the hosting as sub-processor and the region must approve it
- Klara holds two roles (co-developer of the intervention and processor) and may be pressed to give clinicians data access; mitigated by the capability matrix (D2) and DPA instructions
- A single production instance is a single point of failure for the primary outcome; mitigated by PITR, a monitored worker and the deviation log (D12)
- A neutral domain and sender still reveal 'some study' on shared or employer phones; residual risk recorded in the DPIA

**Open questions.**
- Which legal entity is forskningshuvudman in each of the three EPM applications: Region Stockholm/SLSO, KI, or both? Recommendation: SLSO as sole controller.
- Who employs the study clinicians who give feedback and run the safety routine (CPF/SLSO research staff, recommended, or Klara)?
- Does Region Stockholm require its own DPA template or hosting (regional private cloud), which would replace the Swedish IaaS choice?
- Is Klara Psykiatri AB willing to sign as processor, accepting no study roles for its operator staff?

## D2 — Domain model, study team roles and capability matrix

**Recommendation.** Add a study domain layer and keep the existing delivery pipeline (SmsSchedule, AccessToken, FormResponse, WeeklyReview) by making the existing Patient row the participant's 'recipient record'. Patient holds identity and contact: encryptedName (first name only), encryptedPhone, phoneHash. Patient.therapistId points at a study-owner Therapist row; personnummer, guardian and isMinor fields stay null. A new Participant row is 1:1 with it (recipientId @unique) and holds the pseudonymous studyCode (random, e.g. AFA-K7Q3M9; the only key in exports), research status, ageAtConsent, birthYear, encrypted gender category (for stratification and sex/gender analyses), stratum, chosen local send time and goal item code. Core models: Study → SubStudy (focus_group|pilot|rct; registryId) → EthicsApproval (EPM Dnr, original/amendment, the protocol, information documents and content releases it covers, PDF sha256; entered by the coordinator and verified by the PI). Also ProtocolVersion (params JSON: course length, send window, link validity, timepoint windows, feedback days, max re-sends), StudyArm, StudyMember (Therapist × role with validFrom/validTo), InformationDocument (immutable, versioned, sha256), InterestRegistration (pre-consent, minimal), OralInformationRecord, MaturityAssessment, ResearchConsent (append-only), EligibilityAssessment (human-entered criteria), RandomisationList/Slot/Allocation, ContentRelease/MaterialVersion/SmsTemplateVersion, InterventionCourse, ParticipantEvent (T0–T4 windows), ReviewItem, InboundMessage, SafetyEvent, ContactAttempt, Withdrawal, ProtocolDeviation, DataSubjectRequest, RetentionDecision and ExportRun (full sketch in dataModelSketch). Participant status state machine, using the PATIENT_STATUS_TRANSITIONS pattern: consented → screening → eligible|screen_failed → enrolled (pilot) | randomised → in_course | waiting → follow_up → completed. withdrawn is reachable from every non-terminal state and is terminal. Every transition goes through one service (src/lib/study/status.ts) that writes a fail-closed audit row. Roles and capabilities, enforced by requireStudyCapability(studyId, cap) in src/lib/study/capabilities.ts (modelled on journalsystem src/lib/auth/permissions.ts). pi: approve content releases, verify ethics approvals, decide eligibility, read identity and responses, co-approve unblinded and key-file exports, make amendment decisions. study_clinician: read identity and raw responses, send feedback, mark review items, read inbound SMS, record safety events, decide eligibility when delegated by the PI, record withdrawal. research_coordinator: manage interest registrations, oral-information records and consent status, enter ethics approvals (unverified), execute randomisation after eligibility, activate courses and crossover, re-send questionnaires, record contact attempts and withdrawals; sees identity and contact data, but not response values, feedback text or inbound SMS text. data_manager: pseudonymised exports and codebook; key file only with PI co-approval; no identity browsing. randomisation_custodian: upload the list; no participant access. monitor: read the audit log, regulatory records and logguppföljning reports. operator_admin: technical configuration and account provisioning only; participant data only through a justified, time-boxed, audited elevated session for incidents. The statistician gets no system account and receives files from the data manager. Two-person rules: ethics approval (enter plus verify), key-file export (PI plus data manager), unblinded export (PI plus data manager after SAP lock). In study mode the legacy therapistId-filtered patient routes and admin UI are disabled; study routes live under src/app/api/study/* and reuse library functions, not legacy routes. What would change this: if RCT re-enrolment of pilot participants were allowed, or one person could join both sub-studies, Participant would become N:1 to Patient.

**Rationale.** Data minimisation and Art. 89(1) pseudonymisation are best served by separating who someone is (Patient recipient record, encrypted, small) from what the study knows about them (Participant, keyed by studyCode). The live system has to stay identifiable to send SMS; exports do not. A capability matrix keyed on study role, rather than on ownership, matches how a research team works (PI, clinicians, coordinator, data manager) and makes access follow-up meaningful. Two-person rules on the three most consequential actions (ethics gate, key file, unblinding) create evidence a reviewer can check.

**Regulatory analysis.** GDPR Art. 5(1)(c) minimisation, Art. 25 data protection by design, Art. 89(1) safeguards (pseudonymisation). HSLF-FS 2016:40 4 kap (individual, need-based access) formally binds vårdgivare. It is adopted here voluntarily as the access-control standard because DPA item 8 (line ~81) already promises per-person accounts and access follow-up. EPL 17 §, consent must be documented ('Samtycket ska dokumenteras', search extract, UNVERIFIED-verbatim), and 18 § (15–17-year-olds; UNVERIFIED-verbatim; reworded by SFS 2026:1229 from 2027-07-01), which drive ResearchConsent and MaturityAssessment. SPIRIT 2025 item 2 (protocol version) and CONSORT 2025 items 17–19 shape ProtocolVersion per consent and allocation and the Allocation model. IUD v2.2 §Customer Model claims the consent module can host study texts; this is not true in code (versions.ts is hard-coded TS) and becomes true through InformationDocument. IUD §Minor Participant Support says matureMinor records the responsible adult's assessment; MaturityAssessment replaces that boolean with a documented 18 § assessment. ToS §5.1 (licensed professionals only) conflicts with research coordinators and data managers and must be amended in ToS v2.2.

**Alternatives rejected.**
- Reuse Patient directly with study columns bolted on: Mixes PDL patient semantics (spärr, journal, 10-year retention, global personnummerHash uniqueness) with research subjects. It cannot separate identity from research state or express team access, and Art. 30/DPIA language would call research participants 'patients'.
- New standalone Participant identity model with all delivery FKs re-pointed from Patient: Refactors SmsSchedule, AccessToken, FormResponse, Interaction, WeeklyReview and every reader right before the pilot, which carries high regression risk in the code that produces the primary outcome. The same separation is reached by treating Patient as a pure recipient record in study mode.
- Everyone as TherapistRole.admin (works today): admin sees all data. That breaks need-to-know access (statistician, coordinator), so the capability matrix and logguppföljning become meaningless.
- Use PatientClinician for team access: It is display-only and grants nothing in app code or RLS, and it has no role or validity period.

**Reuse.** /home/user/egenvard/prisma/schema.prisma; /home/user/egenvard/src/lib/validation/schemas.ts; /home/user/egenvard/src/lib/consent/state-machine.ts; /home/user/egenvard/src/lib/db/encryption.ts; /home/user/journalsystem/src/lib/auth/permissions.ts; /home/user/journalsystem/src/lib/api/with-api.ts; /home/user/journalsystem/src/lib/api/errors.ts; /home/user/journalsystem/src/lib/consent/versions.ts

**Risks.**
- Using Patient as a recipient record leaves legacy code paths able to treat participants as patients if study mode leaks; mitigated by route-level 404 tests in study mode
- The capability matrix is complex to test; mitigated by a table-driven test of capability × role × route
- A coordinator without response access cannot spot data-entry errors in eligibility; accepted, because eligibility sits with the clinician or PI

**Open questions.**
- Confirm the role list and who holds PI, clinician, coordinator, data manager and randomisation custodian roles (the custodian must not enrol participants)
- Which gender/sex categories does the protocol need for stratification and the sex/gender analyses (self-identified gender with categories kvinna/man/annat/vill ej uppge is assumed)?
- Is a first name needed at all, or is the study code plus phone enough (feedback greeting)?

## D3 — Scheduling engine for daily SMS, crossover and assessment windows

**Recommendation.** Course model: when an InterventionCourse is activated (intervention arm: day after randomisation; pilot: day after enrolment; wait-list: crossover, see below), materialise all 28 SmsSchedule rows in one transaction with one per-participant audit row (study.course_activated, listing schedule ids), following the /api/sms/plan pattern but server-side. Each row has purpose=daily_checklist, courseDay 1..28, localDate, localTime, templateVersionId, contentReleaseId, idempotencyKey = participantId:courseId:day, and sendWindowEndsAt. The schedule exists before any response does, so it is visibly independent of responses. Nothing ever cancels, adds or changes a send because of a response or non-response. Allowed changes are participant-requested send-time changes (recorded by the coordinator or clinician, which cancel and rewrite future pending rows) and withdrawal (D10). Local time: participants pick a send time inside the protocol window. Default 07:00–20:00 Europe/Stockholm, which excludes the 02:00–03:00 DST transition hours by design. Conversion to UTC uses a tz-aware library (date-fns-tz or Temporal) in src/lib/study/schedule/local-time.ts, with unit tests across the last-Sunday-of-March and October switches. Quiet hours 21:00–07:00 local apply to every purpose except participant-initiated OTP. Daily link validity (protocol param, default until 23:59 local of the same study day): the AccessToken is created per schedule row (AccessToken.smsScheduleId @unique, purpose daily_checklist, studyDay) and reused on retry, never re-minted. A registration belongs to the token's study day, with server-stamped submittedAt. Dispatch: a dedicated worker container (scripts/worker.ts; pg-boss removed from src/instrumentation.ts in study mode), a single replica, and an atomic claim (UPDATE … SET status='sending', claimedAt WHERE id=$1 AND status='pending', or SELECT … FOR UPDATE SKIP LOCKED) with orderBy scheduledAt. sendSms is wrapped in fetchWithTimeout, the provider status 'created' counts as in transit, and before any resend the stuck-row recovery reconciles with the 46elks GET. Retries follow RETRY_DELAYS_MS but only inside the same study day and before sendWindowEndsAt; otherwise the row goes to failed with reason window_closed. No backfill of earlier days. A system-caused missed day creates a ProtocolDeviation(systemCaused=true) automatically; this is a technical record, not a clinical one. Every boss.schedule() call passes tz 'Europe/Stockholm'. A dead-man heartbeat fires if due rows are not claimed within 10 minutes (D12). Wait-list crossover: time-based eligibility plus researcher confirmation. The system lists wait-list participants whose T1 window has closed (a fixed calendar date derived from randomisation). The coordinator confirms per wave with an all-or-nothing transaction and per-participant audit (pattern from journalsystem group dispatch), and the course starts the next day. Withdrawn participants are excluded by status. Crossover never depends on whether T1 was completed. Assessment windows (ProtocolVersion params, anchored on the randomisation date for both arms; pilot on enrolment): T0 before randomisation (consent + 14 days); T1 day 28 (opens 28, closes 38); T2 day 91 ±14; T3 day 182 ±14; T4 day 365 ±21. The invitation is one questionnaire_invite SMS at window open, at the participant's local time, with the token valid until window close. Twice-weekly clinician feedback is not scheduled as SMS. Only planned feedback days (default course days 4, 7, 11, 14, 18, 21, 25, 28) appear on the clinician worklist (D7). What would change this: a protocol requirement for adaptive timing or non-response nudges would be a new MDR question for the sponsor and needs an IUD amendment first.

**Rationale.** The CLAUDE.md and IUD boundary prohibits reminders based on interactions. A fixed, protocol-defined schedule that exists in full before any response is the clearest evidence that daily SMS are communication, not adaptive intervention logic. Idempotent claim-and-reconcile dispatch protects the primary outcome against double sends and silent gaps. Tying each token to its schedule row makes 'registrerat via SMS-plattformen' attributable per study day, and keeps not delivered separate from not answered for the >70% feasibility metric.

**Regulatory analysis.** IUD v2.2 §Clinical Responsibility (l.509–527): 'Does not generate alerts, reminders, or recommendations based on recipient interactions or unanswered materials'. CLAUDE.md §'Automated alerts, reminders, or recommendations'. MDCG 2019-11 rev.1 (June 2025) decision step 'Is the software performing an action on data different from storage, archival, communication or simple search?' (search snippet, UNVERIFIED-verbatim): fixed-time SMS is communication, while adaptive or non-response-triggered messages move beyond it. ToS §10.2 and DPA §4.2.4 require neutral SMS text plus link only, which the daily template follows. DPIA R3/R13 (46elks history up to 90 days). CONSORT-EHEALTH V1.6.1 6a-ii (how use was measured: logfile analysis) is served by delivery, open and submission events per study day. CONSORT 2025 item 24a (intervention as administered) is served by delivery status and deviations. The IUD needs a v2.3 row 'Protocol-scheduled study delivery' recorded under Compliance Commitment #12 (fresh assessment of the new feature).

**Alternatives rejected.**
- Rolling nightly materialisation of the next day only: It still works, but the full 28-day schedule is not visible in advance. Proving response independence then rests on reading code rather than looking at data.
- Using /api/sms/plan or 28 calls to POST /api/sms: Plan caps at 20 items and rejects duplicate materialIds. Expansion runs in the clinician's browser time zone. Nothing ties a token to its study day.
- Completion-based crossover (start when T1 is submitted): Makes an intervention delivery depend on participant interaction, against the IUD §Clinical Responsibility spirit. It also penalises non-responders, which is inconsistent with ITT, and lets participants start before others in the same window.
- Fully automatic time-based crossover with no human step: Response-independent, but nobody checks whether a referred or acutely unwell participant should start a self-care programme. A human confirmation adds a GCP-like control at low cost.
- Catch-up sending of missed days after an outage: Changes the dose and timing pattern in a way that cannot be attributed. The day is recorded as not delivered and counted offline instead.
- Retries continuing past quiet hours (current code): Night-time SMS contradict the sleep content and create a hazard for a sleep-focused population.

**Reuse.** /home/user/egenvard/src/lib/sms/scheduler.ts; /home/user/egenvard/src/jobs/sms-worker.ts; /home/user/egenvard/src/lib/sms/client.ts; /home/user/egenvard/src/app/api/sms/plan/route.ts; /home/user/egenvard/src/lib/tokens/generate.ts; /home/user/egenvard/src/app/api/integration/education/end-program/route.ts; /home/user/journalsystem/src/lib/resilience/fetch-with-timeout.ts; /home/user/journalsystem/src/lib/base-url.ts; /home/user/journalsystem/src/app/api/group-sessions/[id]/dispatch/route.ts; /home/user/journalsystem/src/app/api/webhooks/46elks/delivery/route.ts

**Risks.**
- At 160+ participants, many choose the same minute (e.g. 08:00), so 80–160 sends queue; at about 50/min they clear in 2–4 min, which is acceptable; load-tested before G5
- A 46elks outage over a whole day creates systematic missingness for that study day; recorded as a deviation and analysed offline
- A send-time change mid-course has to cancel and rewrite rows atomically; race conditions with the worker claim are covered by an integration test
- Window lengths that are too short lower the T1 response rate; protocol parameters are tuned after the pilot

**Open questions.**
- Allowed send-time window (default 07:00–20:00) and daily link validity (default until 23:59 the same day)?
- Course start: the day after randomisation, or a fixed weekday?
- Timepoint windows: confirm T1 28–38, T2/T3 ±14, T4 ±21, anchored on randomisation for both arms
- Crossover start: the day after T1 window close, confirmed per wave by the coordinator?

## D4 — Recruitment → information → identity → consent → screening/eligibility → enrolment

**Recommendation.** Funnel. Step 1, interest registration on a public study page on the neutral domain: no third-party scripts, cookies or ad pixels, and ad campaigns link to it with only a coarse campaign code. The form collects first name, Swedish mobile number, birth year, self-reported 'arbetar i detaljhandeln' (yes/no) and 'hur hörde du talas om studien' from a closed list with no employer names. An Art. 13 information notice is shown at collection (basis 6(1)(e)/9(2)(j) as stated by the controller, not consent). The phone is verified by a 6-digit OTP, generalised from journalsystem utlatande-otp: 5 min expiry, 60 s re-issue, 5 attempts, neutral text 'Din kod: 123456'. Step 2: the written information (InformationDocument for the sub-study; a youth version for 16–17) goes out by token link. Step 3: a research coordinator or study clinician gives oral information by phone and records an OralInformationRecord (who, when, method, which document versions). For 16–17-year-olds the same researcher makes and documents the EPL 18 § maturity assessment (MaturityAssessment: understands / does_not_understand). The acute-risk exclusion screen happens in this call, done by a clinician, because the platform collects no suicide-risk items (D8). Step 4, consent: a token link sent to the verified phone shows the approved consent form. Scopes are separate explicit checkboxes (participation, SMS contact, follow-up up to 12 months, optional interview), followed by an affirmative 'Jag samtycker'. A step-up OTP goes to the same phone. The ResearchConsent row (append-only) stores informationDocumentId, consentFormId, ethicsApprovalId, protocolVersionId, registryIdAtConsent (RCT), ageAtConsent, identityMethod=sms_otp_plus_oral_call, otpVerifiedAt, and the trusted IP/UA via request-ip.ts. Step 5: screening plus baseline (T0) questionnaire bundle after consent. Raw capture; no score is displayed except a mechanical screening sum, researcher-side only (see D9). Step 6: human eligibility confirmation. An EligibilityAssessment is entered per protocol criterion by a PI-delegated clinician or the PI, and the system never computes eligibility. Then RCT randomisation (D5) or pilot enrolment. Code gates in src/lib/study/gates.ts: no InterestRegistration form is served, no consent link is sent and no ResearchConsent is accepted unless the SubStudy has a PI-verified EthicsApproval covering the current information and consent document versions; for the RCT a registryId must also exist (D13). Minors: 16–17-year-olds judged to understand consent themselves and guardians are not contacted. Those judged not to understand are excluded, so no guardian path is built and no guardian data is processed. Under-16 is blocked at registration by birth year and re-checked in the oral call. Ineligible people: interest registrations never converted are gallrad and screen-failure data reduced to minimal CONSORT fields (age band, gender category, reason category), both only under a controller gallringsbeslut recorded as a RetentionDecision (D11); until a decision exists the data is kept and flagged. Abuse protection: a Postgres-backed shared rate limiter replaces the in-memory Map, keyed on getTrustedSourceIp; self-hosted proof-of-work challenge (e.g. ALTCHA, no third party); honeypot; +46 7x mobile numbers only; OTP caps per phone (3/24 h), per IP and a global daily cap with an operational notice to the coordinator; generic responses (no enumeration); token pages rate-limited; access counted on first interaction, not on GET, so link-preview bots do not consume links. What would change this: BankID via Idura is added only if the ethics decision demands stronger identity, or if sickness absence is to be linked to registers (Försäkringskassan) via personnummer. A guardian path (two-guardian consent, journalsystem require-dual-guardian pattern) is built only if EPM requires inclusion of 16–17-year-olds not judged mature.

**Rationale.** The funnel keeps pre-consent data to contact essentials and gathers health data only after documented research consent. Identity assurance comes from three linked facts: a verified phone, a named researcher's oral information call to that phone, and an OTP at consent. That satisfies EPM's 'right person after information' test without new sub-processors. Excluding 16–17-year-olds not judged mature removes all guardian processing, which is the smallest surface consistent with 18 §. Human eligibility keeps interpretation with people.

**Regulatory analysis.** EPL (2003:460) 16 § (information items), 17 § (voluntary, explicit, specific, documented consent; 'Underförstått samtycke är således otillräckligt', prop. 2002/03:50), 18 § (15–17-year-olds who understand consent alone; otherwise 'vårdnadshavarna') and 19 § (withdrawal). All are search extracts, UNVERIFIED-verbatim. SFS 2026:1229 rewords 16–18 §§ from 2027-07-01, so the RCT texts must be re-checked against the then-current text. EPM FAQ on electronic consent (no form requirement, but identity and prior information must be shown; UNVERIFIED-verbatim). GDPR Art. 6(1)(e) + 9(2)(j) + 89(1) for a public-authority controller; IMY says consent is a poor research legal basis at authorities. The region's research task is reportedly HSL (2017:30) 18 kap. 2 § (UNVERIFIED). Art. 13 notice at collection; Art. 5(1)(c). IUD v2.2 §Research Responsibility says the platform 'does not recruit' and 'does not obtain or replace informed consent'. IUD v2.3 must state that the platform hosts the sponsor's recruitment form and consent capture as delivery and storage, while the information, assessment and decision remain the researchers'. privacy-policy-sv §8 (no analytics or third-party cookies). DOS-lagen (2018:1937): participant pages WCAG 2.1 AA / EN 301 549 (UNVERIFIED § numbers).

**Alternatives rejected.**
- BankID (Idura OIDC) for identity at consent: Adds a sub-processor that receives personnummer and adds PNR processing the protocol does not otherwise need. It also excludes 16–17-year-olds without BankID. EPM sets no form requirement as long as the right person is shown to have consented after information; OTP-verified phone plus an oral call to that phone meets that.
- Clinician-created participants (current intake flow): Recruitment through ads needs self-registration, and the current flow requires a Patient with a name before contact and records consent as therapist-granted (patient-form-compliance-review.md).
- Pre-consent screening questionnaire with health items: Collects special-category data before research consent from people who mostly turn out ineligible, which maximises data held on non-participants.
- Reuse the under-16 guardian rule (requiresGuardianConsent) or the matureMinor boolean: Care-law framing (GDPR Art. 8/PDL). EPL 18 § uses 15 years plus a researcher's maturity assessment, and the boolean records no assessor or basis.
- Automatic eligibility from ISI/PSS cut-offs: Algorithmic classification of health data on the platform, i.e. computed scoring with interpretation (CLAUDE.md MDR list).
- Third-party captcha (hCaptcha/reCAPTCHA) or ad pixels: Third-party processing and cookies on a health-research page, contrary to privacy-policy-sv §8 and transfer rules.

**Reuse.** /home/user/egenvard/src/lib/tokens/generate.ts; /home/user/egenvard/src/lib/consent/state-machine.ts; /home/user/egenvard/src/components/admin/oral-consent-modal.tsx; /home/user/egenvard/src/lib/security/rate-limiter.ts; /home/user/egenvard/src/proxy.ts; /home/user/journalsystem/src/lib/utlatande-otp/index.ts; /home/user/journalsystem/src/lib/security/request-ip.ts; /home/user/journalsystem/src/lib/validation/public-submission-schemas.ts; /home/user/journalsystem/src/lib/consent/versions.ts; /home/user/journalsystem/src/lib/validation/age.ts

**Risks.**
- Self-reported birth year can be false (a 15-year-old claiming 16); mitigated by the oral call; residual risk accepted in the ethics application
- SMS-pumping fraud against the OTP endpoint; mitigated by caps, the +46 7x restriction and proof-of-work
- Oral-call capacity limits the recruitment rate (160 RCT plus screen failures); coordinator staffing is a sponsor item
- Excluding not-mature 16–17-year-olds may bias the sample; a sponsor decision recorded in the protocol

**Open questions.**
- Does the protocol require personnummer for anything (register-based sickness absence)? If not, none is collected.
- Confirm exclusion (rather than a guardian path) for 16–17-year-olds judged not to understand
- Exact inclusion/exclusion criteria and which instrument cut-offs the human eligibility reviewer applies
- Will the controller issue a gallringsbeslut for unconverted interest registrations and screen-failure data before the pilot?

## D5 — Randomisation, allocation concealment and CONSORT 17–19

**Recommendation.** 1:1 permuted-block randomisation with randomly varying block sizes (2/4/6), stratified by self-reported gender (woman / man / other or not stated). Age band (16–19 vs 20–25) becomes a second stratum only if the statistician requires it; otherwise age is an LMM covariate. An independent statistician generates the sequence outside the system, with no enrolment or participant contact, using R/Stata with a documented seed held by the statistician. The statistician sends it to the randomisation_custodian, who uploads it through a dedicated upload screen. Each slot's arm code is encrypted at rest (RandomisationSlot.encryptedArmCode with a dedicated RANDOMISATION_KEY, separate from FIELD_ENCRYPTION_KEY). The SHA-256 of the canonical list is shown once and deposited by the statistician with the PI as a commitment. No UI or API ever lists slots or future assignments. Reveal: the coordinator presses 'Randomisera' only when consent is valid, the EligibilityAssessment is eligible, T0 is completed and the SubStudy gate is open. In a SERIALIZABLE transaction the system takes the lowest unused slot of the participant's stratum, decrypts only that slot, writes an append-only Allocation (slot, arm, stratum, by, at, protocolVersionId, systemVersion from /api/version) and audits study.randomise with the slot sequence number. The arm is shown to the coordinator only after that. DB-level REVOKE UPDATE/DELETE plus a trigger protect Allocation and used slots. There is no re-randomisation and no undo; errors become ProtocolDeviation records. Staging dry-run: a TEST list with a different key runs an OQ-style script that checks balance per stratum, concealment (403 for every role on slot endpoints) and audit completeness. The statistician verifies, by comparison against the original list, that the allocations exported at data lock match it. Pilot: single-arm, no randomisation; pilot participants are flagged and excluded from the RCT by phoneHash cross-check (SubStudy.excludeParticipantsOf). Blinding: participants and clinicians cannot be blinded (wait-list design), and the outcome is self-reported. The statistician works on a blinded export (arm as A/B) until the SAP is locked (D11). CONSORT 17a/17b/18/19 text is generated from RandomisationList.methodDescription and the role audit.

**Rationale.** Central computerised allocation with a sponsor-generated, hash-committed and encrypted list is the CONSORT 18 gold standard for remote trials. It keeps the 'who generated' and 'who enrolled' roles provably separate (CONSORT 19), and the platform only executes the sponsor's list, an administrative function. Stratifying by gender protects the planned sex/gender analyses.

**Regulatory analysis.** CONSORT 2025 (BMJ 2025;389:e081123) items 17a, 17b, 18 and 19, and SPIRIT 2025 item 22 (allocation concealment). ICMJE: registration before first enrolment (gate in D13). MDR: allocation is not processing of health data for a medical purpose, so MDCG step-3 is not engaged. IUD v2.2 §Research Responsibility says the platform 'does not perform statistical analysis'; IUD v2.3 records randomisation as execution of a sponsor-generated allocation list (administrative), assessed under Commitment #12. GDPR Art. 32 integrity: append-only allocation plus audit. Residual risk: an operator with root and the app env could decrypt the list. This is documented in the study risk file (HAZ) and DPIA, mitigated by the hash commitment, the audit and the operator's lack of a study role, and detected by statistician verification at lock.

**Alternatives rejected.**
- External web randomisation service (e.g. Sealed Envelope) or REDCap randomisation module: Adds a sub-processor and a second audit trail that has to be reconciled. REDCap would be reasonable only if outcomes also lived there (rejected in D1).
- In-app CSPRNG simple randomisation at reveal time: No balance guarantee per stratum at n=160, 'who generated the sequence' becomes 'the software' (CONSORT 17a), and the list cannot be verified independently afterwards.
- Minimisation algorithm: Deterministic elements make allocation partly predictable to staff and harder to report and verify. Unnecessary at two strata.
- journalsystem src/lib/security/sampling.ts (mulberry32): Non-cryptographic and seed-predictable; built for audit sampling, not allocation.

**Reuse.** /home/user/egenvard/src/lib/db/audit.ts; /home/user/egenvard/src/lib/db/encryption.ts; /home/user/egenvard/scripts/audit-triggers.sql; /home/user/journalsystem/src/app/api/group-sessions/[id]/dispatch/route.ts; /home/user/journalsystem/src/app/api/version/route.ts

**Risks.**
- Small 'other/not stated' stratum gives incomplete blocks; the statistician decides whether to merge strata
- Operator-level decryption of the list is technically possible; detective control only
- A wrong stratum entered at randomisation cannot be undone; requires a deviation record and a pre-specified SAP handling

**Open questions.**
- Who is the independent statistician generating the list, and who is the randomisation custodian?
- Stratification factors (gender only, or gender × age band)?
- Are pilot participants excluded from the RCT?

## D6 — Intervention content, personal goal, versioning/freeze and terminology

**Recommendation.** Daily checklist: one Material per release with three info sections (Återhämtning, Sömn, Mitt mål). Each section holds a few optional checkbox items worded as concrete behaviours (e.g. 'Jag tog en paus från skärmen under dagen', 'Jag gick upp ungefär samma tid som igår'), stored 'true'/'false' with a stable itemCode (chk_rec_1…, chk_sleep_1…, chk_goal_done). No free-text fields. No bed or wake times, so no sleep-diary arithmetic is possible. CBT-I is delivered only as educational principles (sleep hygiene, stimulus-control-style habits) in static material. Sleep restriction and time-in-bed prescriptions are excluded from all automated content and computation; a clinician may mention them only in their own free-text feedback, at their own responsibility. Personal goal: at course start the participant chooses one goal from the release's recommended list (single_choice, option itemCode). The checklist echoes the chosen option's static label ('Mitt mål: Ta en promenad på lunchen') and asks 'Jag gjorde mitt mål idag'. There is no participant free text. A goal change is recorded by staff on the participant's request (via SMS reply or call), with an audit row. Participant-facing dynamic text is factual only ('Dag 5 av 28', 'Formulär 2 av 4', 'Tack, dina svar är sparade'). No streaks, counts, percentages, praise conditioned on answers, or 'how you're doing'. GroupProgressBar and the bundle percentage bar are disabled in study mode. Versioning and freeze: a ContentRelease is an immutable set of MaterialVersion snapshots (title, blocks, fields with itemCode, options, optionScores, instrument source and licence), SmsTemplateVersions and the protocol parameters it was approved with, plus a sha256 and gitCommit. Status goes draft → approved (PI) → frozen; activation requires ethicsApprovalId coverage (D13). The participant page renders the MaterialVersion snapshot referenced by the AccessToken, never live Material. Materials in a frozen release cannot be edited (409), and the PUT /api/materials/[id] deleteMany/createMany field path is blocked for versioned materials. Content source of truth: JSON in git (content/afa-20260248/<release>/*.json, schema egenvard-study-content/v1 derived from terapistod-material/v1), reviewed by PR and imported with scripts/content/import-release.ts, which records the hash in the audit row. Co-design: focus-group outputs go into a CoDesignLog (docs/studies/afa-20260248/content/codesign-log.md, with an ID per decision). Pilot release 'pilot-0.x' and RCT release '1.0' each get a change log entry per item, with rationale and an 'ändringsansökan needed?' assessment. Release 1.0 is frozen and git-tagged before the first RCT consent; mid-RCT changes are new releases following CONSORT 10. Terminology: a lint test (tests/unit/study/terminology.test.ts) over content JSON, SMS templates and study strings in src/messages/sv.json fails on 'behandling', 'terapi', 'diagnos', 'intervention', 'insats', 'patient', 'förbättr', 'bra jobbat', 'streak', 'KBT-I-behandling', 'förebygga sjukskrivning' and similar. Recommended words: 'studien', 'egenvårdsmaterial', 'checklista', 'principer för sömn'. The study design doc follows adhd-parent-material-design.md (per-item MDR boundary tests). The existing seed material in scripts/seed/materials.ts (efficacy claim 'KBT-i har lika bra eller bättre effekt än sömnmedicin') must not ship on the study instance.

**Rationale.** Binary behaviour items, a static goal echo and static education carry the protocol's three focus areas without any computation on participant data and without new sensitive free text. Immutable, hash-identified releases referenced by every token and response give the forensic reconstruction the IUD promises, and the version identification CONSORT-EHEALTH requires. Linting the terminology turns a policy into a test.

**Regulatory analysis.** IUD v2.2 Compliance Commitment #1 and ToS §3.4 ('utbildningsmaterial'/'egenvårdsmaterial', never 'behandling'); materialguide-sv §1–§4 and materialguide-ai §4 rule 6 (avoid motivational or emotionally charged language). CLAUDE.md §Swedish text convention ('Sida 5 av 7' fine, 'Du har förbättrats' not). MDR Art. 2(1) (prevention/treatment of disease), Art. 2(12) (intended purpose includes promotional statements); Recital 19 (lifestyle and well-being software). MDCG 2019-11 rev.1 step-3 (search snippet, UNVERIFIED-verbatim). CJEU C-427/24 (2 Jul 2026; secondary sources only): objective function matters, so code invariants are needed as well as wording. CONSORT-EHEALTH 5-iii (version evaluated, revisions); CONSORT 2025 item 10 (changes after commencement); SPIRIT 2025 patient and public involvement item (focus group). IUD §Research Instrument Framing item 2 (forensic reconstruction). EPM amendment guidance: changes to participant information or procedures are assessed by the forskningshuvudman (search extract, UNVERIFIED-verbatim).

**Alternatives rejected.**
- Free-text personal goal: Personal free text becomes special-category data in labels and snapshots (DPIA says fieldSnapshot is unencrypted structural metadata). It also needs encrypted variable substitution, enlarges the monitoring burden, and tempts AI or NLP use.
- Routing goal-specific content with MaterialBranchRule: Branching would be enabled for the study, with its MDR assessment and failure modes (cascade deletes on field edit). A static echo of the chosen label achieves personalisation with no logic.
- Sleep diary with bed/wake times and computed sleep efficiency or windows: A classic MDSW trigger (computation on health data supporting a treatment decision) beyond MDCG step-3 storage and communication.
- Participant-facing 'X av 7 dagar' or streaks to boost adherence: Patient-facing aggregation of own responses, explicitly listed in CLAUDE.md as an MDR threat.
- Editing live Material with Material.version as the version record: Version is cosmetic, is not recorded at delivery, and the page renders live content, so delivered content cannot be reconstructed (contradicts IUD §Research Instrument Framing item 2).

**Reuse.** /home/user/egenvard/src/components/patient/page-renderer.tsx; /home/user/egenvard/src/app/[locale]/(patient)/material/[token]/page.tsx; /home/user/egenvard/src/app/api/materials/export/route.ts; /home/user/egenvard/src/app/api/materials/import/route.ts; /home/user/egenvard/src/app/[locale]/(admin)/pages/group-test/page.tsx; /home/user/egenvard/docs/regulatory/adhd-parent-material-design.md; /home/user/egenvard/docs/regulatory/materialguide-ai.md; /home/user/egenvard/src/components/patient/group-progress-bar.tsx

**Risks.**
- Co-design may push for motivational feedback or streaks; the boundary is documented in an ADR and the terminology test
- Excluding sleep restriction may weaken the intervention relative to CBT-I evidence; a sponsor trade-off recorded in the MDR memo
- Release freeze slows the fixing of typos mid-RCT; handled as a minor release with a documented 'no amendment needed' assessment

**Open questions.**
- Does the protocol require sleep-restriction elements or bed/wake times? If yes, a sponsor MDR question arises (D13).
- How many recommended goals are there, and may participants change goal during the 28 days?
- Who in the research team owns the content (approves releases): the PI?

## D7 — Twice-weekly clinician feedback channel, AI, worklist, fidelity, inbound replies, contamination guard

**Recommendation.** Channel: a neutral notification SMS plus a token link to read the clinician's message ('Du har ett nytt meddelande från studien: <länk>'). The message text is never in the SMS body. Reuse the Veckoöversikt send path, extended for study mode. The clinician opens a participant, sees raw decrypted checklist and questionnaire entries for the window since their last feedback (default from = last sentAt), writes free text (cap 1,000 chars, no SMS segment limit) and clicks send. A WeeklyReview row is stored with the encrypted message, reviewedResponseIds, participantId, courseId, courseDay, deliveryMode=token_link and accessTokenId (purpose feedback_message, valid 14 days). The consent and arm check runs before the row is created (fixing the orphaned 'pending' row). The 46elks delivery callback maps to the notice SmsSchedule, and the first page open sets readAt as a factual read receipt. Every feedback page carries the static crisis block (D8). AI suggest: OFF for the study instance (WEEKLY_REVIEW_AI_ENABLED=false, NEXT_PUBLIC_WEEKLY_REVIEW_AI_ENABLED=false, Patient.aiSuggestionsEnabled forced false in study mode). A unit test asserts that the study-mode config disables it and that src/lib/ai/weekly-review-suggest.ts is unreachable from /api/study/*. Worklist: 'Planerad återkoppling' lists intervention-phase participants whose protocol feedback day (ProtocolVersion feedbackDays, default course days 4, 7, 11, 14, 18, 21, 25, 28) is today or overdue, plus date of last sent feedback. Ordering is by course day and time only; it is derived solely from the protocol calendar and the clinician's own sends, never from participant responses. An optional, PI-approved static phrase bank may be part of the ContentRelease, inserted manually by the clinician, with no variable substitution from responses. Fidelity: WeeklyReview history GET (a new route), a per-participant timeline of feedback sent, delivered and read, and exported feedback events (count, timing, message hash and length, no text in the analysis export) for CONSORT 24a. Feedback shortfalls are counted offline and recorded as deviations by the clinician lead. Inbound SMS: every non-STOPP inbound message is stored encrypted as an InboundMessage, matched to all participants with that phoneHash, audited, and turned into a ReviewItem (D8). There is no auto-reply. The welcome SMS, information sheet and every study page state 'Svar på SMS läses av studiens personal vardagar inom en arbetsdag. Vid akut läge: 112, 1177, Självmordslinjen 90101.' Contamination guard: the feedback send and the feedback worklist refuse (409, audited study.feedback_refused_arm) any participant who is not in an active InterventionCourse (intervention arm days 1–28, pilot, or wait-list crossover days 1–28). The materialiser likewise refuses daily schedules for a wait-list participant before crossover. What would change this: if the pilot shows feedback read rates that are clearly inadequate (e.g. under 50% opened) and the controller accepts the DPIA risk in writing, switch to plain-text SMS with a written content rule (no diagnoses, no symptom words) via an ADR plus IUD and ToS/DPA amendments.

**Rationale.** The token-link variant keeps every property that makes Veckoöversikt non-device: a named human, click-to-send, raw data visible only to the clinician, encrypted storage, audit. It also removes health content from the SMS channel, which is the largest residual privacy risk in the protocol. Disabling AI removes a sub-processor, an AI Act transparency analysis and a source of uncontrolled intervention variation. A protocol-calendar worklist supports twice-weekly fidelity without using participant behaviour as a trigger.

**Regulatory analysis.** IUD v2.2 §Therapist-Authored Patient Communication constraints 1–7 (l.398–432). Constraint 6 ('No material access token is attached… plain text') is deliberately varied for study mode: IUD v2.3 adds 'study-mode variant: message delivered behind a message-only token that grants no material access', assessed under Commitment #12. ToS §10.2 and DPA §4.2.4 are reconciled in ToS v2.2 and DPA v1.3 (feedback text never in SMS). DPIA R13 (46elks traffic history ≤90 days; LEK traffic data 60 days). IUD §AI-assisted drafting (l.434–497) and the kill switch; ai-suggestion-feature-mdr-analysis.md §5.2 rests on Art. 9(2)(h) only and so does not cover a 9(2)(j) research controller. AI Act Art. 50 applies from 2026-08-02 and Art. 2(6) is likely unavailable (UNVERIFIED-verbatim); both are moot with AI off. CONSORT 2025 item 24a (fidelity). IUD §Clinical Responsibility (no alerts or reminders based on recipient interactions): the worklist is based on the protocol calendar and staff actions and is documented as such in IUD v2.3 and an ADR. ToS §6.3 (not for emergencies) is reflected in the crisis text.

**Alternatives rejected.**
- Plain-text clinician SMS (current Veckoöversikt constraint 6): Personal feedback on sleep and recovery is health information in the SMS body. It breaches ToS §10.2 and DPA §4.2.4 literally, persists in the 46elks dashboard up to 90 days (DPIA R13), and is exposed on lock screens and shared or employer phones of young retail employees.
- Enable the Mistral AI suggest for clinicians: The agent's instructions forbid advice on sleep schedules (ai-agent-instructions-v1.md l.95–96), so it cannot draft this feedback. It would send minors' responses to a sub-processor not covered by the ethics application, change how intervention content is produced (CONSORT-EHEALTH version freeze), and import the unresolved legal items in ai-suggestion-feature-mdr-analysis.md §8.
- Auto-scheduled or templated feedback built from responses: Violates IUD Veckoöversikt constraint 4 (no message sent on a schedule or by rule) and CLAUDE.md (algorithmic drafting of clinical text).
- Static auto-reply to every inbound SMS: Technically content-independent, but it is an automated message triggered by participant interaction and invites a strict-reading conflict with IUD §Clinical Responsibility. Stating response times and crisis numbers up front achieves the same safety goal with no automation.
- Keyword detection on inbound SMS (e.g. 'självmord') to prioritise: Content-based triage is automated monitoring and decision support, the core MDR threat.

**Reuse.** /home/user/egenvard/src/app/api/patients/[id]/weekly-review/route.ts; /home/user/egenvard/src/components/admin/weekly-review-panel.tsx; /home/user/egenvard/src/components/admin/weekly-review-column.tsx; /home/user/egenvard/src/app/api/sms/webhook/route.ts; /home/user/egenvard/src/lib/tokens/generate.ts; /home/user/journalsystem/src/app/api/webhooks/46elks/delivery/route.ts

**Risks.**
- The extra click lowers the feedback read rate, which could dilute the intervention effect; measured in the pilot with a pre-defined fallback
- Inbound messages arriving at night or on weekends wait until the next working day; mitigated by explicit crisis information and the stated response time
- Clinician workload: about 80 active participants × 2 per week = about 160 messages per week at the RCT peak; staffing is a sponsor item

**Open questions.**
- Confirm the token-link delivery for feedback and the pilot fallback criterion
- Feedback days per week: fixed course days (default 4, 7, 11, 14, 18, 21, 25, 28)?
- Response-time commitment for inbound SMS (default: within one working day)

## D8 — Safety monitoring and referral routine within the MDR boundary

**Recommendation.** The platform provides a completeness-guaranteed human review queue. The routine itself is a sponsor-owned SOP (docs/studies/afa-20260248/sops/sakerhetsuppfoljning-sop.md, signed by the PI). ReviewItem rows are created in the same transaction as every questionnaire submission (screening/T0–T4), every inbound SMS, and each participant's daily checklists grouped per course week. Checklists are also marked reviewed when a feedback message lists them in reviewedResponseIds. Queue UI: oldest first, paginated, true total count, age in working hours. Visible metadata: study code, first name, item kind, received time, course day. No content-derived highlighting, colour, score, sum, threshold, sort or filter by value, and no search over content. The clinician opens the item, reads raw answers, and marks it reviewed (audit study.review_marked with participantId). Completeness invariants, tested: every submission has exactly one ReviewItem; the queue count equals the DB count of unreviewed items (no take:50 cap; this fixes /api/patients/unread-responses for study use). A content-independent process SLA monitor ('oldest unreviewed item > 1 working day') shows on the compliance dashboard as ComplianceTaskKind safety_queue_sla. It reports backlog age, never content or participant risk. Platform data collection avoids risk items: no suicide-risk or self-harm questions in self-report (acute-risk exclusion is assessed in the oral call, D4), because an asynchronous login-free channel cannot guarantee a timely response. Crisis information is a versioned InformationDocument(kind=crisis_info) shown in the footer of every participant page, in the information sheet and in the welcome SMS link: 112, 1177, Självmordslinjen 90101, plus 'Studien är inte en akutverksamhet'. Referral: when a clinician judges serious deterioration (outside the platform, from raw data and contact), they follow the SOP. They call the participant and advise seeking care (vårdcentral/1177/psykiatrisk akutmottagning, or företagshälsovård only if the participant chooses it), or actively refer with the participant's explicit consent to disclose. The research system records only a SafetyEvent: kind, date, destination category, disclosureConsent given/declined/not_applicable, and journaledByCareProvider yes/no. There is no clinical free text. Journalföringsplikt: routine protocol activity (reading data, protocol feedback) is research documentation in the study system. Any individual clinical assessment or referral contact by a legitimerad clinician is treated as hälso- och sjukvård and documented in the employing vårdgivare's ordinary journal system (e.g. SLSO TakeCare), never in Egenvård, whose journal module is disabled in study mode. This default holds pending a legal opinion. Secrecy boundary: disclosure from research records to care or to företagshälsovård happens only with the participant's explicit consent obtained in the call. Default practice is 'participant contacts care themselves' with no data disclosure. Nothing is ever disclosed to the employer. What would change this: a legal opinion that all protocol feedback is hälso- och sjukvård would require a vårdgivare (SLSO) to journal every feedback contact in its own system. Egenvård would still not become the journal.

**Rationale.** The ethics commitment is that a clinician continuously monitors data and refers participants who deteriorate. A queue ordered only by time, which guarantees every item is read by a named person, meets it without the platform judging anything. Keeping clinical assessments in a vårdgivare's journal keeps both legal regimes clean: research records under the controller's archive plan, care records under PDL. Measuring only backlog age protects timeliness without content-based automation.

**Regulatory analysis.** IUD v2.2 §Boundaries (l.256–272: 'NOT … a patient or participant monitoring system', 'not … emergency or crisis intervention'); §Unanswered Material Reporting (no prioritisation or automated follow-up); §Clinical Responsibility. IUD v2.3 must add §Study safety review queue (time-ordered, completeness-guaranteed, content-blind) and record the SLA monitor as content-independent process monitoring. LMV reply (journalsystem/docs/läkemedelsverket-correspondance.md): showing individual answers without processing 'kan vara en avgörande omständighet' for non-qualification. journalsystem risk-form-scoring.md §5.3 ('Inga automatiska varningar'), H5 delayed review. PDL (2008:355) 3 kap. 1 § ('Vid vård av patienter ska det föras patientjournal') and 3 kap. 3 § (legitimerade under PSL 2010:659 4 kap.); prop. 2007/08:126 on research integrated with care. Whether study monitoring or referral triggers journal duty is UNVERIFIED and needs a legal opinion. OSL (2009:400) 24 kap. 8 § research secrecy and the outer secrecy boundary (SOU 2023:76); the disclosure ground at referral is consent, and the exact OSL provision (10 kap.) is UNVERIFIED. ToS §6.3. CONSORT 2025 harms reporting is served by SafetyEvent counts.

**Alternatives rejected.**
- Automated deterioration flags (e.g. ISI increase, PSS above cut-off) or risk ranking: Computed interpretation used as decision support; CLAUDE.md MDR list, IUD §Boundaries 'NOT a patient or participant monitoring system', and the LMV reply (processing data to support clinical decisions can qualify).
- Keep the existing unread-responses queue (take:50, newest first): Older unread submissions silently drop out of view at about 80 active participants, a real safety hole.
- Suicide-risk item (e.g. PHQ-9 item 9) collected via the platform: Creates an expectation of timely response that an asynchronous channel cannot meet, and materialguide-sv §2 forbids risk questions in materials.
- Use Egenvård's journal module for referral documentation: Mixes care and research records in one system across the outer secrecy boundary, imports PDL 10-year retention into a research archive, and relies on break-glass and aktivt val, which do not work (digest eg-clinician-audit-export).
- Ignore inbound SMS (current behaviour): Distress replies to clinician feedback would be lost, contradicting the ethics commitment to continuous monitoring.

**Reuse.** /home/user/egenvard/src/app/api/patients/unread-responses/route.ts; /home/user/egenvard/src/app/api/patients/[id]/responses/[tokenId]/read/route.ts; /home/user/egenvard/src/components/admin/unread-responses.tsx; /home/user/egenvard/src/lib/compliance/kinds.ts; /home/user/egenvard/src/lib/compliance/monitors.ts; /home/user/journalsystem/docs/risk-form-scoring.md

**Risks.**
- Clinician absence (holiday) stalls the queue; the SOP requires a deputy clinician and the SLA monitor makes the backlog visible
- A clinician misses a deterioration signal in raw data; residual human-factors risk addressed by training and SOP, not automation
- The legal opinion may require journaling of all feedback; the design absorbs this because journaling happens in the vårdgivare's system

**Open questions.**
- Obtain the legal opinion on journalföringsplikt for protocol feedback versus individual assessment (who: Region Stockholm legal)
- Which vårdgivare and journal system do study clinicians document clinical contacts in?
- Review SLA (default: within one working day) and deputy arrangement

## D9 — Follow-up assessments, instruments, licensing, windows and non-response handling

**Recommendation.** Instruments: ISI (primary; Morin) and PSS-10 (Cohen; Swedish version as named in the ethics application, e.g. Nordin & Nordin 2013, UNVERIFIED). Turnover intention uses the protocol-named scale (a Swedish 3-item scale such as Sjöberg & Sverke 2000 is likely, UNVERIFIED). Sickness absence is self-reported days absent in the last 3 months (wording fixed in the protocol; no register linkage unless decided in D4). Recovery behaviour has two parts: the daily checklist registrations (primary, 'registreras via SMS-plattformen') and, at timepoints, the protocol-named recovery questionnaire (e.g. Recovery Experience Questionnaire, Swedish version UNVERIFIED). Each instrument is added to the catalogue as a code-defined template (src/lib/materials/study-instruments.ts) with verbatim licensed Swedish wording supplied by the PI, instrumentCode and itemCode (isi_1…isi_7, pss_1…pss_10), explicit optionScores (R14 pattern; PSS items 4, 5, 7, 8 reversed, documented in the codebook), source citation, licence holder, licence reference and the date the licence was confirmed. journalsystem seed wording is used only as a scaffold and is replaced before G3. Mode: these are captureOnly study instruments. Raw items and option scores are frozen in the MaterialVersion snapshot and fieldSnapshot. No totals, subscales, range labels or thresholds are displayed anywhere for T0–T4 outcomes, including the clinician view. The patient-responses scoring code (computeScaleTotal) is bypassed for captureOnly materials. Scoring and reverse-keying happen offline from the codebook. One narrow exception: the screening instrument sum needed for the protocol's inclusion criterion is shown to the eligibility reviewer only, as a bare mechanical sum from the single tested scoring module (ported journalsystem scoreValue/scoreResponses, without matchRange/getScoreLabel), with no label or cut-off comparison. Windows per D3, one invitation SMS at window open. Server-side validation of every value against field type and options, one submission per token and field (unique constraint, 409), no empty-string rows for unanswered optional fields. Non-response: no automated reminders. The coordinator sees a factual list 'Öppna fönster utan svar' (time-based: window open, no submission) and may deliberately re-send per participant or as a confirmed batch with per-participant audit. The maximum (default 2 re-sends per timepoint) and earliest day are protocol parameters, logged as ContactAttempt(method=sms_resend). For T4, and optionally T2/T3, the protocol may add a coordinator phone call (ContactAttempt phone_call). Licensing: before G3 the PI confirms ISI and PSS licence terms for a grant-funded academic RCT (ISI licensing reportedly via Mapi Research Trust/ePROVIDE, UNVERIFIED) and records the licence in the instrument metadata and in docs/studies/afa-20260248/instruments.md. What would change this: if pilot data or a projection shows T1 response well below the 70% feasibility target and human re-sends are not sustainable, the operator may propose an IUD amendment for 'protocol-fixed, content-independent administrative reminders for research questionnaires', with a fresh MDR assessment, before building automated reminders.

**Rationale.** Raw capture with frozen option scores is the minimum the offline LMM ITT analysis needs and the most defensible non-device posture. It also resolves the materialguide vs IUD contradiction for this study: instruments are allowed, interpretation is not. Human-triggered re-sends use an IUD-assessed feature (factual unanswered listing) and keep follow-up effort visible and auditable.

**Regulatory analysis.** IUD v2.2 §Subscale Scoring (l.380–396) permits mechanical summation with published ranges; materialguide-sv §2 (l.85) and materialguide-ai §2 (l.82) ban standardised instruments. Reconciled in IUD v2.3 and materialguide-sv v1.2 as 'captureOnly research instruments: raw storage, no on-platform scoring except the bare screening sum to the eligibility reviewer'. LMV reply: psychometric digital tests that interpret scores must be CE-marked; collecting and presenting data to support decisions can qualify (journalsystem/docs/läkemedelsverket-correspondance.md). IUD §Clinical Responsibility (no reminders based on unanswered materials) and §Unanswered Material Reporting (factual listing, human follow-up). Instrument licensing per the screening-instruments.ts header note (BSI excluded for licensing); ISI/PSS terms UNVERIFIED. SPIRIT 2025 item 26 (data management, coding). CONSORT 2025 participant flow (attrition per timepoint from ParticipantEvent statuses).

**Alternatives rejected.**
- Automated reminder on non-completion (e.g. day 3 and 7 of window): As written, IUD §Clinical Responsibility forbids reminders based on unanswered materials. It is probably not an MDR trigger on its own, but amending the load-bearing document for convenience weakens it; human-triggered re-sends achieve the same.
- Fixed reminder sent to everyone regardless of completion: Response-independent, but confusing and burdensome for those who already responded, and it wastes SMS.
- Display ISI/PSS totals and published ranges to clinicians (allowed by IUD §Subscale Scoring): Not needed for the study (analysis is offline). It conflicts with materialguide-sv §2 and the LMV letter's 'ingen poängberäkning' framing, and adds a labelled-score surface the LMV reply flags. Stance A takes the smaller surface.
- Outcome questionnaires in a separate eCRF (REDCap): See D1: second participant channel, linkage key, split audit trail.
- Port journalsystem ISI/PSS templates as-is: Paraphrased wording, unverified licence, PSS reverse scoring not applied, interpretive range labels attached.

**Reuse.** /home/user/egenvard/src/lib/materials/screening-instruments.ts; /home/user/egenvard/src/lib/materials/system-templates.ts; /home/user/egenvard/src/app/api/form-responses/route.ts; /home/user/egenvard/src/app/api/patients/unanswered-materials/route.ts; /home/user/egenvard/src/app/api/sms/bundle/route.ts; /home/user/journalsystem/prisma/seed-forms.ts; /home/user/journalsystem/src/lib/forms/option-scores.ts; /home/user/journalsystem/src/lib/forms/scoring.ts; /home/user/journalsystem/docs/form-scoring-references.md

**Risks.**
- Licence costs or terms for ISI may require a fee or restrict electronic administration
- Human re-send workload at the 12-month follow-up across 160 participants
- Clinicians who see no totals might compute mentally or inconsistently; acceptable because clinical judgement is theirs and outcome analysis is offline

**Open questions.**
- Exact instrument list, Swedish versions and licence status (PI to supply verbatim texts)
- Maximum number of re-sends per timepoint, and whether phone follow-up is used at T4
- Does eligibility use an ISI and/or PSS cut-off (then the bare screening sum is shown to the reviewer)?

## D10 — Withdrawal, STOPP, lost to follow-up and data-subject requests

**Recommendation.** One service, withdrawParticipant(participantId, scope, source) in src/lib/study/withdraw.ts, runs in a single transaction with a fail-closed audit. It writes a Withdrawal row and the status event, cancels all pending and sending SmsSchedule rows, revokes all AccessTokens, closes open ParticipantEvents (status cancelled) and ends active courses. It is idempotent. Scopes: (a) all_further_participation, the EPL 19 § withdrawal: immediate, no further contact or data collection. (b) daily_sms_only: stops the remaining daily checklists but keeps follow-up questionnaires; offered only on the self-service page. Sources: (1) SMS STOPP with tolerant matching (trim, case-insensitive, strip punctuation: STOPP/STOP/'stopp.'), applied to every participant with that phoneHash. Defined in the information sheet as 'Avsluta allt deltagande via SMS = inga fler SMS från studien', i.e. scope (a), followed by one confirmation SMS. (2) A self-service 'Avsluta deltagande' link in every participant page footer, with a choice between (a) and (b) and a confirmation click. No OTP, because withdrawal must be easy. No reason asked. (3) Staff-recorded withdrawal (phone call), entered by coordinator or clinician. The scheduler also checks participant status at claim time as a belt-and-braces guard. Data collected before withdrawal is retained and usable in the ITT analysis as stated in the information sheet; the export flags withdrawal date and scope. Lost to follow-up is never a system status. The system records factual per-timepoint outcomes (completed / window_closed) and contact attempts; LTFU is an offline analysis classification. Data-subject requests: a DataSubjectRequest register (access, rectification, erasure, objection, OSL disclosure). Every request is forwarded to the controller within 2 working days (DPA instruction). The system executes only the controller's recorded decision. For access requests it produces a per-participant extract (identity plus research data) through the data manager. For erasure it never auto-deletes: Art. 17(3)(d) and archive law are assessed by the controller, and execution is logged. Withdrawal does not mean erasure.

**Rationale.** Three separate events (stop intervention SMS, withdraw from research, data-subject request) have different legal bases and must not be collapsed. A single transactional service called from all channels removes today's inconsistencies: the scheduler ignores Patient.status, discharge does not cancel, withdrawConsent cancels only 'pending', and STOPP fails under RLS.

**Regulatory analysis.** EPL (2003:460) 19 §: 'Ett samtycke får när som helst tas tillbaka med omedelbar verkan. De data som har hämtats in dessförinnan får dock användas i forskningen' (three independent search extracts, UNVERIFIED-verbatim); EPM says no reason is needed. Prop. 2025/26:260: continued use is still processing needing GDPR assessment. GDPR: the basis is 6(1)(e)/9(2)(j), not consent, so Art. 7(3) does not drive erasure; Art. 21(6) objection is limited for public-interest research; Art. 17(3)(d) research exemption; Art. 28(3)(e) processor assistance with requests. DPA v1.2 line ~231 (erasure subject to the ethics-approved plan) and line ~235 (STOPP is SMS-only, to be amended). IUD v2.2 §Material Bundles…SMS STOPP (update semantics in v2.3). Arkivlagen (1990:782) and the BG-plan Forskningsverksamhet v2.0 ('får inte gallras utan … stöd i lag eller myndighetsbeslut', search extract, UNVERIFIED-verbatim). TF/OSL: requests for allmänna handlingar are handled by the authority (D11).

**Alternatives rejected.**
- STOPP withdraws only SMS consent (current sms_communication semantics): Ambiguous for research participants, who reasonably read STOPP as leaving the study. The study cannot run without SMS, so an undefined half-state results.
- Require OTP or reason for self-service withdrawal: Makes withdrawal harder than joining, against EPL 19 § and EPM guidance (no reason needed).
- Delete data on withdrawal or on erasure request: EPL 19 § allows use of earlier data (search extract), ITT needs it, and records are allmänna handlingar that may only be gallrade on legal or authority decision.
- Automatic 'lost to follow-up' status after missed windows: An automated classification that could also suppress later invitations, i.e. response-dependent delivery logic.

**Reuse.** /home/user/egenvard/src/app/api/sms/webhook/route.ts; /home/user/egenvard/src/lib/consent/state-machine.ts; /home/user/egenvard/src/app/api/integration/education/end-program/route.ts; /home/user/egenvard/src/app/api/export/route.ts; /home/user/egenvard/src/lib/validation/schemas.ts

**Risks.**
- A third party with access to the participant's phone could withdraw them; accepted (low impact, reversible only by re-consent per protocol)
- Confusion between scope (a) and (b) on the self-service page; plain-language testing in the pilot
- The controller is slow to decide data-subject requests; DPA sets deadlines

**Open questions.**
- Confirm STOPP = withdrawal from all further participation, plus the 'only stop daily SMS' option
- Can a withdrawn participant re-join (new consent)? Default: no
- Controller contact point and deadlines for data-subject and OSL requests

## D11 — Research data export, codebook, key separation, CONSORT counts, archiving, retention and OSL requests

**Recommendation.** Exports are jobs started by the data_manager, written to an encrypted file drop and audited with SHA-256 per file. Only the data manager downloads; files go to the controller's secure storage, never by e-mail. (1) analysis_blinded: long format keyed by studyCode, with arm as an A/B code. Tables: participants (stratum, birth-year band, gender category, ageAtConsent, recruitment channel code, subStudy, withdrawal day and scope); responses (studyCode, timepoint, instrumentCode, itemCode, raw value, optionScore, materialVersionId, release, days since randomisation, invite and submit day offsets); checklist_days (studyCode, courseKind, courseDay, schedule status, delivered, opened, submitted, item values); feedback_events (courseDay, sent, delivered, read, messageLength, no text); review and safety counts (SafetyEvent kind and category only); contact attempts; deviations. Calendar dates are replaced by day offsets, plus year-month of randomisation for season. (2) analysis_unblinded: arm labels, after SAP lock, with PI plus data-manager co-approval. (3) key_file: studyCode ↔ first name and phone, PI plus data-manager two-person approval, stored separately by the controller and never given to the statistician. (4) consort_counts: interest registrations, consented, screened, eligible, randomised per arm, course started and completed, per-timepoint completion and withdrawals. These are mechanical counts of administrative states, researcher-side only. (5) codebook and data dictionary (JSON plus PDF): instrument source, Swedish item wording hash, option scores, reverse keying, content release history and system version tags. (6) participant_extract for data-subject or OSL requests. Free text (feedback messages, inbound SMS) is excluded from analysis exports; a restricted qualitative export exists only if the protocol needs fidelity coding. Adherence and the >70% feasibility metric are derived offline from checklist_days; the platform computes no per-participant adherence. Retention: in study mode the enforce-retention job (journal, meeting and audit purge) and cleanup-expired-tokens are disabled. Tokens are never deleted (they are the denominator), and the audit log is kept to handover; the 5-year purge is removed because it conflicts with audit-triggers.sql. RetentionDecision rows (controller gallringsbeslut reference, data class, action, effective date) are the only thing that can drive deletion, executed by a dry-run-then-apply job (journalsystem retention-check.ts pattern) with audit. Archiving: at data lock (about Nov–Dec 2029) the system builds an archive_package for the forskningshuvudman's archive (Regionarkivet / BG-plan Forskningsverksamhet v2.0): all research data, consents with their information-document versions, EthicsApprovals, ContentReleases, randomisation list and allocations, audit log, export manifests and the regulatory doc set at tag. Formats are CSV/JSON plus PDF/A for documents, with a checksum manifest and handover protocol. After the controller's written receipt the processor deletes production data and lets backups age out (Object Lock period ≤ project end + 90 days), per DPA. OSL 24 kap. 8 § and TF requests: received or forwarded to the controller, which does the secrecy review. Egenvård never discloses directly; the processor supplies the participant_extract on the controller's instruction, logged in DataSubjectRequest(kind=osl_disclosure).

**Rationale.** The platform's job ends at a faithful, versioned, pseudonymised raw export plus a complete archive package. Analysis, adherence and CONSORT interpretation are the researchers'. Separating the key file and blinding the arm until SAP lock are standard Art. 89(1) and research-integrity safeguards. Archive law reverses the usual GDPR deletion default for a public-authority controller, so deletion happens only on a recorded decision.

**Regulatory analysis.** GDPR Art. 89(1) (pseudonymisation, minimisation), Art. 5(1)(e), Art. 28(3)(g) (return or delete at end of service). Dataskyddslagen (2018:218) 3 kap. 6 § for archiving after the project (search extract; do not cite 3 kap. 6–7 §§ as the research basis). Arkivlagen (1990:782; § numbers UNVERIFIED); Regionarkivet: 'Ingen enskild anställd får fatta beslut om gallring' and the BG-plan Forskningsverksamhet v2.0 (search extract, UNVERIFIED-verbatim); KI DHP: consents kept as long as identifiable data (older version, UNVERIFIED). OSL (2009:400) 24 kap. 8 § (personal-circumstances secrecy at most 70 years; damage test UNVERIFIED). SPIRIT 2025 item 26; CONSORT 2025 flow diagram; CONSORT-EHEALTH 6a-ii. IUD v2.2 §Research Responsibility ('does not perform statistical analysis') holds because exports are raw. IUD §Automated Retention Enforcement and DPIA R8 must be corrected (code runs daily and purges journal and audit rows) and the study-mode exemption documented. The DPIA and Art. 30 audit retention conflict (5 vs 10 years) is resolved for the study instance as 'retained until archive handover'.

**Alternatives rejected.**
- Reuse /api/export (GDPR Art. 20 JSON): Identifying (decrypted name and phone), per-patient, not long format, excludes weekly reviews, and crashes on bundle schedules.
- On-platform adherence or feasibility dashboards: Computation over participant interactions, with pressure to show them to clinicians or participants; offline derivation is sufficient and smaller.
- Keep the hard-coded retention jobs with study exemptions: Fail-safe direction is wrong: a misconfigured exemption deletes primary-outcome data or allmänna handlingar. Disabled-by-default plus decision-driven gallring fails safe.
- Calendar dates in analysis export: Indirect identifiers. Day offsets suffice for the LMM; year-month is kept for season.

**Reuse.** /home/user/egenvard/src/app/api/export/route.ts; /home/user/egenvard/src/jobs/sms-worker.ts; /home/user/egenvard/scripts/audit-triggers.sql; /home/user/egenvard/src/lib/db/encryption.ts; /home/user/journalsystem/scripts/retention-check.ts; /home/user/egenvard/src/app/api/patients/[id]/access-log/route.ts

**Risks.**
- Decryption failure silently writes '[decryption failed]' in exports; exports must fail loudly (a test asserts this)
- The archive format may not match Regionarkivet's e-archive requirements; agree a format early (G4)
- Small cells in group-level reports to social partners; reports are produced offline by researchers with a small-cell suppression rule (e.g. n<5) in the DMP, and the platform has no stakeholder view

**Open questions.**
- Which archive authority and BG-plan apply (Region Stockholm vs KI DHP), and the required e-archive format?
- Gallringsbeslut for interest registrations, screen-failure data and (if any) audit log after handover
- Who acts as data manager, and where are the key file and exports stored at the controller?

## D12 — Platform hardening prerequisites and journalsystem ports

**Recommendation.** Before G0, i.e. before any study feature merges. H01: single pnpm lockfile (delete package-lock.json; node-linker=hoisted per CLAUDE.md quirk); Dockerfile and CI on pnpm --frozen-lockfile; replace `npx next lint` with `eslint .`; add `typecheck` and `prepare` scripts and the .githooks/pre-commit (typecheck plus schema-without-migration guard); CI green; branch protection with required checks and enforce_admins ON. H02: security upgrade to the latest patched Next 16.5.x, next-auth 4.24.15, prisma ≥7.10.1, nodemailer 10.x, zod ≥4.6.6, @tiptap ≥3.30.5, next-intl ≥4.17; Node 24 LTS in Dockerfile and CI (Node 22 EOL 2027-04-30, general knowledge, verify); blocking audit gate at high; Renovate with minimum release age. H03: compose binds 127.0.0.1:4500; provisioning key report written outside the repo and .gitignore/.dockerignore entries; Secure cookies; mock BankID and dev-links routes deleted or NODE_ENV-gated; JOURNAL_SIGN_KEY, APP_DATABASE_URL and ALERT_* in all env templates; env-parity test plus sync-env-prod; deploy-update.sh {…} grouping plus re-exec guard; /api/version; /api/health with SELECT 1 and worker heartbeat. Before G3 (pilot). H04: DB roles. The app connects as a non-superuser LOGIN role with least-privilege grants; the worker has its own role; DDL only via the migrator. REVOKE UPDATE/DELETE on append-only research tables (research_consents, allocations, randomisation_slots used, audit_log, form_responses, withdrawals) plus triggers. In the study instance the therapist-keyed RLS policies are dropped and docs corrected (ToS §8.2, CLAUDE.md, architecture.md) to 'isolation = dedicated instance + app-level capabilities + DB grants', via an ADR. Remove the invoices references and run psql with ON_ERROR_STOP=1. H05: audit is fail-closed and transactional for study actions; AuditLog gains studyId, participantId and actorRole; the trusted IP comes from request-ip.ts; per-participant audit rows for study list views; classifyAuditAction is extended so logguppföljning covers study actions. H06: token and submission integrity per D3/D9: smsScheduleId, access counted on interaction, unique (token, field), server validation, server timestamps only, base64url tokens. H07: dedicated worker, atomic claim, idempotency key, quiet hours, fetchWithTimeout, requireBaseUrl, 'created' handled, tz on all schedules; webhook IP allowlist (ELKS_TRUSTED_IPS) plus timingSafeCompare plus terminal-state guard; delivery mapping for feedback notices; inbound storage; numeric sender enforced. H08: MaterialVersion, release freeze, snapshot-first readers. H09: retention jobs disabled in study mode (D11). H10: backups via the journalsystem chain: daily logical plus weekly basebackup plus encrypted WAL (AES-256, PBKDF2) to Swedish S3 with Object Lock, pitr-restore.sh, fixed backup-verify (no invoices), documented RPO ≤5 min and RTO ≤4 h, with restore-drill evidence on staging. H11: monitoring through an external uptime check from an EU location (self-hosted, e.g. Uptime Kuma on a separate Swedish VM), a daily-dispatch dead-man switch (due rows unclaimed after 10 min), the cron-watchdog port (Fortnox, bounce and journalsystem paths pruned) and alert.sh (SMTP_PASS rename). Logs carry no participant content and are kept 90 days. H12: MFA mandatory for every account (journalsystem two-fa-gate pattern, TOTP enrolment UI); per-person accounts; StudyMember.validTo deactivates access. H13: study-mode module disablement with tests that disabled routes return 404. H14: WCAG 2.1 AA for participant pages (axe-playwright in CI) plus accessibility statement. H15: OWASP ZAP baseline against staging in CI and a threat model. Before G5 (RCT). H16: external penetration test by a Swedish firm on prod-equivalent staging, findings closed. H17: PostgreSQL 16 → 17/18 major upgrade completed (PG16 EOL Nov 2028 falls inside follow-up, general knowledge, verify). H18: randomisation OQ on staging (D5). H19: second restore drill. H20: load test of same-minute sends and webhook bursts. Deferred, via ADR: membership-keyed RLS, BankID/Idura, journal-module fixes (break-glass, aktivt val), which are unused in study mode. Port from journalsystem: request-ip.ts, 46elks delivery route pattern, fetch-with-timeout.ts, base-url.ts, api-key-compare.ts, errors.ts/parseBody (withApi adapted with transactional audit), the permissions.ts style, option-scores.ts plus scoreValue/scoreResponses only, ISI/PSS item scaffolds, the backup/WAL/PITR scripts, cron-watchdog.sh, alert.sh, sync-env-prod.sh plus env-parity.test.ts, deploy-update.sh guard plus deploy-script.test.ts, health/version routes, ci.yml (changes job, schema smoke test, audit gate, image scan), schema-change-comment.yml, pre-commit, PR template, doc-consistency test pattern, utlatande-otp (generalised), the group-dispatch fan-out pattern, and the process docs (ADR, plan, progress tracker, andringsstyrning, risk file, human-review checklist). Never port: src/lib/ai/* interpretive stack, matchRange/getScoreLabel/calculateScore labels, score-trend.tsx, care-plan goal-progress, form-journal-text, Fortnox, PatientContact consentToShare, consent v2.0 wording, FB 6:13 dual-guardian logic (unless EPM requires it).

**Rationale.** The platform has been dormant for eight months with failing CI, critical advisories, false RPO claims, no real RLS, and audit that fails open. A trial whose primary outcome is recorded on the platform cannot tolerate silent data loss or unverifiable builds. The split follows what each gate exposes. G0 makes changes verifiable. G3 protects real participants and their data. G5 adds the controls that matter for a 3-year, 160-participant trial (pen test, DB major upgrade, randomisation validation).

**Regulatory analysis.** GDPR Art. 32 (appropriate security, testing and evaluation) and Art. 33 (breach handling). Current docs over-claim: ToS §8.2 claims RLS isolation, docs/operations/backup-restore.md claims RPO 1 h, article-30 Activity 3 claims maxAccesses enforcement and Zod validation, and claims an SMS cleanup that does not exist. Under traceability each claim must be made true or corrected (GDPR Art. 5(2) accountability). HSLF-FS 2016:40 audit and access-follow-up patterns are adopted voluntarily for research (formally a vårdgivare regulation). DOS-lagen (2018:1937) for participant pages (UNVERIFIED § numbers). LMV reply #6: follow lifecycle and risk standards even when not a device, so the plan applies IEC 62304-lite and ISO 14971-style practices to the study module. CLAUDE.md §Architecture facts (audit on every patient-data route; name drift withTherapistRLS vs withRLS to be corrected).

**Alternatives rejected.**
- Enable APP_DATABASE_URL with the existing therapist-keyed RLS: Breaks every login-free route (tokens, submissions, STOPP, audit inserts fail silently) and blocks multi-member team access. Half-working RLS is worse than none because it gives false assurance.
- Rewrite RLS keyed on study membership plus SECURITY DEFINER public functions before the pilot: Large and risky right before the pilot. In a single-study instance its marginal value over app capabilities plus DB grants is low; deferred via ADR.
- Keep pg-boss inside the Next.js process: Multiple replicas mean multiple workers and double sends; a failure is invisible to /api/health.
- Start study features on the broken baseline and fix later: Every study PR would be unverifiable (CI red), and critical Next.js and next-auth advisories would be exposed on a public study domain.

**Reuse.** /home/user/egenvard/.github/workflows/ci.yml; /home/user/egenvard/docker/Dockerfile; /home/user/egenvard/docker/docker-compose.prod.yml; /home/user/egenvard/scripts/rls-policies.sql; /home/user/egenvard/scripts/backup-verify.sh; /home/user/egenvard/src/lib/db/audit.ts; /home/user/egenvard/src/lib/db/client.ts; /home/user/egenvard/src/instrumentation.ts; /home/user/journalsystem/.github/workflows/ci.yml; /home/user/journalsystem/scripts/basebackup.sh; /home/user/journalsystem/scripts/pitr-restore.sh; /home/user/journalsystem/docker/pg-config/wal-archive.sh; /home/user/journalsystem/scripts/cron-watchdog.sh; /home/user/journalsystem/scripts/lib/alert.sh; /home/user/journalsystem/tests/unit/ops/env-parity.test.ts; /home/user/journalsystem/src/lib/security/request-ip.ts

**Risks.**
- Dependency upgrades (Next, Prisma, Node 24) cause regressions across 108 routes; mitigated by adding route tests to the study-critical paths first
- Dropping RLS may be read as weakening security; mitigated by an ADR, DB grants and append-only REVOKEs, which are stronger research-integrity controls
- Major upgrades mid-follow-up (2028–2029) are still possible for security; done only in staging-soaked change windows outside timepoint peaks

**Open questions.**
- Budget for an external penetration test before the RCT (and optionally before the pilot)
- Does the controller require its own security review or approval of the hosting set-up (Region IT security)?

## D13 — Regulatory documentation, traceability system, change control, sponsor MDR qualification, trial registration gate

**Recommendation.** ID schemes, with distinct prefixes to avoid journalsystem's collisions: SRC-AFA-nnn for sources (statute paragraph, guideline item, IUD section, ethics decision, grant text), each with status VERIFIED/UNVERIFIED, verifier and date; only humans may set VERIFIED. REQ-AFA-<AREA>-nnn for requirements (areas GATE, SCH, TOK, CNS, ELG, RND, CNT, FBK, SAF, WDR, EXP, RET, SEC, OPS, A11Y). RD-AFA-nnn for regulatory and design decisions, as ADRs in docs/adr/YYYY-MM-DD-slug.md with header 'ID: RD-AFA-nnn'. HAZ-AFA-nnn for study-module hazards (ISO 14971-style file). PRIV-AFA-nnn for study DPIA risks (controller DPIA; processor annex). DEV-AFA-nnn for protocol deviations. CR-AFA-<release> for content releases. G0–G7 for gates. PR numbers act as change records. Trace store: docs/studies/afa-20260248/trace/trace.yaml (machine-readable: sources, requirements with sources, decisions, hazards, tests and verification method), rendered to trace-matrix.md by scripts/trace/render.ts. Guard tests in tests/unit/docs/study-trace.test.ts: every REQ has ≥1 SRC and ≥1 test or a 'manual:' verification; every `REQ-AFA-*` referenced in test titles or code comments exists; every RD referenced exists as an ADR; every compliance doc touched has Version and a history row (doc-header test); a gate report lists UNVERIFIED sources cited by gate-relevant REQs. Test titles start with REQ IDs (e.g. it('REQ-AFA-SCH-003 daily schedule independent of responses')). New document set in docs/studies/afa-20260248/: systembeskrivning.md (Swedish system description for the ethics applications, versioned and tagged); requirements.md; trace/; riskfil-studiemodul.md (HAZ); mdr-plattformsbedomning-studieläge.md (platform-function MDCG 2019-11 rev.1 walk, modelled on ai-suggestion-feature-mdr-analysis.md); templates for sponsor-owned documents: insatsens-avsedda-anvandning-och-kvalificering.md, dpia-studie.md (controller) plus processor annex, art30 controller record; dpa-studiebilaga.md; information/ (participant info, youth info, privacy notice, consent form, crisis info; texts as approved by EPM, with hashes); content/ (design doc modelled on adhd-parent-material-design.md, codesign log, release change log); randomiseringsplan.md (statistician); sakerhetsuppfoljning-sop.md (PI); datahanteringsplan.md plus codebook spec; arkivering-och-overlamning.md; valideringsplan.md and valideringsrapport.md (pilot as system validation; IEC 62304-lite from journalsystem software-lifecycle.md); andringsstyrning-studie.md; tillganglighetsredogorelse.md; regulatory-review-YYYY-MM-DD.md per gate; human-review-checklist-Gn.md per gate; docs/plans/2027-01-afa-20260248-plan.md plus progress tracker. New versions of existing docs: IUD v2.3 (§Study-mode deployments: disabled modules, protocol-scheduled delivery, token-link feedback variant, time-ordered review queue, content-independent SLA monitor, randomisation execution, captureOnly instruments, raw export; fix 'Etikprövningslagen §3' → 4 § p.2 / 3 § and the approval provision; MDCG rev.1 = June 2025; 'five-step'). ai-suggestion-feature-mdr-analysis v1.2 (disabled in the study instance; Art. 50 and Annex III corrections). DPIA v2.5. Art. 30 v2.2 (processor record, Art. 30(2)). DPA v1.3 plus study annex (named processor, hosting, sub-processors, no-employer clause, AI off, gallring and handover). ToS v2.2 (research staff eligibility, §10.2 reconciled, invoices and journal contradictions removed). materialguide-sv v1.2. regelverk.md (research section: EPL incl. SFS 2026:1229, GDPR 89, DSL, OSL 24:8, Arkivlagen, DOS-lagen, lag 2021:600/HSLF-FS 2021:32, AI Act). breach-notification v1.1 (processor→controller 24 h, PI step). informationssakerhetspolicy and riskanalys-journal (remove Anthropic and Backblaze; mark journal scope not applicable to the study instance). ai-advisory-regulatory-roadmap (Annex III misquote). Correspondence: lakemedelsverket request (HSLF-FS 2021:52 → 2021:32), copy of the LMV reply from journalsystem, 46elks DPA follow-up. backup-restore.md, deployment.md, architecture.md, CLAUDE.md (study section). Change control: classes Standard/Normal/Kritisk (journalsystem andringsstyrning.md). Study triggers T1–T9 are answered in every PR template: participant-facing text; timing or frequency; instruments, items or windows; inclusion, exclusion or recruitment; safety routine; data flows, sub-processors or new data categories; randomisation or arms; any CLAUDE.md MDR-list feature (also requires a new MDR memo row); AI enablement. Any 'yes' requires an 'ändringsansökan needed?' assessment decided by the PI for the forskningshuvudman, using EPM's test (affects participant safety or the risk-benefit assessment), recorded as an RD entry. If yes, the EPM amendment Dnr is entered as EthicsApproval(kind=amendment). Code then refuses to activate a ContentRelease or ProtocolVersion not covered by a verified approval. Sponsor MDR qualification: before G1 the forskningshuvudman signs 'Avsedd användning och kvalificering av studieinsatsen'. It covers: the intended purpose (what, for whom, by whom, how, situations, limitations, per LMV reply #3), framed as recovery and sleep-habit education and self-registration support for working young adults with self-reported stress and sleep difficulties, not diagnosis or treatment of insomnia disorder; an MDCG 2019-11 rev.1 step walk per software function, with the core argument that the software only stores and communicates and any effect comes from the educational content and the clinician, as with printed material delivered by post; Recital 19; CJEU C-427/24 (objective function); and a claims audit of ads, registry entry and information texts (no 'förebygga sjukdom', 'behandla insomni'). Conclusion A (not a device): the EPL route as planned. Conclusion B (MDSW): the RCT, and arguably the pilot, is a clinical investigation under MDR Art. 82, needing tillstånd under lag (2021:600) 2 kap. via Läkemedelsverket (forwarded to EPM; EPL 4 a §), sponsor obligations under Art. 62 subset, device identification (ContentRelease plus system tag), SAE/ADE classification of SafetyEvents by the clinician, a CIP and an estimated 3–6 month delay (UNVERIFIED). The operator then re-assesses whether the courier is part of the device under C-427/24. The design aims for A; B is a planned contingency triggered in Q1 2027. Trial registration gate: SubStudy(rct).registryId (ClinicalTrials.gov or ISRCTN, WHO TRDS 24 items plus data-sharing plan) must be set and PI-verified before any RCT consent link can be sent; the pilot is registered too if the sponsor wishes. Claude Code sessions: a CLAUDE.md study section lists the global constraints verbatim (nonNegotiables). Every session starts by reading the progress tracker and trace.yaml and ends by updating both plus the CHANGELOG. PR template fields cover change class, REQ/HAZ/RD IDs, MDR checklist, T1–T9, data impact and 'Approver: (human)'. Claude never fills approver, VERIFIED or ethics fields, never touches production or participant data (synthetic seeds only), checks the branch before every commit or push, and does not merge. Kritisk PRs require a human GitHub review by the named approver (CODEOWNERS on docs/studies/**, prisma/schema.prisma, src/lib/study/**).

**Rationale.** Overt, documented and traceable means each regulatory claim maps to a source, a requirement, code, a test and a human decision, and drift fails CI. Code gates turn the three contractual promises (ethics approval, registration, frozen content) into enforced behaviour. Keeping the sponsor's MDR qualification separate and early protects the platform split and gives the ethics applications the right authority route.

**Regulatory analysis.** EPM amendment guidance: the forskningshuvudman decides; 'Etikprövningsmyndigheten lämnar inga förhandsbesked'; substantial if the change 'påverkar forskningspersonernas säkerhet' or the risk-benefit assessment (search extract, UNVERIFIED-verbatim; fee and 35-day target UNVERIFIED). CONSORT 2025 item 10; SPIRIT 2025 items 2 and 31; ICMJE registration 'at or before the time of first patient consent'; WHO TRDS v1.3.1. LMV reply: qualification is the manufacturer's step-wise MDCG 2019-11 rev.1 Figure 1 analysis kept in the technical file, and context can make a general tool a device (#3). MDR Art. 2(1), 2(12), 2(45), 62, 82; Recital 19; lag (2021:600) 2 kap., förordning (2021:631), HSLF-FS 2021:32; EPL 4 a § (search extracts, § numbers UNVERIFIED). CJEU C-427/24 (secondary sources). IUD v2.2 Commitments #12 (fresh assessment per feature) and #13 (annual review); ToS §3.3, §3.5. AI Act Art. 50 (applies 2026-08-02), Digital Omnibus 2026/1744 dates (secondary sources). Network limits: primary EU and Swedish legal texts were not fetched in this session, so every SRC starts as UNVERIFIED.

**Alternatives rejected.**
- Area-level traceability only (journalsystem software-lifecycle §4.2 style): Cannot answer 'which test proves REQ x', and journalsystem's ID prefixes collide across documents.
- Full ISO 13485 QMS and IEC 62304 class-B device process now: Treats the platform as a device, which contradicts the non-device position. A lite lifecycle is right unless Conclusion B.
- Paper-only Etikprövning warranty (current DPA §3.11): The IUD claims an onboarding checkbox that does not exist in code; only a code gate is traceable.
- Let Claude Code draft and mark sources verified: Statute texts in this session are search-extract level (riksdagen.se, lagen.nu, eur-lex unreachable); verification must be a named human act.

**Reuse.** /home/user/egenvard/docs/regulatory/intended-use-declaration.md; /home/user/egenvard/docs/regulatory/ai-suggestion-feature-mdr-analysis.md; /home/user/egenvard/docs/regulatory/dpia.md; /home/user/egenvard/docs/regulatory/article-30-records.md; /home/user/egenvard/docs/regulatory/data-processing-agreement.md; /home/user/egenvard/docs/regulatory/terms-of-service.md; /home/user/egenvard/docs/correspondence/lakemedelsverket-mdr-guidance-request.md; /home/user/journalsystem/docs/andringsstyrning.md; /home/user/journalsystem/docs/risk-form-scoring.md; /home/user/journalsystem/docs/software-lifecycle.md; /home/user/journalsystem/docs/standards-compliance.md; /home/user/journalsystem/docs/regulatory-review-2026-08-06.md; /home/user/journalsystem/docs/human-review-checklist-2026-08-21.md; /home/user/journalsystem/docs/plans/access-control-remediation-progress.md; /home/user/journalsystem/.github/pull_request_template.md; /home/user/journalsystem/tests/unit/docs/doc-consistency.test.ts; /home/user/journalsystem/docs/läkemedelsverket-correspondance.md

**Risks.**
- Trace upkeep burden makes it decay; mitigated by CI guards, so missing trace fails the build
- Conclusion B in the sponsor's memo delays all applications; triggered early (Q1 2027) so there is time
- Humans fail to verify UNVERIFIED sources before gates; gate checklists list them explicitly

**Open questions.**
- Who signs the intervention qualification memo for the forskningshuvudman, and will they request informal guidance from Läkemedelsverket?
- Registry choice (ClinicalTrials.gov vs ISRCTN), and is the pilot registered?
- Named approvers per change class (PI for study content and protocol; who for platform Kritisk changes at Klara?)

## D14 — Work breakdown, sequencing and Claude Code vs human split

**Recommendation.** Timeline. Phase 0, 2026-12 to 2027-02: G0 governance and hardening baseline by 2027-01-31; RD ADRs for D1–D11, controller and processor roles, and the sponsor MDR memo by 2027-02-15; Systembeskrivning v1.0 and draft information texts by 2027-02-28 (G1). Ethics application 1 (focus group, no platform data processing; staging prototype with synthetic content only) submitted about 2027-02. Ethics application 2 (pilot) submitted by 2027-03-31, so the decision should land before 2027-07-01 and the old EPL text applies (decision times UNVERIFIED). Phase 1, 2027-03 to 2027-08: build WP3–WP12 (study mode, domain, content versioning, scheduler, recruitment and consent, assessments, feedback, safety queue, withdrawal, export core); hosting procured and staging up by 2027-04-30, production by 2027-07-31; focus group about May–June 2027, with co-design decisions logged and content release pilot-0.x frozen by 2027-08-15. G3 pilot go-live about 2027-09-01; pilot n≈20 runs 4 weeks plus qualitative interviews (outside the platform) through about 2027-11. Phase 2a: the RCT application (under SFS 2026:1229 rules; 18 § re-verified) is submitted in parallel during the pilot, about 2027-10, with the pilot validation report and content changes filed as an ändringsansökan before RCT start, to save 3–4 months. Randomisation module and pen test 2027-10 to 2028-01; PG major upgrade 2028-01. G5 RCT first consent by 2028-03-01 at the latest. Phase 2b: RCT recruitment 2028-03 to 2028-11 (about 20 per month) so the last T4 (365 ±21 days) closes by about 2029-12-15. 2028–2029: operations, quarterly logguppföljning, restore drills, annual key rotation and IUD review, change windows outside timepoint peaks. Close: data lock 2029-12-15, archive handover by 2029-12-31 (G7), processor deletion after the controller's receipt (2030-Q1, per DPA). Claude Code does: all code, migrations, tests, CI, scripts, Prisma changes, the trace store and its guards, draft documents (system description, IUD/DPIA/DPA/ToS revisions, risk file, MDR memo templates, SOP templates, codebook), the validation test protocol and automated evidence, and progress-tracker upkeep. Each workstream is a feature branch plus PR with a regulatory-trace header, using a TDD task pattern (failing test → implement → pass → commit). Humans only: ethics applications and amendments, sponsor MDR memo and signatures, controller/processor contracts and DPA, hosting procurement, 46elks DPA, DNS and domain choice, secrets and key ceremony, production provisioning and all production access, statistician sequence generation, custodian upload, verifying SRC entries and ethics approvals, appointing StudyMembers, approving content releases and Kritisk PRs, accessibility audit with assistive technology, pen test, real-device iOS/Android checks of participant pages, restore drills, staff training, the safety routine itself, registry entry, archive handover. What would change this: if the RCT ethics decision is not in place by 2028-03, recruitment compresses or the 12-month follow-up overruns 2030-01-01. Raise an Afa extension or an amended follow-up horizon with the funder by 2027-12 if G5 slips.

**Rationale.** Hardening and governance come first because everything later is unverifiable without them. The system description is produced from the same ADR and REQ set the code implements, so the ethics application, code and tests stay consistent. Overlapping the RCT application with the pilot is the only schedule that fits a 12-month follow-up inside the grant period.

**Regulatory analysis.** EPL transition: SFS 2026:1229 in force 2027-07-01; research approved before then reportedly continues under the old rules (search extract, UNVERIFIED). This drives the pilot submission date and the 18 § re-check for the RCT. ICMJE registration before first RCT consent (G5). EPM amendment route for pilot learnings (UNVERIFIED processing times). Node 22 EOL 2027-04-30 and PG16 EOL 2028-11 (general knowledge, verify) drive upgrade timing. DOS-lagen accessibility before the pilot (participant pages public).

**Alternatives rejected.**
- Sequential RCT application after pilot completion: Decision about 2028-04/05 pushes the last 12-month follow-up past 2030-01-01.
- Build everything before the first ethics application: The application needs a system description by about Feb 2027, not a finished system; the description is written from ADRs and requirements and versioned.
- Use the platform to collect focus-group data: Adds processing and a sub-study configuration for no benefit; focus-group recordings and transcripts stay in the researchers' own tools.

**Reuse.** /home/user/journalsystem/docs/plans/access-control-and-review-remediation.md; /home/user/journalsystem/docs/plans/access-control-remediation-progress.md; /home/user/journalsystem/docs/superpowers/plans/2026-08-07-ai-content-provenance.md; /home/user/journalsystem/docs/human-review-checklist-2026-08-21.md

**Risks.**
- The EPM decision for the pilot slips past 2027-07-01; the pilot then runs under the new rules and texts need re-checking
- Recruitment below 20/month extends the RCT past the grant period
- Clinician and coordinator staffing (oral information calls, feedback, review SLA) is the real bottleneck, not software

**Open questions.**
- Confirm target dates for the three ethics submissions
- Is an Afa extension conceivable if follow-up overruns, or should T4 be shortened in the protocol?
- Staffing plan for coordinators and clinicians during the RCT peak (about 80 concurrent participants)

## Data model sketch

```prisma
// Prisma-style sketch. New study layer + extensions to existing Egenvård models (/home/user/egenvard/prisma/schema.prisma).
// Patient remains the delivery 'recipient record' (identity+contact only in study mode; therapistId = study-owner account).

enum SubStudyKind { focus_group pilot rct }
enum SubStudyStatus { planned approved active recruitment_closed follow_up data_locked closed }
enum StudyRole { pi study_clinician research_coordinator data_manager randomisation_custodian monitor operator_admin }
enum ParticipantStatus { consented screening eligible screen_failed enrolled randomised in_course waiting follow_up completed withdrawn }
enum ConsentGranter { participant guardian }            // guardian unused unless EPM requires (D4)
enum IdentityMethod { sms_otp_plus_oral_call bankid in_person }
enum CoursePurpose { pilot primary waitlist_crossover }
enum Timepoint { T0 T1 T2 T3 T4 }
enum EventStatus { planned invited completed window_closed cancelled }
enum SmsPurpose { otp information_link consent_link daily_checklist questionnaire_invite questionnaire_resend feedback_notice withdrawal_confirmation }
enum ReleaseStatus { draft approved frozen retired }
enum WithdrawalScope { daily_sms_only all_further_participation }
enum WithdrawalSource { sms_stopp self_service_link staff_recorded }
enum ReviewItemKind { questionnaire inbound_sms checklist_week }
enum SafetyEventKind { advised_to_seek_care active_referral crisis_contact other_harm }
enum ExportKind { analysis_blinded analysis_unblinded key_file consort_counts codebook participant_extract archive_package }

model Study {
  id String @id @default(uuid()) @db.Uuid
  code String @unique                 // 'AFA-20260248'
  title String
  funderRef String                    // 'Afa Försäkring Dnr 20260248'
  forskningshuvudman String           // legal entity
  controllerName String
  controllerOrgNr String
  timezone String @default("Europe/Stockholm")
  startsOn DateTime @db.Date          // 2027-01-01
  endsOn DateTime @db.Date            // 2030-01-01
  subStudies SubStudy[]
  members StudyMember[]
}

model SubStudy {
  id String @id @db.Uuid
  studyId String @db.Uuid
  kind SubStudyKind
  status SubStudyStatus
  targetN Int
  registryName String?
  registryId String?                  // REQUIRED (verified) before first RCT consent
  registryVerifiedById String? @db.Uuid
  recruitmentOpensAt DateTime?
  recruitmentClosesAt DateTime?
  excludeParticipantsOf String[] @db.Uuid   // e.g. pilot subStudyId -> phoneHash exclusion
  ethicsApprovals EthicsApproval[]
  protocolVersions ProtocolVersion[]
  arms StudyArm[]
  releases ContentRelease[]
  participants Participant[]
}

model EthicsApproval {                // GATE: nothing participant-facing without a verified, covering row
  id String @id @db.Uuid
  subStudyId String @db.Uuid
  epmDnr String @unique
  kind String                         // original | amendment
  decisionDate DateTime @db.Date
  coversProtocolVersionId String @db.Uuid
  coversInformationDocIds String[] @db.Uuid
  coversReleaseIds String[] @db.Uuid
  decisionPdfSha256 String
  archiveRef String
  enteredById String @db.Uuid         // coordinator
  verifiedById String? @db.Uuid       // PI (two-person)
  verifiedAt DateTime?
}

model ProtocolVersion {
  id String @id @db.Uuid
  subStudyId String @db.Uuid
  version String                      // '1.0'
  effectiveOn DateTime @db.Date
  sha256 String
  params Json  // courseDays 28, sendWindow '07:00-20:00', quietHours '21:00-07:00', dailyLinkValidUntil '23:59',
               // timepoints {T1:{day:28,open:0,close:10},T2:{day:91,pm:14},...}, feedbackDays [4,7,11,14,18,21,25,28], maxResends 2
}

model StudyArm { id String @id @db.Uuid  subStudyId String @db.Uuid  code String /* single_arm|intervention|waitlist */  ratio Int @default(1) }

model StudyMember {
  id String @id @db.Uuid
  studyId String @db.Uuid
  therapistId String @db.Uuid         // existing staff account (MFA mandatory)
  role StudyRole
  validFrom DateTime
  validTo DateTime?
  appointedById String @db.Uuid
  @@unique([studyId, therapistId, role])
}

model InformationDocument {           // immutable once approved; EPM-approved texts
  id String @id @db.Uuid
  subStudyId String @db.Uuid
  kind String                         // participant_info|youth_info|privacy_notice|consent_form|crisis_info|accessibility_statement
  version String
  locale String @default("sv")
  body String                         // markdown
  sha256 String
  status String                       // draft|approved|withdrawn
}

model InterestRegistration {          // pre-consent, minimal; gallring only via RetentionDecision
  id String @id @db.Uuid
  subStudyId String @db.Uuid
  encryptedFirstName String
  encryptedPhone String
  phoneHash String
  birthYear Int
  retailEmployedSelfReport Boolean
  channelCode String?                 // closed list; never employer names
  phoneVerifiedAt DateTime?
  participantId String? @unique @db.Uuid
  createdAt DateTime @default(now())
  @@index([phoneHash])
}

model Participant {
  id String @id @db.Uuid
  subStudyId String @db.Uuid
  recipientId String @unique @db.Uuid // -> Patient (identity + delivery pipeline FKs)
  studyCode String @unique            // random, only key in exports
  status ParticipantStatus
  birthYear Int
  ageAtConsent Int?
  encryptedGenderCategory String?
  stratum String?
  localSendTime String?               // 'HH:mm' within protocol window
  goalItemCode String?                // option code from release list; no free text
  createdAt DateTime @default(now())
  withdrawnAt DateTime?
  consents ResearchConsent[]
  allocation Allocation?
  courses InterventionCourse[]
  events ParticipantEvent[]
}

model OralInformationRecord { id String @id @db.Uuid  participantId String @db.Uuid  givenById String @db.Uuid  givenAt DateTime  method String /* phone|video|in_person */  informationDocumentIds String[] @db.Uuid }
model MaturityAssessment    { id String @id @db.Uuid  participantId String @db.Uuid  assessedById String @db.Uuid  assessedAt DateTime  outcome String /* understands|does_not_understand */  basis String }

model ResearchConsent {               // append-only: REVOKE UPDATE/DELETE + trigger
  id String @id @db.Uuid
  participantId String @db.Uuid
  granted Boolean
  scopes String[]                     // participation, sms_contact, followup_12m, interview
  granter ConsentGranter @default(participant)
  identityMethod IdentityMethod
  otpVerifiedAt DateTime?
  informationDocumentId String @db.Uuid
  consentFormId String @db.Uuid
  ethicsApprovalId String @db.Uuid
  protocolVersionId String @db.Uuid
  registryIdAtConsent String?
  ageAtConsent Int
  ipAddress String?                   // trusted last-hop IP
  userAgent String?
  createdAt DateTime @default(now())
}

model EligibilityAssessment { id String @id @db.Uuid  participantId String @db.Uuid  protocolVersionId String @db.Uuid  criteria Json /* per criterion met|not_met|na, human-entered */  decision String /* eligible|ineligible */  reasonCategory String?  decidedById String @db.Uuid  decidedAt DateTime }

model RandomisationList { id String @id @db.Uuid  subStudyId String @db.Uuid  uploadedById String @db.Uuid  uploadedAt DateTime  listSha256 String  methodDescription Json /* blocks 2/4/6, strata, generator, seed custody */  status String /* uploaded|verified|active|closed */  isTest Boolean @default(false) }
model RandomisationSlot { id String @id @db.Uuid  listId String @db.Uuid  stratum String  seq Int  encryptedArmCode String /* RANDOMISATION_KEY */  usedAt DateTime?  @@unique([listId, stratum, seq]) }
model Allocation {                    // append-only
  id String @id @db.Uuid
  participantId String @unique @db.Uuid
  slotId String @unique @db.Uuid
  armId String @db.Uuid
  stratum String
  randomisedById String @db.Uuid
  randomisedAt DateTime
  protocolVersionId String @db.Uuid
  systemVersion String                // git tag from /api/version
}

model ContentRelease { id String @id @db.Uuid  subStudyId String @db.Uuid  version String  status ReleaseStatus  sha256 String  gitCommit String  protocolVersionId String @db.Uuid  ethicsApprovalId String? @db.Uuid /* required to activate */  approvedById String? @db.Uuid  approvedAt DateTime?  frozenAt DateTime? }
model MaterialVersion { id String @id @db.Uuid  materialId String @db.Uuid  releaseId String? @db.Uuid  version Int  snapshot Json /* title, blocks, fields{itemCode,type,label,options,optionScores}, instrument{code,source,licence,captureOnly} */  sha256 String  createdAt DateTime @default(now())  @@unique([materialId, version]) }
model SmsTemplateVersion { id String @id @db.Uuid  releaseId String @db.Uuid  purpose SmsPurpose  locale String  body String  sha256 String  gsm7Segments Int }

model InterventionCourse {
  id String @id @db.Uuid
  participantId String @db.Uuid
  purpose CoursePurpose
  releaseId String @db.Uuid
  startLocalDate DateTime @db.Date
  days Int @default(28)
  localSendTime String
  activatedById String @db.Uuid
  activatedAt DateTime
  endedAt DateTime?
  endReason String?                   // completed|withdrawn
  @@unique([participantId, purpose])
}

model ParticipantEvent { id String @id @db.Uuid  participantId String @db.Uuid  timepoint Timepoint  anchorDate DateTime @db.Date  windowOpensAt DateTime  windowClosesAt DateTime  status EventStatus  materialVersionIds String[] @db.Uuid  invitedAt DateTime?  completedAt DateTime?  resendCount Int @default(0)  @@unique([participantId, timepoint]) }

// ---- extensions of existing models ----
// SmsSchedule  + participantId? courseId? courseDay Int? eventId? purpose SmsPurpose? templateVersionId? contentReleaseId?
//              + localDate @db.Date? localTime String? sendWindowEndsAt DateTime? idempotencyKey String? @unique claimedAt DateTime? claimedBy String?
// AccessToken  + smsScheduleId String? @unique  purpose String?  materialVersionId?  participantId?  studyDay Int?  firstOpenedAt DateTime?
// FormResponse + materialVersionId?  (fieldSnapshot += itemCode, optionScores, locale, materialVersionId)  @@unique([accessTokenId, formFieldId])
// WeeklyReview + participantId? courseId? courseDay Int? deliveryMode String /* sms_plain|token_link */ accessTokenId String? @unique deliveredAt? readAt?
// AuditLog     + studyId? participantId? actorRole?   (no 5-year purge in study mode; retained to archive handover)

model InboundMessage { id String @id @db.Uuid  receivedAt DateTime  providerMessageId String @unique  phoneHash String  participantIds String[] @db.Uuid  encryptedBody String  isStopKeyword Boolean }
model ReviewItem { id String @id @db.Uuid  participantId String @db.Uuid  kind ReviewItemKind  sourceId String  createdAt DateTime @default(now())  reviewedAt DateTime?  reviewedById String? @db.Uuid  @@unique([kind, sourceId])  @@index([reviewedAt, createdAt]) }
model SafetyEvent { id String @id @db.Uuid  participantId String @db.Uuid  kind SafetyEventKind  occurredAt DateTime  recordedById String @db.Uuid  destinationCategory String /* primary_care|psychiatry|emergency|occupational_health|self_referral_advised */  disclosureConsent String /* given|declined|not_applicable */  journaledByCareProvider Boolean }
model ContactAttempt { id String @id @db.Uuid  participantId String @db.Uuid  eventId String? @db.Uuid  method String /* sms_resend|phone_call */  performedById String @db.Uuid  performedAt DateTime  outcome String }
model Withdrawal { id String @id @db.Uuid  participantId String @db.Uuid  scope WithdrawalScope  source WithdrawalSource  effectiveAt DateTime  recordedById String? @db.Uuid  inboundMessageId String? @db.Uuid }
model ProtocolDeviation { id String @id @db.Uuid  subStudyId String @db.Uuid  participantId String? @db.Uuid  category String  systemCaused Boolean  detectedAt DateTime  encryptedDescription String?  reportedToPiAt DateTime? }
model DataSubjectRequest { id String @id @db.Uuid  participantId String? @db.Uuid  kind String /* access|rectification|erasure|objection|osl_disclosure */  receivedAt DateTime  forwardedToControllerAt DateTime?  controllerDecisionRef String?  executedAt DateTime? }
model RetentionDecision { id String @id @db.Uuid  studyId String @db.Uuid  dataClass String  gallringsbeslutRef String  action String /* bevara|gallra|leverera */  effectiveOn DateTime @db.Date  recordedById String @db.Uuid }
model ExportRun { id String @id @db.Uuid  subStudyId String @db.Uuid  kind ExportKind  requestedById String @db.Uuid  coApprovedById String? @db.Uuid  createdAt DateTime @default(now())  manifestSha256 String  systemVersion String  releaseIds String[] @db.Uuid }

// DB-level: REVOKE UPDATE, DELETE ON research_consents, allocations, audit_log, withdrawals, form_responses FROM app_user; triggers mirror scripts/audit-triggers.sql.
```

## Work packages

### WP0 — Governance and traceability scaffolding
- Goal: Every later change is reviewable, classed and traceable from day one
- Depends on: 
- Needed by: G0 / 2027-01-31
- Deliverables: CLAUDE.md study section (global constraints = nonNegotiables; fixes withRLS naming and test count); .github/pull_request_template.md with change class, REQ/HAZ/RD IDs, MDR checklist, triggers T1–T9, data impact, human approver; CODEOWNERS for docs/studies/**, prisma/schema.prisma, src/lib/study/**; docs/adr/ with first ADRs RD-AFA-001..012 (D1–D12 decisions); docs/plans/2027-01-afa-20260248-plan.md + progress tracker; docs/studies/afa-20260248/trace/trace.yaml + scripts/trace/render.ts + tests/unit/docs/study-trace.test.ts + doc-header test; andringsstyrning-studie.md
- Key files: /home/user/egenvard/CLAUDE.md; /home/user/journalsystem/.github/pull_request_template.md; /home/user/journalsystem/docs/andringsstyrning.md; /home/user/journalsystem/tests/unit/docs/doc-consistency.test.ts; /home/user/journalsystem/docs/plans/access-control-remediation-progress.md
- Acceptance: CI fails if a REQ lacks a source or verification, or a referenced RD/REQ does not exist; A PR without change class or trigger answers fails the template check; Progress tracker lets a fresh Claude Code session resume without chat history
- Human only: Enable branch protection with enforce_admins and required checks; Name approvers per change class; Accept the ADRs (PI and operator)

### WP1 — Platform remediation baseline (H01–H03)
- Goal: Reproducible green build, patched dependencies, no exposed ops traps
- Depends on: WP0
- Needed by: G0 / 2027-01-31
- Deliverables: pnpm-only lockfile, Dockerfile and CI on --frozen-lockfile, eslint replacing next lint, typecheck and prepare scripts, pre-commit hook; Upgrades: Next 16.5.x, next-auth 4.24.15, prisma ≥7.10.1, nodemailer, zod, tiptap, next-intl; Node 24; Blocking audit gate, Renovate config, schema migration smoke test, image scan, schema-change PR comment; Compose bound to 127.0.0.1, Secure cookies, mock BankID and dev-links removed or gated, key report out of repo; Env parity test + sync-env-prod, deploy-update.sh guard + tests, /api/version, /api/health with DB and worker check
- Key files: /home/user/egenvard/package.json; /home/user/egenvard/.github/workflows/ci.yml; /home/user/egenvard/docker/Dockerfile; /home/user/egenvard/docker/docker-compose.prod.yml; /home/user/egenvard/scripts/provision-org.sh; /home/user/egenvard/scripts/deploy-update.sh; /home/user/egenvard/src/lib/auth/auth-options.ts; /home/user/journalsystem/.github/workflows/ci.yml; /home/user/journalsystem/scripts/sync-env-prod.sh
- Acceptance: CI green on main with zero critical or high advisories; Unit + integration suites run in CI (invoices references removed); Env parity test passes across .env.example, .env.prod.template and provisioning
- Human only: Rotate any secret that may have leaked through the provisioning report; GitHub org settings (Actions permissions, ghcr)

### WP2 — Hosting, environments, backup/PITR and monitoring (H10, H11)
- Goal: Swedish-hosted staging and production with real recovery and failure visibility
- Depends on: WP1
- Needed by: Staging 2027-04-30; production G3 / 2027-07-31
- Deliverables: Provisioning for afa-staging and afa-prod (neutral domain, numeric 46elks sender, separate keys); Ported encrypted backup + basebackup + WAL archive to Swedish S3 Object Lock, pitr-restore.sh, fixed backup-verify.sh; External EU uptime check, worker heartbeat, daily-dispatch dead-man switch, pruned cron-watchdog, alert.sh; docs/operations backup-restore.md and deployment.md corrected (RPO ≤5 min, RTO ≤4 h); Sub-processor register (hosting, backup storage, 46elks)
- Key files: /home/user/egenvard/scripts/backup.sh; /home/user/egenvard/scripts/restore.sh; /home/user/egenvard/docker/pg-config/postgresql.conf; /home/user/journalsystem/scripts/basebackup.sh; /home/user/journalsystem/scripts/pitr-restore.sh; /home/user/journalsystem/docker/pg-config/wal-archive.sh; /home/user/journalsystem/scripts/cron-watchdog.sh; /home/user/journalsystem/scripts/lib/alert.sh
- Acceptance: Restore drill on staging recovers to a chosen timestamp within RTO; evidence filed; Killing the worker triggers an operator alert within 15 min; No participant-data path touches a non-Swedish or US provider
- Human only: Hosting and backup procurement and contracts; DNS and neutral domain registration; Key ceremony and production secrets; Production provisioning (Claude has no production access); 46elks account, number and DPA

### WP3 — Study mode and module disablement (H13)
- Goal: The study instance exposes only the assessed courier surface
- Depends on: WP1
- Needed by: G3 / 2027-07-31
- Deliverables: isStudyMode() in src/lib/deployment.ts; Disable journal, meetings, work blocks, Patientregistret, AI suggest, branching, progress bars, fine-grained interactions and ConsentBanner, integration API, data_sharing, calendar, mock BankID; Invariant tests: disabled routes 404; participant components import no scoring; weekly-review-suggest unreachable; no form submission enqueues branch evaluation
- Key files: /home/user/egenvard/src/lib/deployment.ts; /home/user/egenvard/src/app/[locale]/(admin)/layout.tsx; /home/user/egenvard/src/components/patient/group-progress-bar.tsx; /home/user/egenvard/src/components/patient/bundle-renderer.tsx; /home/user/egenvard/src/hooks/use-interaction-tracker.ts; /home/user/egenvard/src/jobs/sms-worker.ts
- Acceptance: tests/unit/study/mdr-boundary-invariants.test.ts passes and is a required check; Study-mode smoke e2e shows no journal, AI or progress UI
- Human only: Operator confirms the production env sets DEPLOYMENT_MODE=study

### WP4 — Study domain model, capabilities, DB roles and fail-closed audit (H04, H05, H12)
- Goal: Study, sub-study, ethics, protocol, membership and participant core with enforced access and audit
- Depends on: WP3
- Needed by: G3 / 2027-06-30
- Deliverables: Prisma models and migrations per dataModelSketch (core), hand-authored migration; src/lib/study/capabilities.ts requireStudyCapability + table-driven tests; src/lib/study/gates.ts (ethics and registry gates) + tests; Non-superuser LOGIN app role and worker role, REVOKEs and append-only triggers, therapist RLS dropped in study instance (ADR), docs corrected; AuditLog columns, transactional fail-closed audit for study actions, request-ip.ts, logguppföljning coverage; Mandatory MFA gate and StudyMember validTo enforcement
- Key files: /home/user/egenvard/prisma/schema.prisma; /home/user/egenvard/src/lib/db/client.ts; /home/user/egenvard/src/lib/db/audit.ts; /home/user/egenvard/src/lib/db/audit-actions.ts; /home/user/egenvard/scripts/rls-policies.sql; /home/user/egenvard/scripts/audit-triggers.sql; /home/user/journalsystem/src/lib/auth/permissions.ts; /home/user/journalsystem/src/lib/security/request-ip.ts
- Acceptance: A participant cannot be created or consented in a sub-study without a PI-verified covering EthicsApproval (REQ-AFA-GATE-001 test); An audit insert failure aborts consent, withdrawal, randomisation and export transactions; The app DB role cannot UPDATE or DELETE append-only tables (integration test)
- Human only: Appoint StudyMembers in production; PI verifies EthicsApproval records

### WP5 — Content versioning, releases and terminology lint (H08)
- Goal: Every delivered page and SMS is reconstructible by version and hash
- Depends on: WP4
- Needed by: G3 / 2027-07-31 (pilot release freeze 2027-08-15)
- Deliverables: MaterialVersion, ContentRelease and SmsTemplateVersion with freeze locks; Participant page renders the snapshot referenced by the token; readers trust the snapshot first; content/afa-20260248/ JSON schema + scripts/content/import-release.ts with hash audit; Terminology lint test; study design doc template (adhd-parent pattern); codesign log template
- Key files: /home/user/egenvard/src/app/api/materials/[id]/route.ts; /home/user/egenvard/src/app/[locale]/(patient)/material/[token]/page.tsx; /home/user/egenvard/src/app/api/materials/import/route.ts; /home/user/egenvard/src/app/api/form-responses/route.ts; /home/user/egenvard/docs/regulatory/adhd-parent-material-design.md
- Acceptance: Editing a material in a frozen release returns 409; Re-rendering an old token shows the exact historical content (hash match); The lint fails on forbidden terms in content or study strings
- Human only: Author content with the focus group; PI approves and freezes releases

### WP6 — Scheduling engine and dedicated worker (H06, H07)
- Goal: Fixed, DST-correct, idempotent daily delivery with attributable study days
- Depends on: WP5
- Needed by: G3 / 2027-07-31
- Deliverables: InterventionCourse materialiser (28 rows, one audit), send-time change rewrite, crossover wave confirmation; local-time.ts with DST tests, quiet hours, per-day retry cut-off, deviation auto-record; scripts/worker.ts dedicated container; atomic claim; idempotencyKey; token reuse on retry; 46elks 'created' handling; fetchWithTimeout; requireBaseUrl; Webhook: IP allowlist, timingSafeCompare, terminal guard, feedback-notice mapping, inbound storage; ParticipantEvent windows and invitation scheduling
- Key files: /home/user/egenvard/src/lib/sms/scheduler.ts; /home/user/egenvard/src/lib/sms/client.ts; /home/user/egenvard/src/jobs/sms-worker.ts; /home/user/egenvard/src/instrumentation.ts; /home/user/egenvard/src/app/api/sms/webhook/route.ts; /home/user/egenvard/src/lib/tokens/generate.ts; /home/user/journalsystem/src/app/api/webhooks/46elks/delivery/route.ts
- Acceptance: No code path creates, cancels or changes a schedule from a FormResponse or Interaction (static + integration test, REQ-AFA-SCH-003); Two concurrent workers never double-send (integration test); DST transition tests pass for March and October; No send between 21:00 and 07:00 local
- Human only: Real-phone delivery checks on staging (iOS/Android, operators)

### WP7 — Recruitment, information, identity, consent and eligibility
- Goal: Self-registration to documented research consent and human eligibility, gated by ethics approval
- Depends on: WP4, WP5
- Needed by: G3 / 2027-07-31
- Deliverables: Public interest page (no third-party scripts), OTP verification (generalised utlatande-otp), Postgres-backed rate limiter, proof-of-work, caps; InformationDocument delivery, OralInformationRecord and MaturityAssessment UI; Consent page with scoped checkboxes and step-up OTP; ResearchConsent append-only; Screening/T0 bundle; EligibilityAssessment UI; screen-failure handling; pilot→RCT phoneHash exclusion; Crisis-info footer on all participant pages
- Key files: /home/user/egenvard/src/app/api/intake/route.ts; /home/user/egenvard/src/components/patient/intake-form-renderer.tsx; /home/user/egenvard/src/lib/consent/state-machine.ts; /home/user/egenvard/src/proxy.ts; /home/user/journalsystem/src/lib/utlatande-otp/index.ts; /home/user/journalsystem/src/lib/validation/public-submission-schemas.ts
- Acceptance: The consent endpoint refuses when the information or consent version is not covered by a verified approval; No reason field on withdrawal; no health question before consent; axe scan of all participant pages: zero WCAG 2.1 AA violations
- Human only: EPM-approved information and consent texts; Oral information calls and maturity assessments; Eligibility decisions

### WP8 — Randomisation module
- Goal: Concealed, verifiable 1:1 stratified allocation meeting CONSORT 17–19
- Depends on: WP4, WP7
- Needed by: G5 / 2028-01-31
- Deliverables: RandomisationList upload (custodian role), slot encryption with RANDOMISATION_KEY, hash commitment; Serializable reveal service + append-only Allocation + audit; Staging OQ script with a test list; CONSORT 17–19 text generator; randomiseringsplan.md template
- Key files: /home/user/egenvard/src/lib/db/encryption.ts; /home/user/egenvard/src/lib/db/audit.ts; /home/user/journalsystem/src/app/api/group-sessions/[id]/dispatch/route.ts
- Acceptance: No role can read unused slots (403 tests); Allocations match the uploaded list exactly in the OQ run; Randomisation is refused without consent, eligibility and T0 completion
- Human only: Statistician generates the sequence; Custodian uploads; statistician verifies after the dry-run

### WP9 — Assessments and instruments
- Goal: Licensed, coded, raw-capture outcome instruments at T0–T4 with human re-sends
- Depends on: WP5, WP6
- Needed by: G3 / 2027-07-31
- Deliverables: src/lib/materials/study-instruments.ts (ISI, PSS-10, turnover, sickness absence, recovery questionnaire) with itemCode and optionScores; Ported option-scores.ts and scoreValue (bare screening sum only); Server-side validation, unique (token, field), captureOnly flag bypassing scoring UI; Coordinator 'öppna fönster utan svar' list with deliberate re-send and ContactAttempt; instruments.md licence register
- Key files: /home/user/egenvard/src/lib/materials/screening-instruments.ts; /home/user/egenvard/src/components/admin/patient-responses-tab.tsx; /home/user/egenvard/src/app/api/patients/unanswered-materials/route.ts; /home/user/journalsystem/prisma/seed-forms.ts; /home/user/journalsystem/src/lib/forms/option-scores.ts
- Acceptance: No total, label or threshold is rendered for captureOnly instruments (component test); Duplicate submission returns 409; No automated reminder code path exists (invariant test)
- Human only: PI supplies verbatim licensed Swedish texts; Licence confirmation

### WP10 — Clinician feedback via token link
- Goal: Twice-weekly human feedback with fidelity records and contamination guard
- Depends on: WP6
- Needed by: G3 / 2027-07-31
- Deliverables: Study variant of the weekly-review send (token_link mode, consent and arm check before row creation); Feedback message page with crisis footer and readAt; Protocol-calendar worklist and history GET; AI forced off in study mode + test; Fidelity event export
- Key files: /home/user/egenvard/src/app/api/patients/[id]/weekly-review/route.ts; /home/user/egenvard/src/components/admin/weekly-review-panel.tsx; /home/user/egenvard/src/app/api/patients/[id]/weekly-review/ai-suggest/route.ts
- Acceptance: Sending to a waiting wait-list participant is refused and audited; No feedback text appears in any SMS body (test on template); Every send has a named clinician and audit with message hash
- Human only: Clinicians write and send feedback; PI approves any phrase bank

### WP11 — Safety review queue, inbound SMS and safety events
- Goal: Every participant submission and reply is read by a named clinician, with no content triage
- Depends on: WP6, WP9
- Needed by: G3 / 2027-07-31
- Deliverables: ReviewItem created transactionally; oldest-first paginated queue with true totals; InboundMessage storage and audit; STOPP tolerant matching; SafetyEvent recording UI; safety_queue_sla compliance kind; sakerhetsuppfoljning-sop.md template
- Key files: /home/user/egenvard/src/app/api/patients/unread-responses/route.ts; /home/user/egenvard/src/app/api/sms/webhook/route.ts; /home/user/egenvard/src/lib/compliance/kinds.ts; /home/user/egenvard/src/lib/compliance/monitors.ts
- Acceptance: Queue count equals the DB count of unreviewed items (property test); No ordering or filter on response values (static test); Every inbound message gets exactly one ReviewItem
- Human only: PI signs the safety SOP; Legal opinion on journalföringsplikt; Deputy clinician rota

### WP12 — Withdrawal, STOPP and data-subject requests
- Goal: Immediate, easy withdrawal from all channels and controller-routed requests
- Depends on: WP6
- Needed by: G3 / 2027-07-31
- Deliverables: withdrawParticipant() service and its callers (STOPP, self-service page, staff); Scheduler status guard at claim time; DataSubjectRequest register and participant_extract
- Key files: /home/user/egenvard/src/app/api/sms/webhook/route.ts; /home/user/egenvard/src/lib/consent/state-machine.ts; /home/user/egenvard/src/app/api/integration/education/end-program/route.ts
- Acceptance: After withdrawal: zero pending or sending schedules and zero valid tokens (integration test); STOPP variants and multi-match phoneHash handled; No delete on withdrawal
- Human only: Controller decides data-subject requests

### WP13 — Export, codebook, retention and archive package
- Goal: Pseudonymised long-format exports, decision-driven gallring and archive handover
- Depends on: WP9, WP10, WP11, WP12
- Needed by: Core G3 (retention off); exports G4 / 2027-12-15
- Deliverables: Export jobs (blinded, unblinded, key file, CONSORT counts, codebook, participant extract) with manifests and two-person approvals; Retention jobs disabled in study mode; RetentionDecision dry-run/apply job; Archive package builder and handover protocol template; datahanteringsplan.md and arkivering-och-overlamning.md
- Key files: /home/user/egenvard/src/app/api/export/route.ts; /home/user/egenvard/src/jobs/sms-worker.ts; /home/user/journalsystem/scripts/retention-check.ts
- Acceptance: Export contains no direct identifiers (test scans columns); A decryption failure aborts the export; Pilot data round-trips into the statistician's analysis script (validation)
- Human only: Controller gallringsbeslut; Statistician validates the export format; Archive authority accepts the format

### WP14 — Regulatory document set and system description
- Goal: Versioned, traceable documents for ethics applications, controller and processor duties
- Depends on: WP0
- Needed by: G1 / 2027-02-28 (v1); G4 / 2027-10-31 (v2)
- Deliverables: Systembeskrivning v1.0 (G1) and v2.0 (G4); IUD v2.3, DPIA v2.5 + study DPIA processor annex, Art. 30 v2.2, DPA v1.3 + study annex, ToS v2.2, materialguide-sv v1.2, regelverk research section, breach v1.1, infosec/riskanalys cleanup, citation fixes; Platform MDR memo for study mode; sponsor qualification memo template; Participant info, youth info, privacy notice and consent drafts; accessibility statement; Correspondence: LMV reply copied, 46elks DPA follow-up, optional study-specific LMV letter
- Key files: /home/user/egenvard/docs/regulatory/intended-use-declaration.md; /home/user/egenvard/docs/regulatory/dpia.md; /home/user/egenvard/docs/regulatory/data-processing-agreement.md; /home/user/egenvard/docs/regulatory/terms-of-service.md; /home/user/egenvard/docs/regulatory/regelverk.md; /home/user/egenvard/docs/regulatory/ai-suggestion-feature-mdr-analysis.md; /home/user/journalsystem/docs/läkemedelsverket-correspondance.md
- Acceptance: Doc-header test passes (version + history row on every touched doc); Every SRC cited in the system description is human-VERIFIED before G1; No document lists a US sub-processor
- Human only: Sponsor signs the intervention qualification memo; Controller performs and signs the study DPIA; DPA signatures; Legal verification of statute citations; Ethics application authorship

### WP15 — Validation, accessibility and pilot as system validation
- Goal: Documented evidence that the production configuration does what the requirements say
- Depends on: WP2, WP3, WP6, WP7, WP9, WP10, WP11, WP12
- Needed by: G3 / 2027-08-31; report G4 / 2027-12-15
- Deliverables: valideringsplan.md (IEC 62304-lite, REQ-based test protocol); Automated evidence bundle from CI + staging e2e; Accessibility audit and statement; ZAP baseline; threat model; Pilot operations runbook; valideringsrapport.md after the pilot
- Key files: /home/user/egenvard/playwright.config.ts; /home/user/egenvard/tests/e2e/smoke.spec.ts; /home/user/journalsystem/docs/software-lifecycle.md; /home/user/journalsystem/docs/human-review-checklist-2026-08-21.md
- Acceptance: All G3 REQs verified (automated or signed manual); Human-review checklist G3 completed; Pilot report quantifies delivery, open and read rates and defects
- Human only: Real-device testing; Assistive-technology accessibility testing; Staff training; Pilot conduct

### WP16 — RCT readiness and conduct operations
- Goal: Frozen, registered, randomisation-ready RCT run to protocol for about 2 years
- Depends on: WP8, WP13, WP15
- Needed by: G5 / 2028-03-01; operations to 2029-12-15
- Deliverables: Release 1.0 freeze + git tag + system version tag; Pen test and fixes; PostgreSQL major upgrade; load test; second restore drill; Registry gate active; G5 checklist; Ongoing: deviation log, quarterly logguppföljning, annual IUD/DPIA review, key rotation, change windows
- Key files: /home/user/egenvard/docs/operations/logguppfoljning.md; /home/user/egenvard/docs/regulatory/key-rotation-procedure.md; /home/user/egenvard/src/lib/compliance/kinds.ts
- Acceptance: No RCT consent possible without registryId (test); Pen test high findings closed; Zero unexplained missed daily-send days in monthly ops review
- Human only: Trial registration; EPM RCT approval; Pen test vendor; Operator on-call; Amendment decisions

### WP17 — Data lock and close-out
- Goal: Complete archive handover and lawful processor deletion
- Depends on: WP13, WP16
- Needed by: G7 / 2029-12-31
- Deliverables: Final exports and manifests; Archive package and handover protocol; Deletion and backup-expiry certificate; decommission
- Key files: /home/user/egenvard/docs/regulatory/data-processing-agreement.md
- Acceptance: Controller archive receipt filed; All ReviewItems reviewed; all DataSubjectRequests closed; Deletion executed only after receipt
- Human only: Controller archive acceptance; Written deletion instruction

## Gates
- **G0 Engineering and governance baseline (before any study feature merges)**: CI green on pnpm --frozen-lockfile with unit + integration suites; zero critical or high advisories; Branch protection on main with required checks and enforce_admins ON; CODEOWNERS in place; PR template, docs/adr, docs/plans + progress tracker, trace.yaml + guard tests merged; CLAUDE.md study section with non-negotiables merged; Compose bound to localhost, mock auth routes gated, secure cookies, env parity test passing
- **G1 System description ready for ethics applications**: ADRs for D1–D12 accepted by PI and operator; Sponsor intervention qualification memo signed (Conclusion A, or B with the Art. 82 / lag 2021:600 route planned); Forskningshuvudman, controller and processor roles confirmed in writing; Systembeskrivning v1.0 tagged and generated from the trace set; Every SRC cited in the system description marked VERIFIED by a named human; Draft information, youth, privacy and consent texts ready for the application
- **G2 Focus group start**: EPM approval for the focus-group sub-study recorded (paper; no participant data in Egenvård); Staging prototype with synthetic content only; Codesign log template ready for traceable content decisions
- **G3 Pilot go-live (first pilot consent)**: EPM pilot approval entered and PI-verified in production; covered information and consent versions loaded; DPA + study annex signed; 46elks DPA or documented position; sub-processor register complete; Controller study DPIA signed (processor annex), Art. 30 records updated; IUD v2.3, ToS v2.2, DPA v1.3 published; Hardening H04–H15 done; invariant tests required in CI; PITR restore drill evidence on staging; monitoring and dead-man switch live; WCAG 2.1 AA audit passed and accessibility statement published; All staff accounts MFA-enrolled; StudyMembers appointed; safety SOP signed; deputy rota; Content release pilot-x approved, frozen and ethics-covered; Validation test protocol executed with all G3 REQs passing; human-review checklist G3 signed; regulatory-review snapshot filed
- **G4 RCT application submission**: Pilot validation report (delivery, open and read rates; defects; deviations); RCT content release candidate with change log and amendment assessments; Systembeskrivning v2.0 tagged; Randomisation plan from statistician; EPL 16–18 §§ re-verified against the text in force after SFS 2026:1229; Archive format agreed with the archive authority
- **G5 RCT go-live (first RCT consent)**: EPM RCT approval (and any amendments) entered and PI-verified; Trial registered; registryId set and verified (code gate active); Randomisation list uploaded by custodian, hash commitment deposited, staging OQ passed and verified by statistician; Release 1.0 frozen and git-tagged; system version tag recorded; External pen test high findings closed; PostgreSQL major upgrade done; load test passed; Export validated end-to-end on pilot data with codebook; DPIA and Art. 30 updated for RCT; human-review checklist G5 signed
- **G6 Change during conduct (every change after G3)**: PR with change class, triggers T1–T9 and REQ/HAZ/RD references; If any trigger is yes: PI 'ändringsansökan needed?' decision recorded as RD; If an amendment is needed: EPM amendment approval entered and verified before the release or protocol version can activate (code gate); CONSORT-10 change log entry for any participant-facing change
- **G7 Data lock and close-out**: Last T4 window closed; all ReviewItems reviewed; open DataSubjectRequests closed; Final exports with manifests delivered to controller; Archive package accepted by the archive authority (receipt filed); Gallring and deletion executed only per RetentionDecision and written DPA instruction; decommission recorded

## Top risks
- The sponsor's qualification concludes the SMS intervention is MDSW: the RCT becomes an MDR Art. 82 clinical investigation needing tillstånd under lag (2021:600), and all three ethics routes and the timeline shift. The ISI primary outcome and 'CBT-I' and 'prevention' framing raise this risk. → Signed qualification memo before G1 (Q1 2027) with an MDCG 2019-11 rev.1 walk. Design keeps all software functions to storage and communication (no sleep-window computation, no adaptive or non-response messages, no scores, no participant feedback loops). Wellbeing framing and a claims audit of ads, registry and texts. Optional informal LMV contact. Conclusion B contingency planned.
- Timeline: a sequential RCT application pushes the 12-month follow-up past the 2030-01-01 project end. → Submit the pilot application by 2027-03-31 and the RCT application in parallel with the pilot (about 2027-10). Pilot learnings go through an ändringsansökan. G5 no later than 2028-03-01 with recruitment of about 20 per month. Raise extension or shortened-T4 options with Afa by 2027-12 if G5 slips.
- Dormant platform: critical Next.js and next-auth advisories, broken CI, false PITR/RPO, superuser DB access and fail-open audit lead to breach or loss of primary-outcome data. → G0 hardening before any study work; H04–H15 before the pilot; restore drills, a dedicated monitored worker, a dead-man switch and external uptime checks; pen test before the RCT.
- Safety: a participant's distress reply or deteriorating answers go unseen (queue truncation, night-time, clinician absence). → Completeness-guaranteed time-ordered review queue with true totals, inbound SMS captured, content-independent backlog SLA monitor, deputy clinician rota, no suicide-risk items via the platform, acute-risk exclusion in the oral call, crisis information on every page and in the information sheet.
- Pressure to add convenience automation (non-response reminders, adherence streaks, keyword triage, AI drafting) erodes the non-MDR position mid-study. → Non-negotiables in CLAUDE.md and the PR template, MDR-boundary invariant tests as required CI checks, trigger T8 forces a new MDR memo row, and every 'what would change this' path is pre-specified with an IUD amendment requirement.
- Health information leaks through SMS channels or link context on shared or employer phones (young retail employees), breaching the no-employer-disclosure promise. → Feedback behind token links, neutral templates, neutral domain and numeric sender, no employer names stored, no employer or union role, group-level reporting only offline with small-cell suppression.
- Allocation concealment or blinding compromised (operator DB access, UI leakage). → Statistician-generated, hash-committed, encrypted list; no slot read API; append-only allocations; operator has no study role; blinded export until SAP lock; statistician verification at lock.
- Legal citations and statute quotes in the documents are search-extract level (riksdagen.se, lagen.nu and eur-lex were unreachable) and could be wrong in ethics applications and contracts. → Every SRC starts UNVERIFIED; gate criteria require named human verification of cited sources; known mis-citations corrected (EPL §3 vs 4 §, HSLF-FS 2021:52 vs 2021:32, MDCG rev.1 date, Annex III 5(c)).
- Roles of Region Stockholm/SLSO, KI and Klara Psykiatri (forskningshuvudman, controller, processor, employer of clinicians, vårdgivare for referrals) stay unclear, blocking DPA, DPIA and journal duty decisions. → Recommended default allocation (SLSO controller, Klara processor without study roles, research-staff clinicians, referrals journaled in the vårdgivare's own system) to be confirmed in writing at G1; legal opinion on journalföringsplikt before G3.
- Archive-law conflict: existing purge jobs delete allmänna handlingar or outcome data (audit purge, token cleanup), or data is kept indefinitely without a decision. → Retention jobs disabled in study mode; tokens never deleted; gallring only via recorded RetentionDecision; archive package and handover at close; processor deletion only after controller receipt.

## Non-negotiables
- No participant may be registered, informed, consented or sent any study SMS in a sub-study unless a PI-verified EthicsApproval covers that sub-study and the exact information and consent versions; for the RCT a verified trial registry ID must also exist. Enforced in code (src/lib/study/gates.ts), not only by contract.
- Daily reminders and questionnaire invitations are materialised from the protocol in advance. No SMS is ever created, suppressed, delayed or altered because of a participant's response, non-response or interaction.
- No participant-facing aggregation: no streaks, counts, adherence percentages, progress bars, scores, trends or response-conditioned praise. Only factual position text such as 'Dag 5 av 28' or 'Formulär 2 av 4'.
- No platform computation of study scores with interpretation. Outcome instruments are captured raw with frozen option scores. No totals, labels, thresholds, colour-coding, ranking, sorting or filtering by response value anywhere, except a bare mechanical screening sum shown only to the human eligibility reviewer.
- Safety monitoring is human. The review queue is time-ordered and completeness-guaranteed. No content-based flags, keyword detection or automated triage; the exact STOPP keyword is the only parsed inbound content.
- Every clinician message is a deliberate click-to-send by a named study clinician, delivered behind a message-only token link; message text never appears in an SMS body. Veckoöversikt AI drafting is disabled in the study instance.
- No individual participant data to employers, unions or social partners. No employer or partner role or account, no employer names stored, group-level reporting only offline by researchers.
- Withdrawal (STOPP, self-service link or staff-recorded) takes immediate effect in one transaction: all schedules cancelled, all tokens revoked. No reason asked. Previously collected data kept as stated in the information sheet (EPL 19 §).
- No automatic deletion of study data. Gallring only on a recorded controller decision; tokens and audit log retained until archive handover.
- Study mode disables journal, meetings, Patientregistret, branching, AI suggest, integration API, progress bars and fine-grained interaction tracking. No care patients or other customers' data on the study instance.
- Participant data never enters dev, CI, staging or a Claude Code session; synthetic data only. Claude Code has no production access, never fills approver, VERIFIED or ethics fields, and never merges.
- Every change goes through a PR with change class, REQ/HAZ/RD IDs, the MDR-boundary checklist and the 'ändringsansökan needed?' triggers. A frozen content release or protocol version cannot change; changes require a new release, activated only when ethics-covered.
- Audit for study actions (consent, eligibility, randomisation, schedule activation, feedback, review, safety events, withdrawal, export) is transactional and fail-closed. Allocation, consent and audit tables are append-only at DB level.
- Participant-facing language never uses 'behandling', 'terapi', 'diagnos', 'intervention' or disease-prevention claims; enforced by the terminology lint. Ads, registry entry and information texts are part of the sponsor's claims audit.
- All hosting, backup and sub-processors are Swedish or EU entities with Art. 28 agreements; no US-headquartered provider in any data path.
