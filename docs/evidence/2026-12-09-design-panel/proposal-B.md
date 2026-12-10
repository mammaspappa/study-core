<!-- Planning evidence, design panel 2026-12-09. Snapshot; not maintained. -->

# Proposal B — B-trial-integrity-first

Stance B, trial integrity first, inside the MDR boundary. Every choice is judged by one test: can an ethics board, journal or auditor later reconstruct, for each participant, what was planned, what was delivered and when, from which frozen content version and code release, under which approved protocol, consent text and allocation? The system is built on egenvard as one dedicated single-tenant instance for Dnr 20260248. Core positions: (1) Enrolment is hard-gated in code. It needs a recorded EPM approval, approved text versions and, for the RCT, a trial registration. (2) Allocation uses an independent statistician's stratified list with varying block sizes. The system reveals one slot at a time, only after a human has confirmed eligibility, consent is documented and baseline is complete. The list hash is committed in advance and activation needs two people. (3) All participant-facing content is managed as code and frozen into tagged releases. Every send, token and response references its content version. (4) The daily SMS schedule is created in full in advance and never adapts to behaviour. The wait-list crossover is fixed at randomisation (R+37) and never triggered by completion. (5) Outcome quality comes first. The primary recovery-behaviour outcome must be measured the same way in both arms. Items are stored raw, with codes and explicit option scores, and responses are immutable. A narrow reminder for questionnaire timepoints, identical in both arms, protects intention-to-treat (ITT) follow-up and is added through an explicit IUD v2.3 change. (6) Safety review is human, the same for both arms, ordered by time, guaranteed complete and never ranked by content. (7) Clinician feedback is click-to-send behind a neutral token link, with fidelity tracking and an arm guard. AI suggestions are off. (8) Nothing is purged automatically. Exports are pseudonymised long format with a codebook, a blinded variant and data locks, and the data are handed to the forskningshuvudman's archive. The pilot is the system validation, so platform defects that harm data integrity must be fixed before the pilot. Where trial integrity collides with the IUD v2.2 text, the IUD is amended openly in v2.3 with a recorded MDCG 2019-11 walkthrough instead of being worked around.

## D1 — Platform base, tenancy, environments, operator

**Recommendation.** Base: the egenvard repo. Port hardened parts from journalsystem piece by piece. Tenancy: ONE dedicated single-tenant production instance 'afa-20260248', with its own DB, keys and domains. It serves the pilot and the RCT as separate SubStudy rows. Focus-group data never enters the platform. Environments: (1) dev: local and Claude Code sessions, synthetic seed only, fake SMS adapter. (2) ci: ephemeral Postgres 17 and a fake clock. (3) staging: same image tag as prod, separate keys and DB, synthetic participants, team phones only. This is the only environment where FAKE_CLOCK_OFFSET is honoured; startup refuses it when STUDY_ENV=prod. (4) prod: a Swedish data centre (GleSYS, Binero, City Network or Bahnhof, to be contracted) running compose services app, worker, postgres and migrate. Caddy terminates TLS and the app port is bound to 127.0.0.1. Backups go encrypted off-site to Swedish or EU S3 with Object Lock, not Backblaze B2. egenvarddev.terapistod.se never holds real data. Two neutral hostnames: a recruitment/information host, and a short SMS-link host that reveals no health or employer context. DB: the app connects as a non-superuser LOGIN role with BYPASSRLS. It has INSERT/SELECT-only grants on append-only tables (audit_log, research_consents, phase transitions, allocations). Migrations run under a separate owner role. RLS policies stay installed but are documented as 'not relied upon' in this single-tenant instance. requireStudyAccess(capability) is the access control. DEPLOYMENT_MODE=study switches off journal, meetings, work blocks, Patientregistret, branching UI, Leyr/webdoc/education integrations, the Art. 20 export UI, GroupProgressBar and AI suggest. Roles: Region Stockholm (SLSO/Centrum för psykiatriforskning) is the forskningshuvudman and controller. Klara Psykiatri is the processor and named platform operator under DPA v1.3 plus a study annex. The developer acts as a sub-processor under Klara only if given production access; otherwise staging only. After the project, data go to the controller's archive and are deleted from the instance. Klara keeps the code.

**Rationale.** A dedicated instance makes the data boundary, the controller's retention regime, the frozen RCT release, the archive handover and final erasure clean and provable. egenvard already carries the narrative that keeps the platform outside the study's own MDR qualification. What would change this: if Klara insists on multi-customer hosting before 2030, a full RLS rebuild becomes a G5 prerequisite.

**Regulatory analysis.** GDPR Art. 28: the DPA must name hosting and backup providers; DPA §7.1 still says 'to be specified'. Art. 32: least privilege. Art. 44+ and DPIA §5.1 exclude US providers; informationssakerhetspolicy §10-11 (Anthropic, Backblaze) contradicts this and must be cleaned up. Grant ethics text: 'säkra servrar inom EU'. IUD v2.2 §Research Instrument Framing: platform intended use is delivery + storage + audit. ToS §8.2 claims RLS isolation, which is false at runtime and must be corrected in v2.2. Forskningshuvudman is the legal entity, not the PI, under Etikprövningslagen; IUD, DPIA and Art. 30 currently equate the two. AI Act Art 2(6) research exemption is likely unavailable because Klara maintains the system after the project (UNVERIFIED, search-extract level). DOS-lagen (2018:1937) applies to the region's participant pages (Digg secondary sources, § numbers UNVERIFIED).

**Alternatives rejected.**
- journalsystem as base: It is a PDL journal with interpretive AI, score labels and an MDR position still 'Under bedömning'; reusing it imports that uncertainty and an IEC 62304 class B device framing. egenvard's IUD platform/sponsor split is the regulatory asset the study needs.
- Greenfield study app: Loses token links, SMS dispatch, consent ledger, audit, Veckoöversikt and the IUD, and would not reach a validated pilot in 2027-H2.
- Shared multi-customer/multi-study instance: Isolation depends on RLS, which does not work today: the app connects as superuser, policies are keyed on therapist, and materials use USING(true). Retention regimes would mix, and handover and erasure at study end would be messy.
- Separate pilot and RCT instances: Excluding pilot participants from the RCT needs one phoneHash space. It also doubles operations. The pilot ends before the RCT freeze, so per-SubStudy release pinning is enough.
- KI/Region REDCap for eCRF and randomisation, egenvard for SMS only: Two identity spaces to reconcile per day and timepoint, REDCap SMS usually goes through US providers, and the grant says outcomes are 'registreras via SMS-plattformen'. Kept as a fallback if G3 validation fails.
- Keep running as Postgres superuser: A superuser can disable the audit triggers, so audit immutability cannot be demonstrated.
- Membership-keyed RLS before the pilot: Means reworking about 78 withRLS sites and every public token route, with silent empty-result failures. Deferred to Klara's post-project multi-customer use.

**Reuse.** /home/user/egenvard/docker/docker-compose.prod.yml; /home/user/egenvard/deploy/template/docker-compose.prod.yml; /home/user/egenvard/src/lib/deployment.ts; /home/user/egenvard/src/lib/db/client.ts; /home/user/egenvard/scripts/rls-policies.sql; /home/user/egenvard/scripts/provision-org.sh; /home/user/journalsystem/scripts/deploy-update.sh; /home/user/journalsystem/scripts/sync-env-prod.sh; /home/user/journalsystem/src/app/api/version/route.ts

**Risks.**
- Klara does not sign as processor/operator, leaving no accountable operator
- One prod instance is a single point of failure for both sub-studies
- A BYPASSRLS app role means a SQL injection exposes all study data (mitigated by single tenancy, Zod validation and the DAST/pen test)

**Open questions.**
- Is Region Stockholm (SLSO) or KI the forskningshuvudman/controller in each of the three applications?
- Will Klara Psykiatri be processor and operator from 2027-01? Will the developer have production access (making them a sub-processor)?
- Which Swedish hosting provider, and who registers the neutral domains?
- Does Klara want to reuse the instance after the project (affects the erasure plan)?

## D2 — Domain model, roles and capability matrix

**Recommendation.** Reuse Patient as the encrypted contact identity and delivery anchor, because SmsSchedule, AccessToken, WeeklyReview and ConsentRecord all key on patientId. Add a StudyParticipant per SubStudy (unique per subStudyId and patientId) with a random pseudonymous studyCode. All research data and exports key on StudyParticipant/studyCode. Patient.therapistId = the PI's Therapist row (accountable owner), but in study mode access is decided only by StudyMember capabilities. People before consent live in Prospect and can be disposed of separately. New models (see dataModelSketch): Study, SubStudy (focus_group|pilot|rct), Arm (INT, WL with crossover), EthicsApproval (EPM Dnr, decision date, approved protocol and text versions, minorConsentRule), ProtocolVersion (+SAP hash), ProtocolConfig (typed schedule constants, frozen with the release), InformationText (immutable, sha256), StudyMember (role, validFrom/validTo), Prospect, ScreeningSubmission, EligibilityDecision, OralInformationContact, MaturityAssessment, ResearchConsent (append-only), StudyParticipant, ParticipantPhaseTransition, RandomisationList/AllocationSlot/Allocation, InterventionRelease/MaterialVersion/SmsTemplateVersion, InterventionPlan/InterventionDay, AssessmentEvent, InboundMessage, ReviewItem, SafetyContact, ReferralRecord, HarmRecord, ProtocolDeviation, WithdrawalRecord, DataSubjectRequest, ExportRun. Existing models extended: SmsSchedule, AccessToken, FormResponse, Interaction, WeeklyReview, AuditLog. Phases: consented → baseline_pending → baseline_complete → randomised → int_active | waiting → crossover_active → follow_up → completed. Terminal phases: withdrawn and excluded_pre_randomisation. Lost to follow-up is derived offline and is not a phase. One transition table (PATIENT_STATUS_TRANSITIONS pattern) is enforced in src/lib/study/phase.ts and every transition is audited. Capabilities live in src/lib/study/capabilities.ts, covered by a table-driven test. PI: everything including identity; records approvals; opens enrolment (data_manager co-signs); approves unblinded and key exports; never sees slots. study_clinician: review queue, raw responses, inbound messages, feedback (arm-guarded), admin messages, safety/referral/harm records, eligibility decision if delegated, identity view; no exports. research_coordinator: prospects, oral-information and maturity records if delegated, send-time changes, arm-masked unanswered and delivery lists, recording withdrawals; no inbound or free-text content. data_manager: upload and co-activate the randomisation list (no read access), exports, locks, executing data-subject requests. statistician_blinded: blinded export only, no UI. monitor: read-only consent, ethics, audit and deviation records. operator: system health only, no participant UI. All staff need MFA, and validTo is tied to Therapist.active.

**Rationale.** Separating identity (Patient) from research identity (studyCode) gives Art. 89 pseudonymisation almost for free and keeps reuse high. Typed, frozen ProtocolConfig makes the schedule part of the release. What would change this: if Klara needs one person in several concurrent studies, Patient becomes shared and StudyParticipant stays per SubStudy, which still works.

**Regulatory analysis.** Etikprövningslagen 17 § requires documented consent tied to version, and 18 § a maturity assessment (search extracts, UNVERIFIED-verbatim). SPIRIT 2025 item 2: protocol version stored per participant. CONSORT 2025 items 17-19. GDPR Art. 5(1)(c), 25, 32 and 89(1). Need-based, individual access as in HSLF-FS 2016:40 4 kap (care rules, used here as a benchmark; DPA item 8). CLAUDE.md: audit on every patient-data route. ToS §5.1 (licensed professionals only) must allow research staff in v2.2.

**Alternatives rejected.**
- New Subject model replacing Patient: Massive FK churn across the SMS, token, review and consent code paths, with high regression risk.
- Research consent as a new ConsentType row: Mixes up GDPR Art. 6(1)(a) with consent under Etikprövningslagen 17 §; IMY calls consent a poor basis for authorities.
- Team access via PatientClinician: It is display-only today and would need RLS as well.
- Arm stored on Patient, or protocol config as free JSON: No concealment or audit; not validatable or freezable.

**Reuse.** /home/user/egenvard/prisma/schema.prisma; /home/user/egenvard/src/lib/validation/schemas.ts (PATIENT_STATUS_TRANSITIONS); /home/user/journalsystem/src/lib/auth/permissions.ts; /home/user/journalsystem/src/lib/api/with-api.ts (requirePatientAccess pattern); /home/user/journalsystem/src/lib/auth/two-fa-gate.ts; /home/user/egenvard/src/lib/db/audit-actions.ts

**Risks.**
- Legacy patient routes bypass study capabilities if not disabled in study mode (mitigation: route guard plus a test that every /api route is either study-guarded or disabled)
- Patient-centred naming leaks into participant UI (UI label 'Deltagare')

**Open questions.**
- Who may make eligibility decisions and maturity assessments (delegation log)?
- Is an internal monitor role wanted?

## D3 — Scheduling engine, windows and crossover

**Recommendation.** (1) Materialiser in src/lib/study/schedule.ts. At randomisation, one transaction creates the INT plan, or for WL a crossover plan with fixed startsOn, plus 28 InterventionDay rows and 28 SmsSchedule rows (purpose daily_reminder). scheduledAt is computed from (localDate, localSendTime, Europe/Stockholm) with a timezone library, never by adding 24 h. Each row gets a unique dedupeKey day:{participant}:{plan}:{dayIndex}, plus templateVersionId and a send window [notBefore=scheduledAt, notAfter=min(+2 h, 21:30)]. (2) The participant chooses a send time between 07:00 and 21:00 in 15-minute steps at consent. It can be changed on a token preferences page or by staff; a change rewrites only pending rows from the next local day and is logged in ParticipantPreferenceChange. (3) Quiet hours: a hard 07:00-21:30 window for every SMS the participant did not trigger. Retries stay inside the send window. After notAfter the status becomes missed_window and a system ProtocolDeviation is written. No catch-up sends, and the program stays 28 calendar days. (4) Dispatch runs in a dedicated worker service (src/worker.ts; instrumentation.ts no longer starts pg-boss unless RUN_WORKER=true). Rows are claimed atomically with FOR UPDATE SKIP LOCKED, ordered by scheduledAt. The AccessToken is minted with smsScheduleId before the provider call. 46elks 'created'/'sent' count as in transit. Status unknown after 1 h means 'uncertain' plus a deviation, never a blind resend. A resend happens only on confirmed failure: the old token is revoked and the new one linked to the same day. Before every send the dispatcher re-checks phase, withdrawal, sms_contact scope and SubStudy status. (5) Assessments are anchored to the randomisation local date R for both arms: T0 within 14 days of consent (otherwise excluded_pre_randomisation), T1 invite R+29 with window to R+36, T2 R+91 ±14, T3 R+182 ±21, T4 R+365 ±30. Late answers are accepted until the window closes and exported with days_from_target. (6) Wait-list crossover is TIME-BASED and fixed at randomisation: WL startsOn = R+37 (day after the T1 window closes), materialised at randomisation. Staff may only postpone or cancel it, with a reason recorded as a deviation. INT days are R+1 to R+28. (7) Token validity per purpose: daily checklist until 12:00 local the next day; assessments until window close; feedback messages 30 days. (8) Every pg-boss schedule uses tz Europe/Stockholm. DST tests cover 2027-03-28, 2027-10-31, 2028-03-26, 2028-10-29, 2029-03-25 and 2029-10-28. Volume is about 4,480 daily, 1,000 assessment and 1,300 feedback SMS.

**Rationale.** Creating the full schedule up front turns 'what was planned' into data, so planned-vs-delivered exposure (CONSORT 24a) is a join, not a reconstruction. Fixed crossover keeps the T1 contrast free of contamination and identical across arms. What would change this: if the protocol sets other window lengths or a shorter wait, only the ProtocolConfig constants change.

**Regulatory analysis.** IUD v2.2 §Clinical Responsibility: 'Does not generate alerts, reminders, or recommendations based on recipient interactions or unanswered materials'. The CLAUDE.md MDR list means daily SMS must be a fixed schedule independent of responses; IUD v2.3 adds a new section 'Protocol-scheduled delivery'. MDCG 2019-11 rev.1 decision step: fixed-time SMS is communication (search-extract level, UNVERIFIED-verbatim). CONSORT 2025 items 10 and 24a; CONSORT-EHEALTH 6a-ii. The DPIA storage-limitation item on 72 h tokens must be updated to per-purpose expiry in DPIA v2.5.

**Alternatives rejected.**
- Nightly day-by-day materialisation: Planned exposure cannot be audited up front, and a failed nightly job silently drops days.
- Reuse /api/sms/plan: Max 20 items, distinct materials only, and dates expanded in the browser's time zone.
- Completion-based crossover (after T1 is submitted): Delivery triggered by interaction (IUD §Clinical Responsibility), timing that differs by arm, and non-responders would never get the program.
- Researcher-triggered crossover: Timing would vary by staff and could be forgotten.
- Catch-up or extension for missed days: Changes dose timing relative to T1 and makes exposure participant-specific.
- 'You haven't registered today' nudges: Forbidden adaptive reminders (CLAUDE.md), and they would change the intervention itself.

**Reuse.** /home/user/egenvard/src/lib/sms/scheduler.ts; /home/user/egenvard/src/jobs/sms-worker.ts; /home/user/egenvard/src/lib/tokens/generate.ts; /home/user/egenvard/src/app/api/integration/education/end-program/route.ts; /home/user/journalsystem/src/lib/resilience/fetch-with-timeout.ts; /home/user/journalsystem/src/app/api/group-sessions/[id]/dispatch/route.ts (transactional fan-out pattern)

**Risks.**
- DST or timezone bugs shift sends (mitigation: wall-clock invariant tests)
- A 46elks outage causes mass missed days (mitigation: monitoring; deviations exported)
- Participants choose times when the phone is at work (co-design input)

**Open questions.**
- T1 window of 7 days and crossover at R+37: confirm in the protocol
- Allowed send-time range and whether weekends are included
- May the daily registration be completed until 12:00 the next day?

## D4 — Recruitment → information → identity → consent → eligibility → enrolment

**Recommendation.** (1) Ads and industry channels link to a landing page on the recruitment host. It has no third-party scripts, pixels or analytics cookies, and shows the EPM-approved short and full information plus a youth version. Channel attribution uses a fixed 'hur hörde du om studien' list; employer names are never collected. (2) The interest form creates a Prospect with first name, mobile, birth date, retail yes/no and contact consent. The phone is verified with a 6-digit SMS OTP (ParticipantOtp generalised from utlatande-otp: 5 min expiry, 60 s re-issue, 5 attempts). Only +467 numbers are accepted. Rate limits per number and per IP are stored in Postgres, IPs come from request-ip.ts, a honeypot field is used, and there is no third-party CAPTCHA. (3) A screening questionnaire is sent via token. Raw answers are encrypted in ScreeningSubmission. Staff see the raw answers, at most a mechanical sum, and no computed eligibility. (4) EligibilityDecision is made by a delegated clinician, who ticks each protocol criterion code. An exclusion reason code is mandatory for the CONSORT flow. Pilot participants are flagged by phoneHash for RCT exclusion. If the protocol uses T0 data for eligibility, a second post_baseline decision is required before randomisation. (5) Staff make an oral information call to the verified number and record an OralInformationContact. For 16-17-year-olds they record a MaturityAssessment. A young person who understands consents alone. Otherwise the person is excluded by default (EthicsApproval.minorConsentRule); a two-guardian path is used only if the approval requires it. Guardians are never contacted by default. (6) Digital consent: a token link to the same number shows the exact approved information and consent text versions, stamped with their hashes. Each scope is ticked explicitly (participation, SMS contact including 12-month follow-up, interviews/recording for the pilot). Grants and refusals are written append-only to ResearchConsent, with ethicsApprovalId, protocolVersionId, text ids, registryId for the RCT, identityMethod oral_call_plus_sms_token and ageAtConsent. (7) Patient, StudyParticipant and the random studyCode are created in the same transaction. Then the T0 invite is sent and the send time is captured. (8) Hard gates: SubStudy can be open_for_enrolment only with an approval, DPA and DPIA references and, for the RCT, a registryId, and opening takes two people (PI + data_manager). The consent page refuses any text version not in the approval. (9) BankID is not required. (10) No personnummer: sickness absence is self-reported and staff check duplicates on phoneHash, name and DOB. (11) For ineligible, declined or unreachable prospects, only a minimal CONSORT screening log is kept. Identifying data and raw answers are disposed of after recruitment closes, only under a controller gallringsbeslut, using the dry-run/apply script.

**Rationale.** Verified phone possession plus an oral call to that number plus a token consent gives identity assurance that matches the login-free design. Human eligibility decisions with reason codes produce the CONSORT flow directly. What would change this: an EPM demand for stronger identity proof (then BankID becomes optional-primary), or planned register linkage (then personnummer is collected and must appear in the ethics application).

**Regulatory analysis.** Etikprövningslagen 16-19 §§ (search extracts, UNVERIFIED-verbatim; reworded by SFS 2026:1229 from 2027-07-01, so the pilot probably falls under the old text and the RCT under the new). 18 §: a 15-17-year-old who understands consents alone, otherwise 'vårdnadshavarna' do. EPM FAQ on electronic consent (UNVERIFIED-verbatim). Prop. 2002/03:50: implied consent is insufficient. GDPR 6(1)(e) + 9(2)(j) + 89(1) for an authority (IMY guidance); Art. 5(1)(c),(e); Art. 13 notice at collection (open finding in compliance-overview-patient-forms.md). DPA §3.11 warranty becomes a technical gate (IUD Commitment #11). ICMJE: registration before first consent. DOS-lagen WCAG 2.1 AA. privacy-policy-sv §8 (no third-party cookies). Archive law: no gallring without a decision (Regionarkivet, search extract).

**Alternatives rejected.**
- Existing clinician-created Patient plus intake token: Cannot handle self-referral from ads, and creates full records before consent.
- Platform-computed eligibility from ISI/PSS cut-offs: Computed scoring with interpretation (CLAUDE.md); IUD §Minor support says the platform makes no eligibility assessments.
- Mandatory BankID: Not all 16-17-year-olds have it, which creates selection bias, and Idura would become a sub-processor.
- Guardian contact by default for 16-17-year-olds: Not required by 18 § if the young person understands, and EPM warns that it can compromise the young person's autonomy.
- Consent by token only, with no oral contact: EPM requires the method to show that the right person consented after being informed, and the protocol promises oral information.
- Collect personnummer for register linkage: Minimisation: Försäkringskassan data begin after the employer sick-pay period, so they add little for short absences.

**Reuse.** /home/user/journalsystem/src/lib/utlatande-otp/index.ts; /home/user/journalsystem/src/lib/security/request-ip.ts; /home/user/journalsystem/src/lib/validation/public-submission-schemas.ts; /home/user/journalsystem/src/lib/validation/age.ts; /home/user/journalsystem/src/lib/consent/versions.ts (structure only); /home/user/egenvard/src/lib/consent/state-machine.ts (append-only pattern); /home/user/egenvard/src/components/admin/oral-consent-modal.tsx; /home/user/journalsystem/scripts/retention-check.ts (dry-run/apply)

**Risks.**
- SMS-pumping abuse of OTP (mitigation: limits per number, IP and day, +467 only)
- Screening collects sensitive data before consent; the ethics approval must cover screening
- Statute text differs after 2027-07-01

**Open questions.**
- Operational definitions of 'elevated stress and sleep problems' and who decides eligibility
- Exclude 16-17-year-olds judged not to understand, or use the guardian route?
- Is register linkage of sickness absence planned?
- Does the controller adopt a gallringsbeslut for screening data from people who were not enrolled?

## D5 — Randomisation and allocation concealment

**Recommendation.** 1:1 allocation using stratified permuted blocks with random block sizes of 4 and 6. Proposed strata: gender (woman vs other) × age band (16-20 vs 21-25), giving 4 strata. The statistician makes the final choice in 08-randomisation-plan.md. An independent statistician, not involved in enrolment, feedback or follow-up, generates the list offline with a documented script and seed, at least 120 slots per stratum. The list's SHA-256 is recorded in the trial master file before upload. The data_manager uploads it and the hash is verified. Slots are stored with the arm encrypted under a dedicated RANDOMISATION_KEY, which only the worker environment holds. Activation needs PI + data_manager and a recorded staging OQ. No API returns or decrypts unused slots, and pgaudit object auditing covers allocation_slots. Reveal is automatic: the worker runs one serializable transaction as soon as the last gate is met. Gates: human eligibility (including post_baseline if configured), ResearchConsent granted, T0 complete, SubStudy open. The transaction takes the lowest unused slot in the stratum FOR UPDATE and creates the Allocation, plans, AssessmentEvents T1-T4 and a neutral allocation notice from frozen arm-specific texts, then audits study.randomised with stratum, seq and list hash. Allocation is irreversible. Mistakes become deviations and the allocation is kept (ITT). If a stratum runs out, the system fails closed and notifies the data manager. Participants and clinicians are unavoidably unblinded. The statistician gets a masked A/B export until the SAP is locked, and coordinator follow-up lists are arm-masked. Monthly reconciliation compares slots used with allocations. Pilot: single-arm, all intervention, no randomisation. The module is validated by OQ on staging (at least 10,000 simulated allocations, a concurrency test, a leakage/API test) and a dress rehearsal before G5. Pilot participants are excluded from the RCT. CONSORT 17a: statistician, script and seed. 17b: blocks of 4/6, strata. 18: central computer with sequential encrypted slots revealed after baseline. 19: coordinators enrolled, the system assigned, and no enroller had access to the sequence.

**Rationale.** Concealment, independence and auditability are CONSORT items reviewers check. Revealing the allocation only after baseline guarantees baseline is collected before allocation. What would change this: a statistician preferring different strata or minimisation (the list format stays the same), or a protocol needing post-baseline eligibility review (already a configurable gate).

**Regulatory analysis.** CONSORT 2025 (BMJ 2025;389:e081123) 17a, 17b, 18, 19; SPIRIT 2025 items 2 and 22; CONSORT-EHEALTH V1.6.1 (all search-extract level). IUD v2.2 §Research Responsibility says the platform does not recruit or analyse. IUD v2.3 adds 'administrative execution of a sponsor-generated allocation list': strata are demographic, no health data is used, and the action is lookup and storage, so non-device under MDCG step 3 (operator's documented position).

**Alternatives rejected.**
- Simple randomisation: Risk of gender imbalance at n=160, and sex/gender analyses are planned.
- Minimisation: Deterministic elements, harder to conceal, and it needs an in-platform algorithm.
- Fixed block size of 4: Predictable at block ends, because unblinded participants tell staff their allocation.
- Stratifying on baseline ISI/PSS cut-offs: Score thresholding on the platform crosses the MDR boundary and is not needed.
- Sequence generated in the platform: Weakens statistician independence and seed documentation; journalsystem sampling.ts (mulberry32) is not cryptographic.
- A staff 'Randomisera' button: Adds timing discretion; automatic execution after the gates removes it.
- Randomised pilot: Halves intervention UX data in n≈20, and wait-list pilot participants would wait 5 weeks for a technical pilot.

**Reuse.** /home/user/journalsystem/src/app/api/group-sessions/[id]/dispatch/route.ts (atomic fan-out + per-participant audit); /home/user/egenvard/src/lib/db/encryption.ts; /home/user/egenvard/src/lib/db/audit.ts

**Risks.**
- The operator holds RANDOMISATION_KEY (mitigation: role separation, pgaudit, reconciliation)
- Strata data entered wrongly (validate at consent, deviation process)
- Too little stratum balance for the gender subgroup 'other'

**Open questions.**
- Who is the independent statistician?
- Strata and the definition of the gender variable
- Is a post-baseline eligibility confirmation required?

## D6 — Intervention content, versioning, freeze and terminology

**Recommendation.** All participant-facing study content is managed as code: checklist materials, goal list, pages, SMS templates, allocation notices, invites and receipts. It lives as JSON under content/studies/afa-20260248/<release>/, using terapistod-material/v1 extended with itemCode, optionCodes, optionScores and instrumentCode/version. Changes go through PRs with CODEOWNERS approval (PI-delegate). scripts/study/import-release.ts creates immutable MaterialVersion and SmsTemplateVersion rows (sha256 of canonical JSON) and an InterventionRelease manifest (INT-x.y.z, manifest hash, app git SHA). Study materials are locked: the editor and PUT /api/materials/[id] refuse them, so deleteMany/createMany never runs on them. Daily checklist has three sections, each an info header with checkboxes: Återhämtning (4-6 activities); Sömnvanor (4-6 general habits derived from CBT-I principles, e.g. regular wake time, wind-down, screens, bed for sleep, get up if unable to sleep, daylight/activity); and Mitt mål, with the item 'Jag gjorde mitt mål idag' and the participant's chosen goal label. No free text, no sleep-diary clock times, and no sleep-window or sleep-efficiency computation anywhere. The personal goal is chosen from a frozen list (codes G01-Gnn) on the first page of the program: for INT at start and for WL at crossover, never at baseline, to avoid contamination. It is stored encrypted, can be changed at most once a week with history kept, is echoed back as the participant's own choice and is never evaluated. Participant dynamic text is factual position only ('Dag 5 av 28', 'Formulär 2 av 4'). GroupProgressBar and the bundle percentage are removed from the study render path. No streaks, counts, badges, scores or 'så går det'. Terminology: 'program', 'egenvårdsmaterial', 'sömnvanor', 'återhämtning'. Never 'behandling', 'terapi', 'KBT-I', 'intervention', 'insats', 'insomni', 'diagnos', and no efficacy claims; the seed claim in scripts/seed/materials.ts must never be loaded in the study instance. A CI lint covers content JSON, the study i18n namespace and SMS templates, and also checks Swedish diacritics. SMS: neutral, no health words, aim for one GSM-7 segment (base64url token, short host), STOPP footer, sent from a dedicated reply-capable ELKS_SENDER_NUMBER. Co-design chooses tone among neutral variants. Change path: focus group → INT-1.0.0, frozen before G3 → pilot → INT-2.0.0, frozen before the RCT ethics application so that the application describes the final content. After RCT start, changes go only through a CHG record with an ändringsansökan assessment. Every token and response references materialVersionId, and every SMS its templateVersionId and renderedBodySha256.

**Rationale.** CONSORT-EHEALTH 5-iii and the IUD's claim of 'forensic reconstruction' are only true if delivered content is immutable and referenced. Freezing before the RCT application aligns the approved text with what runs. What would change this: the sponsor choosing to allow goal free text (then encrypted label substitution plus a DPIA update).

**Regulatory analysis.** CLAUDE.md bans patient-facing aggregation and therapeutic claims. IUD Commitment #1 and ToS §3.4 (terminology); materialguide-sv §1-§4; materialguide-ai §2, §4 rule 6, §9. MDR Art 2(12): intended purpose follows from labels, instructions and promotional statements (snippet-corroborated). CJEU C-427/24 (secondary sources, UNVERIFIED) says the objective function also matters. Recital 19 (lifestyle/well-being). CONSORT-EHEALTH 5-iii, CONSORT 2025 item 10. IUD §Research Instrument Framing item 2 is false today and true after this change. DPIA treats fieldSnapshot as unencrypted structural metadata, so the goal choice must stay inside the encrypted value. The focus group is recorded as patient and public involvement (SPIRIT 2025, item number UNVERIFIED).

**Alternatives rejected.**
- Edit content in the existing admin editor: Mutable, versioning is cosmetic, and recreating fields breaks responses and open links.
- Free-text personal goal: Unencrypted text in fieldSnapshot, identifiability, no harmonised analysis, more review burden, and a temptation to process it algorithmically.
- Goal chosen at baseline by both arms: Exposes the wait-list arm to an intervention element.
- Progress bar or 'X av 7 dagar' for motivation: Patient-facing aggregation (CLAUDE.md MDR trigger).
- Branching content on stress or sleep answers: Forbidden by materialguide §3, and it would be adaptive intervention logic.

**Reuse.** /home/user/egenvard/src/app/api/materials/export/route.ts; /home/user/egenvard/src/app/api/materials/import/route.ts; /home/user/egenvard/src/components/patient/page-renderer.tsx; /home/user/egenvard/src/app/[locale]/(patient)/material/[token]/page.tsx; /home/user/egenvard/docs/regulatory/adhd-parent-material-design.md (design-doc pattern); /home/user/egenvard/src/app/[locale]/(admin)/pages/group-test/page.tsx (dry-run walkthrough)

**Risks.**
- Co-design pushes toward motivational or health-claim copy (lint plus PI review)
- Late content changes after pilot delay the RCT application

**Open questions.**
- Final item lists for each section and the goal list
- Is goal change allowed mid-program?
- Program name shown to participants

## D7 — Twice-weekly clinician feedback, inbound SMS and arm guard

**Recommendation.** The clinician writes in an 'Återkoppling' panel derived from Veckoöversikt. On click-to-send, the encrypted message is stored in WeeklyReview (messageKind study_feedback). The participant gets a fixed neutral SMS, 'Du har ett nytt meddelande: <länk>', with a feedback_message token valid 30 days. The message page shows the clinician's text and logs openedAt; there is no reply box. IUD v2.3 amends Veckoöversikt constraint 6 to allow a message-view token that carries only clinician-authored text. Reuse the weekly-review route logic behind requireStudyAccess. Default window: since this participant's last sent feedback. Raw entries only: a grid of the participant's own daily ticks plus inbound messages, with no totals, percentages or trends. The consent and phase check runs before the pending row is created. AI suggest is OFF: WEEKLY_REVIEW_AI_ENABLED and NEXT_PUBLIC_... are false, enforced by a test; the ai-suggest route returns 404 in study mode; aiSuggestionsEnabled=false for every study Patient. Worklist: participants in int_active or crossover_active, showing intervention week and two protocol slots (A: days 1-4, B: days 5-7, i.e. 8 messages over 28 days). It is ordered by slot due time only and documented in IUD v2.3 as a protocol-calendar list that does not depend on participant interactions. Fidelity fields: participantId, week, slot, messageSha256, charLength, deliveryStatus/deliveredAt (46elks webhook mapped by providerMessageId), openedAt. The fidelity export carries no message text; a restricted content export exists for PI-designated raters. Inbound: every inbound SMS is stored encrypted, matched by phoneHash to ALL participants with that number, and creates a ReviewItem. STOPP/STOP, matched tolerantly, goes to withdrawal (D10). A single fixed, content-independent receipt SMS ('Tack för ditt meddelande. Det läses av studiepersonal vardagar. Vid akut fara ring 112, för vårdråd 1177.') is sent at most once per 24 h per participant. Its text is frozen and ethics-approved. Arm guard, server-side and tested: sending study_feedback returns 409 unless phase is int_active or crossover_active. A separate study_admin kind, with a mandatory category (scheduling, technical, safety), is allowed for all arms, is sent the same way and is exported with its category.

**Rationale.** A link keeps health content out of the SMS channel and makes delivery versus receipt measurable for fidelity (CONSORT 24a). The arm guard protects the comparator. What would change this: co-design data showing very low open rates; then the sponsor could accept plain SMS under a written content rule, a ToS/DPA amendment and a DPIA risk entry.

**Regulatory analysis.** IUD v2.2 §Veckoöversikt constraints 1-7 (6 amended in v2.3) and §AI-assisted drafting; ai-suggestion-feature-mdr-analysis.md §5.2 and §8; ai-agent-instructions-v1 l.95-96. ToS §10.2, DPA §4.2.4, DPIA R3 and R13. CONSORT 2025 24a; CONSORT-EHEALTH 6a-ii. AI Act Art 50 is not triggered while AI is off. The receipt SMS matches the CLAUDE.md 'automated … based on interactions' pattern, so IUD v2.3 must document it as a content-independent transactional acknowledgement (RD needs human acceptance before build).

**Alternatives rejected.**
- Plain-text feedback SMS: Health content in the SMS body, in 46elks traffic history for up to 90 days and on lock screens or workplace phones; violates ToS §10.2 and DPA §4.2.4; gives no read receipt.
- AI-drafted feedback: The agent prompt forbids sleep and activity advice; AI would change how intervention content is produced; minors' data would go to Mistral; legal items in ai-suggestion memo §8 are still open.
- Scheduled or batch feedback: Breaks Veckoöversikt constraint 4.
- In-app chat: Creates real-time and crisis expectations (ToS §6.3).
- No inbound receipt: Leaves a silent gap for distress messages sent at night or at weekends.

**Reuse.** /home/user/egenvard/src/app/api/patients/[id]/weekly-review/route.ts; /home/user/egenvard/src/components/admin/weekly-review-panel.tsx; /home/user/egenvard/src/app/api/sms/webhook/route.ts; /home/user/journalsystem/src/app/api/webhooks/46elks/delivery/route.ts

**Risks.**
- Lower read rate behind the link
- Clinicians use admin messages for intervention content (category audit, SOP)
- Receipt SMS judged interaction-triggered (fallback: static crisis info only)

**Open questions.**
- Slot definitions and the 459-character cap
- Feedback manual and fidelity coding plan
- Receipt text and crisis numbers

## D8 — Safety monitoring and referral inside the MDR boundary

**Recommendation.** Review queue ('Granskningskö'): a ReviewItem is created for every inbound SMS, every assessment submission T0-T4 (both arms), the screening submissions of enrolled participants, and withdrawal notes. Daily checklists contain only ticks. They are reviewed through the feedback window (marked reviewed when included in sent feedback or marked explicitly) and are not SLA items. Ordering is strictly by submittedAt, oldest first, showing age, studyCode, name and type. No sorting by value, colours, badges, thresholds, labels or 'risk' wording, and identical treatment in all arms. Completeness: no cap, true totals, and an item leaves the queue only with reviewedAt and a named reviewedBy. A SQL view feeds a compliance monitor that counts items older than the SOP SLA (proposed: inbound 1 working day, assessments 2). Counts only are shown on the dashboard and e-mailed to the clinician team, with no identities or content. Every action is audited with participantId. The assessment view shows raw items plus at most a mechanical instrument total. No labels, cut-offs or deltas; previous timepoints appear as separate raw columns. Crisis information is static on every page footer, in the receipt SMS, the information sheet and the consent: 'not monitored 24/7, 112 for acute danger, 1177 for care advice', plus sponsor-approved helplines (verify numbers). Clinician-entered records: SafetyContact; ReferralRecord (destination 112/psychiatric emergency, 1177/primary care, own care provider, or 'advised to contact företagshälsovård'; participant informed; disclosure consent given, declined or emergency; external journal reference); HarmRecord (seriousness and relatedness by clinician judgement). A referral never means withdrawal (ITT). Journalföring: the platform journal module stays off. Monitoring, feedback and queue review are research records in the study system. An individual clinical assessment or a referral is treated as hälso- och sjukvård by the clinician's vårdgivare (Klara or SLSO) and journalled in that vårdgivare's ordinary journal system; the study keeps only a reference. Secrecy: moving study information to care or occupational health requires the participant's recorded consent, except in emergencies under the clinician's own legal duties. Staff never contact employers, unions or företagshälsovård; participants are advised to contact them themselves.

**Rationale.** Human, time-ordered review with a completeness guarantee meets the ethics commitment ('kliniker övervakar löpande … rutin för att fånga upp och hänvisa') without the platform interpreting anything. Monitoring that is equal across arms prevents differential referral bias, and referral and harm records answer the CONSORT 2025 harms and concomitant-care items. What would change this: a legal opinion that protocol feedback itself is hälso- och sjukvård, in which case feedback is also journalled by the vårdgivare.

**Regulatory analysis.** Grant ethics text. IUD v2.2 §Boundaries and §Clinical Responsibility; CLAUDE.md MDR list. journalsystem docs/läkemedelsverket-correspondance.md reply and risk-form-scoring.md §5.3 'Inga automatiska varningar'. MDR Art 2(1) 'monitoring'. PDL 3 kap. 1 § and prop. 2007/08:126 (search extracts; journal duty UNVERIFIED, legal opinion required). OSL 24 kap. 8 § (damage test UNVERIFIED) and the SOU 2023:76 outer secrecy boundary. ToS §6.3. CONSORT 2025 harms item and 24b. Grant: no individual data to employers or unions. IUD v2.3 needs a 'Clinician review queue' section: time-ordered, content-agnostic, completeness-guaranteed, with the SLA count as a workload metric.

**Alternatives rejected.**
- Automated deterioration flags or thresholds on ISI/PSS: Monitoring plus interpretation is a medical purpose. The Läkemedelsverket reply says processed presentation that supports decisions can qualify a tool as a device. The IUD says 'NOT a participant monitoring system'.
- Queue ranked by response values: Content-based triage is clinical decision support.
- SLA review of every daily tick: About 80 items a day at peak with no safety signal, which erodes attention for the items that matter.
- Use the Egenvård journal module for referrals: Break-glass and aktivt val are broken and journal retention purges wrongly; it would turn the instance into a PDL journal with 10-year retention.

**Reuse.** /home/user/egenvard/src/app/api/patients/unread-responses/route.ts; /home/user/egenvard/src/app/api/patients/[id]/responses/[tokenId]/read/route.ts; /home/user/egenvard/src/lib/compliance/monitors.ts; /home/user/egenvard/src/lib/compliance/kinds.ts; /home/user/journalsystem/src/lib/forms/scoring.ts (scoreValue/scoreResponses only)

**Risks.**
- SLA missed during holidays (staffing plan in SOP)
- The SLA count email is seen as an interaction-based alert (counts only, documented in the IUD)
- Unresolved journal-duty question at G2

**Open questions.**
- SLA values and staffing over weekends and holidays
- Who is the vårdgivare for study clinicians, and which journal system do they use?
- Will any suicidality item be included? If so, a 24 h review SOP is required

## D9 — Follow-up assessments, instruments, reminders

**Recommendation.** Battery, confirmed by the sponsor in the protocol and SAP: ISI, PSS-10, a recovery-experience/behaviour questionnaire administered identically in both arms, a short turnover-intention scale, self-reported sickness absence (days and episodes, recall period aligned with each timepoint), concomitant care and help-seeking, T0 demographics, and optionally a negative-effects measure (e.g. NEQ) for those who received the program. PRIMARY OUTCOME DESIGN FLAW: the daily checklist exists only for INT in weeks 1-4, so recovery behaviour 'registreras via SMS-plattformen' cannot be compared between arms. Recommendation: the primary recovery-behaviour outcome is the questionnaire at T0, T1 and T2-T4 in both arms, and daily data are process and adherence measures. If the sponsor insists on daily registration, the wait-list arm must get measurement-only daily registration, which changes the comparator and must appear in the ethics application and registration. Implementation: study-scoped instrument definitions with instrumentCode, version and licenceRef, verbatim licensed Swedish text, item codes (isi_01..07, pss_01..10), option codes, and explicit optionScores (PSS items 4, 5, 7, 8 reverse-keyed [4,3,2,1,0]). One MaterialBundle per timepoint, showing 'Formulär X av Y' only. Values are validated server-side against the frozen version, unique per (accessTokenId, itemCode), with server timestamps and encrypted values plus a full snapshot. Analysis scoring happens offline (SAP syntax). Clinician-side mechanical totals use ported R14 scoreValue logic without the label functions. Participants never see scores. Windows as in D3. Non-response reminders (new IUD v2.3 feature, built only after RD-009 is accepted by a human): for assessment timepoints T0-T4 only, never for the daily program. At most two neutral, frozen, ethics-approved reminders at +3 and +6 days if the bundle is incomplete, identical in both arms, inside the window and quiet hours. Coordinators also get an arm-masked call list for T1 non-responders from window day 5. A licence record (holder, terms, fee, Swedish version source) must exist for each instrument before G2.

**Rationale.** Completeness of follow-up decides whether the ITT analysis is credible. An automated, arm-identical reminder is fairer and more reliable than staff discretion. Raw coded storage makes scoring reproducible offline. What would change this: if legal or Läkemedelsverket review rejects the reminder's non-device argument, fall back to the manual arm-masked call SOP.

**Regulatory analysis.** IUD v2.2 §Clinical Responsibility and §Unanswered Material Reporting ('no automated follow-up') forbid this today. The change goes through Commitment #12 / ToS §3.5 with an MDCG 2019-11 rev.1 walkthrough: the reminder only checks whether a submission exists (simple search) and sends neutral communication; no health data is processed and the purpose is research data completeness, not disease monitoring. This is the operator's documented position, subject to legal review (search-extract level). CLAUDE.md lists this pattern as 'stop and re-read', so Claude Code must not build it before RD-009 is Accepted. IUD §Subscale Scoring allows clinician-side mechanical sums. materialguide-sv §2 and materialguide-ai §2 ban standardised instruments and must be amended (v1.2) to allow research outcome instruments stored raw. Läkemedelsverket reply: raw display without processing can be decisive. SPIRIT 2025 item 26. The BSI precedent in the screening-instruments.ts header shows licence checks are needed (ISI and PSS-10 licences UNVERIFIED).

**Alternatives rejected.**
- No reminders: Attrition at 3, 6 and 12 months in young retail workers threatens ITT linear-mixed-model validity and weakens the missing-at-random assumption.
- Manual re-sends only, from the unanswered list: Depends on staff, differs by arm when staff know the arm, and is error-prone across 160×5 timepoints.
- Reminders to everyone regardless of completion: Confusing for completers; adds noise without changing the regulatory character.
- Platform-computed scores or labels for analysis: MDR trigger and duplicates the offline SAP work; the existing PSS template cannot reverse-score.

**Reuse.** /home/user/journalsystem/prisma/seed-forms.ts (ISI/PSS-10 structure only); /home/user/journalsystem/src/lib/forms/option-scores.ts; /home/user/journalsystem/src/lib/forms/scoring.ts; /home/user/egenvard/src/lib/materials/screening-instruments.ts; /home/user/egenvard/src/app/api/sms/bundle/route.ts; /home/user/egenvard/src/app/api/patients/unanswered-materials/route.ts

**Risks.**
- The primary-outcome issue is left unresolved until the ethics application
- Instrument licence fees or delays
- RD-009 rejected, which lowers follow-up rates

**Open questions.**
- Which recovery instrument, turnover-intention scale and absence items, and their Swedish versions?
- Confirm the primary-outcome definition (questionnaire, both arms)
- Include NEQ?

## D10 — Withdrawal, STOPP, lost to follow-up, erasure

**Recommendation.** One service, withdrawParticipant(participantId, scope, channel, actor), in src/lib/study/withdrawal.ts. It runs in a single transaction with fail-closed audit. Scope pause_program_sms: stops the remaining daily SMS and feedback and keeps assessments; the participant chooses it on the token page. Scope leave_study (19 §): immediate stop of ALL study SMS (pending and sending cancelled), every AccessToken revoked, plans and AssessmentEvents cancelled, phase set to withdrawn, no further contact. Data collected before the effective time are kept and used as stated in the information text. No reason is asked; an optional field is labelled 'frivilligt'. Channels: SMS STOPP/STOP with tolerant matching applied to every participant with that phoneHash via updateMany, leading to leave_study plus one confirmation SMS; the 'Avsluta deltagande' token page; or staff recording (phone or inbound message), effective from when the participant expressed it. The dispatcher re-checks before every send. Unreviewed ReviewItems remain in the safety queue. Lost to follow-up is not a state: invitations continue on schedule, and LTFU is derived offline per SAP. GDPR requests create a DataSubjectRequest that is forwarded to the controller within 2 working days. Nothing is deleted automatically. If the controller decides on erasure, a scripted dry-run/apply deletion runs with audit and an export note. The Art. 20 export is disabled in study mode, because Art. 20 does not apply to processing under 6(1)(e).

**Rationale.** Clear and immediate semantics respect participant autonomy and keep the dataset analysable. Separating 'pause' from 'leave' keeps follow-up data from people who only want fewer messages. What would change this: an EPM approval that requires deleting already-collected data on request.

**Regulatory analysis.** Etikprövningslagen 19 § (three search extracts, UNVERIFIED-verbatim): 'omedelbar verkan … data som hämtats in dessförinnan får dock användas'; EPM: no reason needed; prop. 2025/26:260 says continued use still needs a GDPR assessment. GDPR Art. 6(1)(e) basis (not 7(3)); Art. 17(3)(d), Art. 20 scope, Art. 21(6). Arkivlagen and the BG-plan. DPA lines 231 and 235. CONSORT 2025 flow reasons (discontinued vs lost).

**Alternatives rejected.**
- STOPP as SMS-consent-only withdrawal (current behaviour): Ambiguous against the research withdrawal in 19 §.
- STOPP stops only the program and questionnaires continue: Participants reasonably read STOPP as 'stop everything', and contacting them afterwards would breach their autonomy.
- Delete data on withdrawal: Destroys ITT data and conflicts with 19 § and archive law.
- Status change without side effects (current defect): Withdrawn participants would keep getting SMS.

**Reuse.** /home/user/egenvard/src/app/api/sms/webhook/route.ts; /home/user/egenvard/src/lib/consent/state-machine.ts; /home/user/egenvard/src/app/api/integration/education/end-program/route.ts

**Risks.**
- Withdrawals hidden in free-text inbound messages are missed (queue SLA plus SOP)
- Shared phone numbers cause unintended withdrawals (staff review of multi-match)

**Open questions.**
- Confirm the STOPP meaning in the information text
- May data be used after withdrawal (19 §), and does the information text say so?

## D11 — Research export, locks, retention, archive, OSL requests

**Recommendation.** The worker runs exports as background jobs, never synchronous HTTP. Files are encrypted (AES-256, passphrase delivered out of band) and kept in restricted storage. Downloading needs MFA plus the right role; unblinded and key exports also need a second-person approval. Each export creates an ExportRun row (sha256, row counts, codebook version, release codes, cutoff) and an audit row study.export_generated. Long-format datasets keyed by studyCode, with dates plus day offsets from R: participants (sub-study, arm or mask, stratum, gender, age at consent, phase dates, crossover, withdrawal date/scope/channel, consent/protocol/release versions); assessments_long (timepoint, instrument, version, item, raw code, option score, invited, reminders, submitted, days_from_target, material version); daily_long (plan, day, local date, item, value, SMS scheduled/sent/delivered/status, token first open, submitted); feedback_events (no text); inbound metadata; deviations; referrals and harms (restricted to PI); consort_counts from one pure module with characterisation tests. The codebook is generated from the frozen instrument definitions, together with a manifest. The key file (studyCode to name, phone, DOB) is a separate export kind for PI only, with a separate passphrase. Blinded export: A/B mapping held by the data manager. Arm-revealing datasets (daily, feedback, crossover) are excluded until the SAP lock, which is recorded as a CHG. Adherence and feasibility (>70%) are computed offline with denominator rules set in the SAP; the platform never shows adherence percentages. Data locks at G6 (all T1 windows closed) and G7 (all T4 closed): a lock export plus an encrypted, hashed pg_dump. Responses are immutable after lock; corrections are FormSubmissionInvalidation rows with a reason, and the original is kept. Retention: in study mode, enforce-retention purges and cleanup-expired-tokens deletion are disabled (tokens expire but are kept), with tests. Disposal only through scripts/study/dispose.ts (dry-run/apply), which cites a recorded controller gallringsbeslut. Archive handover by 2029-12, to the forskningshuvudman's archive (Regionarkivet, BG-plan Forskningsverksamhet v2.0, or KI DHP): CSV UTF-8 datasets with codebook, encrypted DB dump, audit export, consents with texts, approvals, protocol versions, release manifests, content JSON, source tag, deviation/harm/referral records and validation reports. The controller signs a receipt, and data are deleted on written instruction with a certificate. OSL/TF and Art. 15 requests are handled by the controller; the processor supplies a per-participant extract (kind controller_request) within an agreed SLA and never discloses directly.

**Rationale.** Analysis readiness for ITT linear mixed models needs long, coded, timestamped and versioned data with every non-response kept, plus locks and a blinded path. What would change this: the controller choosing to keep its own copy as the primary archive earlier, which would mean handover at each lock.

**Regulatory analysis.** GDPR Art. 5(1)(b),(e) and 89(1). Dataskyddslagen 3 kap. 6 § on archiving (search extract). Regionarkivet: 'Allmänna handlingar får inte gallras utan stöd i lag eller myndighetsbeslut' (search extract). KI DHP: consents are kept while identifiable data are kept. OSL 24 kap. 8 § (max 70 years; test UNVERIFIED). TF public access via the controller. SPIRIT 2025 item 26; CONSORT 2025 flow and analysis populations; CONSORT-EHEALTH 6a-ii; ICMJE data-sharing statement. The IUD's 5-year vs 10-year audit retention conflict is resolved: kept until handover, then the controller decides.

**Alternatives rejected.**
- Reuse /api/export: Identifying, crashes on bundles, and built for Art. 20.
- Wide-format export: Loses event timing and is awkward for linear mixed models.
- Dashboards of outcomes on the platform: The IUD says the platform does not perform statistical analysis, and it would be an MDR trigger.
- Patient UUID as pseudonym: Appears in logs and URLs.
- Keep automatic retention purges: Breaks archive law and loses ITT data; the audit purge also conflicts with the immutability trigger.

**Reuse.** /home/user/egenvard/src/app/api/export/route.ts (decrypt/include patterns only); /home/user/journalsystem/scripts/retention-check.ts; /home/user/egenvard/src/jobs/sms-worker.ts; /home/user/egenvard/src/lib/materials/group-progress.ts (status derivation only, not for display)

**Risks.**
- Export leaks arm into the blinded set (column allow-list test)
- Decryption failures silently become blanks (fail loudly)

**Open questions.**
- Which archive receives the data (Region or KI) and in which formats?
- Does the SAP define the feasibility denominator?
- Data-sharing plan for registration

## D12 — Platform hardening prerequisites and ports

**Recommendation.** BEFORE PILOT (G3), required, because the pilot is the system validation: (1) Build: pnpm only (delete package-lock.json), Dockerfile and CI on --frozen-lockfile, a typecheck script, eslint instead of next lint, Node 24 LTS image and actions, unit + integration (Postgres service) + e2e smoke in CI, blocking audit at high, schema migration smoke test, schema-change PR comment, branch protection, pre-commit hook, PR template, CODEOWNERS, Renovate for security updates. (2) Patches: next ≥16.5.x, next-auth 4.24.15, prisma 7.10.x, patched nodemailer, zod ≥4.6.6, tiptap ≥3.30.5, next-intl ≥4.17; pnpm audit clean at high. (3) DB: non-superuser app role with append-only grants and a migrator role; rls-policies.sql fixed (invoices lines removed, ON_ERROR_STOP=1); public routes use explicit token-scoped queries. (4) Audit: fail-closed, in-transaction study audit; AuditLog.participantId and subStudyId; request-ip.ts last-hop IP; token page opens audited; classifyAuditAction extended. (5) SMS: dedicated worker, tz on every schedule, atomic claim, fetchWithTimeout, requireBaseUrl, quiet hours, AccessToken.smsScheduleId. Webhook: ELKS_TRUSTED_IPS allowlist plus secret via timingSafeCompare, terminal-state guard, WeeklyReview delivery mapping, inbound storage, tolerant STOPP across all matches. A reply-capable ELKS_SENDER_NUMBER is mandatory in study mode. (6) Integrity: MaterialVersion with lock; server-side validation, idempotency and maxAccesses on form responses; server timestamps on interactions; submission keyed by raw-token hash, not the UUID; loud decrypt failures. (7) Retention and token cleanup disabled in study mode (no FK fix by cascade). (8) Exposure: 127.0.0.1 port binding; key report kept out of the repo and listed in .gitignore/.dockerignore; JOURNAL_SIGN_KEY plus app/migrator URLs in all templates; sync-env-prod with env-parity test; deploy-update.sh wrapped in { } with self re-exec and its test; rollback by image tag. (9) Auth: mandatory MFA (two-fa-gate pattern); BankID mock compiled out of non-dev builds; secure cookies. (10) Study-mode route guards with tests. (11) Ops: port journalsystem backup.sh (AES + S3 Object Lock, EU), basebackup, wal-archive/restore, pitr-restore, wal-cleanup; fix backup-verify; cron-watchdog plus alert.sh heartbeats, including after each dispatch run and a daily 'scheduled vs sent vs delivered' metric; /api/health with SELECT 1 and worker heartbeat; /api/version with git SHA and INT release; EU uptime monitor; restore and PITR drills recorded. (12) WCAG 2.1 AA (axe in CI plus a manual check) and a tillgänglighetsredogörelse. (13) OWASP ZAP baseline. BEFORE RCT (G5): frozen and tagged release; randomisation OQ; 400-day time-travel E2E and DST suite; load test at 2×; external pen test closed; PostgreSQL 17 and Node LTS upgrades done before the freeze (PG16 EOL ~Nov 2028 and Node 22 EOL ~2027-04, both UNVERIFIED general knowledge); at least 4 weeks of pilot with no P1 incidents; 46elks DPA or documented position; second restore drill. DEFERRED (Klara, post-project): membership RLS, journal break-glass/aktivt val/retention fixes, participant BankID. DO NOT PORT: interpretive AI, score labels and trends, goal-progress, PatientContact, Fortnox, consent text v2.0, dual-guardian FB 6:13 logic (unless the guardian route is chosen).

**Rationale.** Data integrity in the pilot is the evidence base for the RCT's system validation (IEC 62304 5.7 style, as Läkemedelsverket recommends even for non-devices). Major upgrades before the freeze avoid changing runtimes mid-trial.

**Regulatory analysis.** GDPR Art. 32. CLAUDE.md audit requirement (HSLF-FS 2016:40, a care benchmark). IUD §Research Instrument Framing item 2. CONSORT-EHEALTH 5-iii and 5-iv. Läkemedelsverket reply #6. DOS-lagen (UNVERIFIED §§). DPIA R10 and R13; the webhook-secret risk merged into R15. ToS §8.2 is corrected in v2.2.

**Alternatives rejected.**
- Harden during the pilot: STOPP failing under RLS, duplicate sends and audit gaps would corrupt the pilot's validation evidence.
- Full RLS rebuild first: Large effort with silent-failure risk, and single tenancy removes the cross-tenant threat.
- Keep npm plus pnpm: Two divergent lockfiles are the root cause of 22 red CI runs.

**Reuse.** /home/user/journalsystem/.github/workflows/ci.yml; /home/user/journalsystem/.github/workflows/schema-change-comment.yml; /home/user/journalsystem/.githooks/pre-commit; /home/user/journalsystem/src/lib/security/request-ip.ts; /home/user/journalsystem/src/lib/security/api-key-compare.ts; /home/user/journalsystem/src/lib/base-url.ts; /home/user/journalsystem/src/app/api/webhooks/46elks/delivery/route.ts; /home/user/journalsystem/scripts/backup.sh; /home/user/journalsystem/scripts/basebackup.sh; /home/user/journalsystem/scripts/pitr-restore.sh; /home/user/journalsystem/docker/pg-config/wal-archive.sh; /home/user/journalsystem/scripts/cron-watchdog.sh; /home/user/journalsystem/scripts/lib/alert.sh; /home/user/journalsystem/tests/unit/ops/env-parity.test.ts; /home/user/journalsystem/tests/unit/ops/deploy-script.test.ts; /home/user/journalsystem/src/lib/auth/two-fa-gate.ts

**Risks.**
- The patch backlog keeps growing (Renovate, monthly security window)
- alert.sh SMTP_PASSWORD vs SMTP_PASS mismatch during the port

**Open questions.**
- Budget and procurement for the external pen test before G5

## D13 — Regulatory documentation and traceability system

**Recommendation.** IDs: SRC-<family>-<ref> source register (e.g. SRC-EPL-18, SRC-GDPR-89.1, SRC-MDR-2.1, SRC-MDCG201911r1-step3, SRC-CONSORT2025-18, SRC-SPIRIT2025-22, SRC-CEH-5iii, SRC-ICMJE-REG, SRC-IUD22-VECKO-4, SRC-CLAUDE-MDR-ALERTS, SRC-AFA-ETH-n, SRC-PROT-v-§). Each source carries a verification status (UNVERIFIED or verified, with by/date/URL). REQ-<AREA>-NNN requirements (GATE, ID, CONS, ELIG, RAND, SCHED, CONT, FB, SAFE, ASMT, WDR, EXP, AUD, SEC, OPS, A11Y, MDR). RD-NNN decisions (RD-001..014 = D1..D14, ADR format). HAZ-NNN study risk file (ISO 14971 style). R-AFA-NN DPIA risks. CHG-NNNN change records. DEV runtime deviations. Releases tagged vX.Y.Z (app) and INT-x.y.z (intervention). Tests are named with REQ ids. Machine-readable files: docs/studies/afa-20260248/04-requirements.yaml and 05-source-register.yaml, with a generated trace matrix. CI tests (trace-consistency.test.ts) check that: every REQ has a source and a test, or 'verification: manual' with a procedure; every tag exists; every referenced path exists; every compliance doc has a version and a history row; forbidden terms are absent; MDR import invariants hold (weekly-review-suggest.ts never imports study or journal tables; no participant component imports scoring); and a freeze-guard fails if content/ or participant routes change during a freeze without a CHG whose assessment is not_needed or approved. A gate script blocks G2 and G5 while any referenced SRC is still UNVERIFIED. Document set in docs/studies/afa-20260248/: README, 01 system description (Swedish, versioned per ethics application), 02 roles and data flows, 03 study intended use and MDR qualification (sponsor-owned and signed; the platform drafts it), 04/05 trace files, decisions/, 06 risk file, 07 study DPIA (controller), 08 randomisation plan, 09 DMP and codebook, 10 safety and referral SOP, 11 content design (adhd-parent pattern), 12 change control, 13 validation plan and reports, 14 release register, reviews/regulatory-review-<date>.md and human-review-checklist per gate, progress.md, information-texts/. New versions of existing docs: IUD v2.3 (protocol-scheduled delivery, assessment reminders, randomisation, review queue, feedback link amending constraint 6, receipt SMS, study-mode deactivations, EPL citation fix from 3 § to 3-4 §§/6 §, MDCG rev.1 dated June 2025); ai-suggestion memo v1.2 (AI disabled in the study; Annex III citation fixes); DPIA v2.5; Art. 30 v2.2 (Activity 14); DPA v1.3 plus study Annex A; ToS v2.2 (§5.1 research staff, §10.2, §6.2/§10.1 contradictions, §8.2); participant privacy notices for adults and 16-17-year-olds; regelverk research section (EPL incl. SFS 2026:1229, GDPR 89, OSL 24:8, Arkivlagen, DOS-lagen, lag 2021:600, AI Act); materialguide-sv v1.2; breach v1.1 (processor-to-controller 24 h, PI step); infosec and riskanalys v1.1 (remove Anthropic, B2, Fortnox); key-management; CLAUDE.md; architecture.md; copy the Läkemedelsverket reply into docs/correspondence. Change control: Standard, Normal or Kritisk (andringsstyrning.md), plus a 'protocol-affecting' flag. Changes that trigger an 'ändringsansökan needed?' assessment, recorded by the PI because EPM gives no advance rulings: participant-facing text, SMS timing or frequency, eligibility or screening, randomisation or strata, arms or crossover timing, instruments or timepoints, data flows, recipients or sub-processors (including AI), the safety routine, retention or archiving, and new personal data categories. Sponsor MDR qualification (before G2): walk MDCG 2019-11 rev.1 for each function. Recommended intended-purpose wording: support recovery and sleep habits of young retail employees (well-being, Recital 19), not treatment or prevention of insomnia or stress disorder. ISI is a research outcome only. Send a re-targeted informal letter to Läkemedelsverket (fix the HSLF-FS 2021:32 citation). If the memo concludes MDSW, the pilot and RCT become clinical investigations under MDR Art 82, needing tillstånd under lag (2021:600) 2 kap via Läkemedelsverket, which forwards to EPM (EPL 4 a §; §§ UNVERIFIED). Sponsor duties then follow Art 62(2),(3),(4)(b),(c),(d),(f),(h),(l) and (6): CIP, investigator's brochure, device identification (= InterventionRelease + app tag), AE procedures (HarmRecord), likely +3-4 months (UNVERIFIED). No in-house exemption, because Klara maintains the system. Trial registration gate: the RCT must be registered in a WHO primary registry or ClinicalTrials.gov with a data-sharing statement before its first consent. registryId is required to open enrolment and is stamped on each consent. Claude Code: a CLAUDE.md study section (read progress.md first; PR template fields REQ/HAZ/RD/CHG; update the yaml in the same PR; never edit Accepted RDs, supersede them; history rows say 'Reviewer: pending human'; keep UNVERIFIED markers; no therapeutic claims in commits or PRs; check the branch before push). CODEOWNERS requires human approval for docs/regulatory, docs/studies decisions, content/studies and prisma/schema.prisma. progress.md is updated every session. Release notes are generated from CHG records and the trace diff.

**Rationale.** With Claude Code writing most of the code, regulatory trace drift is the main process risk. Machine-checked IDs and CODEOWNERS turn the trace into a CI gate instead of a memory exercise.

**Regulatory analysis.** MDR Art 2(1), 2(12), 2(45), 62, 82; Recital 19; MDCG 2019-11 rev.1 (June 2025); CJEU C-427/24 (secondary sources). Lag 2021:600, förordning 2021:631, HSLF-FS 2021:32 (all search extracts, UNVERIFIED). journalsystem Läkemedelsverket reply (qualification is the manufacturer's job; no förhandsbesked). EPM amendment page ('inga förhandsbesked'; trigger is participant safety or the risk-benefit assessment). ICMJE; WHO TRDS v1.3.1; SPIRIT 2025 item 31; CONSORT 2025 item 10. IUD Commitment #12, ToS §3.5. andringsstyrning.md §3, §4.2, §6.

**Alternatives rejected.**
- journalsystem's table-only traceability: No requirement IDs, colliding prefixes, approvals not captured.
- Ledger kept in git-ignored .superpowers/: Loses audit evidence.
- Platform-only qualification with no sponsor memo: The IUD itself says study qualification is the sponsor's responsibility, and the 'prevention' framing is the main risk.

**Reuse.** /home/user/journalsystem/docs/andringsstyrning.md; /home/user/journalsystem/docs/risk-form-scoring.md; /home/user/journalsystem/docs/adr/2026-08-07-sparr-vs-patientregistret.md; /home/user/journalsystem/docs/plans/access-control-remediation-progress.md; /home/user/journalsystem/docs/human-review-checklist-2026-08-21.md; /home/user/journalsystem/docs/regulatory-review-2026-08-06.md; /home/user/journalsystem/tests/unit/docs/doc-consistency.test.ts; /home/user/egenvard/docs/regulatory/ai-suggestion-feature-mdr-analysis.md (memo template); /home/user/egenvard/docs/correspondence/lakemedelsverket-mdr-guidance-request.md

**Risks.**
- The MDSW outcome is decided late (memo before G2)
- Primary statute text never verified (gate script)

**Open questions.**
- Who signs the qualification memo and the change assessments?
- Which registry, and should the pilot be registered too?

## D14 — Work breakdown and sequencing

**Recommendation.** Critical path: roles and qualification → system description → ethics application #2 (pilot) → pilot release → pilot → RCT freeze → RCT application → registration → recruitment. Dates: G0 2027-01-31 (baseline, trace scaffolding, roles). G1 about 2027-02-15 (focus-group application; system description v1.0 shows only staging demos). G2 about 2027-03-15 (pilot application, before SFS 2026:1229 takes effect; MDR memo signed). Focus groups 2027-04/05 → INT-1.0.0 frozen 2027-07-15. Build WP-04 to WP-13 from 2027-02 to 2027-07. OQ and drills in 2027-08. G3 pilot go-live about 2027-09-01. Pilot 2027-09 to 2027-12. G4 about 2028-01-31 (pilot report, INT-2.0.0, randomisation OQ, system description v2.0, RCT application under the amended EPL). Registration 2028-03. G5 RCT go-live about 2028-04-15. Recruitment until 2028-10-31 at the latest (about 25 per month). G6 T1 lock about 2029-01-15. G7 final lock about 2029-12-07 (last T4 window closes about 2029-11-30). G8 archive handover 2029-12-20. If RCT enrolment is not complete by 2028-10-31, the SAP must state in advance whether to extend the grant or truncate T4 for late randomisations. Claude Code: code, tests, migrations, CI, ports, draft documents, system description drafts, trace upkeep, staging OQ scripts. Humans: legal roles and signatures, ethics applications, instrument licences, content co-design, statistician list, RD acceptance, legal opinions, pen-test procurement, drills sign-off, recruitment, clinical SOPs and work, archive handover.

**Rationale.** Under this plan the 12-month follow-up only fits inside the project if the RCT starts by about 2028-05. Everything else follows from that.

**Regulatory analysis.** EPL changes via SFS 2026:1229 take effect 2027-07-01 (UNVERIFIED detail), so applications before and after that date fall under different texts. ICMJE timing. EPM processing times UNVERIFIED.

**Alternatives rejected.**
- Pilot application after the focus groups (about 2027-06): Pushes the pilot to 2028 and the RCT's 12-month follow-up beyond 2030-01-01. The pilot application instead describes the boundaries for co-design changes, and changes are handled by ändringsansökan.
- Combine the pilot and RCT applications: Content is not yet final and the budget assumes three applications. Kept as a fallback if the timeline slips.

**Reuse.** /home/user/journalsystem/docs/plans/access-control-and-review-remediation.md (plan skeleton); /home/user/journalsystem/docs/git-workflow.md

**Risks.**
- Ethics decision delays
- Recruitment shortfall
- Single-developer bottleneck

**Open questions.**
- Expected EPM turnaround and resubmission buffer
- Recruitment capacity per month through social partners

## Data model sketch

```prisma
// New enums
enum SubStudyKind { focus_group pilot rct }
enum SubStudyStatus { draft approved open_for_enrolment enrolment_closed follow_up_only locked archived }
enum StudyRole { pi study_clinician research_coordinator data_manager statistician_blinded monitor operator }
enum MinorConsentRule { self_if_understands_else_exclude self_if_understands_else_guardians }
enum ParticipantPhase { consented baseline_pending baseline_complete randomised int_active waiting crossover_active follow_up completed withdrawn excluded_pre_randomisation }
enum TokenPurpose { screening consent assessment daily_checklist goal_selection feedback_message admin_message preferences withdrawal }
enum SmsPurpose { otp consent_link screening_link daily_reminder allocation_notice assessment_invite assessment_reminder feedback_notice admin_notice stopp_receipt inbound_receipt }
enum TimepointCode { T0 T1 T2 T3 T4 }
enum WithdrawalScope { pause_program_sms leave_study }
enum ExportKind { blinded unblinded key_file consort lock_snapshot archive_package controller_request fidelity_content }
// SmsStatus gets two new values: missed_window, uncertain

model Study { id String @id @db.Uuid; code String @unique /* AFA-20260248 */; funderRef String; forskningshuvudman String; controllerName String; processorName String; piId String @db.Uuid; timezone String @default("Europe/Stockholm"); startsOn DateTime @db.Date; endsOn DateTime @db.Date; subStudies SubStudy[]; members StudyMember[] }
model SubStudy { id; studyId; kind SubStudyKind; code /* PILOT|RCT */; status SubStudyStatus; targetN Int; currentEthicsApprovalId?; currentProtocolVersionId?; releaseId? /* frozen InterventionRelease */; registryName?; registryId?; enrolmentOpenedById?; enrolmentCoApproverId?; arms Arm[]; @@unique([studyId, code]) }
model Arm { id; subStudyId; code /* INT|WL */; hasCrossover Boolean; @@unique([subStudyId, code]) }
model ProtocolConfig { id; releaseId @unique; sendWindow /* 07:00-21:30 */; selectableTimes /* 07:00-21:00 */; dailyDays Int /* 28 */; dailyTokenCutoff /* 12:00 next day */; graceMinutes Int /* 120 */; crossoverOffsetDays Int /* 37 */; t0MaxDays Int; t1Offset/Window; t2..t4 Offset/Window; reminderOffsetsDays Int[] /* [3,6] */; receiptMinIntervalH Int; sha256 }
model EthicsApproval { id; subStudyId; kind /* initial|amendment */; epmDnr; decisionDate @db.Date; decisionDocSha256; minorConsentRule; approvedProtocolVersionId; approvedInfoTextIds String[] @db.Uuid; supersedesId?; recordedById; verifiedById }
model ProtocolVersion { id; subStudyId; version; versionDate; docSha256; sapVersion?; sapSha256? }
model InformationText { id; subStudyId; kind /* summary|participant|youth|consent|privacy|screening */; locale; version; contentMd; sha256 @unique; status /* draft|approved|retired */ }
model StudyMember { id; studyId; therapistId; role StudyRole; validFrom; validTo?; delegationNote?; addedById }

model Prospect { id; subStudyId; phoneHash; encryptedPhone; encryptedFirstName; encryptedBirthDate; phoneVerifiedAt?; sourceCode; status; priorParticipation Boolean; disposedAt?; disposalDecisionRef? }
model ParticipantOtp { id; prospectId?; participantId?; codeHash; expiresAt; attempts Int; consumedAt? }
model ScreeningSubmission { id; prospectId; materialVersionId; encryptedAnswers; submittedAt }
model EligibilityDecision { id; prospectId; stage /* screening|post_baseline */; eligible Boolean; criteriaMet String[]; exclusionReasonCode?; decidedById; decidedAt }
model OralInformationContact { id; prospectId; staffId; contactedAt; method; informationTextId }
model MaturityAssessment { id; prospectId; assessorId; assessedAt; method; outcome /* understands|does_not_understand */; encryptedNote?; ethicsApprovalId }
model ResearchConsent { id; subStudyId; prospectId; participantId?; ethicsApprovalId; protocolVersionId; informationTextId; consentTextId; registryId?; granter /* participant|guardian */; guardianOrdinal Int?; decision /* granted|declined */; scopes String[]; method ConsentMethod; identityMethod /* oral_call_plus_sms_token|in_person|bankid */; oralInfoContactId?; maturityAssessmentId?; ageAtConsent Int; ipAddress?; userAgent?; createdAt } // append-only: INSERT-only grant plus trigger

model StudyParticipant { id; subStudyId; patientId; prospectId @unique; studyCode String @unique; phase ParticipantPhase; genderCode; ageBand; stratumCode?; localSendTime String; consentedAt; baselineCompletedAt?; randomisedAt?; randomisationLocalDate @db.Date?; crossoverStartsOn @db.Date?; withdrawnAt?; protocolVersionId; releaseIdAtRandomisation?; @@unique([subStudyId, patientId]) }
model ParticipantPhaseTransition { id; participantId; fromPhase?; toPhase; at; actorId?; actorJob?; reasonCode? } // append-only
model ParticipantPreferenceChange { id; participantId; field; oldValue; newValue; effectiveFrom @db.Date; via /* token_page|staff */; actorId? }
model GoalSelection { id; participantId; planId; encryptedGoalCode; selectedAt; supersedesId? }

model RandomisationList { id; subStudyId; version; fileSha256 @unique; generatedByRef; method; strata Json; status /* staged|active|retired */; uploadedById; activatedById?; coActivatedById?; activatedAt? }
model AllocationSlot { id; listId; stratumCode; seq Int; encryptedArm /* RANDOMISATION_KEY */; usedAt?; participantId? @unique; @@unique([listId, stratumCode, seq]) }
model Allocation { id; participantId @unique; armId; slotId @unique; listSha256; allocatedAt; lastGate /* baseline_complete|post_baseline_eligibility */ } // append-only

model InterventionRelease { id; code @unique /* INT-2.0.0 */; manifestSha256; appGitSha; frozenAt; frozenById; changeRecordCode /* CHG-xxxx in git */ }
model MaterialVersion { id; materialId; version Int; contentJson Json; fieldsJson Json /* itemCode, optionCodes, optionScores, instrumentCode/version, licenceRef */; sha256; releaseId?; @@unique([materialId, version]) }
model SmsTemplateVersion { id; templateKey; locale; body; sha256; maxSegments Int; releaseId; @@unique([templateKey, locale, releaseId]) }

model InterventionPlan { id; participantId; kind /* primary|crossover */; startsOn @db.Date; days Int; releaseId; cancelledAt?; cancelReason?; @@unique([participantId, kind]) }
model InterventionDay { id; planId; dayIndex Int; localDate @db.Date; status /* scheduled|sent|delivered|failed|missed_window|cancelled */; smsScheduleId? @unique; @@unique([planId, dayIndex]) }
model AssessmentEvent { id; participantId; timepoint TimepointCode; targetDate @db.Date; windowOpensAt; windowClosesAt; bundleId?; status /* scheduled|invited|partial|completed|missed|cancelled */; invitedAt?; completedAt?; remindersSent Int @default(0); @@unique([participantId, timepoint]) }

// Additions to existing models
SmsSchedule  += purpose SmsPurpose; participantId?; interventionDayId?; assessmentEventId?; weeklyReviewId?; templateVersionId?; renderedBodySha256?; dedupeKey String? @unique; notBefore; notAfter; claimedAt?; claimId?; appGitSha?
AccessToken  += purpose TokenPurpose; participantId?; smsScheduleId?; materialVersionId?; interventionDayId?; assessmentEventId?; weeklyReviewId?; firstOpenedAt?
FormResponse += materialVersionId; itemCode; @@unique([accessTokenId, itemCode])
Interaction  += clientTimestamp DateTime? // createdAt is always server time
WeeklyReview += participantId?; subStudyId?; messageKind /* study_feedback|study_admin */; adminCategory?; interventionWeek Int?; slot String?; accessTokenId?; deliveryStatus; deliveredAt?; openedAt?; messageSha256; charLength Int
AuditLog     += participantId?; subStudyId?; actorRole?; @@index([participantId, createdAt]) // INSERT/SELECT-only grant
model FormSubmissionInvalidation { id; accessTokenId; reasonCode; encryptedNote?; invalidatedById; at }

model InboundMessage { id; providerMessageId @unique; phoneHash; encryptedBody; receivedAt; matchedParticipantIds String[] @db.Uuid; isStopp Boolean; receiptSentAt? }
model ReviewItem { id; participantId; sourceType /* inbound_sms|assessment_submission|screening_submission|withdrawal_note|daily_checklist */; sourceId; submittedAt; reviewedAt?; reviewedById?; @@index([reviewedAt, submittedAt]) }
model SafetyContact { id; participantId; staffId; at; method; encryptedNote }
model ReferralRecord { id; participantId; clinicianId; decidedAt; destination; participantInformed Boolean; disclosureConsent /* given|declined|not_needed|emergency */; encryptedSummary?; externalJournalRef?; continuesInStudy Boolean }
model HarmRecord { id; participantId; recordedById; reportedAt; onsetDate?; encryptedDescription; serious Boolean; relatedness; action; outcome }
model ProtocolDeviation { id; subStudyId; participantId?; category; detectedBy /* system|staff */; detectedAt; description; impactAssessment?; assessedById? }
model WithdrawalRecord { id; participantId; scope WithdrawalScope; channel /* sms_stopp|token_page|staff_recorded */; expressedAt; recordedById?; encryptedVoluntaryReason?; smsCancelled Int; tokensRevoked Int; inboundMessageId? }
model DataSubjectRequest { id; participantId?; prospectId?; type; receivedAt; forwardedToControllerAt?; controllerDecision?; legalGround?; executedAt?; executedById? }
model ExportRun { id; subStudyId; kind ExportKind; requestedById; approvedById?; dataCutoffAt; fileSha256; rowCounts Json; codebookVersion; releaseCodes String[]; isLock Boolean }
```

## Work packages

### WP-00 — Governance, roles, contracts
- Goal: Settle the controller/forskningshuvudman, processor/operator, hosting, sub-processors, primary-outcome definition and MDR qualification approach
- Depends on: 
- Needed by: G1 (roles) / G3 (contracts)
- Deliverables: 02-roles-and-data-flows.md signed; RD-001..RD-014 Accepted; Hosting + 46elks DPAs; DPA v1.3 + Annex A signed; Neutral domains
- Key files: docs/studies/afa-20260248/02-roles-and-data-flows.md; docs/studies/afa-20260248/decisions/; docs/regulatory/data-processing-agreement.md
- Acceptance: Every RD has Status Accepted and a named human reviewer; Hosting provider named in DPA §7.1 and Art. 30; 46elks DPA or documented position recorded (DPIA R10)
- Human only: Signatures; Provider selection; Legal opinions on journal duty and OSL; Primary-outcome decision

### WP-01 — Engineering baseline
- Goal: Reproducible green build on patched dependencies
- Depends on: 
- Needed by: G0 2027-01-31
- Deliverables: pnpm-only build; Ported CI with audit gate and schema smoke test; Pre-commit hook, PR template, CODEOWNERS; Renovate; /api/version and DB-checking /api/health; Study-mode flag skeleton; Integration suite fixed (invoices removed)
- Key files: package.json; docker/Dockerfile; .github/workflows/ci.yml; .github/pull_request_template.md; .github/CODEOWNERS; src/lib/deployment.ts; tests/integration/cross-module.test.ts
- Acceptance: CI green on 5 consecutive PRs; pnpm audit --prod has no high or critical findings; Branch protection with required checks
- Human only: Enable branch protection and required reviews; Approve versions

### WP-02 — Traceability and Claude Code process
- Goal: Make the regulatory trace a CI gate
- Depends on: 
- Needed by: G0
- Deliverables: docs/studies/afa-20260248 skeleton; 04-requirements.yaml and 05-source-register.yaml; trace-consistency, doc-version, terminology and MDR-invariant tests; freeze-guard; progress.md; CLAUDE.md study section
- Key files: docs/studies/afa-20260248/; tests/unit/docs/trace-consistency.test.ts; tests/unit/study/mdr-invariants.test.ts; CLAUDE.md
- Acceptance: CI fails on an untraced REQ, unknown SRC, missing history row, forbidden term or forbidden import
- Human only: Approve the ID scheme and CLAUDE.md section; Name the CODEOWNERS

### WP-03 — System description for ethics applications
- Goal: Swedish system description per application
- Depends on: WP-00, WP-02
- Needed by: v1.0 2027-02-10; v2.0 2028-01-20
- Deliverables: 01-system-description v1.0 (focus group + pilot); v2.0 (RCT) with release manifest and screenshots
- Key files: docs/studies/afa-20260248/01-system-description.md
- Acceptance: Approved by PI; Every claim traced to a REQ
- Human only: Submit the applications in Ethix; Content decisions

### WP-04 — Platform hardening (security and integrity)
- Goal: Fix the defects listed in D12 that block the pilot
- Depends on: WP-01
- Needed by: G3 2027-09-01
- Deliverables: Non-superuser DB roles; Fail-closed audit with participantId; request-ip port; Dedicated worker with atomic claim; Webhook hardening and inbound storage; STOPP fix; Retention and token cleanup off in study mode; Mandatory MFA, mock BankID removed; Study-mode route guards
- Key files: src/lib/db/client.ts; scripts/rls-policies.sql; src/lib/db/audit.ts; src/lib/sms/scheduler.ts; src/jobs/sms-worker.ts; src/instrumentation.ts; src/app/api/sms/webhook/route.ts; src/app/api/form-responses/route.ts; src/lib/auth/auth-options.ts; docker/docker-compose.prod.yml
- Acceptance: App role cannot UPDATE or DELETE audit_log or disable triggers; Two workers produce 0 duplicate sends; Crash after provider accept leads to no blind resend; STOPP under the app role withdraws all matches; Audit failure aborts study actions; Purge jobs are no-ops in study mode
- Human only: Production secrets and key ceremony

### WP-05 — Ops resilience and environments
- Goal: Staging and prod in a Swedish DC with real PITR and monitoring
- Depends on: WP-01, WP-00
- Needed by: Staging 2027-05-01; G3
- Deliverables: Provisioned staging and prod; Ported backup/PITR chain; Watchdog and heartbeats; Uptime monitoring; Runbooks; Drill reports
- Key files: scripts/backup.sh; scripts/basebackup.sh; scripts/pitr-restore.sh; docker/pg-config/; scripts/cron-watchdog.sh; docs/operations/
- Acceptance: PITR drill restores within an RPO of 5 minutes or less; Watchdog alert tested
- Human only: Contracts, DNS, key custody, drill sign-off

### WP-06 — Study domain model, capabilities, gates
- Goal: Study, SubStudy, approvals, members, participants and phases
- Depends on: WP-04
- Needed by: G3
- Deliverables: Migrations; capabilities.ts with requireStudyAccess; phase.ts; Four-eyes enrolment gate; Registry gate; Study admin UI; StudyAuditAction registry
- Key files: prisma/schema.prisma; src/lib/study/capabilities.ts; src/lib/study/phase.ts; src/app/api/studies/
- Acceptance: No consent possible without an approval covering the shown texts; Capability matrix test passes
- Human only: Record the real EPM decisions

### WP-07 — Content versioning, instruments, release
- Goal: Immutable, reconstructable content
- Depends on: WP-06
- Needed by: INT-1.0.0 2027-07-15
- Deliverables: MaterialVersion, SmsTemplateVersion and InterventionRelease models; Import CLI; Material lock; Server-side validation and idempotency; Instruments with optionScores; Codebook generator; Terminology lint; Progress bars off
- Key files: content/studies/afa-20260248/; scripts/study/import-release.ts; src/lib/materials/; src/lib/forms/scoring.ts
- Acceptance: A response maps to an exact content hash; A locked edit returns 409; PSS reverse items scored correctly
- Human only: Instrument licences and verbatim texts; Co-design; Freeze approval

### WP-08 — Recruitment, screening, consent, enrolment
- Goal: Implement the D4 flow end to end
- Depends on: WP-06, WP-07
- Needed by: G3
- Deliverables: Landing pages; Prospect and OTP; Screening; Eligibility, oral information, maturity; Consent; Enrolment; Abuse controls; Accessibility statement
- Key files: src/app/[locale]/(public)/studie/; src/lib/study/consent.ts; src/lib/study/otp.ts
- Acceptance: E2E from ad to T0 on staging; axe finds 0 serious issues; Consent rows carry all version stamps
- Human only: Ethics-approved texts; Maturity assessment procedure; Staff training

### WP-09 — Scheduling engine and assessments
- Goal: Implement D3, plus D9 reminders once RD-009 is accepted
- Depends on: WP-06, WP-07
- Needed by: G3 (crossover by G4)
- Deliverables: Materialiser; Plans and days; AssessmentEvents; Quiet hours; Crossover; Deviations; Preferences page; Reminders
- Key files: src/lib/study/schedule.ts; src/worker.ts
- Acceptance: 400-day time-travel run for 200 synthetic participants: 0 sends outside the window, DST wall time constant, all WL crossovers at R+37, arm-identical reminders
- Human only: Accept RD-009

### WP-10 — Randomisation module
- Goal: Implement D5
- Depends on: WP-06, WP-09
- Needed by: G4
- Deliverables: Upload, verify, two-person activation; Slot reveal; Allocation notice; Reconciliation report; OQ protocol and report
- Key files: src/lib/study/randomisation.ts
- Acceptance: 10,000-allocation OQ; No double use under concurrency; No unused-slot leak; Hash mismatch rejected
- Human only: Statistician generates the list; PI and data manager activation; TMF hash record

### WP-11 — Clinician workspace
- Goal: Implement D7 and D8
- Depends on: WP-06, WP-04
- Needed by: G3
- Deliverables: Feedback panel with link token; Feedback worklist; Fidelity fields; Review queue with SLA monitor; Inbox and receipt; Safety, referral and harm records; Arm guard; AI disabled
- Key files: src/app/api/patients/[id]/weekly-review/route.ts; src/app/api/studies/[id]/review-queue/; src/lib/compliance/monitors.ts
- Acceptance: Arm guard returns 409; Queue with 10,000 items is complete; AI routes return 404 in study mode
- Human only: Safety SOP, SLA values, crisis texts, feedback manual, training

### WP-12 — Withdrawal and data-subject rights
- Goal: Implement D10
- Depends on: WP-09
- Needed by: G3
- Deliverables: withdrawParticipant service; Token page; STOPP handling; DataSubjectRequest workflow
- Key files: src/lib/study/withdrawal.ts
- Acceptance: Atomic effects; Dispatcher defence; Data retained
- Human only: Controller decisions on requests

### WP-13 — Export, codebook, locks, archive
- Goal: Implement D11
- Depends on: WP-07, WP-09
- Needed by: Basic export at G3; locks at G6/G7; archive at G8
- Deliverables: Export jobs; Codebook; CONSORT counts; Blinded export; Key file; Locks; Archive package; Dispose script
- Key files: src/lib/study/export/; scripts/study/dispose.ts
- Acceptance: Synthetic round-trip reproduces known counts; Blinded export column allow-list test passes
- Human only: SAP; Statistician validation; Gallringsbeslut; Archive agreement

### WP-14 — Regulatory document versions
- Goal: Produce the D13 document set
- Depends on: WP-00, WP-02
- Needed by: G2 drafts / G3 signed
- Deliverables: IUD v2.3; DPIA v2.5 and study DPIA; Art. 30 v2.2; DPA annex; ToS v2.2; Privacy notices; regelverk research section; materialguide v1.2; Breach v1.1; Infosec cleanup; MDR memo; Läkemedelsverket letter; Risk file; Randomisation plan; DMP; SOP; Change control
- Key files: docs/regulatory/; docs/studies/afa-20260248/
- Acceptance: Version and history rows present; No UNVERIFIED SRC left at a gate
- Human only: Legal and DPO review; Signatures; Statute verification against riksdagen.se and EUR-Lex

### WP-15 — Validation and verification
- Goal: Formal system validation
- Depends on: WP-04, WP-13
- Needed by: G3 / G5
- Deliverables: 13-validation-plan.md; OQ scripts; UAT; Load, DST and ZAP tests; Pen test; a11y audit; Pilot as PQ report
- Key files: docs/studies/afa-20260248/13-validation-plan.md; tests/e2e/study/
- Acceptance: All REQ verifications pass or have recorded waivers
- Human only: Pen test procurement; UAT sign-off

### WP-16 — Pilot support and RCT freeze
- Goal: Learn from the pilot, then freeze
- Depends on: WP-15
- Needed by: G4 2028-01-31
- Deliverables: Pilot technical report; INT-2.0.0; CHG records with ändringsansökan assessments; Frozen RCT release
- Key files: docs/studies/afa-20260248/14-release-register.md
- Acceptance: Freeze-guard active; Release tag recorded
- Human only: Run the pilot and interviews; Amendment decisions

### WP-17 — RCT operations and controlled maintenance
- Goal: Stable frozen operation
- Depends on: WP-16
- Needed by: 2028-04 to 2029-12
- Deliverables: Monthly deviation and reconciliation reports; Security patches under change control; Locks
- Key files: docs/studies/afa-20260248/changes/
- Acceptance: 0 unassessed protocol-affecting changes
- Human only: Clinical work; Recruitment

### WP-18 — Close-out and handover
- Goal: Archive the data and remove them from the instance
- Depends on: WP-13, WP-17
- Needed by: G8 2029-12-20
- Deliverables: Archive package; Controller receipt; Deletion certificate; Transition to Klara
- Key files: scripts/study/archive-package.ts
- Acceptance: Receipt signed; Data deleted on written instruction
- Human only: Controller acceptance

## Gates
- **G0 Engineering and trace baseline (2027-01-31)**: CI green on pnpm with blocking audit; Trace CI tests active; RD-001 (base and tenancy) accepted
- **G1 Focus-group ethics application (~2027-02-15)**: Roles memo signed; System description v1.0 approved by PI; No participant data on the platform for the focus group
- **G2 Pilot ethics application (~2027-03-15)**: Sponsor MDR qualification memo signed (EPM or LMV route decided); IUD v2.3 and study DPIA drafts; Information texts with youth version; Instrument licences confirmed; Primary-outcome definition settled; Referenced statutes verified
- **G3 Pilot go-live (~2027-09-01)**: EPM approval Dnr recorded in the system; DPA and annex, hosting and 46elks agreements; Study DPIA signed; INT-1.0.0 and app tag frozen; WP-04 acceptance passed; OQ passed; Restore and PITR drills; MFA for all staff; Safety SOP trained; Accessibility statement
- **G4 Pilot close and RCT freeze (~2028-01-31)**: Pilot validation (PQ) report; INT-2.0.0 frozen; Randomisation OQ passed; CHG assessments done; System description v2.0; RCT application submitted
- **G5 RCT go-live (~2028-04-15)**: RCT EPM approval (or LMV tillstånd) recorded; Trial registryId set; List hash in TMF with two-person activation; SAP v1 lodged; Pen test closed; PG17 and Node LTS in place; Freeze-guard on
- **G6 Primary (T1) data lock (~2029-01-15)**: All T1 windows closed; Deviations assessed; Lock export and dump hashed
- **G7 Final data lock (~2029-12-07)**: All T4 windows closed; DSRs resolved; Lock export
- **G8 Archive handover and close (~2029-12-20)**: Archive package receipt; Deletion instruction executed; Code handed to Klara

## Top risks
- Primary outcome 'recovery behaviours registered via the SMS platform' exists only in the INT arm (daily checklist), so no between-arm contrast is possible → Settle at G2: questionnaire outcome in both arms, daily data as process measures; otherwise a measurement-only WL arm declared in the ethics application and registration
- The intervention qualifies as MDSW ('prevention', ISI, CBT-I), which re-routes to Art 82 and lag 2021:600 tillstånd and adds months → Sponsor memo and Läkemedelsverket letter before G2; well-being wording; no computation in the platform; trial-integrity design is already investigation-grade (versions, harms, audit)
- Timeline: an RCT start after ~2028-05 pushes the 12-month follow-up past 2030-01-01 → Submit the pilot application before the focus groups; enrolment hard stop 2028-10-31; extension or truncation rule pre-specified in the SAP
- Platform defects corrupt pilot evidence (duplicate sends, STOPP failure, audit gaps, purges) → WP-04 acceptance tests are a G3 entry criterion
- Allocation concealment breach via DB or operator access → Encrypted slots under a separate key, pgaudit, role separation, two-person activation, hash commitment, reconciliation
- Content drift: delivered content cannot be reconstructed → Content as code, MaterialVersion locks, freeze-guard, CHG and ändringsansökan process
- A distress signal in an inbound SMS is missed → Inbound storage, SLA queue with completeness view, receipt with crisis info, staffing SOP
- Follow-up attrition weakens ITT → Arm-identical assessment reminders (RD-009), coordinator call list, fixed windows
- Unverified statute text and SFS 2026:1229 changes → Source register with verification status; gate script blocks G2 and G5
- Regulatory trace drift with Claude Code-driven development → CODEOWNERS human approval, trace CI, RD acceptance by humans only, progress tracker
- Runtime EOL during follow-up (Node 22, PG16) → Upgrade before the G4 freeze; security-only patch window
- 46elks DPA unresolved or SMS outage → Resolve before G3; delivery monitoring; deviations logged and exported

## Non-negotiables
- No consent or enrolment without a recorded EPM approval Dnr covering the shown text versions, and for the RCT a trial registryId; enforced in code with four-eyes opening
- Allocation list generated by an independent statistician; hash committed before first use; one slot revealed by the system only after human eligibility, documented consent and completed baseline; no one who enrols can see upcoming allocations
- Randomisation is irreversible and every allocation is audited; analysis is ITT
- Every SMS, page, token and response is traceable to an immutable content version, an intervention release and an app git SHA; the RCT runs frozen; changes go only through CHG with an ändringsansökan assessment
- Daily program SMS on a fixed schedule created at randomisation, never adaptive; wait-list crossover fixed in time at R+37
- No participant-facing progress, streaks, scores or aggregation; factual position text only
- No automated clinical alerts, thresholds, risk flags or content-ranked queues; safety review is human, arm-agnostic and guaranteed complete
- Clinician feedback is click-to-send by a named clinician, behind a neutral token link, with an arm guard; AI suggest disabled
- No automatic deletion of study data; withdrawal never deletes collected data; disposal only on a documented controller decision
- Study audit writes fail closed; the app is not a DB superuser; audit and consent tables are append-only at the privilege level
- No individual data to employers or unions; neutral SMS text, sender and link host
- Blinded statistician export (arm masked, arm-revealing process data excluded) until SAP lock
- Statute quotes stay marked UNVERIFIED until checked against the primary source; Claude Code never accepts RDs or makes therapeutic claims
