# Regulatory decision records (RDR) — Afa Dnr 20260248 study system

**Version:** 0.2 (DRAFT — every RDR below is `proposed`; none is approved)
**Date:** 2026-12-09
**Binds to:** `traceability-matrix.md` v0.1 (SRC, RC, BL registers); `docs/regulatory/intended-use-declaration.md` v2.2; `CLAUDE.md`
**Evidence:** `evidence/2026-12-09-codebase-mapping/`, `evidence/2026-12-09-design-panel/`, `evidence/2026-12-09-architecture-options/`; architecture decision `adr/2026-12-10-study-system-architecture.md`

---

## How to use this document

An RDR records a judgement call. It is needed wherever the study design touches a regulatory boundary: MDR qualification, research ethics, GDPR, archive and secrecy law, accessibility, or the AI Act. Each RDR states:

- the sources it relies on;
- the options considered;
- the decision;
- the reasoning;
- the conditions that keep the decision true, as invariants with tests;
- what is deliberately **not** built;
- which documents change;
- the triggers for revisiting it.

**Status values.**

- `proposed`: drafted, not yet reviewed.
- `approved`: signed in the approval table by the named roles.
- `superseded by RDR-nn`: replaced; the original is kept.
- `rejected`: not adopted; kept with the reason.

**Rules.**

1. A requirement (REQ) that cites an RDR may not be set to `implemented` until the RDR is `approved` (traceability rule 4).
2. An approved RDR is never edited. A change is a new RDR that supersedes it (journalsystem ADR convention).
3. Claude Code may draft and propose RDRs. It may never fill in the approval table.
4. **Legal citations.** A statute quote marked *(EXT)* comes from a secondary source or search extract and must be verified against the primary text before the RDR is approved (traceability-matrix §2; task WP19-T01). A citation marked *(VER)* has been verified. None is VER as of this draft.

**Approval roles.**

- **PI**: Martin Kraepelien, acting for the forskningshuvudman under recorded delegation.
- **Operator**: the named platform operator / processor (Q-03).
- **DPO**: the controller's data protection officer, consulted where the RDR changes personal-data processing.

**Open questions (Q-nn).** These are defined in `implementation-plan.md` §15. An RDR whose decision depends on an unanswered Q states the default it assumes.

---

## Index

| ID | Title | Status | Gate needed by |
|---|---|---|---|
| RDR-01 | Sponsor MDR qualification of the intervention, and the stop condition | proposed | G2 |
| RDR-02 | The study system has its own intended purpose; Egenvård and journalsystem stay out of the study path | proposed | G2 |
| RDR-03 | Protocol-scheduled delivery is fixed in advance and independent of responses | proposed | G3 |
| RDR-04 | Inbound SMS: stored, reviewed by humans, one static receipt | proposed | G3 |
| RDR-05 | Clinician feedback: click-to-send, neutral SMS plus read link, protocol-calendar worklist | proposed | G3 |
| RDR-06 | Participant-facing display: factual position text only | proposed | G3 |
| RDR-07 | No AI with study data | proposed | G3 |
| RDR-08 | Outcome instruments are captured raw; no scores or labels | proposed | G2 |
| RDR-09 | Non-response: no automated reminders; human-confirmed, protocol-fixed re-sends | proposed | G3 |
| RDR-10 | Safety review queue: complete, content-blind, time-ordered; coded safety records | proposed | G3 |
| RDR-11 | Research record vs patient journal; journal module off | proposed | G3 (legal opinion) |
| RDR-12 | Recruitment, information, identity assurance and consent | proposed | G2 |
| RDR-13 | Participants aged 16–17 | proposed | G2 |
| RDR-14 | Randomisation is administrative execution of an independent list | proposed | G5 |
| RDR-15 | Withdrawal, STOPP and data-subject requests | proposed | G3 |
| RDR-16 | Sleep content: education only, no sleep-parameter computation | proposed | G2 |
| RDR-17 | Personal goal: catalogue choice, static echo, never evaluated | proposed | G2 |
| RDR-18 | Research export, blinding, data locks, retention and archive handover | proposed | G3 / G7 |
| RDR-19 | Database access model: PostgreSQL 18 "A6-lite" | proposed | G3 (spike 2027-02-19) |
| RDR-20 | Primary outcome must be measurable in both arms | proposed | G2 |
| RDR-21 | Hosting, sub-processors, secrecy in outsourcing, backups vs erasure | proposed | G0 / G3 |
| RDR-22 | Accurate description of the system to the ethics review and the funder | proposed | G2 |

---

## RDR-01 — Sponsor MDR qualification of the intervention, and the stop condition

**Status:** proposed · **Owner:** forskningshuvudman (PI signs) · **Sources:** SRC-LAW-08 (EXT), SRC-LAW-09 (EXT), SRC-GUIDE-01 (EXT), SRC-GUIDE-02 (INT), SRC-EGV-02 §Research Instrument Framing, SRC-APP-10, SRC-APP-14 · **Constraints:** RC-01, RC-13, RC-27

**Context.** MDR Art. 2(1) lists "prevention" and "alleviation" of disease as medical purposes (EXT). The grant's title is "Prevention av sjukfrånvaro". The intervention uses "kärnprinciper från KBT-I". The target group has elevated stress and sleep problems, and ISI is a primary outcome (SRC-APP-10, -14, -21). Under Art. 2(12), the intended purpose is set by the manufacturer's label, instructions and promotional statements. Ads, the registry entry and the information texts therefore count. Reportedly, CJEU C-427/24 (2 July 2026, secondary sources only) also looks at the objective function. IUD v2.2 puts the study's qualification on the sponsor and keeps the platform's own qualification separate.

**Options.**

- (a) The sponsor documents no position. Rejected: the authority route of every ethics application depends on the answer. If the intervention is MDSW, the RCT is an MDR Art. 82 investigation needing tillstånd under lag (2021:600) via Läkemedelsverket, and etikprövningslagen 4 a § excludes it from the ordinary route (EXT).
- (b) The system operator qualifies the intervention. Rejected: the intended purpose is set by whoever defines and presents the intervention, which is the sponsor (MDR Art. 2(12), EXT). The operator doing it would also contradict the platform-vs-sponsor split the study system adopts from Egenvård IUD v2.2.
- (c) **The sponsor writes and signs a qualification memo before the first ethics application that describes the system in use.** Claude Code drafts a template.

**Decision.** (c). WP19 delivers the memo template `sponsor-mdr-qualification-memo.md`. It contains:

1. The intended-purpose answers Läkemedelsverket asks for (SRC-GUIDE-02 #3): for what, on whom, by whom, how, in which situations, and with which limitations.
2. An MDCG 2019-11 rev.1 decision walk, function by function. The functions are: fixed-schedule SMS; login-free checklist storage; clinician-authored messages; questionnaire storage; human-confirmed eligibility with a bare sum; administrative randomisation. Each step is argued against each Art. 2(1) indent.
3. A truthful framing that matches the grant, protocol and registry: support for recovery and sleep habits in working young adults (Recital 19 lifestyle/well-being, EXT). The memo must not rename the purpose in participant copy while the protocol says otherwise (judge J1, D6).
4. A claims audit of ads, registry text and information texts.
5. The conclusion, signed and dated.

An optional informal letter to Läkemedelsverket may follow, adapting `docs/correspondence/lakemedelsverket-mdr-guidance-request.md` and fixing its HSLF-FS 2021:52 → 2021:32 citation (BL-29).

**Stop condition (RC-27).** If the memo concludes the intervention is MDSW, no study feature may merge until the plan is re-baselined. The re-baselined plan would add: the Art. 82 / lag 2021:600 tillstånd route; a clinical investigation plan; ISO 14155 practice; MDR Annex XV documentation; device identification (release + tag); AE/SAE classification; and no in-house exemption, because Klara Psykiatri will maintain the system after the project (MDCG 2023-1, EXT). The timeline impact is estimated at 3–6 months (unverified).

**Reasoning.** The platform's non-device position (RDR-02) only holds if the platform performs no medical-purpose function of its own. What the intervention is remains the sponsor's question. A signed memo turns an implicit assumption into a recorded decision with an owner.

**Invariants.** The traceability guard refuses `implemented` on any REQ in areas ENR, CON, SCH, INT, FBK, SAF or ASM while RDR-01 is not `approved` with a "not MDSW" conclusion. The memo's hash is recorded on each `EthicsApproval` row (REQ-GOV-003).

**Not built.** No device-grade QMS track (unless the stop condition fires).

**Docs.** New: `sponsor-mdr-qualification-memo.md` (template, then a signed copy under `evidence/source-documents/`). The study system's `intended-purpose-statement.md` cites it.

**Revisit if:** the intended purpose, claims, target group or functions change; Läkemedelsverket replies to a qualification question; MDCG guidance changes.

---

## RDR-02 — The study system has its own intended purpose; Egenvård and journalsystem stay out of the study path

**Status:** proposed · **Owner:** operator + PI · **Sources:** SRC-EGV-01, SRC-EGV-02 (adopted as donor baseline), SRC-GUIDE-01 (EXT), SRC-GUIDE-02 (INT) · **Constraints:** RC-01–RC-12, RC-25 · **ADR:** `adr/2026-12-10-study-system-architecture.md`

**Context.** The study needs these functions:

- protocol schedules;
- a feedback read link;
- an inbound-message review queue;
- randomisation;
- a research export;
- a public interest page.

On 2026-12-10, after the broad architecture review, the owner chose a separate, purpose-built study system over extending Egenvård.

**Decision.**

1. **Own intended purpose.** The study system's intended purpose is delivery, storage and audit of data for the studies under Afa Dnr 20260248. This is recorded in `intended-purpose-statement.md` (v0.1 draft; approved before G2). Egenvård's intended-use declaration v2.2 is **not** amended. Neither Egenvård nor journalsystem runs in the study path; they donate code and documents (plan §10).
2. **Scope-limited system.** The study system contains no function outside the study's scope:
   - no journal;
   - no meetings;
   - no branching;
   - no AI;
   - no progress displays;
   - no Patientregistret;
   - no integration APIs.

   A route-inventory test lists every route with its capability. A dependency deny-list test rejects AI SDKs, analytics, Next.js and Prisma (REQ-STU-004, REQ-MDR-003).
3. **MDCG 2019-11 rev.1 walk per function** in the intended-purpose statement. Each function is argued at step 3 as storage, communication or simple search of individual raw data. Läkemedelsverket's comment is relied on here: showing individual answers "utan att på något sätt behandla denna data" can be decisive (SRC-GUIDE-02). Where a function computes something, the computation is about delivery or administration, never about health:
   - time arithmetic for schedules;
   - CONSORT counts;
   - a bare eligibility sum shown to one reviewer (RDR-08).
4. **Honest limit.** A system built to deliver one sponsor's intervention cannot claim to be a neutral, general-purpose courier. Läkemedelsverket notes that context can qualify a data-collection tool (SRC-GUIDE-02 #3). The study system's non-device position therefore rests on two things together: its own functions (point 3), and the sponsor's qualification of the intervention (RDR-01). If the intervention is MDSW, the study system is very likely part of the investigational device, and the RDR-01 stop condition applies.
5. **Adopted constraints.** The study system adopts Egenvård's MDR boundary rules by reference as its own design constraints (RC-01 … RC-12). They are enforced by the invariant tests in WP00, WP06 and WP12.

**Options rejected** (see the ADR for the full set, including other languages):

- extending Egenvård in place;
- a journalsystem fork;
- a REDCap hybrid;
- an Egenvård shell plus a Go service.

**Invariants.**

- Route-inventory test.
- Dependency deny-list.
- Import rules: participant templates never import scoring code; worker and queue code never read answer values. This is proven at database level by `pg_depend` (I-05).

**Docs.** `intended-purpose-statement.md` (new); system description v1.0 / v2.0; DPA annex; DPIA input. Egenvård's own documents are unchanged.

**Revisit if:** any function is added; the controller asks to host other studies on the instance; the sponsor's memo concludes MDSW.

---

## RDR-03 — Protocol-scheduled delivery is fixed in advance and independent of responses

**Status:** proposed · **Owner:** operator + PI · **Sources:** SRC-APP-15, SRC-APP-18, SRC-EGV-02 §Clinical Responsibility · **Constraints:** RC-03, RC-07, RC-24, RC-26

**Context.** The adopted boundary (RC-03, from Egenvård IUD v2.2) forbids "alerts, reminders, or recommendations based on recipient interactions or unanswered materials". The protocol needs daily reminders for 28 days, timepoint invitations and a wait-list crossover.

**Decision.**

1. Each participant's delivery plan is **materialised in full when it is activated**, in one transaction, with one audit row listing the schedule IDs. Activation happens:
   - pilot: at the human enrolment action;
   - intervention arm: at allocation;
   - wait-list: also at allocation, with a fixed crossover start date (R + T1 window close + 1).
2. **No code path creates, cancels or changes a schedule because of a response, a non-response or an interaction.** Only three things may change a plan:
   - (a) a send-time change the participant asks for, which rewrites pending rows from the next local day and is audited;
   - (b) withdrawal or pause (RDR-15);
   - (c) a clinician's recorded hold or postponement of a crossover for safety reasons, which also creates a protocol deviation.
3. Crossover is time-based and never depends on whether T1 was completed.
4. Times are computed with IANA zone rules for Europe/Stockholm, never by adding 24 hours in UTC. There is a co-designed send window and a hard quiet window that applies to every purpose, including retries, recovery and manual re-sends. Each row has a `notAfter`. A row that misses its window becomes `missed_window` with a system deviation; it is never caught up later.
5. **Dispatch is at-most-once by default.**
   - The link token is derived from the outbox row (HMAC), so a resend carries the same link and only its hash is stored.
   - A timeout or 5xx sets the row to `uncertain`. Reconciliation runs in this order: delivery report by dispatch id → 46elks history by recipient and time window → operator queue.
   - At most one resend inside the window, and only when non-acceptance is positively established.
   - Token-bearing and feedback SMS are sent with `dontlog=message`.
   - A row not sent by `valid_until` becomes `missed` plus a deviation.

**MDR reasoning.** Under MDCG step 3, sending a message prepared in advance on a calendar is communication. The plan exists in full before any response, which is the evidence of response-independence. The plan is the sponsor's protocol executed mechanically. This follows the reasoning Egenvård's IUD v2.2 applies to rules fixed in advance.

**Invariants.**

- Static test: the scheduling and dispatch modules import nothing that reads `FormResponse` values or `Interaction` rows.
- Integration test: submitting or not submitting changes no `SmsSchedule` row.
- DST suite for every transition date 2027–2029: 2027-03-28, 2027-10-31, 2028-03-26, 2028-10-29, 2029-03-25, 2029-10-28.
- 400-day time-travel run with at least 160 synthetic participants in staging.

**Not built.** No adaptive timing. No "catch-up" sends. No reminders conditional on non-response (see RDR-09).

**Docs.** Intended-purpose statement § "Protocol-scheduled delivery". DPIA input: per-purpose token validity.

**Revisit if:** the protocol wants adaptive or conditional delivery. That would be a new MDR question.

---

## RDR-04 — Inbound SMS: stored, reviewed by humans, one static receipt

**Status:** proposed · **Owner:** PI + operator · **Sources:** SRC-APP-06, SRC-APP-15 · **Constraints:** RC-03, RC-10, RC-22 · **Baseline:** BL-13

**Context.** Today every inbound SMS other than STOPP is discarded (BL-13). Participants will reply to reminders and feedback, and some replies may express distress. A participant who only ever replies by SMS never sees crisis information shown on web pages.

**Options.**

- (a) Keep discarding. Rejected: it is a safety defect.
- (b) Store and review, with no acknowledgement. Rejected as the default, because a night-time message gets no cue that nobody reads it in real time.
- (c) Store, put in the review queue, and send one static receipt.
- (d) Content-dependent auto-replies. Rejected: that is triage, which is interpretation.

**Decision.** (c).

- Every non-STOPP inbound SMS is stored encrypted. It is matched to **all** participants with that phone hash, audited, and turned into a review item (RDR-10).
- One fixed receipt text goes out at most once per participant per 24 hours, inside the send window: "Ditt meddelande läses av studiepersonal vardagar. Vid akut läge ring 112, sjukvårdsrådgivning 1177, Självmordslinjen 90101." The numbers must be verified before freeze.
- The receipt text is part of the frozen, ethics-approved release.
- **Fallback** if the PI or the ethics decision rejects the receipt: crisis information appears only in the information texts, the welcome page and every page footer.

**MDR reasoning.** The receipt does not depend on the message's content. It is a transactional acknowledgement, like the STOPP confirmation that the donor platform's IUD v2.2 already accepts. It does not interpret, prioritise or recommend.

**Invariants.**

- The receipt's text is a constant from the release.
- A test proves that the receipt's content and sending are identical for any inbound body.
- The 24-hour cap is enforced per participant.

**Not built.** Keyword scanning, sentiment, priority or flags on inbound text.

**Docs.** Intended-purpose statement, alongside the STOPP confirmation. DPIA input: inbound bodies are retained by 46elks (RDR-21 point 8).

**Revisit if:** the pilot shows a different reply pattern; the ethics decision says otherwise.

---

## RDR-05 — Clinician feedback: click-to-send, neutral SMS plus read link, protocol-calendar worklist

**Status:** proposed · **Owner:** PI + operator · **Sources:** SRC-APP-15, SRC-EGV-02 §Veckoöversikt (constraints 1–7), SRC-EGV-08 §10.2, SRC-EGV-07 §4.2.4 · **Constraints:** RC-06, RC-07, RC-10 · **Baseline:** BL-24

**Context.** The protocol has a clinician give personal feedback "via SMS två gånger i veckan". Personal feedback about sleep and recovery is health information. Sending it as an SMS body conflicts with ToS §10.2 and DPA §4.2.4, puts the content on lock screens (shared or employer phones), and keeps it at 46elks for up to 90 days (DPIA R13).

**Decision.**

1. Every message is a deliberate click-to-send by a named study clinician who holds `feedback.send` and whose legitimation is recorded.
2. The participant receives a fixed neutral SMS: "Du har ett nytt meddelande från studien: <länk>". The link is a message-only token, valid 14–30 days, with no material access. The read page shows the message and the crisis block, and records when it was first opened. This replaces the Veckoöversikt constraint 6 of the donor pattern ("No material access token is attached"). The intended-purpose statement records the message-only read token.
3. **Composer.** Rebuilt in the study system's staff web from the Egenvård Veckoöversikt pattern (`src/components/admin/weekly-review-panel.tsx`, concept only). It shows the participant's raw ticks, questionnaires and inbound messages since the last sent feedback, with no totals, percentages or trends. An optional phrase bank, approved by the PI and frozen in the release, can be inserted by hand. Nothing is filled in from responses.
4. **Arm guard.** Message kind `study_feedback` is refused (409, audited) unless the participant is in an active programme phase. Kind `study_admin` is allowed in all arms. It needs a category (scheduling / technical / safety), never carries intervention content, and is exported with its category.
5. **Worklist.** Built only from the protocol's feedback calendar (two slots per week, e.g. days 4, 7, 11, 14, 18, 21, 25, 28; Q-13) and the clinicians' own sends. Nothing on it depends on what participants answered.
6. **Fidelity record.** Sent, delivered and first-read timestamps, length and SHA-256 are kept, with no text in analysis exports. A restricted content export is available to PI-designated fidelity raters.
7. **Pilot criterion.** If fewer than 50% of feedback messages are opened in the pilot, plain-text SMS may be considered. That needs a new RDR plus ToS/DPA/DPIA amendments and a written content rule.

**MDR reasoning.** This is human-authored communication with no algorithmic drafting (RDR-07). The worklist is a calendar, which is administrative. This is the existing Veckoöversikt pattern, with the SMS body replaced by a link.

**Invariants.**

- No feedback text appears in any `SmsSchedule` row or 46elks payload (test).
- Consent, arm, phase and withdrawal are checked before the row is created (fixes BL-24).
- No AI SDK in the dependency tree (deny-list test).
- The worker role cannot insert feedback (I-11).

**Not built.** Scheduled, batched or templated-from-responses feedback. AI drafting. A reply box on the read page (replies go by SMS to RDR-04).

**Docs.** Intended-purpose statement; DPA annex; DPIA input.

**Revisit if:** the pilot read-rate criterion is met; the protocol changes the cadence.

---

## RDR-06 — Participant-facing display: factual position text only

**Status:** proposed · **Owner:** operator · **Sources:** SRC-EGV-01, SRC-EGV-02 §Veckoöversikt 1 and 3, SRC-APP-05 · **Constraints:** RC-02, RC-08, RC-09 · **Baseline:** BL-22, BL-38

**Decision.**

1. Participant-facing dynamic text is limited to factual position: "Dag 5 av 28", "Formulär 2 av 4".
2. No progress component exists. Egenvård's `GroupProgressBar` and bundle percentage are never ported.
3. None of the following appear: streaks, counts of completed days, adherence percentages, badges, scores, trend words, or praise conditioned on responses.
4. The application wants the intervention to be "motiverande" (SRC-APP-05). This is met with **static, uniform** encouraging copy that is identical for every participant, regardless of what they did. Such copy needs PI approval and must be allowed by materialguide-sv v1.2, which resolves the tension with materialguide-ai §4 rule 6 for research instances.
5. **Terminology lint.** Covers content, SMS templates and the study i18n namespace, and also checks Swedish diacritics.
   - Banned in platform-authored copy: behandling, terapi, terapeut, patient, diagnos, effect or cure claims, and words implying progress or improvement.
   - Exemption list: EPM-approved information and consent texts, which must truthfully describe purpose, methods and risks under EPL 16 § (EXT), and licensed instrument wording.
6. Care-framed wording such as Egenvård's "skickats till din behandlare" (BL-38) is never ported.

**Reasoning.** Showing a participant aggregates of their own data is the CLAUDE.md MDR trigger. A factual position in a fixed schedule is not an aggregate of responses.

**Invariants.**

- A tripwire word list is checked in participant components, scheduler and queue code, with an allowlist.
- An import test: participant components never import scoring or group-progress modules.

**Not built.** Any gamification.

**Docs.** Intended-purpose statement; content rules (adapted from Egenvård materialguide-sv). Egenvård's own `GroupProgressBar` remains an open item for Egenvård's IUD annual review (BL-22), outside this plan.

---

## RDR-07 — No AI with study data

**Status:** proposed · **Owner:** operator · **Sources:** SRC-EGV-02 §AI-assisted drafting, SRC-EGV-03, SRC-LAW-10 (EXT) · **Constraints:** RC-06, RC-28 · **Baseline:** BL-24

**Decision.**

- The study system contains no AI feature.
- No LLM SDK appears in the dependency tree (deny-list test).
- No AI-provider environment variables exist; startup validation fails if any `MISTRAL_*`, `OPENAI_*`, `ANTHROPIC_*` or similar variable is present.
- No study data is sent to any AI service.
- Egenvård's Veckoöversikt AI feature is not ported.

**Reasoning.**

- The agent is forbidden by its own instructions from advising on sleep (`docs/regulatory/ai-agent-instructions-v1.md`), so it cannot help with this feedback anyway.
- Enabling it would add a sub-processor, information-text duties and AI Act Art. 50 analysis.
- The Art. 2(6) research exemption is assumed not to apply, because the system outlives the project (EXT).
- The AI memo's open legal items are unresolved.

**Invariants.** Dependency deny-list test; environment test.

**Revisit if:** the sponsor wants AI drafting. That needs a new RDR, an ethics amendment, an information-text change, a sub-processor entry and an Art. 50 analysis.

---

## RDR-08 — Outcome instruments are captured raw; no scores or labels

**Status:** proposed · **Owner:** PI + operator · **Sources:** SRC-GUIDE-02 (INT), SRC-EGV-02 §Subscale Scoring, SRC-EGV-04 §2, SRC-APP-04, SRC-APP-21 · **Constraints:** RC-04 · **Baseline:** BL-20, BL-29

**Context.** Egenvård IUD v2.2 (the donor baseline) permits mechanical summation with published ranges. The material guides forbid standardised instruments. Läkemedelsverket's reply says processing and presenting data to support a clinician's decision "räcker ofta". It also says that showing individual answers without processing them can be decisive for *not* being a device (SRC-GUIDE-02).

**Decision.**

1. Study instruments, from T0 to T4, are defined in code as `captureOnly`:
   - verbatim licensed Swedish wording supplied by the PI;
   - instrument code, version and licence reference;
   - stable item codes and option codes;
   - explicit option scores (PSS-10 items 4, 5, 7 and 8 reverse-keyed), frozen into the material version and the response snapshot so that the offline analysis can reproduce scoring.
2. **No total, subscale, label, range, threshold or colour is shown anywhere**, including clinician views, for these instruments. Scoring happens offline, from the codebook.
3. **One exception.** If the approved protocol has an instrument cut-off as an inclusion criterion (Q-07), the eligibility reviewer alone sees a bare mechanical sum. It comes from the single tested scoring module (port of journalsystem `scoreValue`/`scoreResponses`; never `matchRange`/`getScoreLabel`) and is shown with no label and no comparison to the cut-off. The reviewer records the decision per criterion (RDR-12).
4. The study system's content rules (adapted from Egenvård materialguide-sv) and its intended-purpose statement allow research outcome instruments as raw items with no platform scoring. This removes the contradiction that exists in Egenvård's documents (BL-29).

**Invariants.**

- Characterisation tests for reverse keying.
- An import test: no study route or participant component imports a label or range function.
- A snapshot test: no instrument view renders a number derived from more than one item, except the eligibility view.

**Not built.** Severity labels, longitudinal score displays, score-based alerts.

**Revisit if:** the protocol needs clinician-visible scores (new MDR question).

---

## RDR-09 — Non-response: no automated reminders; human-confirmed, protocol-fixed re-sends

**Status:** proposed · **Owner:** PI + operator · **Sources:** SRC-EGV-02 §Clinical Responsibility and §Unanswered Material Reporting, SRC-GUIDE-05 (EXT) · **Constraints:** RC-03, RC-24

**Context.** Follow-up completion drives trial validity, since about 20% missing data is planned for (SRC-APP-19). Automated reminders for unanswered questionnaires are exactly what the adopted boundary forbids (RC-03, from Egenvård IUD v2.2). The donor platform's earlier correspondence with Läkemedelsverket also asserted "no automated follow-up".

**Decision.**

1. Every timepoint invite goes once, at window opening, as part of the fixed plan (RDR-03).
2. The coordinator sees an **arm-masked**, uncapped, factual list of open windows with no submission. This follows the donor platform's assessed "Unanswered Material Reporting" pattern.
3. Re-sends are **protocol-fixed**: the same rule in both arms, e.g. window day +3 and +6, at most two per timepoint (Q-12). Each is a human-confirmed batch, with a `ContactAttempt` row and an audit row per participant.
4. Phone follow-up follows the protocol (e.g. at T4) and is recorded as a `ContactAttempt`.
5. **Contingency RDR-09b** (drafted, not proposed). Content-independent, arm-identical automated reminders. Activated only if pilot or early-RCT completion falls below the threshold pre-specified in the SAP, and only after: a new RDR approval, an amendment to the intended-purpose statement with a fresh MDCG walk, and an ethics amendment.

**Reasoning.** A human decision per batch keeps the platform from "generating reminders based on unanswered materials". Arm-masking stops follow-up effort from differing by arm (CONSORT bias).

**Invariants.** Coordinator lists never show the arm (test). Re-send requires an explicit confirm action (test).

**Not built.** Automated reminder jobs.

---

## RDR-10 — Safety review queue: complete, content-blind, time-ordered; coded safety records

**Status:** proposed · **Owner:** PI · **Sources:** SRC-APP-06, SRC-EGV-02 §Boundaries ("NOT a patient or participant monitoring system"), SRC-GUIDE-02 · **Constraints:** RC-01, RC-03, RC-04, RC-22 · **Baseline:** BL-23

**Context.** The application commits to a clinician monitoring participants' data continuously, with a routine to catch and refer serious deterioration. The platform must not become a monitoring device. The current unread queue silently drops items beyond 50 (BL-23).

**Decision.**

1. **Review items.** A review item is created in the same transaction as each of the following, in both arms:
   - every assessment submission;
   - every inbound SMS;
   - every withdrawal note;
   - one item per participant per course week for daily checklists.
2. **Queue.** Strictly oldest-first, uncapped, paginated, team-wide, with a true total.
   - Visible metadata: item type, study code, first name, phase/day, age of the item.
   - No values, totals, labels, colours, keywords, sentiment, or sort or filter by content. Identical in all arms.
   - An item leaves the queue only when a named reviewer marks it reviewed, which writes an audit row.
3. **SLA monitor.** A content-blind `safety_queue_sla` monitor counts items older than the SOP limit per type: proposed one working day for inbound messages, two for assessments. Daily-checklist weeks are not SLA items, to avoid burying inbound messages under routine ticks. It notifies the clinician team with **counts only**.
4. **Platform data.** The platform collects no suicide or self-harm items. Acute-risk exclusion is assessed by a clinician in the oral information call (RDR-12). Crisis information is a versioned text in every page footer, the information sheet, the consent page and the inbound receipt (RDR-04).
5. **Coded records.** Clinicians enter coded `SafetyContact`, `ReferralRecord` and `HarmRecord` rows. They hold:
   - kind, date, destination category;
   - participant informed; disclosure consent (given / declined / emergency / n.a.);
   - journaled by care provider, plus external reference;
   - seriousness, relatedness by clinician judgement, action, outcome.

   They hold **no clinical free text**. Narrative belongs in the care provider's journal (RDR-11). A referral never implies withdrawal, so the participant stays in the ITT population.
6. **Safety SOP.** Signed by the PI; a G3 gate item. It covers the definition of "allvarlig psykisk försämring", the SLA, a deputy rota, escalation, the emergency route, the duty to report concern about a child under 18 to social services (orosanmälan; SoL provision EXT), study-level pause and stop rules, and the recorded decision on whether a DMC or safety committee is needed.

**MDR reasoning.** The platform guarantees that humans see all raw data. It judges nothing, ranks nothing and alerts on nothing that depends on content. The SLA concerns workload, not health. The intended-purpose statement says this explicitly: "the system supports a human review routine; it does not monitor participants."

**Invariants.**

- Exactly one review item per source event (test).
- The queue count equals the database count (test).
- No sort or filter parameter accepts content fields (test).
- The SLA payload carries counts only (test).

**Not built.** Risk flags, thresholds, deterioration scores, prioritisation.

---

## RDR-11 — Research record vs patient journal; journal module off

**Status:** proposed — **blocked on a legal opinion (Q-08), required before G3** · **Owner:** forskningshuvudman · **Sources:** SRC-LAW-07 (EXT), SRC-LAW-04 (EXT), SRC-EGV-02 §Meeting Documentation · **Constraints:** RC-11, RC-17, RC-19

**Context.** PDL 3 kap. 1 § requires a journal "vid vård av patienter" (EXT). Prop. 2007/08:126 says PDL governs research integrated with care (EXT). No authoritative source settles whether a licensed clinician's twice-weekly feedback or a referral in a research study is hälso- och sjukvård.

**Default decision, pending the opinion.**

- Routine protocol activity is a research record in the study system. That covers checklist feedback, questionnaire review and administrative contact.
- Any individual clinical assessment or referral is documented by the clinician's vårdgivare in **its own** ordinary journal system. The study keeps only a coded reference (RDR-10).
- The study system has no journal module (RDR-02), so research and care records never mix on the instance.
- The clinicians' employer and the capacity they act in (research staff for the forskningshuvudman, or care staff of a vårdgivare) are fixed in writing (Q-08).

**Reasoning.** Keeping the research record and the care journal apart respects the secrecy boundary between care and research activities (SOU 2023:76, EXT). It also avoids 10-year PDL retention attaching to research data that the archive rules govern instead (RC-19).

**Revisit when:** the legal opinion arrives. If it says routine feedback is care, a new RDR decides between documenting in the vårdgivare's journal and enabling the journal module, with spärr, aktivt val and break-glass fixed first (BL-28).

---

## RDR-12 — Recruitment, information, identity assurance and consent

**Status:** proposed · **Owner:** PI · **Sources:** SRC-APP-02, SRC-APP-20, SRC-LAW-01 16–17 §§ (EXT), SRC-GUIDE-03 (EXT), SRC-LAW-02 Art. 5(1)(c), 13 · **Constraints:** RC-14, RC-15, RC-17, RC-23 · **Baseline:** BL-21, BL-30

**Decision.** A human-mediated funnel with a minimal public surface.

1. **Entry.**
   - Pilot: staff enter prospects from industry and social-partner channels. There is no public form.
   - RCT: adds one static interest page on a neutral host. It has no third-party scripts, pixels or non-essential cookies; a coarse channel code (never an employer name); and an Art. 13 notice stating Art. 6(1)(e) + 9(2)(j) + 89(1) as the legal basis, not consent.
   - The page **sends no SMS**, which closes the SMS-pumping and harassment vector.
   - Abuse controls: honeypot, minimum fill time, Postgres-backed rate limit on the trusted source IP, +46 7x numbers only, phone-hash dedupe, generic responses.
2. **Pre-consent data.** First name, mobile number, encrypted date of birth (needed to resolve the 16, 18 and 25 boundaries), "works in retail" yes/no, channel code. **No health questions before consent.**
3. **Oral information.** A PI-delegated researcher phones that number and gives oral information from the approved script (`OralInformationRecord` with text versions). The call also covers non-health eligibility (age, retail work) and the clinician-assessed acute-risk exclusion, recorded only as include/exclude. For 16–17-year-olds the call includes the maturity assessment (RDR-13).
4. **Consent.**
   - A single-use consent link, valid 7 days, goes by SMS to the called number.
   - The page shows the exact EPM-approved information text: layered summary plus full text, with a youth version for 16–17, and their hashes.
   - Each scope has its own explicit tick: participation; SMS contact up to 12 months; questionnaires; optional interview. Then an affirmative "Jag samtycker".
   - Grants and refusals are written to an append-only `ResearchConsent`. It stores: ethics approval id, protocol version id, text ids and hashes, registry id (RCT), `identityMethod = oral_call_plus_sms_token`, age at consent, maturity assessment reference, trusted IP and user agent.
   - `Patient` and `StudyParticipant` are created in the consent transaction. Nobody who has not consented has a participant record.
5. **Screening and baseline** happen after consent. Eligibility is decided by a delegated clinician or the PI, per criterion, with reason codes. The only computation shown is the RDR-08 exception. Screen failures become "excluded after consent", with minimal CONSORT fields.
6. **Identity assurance.** The call plus an SMS link to the same number confirms that the right person consented (SRC-GUIDE-03, EXT). BankID via Idura is the documented fallback if the ethics decision demands stronger identity, at about 4–6 weeks of work. Idura would first need registering as a sub-processor. No personnummer is collected unless register linkage is added (Q-06).
7. **Gates in code.** No prospect, consent invitation, consent or participant can be created unless the sub-study is open for enrolment with a PI-verified ethics approval that covers the shown texts. For the RCT, a registry id is also required. Opening enrolment needs two people.
8. **Data from people who do not join.** Coded CONSORT counts are kept. Identifying data are removed only under a recorded gallringsbeslut (RDR-18).
9. **Social-media recruitment** (DPIA item). No health-interest targeting. Under DSA Art. 28(2), profiling-based ads to minors are not allowed (EXT), so ads aimed at 16–17-year-olds must not use profiling. Any use of ad-platform audience tools gets a joint-controllership assessment.

**MDR.** The intended-purpose statement says the system "hosts sponsor-configured recruitment, information and consent forms; recruitment and consent remain the sponsor's acts".

**Invariants.**

- Gate tests for every creation path.
- An append-only trigger on `research_consents`.
- A test that no health item can be stored before a consent row exists.

**Not built.** OTP from a public form. Automated eligibility verdicts. Pre-consent screening questionnaires (allowed only if the ethics decision explicitly approves a pre-consent screening step with its own information).

---

## RDR-13 — Participants aged 16–17

**Status:** proposed · **Owner:** PI · **Sources:** SRC-LAW-01 18 § (EXT; wording changes with SFS 2026:1229 from 2027-07-01), SRC-GUIDE-03 (EXT) · **Constraints:** RC-16 · **Baseline:** BL-30

**Decision.**

1. Age is computed from date of birth at consent and at any re-consent.
   - Under 16: excluded.
   - 26 or older: excluded.
2. A 16–17-year-old consents alone when a **PI-delegated researcher** has assessed and documented that they understand what the research means for them. The `MaturityAssessment` row records assessor, date, method, outcome, basis and ethics approval id. Only someone with a recorded delegation may make it.
3. 16–17-year-olds judged not mature enough are **excluded** by default. A guardian path ("vårdnadshavarna" inform and consent) is built only if the ethics decision requires it. It would port journalsystem `require-dual-guardian.ts` behind `EthicsApproval.minorConsentRule`. The care-law under-16 rule and the FB 6:13 logic are not used.
4. Guardians are not contacted by default. Some studies should not inform guardians, to protect the young person's autonomy (SRC-GUIDE-03, EXT). The ethics decision governs.
5. The youth information text is EPM-approved. It explains withdrawal, what STOPP does, and the staff's duty to report concern for a child (RDR-10).
6. `isMinor` is recomputed daily as participants turn 18 (port of journalsystem `scripts/recompute-isminor.ts`, decrypting date of birth).
7. The text of 18 § in force on each sub-study's application date is recorded on `EthicsApproval.lawVersion`. Before the RCT application, the text is re-verified against SFS 2026:1229.

**Revisit when:** each ethics decision arrives.

---

## RDR-14 — Randomisation is administrative execution of an independent list

**Status:** proposed · **Owner:** PI + independent statistician · **Sources:** SRC-APP-18, SRC-GUIDE-05 items 17a, 17b, 18, 19 (EXT), SRC-GUIDE-07 item 22 (EXT) · **Constraints:** RC-24

**Decision.**

1. Allocation is 1:1 by stratified permuted blocks with randomly varying sizes (2/4/6 or 4/6). The statistician sets the strata (default self-reported gender, small categories merged; optional age band 16–19 / 20–25; at most 4 strata) and supplies at least twice the expected slots per stratum (Q-11).
2. An **independent statistician** with no enrolment, feedback or follow-up role generates the list offline with a documented script and seed. Before upload, its SHA-256 is placed in the trial master file.
3. The custodian imports the list with `scripts/study/import-allocation-list.ts`, which verifies balance and the hash. Arm codes are encrypted with a dedicated `RANDOMISATION_KEY`, available only to the worker's reveal transaction and never the shared `FIELD_ENCRYPTION_KEY`. Activation needs two people after a staging operational qualification. That qualification uses a test list under a different key, at least 10,000 simulated allocations, a concurrency test and a leakage test.
4. **Reveal.** Allocation runs inside the transaction of the **human eligibility-confirmation action**. It is available only when consent is granted, T0 is complete and the sub-study is open. There is no separate "randomise" button for staff to time. The transaction:
   - takes the lowest unused slot in the stratum;
   - writes an append-only `Allocation` with slot, arm, stratum, list hash, protocol version and app git SHA;
   - materialises the plans (RDR-03);
   - queues a frozen arm-specific allocation notice inside the send window;
   - writes a fail-closed audit row.
5. No API lists or decrypts unused slots. A trigger makes used slots immutable. Allocations are never deleted and there is no re-randomisation; errors become deviations under ITT. An exhausted stratum fails closed.
6. The statistician reconciles slots against allocations monthly and at each lock.
7. The pilot is single-arm and unrandomised. Pilot participants are excluded from the RCT by phone hash.

**MDR reasoning.** The platform executes a sponsor-generated list on demographic strata, with no health data involved. This is administration, like a sealed envelope. The intended-purpose statement records it.

**Residual risk.** An operator with root access and the environment could decrypt the list. This goes in the risk file and the DPIA; the statistician's reconciliation is the detective control.

---

## RDR-15 — Withdrawal, STOPP and data-subject requests

**Status:** proposed · **Owner:** PI + DPO · **Sources:** SRC-APP-02, SRC-LAW-01 19 § (EXT), SRC-LAW-02 Art. 15, 17(3)(d), 20, 21(6) (EXT), SRC-LAW-05 (EXT) · **Constraints:** RC-15, RC-17, RC-19 · **Baseline:** BL-14, BL-15

**Decision.**

1. **One service**, `withdrawParticipant(participantId, scope, channel, actor)`. It is idempotent and runs in one transaction with a fail-closed audit row. It:
   - records the withdrawal and the phase transition;
   - cancels **pending and sending** schedules in scope;
   - revokes every live token in scope;
   - cancels plans and open timepoints;
   - blocks feedback;
   - stores the counts of what it cancelled, as evidence of immediate effect.
2. **Scopes.**
   - `leave_study`: the EPL 19 § withdrawal; no further contact or collection.
   - `pause_program_sms`: stops the remaining daily SMS and feedback but keeps the questionnaires. Offered on the self-service page and by staff only.
3. **Channels.**
   - SMS STOPP. Matching is tolerant: trim, case-fold, strip punctuation, first word "stopp"/"stop". It applies to **every** participant with that phone hash and means `leave_study`, as the information text states. One confirmation SMS follows. Multi-match cases are reviewed by staff.
   - An "Avsluta deltagande" link on every page. No one-time code; no reason asked, at most an optional field marked "frivilligt".
   - Staff-recorded withdrawal, effective from when the participant expressed it.
4. **Data already collected** are kept and used as the information text says (19 §, EXT). The basis remains Art. 6(1)(e), not consent. Prop. 2025/26:260 notes that continued use still needs a GDPR assessment (EXT). Withdrawal day, scope and channel are exported. Lost to follow-up is never a system state.
5. **Data-subject requests** go to a register and are forwarded to the controller within two working days. The Art. 20 export is disabled, because Art. 20 does not cover 6(1)(e) processing. Objection is limited by Art. 21(6) for public-interest research (EXT). Erasure happens only on a recorded controller decision consistent with Art. 17(3)(d) and archive law. It runs through `studyctl erase` (dry-run/apply, needs the decision reference). Erasure destroys the participant's data key (crypto-shredding), so ledger rows and the audit hash chain stay intact but become unreadable. It leaves a tombstone and an audit row. Backups expire under the documented Object Lock period (RDR-21).
6. Re-joining after withdrawal needs new consent and is not allowed by default.

**Invariants.**

- Integration tests prove that after withdrawal no SMS is dispatched, no token validates and no feedback can be sent.
- STOPP variants are covered by a table-driven test.

---

## RDR-16 — Sleep content: education only, no sleep-parameter computation

**Status:** proposed · **Owner:** PI · **Sources:** SRC-APP-14, SRC-GUIDE-01 (EXT) · **Constraints:** RC-01, RC-04

**Decision.**

- CBT-I appears only as static educational principles and as optional binary checklist items, for example "Jag gick upp på min bestämda tid".
- The platform collects **no bed or wake clock times, no sleep diary and no sleep-quality ratings** in the daily checklist. It therefore computes no sleep efficiency, sleep window or time-in-bed prescription.
- Sleep restriction is excluded from all platform content and computation. A clinician may discuss it only in their own feedback, under their professional responsibility.
- ISI at the timepoints is a questionnaire (RDR-08), not a diary.

**Reasoning.** Personalised sleep-parameter calculation is the typical function of CE-marked digital CBT-I products, and would be an MDCG step-3 "action on data" with a medical purpose. This is our analysis; no quoted MDCG example covers it. Excluding it keeps the platform a courier. It is a sponsor trade-off, recorded with its intervention-content cost.

**Invariant.** The checklist schema has no time-of-day or duration fields (test). The tripwire list includes "sömneffektivitet", "sleep efficiency" and "sleep window".

---

## RDR-17 — Personal goal: catalogue choice, static echo, never evaluated

**Status:** proposed · **Owner:** PI · **Sources:** SRC-APP-14 · **Constraints:** RC-02, RC-05

**Decision.**

- The participant picks a goal from a frozen, PI-approved catalogue on the first page of **their own programme**: the intervention arm at start, the wait-list at crossover, never at baseline. This protects the comparator from an intervention element.
- The choice is stored as an option code **inside the encrypted response value**, not in the unencrypted field snapshot.
- It is echoed as a static label in the daily checklist: "Jag gjorde mitt mål idag: {label}".
- No free text.
- It can be changed at the participant's request, at most weekly, with history kept.
- Goal achievement is never evaluated, counted or shown back.

**Reasoning.** The echo is mechanical templating of the participant's own choice. It is neither a recommendation nor an evaluation.

---

## RDR-18 — Research export, blinding, data locks, retention and archive handover

**Status:** proposed · **Owner:** forskningshuvudman + DPO · **Sources:** SRC-APP-03, SRC-APP-21, SRC-LAW-02 Art. 5(1)(e), 89 (EXT), SRC-LAW-04 (EXT), SRC-LAW-05 (EXT), SRC-GUIDE-06 (EXT) · **Constraints:** RC-19, RC-20, RC-22, RC-24 · **Baseline:** BL-16, BL-17, BL-25

**Decision.**

1. **Exports.**
   - Exports run as worker jobs, recorded as `ExportRun` rows with SHA-256, row counts, codebook version, release codes and app SHA.
   - Files are encrypted and delivered to the controller's storage, never by e-mail.
   - Download needs MFA and the role. Unblinded and key-file exports need two people.
2. **Datasets.**
   - Long format, keyed by study code: participants; assessments; daily checklist days; feedback events (no text); inbound metadata; deviations; consent events; coded safety records (restricted); CONSORT counts from one pure, characterisation-tested module.
   - **Calendar dates become day offsets** from randomisation (or consent), plus year-month for season.
   - A codebook is generated from the frozen instrument definitions.
3. **Key file.** Study code ↔ name, phone and date of birth. Exported separately, approved by two people, delivered to the controller and never to the statistician.
4. **Blinded export.** Masks the arm **and** leaves out arm-revealing datasets and variables (daily checklist, feedback events, crossover dates, allocation notices) until the recorded SAP lock.
5. **Adherence.** Adherence and the >70% feasibility measure are computed offline. The platform shows no per-participant percentages.
6. **Locks.** A primary T1 lock and a final lock, each with a lock export and an encrypted, hashed dump. After a lock, corrections are invalidation rows; originals are never edited. A decryption failure aborts the export.
7. **Retention.** The study system has no purge or cleanup job (Egenvård's `enforce-retention` and `cleanup-expired-tokens` are never ported); no app role holds DELETE. Tokens are kept as the adherence denominator. The audit log is kept until handover. Deletion happens only through `RetentionDecision` rows citing a gallringsbeslut, run as a dry-run/apply job.
8. **Archive package** for the forskningshuvudman's archive, in the format agreed by G4 (Q-17). It is delivered **decrypted, in open formats** (CSV/JSON, PDF/A) over a secure channel, so that reading the archive never depends on keys the processor holds. Contents: data, codebook, encrypted dump, audit export, consents with texts, approvals, protocol versions, release manifests, content JSON, source tag, deviation and harm records, validation reports and the regulatory documents at the tag, with a checksum manifest. Then: the controller's written receipt; deletion on written instruction; backups expiring under the documented Object Lock period (RDR-21); a destruction record.
9. **Disclosure requests.** OSL 24:8, TF and Art. 15 requests are handled by the controller's registrator. The processor supplies a per-participant extract only on instruction.
10. **No individual data outside the research team.** No employer, union, reference-group or **funder** role, view or export. Afa Försäkring is owned by the labour-market parties, so the funder sits on the same side of the line as employers and unions. Any group-level output is produced offline with small-cell suppression (n < 5), as defined in the DMP.

---

## RDR-19 — Database access model: PostgreSQL 18 "A6-lite"

**Status:** proposed · **Owner:** operator · **Sources:** SRC-EGV-01 (lesson from Egenvård's inert RLS) · **Constraints:** RC-22, RC-25 · **Do not repeat:** BL-04, BL-05, BL-33

**Context.** Egenvård shows the failure mode. Database-level controls that were never exercised rot unnoticed: RLS was configured but bypassed by a superuser runtime, policy scripts failed silently, and audit TRUNCATE protection was a comment. The study system makes the database enforce the trial's invariants and *proves* it in CI.

**Decision.** Implementation details are in plan §7.5 and §8.3.

1. One LOGIN role per process:
   - `app_public` may only EXECUTE a small set of `pub_*` functions;
   - `app_staff` has capability-scoped grants;
   - `app_worker` has no SELECT on answer-value or free-text tables;
   - `app_export` serves exports.

   The owner role exists only in the migrate container. **No app role has DELETE.**
2. Append-only triggers (UPDATE, DELETE and statement-level TRUNCATE) on audit, consent, state transitions, answers, delivery events, content releases, allocations and withdrawals. A hash-chained audit is written in the same transaction as the action, so it fails closed.
3. Ethics- and registration-gate triggers (I-01, I-02).
4. Allocation only through a SECURITY DEFINER `alloc.assign()` owned by the NOLOGIN `alloc_owner`, with a pinned `search_path` (I-07).
5. Worker-path and review-queue logic as views or `LANGUAGE sql BEGIN ATOMIC` functions owned by the NOLOGIN `queue_owner`, which has no SELECT on answer tables. The "never decides on answer values" property is then provable from `pg_depend`. `EXECUTE format()` is forbidden in that schema (lint).
6. Participant state transitions live in **one TypeScript module**, one transaction per transition. There is no PL/pgSQL state machine: the skill is too scarce for post-project maintenance.
7. Migrations are SQL-first and run with `ON_ERROR_STOP`. There is no ORM `db push`.
8. RLS is not used. The instance is single-tenant, and isolation comes from roles, functions and grants.

**Proof.** Catalogue and privilege tests run in CI against PostgreSQL 18 (pgTAP, or SQL from Vitest). They prove I-01 … I-12. They include a negative test per forbidden access ("permission denied" expected).

**Kill criterion (ADR).** If the privilege spike is not green by 2027-02-19, or Klara Psykiatri cannot maintain the model, the system keeps only constraints, ledgers and privileges. Points 4–5 then fall back to application-level checks, and this RDR is superseded.

---

## RDR-20 — Primary outcome must be measurable in both arms

**Status:** proposed — **sponsor decision (Q-05), required before G2** · **Owner:** PI · **Sources:** SRC-APP-13, SRC-APP-18, SRC-APP-21, SRC-FLOW-01, SRC-GUIDE-05 (EXT), SRC-GUIDE-08 (EXT)

**Context.** The application names "återhämtningsbeteenden, som registreras via SMS-plattformen" as a primary outcome. The daily checklist exists only for participants in a programme, so the wait-list arm has no daily registrations during weeks 1–4. A between-arm contrast on daily registrations is therefore impossible. This affects the scientific-validity part of the ethics review's risk–benefit assessment, and the consistency of protocol, registry and CONSORT reporting.

**Decision (proposed to the PI).**

- The between-arm recovery-behaviour outcome is a questionnaire administered identically in both arms at T0, T1 and T2–T4.
- Daily registrations are process and adherence measures.
- The alternative, measurement-only daily registration for the wait-list, changes the comparator. It is not recommended, and if chosen it must be declared in the ethics application and the registry.
- The SAP defines estimands. The primary is at T1. After crossover, T2–T4 are not randomised contrasts.
- The system exports exposure-timing variables for both arms (days since own programme start).
- An optional wait-list post-programme timepoint (T1b) is supported if the protocol wants it (Q-12).

**System consequence.** The instrument library (WP13) must include the chosen recovery questionnaire before the pilot release freeze.

---

## RDR-21 — Hosting, sub-processors, secrecy in outsourcing, backups vs erasure

**Status:** proposed · **Owner:** controller + operator · **Sources:** SRC-APP-07, SRC-LAW-02 Art. 28, 32, 44 (EXT), SRC-LAW-04 (EXT), SRC-EGV-05 §5.1, SRC-EGV-07 §7.1 · **Constraints:** RC-19, RC-25 · **Baseline:** BL-39, BL-40

**Decision.**

1. **Hosting.** A Swedish-owned IaaS provider in a Swedish data centre, with ISO 27001 and an Art. 28 DPA, named in DPA §7.1 and Art. 30 before G0 closes. Candidates: GleSYS, Binero, City Network, Bahnhof, Safespring. Encrypted base backups and WAL go to a second Swedish/EU provider with S3 Object Lock. No US-headquartered provider in any data path; the Backblaze B2 and Anthropic entries are removed from the ported documents (BL-29).
2. **SMS.** 46elks with an Art. 28 DPA, or the controller's written acceptance of its position (BL-39). An SMS adapter interface allows a vetted second Swedish provider to be switched in as a Kritisk-Studie change.
3. **Secrecy in outsourcing.** The controller documents whether letting a private operator and a hosting company handle OSL 24 kap. 8 § records counts as röjande, and on what ground it does not. eSam guidance applies (EXT). The assessment is backed by contractual confidentiality and technical measures.
4. **Backups vs erasure.** Compliance-mode Object Lock cannot carry out a deletion decision before the lock expires. The lock period, and the statement that erasure takes effect when the backup expires, go into the DPA and the DPIA.
5. **Procurement.** The route under LOU (2016:1145) for the processor and for hosting is the controller's question (Q-03). An R&D exemption is EXT.
6. **Domains.** Participant-facing domains are neutral: no "terapistod", "egenvård", "psykiatri" or "klara" in the hostname. One recruitment/information host and one short SMS-link host.
7. **Keys next to data.** The field-encryption key encryption key (KEK), the HMAC keys and the token key sit in a 0600 environment file on the same VM as the database. Field encryption therefore mainly protects dumps and backups; it does not protect against a compromised VM. The DPIA says so plainly. The backup key is kept off-host.
8. **Inbound SMS at 46elks.** `dontlog=message` keeps outbound text out of 46elks history. Inbound replies, which may contain distress or health information, are probably still stored in the 46elks account history (UNVERIFIED). The DPIA records this, and the information text tells participants not to send sensitive details by SMS.
9. **NIS2.** The controller is likely an in-scope entity under Cybersäkerhetslagen (2025:1506), in force since 2026-01-15 (EXT). Its supply-chain and incident-notification requirements flow down through the DPA annex (Q-27).
10. **Continuity.** The neutral domain and the 46elks number are registered by the controller or the processor, never by a private person. They are kept for at least five years after close, then redirected to a static notice, so old links cannot be hijacked (Q-24).
11. **One instance per controller.** If the pilot and the RCT have different controllers, they run on separate instances that share the phone-HMAC key, so that REQ-ENR-006 still works (Q-02).

---

## RDR-22 — Accurate description of the system to the ethics review and the funder

**Status:** proposed · **Owner:** PI · **Sources:** SRC-APP-22, SRC-APP-23, SRC-APP-24, SRC-LAW-01 16 § (EXT) · **Constraints:** RC-14, RC-26

**Context.** The application describes "färdig och säker it-infrastruktur" developed with Klara Psykiatri, whose stability "interna tester har verifierat" (SRC-APP-22/23). The owner confirmed on 2026-12-10 that this is journalsystem's SMS and form-sending function. The study will instead run on a new, purpose-built system that ports journalsystem's hardened SMS, BankID, backup and operations components as code.

**Decision.**

1. Every system description submitted with an ethics application (`system-description/v1.0`, `v2.0`) describes the system as it actually is: a new study system, which components come from journalsystem, how it was validated, and its data flows and sub-processors.
2. Wording is accurate. Links are random 256-bit values stored only as hashes and carried over TLS; they are not "encrypted links". Participants are pseudonymous to analysts but identifiable to the research team; they are not "anonymous".
3. The PI decides whether the grant terms require Afa Försäkring to be informed of the platform change, and does so before G2 if required (Q-25; grant terms UNVERIFIED). Any such message stays factual and makes no efficacy claim.
4. Klara Psykiatri's post-project role (SRC-APP-24) covers maintaining the **code**. The study data is archived and then deleted (RDR-18).

**Reasoning.** EPL 16 § requires truthful information about methods (EXT). The system description is part of what the ethics review approves, and it is the baseline for later "ändringsansökan needed?" assessments (RC-26).

**Invariant.** The system description is generated from the REQ and RDR set and tagged. Its hash is recorded on the ethics-approval record (REQ-DOC-004).

---

## Approval table

Filled in by the named humans only. One row per RDR approval event.

| RDR | Decision | PI (date) | Operator (date) | DPO consulted (date) | Notes |
|---|---|---|---|---|---|
| — | — | — | — | — | — |

## History

| Date | Version | Change |
|---|---|---|
| 2026-12-09 | 0.1 | RDR-01…RDR-21 drafted, system-agnostic, from the design panel's verdicts |
| 2026-12-10 | 0.2 | Re-based on the separate study system (RDR-02, RDR-19 rewritten; RDR-03, -05, -06, -07, -15, -18, -21 amended); RDR-22 added |
