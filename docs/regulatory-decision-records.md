# Regulatory decision records (RDR) — Afa Dnr 20260248 study system

**Version:** 0.3 (DRAFT — every RDR below is `proposed`; none is approved)
**Date:** 2026-12-10
**Binds to:** `traceability-matrix.md` v0.3 (SRC, RC, BL registers); `docs/regulatory/intended-use-declaration.md` v2.2; `CLAUDE.md`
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

**Status:** proposed · **Owner:** forskningshuvudman (PI signs) · **Sources:** SRC-LAW-08 (EXT), SRC-LAW-09 (EXT), SRC-GUIDE-01 (EXT), SRC-GUIDE-02 (INT), SRC-GUIDE-10 (EXT), SRC-GUIDE-11 (EXT), SRC-EGV-02 §Research Instrument Framing, SRC-APP-06, SRC-APP-10, SRC-APP-14, SRC-APP-21, SRC-FLOW-01 · **Constraints:** RC-01, RC-13, RC-27

**Context.** MDR Art. 2(1) lists "prevention", "monitoring", "treatment" and "alleviation" of disease as medical purposes (EXT). Under Art. 2(12), the intended purpose follows from the manufacturer's label, instructions, promotional material and statements (EXT). CJEU C-427/24 (2 July 2026; secondary sources only, SRC-GUIDE-11) reportedly also looks at what the product objectively does. The sponsor's existing statements point in more than one direction, and the memo must deal with each of them:

- the grant title "Prevention av sjukfrånvaro";
- the application's classification as Ämnesområde "Behandlingsformer och metoder" and Nyckelord "Psykiska sjukdomar och syndrom samt beteendestörningar" (p.2);
- the aims "förebygga att stress utvecklas till sjukfrånvaro", "förebygga stressrelaterad utmattning" and "metodens effekt på sömn" (pp.3–4);
- "kärnprinciper från kognitiv beteendeterapi för insomni" (p.5);
- a target group with "elevated levels of stress and sleep problems" (SRC-FLOW-01);
- ISI as a primary outcome (SRC-APP-21);
- a clinician who "övervakar löpande deltagarnas data" with a routine for "allvarlig psykisk försämring" (SRC-APP-06).

**Options.**

- (a) The sponsor documents no position. Rejected. The authority route of every ethics application depends on the answer: if the intervention is MDSW, the RCT is an MDR Art. 82 investigation needing tillstånd under lag (2021:600) via Läkemedelsverket, and etikprövningslagen 4 a § excludes it from the ordinary route (EXT).
- (b) The system operator qualifies the intervention. Rejected. The intended purpose is set by whoever defines and presents the intervention, which is the sponsor (MDR Art. 2(12), EXT).
- (c) **The sponsor writes and signs a qualification memo.** A preliminary position is signed by G1, and the final memo before the first ethics application that describes the system in use (G2). The operator supplies only a neutral template (`regulatory/sponsor-mdr-kvalificering-mall.md`). The template must not presuppose the conclusion.

**Decision.** (c). The memo must contain:

1. The intended-purpose answers Läkemedelsverket asks for (SRC-GUIDE-02 #3): for what, on whom, by whom, how, in which situations, with which limitations.
2. An MDCG 2019-11 rev.1 walk covering the **whole intervention as delivered**:
   - the system functions (fixed-schedule SMS; login-free checklist storage; clinician-authored messages; questionnaire storage; human-confirmed eligibility with a bare sum; administrative randomisation);
   - the intervention content (CBT-I principles, checklist items, goal catalogue);
   - the clinicians' individual feedback, including the RDR-16 decision on sleep restriction.
3. An argument for **each** Art. 2(1) indent (prevention, monitoring, treatment, alleviation), naming the candidate conditions (insomnia, stress-related exhaustion/utmattning). For each sponsor statement listed under Context, quoted with its page, the memo states why it is or is not a medical intended purpose. Recital 19 (lifestyle and well-being) is one possible conclusion, not the template's premise. If the sponsor decides a statement should be corrected, the correction is recorded.
4. A claims audit covering:
   - the grant application;
   - the protocol / forskningsplan and the ethics applications;
   - the system descriptions;
   - the registry text;
   - ads;
   - dissemination and media material (the application plans media and podcasts, p.7);
   - funder and reference-group reports;
   - post-project material.
5. The conclusion, signed and dated. If the conclusion is MDSW: which legal entity would act as manufacturer and which as sponsor of the investigational device.

An optional informal letter to Läkemedelsverket may follow.

**Stop condition (RC-27).** The state is recorded in `regulatory/rdr-01-status.json`, with values `none` | `preliminary-not-MDSW` | `final-not-MDSW` | `MDSW`. Only a human sets it, with the memo reference. CI enforces it (REQ-GOV-007, `tests/docs/rdr01-gate.test.ts`):

- the build fails when the value is `MDSW`;
- the build fails when the value is `none` after G1 (`gates.json`).

The traceability guard refuses `implemented` on any REQ in areas ENR, CON, ELG, RND, SCH, INT, FBK, SAF, ASM, WDR, DAT or PRV unless the status is `preliminary-not-MDSW` or `final-not-MDSW`. Playbook tripwire T19 makes every session stop on the same conditions.

If the conclusion is MDSW, the plan is re-baselined. The new baseline would add:

- the Art. 82 / lag 2021:600 tillstånd route;
- a clinical investigation plan;
- ISO 14155 practice;
- MDR Annex XV documentation;
- device identification (release + tag);
- AE/SAE classification;
- no in-house exemption, because the system is maintained by another legal entity after the project (MDCG 2023-1, SRC-GUIDE-10, EXT).

The timeline impact is estimated at 3–6 months (unverified).

**Reasoning.** The study system's non-device position (RDR-02) holds only together with a not-MDSW qualification of the intervention. A signed memo turns an implicit assumption into a recorded decision with an owner. Signing a preliminary position at G1 keeps the stop condition meaningful, because most study features are built between G1 and G2.

**Lifecycle records.** Läkemedelsverket recommends lifecycle and risk discipline even for non-devices (SRC-GUIDE-02 #6). The plan therefore keeps IEC 62304-aligned records from WP00, so that a re-baseline starts from existing evidence:

| IEC 62304 record | Held in |
|---|---|
| Software requirements | REQ rows |
| Architecture | ADRs |
| SOUP list | SBOM |
| Verification | ID-tagged tests |
| Risk file | RSK-nn |

**Not built.** No ISO 13485 certification and no CE track, unless the stop condition fires.

**Docs.** `regulatory/sponsor-mdr-kvalificering-mall.md` (template; the signed copy goes under `evidence/source-documents/`); `regulatory/rdr-01-status.json`. The intended-purpose statement cites the memo.

**Revisit if:** the intended purpose, claims, target group, intervention content or functions change; Läkemedelsverket replies to a qualification question; MDCG guidance changes.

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

**Post-project use is a different intended purpose.** Any use of the code or an instance outside an approved sub-study is a new intended purpose. That includes the application's planned deployment as "en fristående preventiv insats som arbetsgivare kan erbjuda" in företagshälsovård (Afa application pp.4, 7–9). Such use needs its own MDR qualification by the entity that puts it into service. Neither this RDR, the intended-purpose statement nor the sponsor memo covers it. The same clause goes into the code licence and handover terms (Q-21) and the WP20 handover README.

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

**MDR reasoning.** Under MDCG step 3, sending a message prepared in advance on a calendar is communication. The plan exists in full before any response, which is the evidence of response-independence. The plan is the sponsor's protocol executed mechanically.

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

- **Every** inbound SMS, including STOPP messages, is stored encrypted. It is matched to **all** participants with that phone hash, audited, and turned into a review item that shows the full text (RDR-10). A STOPP message also triggers the withdrawal (RDR-15), but a named human still reads it: "Stopp. Jag orkar inte mer" must reach the review queue.
- One fixed receipt text goes out at most once per participant per 24 hours, inside the send window: "Ditt meddelande läses av studiepersonal vardagar. Vid akut läge ring 112, sjukvårdsrådgivning 1177, Självmordslinjen 90101." The numbers must be verified before freeze.
- The receipt text is part of the frozen, ethics-approved release.
- **Fallback** if the PI or the ethics decision rejects the receipt: crisis information appears only in the information texts, the welcome page and every page footer.

**MDR reasoning (study-specific).** Both automated replies are tier-A exceptions (intended-purpose statement §2):

- The receipt's text is fixed, and whether it is sent depends only on a message having arrived (capped per 24 h), never on the content.
- The STOPP confirmation's text is fixed, and it is sent only because the withdrawal command was recognised.

Keyword normalisation of STOPP (case, punctuation, first word) is the only content parsing in the system. It is limited to recognising a withdrawal instruction, a communication-control function. The message still goes to human review. Neither reply interprets, prioritises or recommends.

**Invariants.**

- The receipt's text is a constant from the release.
- A test proves that the receipt's content and sending are identical for any inbound body.
- The 24-hour cap is enforced per participant.
- Table-driven test (REQ-SAF-001): "STOPP" followed by trailing text gives one withdrawal, one confirmation and exactly one review item showing the full text.

**Not built.** Keyword scanning (beyond the STOPP command), sentiment, priority or flags on inbound text.

**Docs.** Intended-purpose statement, alongside the STOPP confirmation. DPIA input: inbound bodies are retained by 46elks (RDR-21 point 8).

**Revisit if:** the pilot shows a different reply pattern; the ethics decision says otherwise.

---

## RDR-05 — Clinician feedback: click-to-send, neutral SMS plus read link, protocol-calendar worklist

**Status:** proposed · **Owner:** PI + operator · **Sources:** SRC-APP-15, SRC-EGV-02 §Veckoöversikt (constraints 1–7), SRC-EGV-08 §10.2, SRC-EGV-07 §4.2.4 · **Constraints:** RC-06, RC-07, RC-10 · **Baseline:** BL-24

**Context.** The protocol has a clinician give personal feedback "via SMS två gånger i veckan". Personal feedback about sleep and recovery is health information. Sending it as an SMS body conflicts with ToS §10.2 and DPA §4.2.4, puts the content on lock screens (shared or employer phones), and keeps it at 46elks for up to 90 days (DPIA R13).

**Decision.**

1. Every message is a deliberate click-to-send by a named study clinician who holds `feedback.send` and whose legitimation is recorded.
2. The participant receives a fixed neutral SMS: "Du har ett nytt meddelande från studien: <länk>". The link is a message-only token, valid 14–30 days, with no material access. The read page shows the message and the crisis block, and records when it was first opened. This replaces the Veckoöversikt constraint 6 of the donor pattern ("No material access token is attached"). The intended-purpose statement records the message-only read token.
3. **Composer.** Built new in the study system's staff web. It is **stricter than the Egenvård Veckoöversikt donor pattern**, which allows clinician-side aggregation (its constraint 1, `submissionsSummary`, `totalAnswers`). The composer shows one block per submission or inbound message since the last sent feedback, in the order received, with item code, label and raw value only. It shows:
   - no counts of submissions, answers, Ja-ticks or items;
   - no per-item tallies;
   - no day-by-item grids;
   - no percentages or trends.

   An optional phrase bank, approved by the PI and frozen in the release, can be inserted by hand. Nothing is filled in from responses. A view-context test (REQ-FBK-004) proves that no number derived from more than one answer reaches the composer template.
4. **Arm guard.** Message kind `study_feedback` is refused (409, audited) unless the participant is in an active programme phase. Kind `study_admin` is allowed in all arms. It needs a category (scheduling / technical / safety), never carries intervention content, and is exported with its category.
5. **Worklist.** Built only from the protocol's feedback calendar (two slots per week, e.g. days 4, 7, 11, 14, 18, 21, 25, 28; Q-13) and the clinicians' own sends. Nothing on it depends on what participants answered.
6. **Fidelity record.** Sent, delivered and first-read timestamps, length and SHA-256 are kept, with no text in analysis exports. A restricted content export is available to PI-designated fidelity raters.
7. **Pilot criterion.** If fewer than 50% of feedback messages are opened in the pilot, plain-text SMS may be considered. That needs a new RDR plus ToS/DPA/DPIA amendments and a written content rule.

**MDR reasoning.** Showing individual raw entries to the clinician who writes is communication and simple search. No derived number is shown. The message is human-authored with no algorithmic drafting (RDR-07). The worklist is a calendar, which is administrative. Each send is a tier-B action by a named clinician (intended-purpose statement §2).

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
3. **One exception, minimised.** If the approved protocol has an instrument cut-off as an inclusion criterion (Q-07), the eligibility reviewer alone sees a bare mechanical sum. This is the only computation over health-instrument data in the system, and it is a step-3 "yes" in the MDCG walk. The intended-purpose statement argues steps 4 and 5 explicitly:
   - it is a protocol-defined research-inclusion criterion;
   - no care decision is taken in the system.

   Controls:
   - **One new pure function**, `sumOptionScores(answers, instrument)` in `packages/core`. It looks up each `option_score` by `option_code` and **throws** on an unknown code or a missing or non-finite score. It has no `parseFloat` or option-index fallback and no subscale (`filterItems`) path. A subscale path needs a protocol cut-off that is subscale-based plus its own RDR. journalsystem's `scoreValue`/`scoreResponses` are concept only, never ported.
   - **Fail closed.** If any item is missing or lacks an explicit score, no number is shown.
   - **Display rules.** No label, no comparison with the cut-off, and never displayed next to the cut-off value.
   - **Not persisted, not exported.** A catalogue/schema test proves that no table or column stores a computed instrument sum, and an export test proves that no export carries one.
   - **Import allowlist.** Only the staff eligibility-view module may import `sumOptionScores` (boundary-invariants test).
   - **The PI decides (Q-07) whether a displayed sum is needed at all.** The alternative is that the reviewer sums the displayed raw items from the codebook. If the sum is not needed, REQ-ELG-002 is withdrawn.

   The reviewer records the decision per criterion (RDR-12).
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

**Status:** proposed · **Owner:** PI · **Sources:** SRC-APP-06, SRC-EGV-02 §Boundaries ("NOT a patient or participant monitoring system"), SRC-GUIDE-02, SRC-LAW-16 (EXT), SRC-LAW-17 (EXT) · **Constraints:** RC-01, RC-03, RC-04, RC-22 · **Baseline:** BL-23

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
4. **Platform data.** The platform collects no suicide or self-harm items. Acute risk is an eligibility criterion that a delegated clinician assesses **after consent** and records only as a coded eligibility decision (RDR-12 point 5). If acute risk comes up during the pre-consent call, the clinician acts outside the platform per the SOP, and the prospect is recorded only as `not_proceeding`, with no reason. Crisis information is a versioned text in every page footer, the information sheet, the consent page and the inbound receipt (RDR-04).
5. **Coded records.** Clinicians enter coded `SafetyContact`, `ReferralRecord` and `HarmRecord` rows. They hold:
   - kind, date, destination category;
   - participant informed; disclosure ground, coded as one of:
     - `consent` (the participant's recorded consent to disclose, OSL 12 kap. 2 §, SRC-LAW-17, EXT);
     - `statutory_report_sol` (orosanmälan, SoL 2025:400 19 kap. 1 §, SRC-LAW-16, EXT);
     - `necessity_other` (the ground named in the G0 legal opinion);
     - `none_disclosed`.

     Any non-consent ground needs a legal-ground reference;
   - journaled by care provider, plus external reference;
   - seriousness, relatedness by clinician judgement, action, outcome.

   They hold **no clinical free text**. Narrative belongs in the care provider's journal (RDR-11). A referral never implies withdrawal, so the participant stays in the ITT population.

   **Disclosure rules.** These are restored from the design panel and stated in the adult and youth information texts:
   - Study information goes to a care provider only with the participant's recorded consent, unless a statutory duty applies.
   - For **företagshälsovård**, the study only advises the participant to make contact themselves. It sends no referral and no data, because företagshälsovård is procured by the employer (SRC-APP-03).
   - Nothing ever goes to an employer, union, reference group or the funder.
6. **Safety SOP.** Signed by the PI; a G3 gate item. It covers the definition of "allvarlig psykisk försämring", the SLA, a deputy rota, escalation, the emergency route, the duty to report concern about a child under 18 to social services (orosanmälan; SoL 2025:400 19 kap. 1 §, SRC-LAW-16, EXT), what to do if acute risk comes up during a pre-consent call, study-level pause and stop rules, and the recorded decision on whether a DMC or safety committee is needed.

**MDR reasoning.** The platform guarantees that humans see all raw data. It judges nothing, ranks nothing and alerts on nothing that depends on content. The SLA concerns workload, not health. The intended-purpose statement says this explicitly: "the system supports a human review routine; it does not monitor participants."

**Invariants.**

- Exactly one review item per source event (test).
- The queue count equals the database count (test).
- No sort or filter parameter accepts content fields (test).
- The SLA payload carries counts only (test).

**Not built.** Risk flags, thresholds, deterioration scores, prioritisation.

---

## RDR-11 — Research record vs patient journal; journal module off

**Status:** proposed — **blocked on a legal opinion (Q-08), required before G3** · **Owner:** forskningshuvudman · **Sources:** SRC-LAW-07 (EXT), SRC-LAW-04 (EXT), SRC-LAW-17 (EXT), SRC-EGV-02 §Meeting Documentation · **Constraints:** RC-11, RC-17, RC-19

**Context.** PDL 3 kap. 1 § requires a journal "vid vård av patienter" (EXT). Prop. 2007/08:126 says PDL governs research integrated with care (EXT). No authoritative source settles whether a licensed clinician's twice-weekly feedback or a referral in a research study is hälso- och sjukvård.

**Default decision, pending the opinion.**

- Routine protocol activity is a research record in the study system. That covers checklist feedback, questionnaire review and administrative contact.
- Any individual clinical assessment or referral is documented by the clinician's vårdgivare in **its own** ordinary journal system. The study keeps only a coded reference (RDR-10).
- The study system has no journal module (RDR-02), so research and care records never mix on the instance.
- The clinicians' employer and the capacity they act in (research staff for the forskningshuvudman, or care staff of a vårdgivare) are fixed in writing (Q-08).
- The legal opinion also covers a clinician's acute-risk assessment of a prospect in the pre-consent call, and of a participant at eligibility.

**Reasoning.** Keeping the research record and the care journal apart respects the secrecy boundary between care and research activities (SOU 2023:76, EXT). It also avoids 10-year PDL retention attaching to research data that the archive rules govern instead (RC-19).

**Revisit when:** the legal opinion arrives. If it says routine feedback is care, a new RDR decides between documenting in the vårdgivare's journal and enabling the journal module, with spärr, aktivt val and break-glass fixed first (BL-28).

---

## RDR-12 — Recruitment, information, identity assurance and consent

**Status:** proposed · **Owner:** PI · **Sources:** SRC-APP-02, SRC-APP-20, SRC-LAW-01 16–17 §§ (EXT), SRC-GUIDE-03 (EXT), SRC-LAW-02 Art. 5(1)(c), 13, 14 (EXT), SRC-LAW-14 (EXT), SRC-GUIDE-11 (EXT) · **Constraints:** RC-14, RC-15, RC-17, RC-20, RC-23 · **Baseline:** BL-21, BL-30

**Decision.** A human-mediated funnel with a minimal public surface.

1. **Entry.**
   - Pilot: industry and social-partner channels **only distribute study information**. Prospects contact the study themselves (SMS, phone, e-mail, or a sign-up handed directly to researchers), and staff then enter them. Employers, unions and the reference group **never pass on names or numbers**. `prospect.source` is recorded with a staff attestation, and the default and only allowed value is `self_referral`. A third-party referral route would need an Art. 14 notice (including the source) and a declaration in the ethics application. There is no public form.
   - At first recording, the prospect gets a short Art. 13 notice: a scripted reply, or an oral notice in the first contact, logged. The written notice follows with the consent link.
   - RCT: adds one static interest page on a neutral host. It has no third-party scripts, pixels or non-essential cookies; a coarse channel code (never an employer name); and an Art. 13 notice stating Art. 6(1)(e) + 9(2)(j) + 89(1) as the legal basis, not consent.
   - The page **sends no SMS**, which closes the SMS-pumping and harassment vector.
   - Abuse controls: honeypot, minimum fill time, Postgres-backed rate limit on the trusted source IP, +46 7x numbers only, phone-hash dedupe, generic responses.
2. **Pre-consent data.** First name, mobile number, encrypted date of birth (needed to resolve the 16, 18 and 25 boundaries), "works in retail" yes/no, channel code, source. **No health data before consent.** A prospect who does not go further is recorded only as `not_proceeding`, with no reason. Prospect data may indirectly reveal health status (cf. CJEU C-184/20, EXT), so the DPIA input covers them.
3. **Oral information.** A PI-delegated researcher phones that number and gives oral information from the approved script (`OralInformationRecord` with text versions). The call covers only non-health eligibility (age, retail work). For 16–17-year-olds it includes the maturity assessment (RDR-13). Acute risk is **not** assessed or stored before consent. It is an eligibility criterion after consent (point 5). If it comes up in the call, the clinician acts outside the platform per the safety SOP (RDR-10).
4. **Consent.**
   - A single-use consent link, valid 7 days, goes by SMS to the called number.
   - The page shows the exact EPM-approved information text: layered summary plus full text, with a youth version for 16–17, and their hashes.
   - Each scope is classified in the approved text configuration as `required` or `optional`.
     - Required: participation in the research as described, including the programme SMS, the checklist, the questionnaires and follow-up to 12 months.
     - Optional: the qualitative interview, and any further use the protocol defines.
     - Each scope has its own tick, then an affirmative "Jag samtycker". Ticks express agreement to research elements, never "consent to processing".
     - The consent transaction **refuses** to create a participant or data key unless every required scope is granted (gate test). Refusing a required scope ends as "declined consent" with a CONSORT code.
   - Grants and refusals are written to an append-only `ResearchConsent`. It stores: ethics approval id, protocol version id, text ids and hashes, registry id (RCT), `identityMethod = oral_call_plus_sms_token`, age at consent, maturity assessment reference, trusted IP and user agent.
   - The participant record and its data key are created in the consent transaction. Nobody who has not consented has a participant record.
   - A consent invite is refused to a phone hash already held by a non-withdrawn participant (one number per participant).
5. **Screening and baseline** happen after consent. Eligibility, including the acute-risk criterion, is decided by a delegated clinician or the PI, per criterion, with reason codes. The only computation shown is the RDR-08 exception. Screen failures become "excluded after consent", with minimal CONSORT fields.
6. **Identity assurance.** The call plus an SMS link to the same number confirms that the right person consented (SRC-GUIDE-03, EXT). BankID via Idura is the documented fallback if the ethics decision demands stronger identity, at about 4–6 weeks of work. Idura would first need registering as a sub-processor. No personnummer is collected unless register linkage is added (Q-06).
7. **Gates in code.** No prospect, consent invitation, consent or participant can be created unless the sub-study is open for enrolment with a PI-verified ethics approval that covers the shown texts. For the RCT, a registry id is also required. Opening enrolment needs two people.
8. **Data from people who do not join.** Coded CONSORT counts are kept. Identifying data are removed only under a recorded gallringsbeslut (RDR-18).
9. **Social-media recruitment** (DPIA item).
   - DSA Art. 26(3) (no ads based on profiling with special-category data) and Art. 28(2) (no profiling ads to known minors) are **platform** obligations. They limit the targeting available to the study (SRC-LAW-14, EXT).
   - The controller's own obligations are:
     - no pixels or SDKs on study hosts (REQ-PRV-002);
     - a GDPR joint-controllership assessment before any audience tool, custom or lookalike audience, or page insights is used (CJEU C-210/16, C-40/17, EXT);
     - ethics review of the ad material: the RCT ad texts and targeting parameters go into the RCT application (G4).

**MDR.** The intended-purpose statement (§3, row F-14) records that the system "hosts sponsor-configured recruitment, information and consent forms; recruitment and consent remain the sponsor's acts".

**Invariants.**

- Gate tests for every creation path.
- An append-only trigger on `research_consents`.
- A test that no health item, including an acute-risk field, can be stored before a consent row exists.
- A gate test that a participant cannot be created unless every required scope is granted.

**Not built.** OTP from a public form. Automated eligibility verdicts. Pre-consent screening questionnaires (allowed only if the ethics decision explicitly approves a pre-consent screening step with its own information).

---

## RDR-13 — Participants aged 16–17

**Status:** proposed · **Owner:** PI · **Sources:** SRC-LAW-01 18 § (EXT; wording changes with SFS 2026:1229 from 2027-07-01), SRC-GUIDE-03 (EXT) · **Constraints:** RC-16 · **Baseline:** BL-30

**Decision.**

1. Age is computed from date of birth at consent and at any re-consent.
   - Under 16: excluded.
   - 26 or older: excluded.
2. A 16–17-year-old consents alone when a **PI-delegated researcher** has assessed and documented that they understand what the research means for them. The `MaturityAssessment` row records assessor, date, method, outcome, basis and ethics approval id. Only someone with a recorded delegation may make it.
3. 16–17-year-olds judged not mature enough are **excluded** by default. A guardian path ("vårdnadshavarna" inform and consent) is built only if the ethics decision requires it. If so, it is **built new** from `EthicsApproval.minorConsentRule`, which states which guardians are informed or must consent under EPL 18 § as in force. The path fails closed when guardian data is missing or incomplete. No journalsystem consent code is reused: `src/lib/consent/require-dual-guardian.ts` is FB 6:13 care-law logic, is on the never-port list, and fails open when no guardian is registered. The care-law under-16 rule is not used either.
4. Guardians are not contacted by default. Some studies should not inform guardians, to protect the young person's autonomy (SRC-GUIDE-03, EXT). The ethics decision governs.
5. The youth information text is EPM-approved. It explains withdrawal, what STOPP does, and the staff's duty to report concern for a child (RDR-10).
6. `isMinor` is recomputed daily as participants turn 18. This follows the concept of journalsystem `scripts/recompute-isminor.ts`; the code is not ported. The worker decrypts the date of birth and computes age with `ageOn(dob, today)`, where `today` comes from the injected clock in Europe/Stockholm, never the process time zone.
7. Every pilot consent will be taken after SFS 2026:1229 enters into force on 2027-07-01, because G3 is at the earliest 2027-08-16. Which wording of 16–19 §§ applies depends on the act's transitional provisions (prop. 2025/26:260; SRC-LAW-01, EXT). The trigger might be the application date, the decision date or the start of the research, so no particular one is assumed. The transitional rule must be verified by G2. `EthicsApproval.lawVersion` records the wording selected by the verified trigger. G3 adds an entry criterion: if consents from 2027-07-01 fall under the new wording, the pilot information, consent and youth texts are reviewed against the new 16–19 §§ (especially 18 §) before pilot-1.0 is frozen. 19 § is added to the G4 re-verification list.

**Revisit when:** each ethics decision arrives.

---

## RDR-14 — Randomisation is administrative execution of an independent list

**Status:** proposed · **Owner:** PI + independent statistician · **Sources:** SRC-APP-18, SRC-GUIDE-05 items 17a, 17b, 18, 19 (EXT), SRC-GUIDE-07 item 22 (EXT) · **Constraints:** RC-24

**Decision.**

1. Allocation is 1:1 by stratified permuted blocks with randomly varying sizes (2/4/6 or 4/6). The statistician sets the strata, supplies at least twice the expected slots per stratum, and keeps at most 4 strata (Q-11). **Strata come only from non-health variables:** self-reported gender (small categories merged), and optionally an age band (16–19 / 20–25) from the date of birth. `alloc.assign()` depends on no answer column except the demographics form's gender item, proven by a `pg_depend` test extending I-05 (REQ-RND-008). Baseline severity belongs in the SAP as an offline covariate. A health-based stratum would need a new RDR, a new IPS row and a Kritisk-Studie change.
2. An **independent statistician** with no enrolment, feedback or follow-up role generates the list offline with a documented script and seed. Before upload, its SHA-256 is placed in the trial master file.
3. **Import and custody.**
   - The custodian imports the list with `studyctl alloc import` (WP14-T01). The list file arrives encrypted to the custodian (age/X25519). The command verifies the SHA-256 commitment and the block balance, and needs a second person to verify.
   - **Custody decision:** arm codes are stored in `alloc.slot`, owned by the NOLOGIN `alloc_owner`. Concealment rests on grants: **no app role has SELECT on `alloc.slot`**, and the only path to an arm is `alloc.assign()` (SECURITY DEFINER, pinned `search_path`). No separate randomisation key exists. No key or arm reaches the worker, which plays no part in allocation.
   - **Residual risk:** an operator with database-owner access could read the list. The operator holds no study role. The statistician's reconciliation against the commitment detects tampering. The risk is recorded in the risk file and the DPIA input.
   - Activation needs two people after a staging operational qualification. That OQ uses a test list, at least 10,000 simulated allocations, a concurrency test, and a leakage test proving that no role or API reveals an unused slot.
4. **Reveal.** Allocation runs inside the transaction of the **human eligibility-confirmation action**. It is available only when consent is granted, T0 is complete and the sub-study is open. There is no separate "randomise" button for staff to time. The transaction:
   - takes the lowest unused slot in the stratum;
   - writes an append-only `Allocation` with slot, arm, stratum, list hash, protocol version and app git SHA;
   - materialises the plans (RDR-03);
   - queues a frozen arm-specific allocation notice inside the send window;
   - writes a fail-closed audit row.
5. No API lists or decrypts unused slots. A trigger makes used slots immutable. Allocations are never deleted and there is no re-randomisation; errors become deviations under ITT. An exhausted stratum fails closed.
6. The statistician reconciles slots against allocations monthly and at each lock.
7. The pilot is single-arm and unrandomised. Pilot participants are excluded from the RCT as RDR-21 pt 11 decides: a phone-hash lookup if both sub-studies share a controller and an instance, otherwise self-declaration or a one-bit query.

**MDR reasoning.** The platform executes a sponsor-generated list on demographic strata, with no health data involved. This is administration, like a sealed envelope. The intended-purpose statement records it.

**Residual risk.** An operator with root or database-owner access could read the list. This goes in the risk file and the DPIA; the statistician's reconciliation is the detective control.

---

## RDR-15 — Withdrawal, STOPP and data-subject requests

**Status:** proposed · **Owner:** controller (authorised representative); DPO consulted · **Sources:** SRC-APP-02, SRC-LAW-01 19 § (EXT), SRC-LAW-02 Art. 15, 17(3)(b), 17(3)(d), 20, 21(6) (EXT), SRC-LAW-05 (EXT), SRC-LAW-03 1 kap. 7 § (EXT), SRC-LAW-04 (EXT) · **Constraints:** RC-15, RC-17, RC-19 · **Baseline:** BL-14, BL-15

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
   - `withdraw_optional:<scope>`: withdraws one optional consent scope (RDR-12 pt 4, for example the qualitative interview) and leaves participation otherwise unchanged. Recorded through the same service.
3. **Channels.**
   - SMS STOPP. Matching is tolerant: trim, case-fold, strip punctuation, first word "stopp"/"stop". It means `leave_study`, as the information text states. Because one number belongs to one participant (RDR-12), a STOPP normally matches exactly one participant; that participant is withdrawn and one confirmation SMS follows. **Every** STOPP message also creates a review item with its full encrypted text (RDR-04).
   - **Multi-match** (an error case, for example a recycled number, RSK-18): all sends to every matched participant are paused at once, and the case goes to a staff list showing phone-hash metadata only. `leave_study` is recorded only for participants a staff call confirms. The confirmation SMS is sent once the first withdrawal is recorded.
   - An "Avsluta deltagande" link on every page. No one-time code; no reason asked, at most an optional field marked "frivilligt".
   - Staff-recorded withdrawal, effective from when the participant expressed it.
4. **Data already collected** are kept and used as the information text says (19 §, EXT). The basis remains Art. 6(1)(e), not consent. Prop. 2025/26:260 notes that continued use still needs a GDPR assessment (EXT). Withdrawal day, scope and channel are exported. Lost to follow-up is never a system state.
5. **Data-subject requests** go to a register and are forwarded to the controller within two working days. The Art. 20 export is disabled, because Art. 20 does not cover 6(1)(e) processing. Objection is limited by Art. 21(6) for public-interest research (EXT).
   - **Erasure** happens only on a recorded controller decision. The records are allmänna handlingar at a public-authority controller, so erasure must also be consistent with archive law: Art. 17(3)(b) (legal obligation) together with 17(3)(d) (research), and Dataskyddslagen 1 kap. 7 §, which gives TF and OSL precedence (EXT).
   - It runs through `studyctl erase` (dry-run/apply). The command requires **both** the DSR decision reference **and** a gallring basis reference (a gallringsbeslut or archive-authority föreskrift covering the records), and records both in the DSR register and the tombstone.
   - Erasure destroys the participant's data key (crypto-shredding), so ledger rows and the audit hash chain stay intact but become unreadable. It leaves a tombstone and an audit row. It is the only path besides the RDR-18 retention job that can destroy a key, and both need a non-null gallring reference (catalogue test). Backups expire under the documented Object Lock period (RDR-21).
   - "Erasure of allmänna handlingar in the study system" is on the G0 legal-opinion list.
6. Re-joining after withdrawal needs new consent and is not allowed by default.
7. **Erroneous withdrawal.** A withdrawal that was never the participant's own act (for example a STOPP from a recycled number, or a staff recording error) is undone by the audited action `reinstate_erroneous_withdrawal`. It is separate from re-joining, needs a staff reason and a deviation record, and restores only the schedules that had not yet passed. Cancelled sends are not replayed.

**Invariants.**

- Integration tests prove that after withdrawal no SMS is dispatched, no token validates and no feedback can be sent.
- STOPP variants are covered by a table-driven test, including the multi-match pause, staff-confirmed withdrawal and `reinstate_erroneous_withdrawal` cases.
- `studyctl erase` refuses to run without both references (test).

---

## RDR-16 — Sleep content: education only, no sleep-parameter computation

**Status:** proposed — **PI decision on sleep restriction in feedback required before G2** · **Owner:** PI · **Sources:** SRC-APP-14, SRC-GUIDE-01 (EXT) · **Constraints:** RC-01, RC-04

**Decision.**

- CBT-I appears only as static educational principles and as optional binary checklist items, for example "Jag gick upp på min bestämda tid".
- The platform collects **no bed or wake clock times, no sleep diary and no sleep-quality ratings** in the daily checklist. It therefore computes no sleep efficiency, sleep window or time-in-bed prescription.
- Sleep restriction is excluded from all platform content and computation.
- **Sleep restriction in clinician feedback: PI decision required before G2 (Q-07a).** Individually titrated sleep windows are the core active component of CBT-I for insomnia. Delivered through the study's feedback channel, they would make the intervention-as-delivered include individualised insomnia treatment, which bears on the RDR-01 qualification. Titrating also needs bed and wake times, which the system deliberately does not collect, so clinicians would be pushed to elicit them by inbound SMS (free-text health data stored at 46elks, RDR-21 pt 8) or off-system.
  - **Option 1 (recommended):** the feedback SOP and phrase bank forbid individual sleep-window prescriptions. Feedback may refer back to the static educational principles only. The RDR-01 memo, the IPS and the information texts state this.
  - **Option 2:** individual sleep-restriction advice is allowed in feedback. It must then be listed in the RDR-01 function list, the IPS and the information texts, and how sleep times are collected is assessed in a new RDR, since this RDR forbids clock-time fields.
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

**Status:** proposed · **Owner:** controller (authorised representative, forskningshuvudman); DPO consulted · **Sources:** SRC-APP-03, SRC-APP-21, SRC-LAW-02 Art. 5(1)(e), 89 (EXT), SRC-LAW-04 (EXT), SRC-LAW-05 (EXT), SRC-LAW-19 (EXT), SRC-GUIDE-06 (EXT) · **Constraints:** RC-19, RC-20, RC-22, RC-24 · **Baseline:** BL-16, BL-17, BL-25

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
6. **Locks.** A primary T1 lock and a final lock, each with a lock export and an encrypted, hashed dump. The lock dumps are processor-side integrity evidence only; they are not archived and are gallrade under the archive decision. After a lock, corrections are invalidation rows; originals are never edited. A decryption failure aborts the export.
7. **Retention.** The study system has no purge or cleanup job (Egenvård's `enforce-retention` and `cleanup-expired-tokens` are never ported); no app role holds DELETE. Tokens are kept as the adherence denominator. The audit log is kept until handover. Deletion happens only through `RetentionDecision` rows citing a gallringsbeslut, run as a dry-run/apply job.
8. **Archive package** for the forskningshuvudman's archive, in the format agreed by G4 (Q-17). It is delivered **decrypted, in open formats** (CSV/JSON, PDF/A) over a secure channel, so that reading the archive never depends on keys the processor holds. Contents: a decrypted, open-format full extract of the database with its SHA-256, codebook, audit export, consents with texts, approvals, protocol versions, release manifests, content JSON, source tag, deviation and harm records, validation reports and the regulatory documents at the tag, with a checksum manifest. No field-encrypted dump is included, because its `_enc` columns would stay readable only with the processor-held KEK. If the controller wants a dump preserved as well, the DPA must specify escrow of the KEK and data keys to the controller's archive. A readability test opens **every** file in the manifest without any processor-held key (REQ-DAT-012). Then: the controller's written receipt; deletion on written instruction; backups expiring under the documented Object Lock period (RDR-21); a destruction record.
9. **Disclosure requests.** OSL 24:8 (SRC-LAW-04, EXT), TF (SRC-LAW-19, EXT) and Art. 15 requests are handled by the controller's registrator. The processor supplies a per-participant extract only on instruction.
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

**Status:** proposed · **Owner:** controller (authorised representative); operator consulted · **Sources:** SRC-APP-07, SRC-LAW-02 Art. 28, 32, 44 (EXT), SRC-LAW-04 (EXT), SRC-LAW-13 (EXT), SRC-LAW-15 (EXT), SRC-LAW-17 (EXT), SRC-LAW-18 (EXT), SRC-EGV-05 §5.1, SRC-EGV-07 §7.1 · **Constraints:** RC-19, RC-25 · **Baseline:** BL-39, BL-40

**Decision.**

1. **Hosting.** A Swedish-owned IaaS provider in a Swedish data centre, with ISO 27001 and an Art. 28 DPA, named in DPA §7.1 and Art. 30 before G0 closes. Candidates: GleSYS, Binero, City Network, Bahnhof, Safespring. Encrypted base backups and WAL go to a second Swedish/EU provider with S3 Object Lock. No US-headquartered provider in any data path; the Backblaze B2 and Anthropic entries are removed from the ported documents (BL-29).
2. **SMS.** 46elks processes message content and stores inbound bodies for the study, so it is a processor or sub-processor and a contract meeting Art. 28(3) is **mandatory** (BL-39). Its standard terms are acceptable only if they contain those clauses. If Klara Psykiatri contracts 46elks, an Art. 28(4) flow-down plus the controller's prior written authorisation (Art. 28(2)) is required; if the controller contracts, a direct Art. 28 DPA. An alternative is allowed only as an RDR-approved controller analysis that 46elks is an independent controller (for example as an operator under LEK 2022:482) for named data categories, and that analysis must cover stored inbound message bodies explicitly. Plan §7.8 and RSK-10 follow this point. An SMS adapter interface allows a vetted second Swedish provider to be switched in as a Kritisk-Studie change.
3. **Secrecy in outsourcing.** OSL 10 kap. 2 a § (SRC-LAW-17, EXT) and lag (2020:914) om tystnadsplikt vid utkontraktering av teknisk bearbetning eller lagring av uppgifter (SRC-LAW-18, EXT) govern disclosure of OSL 24 kap. 8 § records to a party that technically processes or stores them for the authority. eSam guidance is secondary (EXT). Their scope is "technical processing or storage", which plausibly covers the IaaS host and the backup provider. It probably does not cover operator staff or the owner holding the field KEK and running decrypting `studyctl` commands, nor 46elks's storage of inbound bodies.
   - The G0 OSL opinion asks separately about (i) the IaaS host, (ii) the backup provider, (iii) 46elks (message content and stored inbound bodies), and (iv) processor staff and the owner with production access and decrypting CLI rights.
   - "OSL outsourcing opinion received and this point documented" is a G3 entry criterion (RSK-09).
   - Only if the opinion finds that (iv) falls outside 10 kap. 2 a §: the decrypting `studyctl` commands (export, key file, erase, per-participant extract) move to controller staff, recorded in plan §7.2 and the DPA annex.
   - The assessment is backed by contractual confidentiality and technical measures.
4. **Backups vs erasure.** Compliance-mode Object Lock cannot carry out a deletion decision before the lock expires. The lock period, and the statement that erasure takes effect when the backup expires, go into the DPA and the DPIA.
5. **Procurement.** The route under LOU (2016:1145; SRC-LAW-15, EXT) for the processor and for hosting is the controller's question (Q-03). An R&D exemption is EXT.
6. **Domains.** Participant-facing domains are neutral: no "terapistod", "egenvård", "psykiatri" or "klara" in the hostname. One recruitment/information host and one short SMS-link host.
7. **Keys next to data.** The field-encryption key encryption key (KEK), the HMAC keys and the token key sit in a 0600 environment file on the same VM as the database. Field encryption therefore mainly protects dumps and backups; it does not protect against a compromised VM. The DPIA says so plainly. The backup key is kept off-host.
8. **Inbound SMS at 46elks.** `dontlog=message` keeps outbound text out of 46elks history. Inbound replies, which may contain distress or health information, are probably still stored in the 46elks account history (UNVERIFIED). The DPIA records this, and the information text tells participants not to send sensitive details by SMS.
9. **NIS2.** The controller is likely an in-scope entity under Cybersäkerhetslagen (2025:1506; SRC-LAW-13), in force since 2026-01-15 (EXT). Its supply-chain and incident-notification requirements flow down through the DPA annex (Q-27).
10. **Continuity.** The neutral domain and the 46elks number are registered by the controller or the processor, never by a private person. They are kept for at least five years after close, then redirected to a static notice, so old links cannot be hijacked (Q-24).
11. **One instance per controller.** If the pilot and the RCT have the same controller, they run on one instance and REQ-ENR-006 (pilot participants excluded from the RCT) is an ordinary lookup. If the controllers differ, they run on separate instances that share **no** keys or data, and one of these is chosen by G2 (Q-02):
    - (a) self-declaration of pilot participation in the RCT screening call, with no data transfer; or
    - (b) the pilot information and consent text states that the hashed number will be checked to exclude the participant from the later RCT, and a written arrangement between the controllers (Art. 26 or a disclosure agreement recording the OSL ground) governs a one-bit query that the pilot instance answers. No hash list is shared.

    The choice goes into the Art. 30 and DPIA input; plan §7.7 follows it.

---

## RDR-22 — Accurate description of the system to the ethics review and the funder

**Status:** proposed · **Owner:** PI · **Sources:** SRC-APP-22, SRC-APP-23, SRC-APP-24, SRC-LAW-01 16 § (EXT) · **Constraints:** RC-14, RC-26

**Context.** The application describes "färdig och säker it-infrastruktur" developed with Klara Psykiatri, whose stability "interna tester har verifierat" (SRC-APP-22/23). The owner confirmed on 2026-12-10 that this is journalsystem's SMS and form-sending function. The study will instead run on a new, purpose-built system. journalsystem contributes selected utility code and operations scripts. The form-sending path that ran at Klara Psykiatri is not ported, and most of the ported SMS modules have no tests in journalsystem. The production stability evidence the application cites ("interna tester", SRC-APP-22/23) belongs to journalsystem and **does not transfer**. The study system's validation evidence is its own WP18 OQ/PQ.

**Decision.**

1. Every system description submitted with an ethics application (`system-description/v1.0`, `v2.0`) describes the system as it actually is: a new study system, which components come from journalsystem, how it was validated, and its data flows and sub-processors. It includes a provenance table listing each ported module, whether it came with donor tests, and the study-system test that now covers it. A WP18 task generates the table from plan §10.1.
2. Wording is accurate. Links are random 256-bit values stored only as hashes and carried over TLS; they are not "encrypted links". Participants are pseudonymous to analysts but identifiable to the research team; they are not "anonymous".
3. The PI decides whether the grant terms require Afa Försäkring to be informed of the platform change, and does so before G2 if required (Q-25; grant terms UNVERIFIED). Any such message stays factual and makes no efficacy claim.
4. Klara Psykiatri's post-project role (SRC-APP-24) covers maintaining the **code**. The study data is archived and then deleted (RDR-18).

**Reasoning.** EPL 16 § requires truthful information about methods (EXT). The system description is part of what the ethics review approves, and it is the baseline for later "ändringsansökan needed?" assessments (RC-26).

**Invariant.** The system description is generated from the REQ and RDR set and tagged. Its hash is recorded on the ethics-approval record (REQ-DOC-004).

---

## Approval table

Filled in by the named humans only. One row per RDR approval event.

The "Controller signatory" column is filled in by an authorised representative of the controller under its delegationsordning. It is **mandatory** for RDR-11, RDR-15, RDR-18 and RDR-21, which decide matters a public-authority controller takes under its own delegation (record keeping, data-subject requests, gallring, sub-processors and DPA content). A PI's delegation as research lead does not normally cover these. The DPO advises and is consulted; the DPO never decides (Art. 38(6), 39). The delegation reference goes in the G0 roles memo. The WP00-T03 guard checks that an approved row for these RDRs has the column filled in.

| RDR | Decision | PI (date) | Controller signatory (per delegationsordning) (date) | Operator (date) | DPO consulted (date) | Notes |
|---|---|---|---|---|---|---|
| — | — | — | — | — | — | — |

## History

| Date | Version | Change |
|---|---|---|
| 2026-12-09 | 0.1 | RDR-01…RDR-21 drafted, system-agnostic, from the design panel's verdicts |
| 2026-12-10 | 0.2 | Re-based on the separate study system (RDR-02, RDR-19 rewritten; RDR-03, -05, -06, -07, -15, -18, -21 amended); RDR-22 added |
| 2026-12-10 | 0.3 | Adversarial review batch 1 (MDR boundary, codebase accuracy, law/ethics/GDPR) applied: RDR-01 rewritten as a neutral memo with a preliminary position by G1, a status file and tripwire T19; RDR-04 every inbound incl. STOPP gets a review item; RDR-05 composer without counts or grids; RDR-08 `sumOptionScores` fail-closed and not persisted; RDR-10 acute risk and disclosure-ground codes; RDR-12 self-referral, Art. 13 at first recording, required vs optional scopes, one number per participant; RDR-13 guardian path built new; RDR-14 custody option (b); RDR-15 controller-owned, multi-match pause, reinstatement, erase needs a gallring reference; RDR-16 PI decision on sleep restriction in feedback; RDR-18 decrypted archive extract; RDR-21 OSL 10:2 a §, mandatory 46elks Art. 28 contract, no shared keys between controllers; RDR-22 validation evidence does not transfer; approval table gains a controller-signatory column |
