# Regulatory decision records (RDR) — Afa Dnr 20260248 study system

**Version:** 0.15 (DRAFT — every RDR below is `proposed`; none is approved)
**Date:** 2026-12-12
**Binds to:** `traceability-matrix.md` (SRC, RC, BL registers) and `intended-purpose-statement.md` at the git commit or tag named in each approval; `regulatory/design-basis-method.md` and `regulatory/design-basis-register.md` at the versions an approval or confirmation names; root `CLAUDE.md`. Egenvård documents are donor references only (SRC-EGV-01, SRC-EGV-02).
**Evidence:** `evidence/2026-12-09-codebase-mapping/`, `evidence/2026-12-09-design-panel/`, `evidence/2026-12-09-architecture-options/`, `evidence/primary-sources/`; architecture decision `adr/2026-12-10-study-system-architecture.md`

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

1. A requirement (REQ) that cites an RDR does not derive to `implemented` until the RDR is `approved` (traceability rule 4; REQ status is derived, OD-1).
2. An approved RDR is never edited. A change is a new RDR that supersedes it (journalsystem ADR convention).
3. Claude Code may draft and propose RDRs. It may never fill in the approval table.
4. **Legal citations.** A statute quote marked *(EXT)* has not yet been verified by a named human against the primary text (many primary texts are now on file in `evidence/primary-sources/`, and for a source with status PRIM every citation has been located and quoted in `verification/source-verification-checklist.md`) and, where the RDR's decision rests on it and it is load-bearing at the RDR's gate (relied on by a signed instrument or submitted document of that gate, a participant-facing text or a code gate, or cited by a design-basis entry the gate relies on; plan §6), must be verified against the primary text before the RDR is approved (traceability-matrix §2; task WP19-T01). RDR-11, -15, -18 and -21 are approved by the controller signatory only on provisions VER-verified in the answering legal opinion or by the confirming role of a confirmed design-basis entry, never on an entry alone (`regulatory/design-basis-method.md` §6). Other citations stay PRIM or EXT as planning readings and do not hold back approval. PRIM counts as unverified, like EXT, and the inline marker stays *(EXT)*. A citation marked *(VER)* has been verified by a named human. None is VER as of this draft.
5. **Design basis.** An RDR is for a judgement call that the named roles approve. An RDR, or one of its points, may rest on existing practice, a robust design, the stricter reading adopted by design (owner directions, 2026-12-10) or a lenient practice. Then:
   - it cites the register entry that records the basis (DBR-nnn in `regulatory/design-basis-register.md`, under `regulatory/design-basis-method.md`), and the entry names the RDR in its Design field;
   - approving the RDR confirms the entry only for the frameworks whose confirming roles (method §6) sign the RDR's approval table, and the entry records that;
   - for any other framework, the entry must be confirmed before a REQ row citing it reaches `implemented` (method §7). Rule 5 does not change who approves an RDR.

   An entry never replaces an RDR approval.

**Approval roles.**

- **PI**: Martin Kraepelien, acting for the forskningshuvudman under recorded delegation.
- **Controller signatory**: an authorised representative of the controller under its delegationsordning; mandatory for RDR-11, RDR-15, RDR-18 and RDR-21.
- **Operator**: the named platform operator / processor (Q-03).
- **DPO**: the controller's data protection officer; consulted where an RDR changes personal-data processing; never decides (Art. 38(6), 39; SRC-LAW-02, EXT).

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
| RDR-11 | Research record vs patient journal; no journal module | proposed | G3 (legal opinion) |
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

**Status:** proposed · **Owner:** forskningshuvudman (PI signs) · **Sources:** SRC-LAW-01 (EXT), SRC-LAW-08 (EXT), SRC-GUIDE-01 (EXT), SRC-GUIDE-02 (INT), SRC-GUIDE-16 (EXT), SRC-EGV-02 §Research Instrument Framing, SRC-APP-06, SRC-APP-10, SRC-APP-14, SRC-APP-21, SRC-FLOW-01 · **Constraints:** RC-01, RC-13, RC-27

**Context.** MDR Art. 2(1) lists "prevention", "monitoring", "treatment" and "alleviation" of disease as medical purposes (EXT). Under Art. 2(12), the intended purpose follows from the manufacturer's label, instructions, promotional material and statements (EXT). CJEU C-427/24 (2 July 2026, para 28) takes into account both the manufacturer's data and whether the product objectively performs a function listed in Art. 2(1); the intended purpose is important but not the only element (para 22), and use in a medical context is not enough (para 44) (SRC-GUIDE-16, EXT). The sponsor's existing statements point in more than one direction, and the memo must deal with each of them:

- the grant title "Prevention av sjukfrånvaro";
- the application's classification as Ämnesområde "Behandlingsformer och metoder" and Nyckelord "Psykiska sjukdomar och syndrom samt beteendestörningar" (p.2);
- the aims "förebygga att stress utvecklas till sjukfrånvaro", "förebygga stressrelaterad utmattning" and "metodens effekt på sömn" (pp.3–4);
- "kärnprinciper från kognitiv beteendeterapi för insomni" (p.5);
- a target group with "elevated levels of stress and sleep problems" (SRC-FLOW-01);
- ISI as a primary outcome (SRC-APP-21);
- a clinician who "övervakar löpande deltagarnas data" with a routine for "allvarlig psykisk försämring" (SRC-APP-06).

**Options.**

- (a) The sponsor documents no position. Rejected. The authority route of every ethics application depends on the answer: if the intervention is MDSW, the RCT, and possibly the pilot, is a clinical investigation under MDR Chapter VI with an application through Läkemedelsverket, not ordinary ethics review (RC-27). The route, minors' consent, the manufacturer role and the timeline are analysed at re-baseline (SRC-LAW-08, EXT).
- (b) The system operator qualifies the intervention. Rejected. Under MDR Art. 2(12) the intended purpose is the use intended according to the data supplied by the manufacturer on the label, in the instructions for use or in promotional or sales materials or statements and as specified by the manufacturer in the clinical evaluation. The sponsor (forskningshuvudman) defines and presents the intervention, so the plan assumes that it, not the operator, would be the manufacturer in MDR terms (interpretation). If the conclusion is MDSW, which legal entity would act as manufacturer is analysed at re-baseline (SRC-LAW-08, EXT).
- (c) **The sponsor writes and signs a qualification memo.** A preliminary position is signed by G1, and the final memo before the first ethics application that describes the system in use (G2). The operator supplies only a neutral outline of about 4–6 pages (`regulatory/sponsor-mdr-kvalificering-mall.md`), unless the forskningshuvudman uses its own format. The outline must not presuppose the conclusion.

**Decision.** (c). The memo must contain:

1. The intended-purpose answers Läkemedelsverket asks for (SRC-GUIDE-02 #3): for what, on whom, by whom, how, in which situations, with which limitations.
2. An MDCG 2019-11 rev.1 assessment of the **whole intervention as delivered**:
   - the system functions, adopted by reference from intended-purpose-statement §3 and §3a (every row, F-01 … F-31), not walked again;
   - the intervention content (CBT-I principles, checklist items, goal catalogue), adopted by reference from `content/afa-20260248/CONTENT-DESIGN.md` and its per-item tests (WP10-T05);
   - the clinicians' individual feedback, including the RDR-16 decision on sleep restriction.

   The memo assesses the system functions, the CBT-I content and the clinicians' feedback separately against both elements of C-427/24 para 28.
3. An argument for **each** Art. 2(1) indent (prevention, monitoring, treatment, alleviation), naming the candidate conditions (insomnia, stress-related exhaustion/utmattning). For each sponsor statement listed under Context, quoted with its page, the memo states why it is or is not a medical intended purpose. For the application's p.2 categories the memo also records, as a fact, how they were chosen (MK-26; DBR-024). Recital 19 (lifestyle and well-being) is one possible conclusion, not the template's premise. If the sponsor decides a statement should be corrected, the correction is recorded. Art. 2(1) first subparagraph is unchanged by the proposed revision COM(2025) 1023 (W-01).
4. A claims check (DBR-025). The PI runs seven points at G2, at G3 if Q-18 registers the pilot, and at G4, on the protocol, the information text and its under-18 section, the Ethix form text, the registry text, the ads and the system description: (1) the decided intended-purpose wording is used, including in the registry field for the condition studied; (2) no claim to prevent, treat or alleviate a disease; (3) no efficacy promise; (4) the CBT-I origin is described as decided; (5) ISI is described as a measure; (6) the clinician's role is not described as the system monitoring; (7) the RC-08 terms are used, and what people who are not included are told is neutral. A claims-check SOP applies the same seven points to every other written text the project issues (popular-science texts, reports to Afa and the reference group, post-project method material) before it is issued. Pieces that individual researchers write and publish, and oral media (media, podcasts), are covered by one briefing of the PI and co-applicants; operator texts by a no-medical-claims clause in the operator agreement (recommended; KI's authorised representative decides whether it goes into the agreement). The system-description points (new system, links, pseudonymisation) stay with REQ-GOV-010.
5. The conclusion, signed and dated, and the route that follows: ordinary ethics review if not MDSW; if MDSW, STOP and re-baseline (RC-27), where the route, the manufacturer and sponsor roles and minors' consent are analysed. Two informational lines, not relied on, state that the re-baseline is estimated at 3–6 months and that 16–17-year-olds would then need guardian consent as well as their own.

No letter to Läkemedelsverket is planned, because Läkemedelsverket gives no förhandsbesked outside a tillsynsärende (SRC-GUIDE-02). The sponsor may still write at any time; any reply is non-binding guidance for the sponsor to weigh.

**Stop condition (RC-27).** The state is recorded in `regulatory/rdr-01-status.json`, with values `none` | `preliminary-not-MDSW` | `final-not-MDSW` | `MDSW`. Only a human sets it, with the memo reference. CI enforces it (REQ-GOV-007, `tests/docs/rdr01-gate.test.ts`):

- the build fails when the value is `MDSW`;
- the build fails when the value is `none` after G1 (`gates.json`).

The traceability guard derives REQ status from evidence (matrix §1; owner direction 2026-12-11, OD-1). Unless the RDR-01 status is `preliminary-not-MDSW` or `final-not-MDSW`, no REQ in areas ENR, CON, ELG, RND, SCH, INT, FBK, SAF, ASM, WDR, DAT, PRV or DEV derives to `implemented`, and CI fails when a test outside the WP00 guard set carries the ID of such a REQ whose primary WP is not WP00 (G1: no study feature merged before G1). Playbook tripwire T19 makes every session stop on the same conditions.

If the conclusion is MDSW, the plan is re-baselined. The re-baseline analyses the route (RC-27), including whether the RCT falls under Art. 62(1) or Art. 82 and the consent of 16–17-year-olds; the clinical investigation plan and Annex XV documentation; ISO 14155 practice; device identification (release + tag); AE/SAE classification; the manufacturer and sponsor roles; and whether the in-house exemption (Art. 5(5)) is available. None of this is analysed before the trigger: the status is set to `MDSW`, or the sponsor cannot exclude MDSW at G1 or G2.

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

**Revisit if:** the intended purpose, claims, target group, intervention content or functions change, including any function added without a row in intended-purpose-statement §3 (tripwire T19); MDCG guidance changes; the MDR revision COM(2025) 1023 is adopted, including its proposed Art. 4/4a qualification route (W-01).

---

## RDR-02 — The study system has its own intended purpose; Egenvård and journalsystem stay out of the study path

**Status:** proposed · **Owner:** operator + PI · **Sources:** SRC-EGV-01, SRC-EGV-02 (adopted as donor baseline), SRC-LAW-08 (EXT), SRC-GUIDE-01 (EXT), SRC-GUIDE-02 (INT), SRC-GUIDE-16 (EXT) · **Constraints:** RC-01–RC-12, RC-25 · **ADR:** `adr/2026-12-10-study-system-architecture.md`

**Context.** The study needs these functions:

- protocol schedules;
- a feedback read link;
- an inbound-message review queue;
- randomisation;
- a research export;
- a public interest page.

On 2026-12-10, after the broad architecture review, the owner chose a separate, purpose-built study system over extending Egenvård.

**Decision.**

1. **Own intended purpose.** The study system's intended purpose is delivery, storage and audit of data for the studies under Afa Dnr 20260248. This is recorded in `intended-purpose-statement.md` (approved and signed by its issuer and the PI before G2; re-confirmed against pilot-1.0 at G3). Egenvård's intended-use declaration v2.2 is **not** amended. Neither Egenvård nor journalsystem runs in the study path; they donate code and documents (plan §10).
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

   Steps 1, 2, 4 and 5 are argued per function too, and §3a argues each Art. 2(1) indent (SRC-LAW-08, EXT). CJEU C-427/24 para 45, restating C-329/16 Snitem, holds that software whose sole purpose is archiving, collecting and transmitting data is not a medical device; C-427/24 itself concerned hardware (SRC-GUIDE-16, EXT).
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
- Import rules: participant templates never import scoring code; worker and queue code never read answer values. This is proven at database level by the transitive `pg_depend` test (I-05). The proof covers database objects only; TypeScript consumers are covered by the route, sort-parameter and template-context tests.

**Docs.** `intended-purpose-statement.md` (new); system description v1.0 / v2.0; DPA annex; DPIA input. Egenvård's own documents are unchanged.

**Revisit if:** any function is added; the controller asks to host other studies on the instance; the sponsor's memo concludes MDSW.

**Post-project use is a different intended purpose.** Any use of the code or an instance outside an approved sub-study is a new intended purpose. That includes the application's planned deployment as "en fristående preventiv insats som arbetsgivare kan erbjuda" in företagshälsovård (Afa application pp.4, 7–9). Such use needs its own MDR qualification by the entity that puts it into service. Neither this RDR, the intended-purpose statement nor the sponsor memo covers it. The same clause goes into the code licence and handover terms (Q-21) and the WP20 handover README.

---

## RDR-03 — Protocol-scheduled delivery is fixed in advance and independent of responses

**Status:** proposed · **Owner:** operator + PI · **Sources:** SRC-APP-12, SRC-APP-15, SRC-APP-18, SRC-APP-21, SRC-EGV-02 §Clinical Responsibility, SRC-GUIDE-05 (EXT), SRC-GUIDE-06 (EXT), SRC-GUIDE-15 (EXT), SRC-LAW-12 (EXT) · **Constraints:** RC-03, RC-07, RC-24, RC-26

**Context.** The adopted boundary (RC-03, from Egenvård IUD v2.2) forbids "alerts, reminders, or recommendations based on recipient interactions or unanswered materials". The protocol needs daily reminders for 28 days, timepoint invitations and a wait-list crossover.

**Decision.**

1. Each participant's delivery plan is **materialised in full when it is activated**, in one transaction, with one audit row listing the schedule IDs. Activation happens:
   - pilot: at the human enrolment action;
   - intervention arm: at allocation;
   - wait-list: also at allocation, with a fixed crossover start date (R + T1 window close + 1).

   Programme day 1 is the first local day after the allocation notice is sent (pilot: after the enrolment confirmation; wait-list: the fixed crossover date). Every timepoint has an explicit anchor in ProtocolConfig: `allocation` (R), `own_programme_day1`, `own_programme_last_day`, or `crossover_start` (for T1b). Validation rejects a T1 window that opens before programme day 28 has ended, and overlapping windows for one participant, including after the maximum crossover postponement (`max_crossover_postponement_days`). Staff record the send time the participant chooses (15-minute steps within the send window) on the participant record, asking by phone or at eligibility confirmation, and change it when the participant asks (pt 2(a)). Until one is recorded, the ProtocolConfig default send time applies, so programme start never waits for a participant action. The maximum crossover postponement is a ProtocolConfig parameter.
2. **No code path creates, cancels or changes a schedule because of a response, a non-response or an interaction.** Only four things may change a plan:
   - (a) a send-time change the participant asks for, recorded by staff, which rewrites pending rows from the next local day and is audited;
   - (b) withdrawal or pause (RDR-15);
   - (c) a clinician's recorded hold or postponement of a crossover for safety reasons, which also creates a protocol deviation (kind `crossover_hold`, REQ-DEV-001). The hold needs a coded reason linked to a SafetyContact row, never free text. The system never pre-selects, flags or suggests a hold. The 7-day pre-start worklist shows study code, first name and date only and is a `queue_owner` view (REQ-SCH-008);
   - (d) response-independent migration of pending (unsent) rows to a newly activated release or protocol version. It is applied uniformly to a cohort defined in advance (by sub-study, phase and/or allocation-date range) and cites the CHG id. It records `release_before` and `release_after` on each migrated row and writes one audit row listing the row ids. Sent rows, consumed tokens, submissions and consents keep their original release (REQ-SCH-018). WP09-T08 builds this only when an approved Kritisk-Studie CHG needs it, and the PI and the owner record a build or no-build decision for rct-1.0 at G4. Until then a new release reaches new activations only. The crisis block is versioned apart from the release, so its current version reaches every page without migration (REQ-INT-012).

   Each participant's release-exposure history is exported (RDR-18) for reporting changes after commencement (SRC-GUIDE-05, SRC-GUIDE-06; both EXT); the PI chooses the pilot's reporting guideline in the protocol work, TREND being the plan's recommendation (SRC-GUIDE-15, EXT; plan §14 phase C).
3. Crossover is time-based and never depends on whether T1 was completed.
4. Times are computed with IANA zone rules for Europe/Stockholm, never by adding 24 hours in UTC. There is a co-designed send window and a hard quiet window that applies to every purpose, including retries, recovery and manual re-sends. Each row has a `valid_until`. A row not sent by then becomes `missed` with a system deviation; it is never caught up later.
5. **Dispatch is at-most-once by default.**
   - Link tokens are derived from what they open: the daily outbox row (checklist); the `sched.assessment_event`, one per participant and timepoint, so the invite and every re-send carry the same link, valid for the whole window; the feedback message (read link); the consent invite. Only SHA-256 hashes are stored, and web-participant resolves tokens by hash lookup with no key.
   - States and transitions follow implementation-plan §8.4: a timeout or 5xx, or a `sending` row past the stale limit, sets `uncertain`. A late delivery report matched through the outbox reference in the `whendelivered` path resolves it. Otherwise the operator checks the 46elks dashboard within the account-history period and records the outcome. There is no history client and no automated resend; at most one manual resend inside the window, only when the dashboard shows no message, enforced by `sched.send_attempt` (UNIQUE (outbox, attempt), CHECK attempt ≤ 2).
   - Token-bearing and feedback SMS are sent with `dontlog=message`.
   - A delivery report or provider history showing that a message was blocked (LEK 4 kap. 12 § and 9 kap. 6 a §, SRC-LAW-12, EXT) counts as `undelivered` and never triggers a resend.

**MDR reasoning.** Under MDCG step 3, sending a message prepared in advance on a calendar is communication. The plan exists in full before any response, which is the evidence of response-independence. The plan is the sponsor's protocol executed mechanically. A send-time change and a crossover hold are tier-B actions, taken at the participant's request or by a named clinician (intended-purpose statement §2; F-04, F-19). Pending-row migration follows a CHG for a cohort defined in advance, never a response (F-29).

**Invariants.**

- Static test: the scheduling and dispatch modules import nothing that reads `resp.answer`/`resp.submission` values or `sched.token_open` events.
- Integration test: submitting or not submitting changes no `sched.plan` or `sched.outbox` row.
- Integration test (REQ-SCH-018): migration of pending rows never touches sent rows, consumed tokens, submissions or consents, and never depends on responses (once WP09-T08 is built).
- DST suite for every transition date 2027–2029: 2027-03-28, 2027-10-31, 2028-03-26, 2028-10-29, 2029-03-25, 2029-10-28.
- 400-day time-travel simulation with at least 160 synthetic participants, run in CI inside the built worker image on every release tag (REQ-SCH-015).

**Not built.** No adaptive timing. No "catch-up" sends. No reminders conditional on non-response (see RDR-09).

**Docs.** Intended-purpose statement § "Protocol-scheduled delivery". DPIA input: per-purpose token validity.

**Revisit if:** the protocol wants adaptive or conditional delivery. That would be a new MDR question.

---

## RDR-04 — Inbound SMS: stored, reviewed by humans, one static receipt

**Status:** proposed · **Owner:** PI + operator · **Sources:** SRC-APP-06, SRC-APP-15, SRC-GUIDE-29 (EXT) · **Constraints:** RC-03, RC-10, RC-22 · **Baseline:** BL-13

**Context.** Today every inbound SMS other than STOPP is discarded (BL-13). Participants will reply to reminders and feedback, and some replies may express distress. A participant who only ever replies by SMS never sees crisis information shown on web pages.

**Options.**

- (a) Keep discarding. Rejected: it is a safety defect.
- (b) Store and review, with no acknowledgement. Rejected as the default, because a night-time message gets no cue that nobody reads it in real time.
- (c) Store, put in the review queue, and send one static receipt.
- (d) Content-dependent auto-replies. Rejected: that is triage, which is interpretation.

**Decision.** (c).

- **Every** inbound SMS, including STOPP messages, is stored encrypted. It is matched to one participant (the single non-withdrawn holder of that phone hash, otherwise the most recently withdrawn one; RDR-15 pt 3), audited, and turned into a review item that shows the full text (RDR-10). A STOPP message also triggers the withdrawal (RDR-15), but a named human still reads it: "Stopp. Jag orkar inte mer" must reach the review queue.
- An inbound SMS from a number that matches no participant is stored encrypted (key per the key-custody ADR, `docs/adr/2027-02-key-custody.md`, WP02-T10) and creates a review item with no participant. No receipt is sent to it, and a STOPP from it gets no confirmation.
- Each inbound message is stored once, keyed by the provider's message id (`provider_message_id`, UNIQUE; 46elks documents `id` as the unique id of the message in its systems, SRC-GUIDE-29, EXT, and the first staging inbound message confirms it). A callback without an id is stored anyway, never dropped, and raises an ops alarm. A replayed callback that carries an id creates no second row, review item, STOPP effect or outbound message. An id-less replay can at worst add a second row and review item, never a second STOPP confirmation. The body is encrypted once, as the key-custody ADR sets out (WP02-T10).
- One fixed receipt text goes out at most once per participant per 24 hours, inside the send window: "Ditt meddelande läses av studiepersonal vardagar. Vid akut läge ring 112, sjukvårdsrådgivning 1177, Självmordslinjen 90101." The numbers must be verified before freeze.
- The receipt text is part of the frozen, ethics-approved release.
- **Fallback** if the PI or the ethics decision rejects the receipt: crisis information appears only in the information texts, the welcome page and every page footer.

**MDR reasoning (study-specific).** Both automated replies are tier-A exceptions (intended-purpose statement §2):

- The receipt's text is fixed, and whether it is sent depends only on a message having arrived (capped per 24 h), never on the content.
- The STOPP confirmation's text is fixed, and it is sent only because the withdrawal command was recognised.

Keyword normalisation of STOPP (and of a pause keyword, if Q-30 adds one), by case, punctuation and first word, is the only content parsing in the system. It is limited to recognising a withdrawal or pause instruction, a communication-control function. The message still goes to human review. Neither reply interprets, prioritises or recommends.

**Invariants.**

- The receipt's text is a constant from the release.
- A test proves that the receipt's content and sending are identical for any inbound body.
- The 24-hour cap is enforced per participant.
- Table-driven test (REQ-SAF-001): "STOPP" followed by trailing text gives one withdrawal, one confirmation and exactly one review item showing the full text.
- A message from an unmatched number gives one review item with no participant, no receipt and no STOPP confirmation (test).
- Replay test: a duplicate callback that carries an id creates nothing.

**Not built.** Keyword scanning (beyond the STOPP command and any Q-30 pause keyword), sentiment, priority or flags on inbound text.

**Docs.** Intended-purpose statement, alongside the STOPP confirmation. DPIA input: inbound bodies are retained by 46elks (RDR-21 point 8).

**Revisit if:** the pilot shows a different reply pattern; the ethics decision says otherwise.

---

## RDR-05 — Clinician feedback: click-to-send, neutral SMS plus read link, protocol-calendar worklist

**Status:** proposed · **Owner:** PI + operator · **Sources:** SRC-APP-15, SRC-EGV-02 §Veckoöversikt (constraints 1–7), SRC-EGV-08 §10.2, SRC-EGV-07 §4.2.4, SRC-LAW-03 (EXT), SRC-LAW-11 (EXT), SRC-LAW-12 (EXT), SRC-GUIDE-29 (EXT) · **Constraints:** RC-06, RC-07, RC-10 · **Baseline:** BL-24

**Context.** The protocol has a clinician give personal feedback "via SMS två gånger i veckan". Personal feedback about sleep and recovery is health information. Sending it as an SMS body conflicts with ToS §10.2 and DPA §4.2.4, puts the content on lock screens (shared or employer phones), and keeps it in the 46elks account history, for 90 days by default unless the history is shortened or switched off, which the plan's default does (a commercial feature, not a legal duty; RDR-21 pt 8; SRC-GUIDE-29, EXT).

**Decision.**

1. Every message is a deliberate click-to-send by a named study clinician who holds `feedback.send` and whose legitimation is recorded. One click sends one message: the composer form carries a single-use `compose_key`, UNIQUE on `fb.feedback_message`, so a double click or a retried request creates one message and one SMS.
2. The participant receives a fixed neutral SMS: "Du har ett nytt meddelande från studien: <länk>". The link is a message-only token, valid 14–30 days, with no material access. The read page shows the message and the crisis block, and records each open as a `sched.token_open` event; the first non-bot open is derived offline. This replaces the Veckoöversikt constraint 6 of the donor pattern ("No material access token is attached"). The intended-purpose statement records the message-only read token.
3. **Composer.** Built new in the study system's staff web. It is **stricter than the Egenvård Veckoöversikt donor pattern**, which allows clinician-side aggregation (its constraint 1, `submissionsSummary`, `totalAnswers`). The composer shows one block per submission or inbound message since the last sent feedback, in the order received, with item code, label and raw value only. It shows:
   - no counts of submissions, answers, Ja-ticks or items;
   - no per-item tallies;
   - no day-by-item grids;
   - no percentages or trends.

   An optional phrase bank, approved by the PI, is its own content-release item kind: frozen and hashed in the release, under the RDR-06 pt 5 lint, rendered in the release's reviewer export and attached to the ethics application (DBR-023). Clinicians copy from it by hand; the composer has no insertion feature (T7). Once intended-purpose-statement §3 covers it (F-07 extended or a new row, by its issuer with the PI; IPS §5), the composer also lists the participant's earlier feedback bodies, newest first, as raw text with no counts, for `study_clinician` and `pi`; the PI samples them monthly as the Q-29 check recorded in the clinician handbook. Nothing is filled in from responses. A view-context test (REQ-FBK-004) proves that no number derived from more than one answer reaches the composer template.
4. **Arm guard.** Message kind `study_feedback` is refused (409, audited) unless the participant is in an active programme phase. Kind `study_admin` is allowed in all arms. It needs a category (scheduling / technical / safety), never carries intervention content, and is exported with its category.
5. **Worklist.** Built only from the protocol's feedback calendar (two slots per week, e.g. days 4, 7, 11, 14, 18, 21, 25, 28; Q-13) and the clinicians' own sends. Nothing on it depends on what participants answered.
6. **Fidelity record.** Sent and delivered timestamps, open events, length and SHA-256 are kept, with no text in analysis exports. The body lives only in `fb.feedback_body`. A restricted content export to PI-designated fidelity raters is deferred to G4 and built only if the RCT protocol or SAP names a fidelity-rating procedure (a Kritisk export change; the RCT texts and system description v2.0 then name the raters); the pilot has none.
7. **Pilot criterion.** If fewer than 50% of feedback messages are opened in the pilot, plain-text SMS may be considered. That needs a new RDR plus ToS/DPA/DPIA amendments and a written content rule.
8. **If feedback is care (JF-01).** HSLF-FS 2016:40 as amended by HSLF-FS 2025:57 (3 kap. 15 § 2, 4 kap. 11 §) would then probably require multi-factor authentication for the read page, even if the care is journaled in the journal system of the vårdgivare in whose activity the care is given (SRC-LAW-11, EXT; analyst's reading). Deferred (cut 30 of the design simplification analysis, owner direction 2026-12-11): nothing is designed or built in advance. The trigger is the JF-01 core answer that feedback or review is care, or KI's authorised representative choosing the care route (Art. 9(2)(h)) for feedback under Q-41 (JF-23); both are decided before the G2 texts. If triggered, a new RDR scopes multi-factor authentication to every login-free page that shows participants their own data (the read page, the checklist page with the goal echo, the assessment and self-service pages), not only the read page, with an eID/BankID gate (guardian rules for 16–17-year-olds checked) or delivery through the vårdgivare's own channel as the options; a typed birth year plus possession of the phone is not treated as multi-factor authentication. That change needs an intended-purpose review (T19), T14 (an eID sub-processor), a CHG (Kritisk-Studie once G2 has passed) and the ethics texts: in the pilot application if decided before it, otherwise a komplettering or an ändringsansökan. Feedback stays within non-clinical scope (Q-29 option 1).
9. **Research use limitation.** Whether protocol feedback is a measure concerning the participant under dataskyddslagen 4 kap. 3 § (SRC-LAW-03, EXT) is a G0 legal question (JF-23); until it is answered, intervention delivery is declared as a purpose separate from research (Q-41).

**MDR reasoning.** Showing individual raw entries to the clinician who writes is communication and simple search. No derived number is shown. The message is human-authored with no algorithmic drafting (RDR-07). The worklist is a calendar, which is administrative. Each send is a tier-B action by a named clinician (intended-purpose statement §2).

**Invariants.**

- No feedback text appears in any `sched.outbox` row or 46elks payload (test).
- Consent, arm, phase and withdrawal are checked before the row is created (fixes BL-24).
- A double-submitted composer send yields one feedback message, one outbox row and one provider call (test, REQ-FBK-001).
- No AI SDK in the dependency tree (deny-list test).
- The worker role cannot insert feedback (I-11).

**Not built.** Scheduled, batched or templated-from-responses feedback. AI drafting. A reply box on the read page (replies go by SMS to RDR-04).

**Docs.** Intended-purpose statement; DPA annex; DPIA input.

**Revisit if:** the pilot read-rate criterion is met; the protocol changes the cadence.

---

## RDR-06 — Participant-facing display: factual position text only

**Status:** proposed · **Owner:** operator · **Sources:** SRC-EGV-01, SRC-EGV-02 §Veckoöversikt 1 and 3, SRC-APP-05, SRC-LAW-01 16 § (EXT) · **Constraints:** RC-02, RC-08, RC-09 · **Baseline:** BL-22, BL-38

**Decision.**

1. Participant-facing dynamic text is limited to factual position: "Dag 5 av 28", "Formulär 2 av 4".
2. No progress component exists. Egenvård's `GroupProgressBar` and bundle percentage are never ported.
3. None of the following appear: streaks, counts of completed days, adherence percentages, badges, scores, trend words, or praise conditioned on responses.
4. The application wants the intervention to be "motiverande" (SRC-APP-05). This is met with **static, uniform** encouraging copy that is identical for every participant, regardless of what they did. Such copy needs PI approval and must be allowed by materialguide-sv v1.2, which resolves the tension with materialguide-ai §4 rule 6 for research instances.
5. **Terminology lint.** Covers content, SMS templates, the phrase bank (DBR-023) and the study i18n namespace, and also checks Swedish diacritics.
   - Banned in platform-authored copy: behandling, terapi, terapeut, patient, diagnos, effect or cure claims, and words implying progress or improvement.
   - Exemption list: EPM-approved information and consent texts, which must truthfully describe purpose, methods and risks under EPL 16 § (SRC-LAW-01, EXT), and licensed instrument wording.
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
- The Art. 2(6) research exemption is assumed not to apply, because the code outlives the project (SRC-LAW-10, EXT).
- The AI memo's open legal items are unresolved.

**Invariants.** Dependency deny-list test; environment test.

**Revisit if:** the sponsor wants AI drafting. That needs a new RDR, an ethics amendment, an information-text change, a sub-processor entry and an Art. 50 analysis.

---

## RDR-08 — Outcome instruments are captured raw; no scores or labels

**Status:** proposed · **Owner:** PI + operator · **Sources:** SRC-GUIDE-02 (INT), SRC-GUIDE-23 (EXT), SRC-EGV-02 §Subscale Scoring, SRC-EGV-04 §2, SRC-APP-04, SRC-APP-21 · **Constraints:** RC-04 · **Baseline:** BL-20, BL-29

**Context.** Egenvård IUD v2.2 (the donor baseline) permits mechanical summation with published ranges. The material guides forbid standardised instruments. Läkemedelsverket's reply says processing and presenting data to support a clinician's decision "räcker ofta". It also says that showing individual answers without processing them can be decisive for *not* being a device (SRC-GUIDE-02).

**Decision.**

1. Study instruments, from T0 to T4, are defined in code as `captureOnly`:
   - verbatim licensed Swedish wording supplied by the PI;
   - instrument code, version and licence reference;
   - stable item codes and option codes;
   - explicit option scores (PSS-10 items 4, 5, 7 and 8 reverse-keyed), frozen into the material version and the response snapshot so that the offline analysis can reproduce scoring.
2. **No total, subscale, label, range, threshold or colour is shown anywhere**, including clinician views, for these instruments. Scoring happens offline, from the codebook.
3. **One exception, minimised.** If the approved protocol has an instrument cut-off as an inclusion criterion (Q-07), the eligibility reviewer alone sees a bare mechanical sum. This is the only computation over health-instrument data in the system, and it is a step-3 "yes" in the MDCG walk. The Manual on borderline and classification, version 5 (April 2026), of the Borderline and Classification Working Group (an MDCG subgroup; not a European Commission document), §1.1.9.2, treats a medical calculator that computes a score by a specific formula as an action on data beyond simple search (MDCG 2019-11 step 3). It qualifies the calculator as a device because the calculation also benefits individual patients (step 4) and the manufacturer intends it for diagnosis or treatment decisions at the point of care, rule 11 class IIa or higher. Its background notes that such calculations are often simple enough to do on paper, yet the outcome still treats the formula-based score as beyond simple search. That is the counter-case, which is why steps 4 and 5 carry the argument here (SRC-GUIDE-23, EXT; W-27). The intended-purpose statement argues steps 4 and 5 explicitly:
   - it is a protocol-defined research-inclusion criterion;
   - no care decision is taken in the system.

   Controls:
   - **One new pure function**, `sumOptionScores(answers, instrument)` in `packages/core`. It looks up each `option_score` by `option_code` and **throws** on an unknown code or a missing or non-finite score. It has no `parseFloat` or option-index fallback and no subscale (`filterItems`) path. A subscale path needs a protocol cut-off that is subscale-based plus its own RDR. journalsystem's `scoreValue`/`scoreResponses` are concept only, never ported.
   - **Fail closed.** If any item is missing or lacks an explicit score, no number is shown.
   - **Display rules.** No label, no comparison with the cut-off, and never displayed next to the cut-off value.
   - **Not persisted, not exported.** A catalogue/schema test proves that no table or column stores a computed instrument sum, and an export test proves that no export carries one.
   - **Import allowlist.** `sumOptionScores(answers, instrument)` lives in `packages/core/src/eligibility-sum.ts` and is never re-exported. Only the staff eligibility-view module under `apps/web-staff/src/eligibility/` may import it or name it (boundary-invariants test).
   - **The PI decides (Q-07) whether a displayed sum is needed at all.** The recommended default for ISI-only cut-offs is no displayed sum: the reviewer sums the displayed raw items from the codebook, with no notes outside the system, and a second delegated person sums independently from the same raw data before the decision is recorded; only the decision per criterion with its reason code is recorded. For a PSS-10 cut-off the PI chooses between that and the displayed sum. If the sum is not needed, REQ-ELG-002 is withdrawn, and the intended-purpose statement's F-16 row is changed by its issuer with the PI (tripwire T19).

   The reviewer records the decision per criterion (RDR-12). Because the system never compares the sum with the cut-off, the data manager checks the exported raw T0 answers against the cut-offs offline each month and records any finding as a deviation (REQ-DEV-004).
4. The study system's content rules (adapted from Egenvård materialguide-sv) and its intended-purpose statement allow research outcome instruments as raw items with no platform scoring. This removes the contradiction that exists in Egenvård's documents (BL-29).

**Invariants.**

- Characterisation tests for reverse keying.
- An import test: no study route or participant component imports a label or range function.
- A snapshot test: no instrument view renders a number derived from more than one item, except the eligibility view.

**Not built.** Severity labels, longitudinal score displays, score-based alerts.

**Revisit if:** the protocol needs clinician-visible scores (new MDR question).

---

## RDR-09 — Non-response: no automated reminders; human-confirmed, protocol-fixed re-sends

**Status:** proposed · **Owner:** PI + operator · **Sources:** SRC-APP-19, SRC-EGV-02 §Clinical Responsibility and §Unanswered Material Reporting, SRC-GUIDE-05 (EXT), SRC-GUIDE-06 (EXT), SRC-GUIDE-07 (EXT) · **Constraints:** RC-03, RC-24

**Context.** Follow-up completion drives trial validity, since about 20% missing data is planned for (SRC-APP-19). Automated reminders for unanswered questionnaires are exactly what the adopted boundary forbids (RC-03, from Egenvård IUD v2.2). The donor platform's earlier correspondence with Läkemedelsverket also asserted "no automated follow-up".

**Decision.**

1. Every timepoint invite goes once, at window opening, as part of the fixed plan (RDR-03).
2. The coordinator sees an **arm-masked**, uncapped, factual list of open windows with no submission. This follows the donor platform's assessed "Unanswered Material Reporting" pattern.
3. Re-sends are **protocol-fixed**: the same rule in both arms, e.g. window day +3 and +6, at most `max_resends` per timepoint (ProtocolConfig, default 2; Q-12). Each re-send carries the invite's link (token derived from `sched.assessment_event`). Each is a human-confirmed batch, with a `ContactAttempt` row and an audit row per participant.
4. Phone follow-up follows the protocol (e.g. at T4) and is recorded as a `ContactAttempt`. Before each pilot follow-up window (T1 only under the Q-12 default) and at the T4 contact attempt, the coordinator confirms the number is still the participant's. In the RCT, at least one control against reassigned numbers (RSK-18) is fixed in rct-1.0 at G4 (DBR-009). Recommended: the birth-year check of pt 6 with confirmation on signal (a provider non-delivery report or a participant-reported change, seen by staff; no system flag from inbound content). Otherwise the number is confirmed before the T2, T3 and T4 windows. The number is confirmed before the RCT T1 window unless KI's authorised representative decides in the DPIA that the window may rely on a signal only. PI decision (Q-33): the default is a reminder only; if instruments may be collected by phone, a staff entry path records `mode='phone'` and `entered_by`, and the codebook exports mode.
5. **Contingency RDR-09b** (drafted, not proposed). Content-independent, arm-identical automated reminders. Activated only if pilot or early-RCT completion falls below the threshold pre-specified in the SAP, and only after: a new RDR approval, an amendment to the intended-purpose statement with a fresh MDCG walk, and an ethics amendment. The RDR-09b decision is taken at G4 from pilot data. If it is allowed in the early RCT, it applies only from a pre-specified allocation date onward and is recorded as a CHG with a dated change note (CONSORT 2025 item 10, SRC-GUIDE-05; CONSORT-EHEALTH 3b-i, SRC-GUIDE-06; both EXT).
6. **Identity check** (REQ-ASM-009, if adopted under Q-10, PI by G4): RCT T2–T4 start pages, from rct-1.0, ask for a typed birth year and never display name, age or study details. It is not built in the pilot, which has T0 and T1 only, unless Q-12(2) adds T2–T4, and no birth-year hash is written before it is activated. The check is content-independent, not a response-dependent send, so tripwires T2/T3 do not apply. Its text is participant-facing and needs PI and ethics approval (Kritisk-Studie).

**Reasoning.** A human decision per batch keeps the platform from "generating reminders based on unanswered materials". Arm-masking keeps follow-up effort the same in both arms. This is a design choice: CONSORT 2025 gives no design rules (p. 6), but it asks the report to state who was blinded after assignment, including data collectors (item 20a), and the losses and exclusions per group with reasons (item 22b) (SRC-GUIDE-05, EXT). The protocol counterparts are SPIRIT 2025 items 24a (who will be blinded) and 25b (retention and complete follow-up) (SRC-GUIDE-07, EXT). Each re-send batch is a tier-B action by a named staff member (intended-purpose statement §2, F-13).

**Invariants.** Coordinator lists never show the arm (test). Re-send requires an explicit confirm action (test). An invite and its re-sends carry the same link, and a timepoint yields at most one valid submission per instrument (test).

**Not built.** Automated reminder jobs.

---

## RDR-10 — Safety review queue: complete, content-blind, time-ordered; coded safety records

**Status:** proposed · **Owner:** PI · **Sources:** SRC-APP-06, SRC-EGV-02 §Boundaries ("NOT a patient or participant monitoring system"), SRC-GUIDE-02, SRC-GUIDE-05 (EXT), SRC-GUIDE-14 (EXT), SRC-LAW-03 (EXT), SRC-LAW-16 (EXT), SRC-LAW-17 (EXT) · **Constraints:** RC-01, RC-03, RC-04, RC-22 · **Baseline:** BL-23

**Context.** The application commits to a clinician monitoring participants' data continuously, with a routine to catch and refer serious deterioration. The platform must not become a monitoring device. The current unread queue silently drops items beyond 50 (BL-23).

**Decision.**

1. **Review items.** A review item is created in the same transaction as each of the following, in both arms:
   - every assessment submission;
   - every inbound SMS, including one from a number that matches no participant (that item has no participant; RDR-04);
   - every withdrawal note.

   Daily checklist entries get no review item of their own (DBR-026). Every entry is shown in the feedback composer at each twice-weekly protocol slot (RDR-05 pt 3), which is sooner than a weekly item. A missed slot is recorded as a `missed_feedback_slot` deviation that the system detects from the feedback calendar against the clinicians' sends, independent of any response. The T0 assessment item is closed from the eligibility screen only by an explicit mark-reviewed by a holder of the review capability, with its audit row.
2. **Queue.** Strictly oldest-first, uncapped, paginated, team-wide, with a true total.
   - Visible metadata: item type, study code, first name, phase/day, age of the item.
   - No values, totals, labels, colours, keywords, sentiment, or sort or filter by content. Identical in all arms.
   - An item leaves the queue only when a named reviewer marks it reviewed, which writes an audit row.
3. **SLA monitor.** A content-blind `safety_queue_sla` monitor counts items older than the SOP limit per type: proposed one working day for inbound messages, two for assessments. It notifies the clinician team with **counts only**.
4. **Platform data.** The platform collects no suicide or self-harm items. Acute risk is an eligibility criterion that a delegated clinician assesses **after consent** and records only as a coded eligibility decision (RDR-12 point 5). If acute risk comes up during the pre-consent call, the caller acts outside the platform per the clinician handbook (pt 6): directs the person to 112, 1177 or akutpsykiatri and, where possible, hands over by phone to the on-duty study clinician outside the system, and the prospect is recorded only as `not_proceeding`, with no reason. Crisis information is a versioned text in every page footer, the information sheet, the consent page and the inbound receipt (RDR-04). In the page footer the block is its own content item (text, SHA-256, the PI's approval reference), versioned apart from the content release. Every page renders the latest PI-approved, activated version. Each activation is an append-only row (version, time, by whom, CHG id) that records when each version was live, and the version a page showed is recorded on its `sched.token_open` row (owner direction 2026-12-11, decision (h)). Each new version is a Kritisk-Studie change (REQ-INT-012).
5. **Coded records.** Clinicians enter coded `SafetyContact`, `ReferralRecord` and `HarmRecord` rows. They hold:
   - kind, date, destination code (`emergency`, `ordinary_care`, `1177`, `occupational_health`, `student_health`, `other`; `occupational_health` means the study only advised the participant to make contact);
   - participant informed; disclosure ground, coded as one of:
     - `consent` (the participant's recorded consent to disclose, OSL 12 kap. 2 §, SRC-LAW-17, EXT);
     - `statutory_report_sol` (orosanmälan, SoL 2025:400 19 kap. 1 § as amended by Lag 2025:1501, SRC-LAW-16, EXT; the secrecy-breaking ground is OSL 10 kap. 28 §, because 10 kap. 27 § does not apply to 24 kap. 8 § data, SRC-LAW-17, EXT);
     - `necessity_other` (the ground named in the G0 legal opinion);
     - `none_disclosed`.

     Any non-consent ground needs a legal-ground reference;
   - journaled (by the clinician, in the journal of the vårdgivare in whose activity the care is given), plus external reference;
   - seriousness, relatedness by clinician judgement, action, outcome.

   They hold **no clinical free text**. Narrative belongs in the journal of the vårdgivare in whose activity the care is given (RDR-11). A referral never implies withdrawal, so the participant stays in the ITT population.

   HarmRecords carry `ascertainment_source` (`questionnaire`, `clinician_contact`, `inbound`, `other`), so that systematic and non-systematic harms are reported separately in the restricted export (CONSORT 2025 item 15, SRC-GUIDE-05, EXT). CONSORT-C 2026 item 15.1 and SPIRIT-C 2026 item 17.1 also ask whether trial interventions or procedures induced fear, pain or distress, or were invasive, and how this was mitigated; both are † items ("Report item if applicable or state explicitly that it is not applicable"), and they apply because participants aged 16–19 are included (SRC-GUIDE-14, EXT). `ascertainment_source` does not cover this; the protocol states how it is handled, for example a coded harm category or an explicit protocol statement (PI decision, with Q-32); an arm-neutral adverse-events item is a PI decision (Q-32). Safety records are append-only; outcome changes are follow-up rows.

   **Disclosure rules.** These are restored from the design panel and stated in the information text and its under-18 section:
   - Study information goes to a care provider only with the participant's recorded consent, unless a statutory duty applies.
   - For **företagshälsovård**, the study only advises the participant to make contact themselves. It sends no referral and no data, because företagshälsovård is procured by the employer (SRC-APP-03).
   - Nothing ever goes to an employer, union, reference group or the funder.
   - Each disclosure ground has a fixed data scope, set in the clinician handbook's ground table: consent: the participant's identity, phone number and the reason for the referral as told to the participant; emergency: identity, phone number and the nature of the acute concern; a statutory report: what the duty requires. The coded record (ground, recipient category, date, named actor) implies that scope; there is no new column and no free text (DBR-001).

   Under OSL 40 kap. 7 g § (lag 2025:1495), at the authorities and activities in SoL 19 kap. 1 § första stycket, information relating to an orosanmälan, or to socialnämndens information under SoL 19 kap. 6 §, is secret unless it is clear that it can be disclosed without men; at most 70 years. Whether the forskningshuvudman's research activity is such an authority or activity is open (SoL 19 kap. 1 § does not name universities; JF-04) (SRC-LAW-17, SRC-LAW-16, EXT); the restricted export of safety records respects this (RDR-18). Until the G0 opinion (JF-23), each kind of safety contact, referral and advice is treated as a measure concerning the participant under dataskyddslagen 4 kap. 3 § (SRC-LAW-03, EXT); the SOP states its ground (vital interest, a declared safety purpose or a statutory duty) by G3 (Q-41).
6. **Safety SOP, written as one clinician handbook.** Signed by the PI; a G3 gate item. One PI-signed clinician handbook replaces a bespoke SOP. It has a short research-specific emergency route of its own (direct the participant to 112, 1177 or akutpsykiatri, with no assessment beyond that) and refers to the clinicians' employer's routines only for the mechanics of an orosanmälan, so that it does not frame the study's routine work as care (JF-01). It also holds the feedback rules (the Q-29 decision, recommended option 1; the phrase list; and the PI's monthly sample of sent feedback, RDR-05 pt 3), the review routine and the SLA, the ground table of pt 5 (DBR-001), the deputy rota and the caller's handover in the pre-consent call (pt 4). It also covers the definition of "allvarlig psykisk försämring", escalation, the duty to report concern about a child under 18 to social services (orosanmälan; SoL 2025:400 19 kap. 1 §, SRC-LAW-16, EXT), study-level pause and stop rules, and the recorded decision on whether a DMC or safety committee is needed. The SOP names who reports an orosanmälan, and in which capacity, for each controller (JF-04).

**MDR reasoning.** The platform guarantees that humans see all raw data: review items for assessments, inbound messages and withdrawal notes, and the composer at each feedback slot for daily checklist entries. It judges nothing, ranks nothing and alerts on nothing that depends on content. The SLA concerns workload, not health; its count-only notification is a tier-A exception (intended-purpose statement §2, F-11). The intended-purpose statement says this explicitly: "the system supports a human review routine; it does not monitor participants."

**Invariants.**

- Exactly one review item per source event (test).
- The queue count equals the database count (test).
- No sort or filter parameter accepts content fields (test).
- The SLA payload carries counts only (test).

**Not built.** Risk flags, thresholds, deterioration scores, prioritisation.

---

## RDR-11 — Research record vs patient journal; no journal module

**Status:** proposed — **blocked on a legal opinion (Q-08), required before G3** · **Owner:** forskningshuvudman · **Sources:** SRC-LAW-07 (EXT), SRC-LAW-04 (EXT), SRC-LAW-11 (EXT), SRC-LAW-17 (EXT), SRC-LAW-03 4 kap. 3 § (EXT), SRC-GUIDE-12 (EXT), SRC-EGV-02 §Meeting Documentation · **Constraints:** RC-11, RC-17, RC-19

**Context.** PDL 3 kap. 1 § requires a journal "vid vård av patienter" (SRC-LAW-07, EXT). Prop. 2007/08:126 says that where research is integrated with care, PDL governs the processing that concerns the care, such as journal-keeping (p. 203), but not documentation made solely for research (p. 51) (SRC-LAW-07, EXT). No authoritative source settles whether a licensed clinician's twice-weekly feedback or a referral in a research study is hälso- och sjukvård.

**Default decision, pending the opinion.**

- Routine protocol activity is a research record in the study system. That covers checklist feedback, questionnaire review and administrative contact.
- Any individual clinical assessment or referral is documented by the clinician in the **ordinary** journal of the vårdgivare in whose activity the care is given, outside the study system: the journal duty rests on the treating professional, who answers for and signs the entries, and the journal is tied to that vårdgivare (PDL 3 kap. 3, 4 and 10 §§; prop. 2007/08:126 pp. 78 and 106; SRC-LAW-07, EXT). That vårdgivare can be the forskningshuvudman itself (PDL 1 kap. 3 §; prop. 2007/08:126 pp. 50 and 224; see Revisit when). The study keeps only a coded reference (RDR-10).
- The study system has no journal module (RDR-02), so research and care records never mix on the instance.
- The clinicians' employer and the capacity they act in (research staff for the forskningshuvudman, or care staff of a vårdgivare) are fixed in writing (Q-08). The employer or the capacity does not by itself decide the journal duty: the duty follows care given by a professional listed in PDL 3 kap. 3 § (3 kap. 1 §: "vid vård av patienter"), and the forskningshuvudman can itself be the vårdgivare for that care, since a statlig myndighet is a vårdgivare for the hälso- och sjukvård it is responsible for (PDL 1 kap. 3 §; prop. 2007/08:126 pp. 50 and 224; SRC-LAW-07, EXT).
- The legal opinion also covers what happens when acute risk comes up in the pre-consent call (the caller directs the person to 112, 1177 or akutpsykiatri and, where possible, hands over by phone to the on-duty study clinician; RDR-10 pt 4), and a clinician's acute-risk assessment of a participant at eligibility.
- Whether a clinician's individual assessment or referral is a measure concerning the participant under dataskyddslagen 4 kap. 3 § (SRC-LAW-03, EXT) is part of the G0 opinion (JF-23, Q-41). Until it is answered, care-related measures are declared as a purpose separate from research.

**Reasoning.** Keeping the research record and the care journal apart respects the secrecy boundary between care and research activities (SOU 2023:76 Vidareanvändning av hälsodata för vård och klinisk forskning, avsnitt 8.3.1 and 15.6, SRC-GUIDE-12, EXT; the primary rule is OSL 8 kap. 2 §, SRC-LAW-17, EXT). It also avoids PDL retention, at least ten years after the last entry in a journalhandling (PDL 3 kap. 17 §, SRC-LAW-07, EXT), attaching to research data that the archive rules govern instead (RC-19).

**Revisit when:** the journal-duty opinion (Q-08) or the 4 kap. 3 § opinion (JF-23, Q-41) arrives. If the journal-duty opinion says routine feedback is care, the care is documented in a patient journal outside the study system: the existing journal of the vårdgivare in whose activity the care is given, where the clinician writes directly or copies from the study system's feedback record; if the opinion places care in KI's own activity (JF-01 e), KI decides where that journal is kept, outside the study system. The study system gets no journal module; adding one would be an owner decision under the No-journal non-negotiable (tripwire T8), and the donor defect BL-28 is never ported. The planned answer to the double work of two systems, if the clinicians must journal, is a conduit that keeps the study system journal-free (owner direction 2026-12-11, journal conduit): (i) if journaling is rare (only safety contacts and referrals), a link from the participant's page in the study system that opens, at the right person and through the study code, the journal of the vårdgivare in whose activity the care is given, with no data transferred; (ii) if routine feedback is care, a one-way copy: one deliberate click by the named clinician sends a draft entry (text, date, clinician, study code) to that journal, where the clinician reviews and signs it; the study system keeps only the coded reference, writes an audit row, and nothing flows back. Nothing flows from the journal into the study system in either case. Either is a new function: it needs a row in intended-purpose-statement §3 and the T19 steps before it is built, a data flow in the roles memo §11.2 and a DPIA line, and (ii) also needs the legal basis JF-01 i asks for. Which journal system the clinicians use decides what is feasible (Q-08). Neither is built until JF-01 is answered and the owner has chosen. If care applies, HSLF-FS 2016:40 as amended by HSLF-FS 2025:57 also requires MFA for patient-facing access, a documented behovs- och riskanalys, systematic and suspicion-triggered log checks and logs kept at least five years; aktivt val and nödöppning are narrower than the donor documents say (4 kap. 5, 7 and 8 §§) (SRC-LAW-11, EXT).

---

## RDR-12 — Recruitment, information, identity assurance and consent

**Status:** proposed · **Owner:** PI · **Sources:** SRC-APP-02, SRC-APP-20, SRC-LAW-01 6, 14, 16–17, 38 §§ (EXT), SRC-GUIDE-03 (EXT), SRC-LAW-02 Art. 5(1)(c), 13, 14 (EXT), SRC-LAW-14 (EXT), SRC-LAW-20 (EXT), SRC-LAW-21 (EXT), SRC-LAW-25 (EXT), SRC-LAW-26 (EXT), SRC-LAW-29 (EXT), SRC-GUIDE-09 (EXT), SRC-GUIDE-11 (EXT), SRC-GUIDE-17 (EXT), SRC-GUIDE-18 (EXT), SRC-GUIDE-20 (EXT), SRC-GUIDE-21 (EXT), SRC-GUIDE-22 (EXT) · **Constraints:** RC-14, RC-15, RC-17, RC-20, RC-23 · **Baseline:** BL-21, BL-30

**Decision.** A human-mediated funnel with a minimal public surface.

1. **Entry.**
   - Pilot: industry and social-partner channels **only distribute study information**. Prospects contact the study themselves (SMS, phone, e-mail, or a sign-up handed directly to researchers), and staff then enter them. Employers, unions and the reference group **never pass on names or numbers**. `prospect.source` is recorded with a staff attestation, and the default and only allowed value is `self_referral`. A third-party referral route would need an Art. 14 notice (including the source) and a declaration in the ethics application. There is no public form and no bulk-import path (REQ-ENR-007). Processing contact details to identify potential research subjects is an ancillary operation that may be motivated by scientific research purposes if it has a clear scientific research objective, assessed case by case (EDPB Guidelines 1/2026 draft paras 14–15, SRC-GUIDE-09, EXT). The plan therefore treats recruitment contact data under the same legal basis as the research (plan's assessment; Q-02).
   - At first recording, the prospect gets a short Art. 13 notice: a scripted reply, or an oral notice in the first contact, recorded as columns on the prospect row (notice version, time, staff member). The written notice follows with the consent link. Every written notice states the legal basis, the Art. 6(3) task basis and the storage period or the criteria for it (Art. 13(2)(a); Q-17(a)), and names a contact point reachable by phone and by e-mail or post (EDPB Guidelines 1/2026 draft, SRC-GUIDE-09, EXT).
   - RCT: adds one static study information page on the recruitment host of RDR-21 pt 6, which is built at G4 in any case (owner direction 2026-12-11, decision (c)). It carries an interest form only if the PI, before the RCT application is filed (2027-11-01), chooses one because paid ads run (Q-16; DBR-027); otherwise prospects self-refer by SMS or phone, as in the pilot. The page and any form have no third-party scripts, pixels or non-essential cookies; a coarse channel code carried as a path segment from a fixed list (never a query parameter; never an employer name); and an Art. 13 notice stating Art. 6(1)(e) + 9(2)(j) + 89(1) as the legal basis, not consent, and the Art. 6(3) task basis shown from the sub-study's controller record (for KI, högskolelagen 1 kap. 2 § första stycket 2, SRC-LAW-20, EXT; SRC-LAW-21 only if a Region controller is ever named, RC-17; confirmed by KI's authorised representative, Q-02).
   - The page and any form **send no SMS**, which closes the SMS-pumping and harassment vector.
   - Abuse controls on the form, if built: honeypot, minimum fill time, Postgres-backed rate limit on the trusted source IP, +46 7x numbers only, phone-hash dedupe, generic responses.
2. **Pre-consent data.** First name, mobile number, encrypted date of birth (needed to resolve the 16, 18 and 25 boundaries), "works in retail" yes/no, channel code, source. **No health data before consent.** A prospect who does not go further is recorded only as `not_proceeding`, with no reason. Prospect data may indirectly reveal health status (CJEU C-184/20, C-21/23 and C-474/24, SRC-GUIDE-17, EXT), so the DPIA input covers them. Web-staff creates the prospect's data key when the prospect is recorded (RCT interest-page prospects per the key-custody ADR, WP02-T10); no birth-year hash is written in the pilot (RDR-09 pt 6). Working assumption: prospect and interest-page records may be Art. 9 data, so the 9(2)(j) basis and the first-contact notice cover the pre-consent stage, and pre-consent tables get the same encryption, access and audit controls as participant data.
3. **Oral information.** A PI-delegated researcher phones that number and gives oral information from the approved script (`OralInformationRecord` with text versions). The call covers only non-health eligibility (age, retail work). For 16–17-year-olds it includes the maturity assessment (RDR-13). Acute risk is **not** assessed or stored before consent. It is an eligibility criterion after consent (point 5). If it comes up in the call, the caller acts outside the platform per the clinician handbook (RDR-10 pt 4 and pt 6).
4. **Consent.**
   - A single-use consent link, valid 7 days, goes by SMS to the called number.
   - The page shows the exact EPM-approved information text, one base text at a 15–17 reading level used for all ages with its under-18 section, and the linked privacy notice, with their hashes (DBR-006). A layered summary is added only if the PI chooses one; a separate youth text, if EPM asks for one, is a content variant.
   - The scopes are fixed in the release configuration (DBR-022):
     - Required: participation in the research as described, including the programme SMS, the checklist, the questionnaires and follow-up to 12 months.
     - Optional: the qualitative interview. A further optional scope is added only if the protocol and the approved texts define one, as a configuration entry.
     - Each scope has its own tick, then an affirmative "Jag samtycker". Ticks express agreement to research elements, never "consent to processing".
     - The consent transaction **refuses** to create a participant unless every required scope is granted (gate test). Refusing a required scope ends as "declined consent" with a CONSORT code.
   - Grants and refusals are written to the append-only `consent.research_consent`. It stores: ethics approval id, protocol version id, text ids and hashes, registry id (RCT), `identityMethod = oral_call_plus_sms_token`, age at consent, maturity assessment reference, trusted IP and user agent.
   - The participant record is created in the consent transaction and takes over the prospect's data key. Nobody who has not consented has a participant record.
   - A consent invite is refused to a phone hash already held by a non-withdrawn participant (one number per participant). A partial UNIQUE index on `identity.participant.phone_hmac` enforces this in the database, also on a phone change (REQ-WDR-009).
   - The notices name the recipients, or categories of recipients, of the pseudonymised datasets; exports stay personal data for the controller, which holds the key file (CJEU C-413/23 P, SRC-GUIDE-18, EXT).
   - Information texts give special attention to 16–17-year-olds and to participants recruited through workplaces. EPL 14 § second paragraph (existing law) requires that questions of information and consent be given special attention at the ethics review ("vid etikprövningen") where a research person "står i ett beroendeförhållande till forskningshuvudmannen eller en forskare" or "kan antas ha särskilda svårigheter att ta till vara sin rätt" (SRC-LAW-01, EXT). The employer is neither huvudman nor researcher. EPM's guidance applies the same principle to employer–employee relationships (FAQ "Vad ska informationen till forskningspersonerna innehålla?": "Samma princip gäller i situationer mellan arbetsgivare och anställd"; Vägledning 2023 p. 29: "mellan chefer och anställda"; FAQ "Vad är otillbörlig påverkan?": anställda "ska försäkras om att deras situation i … anställning inte påverkas"; SRC-GUIDE-03, EXT). Whether either group falls under the statute's second limb is for JF-05 j.
   - Participants are never offered a guarantee that their data will not be used to affect them, because feedback and the safety routine do exactly that (W-03).
5. **Screening and baseline** happen after consent. Eligibility, including the acute-risk criterion, is decided by a delegated clinician or the PI, per criterion, with reason codes. The only computation shown is the RDR-08 exception. Screen failures become "excluded after consent", with minimal CONSORT fields. What the study tells a person who is not included is neutral and carries no health information or "result"; this governs only that unprompted notice, never an Art. 15 access request. Point 7 of the claims check (RDR-01 item 4) checks it.
6. **Identity assurance.** EPM requires that the chosen solution can ensure that the right person consents, having first received relevant information, and that information and consent are documented (SRC-GUIDE-03, EXT). The plan's assessment is that the call plus an SMS link to the same number meets this; the ethics decision governs. BankID via Idura is the documented fallback if the ethics decision demands stronger identity, at about 4–6 weeks of work. Idura would first need registering as a sub-processor. No personnummer is collected unless register linkage is added (Q-06). If BankID signing is ever introduced, the document is a final PDF/A-2 before signing, signed under PAdES, validated before handover and never converted afterwards (the archive handling of a signed PDF is asked of KI's arkivansvarig; JF-21 e).
7. **Gates in code.** No prospect, consent invitation, consent or participant can be created unless the sub-study is open for enrolment with a PI-verified ethics approval that covers the shown texts. For the RCT, a registry id is also required. Opening enrolment needs two people. Registration gate: every sub-study flagged `registry_required` (always the RCT; the pilot per Q-18) needs a registry id (REQ-GOV-002).

   EPL 6 § second paragraph (third paragraph from 2027-07-01) already obliges the forskningshuvudman to take measures that prevent research in its own activity from being carried out without approval or in breach of an approval condition, and wilful failure is punishable under 38 § second paragraph (both since Lag 2019:1144). An approval lapses if the research has not started within two years after the decision became final (6 §). The gates count the two years from the decision date, which is never later than laga kraft, and refuse new prospects, consent invitations, consents, participants and participant SMS under an original approval with no research consent once the two years have passed (REQ-GOV-001; DBR-021). EPL 14 § second paragraph (special attention at the ethics review to information and consent for a research person in a dependent position to the forskningshuvudman or a researcher, or with particular difficulty asserting their rights) is also existing law. All three apply to the pilot and the RCT; SFS 2026:1229 changes only their wording and numbering. The gates in code are one of those measures; the approval conditions (villkor) are recorded on the ethics-approval record and shown to staff (REQ-GOV-003).
8. **Data from people who do not join.** Coded CONSORT counts are kept. Identifying data are removed only under a recorded KI gallring decision: no row of KI's dokumenthanteringsplan v1.11 covers prospects (SRC-LAW-29, EXT), so KI takes a särskilt gallringsbeslut within RA-FS 1999:1 5 and 8 §§ (SRC-LAW-25, EXT; RDR-18 pt 11 row 5; Q-17(b)). That decision is sought before the first prospect is recorded; until it exists, the notices give a concrete criterion tied to a study milestone rather than "until gallring is decided" (Q-17(b)).
9. **Social-media recruitment** (DPIA item).
   - Paid social-media ads target ages 18–25 only, by age and location; they use no health-revealing interest or behaviour segments and no custom or lookalike audiences built from any prospect, participant or health-revealing list. 16–17-year-olds are reached only through workplace and union channels, by self-referral (RDR-12 pt 1).
   - DSA Art. 26(3) (no ads based on profiling with special-category data) and Art. 28(2) (no profiling ads to known minors) are **platform** obligations. They limit the targeting available to the study (SRC-LAW-14, EXT).
   - DSA Art. 26(3) also covers inferred data and profiling by anyone (EDPB Guidelines 3/2025 v2.0, SRC-GUIDE-21, EXT), and the Commission considers that providers of online platforms accessible to minors should consider the appropriateness of advertising campaigns for different age groups and ensure that minors are not exposed to marketing of products or services that can adversely affect their privacy, safety and security, including those associated with negative impacts on physical and mental health (Commission DSA Art. 28(4) guidelines C/2025/5519, para 69(b) and (g), SRC-GUIDE-20, EXT).
   - The controller's own obligations are:
     - no pixels or SDKs on study hosts (REQ-PRV-002);
     - an ad rule set: no pixel, Conversions API or offline-conversion upload; no custom or lookalike audiences built from prospect or participant data; ad landing URLs only from the fixed channel list. The rule set goes into the DPIA input, and changing it is a Kritisk-Studie change;
     - a GDPR joint-controllership assessment before any other audience tool or page insights is used (CJEU C-210/16, C-40/17, SRC-GUIDE-11, EXT);
     - ethics review of the ad material: the RCT ad texts and targeting parameters go into the RCT application (G4).
   - TTPA scope assessment: a factual recruitment ad from the controller is very likely not political advertising (Reg. (EU) 2024/900 Art. 3(2), 3(4); Commission Guidelines C/2025/5514 examples 20–24, 44, 46; SRC-LAW-26, SRC-GUIDE-22, EXT). Rules: the controller's own account is the advertiser of record; no politician, party or party-affiliated organisation fronts, pays for or boosts an ad; no policy advocacy; counsel confirms (JF-10; W-06).
   - Before G4, each platform's EU ad policy is recorded as dated evidence and the draft ad is reviewed at zero spend from the controller's own account; a refused ad is never re-run from another page; fallback channels and their codes go into the RCT application (W-07).

**MDR.** The intended-purpose statement (§3, row F-14) records that the system "hosts sponsor-configured recruitment, information and consent forms; recruitment and consent remain the sponsor's acts".

**Invariants.**

- Gate tests for every creation path.
- An append-only trigger on `consent.research_consent`.
- A test that every prospect has a `source` code and a staff attestation, and that no bulk-import path exists (REQ-ENR-007).
- A test that no health item, including an acute-risk field, can be stored before a consent row exists.
- A gate test that a participant cannot be created unless every required scope is granted.

**Not built.** OTP from a public form. Automated eligibility verdicts. Pre-consent screening questionnaires (allowed only if the ethics decision explicitly approves a pre-consent screening step with its own information).

---

## RDR-13 — Participants aged 16–17

**Status:** proposed · **Owner:** PI · **Sources:** SRC-APP-10, SRC-LAW-01 18 § (EXT; primary text on file), SRC-GUIDE-03 (EXT), SRC-GUIDE-14 (EXT), SRC-LAW-09 (EXT) · **Constraints:** RC-16 · **Baseline:** BL-30

**Scope direction.** Age range (owner direction, 2026-12-10): plan for the approved range of 16–25 years, with 16–17-year-olds included (option C). This is the owner's direction, to be confirmed by the PI for the forskningshuvudman at G0; it is not a PI or sponsor approval. Options considered: A, 18–25 in the pilot and the RCT; B, 18–25 in the pilot and a decision at G4; C, 16–25 as approved. Option A would have removed the maturity assessment, the youth texts, any guardian path and the orosanmälan duty for participants under 18; CONSORT-C and SPIRIT-C (scope 0–19 years) might still have applied to 18–19-year-olds, which the PI would decide from the statement articles (SRC-GUIDE-14, EXT); but it would have departed from the approved application (SRC-APP-10) and narrowed its target group.

**Decision.**

1. Age is computed from date of birth at consent and at any re-consent.
   - Under 16: excluded.
   - 26 or older: excluded.
2. A 16–17-year-old consents alone when a **PI-delegated researcher** has assessed and documented that they understand what the research means for them. The `MaturityAssessment` row records assessor, date, method, outcome, basis and ethics approval id. Only someone with a recorded delegation may make it.
3. 16–17-year-olds judged not mature enough are **excluded**, and no guardian path is built (EPM Vägledning om etikprövning 2023, p. 39, and FAQ "Vem ska lämna samtycke till forskning på barn och unga?", SRC-GUIDE-03, EXT; DBR-018). An ethics-decision condition requiring guardian information or consent would need a new RDR; the path would then be **built new**, state which guardians are informed or must consent under EPL 18 § as in force, and fail closed when guardian data is missing or incomplete. No journalsystem consent code is reused: `src/lib/consent/require-dual-guardian.ts` is FB 6:13 care-law logic, is on the never-port list, and fails open when no guardian is registered. The care-law under-16 rule is not used either.
4. Guardians are not contacted (DBR-018). Where a 16–17-year-old understands what the research means for them, EPM states that the guardians are not to be informed, to secure the young person's own decision (EPM FAQ "Vem ska lämna samtycke till forskning på barn och unga?"; Vägledning om etikprövning 2023, p. 39; SRC-GUIDE-03, EXT). The ethics decision governs.
5. The under-18 section of the single information text (RDR-12 pt 4; DBR-006) is EPM-approved. It states that a 16–17-year-old consents alone after the maturity assessment and that guardians are not contacted, and it explains withdrawal, what STOPP does, and the staff's duty to report concern for a child (RDR-10).
6. Minor status is computed on read, not stored or recomputed by a job. Web-staff shows an "under 18" marker on the participant page, on the review-item detail and in the feedback-composer header, never in the queue list, because the duty to report concern for a child depends on it and concern usually surfaces in inbound SMS and feedback replies. The marker is an aid only: the duty also covers children that adult participants mention (RDR-10). journalsystem `scripts/recompute-isminor.ts` is not used, because no logic branches on minor status after consent. Web-staff computes age with `ageOn(dob, today)`, where `today` comes from the injected clock in Europe/Stockholm, never the process time zone.
7. SFS 2026:1229 transitional rule (primary text on file; EXT until a named human verifies): the amended Etikprövningslagen enters into force on 2027-07-01. Research approved before that date keeps the older provisions, except that the new 27 and 35 §§ and the new 35 a § apply. Research whose application was submitted to Etikprövningsmyndigheten before that date also keeps the older provisions, except that the new 18, 27 and 35 §§ and the new 35 a § apply. The trigger is the date the ethics application is submitted and, for approved research, the approval date, not the consent date or the start of the research. The pilot application (G2, target 2027-03-31) therefore falls under the older provisions, with the new 18 § if it is approved on or after 2027-07-01. The RCT application (G4, 2027-10 to 2027-12) falls under the new law in full. An ändringsansökan for the pilot stays under the pilot's rules.

   Stricter reading by design: the 2027 wording of 18 § governs every consent, whichever wording transitional points 2–3 select, so every 16–17-year-old gets the maturity assessment and no law-version field is kept (REQ-GOV-003; DBR-019). In substance the consent rules do not change: 16 and 17 §§ change only in language, 19 § is unchanged, and 18 § keeps the 15–17 own-consent rule and loses only the married-minor paragraph. G3 therefore needs no married-minor confirmation; G4 checks the 19 § wording and SFSR for later amendments (W-08). No text or eligibility logic refers to marital status. EPL 14 § second paragraph (dependent position) is existing law and applies to both applications.
8. Turning 18 during follow-up: whether a participant included at 16–17 needs fresh consent at 18, and what changes for any guardian information or consent, is for the ethics decision. Default: no automatic action (DBR-020). Staff see an "under 18" marker computed on read (RDR-13 pt 6); no birthday worklist event is built, and one is added only if the ethics decision requires an action.
9. If the RDR-01 stop condition fires, 16–17-year-olds in an MDR investigation need guardian consent as well as their own (lag 2021:600 2 kap. 2 §, SRC-LAW-09, EXT); this point and REQ-CON-008 are then re-baselined.
10. The PI decides in the protocol work whether the RCT protocol and report follow SPIRIT-C 2026 and CONSORT-C 2026; the plan recommends them because participants aged 16–19 are included (stated scope 0–19 years; SRC-GUIDE-14, EXT; plan §14 phase C).

**Revisit when:** each ethics decision arrives; the PI's confirmation at G0 differs from the owner's direction (Q-09).

---

## RDR-14 — Randomisation is administrative execution of an independent list

**Status:** proposed · **Owner:** PI + list generator · **Sources:** SRC-APP-09, SRC-APP-18, SRC-GUIDE-05 (EXT), SRC-GUIDE-07 (EXT), SRC-GUIDE-14 (EXT) · **Constraints:** RC-24

**Decision.**

1. Allocation is 1:1 by stratified permuted blocks with randomly varying sizes (size 2 is not used, because the trial is open and the confirmers are unblinded). The list generator sets the block sizes in the randomisation plan, a separate document that is unavailable to those who enrol participants, confirm eligibility or assign interventions (SPIRIT 2025 and CONSORT 2025, SRC-GUIDE-07 and SRC-GUIDE-05, EXT; Q-11). The list generator sets the strata, supplies at least twice the expected slots per stratum, and keeps at most 4 strata (Q-11). **Strata come only from non-health variables:** self-reported gender (small categories merged), and optionally an age band (16–19 / 20–25) from the date of birth. At the `baseline_complete` transition, web-staff derives a non-health `identity.participant.stratum_code` from the participant's own T0 self-reported gender answer (and, if the randomisation plan uses it, the age band 16–19 / 20–25 from the date of birth), using the merge rule frozen in ProtocolConfig. It writes an audit row citing the source submission. `alloc.assign(participant_id)` reads `stratum_code` itself, takes no stratum argument and depends on no `resp.*` column. A trigger blocks any change to `stratum_code` after allocation. This is proven by a `pg_depend` test (REQ-RND-008, REQ-RND-009). Baseline severity belongs in the SAP as an offline covariate. A health-based stratum would need a new RDR, a new IPS row and a Kritisk-Studie change. The 16–19 age band does not show the share of 16–17-year-olds; whether a meaningful share is realistic, given that paid ads target 18–25 only, is a question for the statistician (Q-16).
2. A **list generator** (unblinded), appointed by the PI (Q-11), generates the list offline with a documented script and seed. The list generator is an independent member of the research group with no enrolment, eligibility, feedback, follow-up or analysis role, or Karolinska Trial Alliance if it supplies a list file only. The list generator need not be a statistician, and no second statistician is needed (CONSORT 2025 item 17a asks only who generated the sequence and how; SRC-GUIDE-05, EXT). If KTA supplies the list file, KTA receives no reconciliation report and no study data, and the PI names an independent member of the research group to receive the report (pt 6). Allocation in KTA's own tool is not proposed (I-07). Before upload, the list's SHA-256 is placed in the trial master file. The trial statistician, who analyses, is a different person and stays blinded as the unblinding plan says (Q-34; RDR-18 point 4).
3. **Import and custody.**
   - The custodian imports the list with `studyctl alloc import` (WP14-T01). The list file arrives encrypted to the custodian (age/X25519). The command verifies the SHA-256 commitment and the block balance, and needs a second person to verify.
   - **Custody decision:** arm codes are stored in `alloc.slot` (column `arm`), owned by the NOLOGIN `alloc_owner`. Concealment rests on grants: **no app role holds SELECT on any `alloc.*` object**, and the only path to an arm is `alloc.assign()` (SECURITY DEFINER, pinned `search_path`). No separate randomisation key exists. No key or arm reaches the worker, which plays no part in allocation.
   - **Residual risk:** an operator with database-owner access could read the list. The operator holds no study role. The list generator's reconciliation against the commitment, run at the event points of pt 6, detects tampering. While enrolment is open, a fault between two points is found at the next one. The risk is recorded in the risk file and the DPIA input.
   - Activation needs two people after a staging operational qualification. That OQ uses a test list, at least 10,000 simulated allocations, a concurrency test, and a leakage test proving that no role or API reveals an unused slot.
4. **Reveal.** Allocation runs inside the transaction of the **human eligibility-confirmation action**. It is available only when consent is granted, T0 is complete and the sub-study is open, and only if baseline is not older than `max_t0_to_allocation_days` (ProtocolConfig, default 14; otherwise baseline is repeated or the participant is excluded with a reason code). There is no separate "randomise" button for staff to time. The transaction:
   - takes the lowest unused slot in the stratum;
   - writes an append-only `Allocation` with slot, arm, stratum, list hash, protocol version and app git SHA;
   - materialises the plans (RDR-03);
   - queues a frozen arm-specific allocation notice inside the send window;
   - writes a fail-closed audit row.
5. No API lists or decrypts unused slots. A trigger makes used slots immutable. Allocations are never deleted and there is no re-randomisation; errors become deviations under ITT (kinds `ineligible_randomised`, `wrong_stratum`; REQ-DEV-001). An exhausted stratum fails closed.
6. The list generator (or, if KTA supplied the list, the research-group member the PI names; pt 2) reconciles slots against allocations at fixed event points: after the first ≈20 RCT allocations, after any deploy or CHG during enrolment that touches allocation, eligibility or strata, at ≈80 allocations, and at the T1 and final locks (REQ-RND-006), through an `alloc_owner` function (`alloc.reconcile()`) that returns used-slot comparisons and per-stratum counts of unused slots, never their arms. The report also gives the days from baseline_complete to allocation by arm. Counts by age group are available for the reporting guideline the PI chooses (CONSORT-C 2026 recommended; SRC-GUIDE-14, EXT).
7. The pilot is single-arm and unrandomised. Pilot participants are excluded from the RCT as RDR-21 pt 11 decides: a phone-hash lookup if both sub-studies share a controller and an instance, otherwise self-declaration in the RCT screening call, with no data transfer (DBR-007). On the shared instance the pilot texts mention the lookup (DBR-008).

**MDR reasoning.** The platform executes a sponsor-generated list on demographic strata, with no health data involved. This is administration, like a sealed envelope. The intended-purpose statement records it.

**Residual risk.** An operator with root or database-owner access could read the list. This goes in the risk file and the DPIA; the list generator's reconciliation, at the event points of pt 6, is the detective control. The DPIA input names these points.

---

## RDR-15 — Withdrawal, STOPP and data-subject requests

**Status:** proposed · **Owner:** controller (authorised representative); DPO consulted · **Sources:** SRC-APP-02, SRC-LAW-01 19 § (EXT), SRC-LAW-02 Art. 15, 17(3)(b), 17(3)(d), 20, 21(6) (EXT), SRC-LAW-05 (EXT), SRC-LAW-03 1 kap. 7 §, 4 kap. 3 § (EXT), SRC-LAW-04 (EXT), SRC-GUIDE-09 (EXT), SRC-GUIDE-19 (EXT) · **Constraints:** RC-15, RC-17, RC-19 · **Baseline:** BL-14, BL-15

**Decision.**

1. **One service**, `withdrawParticipant(participantId, scope, channel, actor)`. It is idempotent and runs in one transaction with a fail-closed audit row. It:
   - records the withdrawal and the phase transition;
   - moves `scheduled` rows in scope to `cancelled`, and flags rows already `sending`, `uncertain` or `accepted` `withdrawn_during_send` with timestamps (never relabelled, never resent; implementation-plan §8.4). It locks the participant's outbox rows FOR UPDATE, so it serialises with dispatch step B;
   - revokes every live token in scope;
   - cancels plans and open timepoints;
   - blocks feedback;
   - stores the counts of what it cancelled, as evidence of immediate effect.
2. **Scopes.**
   - `leave_study`: the EPL 19 § withdrawal; no further contact or collection.
   - `pause_program_sms`: stops the remaining daily SMS and feedback but keeps the questionnaires. Offered on the self-service page, by staff, and by an SMS keyword if Q-30 adds one.
   - `withdraw_optional:<scope>`: withdraws one optional consent scope (RDR-12 pt 4, for example the qualitative interview) and leaves participation otherwise unchanged. Recorded through the same service (REQ-WDR-008).
3. **Channels.**
   - SMS STOPP. Matching is tolerant: trim, case-fold, strip punctuation, first word "stopp"/"stop". It means `leave_study`, as the information text states. Because one number belongs to one non-withdrawn participant (RDR-12), which a partial UNIQUE index on `identity.participant.phone_hmac` enforces, a STOPP is matched against non-withdrawn participants and matches at most one; that participant is withdrawn and one confirmation SMS follows. **Every** STOPP message also creates a review item with its full encrypted text (RDR-04). The keyword rules are pending the PI's decision on Q-30 (default: a separate "PAUS" keyword for `pause_program_sms`; STOPP unchanged).
   - **Multi-match** (defensive; the index makes it impossible among non-withdrawn participants): all sends to every matched participant are paused at once and the review item is flagged for a staff call. `leave_study` is recorded only through a staff-recorded withdrawal that the call confirms, and the confirmation SMS is sent once the first withdrawal is recorded. A STOPP whose number matches only withdrawn participants has no STOPP effect and gets no confirmation. It is stored and reviewed like any inbound SMS (REQ-WDR-009).
   - **Unmatched number.** A STOPP from an unmatched number gets no confirmation (RDR-04). It is stored and reviewed like any other inbound SMS.
   - An "Avsluta deltagande" link on every page. No one-time code; no reason asked, at most an optional field marked "frivilligt".
   - Staff-recorded withdrawal, effective from when the participant expressed it.
4. **Data already collected** are kept and used as the information text says (19 §, EXT). The basis remains Art. 6(1)(e), not consent. Prop. 2025/26:260 p. 129 is the commentary on the new 6 a § second paragraph, which applies 19 § to withdrawal of a 6 a § consent. It explains 19 §: data collected earlier may be used, no new data may be collected and earlier data may not be updated, and "Vid ett fortsatt användande av data som innehåller personuppgifter efter ett återtagande av samtycke behöver bestämmelserna i EU:s dataskyddsförordning beaktas inklusive den rätt till radering den registrerade har enligt artikel 17 i förordningen" (primary text on file; SRC-LAW-01, EXT). Reading the remark as also covering 19 § applied to this study's 4 § research (through 13 §) is an interpretation (J-27). Withdrawal day, scope and channel are exported. Lost to follow-up is never a system state.
5. **Data-subject requests** go to a register and are forwarded to the controller within two working days. *Held: cut 22 (no in-system DSR register; requests forwarded to KI's registrator) waits for the archive check in CHG-0001; this text applies until then.* The Art. 20 export is disabled, because Art. 20 does not cover 6(1)(e) processing. Objection is limited by Art. 21(6) for public-interest research (EXT).
   - **Erasure** happens only on a recorded controller decision. The records are allmänna handlingar at a public-authority controller, so erasure must also be consistent with archive law: Art. 17(3)(b) (a legal obligation to preserve under arkivlagen, or the public-interest task under the Art. 6(3) provision) and 17(3)(d) (processing necessary for archiving purposes in the public interest, scientific or historical research purposes or statistical purposes in accordance with Art. 89(1), in so far as erasure is likely to render impossible or seriously impair the achievement of the objectives of that processing; the condition applies to all four purposes), and dataskyddslagen 1 kap. 7 § (the GDPR and the act yield to TF and YGL); OSL secrecy is cited separately (SRC-LAW-03, SRC-LAW-04, EXT).
   - Each DSR decision is recorded per request: the Art. 17(1) ground, the Art. 17(3) exception relied on and, where Art. 17(3)(d) is relied on, why erasure is likely to render impossible or seriously impair the achievement of the research or archiving objectives; the notices disclose that refusals are assessed case by case (EDPB Guidelines 1/2026 draft paras 113–121, SRC-GUIDE-09, EXT; REQ-WDR-005).
   - It runs through `studyctl erase` (dry-run/apply), which calls `erasure.apply(decision_id)`, owned by the NOLOGIN `retention_owner`, on a decision row approved by two members (RDR-19). The command requires **both** the DSR decision reference **and** a gallring basis reference (a gallringsbeslut or archive-authority föreskrift covering the records), and records both in the DSR register and the tombstone (REQ-WDR-005, REQ-WDR-007).
   - *Held: cut 7 (OD-4: single KEK, erasure by overwrite, one destruction register), with its draft entry C2, waits for the archive check in CHG-0001; this text applies until then.* Erasure destroys the participant's data key (crypto-shredding). Ledger rows and the audit hash chain stay intact; the erasure footprint below lists what becomes unreadable and what survives. It leaves a tombstone and an audit row. It is the only path besides the RDR-18 retention job that can destroy a key, and both need a non-null gallring reference (catalogue test). Backups expire under the documented Object Lock period (RDR-21).
   - Each erasure is also appended (participant ID, decision ref, time) to an off-host erasure register in the Object Lock bucket, which every restore and PITR re-applies before the instance reopens (RDR-21 pt 4, REQ-OPS-011).
   - "Erasure of allmänna handlingar in the study system" is on the G0 legal-opinion list. Dataskyddslagen 4 kap. 3 § (SRC-LAW-03, EXT) is in the same opinion (JF-23).

   **Erasure footprint.**

   | Data | Where | Fate under erasure |
   |---|---|---|
   | First name, phone, date of birth | `identity.participant` and `identity.prospect` `_enc` (same data key) | Unreadable |
   | Phone hash | `phone_hmac` on participant, prospect, inbound | Q-36(b): default kept only in `identity.phone_block`, which `studyctl erase` overwrites (cut 72, no side table and self-declaration at RCT screening, is held for the archive check in CHG-0001 and for KI's decision on Q-36(b)) |
   | Answer values, option codes and scores | `resp.answer.value_enc` | Unreadable (Q-36(a) default). Otherwise pseudonymous coded answers survive only where the controller's decision relies on Art. 17(3)(d) (or (b)). EPL 19 § allows data collected before a consent withdrawal to be used in the research; it is a permissive rule ("får"), not an Art. 17(3) exception, and prop. 2025/26:260 p. 129 says continued use must take account of the GDPR "inklusive den rätt till radering den registrerade har enligt artikel 17" |
   | Inbound bodies | `inbound.inbound_body`, one copy, matched to one participant | Unreadable when it is matched to that participant |
   | Feedback bodies | `fb.feedback_body` | Unreadable |
   | Coded ledgers (consent, phase transitions, delivery events, deviations, safety records) | append-only tables | Kept, as pseudonymous codes with no free text; hash chain intact |
   | Audit metadata | `audit.event` | IDs and codes only (REQ-AUD-006); kept |
   | Backups | Object Lock bucket | Erasure takes effect when the backup expires (RDR-21 pt 4); the erasure register re-applies it after any restore |

   Q-36 is a controller decision, needed before the WP04 schema.

   After the data key is destroyed, the remaining ciphertext stays personal data at least while any copy of the wrapped key exists (backups, lock dumps, exports and key files delivered earlier). Even after the last copy is gone, it is anonymous only if the anonymity conditions are met, including that nobody with access could decrypt it with means reasonably likely to be used (EDPB Guidelines 01/2025 para 22; 02/2026 paras 20 and 91; SRC-GUIDE-19, EXT). The erasure register is therefore checked against lock dumps as well as restores.
6. Re-joining after withdrawal needs new consent and is not allowed by default.
7. **Erroneous withdrawal.** A withdrawal that was never the participant's own act (for example a STOPP from a recycled number, or a staff recording error) is undone by the audited action `reinstate_erroneous_withdrawal`. It is separate from re-joining, needs a staff reason and a deviation record, and restores only the schedules that had not yet passed. Cancelled sends are not replayed (REQ-WDR-010).

**Invariants.**

- Integration tests prove that after withdrawal no SMS is dispatched, no token validates and no feedback can be sent.
- STOPP variants are covered by a table-driven test, including the defensive multi-match pause, a STOPP whose number matches only withdrawn participants, and `reinstate_erroneous_withdrawal` cases; a catalogue test proves the partial UNIQUE index on `phone_hmac`.
- `studyctl erase` refuses to run without both references (test).
- Both interleavings of a withdrawal and dispatch step B are tested.
- Only `erasure.apply()` and `retention.apply()`, as owner, can change `dek_wrapped` (catalogue test).

---

## RDR-16 — Sleep content: education only, no sleep-parameter computation

**Status:** proposed — **PI decision on sleep restriction in feedback required before G2** · **Owner:** PI · **Sources:** SRC-APP-14, SRC-GUIDE-01 (EXT) · **Constraints:** RC-01, RC-04

**Decision.**

- CBT-I appears only as static educational principles and as optional binary checklist items, for example "Jag gick upp på min bestämda tid".
- The platform collects **no bed or wake clock times, no sleep diary and no sleep-quality ratings** in the daily checklist. It therefore computes no sleep efficiency, sleep window or time-in-bed prescription.
- Sleep restriction is excluded from all platform content and computation.
- **Sleep restriction in clinician feedback: PI decision required before G2 (Q-29).** Individually titrated sleep windows are the core active component of CBT-I for insomnia. Delivered through the study's feedback channel, they would make the intervention-as-delivered include individualised insomnia treatment, which bears on the RDR-01 qualification. Titrating also needs bed and wake times, which the system deliberately does not collect, so clinicians would be pushed to elicit them by inbound SMS (free-text health data stored at 46elks, RDR-21 pt 8) or off-system.
  - **Option 1 (recommended):** the clinician handbook and the frozen phrase bank forbid individual sleep-window prescriptions. Feedback may refer back to the static educational principles only. The RDR-01 memo, the IPS and the information texts state this.
  - **Option 2:** individual sleep-restriction advice is allowed in feedback. It must then be listed in the RDR-01 function list, the IPS and the information texts, and how sleep times are collected is assessed in a new RDR, since this RDR forbids clock-time fields.
- ISI at the timepoints is a questionnaire (RDR-08), not a diary.

**Reasoning.** Personalised sleep-parameter calculation is the typical function of CE-marked digital CBT-I products, and would be an MDCG step-3 "action on data" with a medical purpose. This is our analysis; no quoted MDCG example covers it. Excluding it keeps the platform a courier. It is a sponsor trade-off, recorded with its intervention-content cost.

**Invariant.** The checklist schema has no time-of-day or duration fields (test). The tripwire list includes "sömneffektivitet", "sleep efficiency" and "sleep window".

---

## RDR-17 — Personal goal: catalogue choice, static echo, never evaluated

**Status:** proposed · **Owner:** PI · **Sources:** SRC-APP-14 · **Constraints:** RC-02, RC-05

**Decision.**

- The participant picks a goal from a frozen, PI-approved catalogue on the first page of **their own programme**: the intervention arm at start, the wait-list at crossover, never at baseline. This protects the comparator from an intervention element.
- The choice is stored as a catalogue option code. Whether it sits inside the encrypted response value or in a plain code column is decided in the key-custody ADR (WP02-T10); the recommended design is a plain code, so that the daily page can echo it without a decryption key. It reveals no answer value.
- It is echoed as a static label in the daily checklist: "Jag gjorde mitt mål idag: {label}".
- No free text.
- It can be changed at the participant's request, at most weekly, with history kept.
- Goal achievement is never evaluated, counted or shown back.

**Reasoning.** The echo is mechanical templating of the participant's own choice. It is neither a recommendation nor an evaluation.

---

## RDR-18 — Research export, blinding, data locks, retention and archive handover

**Status:** proposed · **Owner:** controller (authorised representative, forskningshuvudman); DPO consulted · **Sources:** SRC-APP-03, SRC-APP-21, SRC-APP-29, SRC-LAW-02 Art. 5(1)(e), 89 (EXT), SRC-LAW-04 (EXT), SRC-LAW-05 (EXT), SRC-LAW-17 (EXT), SRC-LAW-19 (EXT), SRC-LAW-25 (EXT), SRC-LAW-27 (EXT), SRC-LAW-29 (EXT), SRC-APP-13, SRC-GUIDE-05 (EXT), SRC-GUIDE-06 (EXT), SRC-GUIDE-07 (EXT), SRC-GUIDE-09 (EXT), SRC-GUIDE-14 (EXT), SRC-GUIDE-15 (EXT), SRC-GUIDE-18 (EXT), SRC-GUIDE-19 (EXT) · **Constraints:** RC-19, RC-20, RC-22, RC-24 · **Baseline:** BL-16, BL-17, BL-25

**Decision.**

1. **Exports.** Exports are requested in web-staff by a data manager after MFA re-authentication. A run is `approved` when requested (blinded outcomes and process packages), or only after a second member approves through the WP06-T04 two-person primitive (unblinded and key-file exports). `studyctl export --run <id>` executes only an approved run, under `app_export`, operated by a named operator on the controller's instruction. It excludes participants with an erasure tombstone by query before any decryption and reports their count. It records the SHA-256, row counts, codebook version, release codes and app SHA in `export.export_run` with an audit row, and encrypts the output to the controller's recipient key for delivery to the controller's storage. Exports never run as worker jobs, and there is no web download. Exports remain personal data for the controller, which holds the key file (SRC-GUIDE-18, EXT; W-18).
2. **Datasets.**
   - Long format, keyed by study code: participants; assessments; daily checklist days; feedback events (no text); open events; inbound metadata; deviations; consent events; withdrawals, pauses and reinstatements (scope, channel, day offset; RDR-15 pt 4); coded safety records (restricted); each participant's release-exposure history; days from `baseline_complete` to allocation; CONSORT counts from one SQL view that distinguishes discontinued intervention (pause) from withdrawal (leave_study) by channel and records declined consent, covered by one characterisation test (REQ-DAT-005).
   - The process package carries, per planned day and per feedback message: planned; sent, or missed with `system_caused`; delivered; each open event with UA class and kind; submitted, with the lag relative to the reference day; items answered versus presented, including `not_answered` (REQ-DAT-013).
   - **Calendar dates become day offsets** from randomisation (or consent), plus year-month for season; in the blinded outcomes package each timepoint's day offset is measured from its window opening instead, as pt 4 says (research datasets only; the archive extract keeps original timestamps, pt 8).
   - A codebook is generated from the frozen instrument definitions.
3. **Key file.** Study code ↔ name, phone and date of birth. Exported separately, approved by two people, delivered to the controller and never to the trial statistician or the list generator. Proposed cut 64 of the design analysis (no separate key-file export; identity reaches KI only as the separate key table of the archive package) is held for the archive check in `changes/CHG-0001.md`.
4. **Blinded export.** The blinded outcomes package contains only: study code; masked arm (A/B); stratum; T0, T1 and T2–T4 questionnaire answers (item and option codes, raw values) with the timepoint and the day offset from that timepoint's window opening (not from allocation, so that no Q-12 anchor separates the arms); mode of administration, if phone collection is allowed (Q-33); demographics, including the age in whole years at the participant's first research consent, taken from `consent.research_consent.age_at_consent` (never the date of birth). Everything else stays in the process or unblinded package until unblinding (Q-34). That includes T1b, deviations, checklist days, feedback events, open events, inbound metadata, safety records, contact attempts, crossover dates and allocation notices. A golden-file test on a synthetic study with known arms fails if any blinded-package variable is present for only one arm. When unblinding happens (at the T1 lock for the primary analysis, or only at the final lock), who is unblinded, and what may be disseminated before the final lock are recorded here and in the SAP hand-off note once the PI and the trial statistician decide (Q-34; a G4 item; SPIRIT 2025, SRC-GUIDE-07, and CONSORT 2025, SRC-GUIDE-05, both EXT). The list generator and the trial statistician are different people (RDR-14).

   Reporting and protocol standards are the PI's choice in the protocol and manuscript work (plan §14 phase C; SRC-GUIDE-05, SRC-GUIDE-07, SRC-GUIDE-14 and SRC-GUIDE-15, EXT); the export supplies the data elements listed above. The data-sharing statement, IPD access and dissemination to participants follow Q-18.
5. **Adherence.** Adherence and the >70% feasibility measure are computed offline. The platform shows no per-participant percentages. The SAP defines the feasibility numerator and denominator from the recorded delivery, open and submit events; the operational definition is required at G3.
6. **Locks.** A primary T1 lock and a final lock, each with a lock export and an encrypted, hashed dump (proposed cut 42 of the design analysis, a lock as a receipted, hashed lock export only, with no dump, is held for the archive check in `changes/CHG-0001.md`). The lock dumps are processor-side integrity evidence only; they are not archived; they are deleted only under a recorded KI decision (no row of KI's dokumenthanteringsplan covers them, so a särskilt gallringsbeslut; pt 11 row 24; Q-17(b), JF-19), and the erasure register is checked against them, because residual ciphertext stays personal data while a copy of the wrapped key exists (RDR-15; SRC-GUIDE-19, EXT). After a lock, corrections are invalidation rows; originals are never edited. The exporter excludes participants with an erasure tombstone by query before any decryption and reports their count; any decryption failure on a non-tombstoned row still aborts the export. Lock exports carry deviation counts by kind and arm.
7. **Retention.** The study system has no purge or cleanup job (Egenvård's `enforce-retention` and `cleanup-expired-tokens` are never ported); no app role holds DELETE. Tokens are kept as the adherence denominator. The audit log is kept until handover. Deletion happens only through `retention.apply(decision_id)`, owned by `retention_owner`, on a `RetentionDecision` citing a gallringsbeslut and approved by two members, run as dry-run then apply.

   Gallring of an information type removes or overwrites every field of the type in scope, including hashes, HMACs and codes, unless the decision names the coded fields that remain; data-key destruction alone is erasure (RDR-15), not gallring. Cut 7 (erasure by overwrite on the same participant-scoped path, one destruction register) is held, with its draft entry C2, for the archive check in CHG-0001. The controller's members create and two-person-approve the decision in web-staff, and who executes it follows Q-17(e). Each `RetentionDecision` cites the row of KI's dokumenthanteringsplan v1.11 that allows the gallring, the PI's signed KI form "Bevarande eller gallring av forskningsdata" or KI's särskilt gallringsbeslut. Decisions, dry-run reports, execution records, tombstones, the erasure register and the destruction record are kept (Bevaras by default: the DHP 4.4 row "Bevarande eller gallring av forskningsdata", p. 43, applied by inference, SRC-LAW-29; documentation of the gallring of electronic records, RA-FS 2009:1 5 kap. 4 §, SRC-LAW-25; both EXT) and go into the archive package. `retention.apply()` refuses a scope with no retention-map decision reference (REQ-DAT-015).
8. **Archive package**, in one step: at G7 the full package goes to the KI storage that KI's arkivansvarig designates. KI states that it has no electronic system for archiving digital research data today, so the destination, access and cost are an open question (Q-39), not an assumption. Records with a frist stay with KI, readable, searchable and protected, until a recorded KI gallring decision (pt 11). Any later delivery to Riksarkivet is KI's own matter (arkivförordningen 16 a and 17 §§; SRC-LAW-05, EXT). The package is delivered **decrypted** over a secure channel, so that reading the archive never depends on keys the processor holds, in the formats below. They are the strict default until KI's arkivansvarig confirms the accepted formats and KI's preservation strategy states them before operation (RA-FS 2009:1 3 kap. 2 §; SRC-LAW-25, EXT; Q-17(c)):
   - (a) structured data as XML 1.0 (Fifth Edition) valid against a schema KI's arkivansvarig accepts or, if agreed, RFC 4180 CSV in UTF-8 with the vertical bar as separator, one file per table, a column-description file per table, and no separator character, CR or LF inside a field; free text (inbound SMS bodies, clinician messages) as separate UTF-8 text files named by object ID and referenced with their SHA-256;
   - (b) every code with its clear-text meaning from the frozen release in the same row;
   - (c) documents as PDF/A-1a or -2a when generated and PDF/A-2b or -2u when received (the project's choice), with the level declared, an sRGB ICC profile, no encryption, transparency, embedded attachments or portfolio, page numbers, and validation with veraPDF;
   - (d) no JSON, Markdown, YAML or other unlisted format;
   - (e) no compression or container unless KI's delivery instruction, if any, requires one;
   - (f) unique file names or object IDs that do not depend on folders (each file gets a unique designation at the latest when it is transferred to preservation, RA-FS 2009:1 4 kap. 14 §);
   - (g) delivery metadata and the SHA-256 manifest in the form KI's delivery instruction, if any, requires;
   - (h) original timestamps (ISO 8601 with UTC offset) and creation metadata kept, with day offsets used only in research datasets.

   Proposed cut 8 of the design analysis (structured data only as vertical-bar CSV, without the XML option; the codebook, retention map, schema document, dry-run reports and decisions as CSV or UTF-8 text rather than PDF/A rendered in the system) is held for the archive check in `changes/CHG-0001.md`; the list above applies until KI's arkivansvarig has answered (plan §13; OD-9).

   Contents: a decrypted full extract of the database in these formats with its SHA-256, codebook, audit export, consents with texts, approvals, protocol versions, release manifests, the content releases rendered to PDF/A at approval and the item catalogue as CSV or XML, source tag, deviation and harm records, validation reports, the regulatory documents at the tag as PDF/A, the per-participant consent records (REQ-DAT-016; rendered at export, or at consent if KI's archive requires it, DBR-015), the schema document (REQ-DOC-009), the retention map (REQ-DAT-015), the web captures (REQ-OPS-013) and the incident and outage log (REQ-OPS-014), with a checksum manifest. No field-encrypted dump is included, because its `_enc` columns would stay readable only with the processor-held KEK. If the controller wants a dump preserved as well, the DPA must specify escrow of the KEK and data keys to the controller's archive. (Under cut 7, held with its draft entry C2 for the archive check in CHG-0001, only the KEK would be escrowed.) A readability test opens **every** file in the manifest without any processor-held key (REQ-DAT-012). Then: KI's written receipt; deletion at the processor only through KI's decommissioning route, an "Avveckling av system" ärende with a "Särskilt beslut enligt gallringsutredning" (KI DHP v1.11 rows 2.6 and 2.7.1, p. 23; SRC-LAW-29, EXT), covering the live database, lock dumps, backups and the technical fields left out of the extract, whose omission is documented (RA-FS 2009:1 5 kap. 4 §; JF-19); backups expiring under the documented Object Lock period (RDR-21); a destruction record.
9. **Disclosure requests.** OSL 24:8 (SRC-LAW-04, EXT), TF (SRC-LAW-19, EXT) and Art. 15 requests are handled by the controller's registrator. The processor supplies a per-participant extract only on instruction. Registration follows Q-38: the system's ledgers are the register for the types the registrator accepts, with the register extract of REQ-DAT-014 (JF-18). The restricted export of safety records respects OSL 40 kap. 7 g § (SRC-LAW-17, EXT).
10. **No individual data outside the research team.** No employer, union, reference-group or **funder** role, view or export. Afa Försäkring is owned by the labour-market parties, so the funder sits on the same side of the line as employers and unions. Afa's general terms let Afa follow and examine the project during and after the project period (§3) and oblige the projektledare to give Afa access to the full project material on request for review and evaluation (§5 j) (SRC-APP-29). Such a request never becomes system access: the PI forwards it to KI's registrator, who handles it as a disclosure request under pt 9 with a secrecy assessment (OSL 24 kap. 8 §, SRC-LAW-04, EXT). What may be released to Afa, and whether the privacy notices name Afa's review right, is for KI's authorised representative with KI's registrator, the DPO consulted (Q-20; JF-13 g). Recommended default: Afa receives the protocol, codebook, reports and aggregate outputs with n<5 suppression, and no participant-level data, as the plan commits (SRC-APP-03; this point); any request for more is decided by KI's registrator after an OSL 24 kap. 8 § assessment. Any group-level output is produced offline with small-cell suppression (n < 5), as defined in the DMP. Afa's funding does not make it a controller (EDPB Guidelines 1/2026 draft para 134, SRC-GUIDE-09, EXT). The notices promise nothing absolute about future secondary use, because from 2031 the EHDS may cover archived study data (Regulation (EU) 2025/327 Art. 51(1)(b) and (p), SRC-LAW-27, EXT; W-15).
11. **Retention and archive-format table.** With KI as forskningshuvudman (owner direction 2026-12-11; KI confirms at G0, Q-02), the study records are kept and gallrade under KI's dokumenthanteringsplan v1.11 (Dnr 1-1132/2024): process 4.4 Genomföra forskningsprojekt, the general rows and rows 2.6 and 2.7 (SRC-LAW-29, EXT). Its starting point is that a record is kept, and otherwise a särskilt gallringsbeslut is needed (p. 5); its research rows rest on RA-FS 1999:1 (SRC-LAW-25, EXT). Under KI's routine the PI decides, at the latest when the project ends, whether research data are kept or gallrade, on KI's form "Bevarande eller gallring av forskningsdata" (p. 43; KI's archiving page). The mapping below is the project's reading, the rows marked inferred most of all; KI's arkivansvarig confirms or corrects each row through the KI question list (`governance/frågor-till-KI-arkivansvarig.md`). A type that no row of the plan names reads "KI decision pending": its proposal is the former row of `governance/gallringsframställan.md` (rows A–N, not filed under KI), and the type is kept until KI decides. Page numbers are those of the filed PDF. Proposed cut 43 of the design analysis (about 11 coarse information types, each on one row of KI's dokumenthanteringsplan or pending a KI decision, rendered as CSV only, with `retention.apply()` driven by the map) is held for the archive check in `changes/CHG-0001.md`; this table applies until KI's arkivansvarig has answered.

    | # | Information type | KI DHP v1.11 row (page; inferred where marked) | Archive format (strict default until KI confirms) |
    |---|---|---|---|
    | 1 | Study, sub-study, arm and protocol-version configuration | Projektplaner/Projektbeskrivningar, Bevaras (p. 45); configuration values with them (inferred) | PDF/A per protocol version; configuration values as CSV or XML |
    | 2 | Ethics approvals, amendments, registry IDs, MDR memo reference, CHG records | Etikprövning/Etisk prövning (Etikansökan, Beslut), Bevaras (p. 44); amendments and registry IDs in that ärende (inferred); Avtal, Bevaras (general row, p. 6); MDR memo: Projektplaner/Projektbeskrivningar, Bevaras (p. 45, inferred); CHG records: Systemdokumentation, Bevaras (2.6, p. 23, inferred) | Originals as received, as PDF/A; signed originals never converted; metadata as CSV or XML |
    | 3 | Content releases: information and consent texts, checklist, instruments, SMS templates, goal catalogue, crisis block, notice texts | Enkätmall and Datainsamlingsformulär (mall), Bevaras (p. 44); approved texts in the Etikprövning ärende, Bevaras (p. 44, inferred); other content as Projektplaner/Projektbeskrivningar, Bevaras (p. 45, inferred); release activations, among them the crisis-block versions and their activations (REQ-INT-012): Loggbok, 10 år efter projektslut (p. 46, inferred) | PDF/A (level a) rendered at approval; item catalogue as CSV or XML, each code next to its text |
    | 4 | Staff and role records | KI decision pending (särskilt gallringsbeslut; KI question list); proposal: members, roles and delegations kept while the audit log is kept, and credentials, sessions and rate-limit rows as former row C; kept until decided | Members, roles and delegations as CSV or XML; credentials not delivered |
    | 5 | Prospects, interest-page registrations, Art. 13 notice log; records of people who never join | KI decision pending (särskilt gallringsbeslut; KI question list); proposal as former row A; kept until decided; decided before the first prospect is recorded (RDR-12 pt 8; Q-17(b)) | Identifying fields proposed for gallring; coded status kept with the database as CSV or XML |
    | 6 | Oral-information records and maturity assessments of participants | Samtycken/Medgivande, 10 år efter projektslut, gallrade only together with the identifiable research data (p. 47, inferred) | CSV or XML, inside the per-participant consent record (row 7) |
    | 7 | Consent invites and research consents with text versions | Samtycken/Medgivande, 10 år efter projektslut, gallrade only together with the identifiable research data (p. 47); consent invites with them (inferred) | Consent record as PDF/A (level a), text version as a linked PDF/A; ledger as CSV or XML |
    | 8 | Participant identity, phases, phone changes, phone block | Primärdata/Rådata, 10 år efter att forskningsresultaten redovisats, unique raw data Bevaras (p. 46, inferred; Q-40); identity columns: Kodnyckel, 10 år efter projektslut, kept apart from the dataset it identifies (p. 46, inferred) | CSV or XML; identity columns in a separate key table (inferred) |
    | 9 | Eligibility decisions and exclusions | Primärdata/Rådata, 10 år efter att forskningsresultaten redovisats (p. 46, inferred) | CSV or XML; criterion and reason codes in clear text |
    | 10 | Allocation list, slots, allocations, reconciliation | Allocations: Primärdata/Rådata (p. 46, inferred); randomisation plan: Projektplaner/Projektbeskrivningar, Bevaras (p. 45, inferred); reconciliation: Bearbetningar av data, 10 år efter projektslut (p. 45, inferred); list file: KI decision pending (särskilt gallringsbeslut; KI question list); proposal as former row L; kept until decided, and decided before the list is imported (G5), when former row L would act | CSV or XML; encrypted files never delivered |
    | 11 | Delivery plans, outbox, send attempts, assessment events, contact attempts | Primärdata/Rådata (process data), 10 år efter att forskningsresultaten redovisats (p. 46, inferred); purely technical columns: KI decision pending (särskilt gallringsbeslut; KI question list); proposal as former row C; kept until decided | CSV or XML; SMS text rebuilt in clear text from the template version and release |
    | 12 | Delivery receipts and provider-side SMS records | Delivery events: Primärdata/Rådata (p. 46, inferred); 46elks copies: KI decision pending (särskilt gallringsbeslut; KI question list); proposal as former row J, with the history setting of RDR-21 pt 8; decided before the first participant SMS; kept until decided | CSV or XML |
    | 13 | Link tokens and open events | Token metadata and opens: Primärdata/Rådata (process data, p. 46, inferred); token hashes: KI decision pending (särskilt gallringsbeslut; KI question list); proposal as former row C; kept until decided | CSV or XML without hash values |
    | 14 | Daily checklist answers and personal-goal choice | Primärdata/Rådata, 10 år efter att forskningsresultaten redovisats, unique raw data Bevaras (p. 46, inferred; Q-40) | CSV or XML, decrypted: item and option codes with their texts and scores, `not_answered` explicit |
    | 15 | Questionnaire answers (T0 to T4, T1b), phone-mode entries, birth-year check | As row 14 | As row 14, with `mode` and `entered_by` in clear text |
    | 16 | Inbound SMS, receipts and STOPP confirmations | Open: Primärdata/Rådata (p. 46, inferred), or Korrespondens av vikt, Bevaras (general row, p. 7); unmatched senders: KI decision pending (särskilt gallringsbeslut; KI question list); proposal as former row B; kept until decided (candidate: Korrespondens av tillfällig och ringa betydelse, general row, p. 7) | Metadata as CSV or XML; each body as a UTF-8 text file with object ID and SHA-256 |
    | 17 | Review items and SLA notifications | Review items: Loggbok, 10 år efter projektslut (p. 46, inferred), or KI decision pending (särskilt gallringsbeslut; KI question list); proposal as former row D; SLA notifications: KI decision pending (särskilt gallringsbeslut; KI question list); proposal as former row F; kept until decided | CSV or XML |
    | 18 | Coded safety records: contacts, referrals, harms | Harms: Primärdata/Rådata, 10 år efter att forskningsresultaten redovisats (p. 46, inferred); contacts and referrals: Loggbok, 10 år efter projektslut, gallrad only if the raw data are (p. 46, inferred) | CSV or XML, codes in clear text |
    | 19 | Clinician feedback messages and read events | Open: Primärdata/Rådata (p. 46, inferred), or Korrespondens av vikt, Bevaras (general row, p. 7) | Metadata as CSV or XML; bodies as UTF-8 text files, as in row 16 |
    | 20 | Withdrawals, pauses, optional-scope withdrawals, reinstatements | Withdrawals: Tillbakadragande av samtycke, Bevaras, diarieförs (p. 45; registration per Q-38); pauses and reinstatements: Primärdata/Rådata (p. 46, inferred) | CSV or XML |
    | 21 | DSR register, retention decisions, erasure tombstones, erasure register | Begäran om radering av personuppgifter and Begäran om registerutdrag, Bevaras, diarieförs (2.7.2, p. 24; registration per Q-38); gallring records: Bevarande eller gallring av forskningsdata, Bevaras (p. 43), and Särskilt beslut enligt gallringsutredning, Bevaras (2.7.1, p. 23); other DSR kinds: KI decision pending (särskilt gallringsbeslut; KI question list); proposal as former row N; kept until decided | CSV or XML; decisions, dry-run reports and destruction record as PDF/A |
    | 22 | Protocol deviations and PI assessments (moving the PI assessments out of the system to the TMF, proposed cut 57, is held for the archive check in CHG-0001) | Loggbok, 10 år efter projektslut, gallrad only if the raw data are and kept if they are kept (p. 46, inferred) | CSV or XML |
    | 23 | Audit log, chain head, anchors, logguppföljning records | KI decision pending (särskilt gallringsbeslut; KI question list); proposal as former row E; kept until decided; candidate: RA-FS 2021:6 (log entries that prove performed processing, when no longer needed), which excepts entries needed for the traceability and authenticity of records that are kept; entries documenting gallring Bevaras (p. 43, inferred) | CSV or XML with hashes in clear text, plus a PDF/A note on checking the chain |
    | 24 | Exports, key file, codebook, CONSORT counts, lock exports, lock dumps | Export runs, CONSORT counts and lock exports: Bearbetningar av data, 10 år efter projektslut (p. 45, inferred); transfers to another authority: Överenskommelser rörande överföring av forskningsmaterial (DTA), Bevaras (p. 45); key file: Kodnyckel, 10 år efter projektslut, kept apart from the dataset (p. 46); codebook: Kod- och variabellistor, 10 år efter projektslut, kept if the raw data are kept (p. 46); lock dumps: KI decision pending (särskilt gallringsbeslut; KI question list); proposal as former row I; kept until decided | CSV or XML, codebook also as PDF/A; lock dumps not archived (encrypted) |
    | 25 | Operational telemetry and alerts | KI decision pending (särskilt gallringsbeslut; KI question list); proposal as former row F; kept until decided; candidate: RA-FS 2021:6 | Not delivered |
    | 26 | Technical logs | KI decision pending (särskilt gallringsbeslut; KI question list); proposal as former row G; kept until decided; candidate: RA-FS 2021:6, except entries needed for the traceability and authenticity of records that are kept | Not delivered; UTF-8 text if KI asks |
    | 27 | Backups, WAL, key material | Backups and WAL held only to restore lost information are säkerhetskopior, not allmänna handlingar (TF 2 kap. 13 § andra stycket; SRC-LAW-19, EXT; WAL inferred); key material: KI decision pending (särskilt gallringsbeslut; KI question list); proposal as former row H; kept until decided | Not delivered (encrypted) |
    | 28 | System and regulatory documentation, validation records, source code | Systemdokumentation, Bevaras (2.6, p. 23); Personuppgiftsbiträdesavtal - PUB, Bevaras (p. 44); Avtal, Bevaras (general row, p. 6); Projektplaner/Projektbeskrivningar, Bevaras (p. 45); data management plan versions, Bevaras (Finansiering, p. 44); validation records: Kvalitetskontroller, 10 år efter projektslut (p. 46, inferred); source code: KI decision pending (särskilt gallringsbeslut; KI question list); kept until decided | PDF/A (level a) with page numbers; source code as text if KI accepts it |
    | 29 | Public information and recruitment pages; participant page renderings | Webbsidor, Bevaras (p. 43); token pages open, captured per release on the stricter reading that they are the project's web pages (DBR-017; KI confirms, KA-01) | WARC 1.1 or WACZ 1.1.x; uncompressed WARC 1.1 until KI's arkivansvarig accepts WACZ, whose ZIP container and JSON index files pt 8 (d) and (e) exclude (KA-03); data behind token pages through the extract (inferred) |
    | 30 | Derived views and worklists | Not stored; lists sent out: Arbetsmaterial/Bearbetningsmaterial, kan gallras när det inte behövs (p. 45, inferred) | n/a |
    | 31 | Incident and outage log (REQ-OPS-014) | Loggbok, 10 år efter projektslut, as row 22 (p. 46, inferred); alternative: Incidentrapporter, gallras efter 5 år (2.6, p. 23; RA-FS 2021:3, not on file) | CSV or XML |

    Kept for all future (Bevaras, KI DHP v1.11): the ethics application and decision with their attachments, including the approved information texts (p. 44); contracts (Avtal, general row, p. 6) and the PUB (p. 44); the project plans and descriptions, with the protocol and, inferred, the system description, intended-purpose statement, SOPs, SMS templates and content design (p. 45); the Enkätmall and the Datainsamlingsformulär (mall), one empty copy of each instrument and the checklist (p. 44); the data management plan versions (p. 44); data-transfer agreements (p. 45); withdrawals of consent (p. 45) and requests for erasure or registerutdrag (2.7.2, p. 24); the PI's gallring form and KI's särskilda beslut (p. 43; 2.7.1, p. 23); system documentation (2.6, p. 23); the project's web pages (p. 43); raw data judged unique or of value to the future, with a written reason (p. 46; Q-40). Whatever the rows say, RA-FS 1999:1 always excepts from gallring the records that hold basic facts on the project's purpose, method and results (6 §; its allmänna råd add records showing the project's context, with examples in bilaga 1 A), and excepts records judged to have continued scientific value in the field or another field, great value for the history of science, cultural history or personal history, or great public interest (7 §; examples in bilaga 1 B, among them unique or hard-to-recreate primary material); no gallring is executed before KI has tried 7 § (8 §; SRC-LAW-25, EXT).
12. **Archive points.** Under the owner direction of 2026-12-11 (Karolinska Institutet is forskningshuvudman; KI confirms at G0, Q-02), the study records are treated as KI's allmänna handlingar in KI's own archive (arkivlagen 3 and 4 §§, SRC-LAW-05; JF-07 a). Region Stockholm, the medelsförvaltare named in the application, is not their huvudman, so Region Stockholm's archive rules, a samråd with Regionarkivet and its tillstyrkan, a gallringsframställan and an informationsredovisning do not apply. KI may gallra the records only under Riksarkivet's föreskrifter or decisions, unless a lag or förordning has special gallring rules (arkivförordningen 14 §). For research records that is RA-FS 1999:1 (SRC-LAW-25): KI sets the time or frist for gallring itself, always keeps the records that hold the basic facts on the project's purpose, method and results, executes no gallring before it has tried whether records must be kept for continued scientific value in the field or another field, great value for the history of science, cultural history or personal history, or great public interest, and, when setting a frist, takes into account that records are not gallrade before the results are reported and published or otherwise made public, a reasonable time for verifying them has passed and the financial account is done (5–8 §§). KI applies these rules through its dokumenthanteringsplan v1.11, whose starting point is that a record is kept and otherwise needs a särskilt gallringsbeslut (Läsanvisningar, p. 5); research records are process 4.4 (SRC-LAW-29); KI's arkivansvarig confirms how each study record type maps to it (RDR-18 pt 11). Before KI procures or takes the system into operation, KI makes sure that the system allows records to be transferred to other systems and gallrade (arkivförordningen 19 a §), and KI's preservation strategy states the formats before operation (RA-FS 2009:1 3 kap. 2 §); the archive export shows the transfer and the formats on synthetic data before G3 (WP16-T07). A change to the storage method (hosting, backup or SMS provider, a database major-version migration or the archive export format), to records-handling routines, to retention, to the huvudman or to the operating arrangement is not applied before its CHG records the answer of KI's arkivansvarig, who decides whether KI consults Riksarkivet first (arkivförordningen 6 §: samråd bör precede a change of organisation or working methods, and ska take place in good time if activity is to be transferred to a private body; plan §13). No record is gallrad without a recorded KI decision, and until KI's arkivansvarig confirms the accepted formats, archive exports contain no JSON or Markdown. Each approved content release is rendered to PDF/A at approval (WP10-T04).
13. **Transfers.** A statistician employed by KI is inside KI, so an export to them is not a transfer to another authority; whether OSL 8 kap. 2 § applies between independent KI units is a question for KI's authorised representative (JF-22 a; SRC-LAW-17, EXT). A delivery of study records to another authority is either a disclosure of a copy after a secrecy review, or a loan for official purposes (arkivförordningen 7 §; SRC-LAW-05, EXT; JF-22). Every such transfer has a data-transfer agreement (Överenskommelser rörande överföring av forskningsmaterial, Bevaras; KI DHP v1.11 4.4, p. 45; SRC-LAW-29, EXT). Once KI holds the records, it may part with them, apart from gallring, a takeover by the arkivmyndighet or KI ceasing, only by återlämnande or överlämnande with support in a lag, a föreskrift from the government or the authority it names, or a särskilt beslut of the government (arkivlagen 12 §; SRC-LAW-05, EXT), so a later change of huvudman cannot move the originals by agreement (JF-22 b).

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

   The owner role exists only in the migrate container. **No app role has DELETE.** `pub_owner` (NOLOGIN) owns every `pub_*` function; `retention_owner` (NOLOGIN) owns `retention.apply()` and `erasure.apply()`; there is no `app_admin_cli`.
2. Append-only triggers (UPDATE, DELETE and statement-level TRUNCATE) on audit, consent, state transitions, answers, delivery events, content releases, allocations, withdrawals, deviations, deviation assessments, invalidations, safety records and token open events. A hash-chained audit is written in the same transaction as the action, so it fails closed. The audit insert function serialises writers through a row lock on `audit.chain_head` (READ COMMITTED, audit row last), and a daily anchor (head hash and row count) goes to the Object Lock bucket (REQ-AUD-005). `audit.event.metadata` holds IDs and codes only (REQ-AUD-006).
3. Ethics- and registration-gate triggers (I-01, I-02).
4. Allocation only through a SECURITY DEFINER `alloc.assign()` owned by the NOLOGIN `alloc_owner`, with a pinned `search_path` (I-07). All SECURITY DEFINER functions: EXECUTE revoked from PUBLIC, an exact EXECUTE ACL, `search_path` ending in `pg_temp`, static SQL bodies; TEMPORARY revoked from PUBLIC (REQ-SEC-013).
5. Worker-path and review-queue logic as views and SECURITY DEFINER SQL functions owned by the NOLOGIN `queue_owner`, which has no SELECT on answer or free-text tables, so its privileges constrain them. `db/tests/value-opacity.sql` computes the transitive closure through `pg_depend` (views via pg_rewrite, functions, triggers on tables they write). It fails on any dependency, table-level included, on `resp.answer`, `inbound.inbound_body` or `fb.feedback_body`, and on any reached function outside pg_catalog without a SQL body. The proof covers database objects only.
6. Participant state transitions live in **one TypeScript module**, one transaction per transition. There is no PL/pgSQL state machine: the skill is too scarce for post-project maintenance.
7. Migrations are SQL-first and run with `ON_ERROR_STOP`. There is no ORM `db push`.
8. RLS is not used. The instance is single-tenant, and isolation comes from roles, functions and grants.
9. A NOLOGIN `retention_owner` owns the SECURITY DEFINER functions `retention.apply(decision_id)` and `erasure.apply(decision_id)`, and holds only the UPDATE and DELETE grants they need. Ledger triggers allow a change only when `current_user = 'retention_owner'`, never because of a session setting (GUC). Both functions need a decision row approved by two distinct MFA-authenticated members through the WP06-T04 primitive: a gallringsbeslut, or the controller's DSR decision plus a gallring basis reference. `studyctl` passes only the decision ID. An operator with root or database-owner access could still bypass this; the off-host audit anchor (REQ-AUD-005) is the detective control. Negative tests prove that every app role, after `SET` of any custom GUC, still cannot change a ledger (REQ-SEC-014).

**Proof.** Catalogue and privilege tests run in CI against PostgreSQL 18 (pgTAP, or SQL from Vitest). They prove I-01 … I-12. They include a negative test per forbidden access ("permission denied" expected).

**Kill criterion (ADR).** If the privilege spike is not green by 2027-02-19, or Klara Psykiatri cannot maintain the model, the system keeps only constraints, ledgers and privileges. Points 4–5 then fall back to application-level checks, and this RDR is superseded.

---

## RDR-20 — Primary outcome must be measurable in both arms

**Status:** proposed — **sponsor decision (Q-05), required before G2** · **Owner:** PI · **Sources:** SRC-APP-13, SRC-APP-18, SRC-APP-21, SRC-FLOW-01, SRC-GUIDE-05 (EXT), SRC-GUIDE-07 (EXT), SRC-GUIDE-08 (EXT), SRC-GUIDE-14 (EXT)

**Context.** The application names "återhämtningsbeteenden, som registreras via SMS-plattformen" as a primary outcome. The daily checklist exists only for participants in a programme, so the wait-list arm has no daily registrations during weeks 1–4. A between-arm contrast on daily registrations is therefore impossible. This affects the scientific-validity part of the ethics review's risk–benefit assessment, and the consistency of the protocol (SPIRIT 2025, SRC-GUIDE-07), the registry entry (SRC-GUIDE-08) and CONSORT reporting (CONSORT 2025, SRC-GUIDE-05), with SPIRIT-C and CONSORT-C 2026 if the PI applies them, as the plan recommends because participants aged 16–19 are included (stated scope 0–19 years; SRC-GUIDE-14; plan §14 phase C); all EXT.

**Decision (proposed to the PI).**

- The between-arm recovery-behaviour outcome is a questionnaire administered identically in both arms at T0, T1 and T2–T4.
- Daily registrations are process and adherence measures.
- The alternative, measurement-only daily registration for the wait-list, changes the comparator. It is not recommended, and if chosen it must be declared in the ethics application and the registry.
- The SAP defines estimands. The primary is at T1. After crossover, T2–T4 are not randomised contrasts.
- The 12-month sickness-absence and turnover outcomes and the mediation hypothesis have no randomised contrast beyond T1; the PI accepts or changes this before G2.
- The system exports exposure-timing variables for both arms (days since own programme start).
- An optional wait-list post-programme timepoint (T1b) is supported if the protocol wants it (Q-12), anchored on the actual crossover start.

**System consequence.** The instrument library (WP13) must include the chosen recovery questionnaire before the pilot release freeze.

---

## RDR-21 — Hosting, sub-processors, secrecy in outsourcing, backups vs erasure

**Status:** proposed · **Owner:** controller (authorised representative); operator consulted · **Sources:** SRC-APP-07, SRC-LAW-02 Art. 28, 32, 44 (EXT), SRC-LAW-04 (EXT), SRC-LAW-12 (EXT), SRC-LAW-13 (EXT), SRC-LAW-15 (EXT), SRC-LAW-05 (EXT), SRC-LAW-17 (EXT), SRC-LAW-18 (EXT), SRC-LAW-19 (EXT), SRC-LAW-25 (EXT), SRC-GUIDE-13 (EXT), SRC-GUIDE-29 (EXT), SRC-EGV-05 §5.1, SRC-EGV-07 §7.1 · **Constraints:** RC-19, RC-25 · **Baseline:** BL-39, BL-40

**Decision.**

1. **Hosting.** A Swedish-owned IaaS provider in a Swedish data centre, with ISO 27001 and an Art. 28 DPA, named in DPA §7.1 and Art. 30 before G0 closes. Candidates: GleSYS, Binero, City Network, Bahnhof, Safespring. Encrypted base backups and WAL go to a second Swedish/EU provider with S3 Object Lock. No US-headquartered provider in any data path; the Backblaze B2 and Anthropic entries are removed from the ported documents (BL-29).
2. **SMS.** 46elks transmits the study's SMS and passes inbound bodies to the study. Its GDPR role is a question for KI's authorised representative, not a conclusion of this RDR (Q-04). 46elks publicly states that, as a registered telecom operator, it is a data controller; that the ePrivacy Directive, LEK and the PTS rules, rather than GDPR, are the legal grounds for protecting personal data in its service (citing GDPR Art. 95); that its general terms together with LEK and the PTS rules replace a separate agreement; and that it should be listed as a controller. Its terms also speak of handling personal data on the customer's behalf (§14). It publishes no processor agreement or sub-processor list, and its llms.txt says that no DPA is needed but that, "if you are legally required to have a signed DPA", 46elks can provide one on request (SRC-GUIDE-29, EXT). KI's authorised representative chooses by G3, with the DPO consulted, and records the choice in the roles memo and the Art. 30 input:
   - (a) 46elks as an independent controller as operator, with an analysis that covers the account history and stored inbound message bodies explicitly; or
   - (b) a DPA requested from 46elks, so that a contract meeting Art. 28(3) covers storage beyond transmission (whether the donor's 2026-03-09 request was ever sent is unverified, K-04; BL-39); if Klara Psykiatri contracts 46elks, with an Art. 28(4) flow-down and the controller's prior written authorisation (Art. 28(2)).

   The choice must answer this reading of LEK. LEK 9 kap. 27 § bars anyone other than the users concerned from taking part of or otherwise processing message content, or the related traffic data, unless one of the users has consented (beyond what 1–3, 6 a and 31 §§ allow); it does not prevent storage that is automatic, intermediate and temporary and needed for transmission or for operating the network or service. LEK imposes no duty to store message content (9 kap. 19 § refers only to 31 § första stycket 1 and 3, not 2). So 46elks's longer storage of inbound bodies rests on the study's instruction or consent as a user, not on a duty under LEK (analyst's reading; SRC-LAW-12, EXT). Whichever role is chosen, the protections of pt 8 are the default. Plan §7.8 and RSK-10 follow this point. An SMS adapter interface (a fake and one live adapter) lets the provider be switched as a Kritisk-Studie change with the archive check (plan §13) and T14; if the new provider is a sub-processor, KI's prior written authorisation (Art. 28(2)) comes first. No second provider is vetted, contracted or integrated in advance (cut 53 of the design simplification analysis, owner direction 2026-12-11; KI's authorised representative decides this default under Q-04). A switch is prepared only on a trigger: a refusal or no answer under the role decision above, when the fallback order of the 2026-12-11 SMS provider comparison (analysis, not a decision: KI's SMS Teknik "SMS Connect" arrangement first, then an EU-only provider with a processor DPA) is put to KI's authorised representative; an outage longer than 24 hours; or two outages in a quarter in the incident and outage log (REQ-OPS-014). Letter A asks whether the number can be ported out. A provider switch must port the number (portability UNVERIFIED); if the number cannot be ported, the switch also needs re-onboarding, an updated vCard and ethics-approved texts, because the texts state the number (REQ-PRV-008).
3. **Secrecy in outsourcing.** OSL 10 kap. 2 a § (SRC-LAW-17, EXT) governs disclosure of OSL 24 kap. 8 § records to a party whose assignment is only technical processing or storage for the authority, provided that disclosure is not olämpligt with regard to the circumstances. Lag (2020:914) om tystnadsplikt vid utkontraktering av teknisk bearbetning eller lagring av uppgifter (SRC-LAW-18, EXT) 4 § then binds anyone taking part in the provider's activity, and that of its subcontractors (3 §), to confidentiality. The eSam guidance, eSam ES2023-06 (July 2023; SRC-GUIDE-13, EXT), is secondary. The test under OSL 10 kap. 2 a § is whether the operator assignment is purely technical processing or storage, solely for the controller, and whether disclosure is not olämpligt; lag (2020:914) applies to the same kind of assignment (1 §). Processor staff seeing readable data as part of that work does not take the assignment outside the rule (prop. 2022/23:97); an assignment that contains anything beyond technical steps does (prop. 2019/20:201), and plaintext access should go only as far as is strictly necessary. The real risk is Klara Psykiatri staff who also hold study or care roles.
   - The G0 OSL opinion asks separately about (i) the IaaS host, (ii) the backup provider, (iii) 46elks (message content and stored inbound bodies, including LEK 9 kap. 31 §; SRC-LAW-12, EXT), and (iv) whether the operator assignment, including processor staff and the owner with production access and decrypting CLI rights, is purely technical and solely for the controller, and what changes if Klara staff hold study or care roles.
   - The roles memo and the DPA keep the operator role contractually and organisationally separate and limit plaintext access to what is necessary. By default the controller records its olämplighetsprövning for the four recipients as one section of its DPIA, drafted from the eSam checklist (SRC-GUIDE-13, EXT) in the DPIA input pack (WP19-T06), preliminary at G0 and signed with the DPIA by G3, rather than as a separate document, and redoes it on a change of operator, hosting, backup or SMS provider through the plan §13 CHG. KI's authorised representative decides the assessment and its form.
   - "OSL outsourcing opinion received, and the controller's olämplighetsprövning recorded (by default as a section of its signed DPIA)" is a G3 entry criterion (RSK-09).
   - Fallback only: if the opinion finds the assignment mixed, the decrypting `studyctl` commands (export, key file, erase, per-participant extract) move to controller staff, recorded in plan §7.2 and the DPA annex.
   - The assessment is backed by contractual confidentiality and technical measures.
4. **Backups vs erasure.** Compliance-mode Object Lock cannot carry out a deletion decision before the lock expires. The lock period, and the statement that erasure takes effect when the backup expires, go into the DPA and the DPIA; the period is decided by G2 (Q-17(a)). An off-host, append-only erasure register in the Object Lock bucket is the control that stops a restore or PITR from bringing an erased participant back (REQ-OPS-011). Cut 7 would widen it to a destruction register for every executed erasure and gallring; the cut and its draft entry C2 are held for the archive check in CHG-0001. Whether the lock period is stated in the notices follows Q-17(a). The basis for deleting copies at sub-processors, lock dumps and backups is asked of KI's arkivansvarig (Q-17, JF-19; RDR-18 pt 11 rows 12, 24 and 27). Default: backups expire under the documented Object Lock period; backups held only to restore lost information (säkerhetskopior) are not allmänna handlingar (TF 2 kap. 13 § andra stycket; SRC-LAW-19, EXT), which does not extend to lock dumps or 46elks copies.
5. **Procurement.** The route under LOU (2016:1145; SRC-LAW-15, EXT) for the processor and for hosting is the controller's question (Q-03). An R&D exemption is EXT.
6. **Domains.** Participant-facing domains are neutral: no "terapistod", "egenvård", "psykiatri" or "klara" in the hostname. One recruitment/information host and one short SMS-link host; both domains are registered at G0 (Q-24). The recruitment/information host is not built for the pilot. The pilot's study-information page is, by default, KI's standard research-recruitment page on KI's own website, with its text (information summary, contact routes, links to the privacy notice and the accessibility statement) in the G2 pilot application (WP19-T07). KI's communications function confirms by G1 that it can publish the page and states which third-party scripts it carries (input to the DPIA input pack, WP19-T06). If KI cannot publish it, a static, form-less page is built on the recruitment host, with its text in the G2 application. For the RCT, the recruitment host is built at G4 in any case, with a static study-information page whose text is in the RCT application (WP08-T10; owner direction 2026-12-11, decision (c)); it carries the interest form only if the PI chooses paid ads under Q-16 (WP08-T07; DBR-027), serves as the ad landing page if ads run, and later as the post-close notice. Wherever the page is hosted, REQ-OPS-013 captures it as written (RDR-18 pt 11 row 29). Participant domains have DNSSEC and CAA records; SMS links point only to the study's own hosts; the information texts and the call script state the exact domain and sender number (REQ-PRV-008).
7. **Keys next to data.** The field-encryption key encryption key (KEK), the HMAC keys and the token key sit in 0600 per-service secret files on the same VM as the database. Field encryption therefore mainly protects dumps and backups; it does not protect against a compromised VM. The DPIA says so plainly. The backup key is kept off-host. Which process holds which key is fixed in the key-custody table (implementation-plan §7.2) and the key-custody ADR (WP02-T10). Each service receives only its own secret set, with one written exception for dev, CI and staging only: `studyctl seed` receives the dev, CI or staging keys of each service whose domain functions it calls, and never a production key (implementation-plan §7.2 and WP05-T14; owner direction 2026-12-12, decision (i)).
8. **Inbound SMS at 46elks.** 46elks states (SRC-GUIDE-29, EXT) that:
   - `dontlog=message` keeps the message text out of the customer's history, while the other parameters are still stored;
   - the full traffic history is kept 90 days by default, and the customer can choose how many days it is kept or switch history storage off;
   - the data needed to carry a communication are deleted when it is completed, or after at most 72 hours if it cannot be completed, for example when an inbound callback cannot be delivered;
   - troubleshooting data (hot logs) are deleted after 14 days, and its data protection policy says backups should be kept at most 14 days;
   - in exceptional cases data needed to prevent abuse, which may include message content, are stored;
   - traffic data are kept 60 days to meet its commitments as a registered operator under LEK and PTS's guidelines;
   - its servers are its own and in Sweden.

   Inbound replies, which may contain distress or health information, therefore stay in the account history for as long as the history setting allows. The defaults, whatever the answer in pt 2:
   - `dontlog=message` on token-bearing and feedback SMS;
   - a dedicated study sub-account whose history is switched off, or set to the shortest period that reconciliation through the history (RDR-03) needs, before the first participant SMS;
   - copies at 46elks deleted once the study system has stored them, as far as 46elks's service allows (no deletion endpoint is documented in the filed API pages; letter A asks), under the KI decision of RDR-18 pt 11 row 12;
   - MFA and named dashboard users only, with periodic access review.

   The DPIA records the residual risk, and the information text tells participants not to send sensitive details by SMS. Contract terms and `dontlog` cannot shorten the traffic-data period: 46elks states 60 days, while the plan reads LEK 9 kap. 19 and 22 §§ as six months (SRC-LAW-12, EXT; analyst's reading). Six months stays the worst case in the DPIA input until letter A (question 11) is answered, and the DPIA records the period as a residual risk. Since 2026-08-01 (prop. 2025/26:233 p. 31) a provider of a publicly available number-based interpersonal communications service must refrain from transmitting a message when traffic data give reason to assume it is part of a fraud or sent to mislead a wider circle of recipients in some other way (LEK 4 kap. 12 §, Lag 2026:1302); 9 kap. 6 a § permits the traffic-data processing needed for that duty, and per prop. 2025/26:233 p. 1 the measures may not involve examining or otherwise processing message content: a block counts as undelivered and is never resent (RDR-03). G3 evidence: 46elks's LEK status and the history setting confirmed (letter A).
9. **NIS2.** Cybersäkerhetslagen (2025:1506; SRC-LAW-13, EXT) has been in force since 2026-01-15. KI, the controller (owner direction 2026-12-11; KI confirms at G0, Q-02), is not named; the cybersäkerhetsförordning designates state authorities by reference to bilaga 1 to förordning (2022:524), which is not on file, so KI confirms its own position (1 kap. 3 § 1 and 8 §; förordning 4 §; Q-27). Region Stockholm is in scope under Cybersäkerhetslagen as a väsentlig verksamhetsutövare (1 kap. 3 § 2, 9 § första stycket 2 a), which is relevant only if the Region contracts (Q-22). Klara Psykiatri AB may be in scope as a healthcare provider of at least medium size (1 kap. 4 §; NIS2 Annex I). The controller's supply-chain and incident-notification requirements flow down through the DPA annex (Q-27). The supply-chain assessment comes before the processor, hosting, backup and 46elks are chosen (G0). Significant incidents go to the FRA CSIRT (NCSC): an upplysning within 24 h of awareness, an incidentanmälan within 72 h of awareness and a slutrapport within one month of the incidentanmälan (2 kap. 5, 6 and 8 §§), so the processor's notice to the controller must be much shorter (Q-27; until set, at most 8 h).
10. **Continuity.** The neutral domain and the 46elks number are registered by the controller or the processor, never by a private person. They are registered at G0, so that they have a history and can be named in system description v1.0 and the information texts. They are kept for at least five years after close, then redirected to a static notice, so old links cannot be hijacked (Q-24).
11. **One instance per controller.** If the pilot and the RCT have the same controller, they run on one instance and REQ-ENR-006 (pilot participants excluded from the RCT) is an ordinary lookup. The pilot information and consent text carries a sentence, drafted as a [PLATSHÅLLARE] for the PI, that the hashed number is checked at later enrolment to exclude pilot participants from the RCT and to keep one number per participant (DBR-008); the same-instance lookup and REQ-CON-003 rest on that sentence. If the controllers differ, they run on separate instances that share **no** keys or data, and pilot participants are kept out of the RCT only by self-declaration (Q-02; DBR-007):
    - self-declaration of pilot participation in the RCT screening call, with no data transfer. A one-bit query between instances under an inter-controller arrangement (former option (b)) is not built (cut 14).

    The route goes into the Art. 30 and DPIA input; plan §7.7 follows it. With KI as controller of every sub-study (default, for KI's authorised representative to confirm), one instance; self-declaration applies only if KI says otherwise. The RCT screening call asks about pilot participation in either case (DBR-007).
12. **Archival custody.** The processor's operation and storage are treated as technical processing and storage on KI's behalf, which the OSL opinion tests (pt 3; JF-02 (iv)); the Region utlån rule does not apply under KI. Whether lag (2015:602) om överlämnande av allmänna handlingar för förvaring (not on file; named in arkivlagen 11 §) or arkivförordningen 6 § andra stycket (samråd in good time when activity is to be transferred to a private body; SRC-LAW-05, EXT) bears on it is asked of KI's arkivansvarig; default: no.
13. **Archive clauses.** The DPA and operator agreement give KI access to programs and documentation to the extent RA-FS 2009:1 requires (1 kap. 9 §), bind the processor in writing to follow the applicable provisions, and give KI and Riksarkivet the right to check compliance (1 kap. 10 §; SRC-LAW-25, EXT). With export at any time and at contract end, they let KI make sure before it procures or takes the system into operation that records can be transferred to other systems and gallrade (arkivförordningen 19 a §; SRC-LAW-05, EXT). As GDPR Art. 28 terms and plan safeguards, not RA-FS requirements, they also state that the controller owns all data, metadata, document files, logs and timestamps; the owner label on every record and export; gallring only on KI's decision; custody limited to the contract term; sub-processor copies covered (WP19-T05).

---

## RDR-22 — Accurate description of the system to the ethics review and the funder

**Status:** proposed · **Owner:** PI · **Sources:** SRC-APP-12, SRC-APP-14, SRC-APP-15, SRC-APP-21, SRC-APP-22, SRC-APP-23, SRC-APP-24, SRC-APP-25, SRC-APP-27, SRC-APP-28, SRC-APP-29, SRC-LAW-01 16, 34–35 a §§ (EXT), SRC-LAW-14 (EXT), SRC-GUIDE-19 (EXT), SRC-GUIDE-31 (EXT) · **Constraints:** RC-14, RC-26

**Context.** The application describes "färdig och säker it-infrastruktur" developed with Klara Psykiatri, whose stability "interna tester har verifierat" (SRC-APP-22/23). The owner confirmed on 2026-12-10 that this is journalsystem's SMS and form-sending function. The study will instead run on a new, purpose-built system. journalsystem contributes selected utility code and operations scripts. The form-sending path that ran at Klara Psykiatri is not ported, and most of the ported SMS modules have no tests in journalsystem. The production stability evidence the application cites ("interna tester", SRC-APP-22/23) belongs to journalsystem and **does not transfer**. The study system's validation evidence is its own, gathered under the risk-based WP18 validation plan (WP18-T01).

**Decision.**

1. Every system description submitted with an ethics application (`system-description/v1.0`, `v2.0`) describes the system as it actually is: a new study system, which components come from journalsystem, how it was validated, and its data flows and sub-processors. It includes a provenance table listing each ported module, whether it came with donor tests, and the study-system test that now covers it. A WP18 task keeps the table by hand from plan §10.1 and checks it against the tagged build at each release tag (WP18-T07, REQ-GOV-010).
2. Wording is accurate. Links are 256-bit HMAC-derived values from a random per-row nonce, stored only as SHA-256 hashes and carried over TLS; they are not "encrypted links". Participants are pseudonymous to analysts but identifiable to the research team; they are not "anonymous". Data are never called anonymous unless they are tested against the EDPB anonymisation criteria (Guidelines 02/2026 draft, SRC-GUIDE-19, EXT); n<5 suppression alone is not that test.
3. The PI, with the medelsförvaltare, decides whether the grant terms require Afa Försäkring to be informed of the platform change and of the other departures in point 5, and does so before G2 if required (Q-25; Afa's general terms §5 c–d, §16.1 and §16.4 c, d, f, SRC-APP-29). Under §16.1 the medelsförvaltare gives the notice, and the medelsförvaltare and the PI as projektledare consult Afa; the projektledare handles all reporting to Afa (§12.1). Any such message stays factual and makes no efficacy claim.
4. Klara Psykiatri's post-project role (SRC-APP-24) covers maintaining the **code**. The study data is archived and then deleted (RDR-18). Klara Psykiatri's Intyg om samarbete (SRC-APP-27, on file since 2026-12-11) states an intention to collaborate "efter närmare överenskommelse", an existing collaboration on the technical platform's functions and an offer of clinical and/or organisational competence; it says nothing about post-project maintenance or a processor role, so that role rests on the application (pp.8–9) and the Q-03 and Q-21 agreements. Any post-project deployment is a new intended purpose (RDR-02).
5. **Departures from the approved application.** The PI keeps a signed table, before G2, re-checked at G4 (REQ-GOV-012). It feeds funder reporting and protocol and registry consistency; it is not an ethics notification. The consequence column is a draft for the PI to confirm.

   | Departure | Application text (page) | Plan decision | RDR/Q | Scientific or budget consequence | PI decision on informing Afa (date) |
   |---|---|---|---|---|---|
   | Primary outcome | "återhämtningsbeteenden, som registreras via SMS-plattformen" (p.6) | Questionnaire in both arms | RDR-20, Q-05 | Daily registrations become process and adherence measures; protocol, registry and SAP must name the questionnaire | — |
   | Feedback mode | "personlig feedback via SMS" (p.5) | Neutral SMS + read link | RDR-05 | Feedback text is not in the SMS body; read rate is a pilot criterion (RDR-05 point 7) | — |
   | Sleep-restriction exclusion | "kärnprinciper från KBT-I" (p.5) | Education only | RDR-16, Q-29 | Intervention content excludes individual sleep-window prescriptions; protocol and information texts say so | — |
   | Swedish-only criterion | — | Added | Q-15 | Narrower eligible population; justified in the protocol | — |
   | Follow-up anchor (only if departing) | "3, 6 och 12 månader efter avslutad insats" (p.4) | Per Q-12 | Q-12 | Timing of T2–T4 and of the last T4 window against the G7 lock | — |
   | New platform | "färdig och säker it-infrastruktur" (p.8), "interna tester" (p.6) | New study system | RDR-22, Q-25 | Validation evidence is the study system's own (WP18); none transfers from journalsystem | — |
   | Post-project scope narrowed to code | "Klara Psykiatri ansvarar för att SMS-systemet hålls uppdaterat" (pp.8–9) | Code only | RDR-22 point 4, RDR-02 | Any post-project deployment needs its own intended purpose and MDR qualification; the licence gives Klara Psykiatri the right to maintain the system after the project and KI access to the source (Q-21); the plan reads Afa's openness and IP terms (§5 i, §14, §15, SRC-APP-29) as binding the project's results (the intervention and method material, publications and the other projektresultat), not the study system's code, and Afa's public page on tools and methods developed in FoU projects (SRC-GUIDE-31) as speaking of those results: the terms do not mention software, and the agreement binds Region Stockholm as medelsförvaltare to them and says nothing about a system (SRC-APP-28); whether Afa reads its terms the same way is for the PI with this row (Q-25) | — |
   | Unbudgeted operating IT costs | Budget pp.9–11 has no such line | Q-22 | Q-22 | Hosting, the external pen test and the monthly security re-tests need funding (the accessibility review is an own review, REQ-ACC-001); the amounts in the decision are final and Afa pays nothing further (§10); the project budget is followed as adjusted by Afa's decision (§5 c) and a budget departure is a ground for Afa to end its commitment (§16.4 f); a different disposition of the funds needs Afa's approval on a written request from the medelsförvaltare and the projektledare (§9) (SRC-APP-29) | — |
   | Forskningshuvudman and medelsförvaltare | Application names Region Stockholm, Centrum för psykiatriforskning, as medelsförvaltare (p. 3) and names no forskningshuvudman; the agreement is signed for Region Stockholm (SRC-APP-28) | KI as forskningshuvudman and controller; Region Stockholm stays medelsförvaltare (owner direction 2026-12-11; KI confirms at G0) | Q-02, Q-25 | Whether this is a new circumstance to report (§16.4 c) or a transfer that needs Afa's consent (§5 d); the projektledare's employment by the medelsförvaltare unless Afa and the medelsförvaltare agree otherwise (§6) (SRC-APP-29; JF-13 f, JF-15) | — |
   | Ad targeting age | "riktad annonsering i sociala medier som frekventeras av målgruppen 16-25 år" (p.6) | Paid ads target ages 18–25 only; 16–17-year-olds via workplace and union channels (DSA Art. 28(2), SRC-LAW-14, EXT) | RDR-12, Q-16 | Fewer 16–17-year-olds may reach the RCT; the age mix is reported (CONSORT-C) | — |

6. The PI decides whether system descriptions state that the code was implemented by Claude Code sessions under the owner's supervision, and whether they disclose the developer's commercial products and the Klara relationship (Q-25, Q-21). The validation plan states the development method in any case (REQ-DOC-008).

**Reasoning.** EPL 16 § requires truthful information about methods (SRC-LAW-01, EXT). The system description is part of what the ethics review approves, and it is the baseline for later "ändringsansökan needed?" assessments (RC-26). From 2027-07-01 Överklagandenämnden för etikprövning (Önep) may issue granskningsbeslut on research carried out in breach of the act or the approval conditions, also for ongoing research (EPL 34–35 a §§, SRC-LAW-01, EXT), so an inaccurate system description has a supervisory consequence.

**Invariant.** The system description is generated from the REQ and RDR set and tagged. Its hash is recorded on the ethics-approval record (REQ-DOC-004).

---

## Approval table

Filled in by the named humans only. One row per RDR approval event. *Proposed and held (design simplification cut 48): one signature page per gate approving the RDRs listed for that gate at a named commit, signed by the PI, the operator and, for RDR-11, -15, -18 and -21, the controller signatory, with a clause map from each operative point of those four RDRs to the signed DPA annex, DPIA, gallringsbeslut or safety SOP, and carrying the batched design-basis confirmations; KI would register the page, and this table would keep its KI reference and SHA-256. It changes a records-handling routine, so it is held for the archive check in `changes/CHG-0001.md`; until KI's arkivansvarig has answered, the table below is used as written.*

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
| 2026-12-10 | 0.4 | Review batch 2 applied: RDR-03 programme day 1, anchors, fourth permitted change, state names; RDR-04 unmatched and replayed inbound; RDR-09 re-send link, phone mode Q-33, identity check; RDR-10 destination codes and ascertainment source; RDR-12 channel path, task basis, prospect data key, ad rules; RDR-14 stratum derivation, block sizes, statistician split; RDR-15 two-step cancel, erasure footprint, erasure register, Q-30; RDR-16 Q-29; RDR-18 export model, blinded allowlist, tombstone exclusion; RDR-19 pub_owner, retention_owner, value opacity, audit chain; RDR-20, -21, -22 (departures table); header binds to the IPS. Finisher pass: RDR-05 `compose_key` (one click, one message); RDR-21 pt 2 cites SRC-LAW-12 |
| 2026-12-10 | 0.5 | Round 3: RDR-01 primary-text reading of C-427/24, neutral MDSW route and the memo walk covering every IPS §3 row (F-01 … F-31); RDR-02 para 45; RDR-03 blocked deliveries and reporting standards; RDR-05 HSLF-FS fallback and 4 kap. 3 §; RDR-08 Borderline Manual counter-case; RDR-10 orosanmälan ground; RDR-11 sources and 4 kap. 3 § note; RDR-12 Art. 9 case law, recipients, ad rules, TTPA and the `study.controller` task-basis reference; RDR-13 owner direction, transitional rule, turning 18; RDR-14 adolescent share and CONSORT-C; RDR-15 erasure gloss and residual ciphertext; RDR-18 archive rules (retention and format table, samråd, two-step delivery, registration, transfers); RDR-21 OSL test, LEK, NIS2, utlån and archive clauses; RDR-22 supervisory note and ad-targeting departure; RDR-09 and RDR-20 cite SPIRIT/CONSORT-C 2026 (SRC-GUIDE-14), RDR-20 also SPIRIT 2025 (SRC-GUIDE-07) |
| 2026-12-10 | 0.6 | Citation check round 4 against the primary texts (`verification/source-verification-checklist.md`): RDR-01 MDSW route with the HSLF-FS 2021:32 6 kap. exceptions and the COM(2025) 1023 wording (Art. 70 not amended), Art. 2(12) quoted, in-house exemption from MDR Art. 5(5) itself; RDR-03 and RDR-09 CONSORT items pinned, TREND checklist not on file; RDR-08 Borderline Manual attributed to the MDCG working group and its calculator reasoning (steps 3 and 4); RDR-09 arm-masking as a design choice with CONSORT 20a/22b and SPIRIT 24a/25b; RDR-10 CONSORT-C 15.1 and OSL 40 kap. 7 g § conditions; RDR-11 prop. 2007/08:126 pp. 51 and 203; RDR-12 EDPB paras 14–15 as the plan's assessment, EPL 14 § second paragraph quoted with EPM's employer–employee guidance, EPM electronic-consent requirement, Commission para 69(b) and (g); RDR-13 option A and CONSORT-C/SPIRIT-C scope 0–19, EPM guidance on not informing guardians quoted (caveat removed); RDR-14 block sizes moved to the randomisation plan (SPIRIT 21b); RDR-15 prop. 2025/26:260 p. 129, Art. 17(3)(d) for all four purposes, EPL 19 § not an erasure exception, residual ciphertext; RDR-18 and RDR-20 CONSORT-C for the whole RCT report; RDR-21 OSL 10 kap. 2 a § olämplighet limb and lag (2020:914) 4 §, LEK 9 kap. 27 § and 4 kap. 12 § duty-holder, cybersäkerhet scope and reporting times. The PRIM status counts as EXT |
| 2026-12-10 | 0.7 | CONSORT-EHEALTH check against the owner-supplied article and V1.6.1 checklist (`verification/source-verification-checklist.md` v0.2): RDR-09 pt 5 cites CONSORT-EHEALTH 3b-i instead of 5-iii (arm-identical reminders change study methods, not the intervention version); RDR-18 pt 2 lists withdrawals, pauses and reinstatements (RDR-15 pt 4), pt 4 names the age in whole years at the first research consent, and pt 8 and pt 11 (new row 31) add the incident and outage log (REQ-OPS-014). Every RDR stays `proposed` |
| 2026-12-10 | 0.8 | Rule 5: an RDR that rests on existing practice, a robust design or the stricter reading cites its design-basis entry (owner directions of 2026-12-10; `regulatory/design-basis-method.md`); binds to matrix v0.7 |
| 2026-12-10 | 0.8 | Rule 5 revised after review: RDR approval confirms a design-basis entry only for the frameworks whose confirming roles sign it. Otherwise the RDR waits for the entry's confirmation, and an entry never replaces an RDR approval. |
| 2026-12-10 | 0.9 | Rule 5, third bullet: an unconfirmed entry holds back the REQ rows that cite it, not the RDR approval; who approves an RDR is unchanged. Binds to matrix v0.8 and the design basis method and register v0.2. |
| 2026-12-11 | 0.10 | KI re-base (owner direction 2026-12-11, "Karolinska Institutet is forskningshuvudman"; KI confirms at G0, Q-02; sources filed 2026-12-11). RDR-12 pts 6 and 8: the BankID archive note goes to KI's arkivansvarig (JF-21 e); never-joiners' identifying data are removed only under a recorded KI decision. RDR-18 pts 6–8: lock dumps and retention records under KI decisions and KI DHP v1.11 (SRC-LAW-29); one-step handover to the KI storage KI designates (Q-39) with formats as the strict default; KI's decommissioning route (DHP 2.6, 2.7.1). RDR-18 pt 11: the retention table re-sourced to KI DHP v1.11 and RA-FS 1999:1, rows 1–31 kept, types without a row marked "KI decision pending". RDR-18 pt 12: ARCHIVE_POINTS replaces the samråd points. RDR-18 pt 13: transfers under arkivförordningen 7 § and arkivlagen 12 §. RDR-21 pts 2 and 8: 46elks's public controller position (SRC-GUIDE-29); its role is a question for KI's authorised representative, and dontlog, history off or the shortest period, and deletion after storage stay the default. RDR-21 pts 4, 9, 11, 12 and 13: backups, NIS2, one instance, custody and archive clauses under KI. Region Stockholm's archive rules no longer apply; Region Stockholm stays the medelsförvaltare named in the application. Binds to matrix v0.11, method v0.3 and IPS v0.5. Every RDR stays `proposed`; no approval field is touched. |
| 2026-12-11 | 0.11 | KI re-base review (consistency review of the re-base). RDR-05: 46elks's 90-day history from its own policy (SRC-GUIDE-29). RDR-12 pt 1: under KI the task basis is SRC-LAW-20; SRC-LAW-21 only for a Region controller (RC-17). RDR-18 pt 10: an Afa request under its general terms (§3, §5 j; SRC-APP-29) goes to KI's registrator and never becomes system access; recommended default keeps participant-level data out. RDR-18 pts 11–12: the DHP starting point and RA-FS 1999:1 7 § as worded. RDR-21 pt 2: 46elks's DPA statement with its condition; whether the 2026-03-09 request was sent is unverified. RDR-21 pt 8: six months stays the worst case until letter A is answered. RDR-22: Sources add SRC-APP-28, SRC-APP-29 and SRC-GUIDE-31; pt 3 rests on the general terms (§5 c–d, §12.1, §16.1, §16.4); pt 4 reads Klara's statement as a declaration of intent; pt 5: the IT-cost row cites §5 c, §9, §10 and §16.4 f, the post-project row cites the licence texts, and a new forskningshuvudman/medelsförvaltare row. Binds to matrix v0.12, method v0.4, register v0.3 and IPS v0.6. Every RDR stays `proposed`; no approval field is touched. |
| 2026-12-11 | 0.12 | Design simplification cuts (owner direction 2026-12-11, decisions 1–4, "Approve all 77"). Applied: cuts 2, 5, 6, 9, 10, 11, 12, 13, 14, 20, 21, 23, 24, 25, 27, 28, 29, 30, 32, 33, 35, 37, 39, 41, 49, 50, 51, 53, 54, 55, 63, 65, 66, 67, 68, 73, 74, 76 and 77, and in part cuts 8 (the consent-record trigger of DBR-015), 26 (the parts not already in place), 38 (the Q-07 default), 43 (the list-file timing of row 10), 46 (DBR-017 and uncompressed WARC 1.1 until KI accepts WACZ; the cut itself is not made) and 69 (the olämplighetsprövning as a DPIA section). Rules 1 and 4: REQ status is derived (OD-1), and a citation must be VER before approval only where it is load-bearing at the RDR's gate; RDR-11, -15, -18 and -21 are approved only on provisions VER-verified in the legal opinion or by the confirming role of a confirmed entry. Header binds to the matrix and the IPS at the commit or tag an approval names, and to the method and register at the versions an approval names. RDR-01: the MDSW route is one sentence with the analysis at re-baseline, the template is a 4–6-page outline that adopts IPS §3/§3a and the content design by reference, the claims audit is a seven-point claims check (DBR-025), the p.2 categories are recorded (DBR-024), no letter to Läkemedelsverket is planned, and the guard sentence follows the derived status. RDR-03: staff record the send time; pending-row migration only on a Kritisk-Studie CHG; no history client and no automated resend; time-travel simulation in CI; the pilot's reporting guideline is the PI's choice (the TREND follow-up is settled). RDR-04: one matched participant, id-less callbacks stored, the replay test limited to callbacks that carry an id, SRC-GUIDE-29 cited. RDR-05: phrase bank as a frozen content item (DBR-023), the earlier-feedback list once IPS §3 covers it, rater export deferred to G4, and the read-page MFA fallback deferred to its trigger. RDR-06: the lint covers the phrase bank. RDR-08: the Q-07 default of no displayed sum for ISI-only cut-offs. RDR-09: number confirmation before the pilot follow-up window and an RCT control fixed at G4 (DBR-009); the identity check is RCT-only. RDR-10: no weekly checklist item (DBR-026), the crisis block versioned apart from the release, the safety SOP written as one clinician handbook with the ground table (DBR-001), and the caller's handover in the pre-consent call. RDR-11: no journal module. RDR-12: notice columns on the prospect row, an RCT study information page with an optional interest form (DBR-027), the task basis from the controller record, no birth-year hash in the pilot, one information text with an under-18 section (DBR-006), scopes fixed in the release configuration (DBR-022), a partial UNIQUE phone index, a neutral notice to people not included, and the two-year lapse counted from the decision date (DBR-021). RDR-13: no guardian path (DBR-018), the 2027 wording of 18 § for every consent (DBR-019), minor status computed on read, no birthday event (DBR-020), SPIRIT-C and CONSORT-C the PI's choice. RDR-14: the list generator replaces the randomisation statistician, reconciliation at event points, self-declaration (DBR-007) and the pilot-text sentence (DBR-008). RDR-15: STOPP matched against non-withdrawn participants, one inbound copy, the claim state removed. RDR-16: the clinician handbook. RDR-18: the list generator named in pts 3 and 4, CONSORT counts from one SQL view (pt 2), blinded day offsets from window opening, reporting standards the PI's choice, consent records rendered at export or at consent (DBR-015), the list-file decision before the import, and token pages captured per release (DBR-017), as uncompressed WARC 1.1 until KI accepts WACZ. RDR-20: SPIRIT-C and CONSORT-C if the PI applies them. RDR-21: an SMS provider switch only on a trigger, the recruitment host deferred with KI's page as the default, and option (b) of pt 11 removed. RDR-22: the provenance table kept by hand, W-04 removed, the accessibility review an own review, and the validation evidence gathered under the risk-based WP18 validation plan. Held for the archive check in `changes/CHG-0001.md`, as notes only: cuts 7 (with its draft entry C2, not filed), 22, 42, 48, 57, 64 and 72, and the held parts of cuts 8 and 43. Every RDR stays `proposed`; no approval field is touched. |
| 2026-12-11 | 0.13 | Owner decisions (c) and (h) of the walk-through after the cut change set (owner direction 2026-12-11, decisions (a)–(h); the others change no RDR text). RDR-10 pt 4 (h): the crisis block in the page footer is its own content item (text, SHA-256, the PI's approval reference); each activation is an append-only row (version, time, by whom, CHG id) that records when each version was live, and the version a page showed is recorded on its `sched.token_open` row instead of being derived. RDR-18 pt 11 row 3 (h): the crisis-block versions and their activations are named among the release activations (REQ-INT-012), with no new information type. RDR-12 pt 1, RCT bullet (c): the static study information page is on the recruitment host of RDR-21 pt 6, built at G4 in any case. RDR-21 pt 6 (c): for the RCT the recruitment host is built at G4 in any case, with a static study-information page whose text is in the RCT application (WP08-T10); it carries the interest form only if the PI chooses paid ads under Q-16 (WP08-T07; DBR-027), serves as the ad landing page if ads run, and later as the post-close notice. The pilot text is unchanged. RDR-11, Revisit when (owner direction 2026-12-11, journal conduit): if the clinicians must journal, the planned answer is a conduit that keeps the study system journal-free, either a link with no data transferred or a one-way copy triggered by one deliberate click of the named clinician, with nothing flowing back; neither is built until JF-01 is answered and the owner has chosen, and either first needs a row in intended-purpose-statement §3 and the T19 steps. RDR-05 pt 8, RDR-10 pt 5 and RDR-11 (the PDL wording check of 2026-12-11): the clinician documents care in the journal of the vårdgivare in whose activity the care is given, which can be the forskningshuvudman itself (PDL 1 kap. 3 §, 3 kap. 3, 4 and 10 §§; prop. 2007/08:126 pp. 50, 78, 106 and 224); the employer or capacity does not by itself decide the journal duty; PDL retention is at least ten years after the last entry (3 kap. 17 §). Every RDR stays `proposed`; no approval field is touched. |
| 2026-12-12 | 0.14 | Owner decision (i) (owner direction 2026-12-12, decisions (i) and (j); (j) changes no RDR text). RDR-21 pt 7: each service receives only its own secret set, with one written exception for dev, CI and staging only: `studyctl seed` receives the dev, CI or staging keys of each service whose domain functions it calls, and never a production key (plan §7.2 and WP05-T14). Every RDR stays `proposed`; no approval field is touched. |
| 2026-12-12 | 0.15 | Owner direction 2026-12-12, Afa terms and development funding. RDR-22 pt 5, departures table: in the row "Post-project scope narrowed to code" the licence gives Klara Psykiatri the right to maintain the system after the project and KI access to the source (Q-21), and the plan reads Afa's openness and IP terms (§5 i, §14, §15, SRC-APP-29) as binding the project's results, not the study system's code, and Afa's page on tools and methods (SRC-GUIDE-31) as speaking of those results, leaving Afa's own reading to the PI (Q-25); the row "Unbudgeted IT costs" becomes "Unbudgeted operating IT costs": hosting, the external pen test and the monthly security re-tests. Every RDR stays `proposed`; no approval field is touched. |
