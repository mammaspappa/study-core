<!-- Planning evidence, design panel 2026-12-09. Snapshot; not maintained. -->

# Verdict — J1-regulatory-ethics

## D1 — best: A  (scores A=9 B=8 C=8.5)

**Verdict.** Use /home/user/egenvard as the base and run ONE dedicated single-tenant production instance for AFA-20260248. The pilot and the RCT are SubStudy rows in it. Focus-group data never enters the platform; the focus group sees staging demos with synthetic content only. Add DEPLOYMENT_MODE=study (isStudyMode() in src/lib/deployment.ts). It hard-disables the following, with route-level 404 tests: journal and amendments, meetings and work blocks, Patientregistret, Veckoöversikt AI suggest, MaterialBranchRule branching, GroupProgressBar and the bundle percentage, fine-grained interaction tracking and the ConsentBanner, /api/integration/*, data_sharing consent, calendar feeds, the BankID mock and dev-links routes, and the Art. 20 export UI.

Environments:
- dev/CI: synthetic data only.
- staging: same image tag and config as prod, separate keys, DB, domain and 46elks sub-account; synthetic participants and staff phones only. It is the only environment where a fake clock is honoured, and startup refuses one in prod.
- prod: the pilot runs here, so the pilot also validates the RCT configuration.

Lock down the public egenvarddev.terapistod.se `next dev` host now (mock BankID is active there). It never holds real data.

Hosting: a Swedish-owned IaaS in a Swedish data centre with ISO 27001 and an Art. 28 DPA, named in DPA §7.1 and Art. 30 before G3. Encrypted base backups and WAL go to a second Swedish/EU provider with S3 Object Lock, with the lock period documented against gallring and erasure. Use no US-headquartered provider in any data path; remove the Backblaze and Anthropic entries from the infosec docs. Run PostgreSQL 18 from the start, since its support window covers the follow-up (verify the EOL date). Participant links use a neutral non-health domain. A reply-capable numeric 46elks sender is mandatory, and startup validation fails in study mode without it.

Roles:
- Forskningshuvudman and controller: the legal entity named in each EPM application. Recommended: Region Stockholm/SLSO. Confirm against KI, given the CPF delat huvudmannaskap and the PI's employer. Use an Art. 26 arrangement only if both are involved.
- Processor and named operator: Klara Psykiatri AB, from day 1, under DPA v1.3 plus a study annex.
- Sub-processors: hosting, backup storage and 46elks. The developer becomes a sub-processor only if given production access.
- Klara staff hold no StudyMember roles and no vårdgivare role in the instance. Study clinicians act for the forskningshuvudman.

At close: archive handover, then deletion and decommissioning. Klara keeps the code, not the data.

Contingencies: if the controller mandates its own eCRF, questionnaires move there. If the sponsor memo concludes MDSW, a device-grade track is added.

**Grafts.**
- C: PostgreSQL 18 for the new instance; lock down the public dev host immediately; name the processor from day 1 so the processor does not change mid-study
- B: fake-clock offset honoured only in staging and refused in prod; developer is a sub-processor only with prod access; forskningshuvudman is a legal entity, not the PI (the IUD, DPIA and Art. 30 currently conflate them)
- A: neutral domain plus numeric-sender startup check; study-mode module list; Safespring as an academic-sector hosting candidate; pilot-in-prod as system validation

**Concerns.**
- None of the three addresses whether letting a private operator (Klara AB) and a hosting company handle OSL 24 kap. 8 § secret research records counts as röjande. The controller needs a documented secrecy and outsourcing assessment (eSam guidance; any OSL 10 kap. provision on IT providers is UNVERIFIED).
- A recommends SLSO as sole controller, but the forskningshuvudman is whoever's activity the research is carried out in (EPL 2 §, UNVERIFIED-verbatim). If the PI is KI-employed and the work runs in KI's activity, KI may be forskningshuvudman. This must be fixed in writing per application.
- Public-procurement route (LOU 2016:1145) for engaging Klara as processor and for hosting is not analysed. A mentions it for hosting only (UNVERIFIED).
- A defers the PostgreSQL major upgrade to before G5, and B picks PG17, whose EOL (about Nov 2029, verify) falls inside the last follow-up months. Starting on PG18 avoids a mid-trial upgrade.

## D2 — best: A  (scores A=9 B=8.5 C=8)

**Verdict.** Patient becomes a pure encrypted recipient record holding first name, phone and phoneHash. Personnummer, guardian and isMinor fields stay null. therapistId points at a study-owner account, kept only because the FK is NOT NULL. Each Patient has one StudyParticipant per SubStudy, keyed by a random studyCode, which is the only key used in exports. Research state lives only on the study side.

Models:
- Study (forskningshuvudman, controllerName, gdprBasis '6(1)(e)+9(2)(j)+89(1)', timezone, retentionMode controller_decision) and SubStudy (focus_group|pilot|rct, status, registryId).
- EthicsApproval: EPM Dnr; original or amendment; decisionDate; the protocol, information texts and releases it covers; decision PDF sha256; lawVersion (pre or post SFS 2026:1229); minorConsentRule. Entered by the coordinator and verified by the PI as a two-person act.
- ProtocolVersion, with a typed ProtocolConfig frozen with the release (no free JSON); StudyArm (masked A/B code); StudyMember (role, validFrom/validTo, appointedBy, delegation note).
- Recruitment and consent: InformationDocument (immutable, sha256); InterestRegistration/Prospect (pre-consent, minimal); OralInformationRecord; MaturityAssessment (assessor must be a PI-delegated researcher); ResearchConsent (append-only grant, refusal and withdrawal rows); EligibilityAssessment (human, per criterion, reason code, optional post-baseline stage).
- Randomisation: RandomisationList, Slot, Allocation.
- Content and delivery: ContentRelease, MaterialVersion, SmsTemplateVersion; InterventionCourse/Day; ParticipantEvent (T0–T4).
- Review, safety and records: ReviewItem; InboundMessage; SafetyEvent/HarmRecord (coded only); ContactAttempt; Withdrawal; ProtocolDeviation; DataSubjectRequest; RetentionDecision; ExportRun.
- An append-only ParticipantPhaseTransition table.

One transition service (PATIENT_STATUS_TRANSITIONS pattern) writes a fail-closed audit row on every transition.

Capability matrix in src/lib/study/capabilities.ts, enforced by requireStudyCapability() and covered by a table-driven test:
- pi
- study_clinician
- research_coordinator: no response values or inbound text
- data_manager
- randomisation_custodian: no participant access
- statistician_blinded: blinded export only, no UI
- monitor: read-only
- operator_admin: technical only; elevated access is time-boxed and audited

Two-person rules: ethics verification, opening enrolment, randomisation-list activation, key-file export, unblinded export.

In study mode the legacy therapistId-filtered routes are disabled, and a test asserts that every /api route is either study-guarded or returns 404. There is no employer or social-partner role or field. ToS §5.1 is amended (v2.2) to admit research staff.

**Grafts.**
- C: EthicsApproval.lawVersion (old EPL vs SFS 2026:1229); Study.gdprBasis kept separate from ethical consent; EthicsApprovalScope covering several sub-studies
- B: typed, frozen ProtocolConfig; append-only phase-transition table; delegation log for eligibility and maturity decisions; four-eyes enrolment opening; statistician_blinded and monitor roles; the 'every /api route guarded or disabled' test
- A: two-person ethics verification; MaturityAssessment replacing the matureMinor boolean; capability matrix with operator elevated-session rule

**Concerns.**
- A lets a research coordinator make the EPL 18 § maturity assessment. EPM places this judgement with the researcher, so it needs a documented PI delegation to a competent researcher.
- C stores eligibility decisions and maturity assessments as JSON blobs on StudyParticipant/ScreeningRecord, which are less auditable than append-only rows.
- B's Prospect stores a full birth date before consent. Birth year is enough for the 16–25 gate under Art. 5(1)(c).

## D3 — best: synthesis  (scores A=9 B=8.5 C=8.5)

**Verdict.** Materialise everything on the server. In one transaction at course activation, create 28 InterventionDay rows plus 28 SmsSchedule rows (purpose daily_checklist), with one per-participant audit row listing the schedule ids. Activation happens:
- pilot: at the human activation click after eligibility confirmation;
- RCT intervention arm: at randomisation;
- RCT wait-list: the crossover plan is materialised at randomisation with a fixed startsOn (day after the T1 window closes, e.g. R+37 per protocol).

Nothing is created, cancelled or changed because of a response, a non-response or an interaction. The only allowed changes are a participant-requested send-time change (rewrites pending rows from the next local day, audited) and withdrawal.

Time and windows:
- Convert local time to UTC with an IANA-aware library; never add 24 h in UTC.
- The send window is a co-designed protocol parameter (e.g. 07:00/08:00–21:00) that excludes the DST transition hours.
- DST tests cover every transition from 2027 to 2029.
- Quiet hours apply to every purpose, including retries, stuck-row recovery and manual re-sends.
- Each row has notAfter = window close on its local date. A row not sent by then becomes expired and creates a system ProtocolDeviation. There is no catch-up and no extension.

Dispatch:
- A dedicated single worker service (pg-boss removed from instrumentation.ts unless RUN_WORKER=true).
- Atomic claim with FOR UPDATE SKIP LOCKED ordered by scheduledAt; idempotency key participant:course:day.
- The AccessToken is minted with smsScheduleId in the claim transaction and reused on retry.
- 46elks 'created' counts as in transit.
- A row stuck in sending without a provider id becomes failed_unknown plus a deviation, never a blind resend. A row with a provider id is reconciled via GET.
- The dispatcher re-checks phase, withdrawal, scope and SubStudy status before every send.
- tz Europe/Stockholm on every boss.schedule().
- A dead-man heartbeat fires if due rows are unclaimed for more than 10 minutes.

Crossover and timepoints:
- Crossover is time-based and never depends on T1 completion. A 7-day pre-start worklist lets a study clinician hold or postpone an individual start for safety, recorded with a reason as a deviation.
- Timepoints are anchored on randomisation for both arms (pilot: activation), with protocol windows and one invite at window open.

Clinician feedback is never scheduled.

Testing: an injectable clock plus a staging time-travel run of the full 12-month journey for at least 160 synthetic participants.

Governance: record the design in IUD v2.3 ('Protocol-scheduled study delivery') and an RDR before it is enabled.

**Grafts.**
- B: crossover date fixed and materialised at randomisation (removes staff-dependent timing); explicit DST date list; dispatcher re-check before each send; per-purpose token validity
- C: at-most-once rule for stuck rows without a provider id (failed_unknown + deviation); time-travel harness; crossover hold worklist
- A: token-per-schedule-row day attribution; automatic system-caused deviation; 'schedule exists in full before any response' as the evidence of response independence

**Concerns.**
- A's per-wave coordinator confirmation of crossover adds staff-dependent timing variance and a forgotten-start risk; a fixed date plus clinician hold is equivalent as a safety control and more reproducible.
- B's daily link valid until 12:00 the next day overlaps the next day's link. Attribution must be by token, never by timestamp, and the validity rule must appear in the EPM-approved protocol.
- The DPIA storage-limitation item (72 h tokens) changes to per-purpose expiry, so DPIA v2.5 must change in the same PR.

## D4 — best: synthesis  (scores A=8.5 B=6.5 C=8.5)

**Verdict.** Use a minimal, human-mediated funnel.

Entry:
- Pilot: contacts from industry channels entered by staff; no public form.
- RCT: adds one static public interest page on the neutral domain. No third-party scripts, ad pixels or non-essential cookies; ads carry only a coarse channel code; an Art. 13 notice stating 6(1)(e)+9(2)(j)+89(1), not consent. Protection: honeypot, minimum fill time, self-hosted proof-of-work, a Postgres-backed rate limit on getTrustedSourceIp, +46 7x numbers only, phoneHash dedupe. The page sends no SMS.

Pre-consent data: first name, mobile, birth year, 'arbetar i detaljhandeln', channel code. No health questions and no employer names.

Information and identity:
1. Written information (adult version, and a youth version for 16–17) as EPM-approved InformationDocument versions, sent by token link.
2. A PI-delegated researcher gives oral information by phone to that number and records an OralInformationRecord.
3. For 16–17-year-olds, the same delegated researcher makes and documents the EPL 18 § MaturityAssessment (UNVERIFIED-verbatim; re-check the SFS 2026:1229 text for the RCT).
4. A clinician assesses the acute-risk exclusion in the call. It is not stored as item scores.

Consent:
- A token link to the same phone shows the exact approved versions with their hashes.
- Each scope has its own explicit checkbox (participation; SMS contact to 12 months; questionnaires; optional interview), followed by an affirmative 'Jag samtycker'.
- Grants and refusals are written to the append-only ResearchConsent: ethicsApprovalId, protocolVersionId, text ids and hashes, registryId (RCT), ageAtConsent, identityMethod=oral_call_plus_sms_token, trusted IP/UA.
- Patient and StudyParticipant are created only at consent.
- Add a step-up OTP at consent only if the EPM decision asks for it.

Screening and eligibility:
- The screening and T0 bundle comes after consent.
- A delegated clinician or the PI confirms eligibility per protocol criterion with reason codes. The system never computes a verdict. If an instrument cut-off is an inclusion criterion, only a bare mechanical sum is shown, to the eligibility reviewer only, with no label.
- Ineligible participants become excluded, with minimal CONSORT fields.
- Identifying data of unconverted registrations and screen failures is disposed of only under a recorded controller gallringsbeslut (RetentionDecision).

Minors: 16–17-year-olds judged not to understand are excluded. No guardian path is built unless the EPM decision requires one; if it does, build an EPL 18 § 'vårdnadshavarna' path, not FB 6:13. Under-16s are blocked by birth year and re-checked in the call.

No BankID and no personnummer unless register linkage or the EPM decision demands it. The Idura port is a scoped fallback (about 4–6 weeks) and needs Idura registered as a sub-processor first.

Hard gates in code: a SubStudy can open only with a PI-verified approval covering the exact texts, DPA and DPIA references, two-person opening, and a registryId for the RCT.

IUD v2.3 refines 'does not recruit / does not obtain consent' to 'hosts sponsor-configured recruitment and consent forms'.

**Grafts.**
- C: public page sends no SMS (closes the SMS-pumping and harassment vector); Patient created only at consent; no public form for the pilot
- A: strict pre-consent minimisation (no health items before consent); clinician-led acute-risk exclusion in the oral call; bare screening sum only to the eligibility reviewer; gates.ts
- B: EthicsApproval.minorConsentRule; four-eyes enrolment opening; optional post-baseline eligibility stage; mandatory exclusion reason codes for CONSORT

**Concerns.**
- B sends a token-delivered screening questionnaire with health items (ScreeningSubmission) BEFORE research consent. That is special-category data from non-consented people, minors included, which strains EPL 17 § and Art. 5(1)(c). It is acceptable only if the EPM decision explicitly approves a pre-consent screening step with its own information.
- A sends an OTP SMS from a public, unauthenticated form, which creates an SMS-pumping and harassment vector that its caps only partly mitigate. The second OTP at consent adds little assurance over a link sent to the same phone.
- C lets a research assistant do the maturity assessment, and records pre-screening health answers during the call before consent. Use a delegated researcher and keep pre-consent capture to eligibility essentials.
- No proposal addresses DSA (EU) 2022/2065 Art. 28(2), which bars profiling-based ads to minors on online platforms. It constrains social-media recruitment of 16–17-year-olds, and health-interest targeting must be excluded and assessed in the DPIA (verify).

## D5 — best: A  (scores A=9 B=8 C=8)

**Verdict.** 1:1 stratified permuted blocks with randomly varying block sizes (2/4/6 or 4/6). Stratify by self-reported gender; add an age band (16–19/20–25) only if the statistician requires it, otherwise use age as a covariate. An independent statistician with no enrolment, feedback or follow-up role generates the list offline with a documented script and seed, with at least 2× the expected slots per stratum.

Custody:
- The list's SHA-256 is deposited in the trial master file before upload.
- The randomisation custodian or data manager uploads it; an import script verifies balance and the hash.
- Arm codes are encrypted with a dedicated RANDOMISATION_KEY, separate from FIELD_ENCRYPTION_KEY.
- Activation needs two people (PI + data manager) after a staging OQ with a test list.
- No UI or API returns unused slots. pgaudit object auditing covers the slot table. DB REVOKE plus triggers make used slots and allocations immutable.

Reveal: a coordinator click, accepted only once consent is granted, human eligibility is confirmed (including any post-baseline stage), T0 is complete and the SubStudy is open. It runs in a SERIALIZABLE transaction: take the lowest unused slot in the stratum, write an append-only Allocation (slot, arm, stratum, actor, time, protocolVersionId, /api/version tag), write a fail-closed audit row, then show the arm.

Rules:
- Fail closed if a stratum is exhausted.
- No re-randomisation; errors become deviations, and the analysis is ITT.
- Monthly slot/allocation reconciliation.
- The statistician verifies against the original list at each lock.
- Blinded A/B export until the SAP is locked; arm-masked coordinator follow-up lists.

The pilot is single-arm and unrandomised; pilot participants are excluded from the RCT by phoneHash.

IUD v2.3 records this as 'administrative execution of a sponsor-generated allocation list' (demographic strata, no health data). CONSORT 2025 17a/17b/18/19 text is generated from the records (item numbering UNVERIFIED, search-extract level).

**Grafts.**
- B: two-person activation, pgaudit on slots, monthly reconciliation, fail-closed on stratum exhaustion, arm-masked coordinator lists
- C: import verification report and at least 2× slot supply per stratum
- A: dedicated key, hash commitment, staging OQ, statistician verification at lock

**Concerns.**
- B reveals automatically, and then automatically sends an allocation-notice SMS and materialises the plan, all triggered by the participant completing T0. That is an interaction-triggered send, contrary to the 'fixed in advance or human action' invariant and IUD §Clinical Responsibility. Use a human click, or record it as an explicit IUD v2.3 row.
- C encrypts arm codes with the shared FIELD_ENCRYPTION_KEY, which weakens key separation and concealment evidence.
- In all three, an operator with root access and the env could decrypt the list. This residual risk belongs in the risk file and DPIA, with detective controls (hash and reconciliation).

## D6 — best: synthesis  (scores A=9 B=9 C=7.5)

**Verdict.** Treat content as code.

Source, versioning and locks:
- JSON lives under content/afa-20260248/<release>/, using a schema extended from terapistod-material/v1 with itemCode, optionCodes, optionScores and instrument code, version and licence.
- Changes go through PR review with CODEOWNERS (PI delegate).
- An import CLI creates immutable MaterialVersion and SmsTemplateVersion rows and a ContentRelease manifest (sha256, git SHA). Only PI-approved, ethics-covered releases can be activated.
- Study materials are locked (409). The editor's delete-and-recreate of fields is replaced by a stable-ID upsert.
- Every token and response stores materialVersionId, and the page renders the frozen snapshot.

Daily checklist:
- Three sections (Återhämtning / Sömnvanor / Mitt mål) with optional binary behaviour items and stable itemCodes.
- No free text, no bed or wake clock times, and no sleep-efficiency or sleep-window computation anywhere.
- CBT-I appears only as static educational principles. Sleep restriction is excluded from all platform content and computation.

Personal goal:
- Chosen from a frozen, PI-approved catalogue at the START of each active course (intervention arm at start, wait-list at crossover), never at baseline.
- Stored as an option code inside the encrypted value, not in the unencrypted fieldSnapshot.
- Echoed as a static label; it can be changed at most weekly with an audit row, and is never evaluated.

Participant-facing text:
- Dynamic text is factual position only ('Dag 5 av 28', 'Formulär 2 av 4').
- GroupProgressBar and the bundle percentage are not rendered.
- No streaks, counts, badges, scores or response-conditioned praise.
- Uniform static encouraging copy is allowed only if PI-approved and allowed by materialguide-sv v1.2.

Terminology lint: covers content/, SMS templates and the study i18n namespace, and checks diacritics. It has an explicit allowlist that exempts EPM-approved information and consent texts and verbatim licensed instrument wording, because EPL 16 § requires truthful information about purpose, methods and risks. scripts/seed/materials.ts, which contains an efficacy claim, is never loaded.

SMS: neutral text with no health words, one GSM-7 segment (base64url token, short host), STOPP footer, reply-capable sender.

Co-design and freezes:
- A CoDesignLog with decision IDs (patient and public involvement).
- Pilot release frozen before G3. RCT release frozen before the RCT application where feasible; otherwise changed via ändringsansökan.
- Mid-RCT changes are new releases with a CHG record and an ändringsansökan assessment (CONSORT item 10).

A per-item MDR boundary-test design doc follows the adhd-parent-material-design.md pattern.

**Grafts.**
- B: goal chosen at course start / crossover (never at baseline) to protect the comparator; goal code kept inside the encrypted value; freeze before the RCT application
- C: rule for uniform non-contingent encouraging copy; one-segment SMS test; stable-ID upsert fix
- A: lint vocabulary; CoDesignLog with IDs; seed efficacy-claim exclusion; sleep-restriction exclusion recorded as a sponsor trade-off

**Concerns.**
- C collects the personal goal in the T0 baseline bundle for both arms, which exposes the wait-list comparator to an intervention element (contamination).
- A's and C's ban lists ('insats', 'insomni', 'sömnproblem', 'KBT-I', 'symtom') would also fail honest EPM-approved information texts and the ISI items. Exemptions are needed, or the lint conflicts with EPL 16 §.
- The wellbeing framing must be truthful and consistent with the grant ('Prevention av sjukfrånvaro', 'kärnprinciper från KBT-I'), the protocol and the registry entry. Under MDR Art. 2(12) these are manufacturer statements, and CJEU C-427/24 (secondary sources) looks at objective function. Purpose-washing in ads alone would not be defensible.

## D7 — best: B  (scores A=8.5 B=9 C=8.5)

**Verdict.** Channel: a fixed neutral notice SMS ('Du har ett nytt meddelande från studien: <länk>') with a feedback_message token. The token is message-only, grants no material access, and is valid 14–30 days. IUD v2.3 amends Veckoöversikt constraint 6 for study mode, so ToS §10.2 and DPA §4.2.4 ('no health information in SMS') stay true.

Composer: reuse the WeeklyReview send path behind requireStudyCapability.
- It shows raw entries since the last sent feedback, as a grid of the participant's own ticks plus inbound messages, with no totals, percentages or trends.
- A named clinician clicks to send.
- Consent, arm, phase and withdrawal checks run before the row is created (fixes the orphaned pending row).
- Text is stored encrypted with messageSha256 and length.
- Delivery status comes via the ported journalsystem webhook; readAt is set on first open; the crisis footer is on the page.

AI suggest is OFF: WEEKLY_REVIEW_AI_ENABLED and NEXT_PUBLIC_WEEKLY_REVIEW_AI_ENABLED are false, the ai-suggest route returns 404 in study mode, and aiSuggestionsEnabled is forced false. A test asserts that weekly-review-suggest.ts is unreachable from study routes and imports no study or journal tables.

Worklist: derived only from fixed protocol feedback days in ProtocolConfig and the clinicians' own sends, ordered by due slot. It is documented in IUD v2.3 and an RDR as protocol-calendar support, not based on participant interactions. An optional PI-approved static phrase bank lives in the release; the clinician inserts phrases by hand, with no substitution from responses.

Arm guard: study_feedback returns 409 with an audit row unless the participant is int_active or crossover_active. A separate study_admin message kind with a mandatory category (scheduling / technical / safety) is allowed for all arms. It is sent the same way, never carries intervention content (SOP plus category audit), and is exported with its category.

Inbound SMS:
- Every non-STOPP message is stored encrypted, matched to ALL participants with that phoneHash, audited, and turned into a ReviewItem.
- A static, EPM-approved receipt SMS (read on weekdays; 112 / 1177 / Självmordslinjen 90101, numbers to verify) goes at most once per 24 h, only to matched participants.
- The receipt is built only after its RDR is accepted and IUD v2.3 records it as a content-independent transactional acknowledgement, like the STOPP confirmation. Fallback if rejected: crisis information only in information texts and welcome material.

Fidelity: export sent, delivered and read events, length and hash, with no text. A restricted content export goes only to PI-designated fidelity raters.

Pilot fallback: if the pilot shows inadequate read rates, plain-text SMS is possible only via ADR plus IUD, ToS, DPA and DPIA amendments, with a written content rule.

**Grafts.**
- B: study_admin message kind for all arms; static inbound receipt via RD; restricted fidelity-content export; protocol slots per week
- A: pilot fallback criterion; test that weekly-review-suggest.ts is unreachable from /api/study/*; message cap free of the SMS segment limit
- C: test that no message text appears in any SmsSchedule row or 46elks payload; phrase bank rule

**Concerns.**
- A has no inbound acknowledgement. A participant texting distress at night gets no cue that nobody is reading in real time; crisis text on pages does not reach someone who only replies to an SMS.
- The B/C receipt is an automated message triggered by a participant interaction. It must stay static and content-independent, be ethics-approved, and be recorded in IUD v2.3 before it is built, so it does not set a precedent for interaction-triggered content.
- Whether twice-weekly feedback by a legitimerad clinician on sleep habits is hälso- och sjukvård (with PDL journal duty and PSL accountability) is unresolved in all three and waits on the legal opinion. If clinicians are Klara employees, the capacity they act in must be contracted.

## D8 — best: synthesis  (scores A=8.5 B=7.5 C=8.5)

**Verdict.** Review queue: a completeness-guaranteed, time-ordered, content-blind queue.
- A ReviewItem is created in the same transaction as every questionnaire submission (both arms), every inbound SMS and every withdrawal note.
- Daily checklists are grouped per course week and closed when included in sent feedback or explicitly marked.
- No cap, true totals, oldest first, age only. Visible metadata: studyCode, first name, item kind, received time, course day.
- No values, totals, labels, colours, thresholds, keywords, sentiment or sort/filter by content. Identical in all arms.
- An item leaves the queue only with reviewedAt and a named reviewer, audited with participantId.
- Invariant tests: exactly one ReviewItem per source, and queue count equals the DB count.

SLA monitor (safety_queue_sla): content-independent; counts and backlog age only. SLA applies to inbound messages and questionnaires (e.g. 1–2 working days); daily ticks are not SLA items. It notifies the clinician team with counts only.

No suicide or self-harm items are collected via the platform. Acute-risk exclusion is assessed by a clinician in the oral call.

Crisis information: a versioned static InformationDocument in every page footer, the information sheet, the welcome link and the receipt SMS: 112, 1177, Självmordslinjen 90101 (verify), plus 'studien är inte en akutverksamhet; meddelanden läses vardagar'.

Referral follows a sponsor SOP signed by the PI. The clinician phones the participant and either advises seeking care (vårdcentral / 1177 / psykiatrisk akutmottagning) or actively refers with explicit consent to disclose. Staff never contact the employer, unions or företagshälsovård; participants are advised to do so themselves.

The research system keeps only coded SafetyEvent/HarmRecord rows: kind, date, destination category, disclosureConsent (given/declined/not_applicable/emergency), journaledByCareProvider plus an external reference, and seriousness/relatedness/outcome codes by clinician judgement. No clinical narrative.

Journalföringsplikt: any individual clinical assessment or referral is documented in the employing vårdgivare's ordinary journal, pending the legal opinion (PDL 3 kap. 1 § and 3 § and prop. 2007/08:126 are UNVERIFIED as applied). Egenvård's journal module stays off.

Secrecy: disclosure from research records only with consent, in an emergency, or under a statutory duty.

Add to the SOP (missing from all three):
- the mandatory orosanmälan duty for participants under 18 (socialtjänstlag provision UNVERIFIED; it overrides secrecy);
- study-level pausing and stopping criteria, and a recorded decision on whether a safety committee or DMC is needed;
- a deputy clinician rota.

IUD v2.3 adds a 'Study clinician review queue' section reconciling 'NOT a participant monitoring system': the platform guarantees that humans see raw data; it judges nothing.

**Grafts.**
- A: coded SafetyEvent with no clinical free text; completeness invariants; clinician acute-risk exclusion in the call; 'participant contacts care themselves' default
- B: coded seriousness/relatedness for CONSORT harms reporting and a possible Art. 82 AE/SAE path; emergency disclosure route; SLA excluding daily ticks; arm-agnostic treatment
- C: receipt carrying crisis numbers; age-only highlighting rule; review triggered by opening the feedback composer

**Concerns.**
- B shows mechanical instrument totals in the assessment and safety view and keeps prior timepoints side by side. The LMV reply says that processing data and presenting it so that it supports the clinician's decision 'räcker ofta', which strengthens a qualification argument at exactly the deterioration-referral step.
- B stores clinical free text in the research system (SafetyContact.encryptedNote, HarmRecord.encryptedDescription, ReferralRecord.encryptedSummary), blurring the research/care documentation and secrecy boundary that the design relies on.
- None of the three covers orosanmälan duty for 16–17-year-olds, or pre-specified pause/stop rules, both of which an ethics reviewer will expect in a mental-health-adjacent study with minors.

## D9 — best: synthesis  (scores A=7.5 B=7.5 C=7)

**Verdict.** Settle the primary-outcome definition first. The daily checklist exists only during active courses, so the between-arm recovery-behaviour outcome must be a timepoint questionnaire administered identically in both arms at T0, T1 and T2–T4. Daily registrations are then process and adherence measures. The alternative is that the sponsor declares measurement-only daily registration for the wait-list arm in the protocol, the ethics application and the registry.

Battery: ISI (primary); PSS-10; the protocol-named recovery questionnaire; a turnover-intention scale; self-reported sickness absence (days and episodes, recall aligned to each timepoint); concomitant care and help-seeking; T0 demographics (no employer name); optionally a negative-effects measure.

Instruments:
- Code-defined captureOnly study instruments with verbatim licensed Swedish wording supplied by the PI.
- itemCode/optionCodes and explicit optionScores (R14 pattern; PSS-10 items 4, 5, 7 and 8 reverse-keyed, with a characterisation test).
- Each carries source citation, licence holder, licence reference and confirmation date, recorded in instruments.md before G3. Licence scope must cover Klara's post-project maintenance.
- journalsystem seed wording is scaffolding only; its labels are never ported.

Scoring: raw storage. No totals, labels, ranges or thresholds for outcome instruments anywhere, including clinician views. Scoring is offline from the codebook. The only exception is the bare screening sum, shown to the eligibility reviewer if an inclusion cut-off exists.

Submission integrity: server-side validation against the frozen version, unique (token, item), no resubmission, server timestamps, encrypted values plus a full snapshot.

Windows per D3, one invite at window open.

Non-response handling:
- No automated non-response reminders in the IUD v2.3 baseline.
- The coordinator gets an ARM-MASKED factual list of 'open window, no submission' and performs protocol-fixed, human-confirmed re-sends: the same rule in both arms, at most N per timepoint at protocol-fixed day offsets, logged per participant as ContactAttempt. Phone follow-up per protocol (e.g. at T4).
- B's arm-identical automated reminder is drafted now as a contingency RDR. It is activated only if pilot or early-RCT completion falls below the SAP threshold, and only after an IUD amendment, a fresh MDR assessment row and an ethics amendment.

Reconcile materialguide-sv/ai §2 with IUD §Subscale Scoring in v1.2/v2.3: research outcome instruments are allowed as raw items with no platform scoring.

**Grafts.**
- B: identifies the primary-outcome design flaw; concomitant care, help-seeking and negative effects; arm-masked coordinator lists; licence record before the pilot application
- A: bare screening sum only to the eligibility reviewer; licence register; protocol-parameterised re-send cap; contingency path to reminders
- C: no totals anywhere for study instruments (avoids fixing BL-20 duplicated scoring); characterisation test for reverse keying

**Concerns.**
- A and C make the intervention-only daily checklist the primary recovery outcome, which gives no between-arm contrast. That is a scientific-validity defect an ethics reviewer weighs in the risk-benefit assessment, and a protocol/registry inconsistency.
- A's and C's coordinator re-send lists are not arm-masked while coordinators know allocations, risking differential follow-up effort (CONSORT bias).
- B plans automated reminders conditional on unanswered materials, contrary to IUD v2.2 §Clinical Responsibility and §Unanswered Material Reporting and to CLAUDE.md, before any pilot evidence. It is documented, but it erodes the load-bearing boundary for convenience and departs from the operator's earlier LMV representations ('no automated follow-up').
- ISI licensing (reportedly Mapi/ePROVIDE) and PSS-10 non-commercial terms are UNVERIFIED in all three.

## D10 — best: synthesis  (scores A=9 B=9 C=8.5)

**Verdict.** One service, withdrawParticipant(participantId, scope, channel, actor), runs in a single transaction with a fail-closed audit row and is idempotent. It:
- appends the withdrawal to ResearchConsent and writes a Withdrawal row;
- sets the phase;
- cancels pending AND sending schedules in scope;
- revokes tokens;
- cancels open events and ends courses.

Scopes:
- pause_program_sms: stops remaining daily SMS and feedback but keeps follow-up questionnaires. Offered on the self-service page only.
- leave_study: the EPL 19 § withdrawal (UNVERIFIED-verbatim). Immediate effect, no further contact or collection.

Channels:
- SMS STOPP, matched tolerantly (trim, case-fold, strip punctuation, first word stopp/stop) and applied via updateMany to every participant with that phoneHash. It means leave_study, as stated in the information text, followed by one confirmation SMS. Multi-match cases are reviewed by staff.
- A self-service 'Avsluta deltagande' link on every page: no OTP, no reason asked (an optional field marked 'frivilligt').
- Staff-recorded withdrawal, effective from when the participant expressed it.

The dispatcher re-checks status before every send. Unreviewed ReviewItems stay in the safety queue.

Data collected before withdrawal is retained and used as stated in the information text. Prop. 2025/26:260 notes that continued use still needs a GDPR assessment; the basis is 6(1)(e), not Art. 7(3). The export flags withdrawal day, scope and channel. Lost to follow-up is never a system state.

Data-subject requests: a DataSubjectRequest register; forward to the controller within 2 working days; execute only recorded controller decisions. The Art. 20 export is disabled (Art. 20 does not cover 6(1)(e) processing). Erasure only on a controller decision consistent with Art. 17(3)(d) and archive law (a gallringsbeslut), run by a dry-run/apply script that requires the decision reference. Backups age out under the documented Object Lock period. Withdrawn participants cannot re-join by default. DPA lines ~231/235 and the IUD STOPP section are updated.

**Grafts.**
- B: Art. 20 disabled in study mode; staff review of multi-match STOPP; unreviewed ReviewItems retained after withdrawal
- A: scope (b) only via the self-service page; scheduler belt-and-braces check; DataSubjectRequest register with OSL kind
- C: erase script requiring a controller decision reference; volunteered-only reason

**Concerns.**
- C says the Art. 21 objection 'does not apply where processing is necessary for a public-interest task'. That overstates it: Art. 21(1) objection exists for 6(1)(e) processing generally (subject to compelling grounds). It is Art. 21(6), for Art. 89 research, that excludes objection where the research is a public-interest task.
- C's crypto-shredding on erasure deletes allmänna handlingar. It is lawful only with support in law or a gallringsbeslut (Arkivlagen; Regionarkivet guidance, UNVERIFIED-verbatim).
- A third party with access to the phone can withdraw a participant (accepted by all). The information text must state this consequence.

## D11 — best: A  (scores A=9 B=8.5 C=8.5)

**Verdict.** Exports:
- Run as background jobs by the data_manager, written to encrypted files with a SHA-256 manifest per run (ExportRun plus an audit row), downloaded with MFA, and delivered to the controller's secure storage, never by e-mail.
- Long format keyed by studyCode. Calendar dates are replaced by day offsets from randomisation, plus year-month for season.
- Tables: participants; responses (instrument, item, raw value, option score, materialVersion, invite/submit offsets); checklist_days (scheduled, delivered, opened, submitted, items); feedback_events (no text); review and safety counts (coded only); contact attempts; deviations; consent events.
- No free text in analysis exports. A restricted qualitative or fidelity export exists only if the protocol needs it.
- Blinded A/B export with arm-revealing process data excluded until SAP lock. Unblinded export and the key file (studyCode ↔ first name and phone) each need two-person approval; the key file goes straight to the controller and never to the statistician.
- The codebook is generated from the frozen instrument definitions.
- CONSORT counts come from one pure module with characterisation tests. Adherence and the >70% feasibility metric are derived offline only; the platform shows no per-participant percentages.
- Data locks at T1 and final, each with a lock export plus an encrypted hashed dump. After lock, corrections are invalidation rows; originals are never edited.
- A decryption failure aborts the export, and synthetic golden-file tests guard the format.
- Any group-level reporting to social partners or the funder is produced offline with small-cell suppression (e.g. n<5). There is no stakeholder, employer, union or funder view.

Lifecycle:
- In study mode enforce-retention and cleanup-expired-tokens are disabled, with tests. Tokens are never deleted, being the adherence denominator. Audit is kept until handover; this resolves the 5- vs 10-year conflict for this instance.
- Gallring runs only via RetentionDecision rows (gallringsbeslut reference) through a dry-run/apply job.
- Archive package to the forskningshuvudman's archive under BG-plan Forskningsverksamhet v2.0 or the KI DHP (UNVERIFIED-verbatim), in an e-archive format agreed by G4. It contains data, codebook, consents with their texts, approvals, protocol versions, release manifests, the allocation log, audit export, deviations, harms and the validation reports.
- After the controller's written receipt: processor deletion and decommissioning with a destruction record. Backups expire within the documented Object Lock period.

OSL 24:8, TF and Art. 15 requests are handled by the controller's registrator with its own secrecy review. The processor supplies a per-participant extract promptly under a DPA SLA and never discloses directly.

**Grafts.**
- B: T1 and final locks with hashed dumps; FormSubmissionInvalidation instead of edits; exclusion of arm-revealing datasets from the blinded set
- C: golden-file export tests; decommission and destruction record; Study.retentionMode=controller_decision
- A: day-offset dates, small-cell rule, decision-driven gallring, archive package contents

**Concerns.**
- B keeps calendar dates in analysis datasets, which are indirect identifiers. Offsets plus year-month are sufficient for the LMM under Art. 89(1).
- The archive authority (Region vs KI) and its e-archive format (FGS) are unknown in all three. Agree them early, or the handover will slip past 2030-01-01.
- Object Lock compliance mode blocks the execution of erasure and gallring decisions on backups until expiry. The lock period and its rationale must be documented in the DPIA and DPA.

## D12 — best: C  (scores A=8.5 B=8 C=9)

**Verdict.** Before any study feature merges (G0/G1):
- pnpm only; delete package-lock.json; Dockerfile and CI on --frozen-lockfile; eslint instead of `next lint`; typecheck and prepare scripts; .githooks pre-commit (typecheck plus schema-without-migration guard).
- Port the journalsystem CI: changes job, integration tests on a Postgres service (invoices removed), schema-migration smoke test, docker build plus image scan, blocking audit at high.
- Branch protection with required checks and enforce_admins ON.
- Security upgrades: Next ≥16.5.x, next-auth 4.24.15, prisma ≥7.10.1, patched nodemailer, zod ≥4.6.6, tiptap ≥3.30.5, next-intl ≥4.17.
- Renovate with a minimum release age; /api/version.
- Runtime: Node 22 is EOL 2027-04-30, and Node 24 is reportedly EOL about 2028-04 (verify). Prefer the current Active LTS now, with one planned upgrade in a Q4-2028 window when no participant is in an active phase.
- PostgreSQL 18 for the new instance.

Before the pilot (G3):
- Database: a non-superuser LOGIN app role with least-privilege DML and a separate migrator and worker role; REVOKE UPDATE/DELETE plus triggers on audit_log, research_consents, allocations, used slots, withdrawals and form_responses.
- RLS: an ADR documents therapist-keyed RLS as not relied upon (or dropped) in the single-tenant instance, and ToS §8.2, CLAUDE.md and architecture.md are corrected to match. rls-policies.sql is cleaned and run with ON_ERROR_STOP=1.
- Token-scoped service for public routes.
- Exposure and config: compose bound to 127.0.0.1; key report written outside the repo plus ignore files; env parity test plus sync-env-prod; deploy-update.sh {} grouping and re-exec guard plus its test; Secure cookies; mock BankID and dev-links unreachable outside local dev.
- Request handling: request-ip.ts for audit and rate limiting; Postgres-backed limiter; Caddy access-log redaction of token paths; Referrer-Policy no-referrer and noindex on token pages.
- Audit: transactional, fail-closed study audit with participantId, studyId and actorRole; per-participant rows for list views; classifyAuditAction extended.
- Mandatory MFA (two-fa-gate pattern).
- Worker and SMS: dedicated worker with heartbeat, dead-man switch and an external EU uptime monitor; SMS dispatch and webhook hardening (IP allowlist plus timingSafeCompare plus terminal guard, delivery mapping for feedback, inbound storage); daily scheduled/sent/delivered/expired metric.
- MaterialVersion and freeze; retention off in study mode.
- Backups: port the journalsystem backup, basebackup, WAL archive/restore, PITR and restore-drill chain (EU Object Lock), with drill evidence on staging and prod; docs claim RPO ≤5 min and RTO ≤4 h only after a drill proves it.
- WCAG 2.1 AA (axe in CI plus manual checks); ZAP baseline; threat model.

Before the RCT (G5): external pen test with high findings closed; randomisation OQ; load test (same-minute sends plus webhook bursts); second restore drill; 400-day time-travel and DST E2E; at least 4 weeks of pilot without P1 incidents; 46elks DPA or a documented position.

Deferred via ADR: membership-keyed RLS, journal fixes (break-glass, aktivt val), participant BankID.

Do not port: the interpretive AI stack, matchRange/getScoreLabel/labels, score-trend, goal-progress, form-journal-text, Fortnox, PatientContact consentToShare, consent v2.0 text, FB 6:13 dual-guardian logic (unless EPM requires a guardian path).

**Grafts.**
- A: explicit G0/G3/G5 split; enforce_admins ON; correcting documents that over-claim (ToS §8.2 RLS, RPO, Art. 30 maxAccesses/Zod) as a GDPR Art. 5(2) accountability item
- B: at least 4 weeks of pilot with no P1 incidents before freeze; pgaudit; daily scheduled-vs-sent-vs-delivered metric
- C: PostgreSQL 18, Caddy token-path log redaction, Referrer-Policy/noindex, dev-host lockdown

**Concerns.**
- A and B pin Node 24 LTS, whose reported EOL (about 2028-04-30, verify) falls in the RCT. B pins PostgreSQL 17, whose reported EOL (about Nov 2029) falls before close. Both force mid-trial runtime changes.
- None of the three binds 'documented RPO/RTO' to drill evidence as a GDPR Art. 32(1)(d) testing obligation. Only C/A list drills; documentation must not claim figures before a drill proves them.

## D13 — best: synthesis  (scores A=9 B=8.5 C=9)

**Verdict.** ID scheme: keep the scheme already drafted in /home/user/egenvard/docs/studies/afa-20260248/traceability-matrix.md v0.1 (SRC-…, RC-01..28, REQ-<AREA>-nnn, RDR-nn, BL-nn, RSK-nn, WPnn, Gn, Q-nn) plus CHG-nnnn change records and DEV deviations. Do not introduce A's SRC-AFA/RD-AFA or B's RD-NNN/HAZ-NNN prefixes, which would duplicate it.

Source-status rules (from A): every SRC is VER/EXT/INT/PEND with verifier and date; only a named human may upgrade EXT to VER; a gate report lists every EXT source that a gate-relevant REQ or document relies on, and the gate cannot pass until those are VER. Statutes are currently search-extract only, because riksdagen.se, lagen.nu, eur-lex and health.ec.europa.eu were unreachable.

CI guards:
- every REQ has an SRC/RC and a test, or a named manual procedure;
- test titles carry REQ/BL IDs;
- an RDR must be approved before a dependent REQ is implemented;
- every touched compliance doc has a version header and a history row;
- internal links resolve;
- MDR import invariants hold (weekly-review-suggest.ts never imports study or journal tables; participant components never import scoring);
- a tripwire allowlist for words such as progress, streak, average, trend, risk, alert or score in participant, queue and scheduler code;
- a freeze-guard: content and participant routes cannot change during a freeze without an assessed CHG.

Document set (docs/studies/afa-20260248/):
- implementation plan, matrix, RDR-01..18, risk file, platform study-mode MDCG walk, sponsor qualification memo template;
- systembeskrivning per ethics application, versioned and git-tagged, with its hash recorded on EthicsApproval;
- content design and co-design log; validation plan and report; change control;
- DMP and codebook spec; safety and enrolment SOP drafts; archive plan;
- per-gate regulatory-review snapshots and human-review checklists; progress.md;
- controller DPIA and RoPA input packs (the controller owns and signs those).

Coordinated new versions: IUD v2.3, AI memo v1.2, DPIA v2.5, Art. 30 v2.2, DPA v1.3 plus study annex, ToS v2.2, adult and youth participant privacy notices, regelverk research section (EPL including SFS 2026:1229, GDPR Art. 89, DSL, OSL 24:8, Arkivlagen, DOS-lagen, lag 2021:600/HSLF-FS 2021:32, AI Act), materialguide-sv v1.2, breach v1.1, infosec/riskanalys clean-up, CLAUDE.md, architecture.md, a copy of the LMV reply.

Citation fixes:
- 'EPL §3' becomes 3 § / 4 § p.2 / 6 §;
- the IUD minors citation 'EPL §3 second paragraph' becomes 18 §;
- HSLF-FS 2021:52 becomes 2021:32;
- MDCG 2019-11 rev.1 is dated June 2025, and the decision procedure has five steps;
- AI Act Annex III 5(c) vs 5(d);
- the 46elks 'Art. 95' reference.

Change control:
- Standard/Normal/Kritisk, plus Kritisk-Studie after G3.
- Triggers: participant-facing text, ads or recruitment channels; timing or frequency; instruments, items or windows; eligibility; identity or consent method; arms, strata or crossover; data categories, flows or sub-processors (including AI); safety routine; retention or archiving; any CLAUDE.md MDR-list feature (also needs a new MDR memo row).
- Each needs the forskningshuvudman's written 'ändringsansökan behövs? ja/nej + skäl' (the PI acting under recorded delegation) before merge. EPM gives no förhandsbesked; the test is participant safety or the risk-benefit assessment (UNVERIFIED-verbatim).
- If the answer is yes, code refuses to activate the release or ProtocolVersion until the amendment is recorded and verified.

Sponsor MDR memo:
- Signed by the forskningshuvudman's representative and the PI before G0 closes, and in any case before any application describing the system. If it concludes MDSW, STOP and re-baseline.
- Content: the MDCG 2019-11 rev.1 Fig. 1 walk per function, argued per Art. 2(1) indent as LMV advises; intended-purpose answers (what, for whom, by whom, how, in which situations, limits); a truthful framing reconciled with the grant, protocol and registry; Recital 19; CJEU C-427/24 (secondary sources); a claims audit of ads, registry and information texts.
- Conclusion B: MDR Art. 82 with tillstånd under lag 2021:600 2 kap. via Läkemedelsverket (EPL 4 a §; § numbers UNVERIFIED); the Art. 62 subset; CIP; ISO 14155 practice; device identification = release plus tag; AE/SAE classification; no in-house exemption.
- An optional informal LMV letter.

Registration gate: RCT registryId before the first RCT consent (ICMJE, WHO TRDS), stamped on each consent. Recommend registering the pilot too.

Claude Code rules:
- read progress.md and the matrix first, and update both in the same PR;
- never set VER, approver, ethics or registry fields;
- never edit an accepted RDR (supersede it);
- no production or participant data;
- check the branch before every commit or push;
- CODEOWNERS human review for docs/regulatory, docs/studies, content/studies, prisma/schema.prisma and src/lib/study;
- no therapeutic claims in commits or PRs;
- stop and draft an RDR when an RC-01..11/RC-20 boundary or a Kritisk-Studie trigger is touched.

**Grafts.**
- C: reuse the existing v0.1 matrix and RDR-01..18 list; G0 stop condition; truthful framing; CI tripwire allowlist
- A: human-only VERIFIED rule and gate report of unverified sources; a systembeskrivning generated from the REQ/RDR set; Conclusion-B contingency detail
- B: freeze-guard; 'never edit Accepted RDRs, supersede'; protocol-affecting flag; release notes generated from CHG records

**Concerns.**
- A's and B's new ID schemes would fork the traceability already started in traceability-matrix.md v0.1 (SRC-APP-01..14, RC-01..28 exist).
- B schedules the sponsor MDR memo only at G2 (pilot application). That is acceptable legally, but it leaves the focus-group application and the system description v1 without a settled authority route.
- No proposal mentions ISO 14155 (GCP for device investigations) for Conclusion B, and only C mentions Annex XV.

## D14 — best: C  (scores A=8 B=7 C=8.5)

**Verdict.** Calendar (C's base, with A's human/Claude split):
- 2026-12-09 → G0 about 2027-01-29: WP00 governance and trace guards; baseline build start; roles and controller/processor memo; sponsor MDR memo signed; legal opinions commissioned (journalföring, OSL outsourcing, orosanmälan); system description v1 draft.
- Focus-group EPM application about 2027-01-15 to 02-15 (G1). No platform data; staging demos only.
- Feb–Jun 2027: hardening and the study core. Staging by 2027-03-15; prod by 2027-07-31.
- Pilot EPM application by 2027-03-31, aiming for a decision before 2027-07-01 under the old EPL text (processing times and transitional rule UNVERIFIED). It describes the bounded space for co-design changes.
- Focus groups after approval (about Mar–May 2027); pilot release frozen by 2027-06-30 to 08-15.
- No pilot start in July (holiday cover for safety review). G3 pilot go-live about 2027-08-16 to 09-01; pilot runs to about Nov 2027 with interviews outside the platform.
- RCT application about 2027-10-01 under SFS 2026:1229, with system description v2, filed DURING the pilot. EPL 16–18 §§ re-verified.
- Pilot-driven changes via ändringsansökan. Randomisation and the public interest page are built Sep–Nov 2027.
- Registration Dec 2027. G5 RCT go-live target Jan–Feb 2028, latest 2028-03-01.
- Enrolment hard stop 2028-10-31 (about 20–25 randomised per month). The SAP pre-specifies T4 truncation or extension; raise with Afa by 2027-12 if G5 slips.
- T1 lock about early 2029; last T4 window about Nov 2029; final lock about 2029-11-15 to 12-07; archive handover by about 2029-12-20; decommission after the controller's receipt (2030-Q1).
- The only major-upgrade window is Q4 2028.

Claude Code does: all code, migrations, tests and CI; trace upkeep and guards; drafts of every document, the systembeskrivning, SOP and memo templates and the codebook; UAT and OQ scripts; synthetic seeds; gate boundary-audit snapshots. All via feature-branch PRs with TDD tasks.

Humans only:
- signatures, ethics applications and amendments, entering and verifying EPM decisions, registry entry;
- the sponsor MDR memo and legal opinions; contracts (DPA, hosting, 46elks, instrument licences); the controller DPIA (DPO consulted) and privacy notices;
- procurement, DNS, secrets, key ceremony, all production access and deploys;
- statistician sequence generation, custodian upload and two-person activation;
- verifying SRC entries; appointing StudyMembers; content authoring, co-design and release approval;
- SOP sign-off, training and the cover rota; all participant contact, feedback, safety review, referral and orosanmälan;
- restore-drill, pen-test, accessibility and real-device sign-offs; logguppföljning; archive acceptance.

**Grafts.**
- A: explicit human-only list; pilot validation report feeding the RCT ändringsansökan; Afa extension trigger by 2027-12
- B: critical path statement (roles → qualification → system description → pilot application → pilot → freeze → RCT application → registration); pre-specified truncation rule in the SAP
- C: no July pilot; randomisation and public form deferred past the pilot; cut-line order; Q4-2028 single upgrade window

**Concerns.**
- A's end dates are internally inconsistent. Recruitment to 2028-11 plus T4 at 365±21 days closes the last window about 2029-12-21, after its 2029-12-15 data lock, leaving no analysis time before 2030-01-01.
- B submits the RCT application only at G4 (about 2028-01-31), after the pilot closes, which gives an RCT start about 2028-04-15. That has the least buffer for the 12-month follow-up within the grant.
- EPM processing times, the fee and the SFS 2026:1229 transitional rule are UNVERIFIED in all three; dates need slack.

## Dangerous recommendations
- [B D9] B plans automated assessment reminders at +3/+6 days, conditional on an incomplete bundle. IUD v2.2 §Clinical Responsibility ('Does not generate alerts, reminders, or recommendations based on recipient interactions or unanswered materials'), §Unanswered Material Reporting ('no automated follow-up') and the CLAUDE.md MDR list forbid exactly this. B does gate it behind RD-009 and an IUD v2.3 MDCG walk, so it is not undocumented. But adopting it as a planned default before any pilot evidence erodes the load-bearing boundary for convenience and departs from the operator's earlier representations to Läkemedelsverket. Keep it as a pre-drafted contingency that needs an IUD amendment, a fresh MDR row and an ethics amendment, used only if completion falls below the SAP threshold.
- [B D8] B shows clinician-side mechanical instrument totals in the assessment and safety-review view, with prior timepoints side by side, and at screening. The LMV reply says that collecting and processing data and presenting it so that it supports the clinician's decision 'räcker ofta' for qualification, and showing raw answers without processing 'kan vara en avgörande omständighet' against it. Totals used at the deterioration-referral decision strengthen an MDSW argument and contradict the LMV letter's 'ingen poängberäkning' invariant. Restrict any sum to the eligibility reviewer, and only if an inclusion cut-off exists.
- [B D4] B sends a token-delivered screening questionnaire with health items (ScreeningSubmission) to prospects BEFORE research consent, and stores a full birth date pre-consent. That collects special-category data, including from 16–17-year-olds, from people who have not consented. It strains EPL 17 § (research only with prior informed consent; UNVERIFIED-verbatim) and GDPR Art. 5(1)(c). It is acceptable only if the EPM decision explicitly approves a pre-consent screening step with its own information; the default must be screening after consent.
- [B D5] B makes the worker randomise automatically as soon as T0 is complete, and send an allocation-notice SMS and materialise the plan in the same step. That is an automated send triggered by a participant interaction, which breaks the invariant that every SMS is either fixed in advance or the result of a human action, and the IUD §Clinical Responsibility wording. It is not an MDR trigger on its own, but it either needs a human 'Randomisera' click after the gates, or an explicit IUD v2.3 row before it is built.
- [A D9] A and C both make the daily checklist registrations, which exist only in the intervention arm during weeks 1–4, the primary recovery-behaviour outcome. That gives no between-arm contrast. A flawed primary outcome is a scientific-validity defect that weighs against approval in the EPM risk-benefit assessment, and it creates protocol/registry inconsistency (CONSORT/SPIRIT). The definition must be settled (a questionnaire in both arms, or declared measurement-only daily registration for the wait-list) before the RCT application and registration.
- [C D9] Same defect as A: C names the INT-only daily checklist registrations (InterventionDay) as the primary recovery outcome and makes the timepoint recovery questionnaire optional. Without a both-arm measure, the RCT cannot test its primary hypothesis, which jeopardises ethics approval and registration consistency.
- [B D7] B (and C) send an automatic receipt SMS in reply to inbound participant messages. That is an interaction-triggered automated message. It is safety-positive and both proposals route it through an RDR or IUD v2.3, so it is acceptable only if the text is static, content-independent, ethics-approved, capped at once per 24 h, sent only to matched participants, and recorded in IUD v2.3 next to the STOPP confirmation before it is built. It must never vary with message content, which would be triage.

## Missing from all
- Mandatory reporting (orosanmälan) for participants aged 16–17. Region/KI research staff and healthcare staff are likely under a duty to report concern for a child under the Socialtjänstlag (new SoL 2025:400 provision number UNVERIFIED), and the duty overrides secrecy (OSL 10 kap., UNVERIFIED). The safety SOP must cover it. The IUD's 'not a child welfare reporting system' means it is a human routine.
- OSL secrecy and outsourcing assessment: does letting a private operator (Klara Psykiatri AB) and a hosting company handle OSL 24 kap. 8 §-protected research records count as röjande? The controller should document this (eSam guidance; any OSL 10 kap. provision on disclosure to IT providers UNVERIFIED), backed by contractual tystnadsplikt and technical measures.
- Social-media recruitment law: DSA (EU) 2022/2065 Art. 28(2) bars profiling-based ads to minors on online platforms (verify), which limits targeted recruitment of 16–17-year-olds. Ad targeting must not use health or special-category interest inference. Any ad-platform tools (custom audiences, page insights) raise joint-controllership questions. All of this belongs in the study DPIA, not only the 'no pixels on our page' rule.
- Funder firewall: Afa Försäkring is owned by the labour-market parties (employer organisations and unions). The 'no individual data to employers or union representatives' promise must explicitly extend to the funder: no funder role, report or export; aggregate publications only.
- Truthfulness versus terminology: the lint and the wellbeing framing must not override the EPL 16 § duty to inform about purpose, methods and risks, nor MDR Art. 2(12) consistency. EPM-approved information and consent texts and licensed instrument wording need lint exemptions, and the framing must be reconciled with the grant ('Prevention av sjukfrånvaro', 'KBT-I'), protocol and registry rather than changed only in participant copy.
- Research-participant insurance (whether non-patient research participants are covered by the region's patient insurance or need forskningspersonsförsäkring) must be resolved by the sponsor in each EPM application.
- Pre-specified study-level pausing and stopping rules, a documented decision on whether a safety committee or DMC is needed, and a harms-reporting plan (CONSORT 2025 harms item; item numbering UNVERIFIED).
- Pilot registration: under the ICMJE definition (prospective assignment to an intervention studying a health outcome), a single-arm pilot measuring ISI is a clinical trial. Register it before the first pilot consent to avoid publication barriers.
- Conclusion-B detail: ISO 14155 GCP practice for device investigations and MDR Annex XV documentation if the sponsor memo concludes MDSW. Only C mentions Annex XV and none mention ISO 14155.
- Instrument licence scope: ISI (reportedly via Mapi/ePROVIDE) and PSS-10 (non-commercial terms) licences must cover electronic administration and Klara's post-project commercial maintenance of a code base that embeds the item wording (UNVERIFIED).
- Controller-side DPIA procedure: DPO consultation (GDPR Art. 35(2)), a recorded Art. 36 prior-consultation conclusion, and the region's own information-security classification of the system before G3 (only partly raised as 'Region IT review').
- Procurement route (LOU 2016:1145) for engaging Klara Psykiatri as processor/operator and for hosting and backup providers; a possible R&D exemption is UNVERIFIED.
- Object Lock retention versus erasure and gallring: compliance-mode backups cannot execute deletion decisions until they expire. The lock period, and the statement that erasure takes effect at backup expiry, must be in the DPA and DPIA (only partly in A).
- Language and equity eligibility: Swedish-only content and texts exclude some young retail workers. This must be an explicit, justified eligibility criterion in the protocol and the sex/gender analysis plan.

## Work breakdown verdict
Merged order. Use C's work-package granularity, A's gate split and B's critical path. IDs continue the existing traceability-matrix.md v0.1.

1. WP00 Governance and trace scaffolding (start immediately). CLAUDE.md study section with the non-negotiables; PR template with change class, REQ/RC/RDR/BL IDs, the MDR checklist and the Kritisk-Studie/ändringsansökan triggers; CODEOWNERS; branch protection with enforce_admins ON; trace, doc-header, boundary-invariant, terminology (with exemptions), tripwire and freeze-guard CI tests; progress.md; RDR-01..18 drafts.
2. WP01 Roles, contracts and qualification (human-heavy, parallel to WP00). Forskningshuvudman/controller/processor memo; DPA v1.3 plus study annex draft; sponsor MDR qualification memo, signed by G0 with the STOP rule; legal-opinion questions (journalföringsplikt, OSL outsourcing/röjande, orosanmälan, Klara's capacity); optional LMV letter; hosting, backup and 46elks agreements.
3. WP02 Build, CI and dependency baseline: pnpm, CI port, security upgrades, current Node LTS, /api/version.
4. WP03 Security and config hardening: DB roles and grants, RLS ADR plus doc corrections, port binding, key report, env parity, cookies, mock removal, request-ip, limiter, log redaction.
5. WP04 Ops and environments: worker separation, heartbeat, dead-man switch and uptime monitor, backup/WAL/PITR port and drills, deploy guard, staging by 2027-03-15 and prod (PG18) by 2027-07-31.
6. WP05 Study mode, team capabilities, mandatory MFA and fail-closed audit.
7. WP06 Governance records and hard gates: Study, SubStudy, EthicsApproval with lawVersion, ProtocolVersion/Config, two-person verification, registry gate, compliance kinds.
8. WP07 Content versioning, instruments and release lock, with the R14 optionScores port.
9. WP08 Public token path and submission integrity.
10. WP09 SMS dispatch engine and 46elks: atomic claim, at-most-once, quiet hours, webhook hardening, inbound storage, receipt only after RDR approval.
11. WP10 Scheduling: plans, timepoints, fixed crossover materialised at randomisation, time-travel harness.
12. WP11 Recruitment, information, consent and human eligibility, pilot part. Staff-entered, consent-first, MaturityAssessment by a delegated researcher.
13. WP12 Clinician feedback via token link with arm guard, study_admin kind, AI off.
14. WP13 Review queue, inbound SMS and coded safety/harm records. SOP draft including orosanmälan and pause rules.
15. WP14 Withdrawal, STOPP and data-subject requests.
16. WP15 Export core and data lifecycle: retention off by G3, export v1 validated on pilot data.
17. WP16 Accessibility (WCAG 2.1 AA) and the controller's accessibility statement.
18. WP17 Validation, UAT and the pilot as system validation; pilot release frozen and tagged.
19. Pilot, then WP18 Randomisation module plus the RCT public interest page plus crossover, built during the pilot.
20. WP19 Regulatory documents, phased: phase A by G0/G1 (systembeskrivning v1, IUD v2.3 draft, DPA annex, memo); phase B by G3 (IUD v2.3 final, DPIA v2.5 input pack, Art. 30, ToS, notices, regelverk research section, materialguide, breach, infosec clean-up, citation fixes); phase C by the RCT application (systembeskrivning v2, DPIA re-check, registry text, primary-outcome settlement); phase D by close (archive plan, final review).
21. RCT freeze, then WP20 Operations and close-out: deviation and reconciliation reports, quarterly logguppföljning, key rotation, the single Q4-2028 upgrade window, locks, archive handover, decommissioning.

No study feature merges before WP00–WP02 are done. No participant data exists anywhere before G3. The randomisation module and the public interest page are deliberately deferred until after the pilot, to shorten the critical path.

## Gates verdict
Merged gates. Each gate has a dated regulatory-review snapshot and a human-review checklist. A gate cannot pass while any EXT/UNVERIFIED source that a gate-relevant REQ or document relies on remains unverified by a named human.

G0, regulatory go and engineering baseline (about 2027-01-29):
- Forskningshuvudman, controller, processor and sub-processors named in writing.
- Sponsor MDR qualification memo signed. A conclusion of MDSW triggers STOP and re-baselining: the Art. 82 / lag 2021:600 tillstånd route.
- Legal opinions commissioned: journalföringsplikt, OSL outsourcing, orosanmälan, Klara's capacity.
- CI green on frozen pnpm with a blocking audit; branch protection with enforce_admins ON; trace, boundary and freeze guards live; RDR drafts reviewed by the PI.

G1, focus-group application (about 2027-02-15):
- Systembeskrivning v1.0 tagged and traced to REQ/RDR, with the cited sources verified.
- Draft information texts (adult and youth).
- No platform processing for the focus group.

G2, focus-group start:
- EPM approval recorded.
- Staging holds synthetic data only; co-design log ready.

G3, pilot go-live (not before the pilot approval; no July start; about 2027-08-16 to 09-01):
- Approval entered and PI-verified, covering the exact text and release versions.
- DPA plus annex and the hosting and 46elks agreements (or a documented position) signed.
- Controller DPIA signed, with the DPO consulted and the Art. 36 conclusion recorded.
- IUD v2.3, DPIA v2.5, Art. 30 v2.2, ToS v2.2 and the privacy notices published.
- Legal opinion received and RDR-11 approved.
- All pre-pilot BL items closed with regression tests, and invariant tests required in CI.
- Pilot release frozen and ethics-covered; instrument licences confirmed.
- UAT signed; WCAG audit passed and statement published; PITR drills on staging and prod; monitoring and dead-man switch live.
- Safety SOP signed, including orosanmälan, pause rules and the cover rota; MFA enrolled; StudyMembers appointed.
- Pilot registered (recommended); tag deployed.

G4, RCT application (about 2027-10-01, during the pilot):
- Primary-outcome definition settled, with a both-arm measure.
- RCT release candidate with its change log and ändringsansökan assessments.
- Systembeskrivning v2; statistician's randomisation plan.
- EPL 16–18 §§ re-verified against the SFS 2026:1229 text.
- Archive format agreed with the archive authority.

G5, RCT go-live (target January–February 2028, latest 2028-03-01):
- RCT approval and amendments entered and verified.
- Trial registered, with registryId enforced in code.
- Allocation list hash deposited, staging OQ passed, two-person activation done, statistician verification complete.
- RCT release frozen and tagged, with the system tag recorded.
- Pilot validation report and statistician-validated export.
- External pen test (high findings closed), load test and second restore drill.
- DPIA re-check.

G6, change during conduct (continuous after G3):
- Every PR carries its class and IDs.
- Any Kritisk-Studie trigger needs the forskningshuvudman's written 'ändringsansökan behövs?' assessment before merge.
- If an amendment is needed, code blocks activation until the EPM decision is recorded.
- CONSORT item 10 change-log entry.

G7, primary T1 lock: all T1 windows closed, deviations assessed, lock export and hashed dump.

G8, final lock, archive handover and decommissioning (about 2029-11-15 to 12-20):
- Last T4 window closed; ReviewItems and data-subject requests closed.
- Final exports, key file and archive package accepted by the forskningshuvudman.
- Gallring and deletion only under a recorded decision and written instruction; destruction record filed.

# Verdict — J2-methodology-engineering

## D1 — best: synthesis  (scores A=8.5 B=8 C=8.5)

**Verdict.** Build on /home/user/egenvard as ONE dedicated single-tenant production instance for Afa Dnr 20260248. The pilot and the RCT are SubStudy rows in it. The focus group never puts data on the platform. Add DEPLOYMENT_MODE=study as isStudyMode() next to isLimitedMode() in src/lib/deployment.ts. In study mode these return 404 or are hidden: journal and amendments, meetings, work blocks, Patientregistret, AI suggest, branching, GroupProgressBar and the bundle percentage, fine-grained interactions and the ConsentBanner, /api/integration/*, data_sharing, calendar feeds, the BankID mock and dev-links routes, and the Art. 20 export UI. Environments: (1) dev/CI: synthetic seed, fake SMS adapter, injectable clock. (2) staging: same image tag as prod, separate DB, keys, domain and 46elks sub-account, staff test phones only. Staging is the only place a fake-clock offset is honoured; startup refuses one when STUDY_ENV=prod. (3) prod: Swedish-owned IaaS in a Swedish data centre with ISO 27001 and an Art. 28 DPA (candidates GleSYS, Binero, City Network, Bahnhof, Safespring). Compose services: app, a separate worker, PostgreSQL 18, a one-shot migrate. The app is bound to 127.0.0.1 behind Caddy. Encrypted base backups and WAL go to a second Swedish/EU S3 with Object Lock; no US provider anywhere in a data path. The pilot runs in prod, so the pilot is also the performance qualification of the RCT configuration. Take egenvarddev.terapistod.se off the internet now, or put it behind basic-auth plus an IP allowlist: it serves `next dev` with the BankID mock active. Use two neutral hostnames (a recruitment/information host and a short SMS-link host) and a dedicated two-way 46elks number. In study mode, startup fails if ELKS_SENDER_NUMBER is unset. Roles, confirmed in writing at G0: Region Stockholm/SLSO is forskningshuvudman and sole controller (KI joins via Art. 26 only if needed). ONE named processor/operator is fixed from day 1: Klara Psykiatri AB if it accepts. Hosting, backup storage and 46elks are sub-processors. The developer becomes a sub-processor only if given prod access. Operator staff hold no StudyMember role. Study clinicians act for the forskningshuvudman. At close the data go to the controller's archive and the instance is decommissioned. Klara keeps the code, not the data. Fallback recorded in an ADR: if G2 validation fails, outcome questionnaires move to the controller's eCRF, e.g. REDCap.

**Grafts.**
- C: PostgreSQL 18 for the new instance (support to about 2030, verify), so no major upgrade is needed mid-study
- C: lock down the public dev host immediately, before any other work
- C: name the processor entity from day 1 to avoid a processor change mid-study
- B: fake-clock offset honoured only in staging; startup refuses it in prod
- B: two neutral hostnames (recruitment vs short SMS-link host)
- B: developer is a sub-processor only with prod access; otherwise staging only
- B/C: REDCap kept only as a documented fallback
- A: no Klara care patients or other customers on the instance; the region may mandate its own DPA template, hosting or security review; LOU procurement risk is flagged early

**Concerns.**
- B recommends PostgreSQL 17. Its EOL (about Nov 2029, general knowledge, verify) overlaps the final data lock.
- A schedules a PG16 to 17/18 major upgrade before G5. That is unnecessary churn for a new instance: start on 18.
- Klara's dual role (co-developer, care provider, processor and post-project maintainer) muddles the DPA, journal-duty and AI Act provider analyses. Settle it in a roles memo signed at G0.
- Region procurement (LOU) of processor and hosting services may delay G2. Only A flags this.

## D2 — best: B  (scores A=8 B=8.5 C=7.5)

**Verdict.** Keep the existing Patient row as the encrypted contact and delivery anchor: first name only, phone, phoneHash, encrypted DOB. Patient.therapistId points at the PI's Therapist row because the FK is NOT NULL (verified in prisma/schema.prisma). In study mode, access is decided only by StudyMember capabilities. Add StudyParticipant per SubStudy (@@unique[subStudyId, patientId]) with a random studyCode, which is the only key in exports. A pre-consent Prospect holds minimal non-health data: first name, phone, phoneHash, encrypted DOB, retail yes/no, channel code. Patient and StudyParticipant are created in the consent transaction (from C). New models: Study; SubStudy (focus_group|pilot|rct, status incl. open_for_enrolment, registryId); Arm (INT/WL, hasCrossover); EthicsApproval (Dnr, decision date, lawVersion pre/post SFS 2026:1229, decision PDF sha256, covered protocol/text/release ids, minorConsentRule, enteredBy plus verifiedBy); ProtocolVersion (plus SAP hash); ProtocolConfig (typed, Zod-validated, frozen with the release); InformationText (immutable, sha256); StudyMember (role, validFrom/validTo, delegation note, legitimation recorded); OralInformationContact; MaturityAssessment; ResearchConsent (append-only); EligibilityDecision (per criterion, human); ParticipantPhaseTransition (append-only); RandomisationList/AllocationSlot/Allocation; InterventionRelease/MaterialVersion/SmsTemplateVersion; InterventionPlan/InterventionDay; AssessmentEvent; InboundMessage; ReviewItem; SafetyContact/ReferralRecord/HarmRecord; ProtocolDeviation; WithdrawalRecord; DataSubjectRequest; RetentionDecision; ExportRun. Extend SmsSchedule, AccessToken, FormResponse, Interaction (server createdAt), WeeklyReview and AuditLog (participantId, subStudyId, actorRole). Phases: consented → baseline_pending → baseline_complete → randomised → int_active | waiting → crossover_active → follow_up → completed. Terminal phases: withdrawn and excluded_pre_randomisation. Lost to follow-up is not a phase. One transition table (PATIENT_STATUS_TRANSITIONS pattern) lives in src/lib/study/phase.ts, and every transition writes a fail-closed audit row. Capabilities live in src/lib/study/capabilities.ts with requireStudyAccess(cap):
- pi
- study_clinician (feedback.send only with recorded legitimation, or an IUD v2.3 amendment of Veckoöversikt constraint 4)
- research_coordinator (identity and contact, arm-masked lists, no response values, inbound text or feedback text)
- data_manager
- randomisation_custodian (upload only)
- statistician (blinded export only, no UI)
- monitor
- operator (no participant UI; time-boxed, audited elevation for incidents)
Two-person rules apply to ethics-approval verification, opening enrolment, list activation, key-file export and unblinded export. Legacy therapistId-filtered routes are disabled in study mode. A table-driven test asserts that every /api route is either study-guarded or returns 404.

**Grafts.**
- C: create Patient and StudyParticipant only at consent, so no identifiable participant row exists for non-consenters
- A: randomisation_custodian role and the explicit two-person rules; the operator has no study role
- A: StudyMember appointment audited; validTo tied to Therapist.active
- C: auditor/monitor role sees only audit and aggregate status counts
- B: typed ProtocolConfig frozen with the release instead of free JSON

**Concerns.**
- A collects only birthYear, which cannot resolve the 16, 18 and 25 boundaries at consent. Store an encrypted full DOB.
- B puts EligibilityDecision on the Prospect and screens health status before consent. Move health screening after consent (see D4).
- C's StudyParticipant.patientId @unique blocks one person from being in two sub-studies. This only matters if pilot→RCT re-enrolment were allowed (default: excluded).
- IUD v2.2 Veckoöversikt constraint 4 says 'named licensed clinician'. The feedback sender role must be checked for legitimation, or the IUD must be amended. Only C asks.
- ToS §5.1 (licensed professionals only) conflicts with coordinator and data-manager accounts. Amend it in ToS v2.2.

## D3 — best: B  (scores A=7 B=9 C=8.5)

**Verdict.** Materialise each plan in full when it is activated. Pilot: at enrolment. INT arm: at randomisation. WL arm: a crossover plan whose fixed startsOn (R + T1 window close + 1) is computed and stored at randomisation. Activation is one transaction that creates the InterventionPlan, 28 InterventionDay rows and 28 SmsSchedule rows, plus one audit row per participant listing the ids. Each SmsSchedule row has purpose daily_reminder, a unique dedupeKey, templateVersionId and notBefore/notAfter. scheduledAt is computed from (localDate, localSendTime, Europe/Stockholm) with an IANA-aware library, never by adding 24 h. Participants choose a send time in 15-min steps inside a co-designed window (default 07:00–21:00). A hard quiet window of 21:30–07:00 applies to every SMS the participant did not trigger, including retries, stuck recovery, manual re-sends and allocation notices. A send-time change rewrites only pending rows from the next local day, with an audit row. Dispatch runs in a dedicated worker service (RUN_WORKER=true; instrumentation.ts no longer starts pg-boss in web replicas). Rows are claimed atomically with FOR UPDATE SKIP LOCKED ORDER BY scheduled_at via $queryRaw. Each attempt mints a fresh token in the claim transaction, because only hashes are stored; on a confirmed provider failure the old token is revoked and a new one is linked to the same InterventionDay. sendSms uses fetchWithTimeout (15 s). 46elks 'created'/'sent' count as in transit. A row in 'sending' without a providerMessageId is never auto-resent: it becomes failed_unknown plus a system ProtocolDeviation (at-most-once). A row with a providerMessageId is reconciled via GET. After notAfter the row becomes missed_window with a deviation. There is no catch-up, and the program stays 28 calendar days. At claim time the dispatcher re-checks phase, withdrawal, scope and SubStudy status. No code path creates, cancels or changes a schedule because of a FormResponse or Interaction; this is proven by a static import test plus an integration test. Timepoints are anchored on the randomisation local date R for both arms (pilot: enrolment), with constants in ProtocolConfig: T0 within 14 days of consent and before randomisation (otherwise excluded_pre_randomisation); T1 invite R+28/29 with a 7–10 day window; T2 R+91 ±14; T3 R+182 ±14–21; T4 R+365 ±21–30. Crossover is time-based and never depends on T1 completion. Staff may only postpone or cancel it, with a reason that is recorded as a deviation. A coordinator worklist shows crossovers due in the next 7 days. Token validity is set per purpose: daily = end of the reference day plus grace; assessment = window close; feedback = 14–30 days. Every boss.schedule() call passes tz Europe/Stockholm. Verification: an injectable Clock, plus a staging 400-day time-travel run for at least 160 synthetic participants covering DST dates 2027-03-28, 2027-10-31, 2028-03-26, 2028-10-29, 2029-03-25 and 2029-10-28. Acceptance: no send outside the window, each planned SMS exactly once, all WL crossovers on their stored date.

**Grafts.**
- C: coordinator worklist of upcoming crossovers with an audited per-participant hold
- C: base64url tokens and a short host so a reminder fits in 1 GSM-7 segment
- C: an operator metric 'today due/sent/delivered/expired' feeding the dead-man switch
- A: one per-participant activation audit row listing the schedule ids; load test with same-minute sends
- A: system-caused missed days recorded automatically as ProtocolDeviation(systemCaused=true)

**Concerns.**
- A's 'AccessToken reused on retry, never re-minted' cannot work: only the SHA-256 is stored, so resending the same link would mean storing raw tokens.
- A's 'reconcile with the 46elks GET before any resend' fails in exactly the dangerous case, a crash before providerMessageId is stored.
- A's per-wave human confirmation of crossover adds staff-dependent timing variability. Time-based with a hold option is cleaner.
- The checklist reference day ('idag' vs 'igår') must match the chosen send time and token validity, and a late-registration attribution rule is needed. No proposal fixes this; it must be decided in co-design and frozen.
- pg-boss start() needs DDL on its schema. Under least-privilege roles, that schema must be pre-created and owned by the worker role.

## D4 — best: C  (scores A=7 B=7 C=8.5)

**Verdict.** Use a human-mediated funnel with a minimal public surface. Pilot: no public form; staff enter a Prospect from industry and social-partner channels. RCT: a static interest page on the recruitment host, with no third-party scripts, pixels or non-essential cookies, a coarse channel code (never employer names) and an Art. 13 notice stating 6(1)(e)+9(2)(j)+89(1). It collects first name, a +46 7x mobile number, encrypted DOB, retail yes/no and a contact tick. It sends NO SMS, which removes the SMS-pumping and harassment vector. Protections: honeypot, minimum fill time, a Postgres-backed limiter keyed on getTrustedSourceIp, phoneHash dedupe, generic responses. Next, a coordinator or clinician phones that number: oral information per the approved 16 § script (OralInformationContact with the text versions), non-health eligibility checks (age from DOB, retail), and a clinician-led acute-risk exclusion recorded only as include/exclude. For 16–17-year-olds a documented MaturityAssessment (assessor, date, method, outcome, basis, ethicsApprovalId) follows. A single-use consent link, valid 7 days, then goes by SMS to the called number. It shows the approved InformationText (layered summary plus full text, youth version for 16–17) with hashes. Each scope gets its own explicit tick, followed by 'Jag samtycker'. ResearchConsent is append-only and stores ethicsApprovalId, protocolVersionId, text ids and hashes, registryId (RCT), identityMethod=oral_call_plus_sms_token, ageAtConsent from DOB, the maturity reference and the trusted IP/UA. Patient and StudyParticipant are created in the same transaction. Health screening and T0 happen only after consent; screen failures are 'excluded after consent' with a reason code. A PI-delegated clinician records a human EligibilityDecision per criterion from raw answers. For an instrument cut-off, the reviewer also sees a bare mechanical sum from the single tested scoring module, with no label or cut-off comparison. No OTP, no BankID, no personnummer. The Idura BankID port is the documented fallback if EPM demands stronger identity or register linkage is added. 16–17-year-olds judged not mature are excluded; a guardian path (port require-dual-guardian behind EthicsApproval.minorConsentRule) is built only if EPM requires it. Under-16s are blocked by DOB and re-checked in the call. For non-enrolled people the CONSORT log keeps coded counts only; their identifying data are purged only under a recorded gallringsbeslut, via a dry-run/apply script. Hard code gates: no Prospect, consent invite, consent or participant unless the SubStudy is enrolling with a PI-verified EthicsApproval covering the shown texts, plus a registryId for the RCT. Opening enrolment needs two people (PI plus data manager).

**Grafts.**
- A: acute-risk exclusion done by a clinician in the oral call, because the platform collects no suicide-risk items
- A: affirmative per-scope consent capture; access counted on first interaction, not GET, so link-preview bots do not consume links
- B: mandatory exclusion reason codes for the CONSORT flow; an optional post-baseline eligibility stage
- B: pilot participants flagged by phoneHash for RCT exclusion
- C: age computed from DOB at consent and at any re-consent (port age.ts)

**Concerns.**
- A collects only birth year. That cannot tell 15 from 16, 17 from 18 (the 18 § consent route) or 25 from 26 at consent.
- A and B send an OTP from a public form, an SMS-pumping and harassment surface that adds no assurance beyond the later call and link to the same number.
- B sends a screening questionnaire with health items before research consent (ScreeningSubmission). That is special-category data from people who have not consented. Move it after consent.
- C records 'pre-screening raw answers' in the call before consent. Restrict pre-consent data to non-health criteria.
- C shows no totals even for an eligibility cut-off, so the reviewer adds up ISI items by hand, which risks eligibility errors.
- Capacity: an estimated 300–400 calls for 160 randomised. Coordinator staffing is the bottleneck. EPM may judge the identity assurance insufficient, which makes the BankID fallback about 4–6 weeks of work.

## D5 — best: B  (scores A=8.5 B=9 C=7.5)

**Verdict.** 1:1 stratified permuted blocks with randomly varying block sizes (2/4/6 or 4/6). The statistician sets the strata in the randomisation plan: default gender (woman vs not-woman/unstated, merging tiny categories), optionally crossed with an age band (16–19 vs 20–25), maximum 4 strata, at least 2× the expected count per stratum. An independent statistician with no enrolment, feedback or follow-up role generates the list offline with a documented script and seed. The list's SHA-256 is recorded in the trial master file before upload. The custodian or data manager imports it via scripts/study/import-allocation-list.ts, which checks block balance and produces a verification report. Arm codes are encrypted with a dedicated RANDOMISATION_KEY held only in the worker environment. Activation needs two people (PI plus data manager) and a recorded staging OQ. No API or UI lists or decrypts unused slots; 403 tests cover every role. Reveal is automatic in the worker as soon as the last gate is met: consent granted, human eligibility (including post-baseline if configured), T0 complete, SubStudy open. One transaction takes the lowest unused seq in the stratum (FOR UPDATE, or SERIALIZABLE with retry). It writes an append-only Allocation (slot, arm, stratum, list hash, protocolVersionId, app git SHA), creates the plans and AssessmentEvents, queues an allocation notice from frozen arm-specific texts inside the send window, and writes the fail-closed audit row study.randomised. A DB trigger lets a used slot go from null to a value once and never change. No deletes, no re-randomisation; errors become deviations under ITT. If a stratum runs out, the reveal fails closed and the data manager is notified. Staging OQ: a test list under a different key, at least 10,000 simulated allocations, a concurrency test and a leakage test. The statistician verifies the slot-to-allocation reconciliation monthly and at lock. The pilot is single-arm and its participants are excluded from the RCT. CONSORT 17a, 17b, 18 and 19 text is generated from the list metadata and the audit.

**Grafts.**
- A: SERIALIZABLE reveal with DB-level REVOKE plus trigger; a test list under a different key; the statistician verifies against the original list at data lock
- C: import script with a verification report; the immutability trigger allows only a one-time null→value update on usedAt/usedBy
- A: residual risk (an operator with root plus the env can decrypt) documented in the HAZ and DPIA files and detected by the statistician's verification

**Concerns.**
- C encrypts arm codes with FIELD_ENCRYPTION_KEY, which the whole app holds. That weakens concealment.
- A and C use a staff 'Randomisera' button. Unblinded staff near a block end could time it selectively; automatic reveal removes that.
- B's pgaudit object auditing needs a non-standard Postgres image and extension. Replace it with no SELECT grant on slot arm codes plus a SECURITY DEFINER reveal function.
- A 3-level gender stratum with a tiny 'other' category leaves incomplete blocks. Merge or let the statistician decide.
- An automatic reveal triggered by a late-evening T0 submission must still deliver the notice inside the send window.

## D6 — best: B  (scores A=8.5 B=9 C=8.5)

**Verdict.** Content is managed as code in content/afa-20260248/<release>/, using terapistod-material/v1 extended with itemCode, optionCodes, optionScores and instrumentCode/version/licenceRef. Changes are reviewed by PR. An import CLI creates immutable MaterialVersion, SmsTemplateVersion and InterventionRelease rows, with sha256 of the canonical JSON plus the app git SHA. The PI approves releases in-app. Released materials return 409 in study mode. PUT /api/materials/[id] moves to upsert-by-id, ending the delete-and-recreate of fields. Every token and response stores materialVersionId; every SMS stores templateVersionId and renderedBodySha256; the participant page renders the frozen snapshot, never live content. Daily checklist: three sections (Återhämtning / Sömnvanor / Mitt mål) of optional binary items with stable codes. No free text, no clock times, no sleep diary, no sleep-efficiency or sleep-window computation. Sleep restriction and time-in-bed prescriptions are kept out of all platform content; a clinician may raise them only in their own feedback. Personal goal: chosen from a frozen catalogue on the first page of the participant's own program (INT at start, WL at crossover, never at baseline). It is stored encrypted inside the response value, echoed as a static label ('Jag gjorde mitt mål idag: {label}') and never evaluated. Goal changes happen on the participant's request, with history kept. Participant-facing dynamic text is factual position only ('Dag 5 av 28', 'Formulär 2 av 4'). GroupProgressBar and the bundle percentage are not rendered in study mode. Fixed encouraging copy is allowed only if it is identical for everyone and assessed in materialguide-sv v1.2. A terminology and diacritics lint runs over content, SMS templates and the study i18n namespace. It bans behandling, terapi, terapeut, patient, diagnos, insomni, KBT-I, intervention, insats, förbättr, streak and efficacy claims. scripts/seed/materials.ts is never imported in study mode, and alreadySubmittedDescription is reworded. SMS rules: neutral text, a unit test enforcing 1 GSM-7 segment, STOPP footer, base64url token, short host, variant chosen by day index only. Releases: pilot-1.0 is frozen and tagged before pilot go-live. rct-1.0 is frozen before the RCT application where the timeline allows; otherwise it is filed as an ändringsansökan before RCT go-live. After pilot go-live every change is Kritisk-Studie, with a CHG record, the PI's ändringsansökan assessment and a CONSORT-10 log entry. A codesign log and a content-design doc follow the adhd-parent-material-design.md pattern, with per-item materialguide-ai §9 tests.

**Grafts.**
- A: no bed or wake times, so no sleep-diary arithmetic is possible; CBT-I only as educational principles
- A: codesign log with an ID per decision and a per-item change rationale
- C: SMS variants chosen deterministically by day index; a reviewer export (HTML/PDF) of each release for the PI and the ethics annex
- C: in-app PI release approval referenced by ProtocolVersion

**Concerns.**
- The checklist wording ('idag' vs 'igår') and the send time decide what day a registration describes. This is unresolved in all three and belongs in co-design.
- Motivational tone (SRC-APP-05) conflicts with materialguide-ai §4 rule 6. Resolve it for research instances in materialguide-sv v1.2.
- Freezing rct-1.0 before the RCT application conflicts with the parallel-application timeline. Accept the ändringsansökan route.

## D7 — best: B  (scores A=8.5 B=9 C=8.5)

**Verdict.** Every message is a click-to-send by a named study clinician who holds feedback.send (legitimation recorded, or IUD constraint 4 amended). The study 'Återkoppling' composer is derived from weekly-review-panel.tsx. It shows the participant's raw ticks, questionnaires and inbound SMS since the last sent feedback (default from = last sentAt), with no totals or trends. It can offer an optional, PI-approved static phrase bank from the release, inserted by hand, never filled in from responses. On send, WeeklyReview stores the encrypted message with messageKind study_feedback, or study_admin with a mandatory category (scheduling/technical/safety), plus participantId, week, slot, messageSha256, charLength and accessTokenId. The consent, phase and arm checks run BEFORE the row is created. The participant gets a fixed neutral SMS, 'Du har ett nytt meddelande: <länk>', with a feedback_read token valid 14–30 days. The read page renders the message and the crisis block, has no reply box, and records firstOpenedAt. Delivery status comes from the ported 46elks delivery webhook, mapped by providerMessageId. Arm guard: study_feedback returns 409 with an audit row unless the participant is int_active or crossover_active; study_admin is allowed for every arm. AI is OFF: both env flags false, ai-suggest returns 404 in study mode, aiSuggestionsEnabled forced false, plus an invariant test that /api/study/* cannot reach weekly-review-suggest.ts. The worklist is derived only from the protocol calendar (two slots per week, or fixed days e.g. 4, 7, 11, 14, 18, 21, 25, 28) and the clinicians' own sends, ordered by due time, and documented in IUD v2.3. Inbound: every non-STOPP message is stored encrypted, matched to every participant with that phoneHash, and gets a ReviewItem. One fixed, content-independent receipt ('läses av studiepersonal vardagar'; 112/1177/90101) goes out at most once per 24 h per participant. Its text is part of the frozen release, and it is built only after its RDR is approved; fallback per A is up-front information only. The fidelity export holds counts, timing, length and hash, never text; a restricted content export exists for PI-designated raters. IUD v2.3 amends Veckoöversikt constraint 6 to allow a message-only read token.

**Grafts.**
- A: crisis block on every feedback page; a pre-defined read-rate fallback criterion (e.g. under 50% opened in the pilot) before any switch to plain SMS through an ADR plus IUD/ToS/DPA amendments
- C: optional PI-approved phrase bank; 800–1,000 character cap now that SMS segments no longer limit length
- C: opening the composer marks the displayed checklist items as reviewed (feeds D8)
- A: audit study.feedback_refused_arm on every refused send

**Concerns.**
- A estimates about 80 concurrent participants, i.e. 160 messages a week. At about 20 randomised a month, steady-state concurrency is closer to 20–45 participants (40–90 messages a week). Staffing estimates should be recomputed from the recruitment rate.
- The receipt SMS can be read strictly as an 'automated message based on interactions'. Record it explicitly in IUD v2.3 as a content-independent acknowledgement.
- The extra click behind a link may lower read rates. Measure in the pilot.

## D8 — best: synthesis  (scores A=8.5 B=8.5 C=7)

**Verdict.** ReviewItem rows are created in the same transaction as: every assessment submission (T0–T4, both arms), every inbound SMS, withdrawal notes, and one item per participant per course week for daily checklists. Daily ticks are not SLA items; they are marked reviewed when shown in sent feedback or by hand. The queue is strictly oldest-first, uncapped, paginated, team-wide, with a true total. It replaces the take:50 queue in /api/patients/unread-responses. Visible metadata: item type, studyCode, first name, phase/day and age. No value-based sort, filter, colour, label, keyword or 'risk' wording, and every arm is treated identically. Marking reviewed records a named reviewer and writes an audit row with participantId. A content-blind compliance kind, safety_queue_sla, counts items older than the SOP SLA per type (proposed: inbound 1 working day, assessments 2). It shows counts only on the dashboard and in a count-only e-mail. The platform collects no suicide or self-harm items; acute-risk exclusion happens in the clinician's call. Crisis information is a versioned InformationText in every page footer, the information sheet, the consent form and the receipt SMS. Clinician-entered records: SafetyContact; ReferralRecord (destination category, participant informed, disclosure consent given/declined/emergency, external journal reference, continues in study); HarmRecord (coded category, seriousness, relatedness by clinician judgement, action, outcome, short encrypted description). These serve the CONSORT harms item and the MDSW contingency. The journal module stays off. Routine protocol activity is a research record in the study system. Any individual clinical assessment or referral is documented by the clinician's vårdgivare in its own journal system; the study keeps only a reference. This default holds pending a legal opinion that must arrive before pilot go-live. Disclosure to care or företagshälsovård happens only with recorded consent; företagshälsovård is advice to the participant only; nothing goes to employers. The sponsor-owned SOP, signed by the PI, covers the SLA, a deputy rota, escalation, the definition of 'allvarlig försämring' and mandatory reporting for under-18s.

**Grafts.**
- A: daily checklists grouped per course week, so the queue is not flooded
- B: monitoring explicitly arm-agnostic, to avoid differential referral bias; HarmRecord with seriousness and relatedness; a referral never means withdrawal (ITT)
- A: acute-risk exclusion in the call instead of platform risk items
- C: reuse AccessToken.responsesReadAt plus a new responsesReadById; the existing compliance orchestrator for the SLA kind
- A: SLA measures backlog age only, never content or participant risk

**Concerns.**
- C puts every daily checklist into the SLA'd queue: dozens of tick-only items a day with no safety signal. That causes alert fatigue that can bury inbound distress messages.
- IUD §Boundaries says 'NOT a participant monitoring system'. IUD v2.3 must reconcile this as 'humans review raw data; the platform does not monitor'.
- None of the proposals addresses mandatory reporting (anmälningsplikt) to social services for concerns about 16–17-year-olds.
- A cites OSL 10 kap. for a consent-based disclosure at referral. The consent-based waiver is reportedly OSL 12 kap. 2 § (verify); 10 kap. covers secrecy-breaking provisions.
- The legal opinion on journal duty is a hard dependency for pilot go-live.

## D9 — best: B  (scores A=7 B=8.5 C=6)

**Verdict.** Resolve the primary-outcome design flaw before the pilot ethics application. The daily checklist exists only for participants in a program, so the WL arm has no daily registrations during weeks 1–4. 'Recovery behaviours registered via the SMS platform' therefore cannot be compared between arms. A between-arm recovery-behaviour outcome must be measured identically in both arms by a questionnaire at T0, T1 (and T2–T4); daily registrations are process and adherence measures. Giving the WL arm measurement-only daily registration changes the comparator, would have to be declared in the ethics application and the registry, and is not recommended. Instruments: ISI as primary; PSS-10 (the Swedish validated version named in the application); the protocol's turnover-intention scale; self-reported sickness absence with recall periods that tile the timepoints without gaps or overlap; concomitant care and help-seeking (CONSORT 24b); T0 demographics with no employer field; optionally a negative-effects measure (e.g. NEQ) for those who received the program. Definitions live in src/lib/study/instruments/: verbatim licensed Swedish wording supplied by the PI, instrumentCode/version/licenceRef, itemCode, optionCodes and explicit optionScores (PSS items 4, 5, 7, 8 reversed), all frozen into MaterialVersion and fieldSnapshot. A licence register must be complete before the pilot application. Outcomes are captureOnly: no totals, labels or ranges are shown anywhere for T0–T4. The one ported scoring module (scoreValue/scoreResponses only) is used solely for a bare screening sum shown to the eligibility reviewer. Submissions: server-side validation, unique (accessTokenId, itemCode), server timestamps, no empty-string rows, resubmission blocked; corrections only via FormSubmissionInvalidation, keeping the original. One MaterialBundle invite per timepoint ('Formulär X av Y'). Non-response: no automated reminders at first. The coordinator's uncapped, arm-masked 'öppna fönster utan svar' list (time-based) drives protocol-fixed re-sends (e.g. window day +3 and +6, max 2) that are identical for both arms. Each re-send is a human-confirmed batch with a per-participant ContactAttempt and audit; phone calls per protocol at T4. Pre-specified contingency: if pilot or early-RCT response falls below target, content-independent, arm-identical automated assessment reminders may be proposed through an RDR, IUD v2.3 and a fresh MDR memo row. They are never built before that approval.

**Grafts.**
- A: bare mechanical screening sum shown only to the eligibility reviewer, with no label or cut-off comparison
- A/C: human-triggered re-sends via the existing IUD-assessed 'Unanswered Material Reporting' pattern as the default
- A: batch confirmation with per-participant audit (pattern from journalsystem group dispatch)
- C: PSS-10 reverse-key characterisation test; the statistician reviews the codebook
- B: arm-masked coordinator lists, so follow-up effort cannot differ by arm

**Concerns.**
- A and C keep the daily checklist as the primary recovery-behaviour outcome. That gives no randomised contrast and must be fixed before the application and the registration.
- C shows no sums even for an eligibility cut-off, which invites hand-calculation errors.
- A's fixed '3-month' absence recall at T1 (4 weeks) overlaps the baseline period.
- B's automated reminders cut across the CLAUDE.md MDR list and IUD §Clinical Responsibility as written. Keep them as an evidence-triggered contingency only.
- ISI licensing (reportedly via Mapi Research Trust) and the Swedish PSS-10 source are UNVERIFIED and on the critical path.

## D10 — best: A  (scores A=8.5 B=8.5 C=8.5)

**Verdict.** One service, withdrawParticipant(participantId, scope, channel, actor) in src/lib/study/withdrawal.ts. It is idempotent, runs in a single transaction with a fail-closed audit row, and does the following: writes a WithdrawalRecord and the phase transition; cancels pending AND sending SmsSchedule rows in scope; revokes every live token in scope; cancels plans and AssessmentEvents in scope; blocks feedback; records the counts. Two scopes. leave_study (EPL 19 §): no further contact or data collection. pause_program_sms: stops the remaining daily SMS and feedback but keeps assessments; offered only on the self-service page and by staff. Three channels: (1) An SMS STOPP/STOP reply. Matching is tolerant (trim, case-fold, strip punctuation, first word) and is applied via updateMany to every participant with that phoneHash; it means leave_study and is followed by exactly one confirmation SMS. (2) An 'Avsluta deltagande' link in every page footer, with the scope choice and a confirm click, no OTP and no reason field (at most an optional field labelled 'frivilligt'). (3) Staff-recorded withdrawal, effective from when the participant expressed it. The dispatcher re-checks status at claim time. Unreviewed ReviewItems stay in the safety queue. Collected data are kept and flagged (scope, date, channel) for ITT, as the information text states. Lost to follow-up is never a system state: timepoints simply become 'missed' and LTFU is classified offline. Data-subject requests go to a DataSubjectRequest register and are forwarded to the controller within 2 working days. Nothing is auto-deleted. On a controller decision, a scripted dry-run/apply erasure runs with a tombstone and an audit row. The Art. 20 export is disabled in study mode, since the basis is 6(1)(e). Legacy discharge and pause routes are unreachable. Re-joining requires new consent (default: not allowed).

**Grafts.**
- B: Art. 20 export disabled; staff review of multi-match phoneHash withdrawals; unreviewed items remain in the queue
- C: scripts/study/erase-participant.ts that requires a controller decision reference and leaves a tombstone plus audit
- B: WithdrawalRecord stores the smsCancelled and tokensRevoked counts as evidence of immediate effect

**Concerns.**
- The STOPP footer on every daily SMS raises the chance of accidental full withdrawal. The information text and the confirmation SMS must explain the scopes.
- On shared phones one STOPP withdraws every match. That is accepted, but a staff check is needed.

## D11 — best: B  (scores A=7.5 B=9 C=7.5)

**Verdict.** Exports run as worker jobs, never as synchronous HTTP. Each job writes an ExportRun row (sha256, row counts, codebook version, release codes, cutoff, app SHA) and an audit row with the file hash. Files are encrypted and delivered to the controller's storage. Downloading requires MFA plus the role; unblinded and key-file exports also need two people. Datasets are long-format and keyed by studyCode: participants, assessments_long (raw code, optionScore, materialVersion, invited/resent/submitted day offsets, days_from_target), daily_long, feedback_events (no text), inbound metadata, deviations, safety/referral/harm (restricted), and consort_counts from one pure module with characterisation tests. codebook.json/PDF is generated from the frozen instrument definitions, plus a manifest. Calendar dates are replaced by day offsets from R (or from consent), plus the year-month of randomisation for season. The key file (studyCode ↔ name, phone, DOB, absolute day 0) is a separate export approved by the PI and the data manager, delivered to the controller and never to the statistician. The blinded export masks arm AND leaves out arm-revealing datasets and variables (daily_long, feedback_events, crossover dates, allocation notices) until the SAP lock, which is recorded as a CHG. Adherence and the >70% feasibility measure are computed offline with SAP-defined denominators; the platform shows no per-participant percentages. Locks: a primary T1 lock and a final lock, each with a lock export and an encrypted, hashed pg_dump. Responses are immutable after lock; corrections go through FormSubmissionInvalidation. Retention: study mode sets retentionMode=controller_decision; enforce-retention and cleanup-expired-tokens are disabled, with tests; FK RESTRICT stays; tokens are kept as the denominator; the audit log is kept until handover. Gallring runs only through a RetentionDecision dry-run/apply script that cites a gallringsbeslut. A decryption failure aborts the export (test). At final lock an archive package is built for the forskningshuvudman's archive: CSV/JSON plus PDF/A, codebook, encrypted dump, audit export, consents with texts, approvals, protocol versions, release manifests, content JSON, source tag, deviation and harm records, validation reports and the regulatory doc set at tag, all with a checksum manifest. Then: the controller's receipt, deletion on written instruction, backups expiring under Object Lock, and a destruction record. OSL/TF and Art. 15 requests go through the controller; the processor supplies a per-participant extract only on instruction. Any group-level output for social partners is produced offline with a small-cell suppression rule (n<5) in the DMP.

**Grafts.**
- A/C: day offsets instead of calendar dates (minimisation)
- A: two-person approval for the key file and unblinded exports; RetentionDecision rows as the only deletion driver
- C: golden-file tests of a synthetic full-study export; the statistician signs off the pilot export before RCT go-live
- A: small-cell suppression rule for any stakeholder-facing aggregate

**Concerns.**
- A's and C's blinded exports include daily checklist and feedback data with only A/B masking. Only the intervention arm has such data in weeks 1–4, so the statistician is trivially unblinded.
- B keeps absolute calendar dates in the pseudonymised dataset, which are indirect identifiers.
- The controller's archive format (e-arkiv/FGS) is unknown. Agree it before the RCT freeze.
- The Object Lock period must match the DPA's deletion clause.

## D12 — best: synthesis  (scores A=8 B=8 C=7.5)

**Verdict.** Before ANY study feature (the foundation gate, about 2027-02-15):
- pnpm only: delete package-lock.json; Docker and CI on --frozen-lockfile with node-linker=hoisted.
- eslint replaces `next lint`; add typecheck and prepare scripts; .githooks/pre-commit (typecheck plus a schema-without-migration guard).
- Port journalsystem CI: changes job; unit plus integration tests on a Postgres service, with the invoices block removed; schema migration smoke test; docker build plus image scan; blocking pnpm audit at high. Add schema-change-comment.yml and Renovate with a minimum release age.
- Branch protection with required checks and enforce_admins on.
- Upgrades: next ≥16.5.x, next-auth 4.24.15, prisma 7.10.x (pin 7.x), nodemailer 10.x, zod ≥4.6.6, tiptap ≥3.30.5, next-intl ≥4.17, current pg-boss 12.x.
- Runtimes: the current Active LTS of Node (Node 26 per general knowledge, verify; Node 24 reaches EOL around 2028-04, mid-RCT) and PostgreSQL 18 on all new instances.

Before the pilot:
- DB roles. The owner role exists only in the migrate container. App and worker connect as non-superuser LOGIN roles with BYPASSRLS. Because the instance is single-tenant, RLS is documented by ADR as 'not relied upon', and ToS §8.2, CLAUDE.md and architecture.md are corrected. App roles get INSERT/SELECT only on append-only tables (audit_log, research_consents, allocations, phase transitions, withdrawals, form_responses), plus triggers. A compose/env test proves the app container holds no superuser credentials. superuserPrisma usage (auth-options.ts, consent/state-machine.ts, scheduler.ts, src/lib/jobs/client.ts) is refactored onto the app/worker roles. The pg-boss schema is pre-created and owned by the worker role. rls-policies.sql loses its invoices lines and runs with ON_ERROR_STOP=1.
- Audit: transactional fail-closed createAuditEntryStrict for every study write; AuditLog.participantId/subStudyId/actorRole; request-ip.ts; token-page opens audited; per-participant rows for list views; classifyAuditAction extended.
- Token and submission integrity: smsScheduleId; submissions authorised by the raw-token hash; unique per field; server timestamps; access counted on interaction; base64url tokens; noindex and no-referrer.
- Dedicated worker plus the D3 dispatch hardening.
- Webhook: IP allowlist, timingSafeCompare, terminal-state guard, inbound storage, secret moved out of the query string; ELKS_SENDER_NUMBER mandatory.
- MaterialVersion and locks; retention jobs off.
- Exposure: 127.0.0.1 bind; key report kept out of the repo and listed in .gitignore/.dockerignore; Secure cookies; BankID mock and dev-links compiled out; complete env templates plus sync-env-prod and the env-parity test; deploy-update.sh {} grouping, re-exec and tests; deploys from tags only, with rollback by image tag.
- Mandatory MFA via the two-fa-gate pattern with TOTP enrolment; study-mode route guards.
- Ops: port the journalsystem backup/basebackup/WAL/PITR/restore-drill chain (AES-256, Swedish/EU Object Lock storage); fix backup-verify; prune cron-watchdog; alert.sh with the SMTP_PASS fix; /api/health with SELECT 1 and a worker heartbeat; /api/version; EU external uptime check plus a dispatch dead-man switch (due rows unclaimed after 10 min); recorded restore and PITR drills on staging and prod (RPO ≤5 min, RTO ≤4 h).
- WCAG 2.1 AA: axe in Playwright CI plus a manual assistive-technology check, and an accessibility statement. OWASP ZAP baseline and a threat model.

Before the RCT:
- External pen test of the public surfaces, high findings closed.
- Load test: 160 sends per minute, a webhook burst and 80 concurrent page loads.
- 400-day time-travel run plus the DST suite; randomisation OQ; second restore drill; export validated on pilot data.

Runtime upgrades happen only in pre-announced windows with no participant in an intervention phase; at least one Node upgrade during follow-up is unavoidable. Deferred by ADR: membership-based RLS, the journal break-glass/aktivt val fixes, participant BankID. Never port: the interpretive AI stack, label functions, score trends, goal-progress, form-journal-text, Fortnox, PatientContact/consentToShare, consent v2.0 text, and the FB 6:13 guardian logic unless EPM requires it.

**Grafts.**
- B: a BYPASSRLS non-superuser app role, the cleanest consistent least-privilege model for a single-tenant instance
- C: PostgreSQL 18 from the start; regression tests carrying BL IDs as closure evidence; a 'today due/sent/delivered/expired' metric
- A: a complete H-list mapped to gates; an external uptime check from a separate Swedish VM; route-level 404 tests in study mode
- B: at least 4 weeks of pilot with no P1 incidents before the RCT freeze

**Concerns.**
- C's app_runtime DML-only role, with FORCE RLS policies still applied, would silently break the public token routes, STOPP and audit inserts (the BL-05 failure) unless it gets BYPASSRLS or the policies are dropped.
- None of the three removes the superuser DATABASE_URL from the app process. auth-options.ts and consent/state-machine.ts use superuserPrisma, and the job client starts pg-boss on DATABASE_URL.
- B's pgaudit needs a custom Postgres image.
- A and B choose Node 24, whose EOL (about 2028-04, verify) falls mid-RCT.

## D13 — best: C  (scores A=7.5 B=7.5 C=9)

**Verdict.** Continue the scaffold that already exists on branch claude/kind-newton-x64czl. Verified on disk: docs/studies/afa-20260248/traceability-matrix.md v0.1 with the SRC, RC-01..28 and BL-01..40 registers, claude-code-playbook.md with tripwires T1–T16 and the Standard/Normal/Kritisk/Kritisk-Studie classes, and progress.md. Keep its IDs: SRC-<APP|FLOW|ETH|PROT|FPI|REG|LAW|GUIDE|EGV>-nn, RC-nn, REQ-<AREA>-nnn, RDR-nn, BL-nn, RSK-nn (ISO 14971-style study risk file, separate from the DPIA R-ids), WPnn, Gn and Q-nn. Add CHG-nnnn change records, ProtocolDeviation ids, app tags vX.Y.Z and content tags pilot-1.0/rct-1.0. Source status stays VER/EXT/INT/PEND. Only a named human upgrades EXT to VER, and a gate script fails a gate while any SRC cited by that gate's REQs is still EXT. Guard tests (tests/unit/docs/study-traceability.test.ts, tests/unit/study/boundary-invariants.test.ts) check:
- every REQ is linked to a test title;
- an RDR is approved before any REQ that depends on it is implemented;
- each compliance doc carries a version header and a history row, and internal links resolve;
- forbidden imports (weekly-review-suggest.ts must not reach study or journal tables; participant components must not import scoring);
- the terminology/diacritics lint and the tripwire word allowlist;
- a freeze guard: content/ and participant routes cannot change during a freeze without a CHG.
Document set per C: implementation-plan, RDR-01..18, risk-file, system-description-etik-v1/v2 (hash recorded on EthicsApproval), the sponsor MDR qualification template, content-design, validation-plan/report, change-control, the DMP and codebook, SOPs, archive-handover-plan, reviews/gate snapshots and human-review checklists. Add the statistician's randomisation plan and a roles/data-flows memo. Coordinated version bumps:
- IUD v2.3: study-mode features, protocol-scheduled delivery, the constraint 6 amendment, the review queue, the receipt SMS, randomisation execution, captureOnly instruments, raw export, citation fixes (EPL §3 → 4 § p.2 / 6 §; MDCG rev.1 is June 2025; five steps).
- AI memo v1.2; DPIA v2.5; Art. 30 v2.2; DPA v1.3 plus the study annex; ToS v2.2.
- Adult and youth participant privacy notices; a research section in regelverk; materialguide-sv v1.2; breach procedure v1.1 with the processor→controller 24 h step.
- Infosec/riskanalys cleanup (remove Anthropic, Backblaze, Fortnox); key-management; the CLAUDE.md study section.
- Copy the Läkemedelsverket reply into the repo; fix HSLF-FS 2021:52 → 2021:32.
Change control: Kritisk-Studie needs a CHG with the PI's written 'ändringsansökan behövs? ja/nej + skäl' before merge. If yes, code refuses to activate the release or ProtocolVersion until the EPM amendment is recorded and verified. Sponsor MDR qualification memo: drafted by Claude Code; signed by the forskningshuvudman's representative and the PI before the pilot ethics application. It walks MDCG 2019-11 rev.1 per function, words the intended purpose as well-being and habit support (Recital 19, not prevention or treatment of disease), and audits the claims in ads, the registry entry and the information texts. Stop condition: if it concludes MDSW, no study-feature merges until the plan is re-baselined onto the Art. 82 / lag 2021:600 tillstånd route (+3–6 months, UNVERIFIED). Registration: registryId is required to open RCT enrolment and is stamped on every consent; registering the pilot too is recommended. Approvals in a solo-owner repo are recorded in CHG/RDR records and the PR template. CODEOWNERS-required review is used only if Claude Code commits under a separate bot identity, so the owner can actually approve. Claude Code follows the playbook §2 session protocol, never sets VER, approver or ethics fields, never touches prod, and never merges without the owner's go-ahead.

**Grafts.**
- A: code-enforced ethics, registration and freeze gates tied to EthicsApproval coverage; the gate report listing UNVERIFIED sources; CONSORT-10 change log entries
- B: freeze-guard CI test; a machine-readable view (the guard test parses the existing Markdown tables instead of moving to YAML); 'never edit an Accepted RDR, supersede it'
- A: content of the sponsor memo (intended purpose per LMV #3; Conclusion B duties: CIP, device identification = release plus tag, SAE/ADE classification)
- B: re-targeted informal Läkemedelsverket letter as optional evidence

**Concerns.**
- A and B each invent a new ID scheme (SRC-AFA-nnn/RD-AFA; SRC-<family>-<ref>/RD-NNN) that conflicts with the registers already committed, creating needless churn.
- A's ändringsansökan triggers 'T1–T9' collide with the playbook's tripwire IDs T1–T16.
- CODEOWNERS-required human review cannot be satisfied when the owner is also the PR author. It would either block merges or train admin overrides.
- C's G0 requires the signed MDR memo by 2027-01-29, which is unrealistic over the holidays. Requiring it before the pilot application is enough, because the focus group is not an investigation.

## D14 — best: C  (scores A=7.5 B=6.5 C=8.5)

**Verdict.** Use C's calendar, which protects the 12-month follow-up plus analysis time, with grafts from A and B:
- Now to 2027-01-31: WP00 + WP01, and phase A of WP19 (roles memo, system description v1 draft, RDR drafts, MDR memo draft, DPA annex draft, legal-opinion questions). G0 engineering/trace baseline on 2027-01-31.
- January/February 2027: focus-group ethics application. No platform data; staging demos with synthetic content only.
- By 2027-03-31: sponsor MDR memo signed, system description v1.0 PI-approved, primary-outcome definition settled (D9), pilot application submitted, so a decision likely lands before 2027-07-01 under the old EPL text (UNVERIFIED).
- February to June 2027: hardening and pilot features (WP02–WP08, WP10 pilot part, WP11–WP13, WP14 retention switch, WP15). Staging by 2027-03-15/04-30. Focus groups about April–May. pilot-1.0 frozen by end of June, code complete 2027-06-30. July is UAT and prod provisioning only, with no participants. Prod by 2027-07-31.
- Pilot go-live 2027-08-16 to 09-01, never before approval and not in July.
- About 2027-10-01: RCT application submitted in parallel with the pilot, under the SFS 2026:1229 texts (16–18 §§ re-verified). Pilot learnings go in through an ändringsansökan.
- By 2027-11-30: randomisation module, public interest page and crossover job. Pen test and load test November–December. Pilot technical validation report and rct-1.0 by 2027-12-15. Trial registration in December 2027. Raise an Afa extension or a shortened-T4 option by 2027-12 if RCT go-live looks like slipping past 2028-03.
- RCT go-live target 2028-01-17 to 02-15, hard latest 2028-03-31. Recruitment about 22 randomised a month, ending by 2028-08/09-30 with a hard stop and a SAP rule pre-specified for late T4. Crossovers done by about 2028-11. The only major-upgrade window is Q4 2028.
- T1 primary lock about 2028-11. Last T4 window closes by about 2029-10. Final lock by 2029-11-15. Archive handover by 2029-12-15. Close 2030-01-01.
Claude Code does all code, migrations, tests, CI, ports, synthetic seeds, runbooks, UAT/OQ scripts, document drafts, trace upkeep and gate snapshots. Humans do: signatures, ethics applications and amendments, entering decisions, legal opinions, contracts and licences, the controller DPIA and notices, registration, generating the allocation list, authoring and approving content, focus groups, SOPs and training, provisioning, secrets and prod deploys, drill sign-off, real-device and assistive-technology checks, all participant contact and clinical work, logguppföljning, archive acceptance.

**Grafts.**
- A: pilot application submitted by 2027-03-31 so the old EPL text applies (verify the transitional rule); raise an Afa extension by 2027-12 if RCT go-live slips
- B: enrolment hard stop with a SAP-prespecified rule for late randomisations' T4; a separate T1 primary lock
- C: defer randomisation and the public form until after the pilot (shortens the critical path to pilot go-live by about 4–6 weeks); no July pilot
- A: the Claude Code vs human split list

**Concerns.**
- B submits the RCT application only after the pilot ends, so RCT go-live is about 2028-04-15 and the final lock about 2029-12-07, leaving no analysis time inside the grant.
- A's data lock (2029-12-15) is two weeks before project end, again leaving no analysis buffer.
- EPM processing times and the SFS 2026:1229 transitional rule are UNVERIFIED and on the critical path.
- Coordinator calls and clinician time, not software, are the binding constraint at about 22 randomised a month.

## Dangerous recommendations
- [A and C D11] Their 'blinded' statistician export keeps daily checklist and feedback-event data and masks only the arm label as A/B. During weeks 1–4 only the intervention arm has daily registrations and clinician feedback, and the wait-list rows start only after crossover, so arm is trivially reconstructable. The blinding is defeated until SAP lock. Fix per B: leave out all arm-revealing datasets and variables until the recorded SAP lock.
- [C (and A implicitly) D9] The primary recovery-behaviour outcome is defined as the daily checklist registrations. The wait-list arm has no daily checklist during the comparison window, so no randomised between-arm contrast exists for the primary outcome. Carried into the ethics application and the registry, this would invalidate the primary analysis. It must be redefined as a questionnaire measure given identically in both arms before the pilot application.
- [C D12] A DML-only app_runtime role with the therapist-keyed FORCE RLS policies still applied, called 'inert', would make token lookups, form submissions, STOPP withdrawal and audit inserts fail silently (the BL-05 failure mode). A withdrawal could be silently ignored. The role must have BYPASSRLS, or the policies must be dropped in the study instance, with an integration test proving every public flow works under the runtime role.
- [A D3] 'Token reused on retry, never re-minted' is only possible by storing raw tokens (only SHA-256 is stored today), which is a security regression. 'Reconcile with the 46elks GET before any resend' is impossible when the crash happens before providerMessageId is saved. Implemented literally, this leads either to plaintext token storage or to blind resends, i.e. duplicate or late SMS in a sleep study. Use B/C at-most-once semantics, failed_unknown with a deviation, and a fresh token on confirmed failure.
- [A D4] Only birth year is collected, so the system cannot decide at consent whether someone is under 16 (excluded), under 18 (the EPL 18 § maturity/guardian route applies) or over 25. The validity of a minor's research consent depends on exact age. Store an encrypted full date of birth and compute ageAtConsent from it.
- [B D4] A token-delivered screening questionnaire with health items is sent before oral information and research consent (ScreeningSubmission). That collects special-category data from people who mostly turn out ineligible, before EPL 17 § consent. Pre-consent data should be limited to non-health criteria, with health screening and T0 after consent.
- [B D9] The non-response reminder is automated and conditional on an incomplete bundle. CLAUDE.md lists 'automated alerts, reminders, or recommendations based on ... unanswered materials' as an MDR threat, and IUD v2.2 §Clinical Responsibility forbids it as written. B does gate it on RD-009, but building it into the initial plan weakens the load-bearing document for a convenience that protocol-fixed, human-confirmed batch re-sends achieve equally. Adopt it only as an evidence-triggered contingency after the pilot, with IUD v2.3 and a fresh MDR memo row.
- [C D8] Every daily checklist goes into the SLA-governed safety queue: tick-only items arriving daily from every active participant, with no safety signal. That produces alert fatigue and a backlog that can bury the items that matter, such as inbound distress SMS and questionnaires. Group checklists per course week and exclude them from the SLA.
- [C D5] Allocation arm codes are encrypted with FIELD_ENCRYPTION_KEY, which every app process holds for ordinary PII decryption. Any code path or session with app privileges could decrypt the sequence, which weakens CONSORT 18/19 concealment. Use a dedicated RANDOMISATION_KEY available only to the worker's reveal transaction.
- [B D11] The pseudonymised analysis datasets keep absolute calendar dates alongside day offsets. With a small population of 16–25-year-old retail employees, exact dates are indirect identifiers. Replace them with offsets from randomisation plus year-month.
- [B D12] Upgrading to PostgreSQL 17 before the freeze picks a version whose EOL (about November 2029, general knowledge, verify) coincides with the final data lock and archive export. Start the new instance on PostgreSQL 18 instead.

## Missing from all
- After wait-list crossover, the T2–T4 comparisons (including the 12-month sickness absence and turnover outcomes behind the grant's prevention aim) are no longer randomised contrasts. The SAP must define the estimands (primary at T1). The system must export exposure-timing variables for both arms (days since own program start) and support an optional wait-list post-program measurement (T1b). Only C asks this, as an open question.
- The daily checklist's reference period ('idag' vs 'igår') relative to the participant's chosen send time and the token validity window decides which day a registration describes. An explicit attribution rule is needed for adherence and process measures and must be frozen in the release.
- Least privilege is incomplete in all three. src/lib/auth/auth-options.ts, src/lib/consent/state-machine.ts and src/lib/sms/scheduler.ts use superuserPrisma, and both the worker and the API-side job client (src/lib/jobs/client.ts) start pg-boss on the superuser DATABASE_URL. The plan must remove superuser credentials from app and worker containers, give pg-boss a pre-created schema owned by the worker role, and prove it with a compose/env test.
- Mandatory reporting to social services for concerns about 16–17-year-old participants (Socialtjänstlagen; renumbered by the new SoL 2025:400, UNVERIFIED) applies to region staff and overrides research secrecy. It belongs in the safety SOP, the youth information text and the secrecy analysis.
- SPIRIT 2025 data-monitoring items are not covered: whether there is a DMC, interim analyses and stopping rules. The likely statement is 'no DMC, no interim efficacy analysis; harms reviewed by the PI'. It must be in the protocol, with no unblinded interim export path in the system.
- The consent-based disclosure ground at referral is probably the OSL 12 kap. 2 § waiver by the individual (verify), not 10 kap. The emergency route needs its own analysis.
- There is no contingency SMS provider. The 46elks DPA is still unresolved (DPIA R10) and an outage stops the primary delivery path. An SMS adapter interface with a vetted second Swedish provider, switchable as a Kritisk-Studie change, would mitigate both.
- Runtime lifecycle across a 3-year study: Node 24 EOL is about 2028-04 and Node 26 EOL about 2029-04 (general knowledge, verify). At least one Node major upgrade during follow-up is unavoidable whatever is chosen now. The upgrade window, its re-validation and its CONSORT-EHEALTH change-log entry should be planned explicitly. next-auth v4 being in maintenance mode is a related risk for staff authentication.
- Approval mechanics in a solo-owner GitHub repo: a PR author cannot approve their own PR. Recorded human approvals for Kritisk and Kritisk-Studie changes need either a separate bot identity for Claude Code commits or approvals captured in CHG/RDR records, not CODEOWNERS alone.
- Contamination between arms through shared workplaces (co-workers in the same store randomised to different arms) cannot be detected without employer data. It should be recorded as a protocol limitation, with an explicit decision not to collect workplace identifiers.
- Phone-number lifecycle over 12 months: changed, lost or reassigned numbers. The plan needs a staff-verified number change (call to the new number), phoneHash recompute, revocation of tokens sent to the old number, and a deviation if outbound SMS reached a reassigned number.
- Participant incentives or compensation, if any, must be handled entirely outside the platform. Only C asks.

## Work breakdown verdict
Use C's 21-package structure and BL-linked acceptance criteria. It continues the existing traceability-matrix/playbook scaffold and allows parallel tracks, where A's chain (WP3→WP4→WP5→WP6) is strictly serial. Graft in B's trial-integrity deliverables and A's governance gates. Recommended order and gate alignment:
WP00 Process scaffolding and trace guard: PR template, pre-commit, study-traceability and boundary-invariant tests, freeze guard, CLAUDE.md study section. Starts now.
WP01 Build/CI/dependency baseline: pnpm only, Node Active LTS, Next/next-auth/prisma/etc. patches, ported CI, branch protection. Needed for the foundation gate.
WP19-A Regulatory documents phase A, in parallel: roles memo, system description v1, RDR-01..18 drafts, sponsor MDR memo draft, DPA annex draft, legal-opinion questions, primary-outcome RDR.
WP02 Security and configuration hardening: owner/migrator vs BYPASSRLS app and worker roles, superuser removed from app env, pg-boss schema ownership, port bind, key report, env parity, cookies, mock removal, request-ip, Postgres limiter, dev-host lockdown.
WP05 Ops and environments, in parallel with WP02: worker service, PITR chain, monitoring and dead-man switch, staging by 2027-03-15/04-30, prod on PG18 by 2027-07-31, drills.
WP06 Study mode, team access, MFA, fail-closed audit.
WP07 Governance records and hard gates: Study, SubStudy, two-person EthicsApproval, ProtocolVersion/Config, registry gate, enrolment opening.
WP04 Content versioning, instruments and participant page: MaterialVersion, releases, locks, itemCode/optionScores, ISI/PSS scaffolds, terminology lint.
WP03 SMS dispatch engine and 46elks: claim, at-most-once, quiet hours, delivery webhook, inbound storage, tolerant STOPP.
WP08 Public token path and submission integrity.
WP13 Scheduling: plans, InterventionDay, AssessmentEvents, injectable clock, time-travel harness. The crossover job is due before the RCT.
WP09 Recruitment, consent, eligibility, enrolment. The pilot part comes first (staff-entered, call, consent link, maturity, human eligibility with the bare screening sum); the public interest page comes after the pilot.
WP11 Clinician review queue, inbound SMS, safety/referral/harm records, SLA monitor.
WP12 Clinician feedback via read token: worklist, arm guard, admin messages, AI off, fidelity fields.
WP15 Withdrawal, STOPP, DSR and the erasure script.
WP16 Export and lifecycle. The retention switch is due before the pilot; export v1 with blinding exclusions, codebook and locks comes during the pilot; the archive package by the final lock.
WP17 Accessibility.
WP10 Content releases (human-authored, Claude formats and imports): pilot-1.0 by end of June 2027, rct-1.0 by 2027-12-15.
WP18 Validation and release: OQ/UAT before the pilot, the pilot as PQ, load test and pen test before the RCT, tags.
WP14 Randomisation, after the pilot and before the RCT: import script, worker-only key, automatic reveal, 10k OQ, reconciliation.
WP19 phases B–D, gated.
WP20 Operations and close-out.
Each WP's acceptance list must name REQ/BL IDs that appear in test titles and in progress.md. Human-only items stay listed per WP, as in A and C.

## Gates verdict
Keep the gate numbering the committed playbook already assumes (C's scheme: Kritisk-Studie after G2 = pilot go-live). Add sub-gates and a standing change gate.
G0 Regulatory go and roles (target 2027-01-31): roles memo signed (forskningshuvudman/controller, single processor, sub-processors, hosting selected); MDR memo draft and legal opinion (journal duty, secrecy at referral, Klara role) commissioned; ethics application split and dates agreed. The signed MDR memo is required before the pilot application, not on this date.
G1 Foundation green (target 2027-02-15): CI green on pnpm with the blocking audit; branch protection with enforce_admins; trace and boundary guard tests live; staging holds synthetic data only; dev host locked down. No study feature merges before G1.
G1a Ethics-application readiness (pilot application by 2027-03-31): sponsor MDR memo signed (if MDSW, STOP and re-baseline); system description v1.0 PI-approved and tagged; primary-outcome definition settled; every SRC cited in the system description at VER; draft information, youth and consent texts; instrument licences confirmed.
G1b Focus-group start: EPM approval recorded; no participant data on the platform; codesign log ready.
G2 Pilot go-live (not before the pilot approval, not in July; target 2027-08-16 to 09-01):
- EPM approval recorded and PI-verified, with covered texts loaded.
- DPA and study annex signed; 46elks DPA or a written controller acceptance; controller study DPIA signed.
- IUD v2.3, DPIA v2.5, Art. 30 v2.2 and ToS v2.2 published; legal opinion received.
- Every pre-pilot BL closed with regression tests; least-privilege DB proven.
- PITR drills on staging and prod; monitoring and dead-man switch live.
- WCAG audit passed and accessibility statement published.
- MFA for all staff; StudyMembers appointed; safety SOP signed (incl. the minors' reporting duty) with a deputy rota.
- pilot-1.0 frozen and ethics-covered; OQ/UAT signed; gate review snapshot with no open MDR-boundary findings.
G2b RCT freeze and application (target 2027-10 to 12): pilot technical validation report; rct-1.0 candidate with CHG/ändringsansökan assessments; statistician's randomisation plan; system description v2.0; EPL 16–18 §§ re-verified under SFS 2026:1229; SAP estimands incl. post-crossover handling; archive format agreed.
G3 RCT go-live (target 2028-01-17 to 02-15, hard latest 2028-03-31):
- EPM RCT approval and amendments recorded.
- Trial registered (pilot also recommended); registryId code gate active.
- Allocation list hash in the TMF, two-person activation, staging OQ verified by the statistician.
- rct-1.0 and app tag frozen.
- Pen test highs closed; load test, time-travel/DST suite and second restore drill passed.
- Export validated on pilot data; DPIA re-check done; freeze guard on.
GC Change control during conduct (standing gate, from G2): CHG with change class and IDs. Any Kritisk-Studie trigger needs the PI's recorded ändringsansökan decision. If an amendment is needed, code blocks activation until the approval is verified. Every participant-facing change gets a CONSORT-10 log entry.
G4 Enrolment closed and primary T1 lock (about 2028-09 to 11): last allocation logged; reconciliation; T1 lock export plus hashed dump; deviations assessed; runtime-upgrade window approved only while no participant is in an intervention phase.
G5 Final lock and archive (lock by 2029-11-15, handover by 2029-12-15): last T4 window closed; all ReviewItems reviewed and DSRs closed; final export, key file and archive package receipted by the forskningshuvudman; gallring and deletion only per RetentionDecision and written instruction; destruction record; final regulatory review snapshot.
