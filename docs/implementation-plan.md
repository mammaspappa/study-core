# Implementation plan — study system for Afa Försäkring Dnr 20260248

**Version:** 0.11 (DRAFT)
**Date:** 2026-12-11
**Status:** Proposed. Not yet approved by the PI or the platform operator.
**Owner:** Platform operator (Q-03). Approved by the PI on behalf of the forskningshuvudman.
**Implements:** the system part of the approved Afa application Dnr 20260248 (`evidence/source-documents/afa-ansokan-dnr-20260248.pdf`) and its study design (`evidence/source-documents/studiedesign-rct.pdf`).
**Companion documents:** `traceability-matrix.md` (SRC → RC → REQ → RDR → WP → verification; baseline defects), `regulatory-decision-records.md` (RDR-01 … RDR-22), `intended-purpose-statement.md` (the study system's own intended purpose and MDCG walk), `claude-code-playbook.md` (how Claude Code executes this plan), `progress.md` (living status).

> **For Claude Code sessions.** Read `progress.md` first, then the WP section here, then the RDRs and REQ rows it cites. Follow `claude-code-playbook.md` §2 (session protocol) and §3 (stop conditions). Never fill in approval, verification (VER) or ethics fields. Those are for humans only.

---

## 1. Purpose and scope

This plan covers the **system** used in the study:

- the software and its configuration;
- the environments it runs in and how they are operated;
- the regulatory records that keep that system inside its boundaries.

**In scope:**

- recruitment entry for the pilot and the RCT;
- information, consent and eligibility;
- randomisation;
- daily SMS with the login-free checklist;
- clinician feedback;
- safety review support;
- follow-up questionnaires;
- withdrawal;
- research export and archive handover;
- operations from 2027-01 to decommissioning after 2030-01-01.

**Out of scope.** The plan supports these and supplies their system descriptions, but does not perform them:

- the research protocol and statistical analysis plan;
- the ethics applications themselves;
- focus groups and qualitative interviews, which are held outside the platform; the platform supplies interview-consent status and contact details for sampling (REQ-ENR-008);
- statistical analysis;
- publication;
- recruitment campaigns;
- the sponsor's clinical routines;
- any post-project deployment of the code or an instance (for example by Klara Psykiatri for employers or företagshälsovård, application pp.8–9). That is a new intended purpose outside this plan and needs its own MDR qualification by whoever puts it into service (RDR-02).

**Non-goal:** any clinical function in the platform. The platform stays the courier and filing cabinet (`intended-purpose-statement.md`; root `CLAUDE.md`). Each place where the study design touches that boundary has a regulatory decision record (RDR).

## 2. Starting point (2026-12-09)

**The study** (SRC-APP-10 … SRC-APP-21, SRC-FLOW-01):

- **Population:** retail employees aged 16–25 with elevated stress and sleep problems. 16–17-year-olds are included (owner direction, PI to confirm at G0; Q-09).
- **Phase 1:** a focus group, then a pilot with about 20 participants.
- **Phase 2:** an RCT with 160 participants, randomised 1:1. One arm gets the 4-week SMS programme; the other is a wait-list that gets the programme after the 4-week measurement.
- **Programme content:** daily SMS links to a checklist covering recovery, sleep (CBT-I principles) and a personal goal. A clinician sends feedback twice a week.
- **Questionnaires:** T0, 4 weeks, 3 months, 6 months and 12 months.
- **Ethics:** three ethics applications are budgeted; none is decided yet (SRC-APP-08). The study is research under EPL 4 § (a method meant to influence participants psychologically) and includes minors, so the new 6 a § exemption from ethics review (from 2027-07-01) is not available and no exemption is claimed (SRC-LAW-01, EXT; W-09).
- **Timing:** project period 2027-01-01 → 2030-01-01. Etikprövningslagen changes on 2027-07-01 (SFS 2026:1229).
  - SFS 2026:1229 transitional rule (primary text on file; EXT until a named human verifies): the amended Etikprövningslagen enters into force on 2027-07-01. Research approved before that date keeps the older provisions, except that the new 27 and 35 §§ and the new 35 a § apply. Research whose application was submitted to Etikprövningsmyndigheten before that date also keeps the older provisions, except that the new 18, 27 and 35 §§ and the new 35 a § apply. The trigger is the date the ethics application is submitted and, for approved research, the approval date, not the consent date or the start of the research. The pilot application (G2, target 2027-03-31) therefore falls under the older provisions, with the new 18 § if it is approved on or after 2027-07-01. The RCT application (G4, 2027-10 to 2027-12) falls under the new law in full. An ändringsansökan for the pilot stays under the pilot's rules.

**The systems that exist today.**

- **journalsystem** (`mammaspappa/journalsystem`, active until 2026-09). Its SMS and form-sending functions, used at Klara Psykiatri, are the "färdig och säker it-infrastruktur" and "interna tester" the application refers to (SRC-APP-22, SRC-APP-23; confirmed by the owner 2026-12-10). It is a PDL journal system. It carries interpretive features (score labels, trends, AI suggestions), and its own risk file (`docs/risk-form-scoring.md` §9) says scoring with interpretation labels *may* qualify as MDSW and, if so, would probably be rule 11 class IIa; no formal qualification has been made. The architecture review therefore rejected running the study on a fork of it.
- **Egenvård** (`mammaspappa/egenvard`) is the owner's research-oriented delivery platform. It has the right primitives (hashed SMS tokens, a 46elks client, encrypted responses, an append-only consent record, an immutable audit log, the clinician Veckoöversikt) and the right regulatory framing. However, it has been dormant since 2026-04-16 and its CI has never been green. It carries 41 baseline defects (`traceability-matrix.md` §5), including:
  - RLS inert in production;
  - delivered content that cannot be reconstructed;
  - SMS dispatch that is not concurrency-safe;
  - inbound replies discarded;
  - a safety-relevant queue capped at 50 items;
  - retention jobs that would destroy adherence evidence.

**Decision (2026-12-10, owner).** The study runs on a **separate, purpose-built study system**: TypeScript/Fastify over PostgreSQL 18 with database-enforced invariants, in a new private repository. Egenvård and journalsystem are code and document donors only. journalsystem contributes selected utility code and operations scripts (§10.1). The production stability evidence the application cites ("interna tester", SRC-APP-22, SRC-APP-23) belongs to journalsystem and does not transfer. The study system's validation evidence is its own WP18 OQ/PQ. See `adr/2026-12-10-study-system-architecture.md` and RDR-22.

**Evidence base:**

- `evidence/2026-12-09-codebase-mapping/` (ten read-only mapping reports)
- `evidence/2026-12-09-design-panel/` (three independent designs plus two judges, decisions D1–D14)
- `evidence/2026-12-09-architecture-options/` (six architecture options including other languages, four judges, a critic)

## 3. Roles and responsibilities

Assumptions in *italics* are open questions (§15) until confirmed in writing at G0.

| Role | Holder | Responsibilities in this plan |
|---|---|---|
| Forskningshuvudman and GDPR controller | *Karolinska Institutet (owner direction 2026-12-11; KI confirms in writing at G0, Q-02); task basis högskolelagen 1 kap. 2 § första stycket 2 (SRC-LAW-20)* | Ethics applications; sponsor MDR qualification (RDR-01); study DPIA under KI's DPIA instructions (DPO consulted; SRC-GUIDE-27); privacy notices; KI's gallring decisions and archive; OSL/TF/Art. 15 handling; approval of RDRs and change records; the Art. 6(3) task basis (Q-02); KI's approval of the study system as storage for research data (SRC-GUIDE-24 §6.2, SRC-GUIDE-28) |
| Medelsförvaltare | Region Stockholm, Centrum för psykiatriforskning (application p. 3) | Administers the Afa grant under the signed agreement and Afa's general terms (SRC-APP-28, SRC-APP-29). The projektledare is to be employed by the medelsförvaltare unless Afa and the medelsförvaltare agree otherwise (§6). As employer, the medelsförvaltare lets the projektledare dispose of working time (§4 a); it gives the project the resources it needs (§4 c), sees that ethics approval is obtained (§4 d) and, with the projektledare, answers for the project following Swedish law (§4 e); it tells Afa at once of a departure from the project plan that can affect the results (§16.1). Whether the study is carried out in the Region's verksamhet depends on whose service the PI and study staff work in (EPL 2 §; P-04; Q-02). Default: no controller, processor or archive role and no participant data (Q-02). Open, for KI's authorised representative and the PI: who pays and contracts Klara Psykiatri and hosting, who signs the DPA, whether KI's intyg om ansvarsfördelning or another agreement with the Region is needed, and whether Afa must be told (Q-03, Q-22, Q-25; JF-13, JF-15). Recommended default: KI signs the DPA; the PI arranges payment through the medelsförvaltare (JF-15); the processor holds the 46elks contract unless KI signs directly (Q-22) |
| KI's authorised representative | *Named in the G0 roles memo under KI's delegationsordning (Q-02)* | Signs controller decisions: the controller-signatory column of RDR-11, RDR-15, RDR-18 and RDR-21; the DPA and study annex; DSR and erasure decisions; KI's särskilda gallringsbeslut where KI's routine places them with the controller; KI's approval of the study system as storage for research data (SRC-GUIDE-24 §6.2, SRC-GUIDE-28); the role of 46elks (Q-04). The DPO is consulted and never decides (GDPR Art. 38(6), 39; SRC-LAW-02, EXT) Confirms design-basis entries for its framework (`regulatory/design-basis-method.md` §6). |
| KI's arkivansvarig | *Named in the G0 roles memo (Q-02)* | Answers the archive check in each CHG and decides whether KI consults Riksarkivet (§13; OD-9); confirms how each study record type maps to KI's dokumenthanteringsplan v1.11 (RDR-18 pt 11; SRC-LAW-29), the preservation formats and the custody of the archive package (Q-17, Q-39); KI's archivist keeps KI's arkivredovisning Confirms design-basis entries for its framework (`regulatory/design-basis-method.md` §6). |
| KI's registrator | *KI staff (Q-38)* | Registration of study records (Q-38); disclosure requests (RDR-18 pt 9); the `registrator` role and `register.extract` capability if Q-38 adopts the register extract Confirms design-basis entries for its framework (`regulatory/design-basis-method.md` §6). |
| Issuer of the intended-purpose statement | *The legal entity responsible for the study system's intended purpose, decided at G0 together with Q-02, Q-03 and Q-21 (assumed: KI as forskningshuvudman)* | Issues and signs `intended-purpose-statement.md` with the PI before G2 and re-confirms it at G3. RDR-01 item 5 records which entity would act as manufacturer if the sponsor's memo concludes MDSW Confirms design-basis entries for its framework (`regulatory/design-basis-method.md` §6). |
| PI | Martin Kraepelien | Protocol; content approval; delegations (maturity, eligibility, feedback); ändringsansökan assessments; safety SOP; signs RDRs for the forskningshuvudman; files KI's registeranmälan before processing starts (SRC-GUIDE-24 §4.1, SRC-GUIDE-27); keeps the study's data management plan in KI's DMPonline (SRC-GUIDE-24 §6); signs KI's form "Bevarande eller gallring av forskningsdata" at the latest at project end (KI's dokumenthanteringsplan (DHP) 4.4; SRC-LAW-29); as projektledare under Afa's general terms (SRC-APP-29): all reporting to Afa (§12.1), a copy of each ethics approval to Afa within two months of the decision (§5 f), open-access publication of the results (§14), and forwarding any Afa request for project material to KI's registrator (§3, §5 j; RDR-18 pts 9–10). Confirms design-basis entries for its framework (`regulatory/design-basis-method.md` §6). |
| Platform operator and processor | *Klara Psykiatri AB, named from day 1 (Q-03)* | Runs the instance under an Art. 28 DPA plus a study annex; holds no study role; post-project maintenance of code, not data |
| Sub-processors | *Hosting and backup storage; 46elks only if KI's authorised representative treats it as a processor (Q-04)* | Named in the DPA and in the answers to KI's registeranmälan (Art. 30) before G0/G3 |
| Study clinicians | PI-appointed, legitimation recorded | Feedback, review queue, safety contacts and referrals per SOP. *Capacity (research staff vs care staff of a vårdgivare) to be fixed in writing (Q-08)* |
| Research coordinator / data manager | PI-appointed | Prospects, calls, consent links, arm-masked follow-up lists, exports (two-person rules) |
| Qualitative researcher | PI-appointed | Samples interviewees from the audited interview-invitation list (REQ-ENR-008); interviews take place outside the platform |
| Randomisation statistician (unblinded) | *PI-appointed (Q-11)*; no enrolment, feedback, follow-up or analysis role | Generates the allocation list offline, writes the randomisation plan, receives the monthly and lock reconciliation report (RDR-14) |
| Trial statistician (blinded) | *PI-appointed (Q-11)* | Analyses the blinded outcomes package; never receives the allocation list, the reconciliation report or the key file; unblinded only as the unblinding plan says (Q-34, RDR-18) |
| Implementer | Claude Code sessions under the owner's supervision | Code, tests, CI, document drafts and trace upkeep, following the playbook; never production, real data or approvals |

## 4. Regulatory position in one page

1. **The study system has its own intended purpose:** delivery, storage and audit of study data (`intended-purpose-statement.md`). Egenvård's IUD v2.2 is untouched. Every function has a row (F-01 … F-31) in the statement's §3, walked through MDCG 2019-11 rev.1 steps 1–5 (SRC-GUIDE-01, EXT), plus an argument per MDR Art. 2(1) indent (§3a; SRC-LAW-08, EXT). Where step 3 is "yes" (the bare eligibility sum), steps 4 and 5 are argued explicitly. This follows the Läkemedelsverket reply: showing individual answers "utan att på något sätt behandla denna data" can be decisive (SRC-GUIDE-02). Where a function computes something, the computation is administrative and never about health: schedule times, CONSORT counts, or one bare eligibility sum shown to one reviewer. See RDR-02, RDR-08.
2. **The intervention's intended purpose belongs to the sponsor.** The sponsor signs a preliminary position (not MDSW, provisional) by G1, and the final MDR qualification memo with its claims audit before the pilot application (G2). The state is recorded in `docs/regulatory/rdr-01-status.json`, which CI and playbook tripwire T19 enforce. If it concludes MDSW, the plan stops and is re-baselined onto the MDR Chapter VI clinical-investigation route (RC-27 states today's route and the proposed one; RDR-01). **Honest limit:** a system built for one intervention cannot claim to be a neutral, general-purpose courier. Läkemedelsverket notes that context can qualify a data-collection tool (SRC-GUIDE-02 #3). If the intervention is MDSW, the study system is very likely part of the investigational device.
3. **Things the platform never does:** interpret responses; show participants aggregates of their own data; draft clinical text.

   Response independence has two tiers. Tier A: no send, cancellation, timing change or alert that the system decides on its own depends on the content or the presence of a participant's response or interaction, except the tier-A exceptions listed in intended-purpose-statement §2, each with its RDR. Tier B: an action that may follow a response or interaction is taken only by a named staff member, with an audit row, or at the participant's own explicit request, and only if it is a tier-B action listed in intended-purpose-statement §2. Anything on neither list needs an RDR and a new row in intended-purpose-statement §3 first.

   See RDR-03, -04, -05, -06, -07, -09, -10, -14, -15.
4. **Clinician monitoring is a human routine** that the platform supports with a complete, content-blind review queue. The platform does not monitor anyone (RDR-10). Clinical assessments and referrals are documented in a vårdgivare's own journal, pending a legal opinion (RDR-11).
5. **Research ethics are enforced in code, not only on paper:**
   - no enrolment without a PI-verified approval covering the shown texts;
   - no consent without a registry ID in a sub-study flagged `registry_required` (always the RCT; the pilot if Q-18 so decides);
   - no activation of a release that needs an ändringsansökan until the amendment is recorded.

   See RDR-12, REQ-GOV-001…005.

   EPL 6 § second paragraph (third paragraph from 2027-07-01) already obliges the forskningshuvudman to take measures that prevent research in its own activity from being carried out without approval or in breach of an approval condition, and wilful failure is punishable under 38 § second paragraph (both since Lag 2019:1144). An approval lapses if the research has not started within two years after the decision became final (6 §). EPL 14 § second paragraph (special attention at the ethics review to information and consent for a research person in a dependent position to the forskningshuvudman or a researcher, or with particular difficulty asserting their rights) is also existing law. All three apply to the pilot and the RCT; SFS 2026:1229 changes only their wording and numbering. These gates, and the approval conditions recorded on the ethics-approval record and shown to staff, are the forskningshuvudman's measures under that duty.
6. **GDPR.** The legal basis is Art. 6(1)(e) + 9(2)(j) + 89(1), with the public task laid down in national law under Art. 6(3) and recorded per controller in `study.controller.gdpr_task_basis` (one row per controller; for KI, högskolelagen 1 kap. 2 § första stycket 2, SRC-LAW-20; Q-02; EDPB Guidelines 1/2026 draft, SRC-GUIDE-09, EXT); research consent is an ethical requirement, not the legal basis. Other commitments:
   - data minimisation before consent;
   - pseudonymised exports with day offsets;
   - no individual data to employers, unions or the funder (Afa is owned by the labour-market parties); a request from Afa under its general terms (§3, §5 j; SRC-APP-29) goes to KI's registrator for a secrecy assessment and never becomes system access (RDR-18 pts 9–10);
   - archive handover instead of auto-deletion (RDR-12, -15, -18, -21).
   - Archive: KI's archive under arkivlagen, arkivförordningen, RA-FS and KI's dokumenthanteringsplan v1.11 (SRC-LAW-05, SRC-LAW-25, SRC-LAW-29); Region Stockholm's archive rules do not apply (owner direction 2026-12-11).
7. **Every legal citation in this plan set has a verification status.** Most primary texts are now on file in `evidence/primary-sources/` (2026-12-10), and for sources with status PRIM every citation has been located and quoted in `verification/source-verification-checklist.md`, but none is VER until a named human has checked it (PRIM counts as unverified, like EXT), and the regulatory watch list (traceability-matrix §2.4, W-01…W-30) is re-checked before each gate (WP19-T17). A gate cannot pass while it relies on an unverified source (REQ-DOC-005).

8. **Design basis.** Some questions about what a rule requires are settled without a legal opinion or an authority's decision:
   - by existing practice;
   - by a design that works under every plausible reading;
   - by the stricter reading, adopted by design where the change is minor (owner directions, 2026-12-10);
   - by putting a lenient practice to the controller as a decision.

   `regulatory/design-basis-method.md` sets:
   - the decision order;
   - the five criteria;
   - the decisions the method never takes;
   - who decides.

   Every such choice gets an entry in `regulatory/design-basis-register.md`, so that a later inquiry can be answered from the record (REQ-DOC-010). Who decides:
   - The developer proposes.
   - The owner adopts an entry for development and CI only.
   - The controller-side role for each framework confirms an entry before production. The DPO is consulted and never confirms.
   - Until confirmation, no REQ row that cites the entry is set to `implemented`, and the function it shapes stays off outside dev and CI, as with an unapproved RDR.

   The method, the register and the owner-direction entries of `progress.md` go to the controller as PDF/A at each gate, and the register goes into the archive package (RDR-18 pt 8).

## 5. Study → system mapping

| Study element (source) | System capability | RDR | Primary WP |
|---|---|---|---|
| Ethics approval before each sub-study (SRC-APP-01, SRC-APP-08) | Ethics-approval records with two-person verification; hard enrolment gates | RDR-12 | WP07 |
| Informed consent after written + oral information; withdraw any time (SRC-APP-02) | Oral-information record, versioned texts, per-scope consent ledger, three withdrawal channels | RDR-12, RDR-15 | WP08, WP15 |
| 16–25-year-olds incl. minors (SRC-APP-10) | Age from date of birth, maturity assessment, exclusion or guardian path per approval; owner direction 2026-12-10 to keep 16–25 incl. minors, PI confirms at G0 (Q-09) | RDR-13 | WP08 |
| Recruitment via industry channels; social media for the RCT (SRC-APP-20) | Staff-entered prospects (pilot); static interest page with no SMS and no trackers (RCT); paid ads target ages 18–25 only, 16–17-year-olds via workplace and union channels (Q-16) | RDR-12 | WP08 |
| Randomisation 1:1 to programme or wait-list (SRC-APP-18, SRC-FLOW-01) | Imported independent list, grant-based concealment in `alloc.slot`, reveal within eligibility confirmation | RDR-14 | WP14 |
| Daily SMS with unique links for registration (SRC-APP-15) | Plans materialised in advance, at-most-once dispatch, per-row tokens, quiet hours | RDR-03 | WP03, WP09 |
| Three focus areas incl. CBT-I principles and personal goal (SRC-APP-14) | Daily checklist with stable item codes; no sleep parameters; catalogue goal echo | RDR-16, RDR-17 | WP10 |
| Content, tone and timing co-created (SRC-APP-16) | Content as code, co-design log, releases frozen per phase | RDR-06 | WP10 |
| Clinician feedback via SMS twice a week (SRC-APP-15) | Click-to-send composer, neutral SMS plus read link, protocol-calendar worklist, arm guard | RDR-05 | WP11 |
| Clinician monitors data; routine to catch and refer deterioration (SRC-APP-06) | Complete content-blind review queue, inbound SMS storage plus receipt, coded safety records, SOP | RDR-04, RDR-10, RDR-11 | WP12 |
| Questionnaires at start, 4 weeks, 3/6/12 months; ISI etc. (SRC-APP-21) | Capture-only instruments, windows, arm-masked human-confirmed re-sends | RDR-08, RDR-09, RDR-20 | WP13 |
| Wait-list gets the programme after the main measurement (SRC-APP-18) | Crossover fixed at allocation, clinician hold with deviation | RDR-03 | WP09 |
| Feasibility >70 % (SRC-APP-13) | Raw delivery, open and submit events exported per planned day (REQ-DAT-013); the definition is fixed in the protocol or SAP by G3; computed offline | RDR-18 | WP16 |
| LMM, ITT, sex-specific analyses (SRC-APP-09, SRC-APP-21) | Long-format pseudonymised export, codebook, blinded set, locks | RDR-18 | WP16 |
| No individual data to employers or unions (SRC-APP-03) | No such role or export; no workplace identifiers; offline aggregates with suppression | RDR-18 | WP06, WP16 |
| Afa may examine the project and ask for the full project material (SRC-APP-29 §3, §5 j) | No funder role, view or export; a request goes to KI's registrator as a disclosure request with an OSL 24 kap. 8 § assessment (Q-20) | RDR-18 | WP06, WP16 |
| Tokens, GDPR, EU servers (SRC-APP-07) | Neutral domains, Swedish hosting, EU Object Lock backups, named sub-processors | RDR-21 | WP02, WP05 |
| Klara Psykiatri maintains the system after the project (SRC-APP-23, SRC-APP-24; Klara's statement, SRC-APP-27, states an intention to collaborate, not maintenance) | Processor role; code handover under the Q-21 licence with the post-project clause; data archived and deleted | RDR-02, RDR-22 | WP20 |
| Research questions: desirability/usability; persistence "3, 6 och 12 månader efter avslutad insats" (SRC-APP-12) | Explicit timepoint anchors in ProtocolConfig (Q-12); usability through interviews and, if chosen, a T1 acceptability item (Q-31) | RDR-03, RDR-20 | WP09, WP13 |
| Pilot for technical stability and user experience; ongoing interviews (SRC-APP-17) | Pilot PQ on pilot paths (WP18); audited interview-invitation list (REQ-ENR-008) | RDR-12 | WP18, WP08 |
| Gender perspective: both sexes, sex-specific analyses (SRC-APP-09) | PI-approved self-reported kön item at T0 (REQ-ASM-007); non-health stratum derived from it (REQ-RND-009); analyses offline | RDR-14, RDR-18 | WP13, WP14 |
| Reference group reviews intervention content (SRC-APP-26) | Content-only reviewer export of each release (WP10-T04); no data access (REQ-DAT-010) | RDR-18 | WP10 |
| Budget: SMS traffic 5 000 / 15 000 / 5 000 kr (SRC-APP-25) | Informational: ≈8–9k SMS segments across pilot and RCT (estimate; per-segment price UNVERIFIED). IT costs have no budget line (Q-22; departures table, RDR-22 point 5) | RDR-22 | WP19 |

## 6. Gates and timeline

All dates are targets, and ethics processing times are unverified. At each gate, a dated review snapshot (`reviews/gate-GN-YYYY-MM-DD.md`) and a human-review checklist are produced. A gate cannot pass while a requirement or document it relies on cites an EXT source that no named human has verified. The snapshot also records the re-check of every watch-list row due before the gate (traceability-matrix §2.4), the check of every design-basis entry's revisit triggers, the entries still awaiting the controller's confirmation, and those whose point of no return comes before the next gate. The design-basis method, the register and the owner-direction entries of `progress.md` go to the controller as PDF/A with each snapshot (`regulatory/design-basis-method.md` §7).

| Gate | Target | Entry criteria (summary) |
|---|---|---|
| **G0** Roles and regulatory go | 2027-01-31 | Roles memo signed: KI as forskningshuvudman and controller, Region Stockholm (Centrum för psykiatriforskning) as medelsförvaltare, KI's arkivansvarig and registrator, the single processor, the sub-processors and the hosting chosen; it records KI's written approval of the study system as storage for research data (SRC-GUIDE-24 §6.2; SRC-GUIDE-28). KI's written confirmation precedes the first study record anywhere, focus-group material included. Once KI holds the records it may part with them only as arkivlagen 12 § allows. Records that arise first at a Region Stockholm authority could be handed to KI only with support in a lag or a särskilt beslut of regionfullmäktige (arkivlagen 15 §; SRC-LAW-05). Ethics-application split and dates agreed (Q-01). Legal opinions commissioned: journal duty, including a clinician's acute-risk assessment of a prospect; OSL outsourcing, asked separately for (i) the IaaS host, (ii) the backup provider, (iii) 46elks (message content and stored inbound bodies), including LEK 9 kap. 31 § (SRC-LAW-12, EXT), and (iv) whether the operator assignment, including processor staff and the owner with production access and decrypting CLI rights, is purely technical processing or storage solely for the controller (prop. 2022/23:97; SRC-LAW-17, EXT), and what changes if Klara Psykiatri staff hold study or care roles; referral disclosure; orosanmälan; erasure of allmänna handlingar in the study system; registration of study records under OSL 5 kap. (SRC-LAW-17, EXT; JF-18, Q-38); dataskyddslagen 4 kap. 3 § (SRC-LAW-03, EXT) for feedback, safety contacts, referrals and advice (JF-23, Q-41). Sponsor MDR memo drafted. Architecture ADR approved. Dev host taken off the internet. The roles memo records the controller's delegation reference (covering DPA signature and retention/gallring matters) and the issuer of the intended-purpose statement (Q-02). Q-21 answered in writing: code ownership and licence to Klara Psykiatri and the forskningshuvudman signed, including the post-project clause (RDR-02); contracting chain recorded (who signs the DPA, and who pays and contracts Klara Psykiatri and hosting, Q-22; sub-processor status of the owner's company); COI declarations from the owner and Klara Psykiatri (and any applicant with a Klara relationship) on file; Q-03 procurement route recorded. Neutral domain(s) registered and the 46elks number ordered by the controller or the processor (Q-24). The roles memo names KI's arkivansvarig and states that the study records form part of KI's archive (arkivlagen 3–4 §§, SRC-LAW-05); whether KI's intyg om ansvarsfördelning or another agreement with Region Stockholm as medelsförvaltare is needed is recorded (SRC-GUIDE-24 §3; SRC-LAW-29); if the roles memo is signed after 2027-01-01, it records that no study record existed before signature. The delegation reference also covers KI's särskilda gallringsbeslut that KI's routine places with the controller, the archive-check answers (§13) and the confirmation of design-basis entries; the PI's gallring form follows KI's dokumenthanteringsplan (SRC-LAW-29). KI's archive question list sent to KI's arkivansvarig (WP19-T15). The supply-chain part of Q-27 (Cybersäkerhetslagen 2 kap. 3 § p.4; SRC-LAW-13, EXT) assessed before the processor, hosting, backup and 46elks are chosen, and Klara Psykiatri states whether it is an in-scope entity. The PI confirms, for the forskningshuvudman, the owner's direction to keep the approved 16–25 range with minors included (Q-09). Legal opinions are not ordered for JF sub-questions that a confirmed design-basis entry closes (`regulatory/design-basis-method.md` §3). |
| **G1** Engineering foundation | 2027-02-15 | CI green on a single lockfile with a blocking audit (no critical/high). Branch protection with enforce_admins. Trace, boundary and freeze guards live. No study feature merged before G1. Sponsor's preliminary MDR qualification position (not MDSW, provisional) signed by the PI for the forskningshuvudman; `docs/regulatory/rdr-01-status.json` set to `preliminary-not-MDSW` by a human. |
| **G2** Pilot ethics application | 2027-03-31 | Sponsor MDR memo signed, with its claims audit (RDR-01); an MDSW conclusion means STOP. Intended-purpose statement v1.0 approved and signed by its issuer and the PI. System description v1.0 PI-approved and tagged, with every cited source verified. Primary-outcome definition settled (RDR-20). Draft adult and youth information texts, stating the disclosure rules of RDR-10 pt 5 (WP19-T07). Instrument licences confirmed. SFS 2026:1229 transitional provisions (SRC-LAW-01; primary text on file) verified (VER) by a named human, with `ethics_approval.law_version` derived from the application-submission and approval dates (RDR-13 pt 7; documentary only). Q-17(a) decided: Object Lock period and the retention criteria stated in notices and the DPA. Q-29 decided. Departures-from-the-application table signed by the PI (RDR-22 point 5). Every RDR whose index row says G2 approved. An operational adherence/feasibility definition is recommended in the pilot protocol (required at G3). JF-01 answered, including its MFA question (Q-08). Q-41 principle settled. Q-40 decided, and the draft information texts state retention accordingly (WP19-T07). Q-18 decided for the pilot: registry, or a recorded decision that pilot results are not reported as trial results; data-sharing statement; dissemination to participants. Research-participant insurance confirmed in writing by KI for participants who are not patients, including 16–17-year-olds and remote participation, with the limits of the terms (home, personnummer, accident or infection only; JF-11 e–f) (Q-19; SRC-GUIDE-30). **Kritisk-Studie change control starts.** |
| G2b Focus group | after its approval | Approval recorded. No participant data on the platform. Co-design log ready. |
| M-DPIA Controller DPIA residual-risk conclusion | ≤ 2027-05-10 | KI's DPIA, made under KI's DPIA instructions (Dnr 1-282/2022; SRC-GUIDE-27) with the DPO's advice sought (Art. 35(2)), concludes whether high residual risk remains. That is 14 weeks before the earliest G3 date, leaving room for an IMY prior consultation (Art. 36(2): up to 8 + 6 weeks) before G3 (RSK-15). |
| **G3** Pilot go-live | 2027-08-16 … 09-01 (not July) | Pilot approval recorded and PI-verified for the exact texts and release. DPA, annex and hosting signed; 46elks contract signed on the role KI's authorised representative has decided, either 46elks as a controller in its operator role, as it publicly states, or a processor under a DPA requested from 46elks, the decision covering stored inbound bodies (SRC-GUIDE-29; SRC-LAW-02, EXT; RDR-21 pt 2; Q-04). Controller DPIA signed, and either it concludes no high residual risk or IMY's Art. 36 response has been received. Intended-purpose statement re-confirmed against the frozen pilot-1.0 release (unchanged, or re-approved with a CHG and a history row). KI's registeranmälan for the pilot filed by the PI (SRC-GUIDE-24 §4.1; SRC-GUIDE-27). DPA and annex published. Adult and youth notices published, stating the storage period or the criteria for it and the Art. 6(3) task basis (`study.controller.gdpr_task_basis`), the recipients of the pseudonymised datasets and a contact point reachable by phone and by e-mail or post. The published adult and youth information texts state the disclosure rules of RDR-10 pt 5 and, if RDR-21 pt 11 option (b) is chosen, the hashed-number check (WP19-T07). Q-17(b): a KI decision on the data of prospects who never join is recorded before the first prospect, or the notices give a criterion tied to a study milestone (as a last resort, that prospect data are kept until KI decides). Journal-duty opinion received; RDR-11 approved. All pre-pilot BL items closed with tests. PITR drills on staging and prod. Monitoring and dead-man switch live. WCAG audit passed at the level the föreskrifter under lag (2018:1937) require (SRC-LAW-06, EXT), built to WCAG 2.2 AA, and the statement published naming Digitaliseringsmyndigheten. Safety SOP signed. MFA enrolled. pilot-1.0 frozen. OQ/UAT signed. Pilot registered if Q-18 so decides (recommended). OSL outsourcing opinion received and RDR-21 pt 3 documented. A short confirmation that the pilot information, consent and youth texts do not rely on the married-minor paragraph that SFS 2026:1229 removes from 18 § (SRC-LAW-01, EXT). Every CHG since G2 that touched participant texts is covered by the approval or a komplettering. Operational adherence/feasibility definition (unit; numerator; denominator, including system-caused missed and paused days; grace and late-registration rule, Q-14) recorded in the pilot protocol or SAP. Every RDR whose index row says G3 approved. Before the first production record, KI's arkivansvarig has stated the preservation formats for the pilot record types, or has recorded the strict defaults as KI's interim choice (RA-FS 2009:1 3 kap. 2 §, SRC-LAW-25; arkivförordningen 19 a §, SRC-LAW-05; Q-17(c)). Archive-format proof export on synthetic data given to KI as input to its test before operation (RA-FS 2009:1 3 kap. 5 §; WP16-T07). Registration decided (Q-38). Safety SOP states the ground for each measure concerning a participant (Q-41) and the orosanmälan disclosure ground (OSL 10 kap. 28 §, SRC-LAW-17, EXT; RDR-10). Link-SMS delivery checked on handsets (WP18-T09) and 46elks's LEK status confirmed (RDR-21 pt 8). On request, per sub-study, the approval record with its conditions, the hashes of the approved texts and of the system description, the consent and oral-information ledgers and the CHG/ändringsansökan log can be produced (EPL 34–35 §§: ÖNEP supervision, its right to information, documents and premises, and its förelägganden and förbud, in force today. From 2027-07-01, 35 § also covers approval conditions and makes the åtalsanmälan discretionary, and the new 35 a § allows granskningsbeslut; both apply to the pilot under SFS 2026:1229 transitional points 2–3 (prop. 2025/26:260 pp. 141–142); SRC-LAW-01, EXT). Every design-basis entry (DBR) cited by a requirement the release relies on is confirmed by its controller-side role (`regulatory/design-basis-method.md` §7). |
| **G4** RCT application and freeze | 2027-10-01 … 12-15 | RCT application filed during the pilot; it falls under the amended Etikprövningslagen in full (SFS 2026:1229; SRC-LAW-01, EXT). SFSR checked for amendments to 2003:460 after SFS 2026:1229, and the 19 § wording checked against the RCT texts. Pilot technical validation report. rct-1.0 candidate with CHG and ändringsansökan assessments. Randomisation statistician's randomisation plan. System description v2.0. SAP estimands incl. post-crossover handling. Preservation formats confirmed by KI's arkivansvarig (Q-17(c)). RCT ad texts and targeting parameters included in the RCT application. Escalation decision taken from the recruitment arithmetic: an Afa extension, or a shortened T4 pre-specified in ProtocolConfig. Monthly recruitment-rate decision rule pre-specified (WP20-T01). Unblinding plan recorded (Q-34, RDR-18). The SAP hand-off includes a pre-specified sensitivity analysis for withdrawal by arm (Q-30). RDR-09b decision taken from pilot data (RDR-09 pt 5). Departures table re-checked. Pilot validation report includes the progression metrics (WP18-T06). Archive plan final and given to KI as input to its preservation strategy (WP19-T12; Q-39). The mapping of the remaining record types to KI's dokumenthanteringsplan confirmed by KI's arkivansvarig, with KI decisions for the types no row covers (RDR-18 pt 11; Q-17(b); SRC-LAW-29). Each platform's EU ad policy recorded as dated evidence, the draft RCT ad reviewed at zero spend from the controller's own account, and fallback channels with their channel codes in the RCT application (Q-16). Complete RCT registry entry, with its data-sharing statement, submitted once Q-05 is settled (Q-18). |
| **G5** RCT go-live | 2028-01-17 … 02-15 (target window; the absolute latest G5 is the hard stop minus 160 ÷ the actual monthly rate, ≈2028-02-22 at 22 per month, see the recruitment arithmetic below) | RCT approval and amendments verified. Trial registered, and the registry-ID gate active. Allocation list hash in the TMF, staging OQ, two-person activation. rct-1.0 and app tag frozen. Pen-test highs closed. Load test, time-travel/DST suite and second restore drill passed. Export validated on pilot data. DPIA re-checked. End-to-end staging walkthrough on the post-upgrade build with staff test phones (WP18-T08). Signed summer 2028 rota (operator, deputy, clinicians) with feedback-calendar cover for every planned allocation month, plus inbound-review and follow-up cover for summer 2029 (WP20-T03). The G3 supervisory-evidence check repeated for the RCT. Every design-basis entry (DBR) cited by a requirement the release relies on is confirmed by its controller-side role (`regulatory/design-basis-method.md` §7). Every design-basis entry whose point of no return is an archive delivery is confirmed before any archive delivery. |
| **GC** Change control | standing from G2 | Every PR carries its class and IDs. Kritisk-Studie changes need the forskningshuvudman's written ändringsansökan assessment, made by the PI under a recorded delegation (REQ-GOV-006), and code blocks activation until any amendment is recorded. CONSORT item-10 change log. Change-control layers per §13. Archive check per §13. |
| **G6** Enrolment closed and T1 lock | ≈2028-09 … 11 | Last allocation ≤ 2028-09-30 logged. T1 lock ≈ last allocation + 40 days. Reconciliation done. T1 lock export with deviation counts by kind and arm; the lock dump is processor-side integrity evidence only (RDR-18). Deviations assessed. No runtime major upgrade after G5; the only window was the pilot→RCT boundary (G4), recorded in a CHG with re-validation. |
| **G7** Final lock, archive, decommission | lock ≤ 2029-11-15; handover ≤ 2029-12-15 | Last T4 window closed. Review items and DSRs closed. Final export and key file receipted by KI; the full archive package delivered in one step to the KI storage that KI's arkivansvarig designates, with KI's receipt (RDR-18 pt 8; Q-39). The PI's signed KI form "Bevarande eller gallring av forskningsdata" filed with the package (DHP 4.4; Q-40). Deletion at the processor only under KI's decommissioning route, an "Avveckling av system" ärende with a "Särskilt beslut enligt gallringsutredning" (DHP 2.6, 2.7.1; SRC-LAW-29) covering the live database, lock dumps, backups and the technical fields left out of the extract, or with a written statement from KI's arkivansvarig that rows of the dokumenthanteringsplan cover it (JF-19). Web captures in the package (REQ-OPS-013). Destruction record filed. Final regulatory review. The code handover README and the Q-21 licence carry the post-project clause: any use of the code or an instance outside an approved sub-study is a new intended purpose that needs its own MDR qualification by whoever puts it into service (RDR-02). |

**Archive points.** Under the owner direction of 2026-12-11 (Karolinska Institutet is forskningshuvudman; KI confirms at G0, Q-02), the study records are treated as KI's allmänna handlingar in KI's own archive (arkivlagen 3 and 4 §§, SRC-LAW-05; JF-07 a). Region Stockholm, the medelsförvaltare named in the application, is not their huvudman, so Region Stockholm's archive rules, a samråd with Regionarkivet and its tillstyrkan, a gallringsframställan and an informationsredovisning do not apply. KI may gallra the records only under Riksarkivet's föreskrifter or decisions, unless a lag or förordning has special gallring rules (arkivförordningen 14 §). For research records that is RA-FS 1999:1 (SRC-LAW-25): KI sets the time or frist for gallring itself, always keeps the records that hold the basic facts on the project's purpose, method and results, executes no gallring before it has tried whether records must be kept for continued scientific value in the field or another field, great value for the history of science, cultural history or personal history, or great public interest, and, when setting a frist, takes into account that records are not gallrade before the results are reported and published or otherwise made public, a reasonable time for verifying them has passed and the financial account is done (5–8 §§). KI applies these rules through its dokumenthanteringsplan v1.11, whose starting point is that a record is kept and otherwise needs a särskilt gallringsbeslut (Läsanvisningar, p. 5); research records are process 4.4 (SRC-LAW-29); KI's arkivansvarig confirms how each study record type maps to it (RDR-18 pt 11). Before KI procures or takes the system into operation, KI makes sure that the system allows records to be transferred to other systems and gallrade (arkivförordningen 19 a §), and KI's preservation strategy states the formats before operation (RA-FS 2009:1 3 kap. 2 §); the archive export shows the transfer and the formats on synthetic data before G3 (WP16-T07). A change to the storage method (hosting, backup or SMS provider, a database major-version migration or the archive export format), to records-handling routines, to retention, to the huvudman or to the operating arrangement is not applied before its CHG records the answer of KI's arkivansvarig, who decides whether KI consults Riksarkivet first (arkivförordningen 6 §: samråd bör precede a change of organisation or working methods, and ska take place in good time if activity is to be transferred to a private body; plan §13). No record is gallrad without a recorded KI decision, and until KI's arkivansvarig confirms the accepted formats, archive exports contain no JSON or Markdown.

**Recruitment arithmetic.** About 22 randomised per month means 160 take ≈7.3 months (seasonal assumption: Q-35). With G5 on 2028-02-15 the last allocation falls ≈2028-09-23, so the target path has no slack; the latest G5 that still reaches 160 by the hard stop of 2028-09-30 is ≈2028-02-22. Holding the hard stop with a G5 on 2028-03-31 gives only ≈132 randomised, below the 160 behind the power calculation (SRC-APP-19). The escalation decision is therefore taken at G4 entry (2027-10): an Afa extension, or a shortened T4 pre-specified in ProtocolConfig before G5 (for participants randomised after a cut-off date, the T4 window closes at min(R+395, a fixed calendar date); it is materialised at allocation and recorded in the registry entry and the SAP). The anchor chosen in Q-12 moves the hard stop (R anchor 2028-09-30; intervention-end anchor ≈2028-09-02; own-programme-end anchor for both arms ≈2028-07-26). Coordinator calls and clinician time, not software, are the binding capacity constraint: an estimated 300–400 calls for 160 randomised. Statistical analysis stays out of scope (§1).

**End game.**

| Milestone | Target (R anchor) | Owner |
|---|---|---|
| Last allocation | ≤ 2028-09-30 | PI and research coordinator |
| T1 lock | last allocation + ≈40 days (≈2028-11-09) | data manager |
| Last T4 window closes | last R + 395 (≈2029-10-30; ≈2029-11-27 if T2–T4 are anchored on the end of the intervention, Q-12) | research coordinator / data manager (confirms in the final-lock record that the last window has closed) |
| Final lock | ≤ 2029-11-15 | data manager and trial statistician |
| Archive handover | ≤ 2029-12-15 | controller |
| Slutrapport to Afa | deadline to be confirmed with Afa (Q-20) | PI |

## 7. Architecture

The decision and the alternatives are recorded in `adr/2026-12-10-study-system-architecture.md`. This section describes what is built.

### 7.1 Overview

```
 participants (SMS + browser, no login)                         staff (browser, MFA)
        │  neutral link host (HTTPS)                                    │ staff host (HTTPS, IP-allowlist optional)
        ▼                                                               ▼
 ┌──────────────┐   Caddy 2 (TLS, per-host routing, token paths and query strings redacted from logs)
 │    Caddy     │──────────────────────────────┬────────────────────────┐
 └──────────────┘                              │                        │
        │                                      │                        │
 ┌──────▼──────────┐                  ┌────────▼────────┐      ┌────────▼────────┐
 │ web-participant │ role app_public  │   web-staff     │      │ 46elks callbacks│ (IP allowlist + per-dispatch HMAC or path secret,
 │ Fastify, no-JS  │ EXECUTE pub_* only│ Fastify, MFA    │      │ → web-participant│  pub_ingest_* functions)
 │ pages           │                  │ role app_staff  │      └─────────────────┘
 └──────┬──────────┘                  └────────┬────────┘
        │                                      │
        ▼                                      ▼
 ┌─────────────────────────── PostgreSQL 18 (internal network only) ─────────────────────────────┐
 │ schemas: ref · study · identity · consent · sched · resp · fb · inbound · safety · alloc ·     │
 │          wdr · audit · ops · export      append-only ledgers · hash-chained audit · gates     │
 └───────────────▲──────────────────────────────────────────────────▲─────────────────────────────┘
                 │ role app_worker (no SELECT on answer values)      │ role app_export (export runs)
        ┌────────┴────────┐                                  ┌───────┴────────┐
        │     worker      │── HTTPS ──► 46elks (SMS out,     │   studyctl     │ content import, allocation import,
        │ single leader,  │            dontlog=message)      │   (CLI)        │ export, key file, audit verify,
        │ no inbound port │── heartbeat ─► external dead-man │                │ retention apply, controller-decided erasure
        └─────────────────┘   switch at a second EU provider └────────────────┘
 Backups: base backup + WAL (encrypted) → EU S3-compatible storage with Object Lock at a second provider
```

### 7.2 Processes

| Process | Responsibility | DB role | Holds secrets |
|---|---|---|---|
| `web-participant` | Token pages: consent, checklist, questionnaires, feedback read, withdrawal, crisis block, (RCT) interest page; 46elks delivery-report and inbound webhooks | `app_public`: EXECUTE on `pub_*` functions only | Phone-HMAC key; `whendelivered` HMAC key (verify); inbound-webhook path secret; public halves of the participant-write keys. No field KEK, no token-derivation key, no 46elks credentials (key-custody table) |
| `web-staff` | Staff login (MFA), study configuration, prospects, calls, consent links, eligibility, review queue, feedback composer, safety records, withdrawals, worklists, deviation lists | `app_staff`: table grants per capability, no DELETE | Field KEK, phone-HMAC key, TOTP-secret key (under the KEK), session key, Idura client secret |
| `worker` | Plan materialisation on activation events, outbox claim and dispatch, reconciliation, missed-window detection, daily metric, minor-status recompute, heartbeat | `app_worker`: no SELECT on answer values or free-text tables | 46elks credentials, token-derivation key, `whendelivered` HMAC key, field KEK (phone decryption for sends) |
| `studyctl` | Content-release import, allocation-list import and verification, approved export runs, key file, audit-chain verification, retention apply, controller-decided erasure | `app_export` (exports, key file); EXECUTE on `retention.apply()` and `erasure.apply()` (owned by `retention_owner`); nothing else | Per command, from the operator's session (KEK for decrypting exports; the custodian's age/X25519 key for the allocation import); never stored in the image |

**Key custody.**

| Key | web-participant | web-staff | worker | studyctl | Notes |
|---|---|---|---|---|---|
| Field KEK (wraps each person's data key) | no | yes | yes (phone decryption for sends) | per command (export, key file, erase) | Same VM as the database (RDR-21 pt 7) |
| Per-person data key (DEK) | no | unwraps | unwraps | unwraps | Created by web-staff when the prospect is recorded; carried over to the participant; destroyed by erasure |
| Participant-write key pair (recommended: per-person X25519) | public half only | private half via the DEK | — | private half via the DEK | Lets web-participant write `_enc` values without the KEK; final design in the key-custody ADR (WP02-T10) |
| Phone-HMAC key | yes | yes | no | no | Inbound matching, interest-page dedupe |
| Token-derivation key | no | no | yes | no | Tokens are looked up by SHA-256; there is no verify-only key |
| `whendelivered` HMAC key | yes (verify) | no | yes (create) | no | Per-dispatch MAC in the callback URL |
| Inbound-webhook path secret | yes | no | no | no | Static, configured on the 46elks number |
| 46elks API credentials | no | no | yes | no | |
| Session key, Idura client secret | no | yes | no | no | |
| TOTP-secret key | no | yes (under the KEK) | no | no | |
| Backup encryption key | no | no | no | no | Off-host; backup job only |
| Export recipient key | no | no | no | public half only | Private half held by the controller |

There is no randomisation key (RDR-14). Each service receives only its own column (§7.6). The key-custody ADR (WP02-T10, `docs/adr/2027-02-key-custody.md`, by 2027-02-19) decides how the feedback read page decrypts the message body, how RCT interest-page writes and unmatched inbound bodies are encrypted, and whether web-participant instead holds the KEK (with the residual risk stated in RDR-21 pt 7 and the DPIA input). This table shows the recommended design.

**OSL outsourcing (SRC-LAW-17, SRC-LAW-18, EXT).** OSL 10 kap. 2 a § governs disclosure to a party whose assignment is only technical processing or storage for the authority, provided that disclosure is not olämpligt with regard to the circumstances. Lag (2020:914) 4 § then binds anyone taking part in the provider's activity, and that of its subcontractors (3 §), to confidentiality. The test is therefore whether the operator assignment is purely technical processing or storage, solely for the controller, and whether disclosure is not olämpligt. Processor staff seeing readable data as part of that work does not take the assignment outside the rule (prop. 2022/23:97); an assignment that contains anything beyond technical steps does (prop. 2019/20:201), and plaintext access should go only as far as is strictly necessary. The real risk is Klara Psykiatri staff who also hold study or care roles.

Fallback only: if the G0 OSL opinion finds that the operator assignment is not purely technical processing or storage solely for the controller (for example because Klara Psykiatri staff also hold study or care roles; SRC-LAW-17, EXT), the decrypting `studyctl` commands (export, key file, erase, per-participant extract) move to controller staff, recorded here and in the DPA annex (RDR-21 pt 3).

### 7.3 Repository layout (new private repository, working name `study-core`)

```
study-core/
├─ CLAUDE.md                     study non-negotiables for Claude Code sessions
├─ docs/                         this plan set, ADRs, RDRs, intended-purpose statement, system descriptions,
│                                runbooks/, validation/, reviews/, changes/ (CHG-nnnn), evidence/,
│                                regulatory/ (sponsor memo template, rdr-01-status.json), governance/,
│                                system-description/, correspondence/, gates.json, freeze.json
├─ content/afa-20260248/<release>/   texts (Markdown), checklist + instruments (YAML with item/option codes),
│                                SMS templates, goal catalogue, crisis block, INSTRUMENTS.md, CODESIGN-LOG.md
├─ db/migrations/NNNN_*.sql      SQL-first migrations (ON_ERROR_STOP), roles, grants, triggers, views, functions
├─ db/tests/                     catalogue and privilege tests (pgTAP or SQL run from Vitest)
├─ packages/core                 pure domain: phase transition table, schedule materialiser, consent/minor rules,
│                                STOPP normaliser, GSM-7 counter, codebook generator, CONSORT counter
├─ packages/db                   Kysely types (generated), role-specific pools, migration runner
├─ packages/crypto               AES-256-GCM field encryption with per-person DEKs, HMAC blind index, token derivation
├─ packages/sms                  46elks adapter + fake, webhook parsing, phone normalisation (ported)
├─ packages/auth                 sessions, TOTP, Idura OIDC (ported), capability checks
├─ apps/web-participant · apps/web-staff · apps/worker · apps/cli (studyctl)
├─ ops/                          compose files, Caddyfile, postgres config, backup/WAL/PITR scripts (ported),
│                                watchdog, alerting, env sync, deploy script, provisioning
└─ tests/e2e · tests/load · tests/time-travel
```

### 7.4 Technology choices

| Concern | Choice | Notes |
|---|---|---|
| Language/runtime | TypeScript (strict) on Node 26 LTS; Node 27 LTS from G4 | Node 26 EOL 2029-04-30; Node 27 EOL ≈2030-04 (schedule "not final", UNVERIFIED). See §7.9. |
| HTTP | Fastify (major version per the WP01-T07 framework ADR: Fastify 6 if it has been GA for at least 30 days by WP02, otherwise Fastify 5 with 5→6 in the G4 window) | Hono is acceptable only via the WP01-T07 framework ADR (`docs/adr/2027-01-framework.md`). Do not start on a framework release less than 30 days old. |
| Templates | Server-side, auto-escaping (e.g. TSX with an escaping runtime, or Eta with autoEscape) | Chosen in the WP01-T07 framework ADR. Pages work without JavaScript. |
| DB access | Kysely + kysely-codegen; plain SQL migrations with a small runner (or dbmate), `ON_ERROR_STOP` | No Prisma, no `db push`. |
| Validation | zod | Shared between web and CLI. |
| Time | Temporal (native if available in Node 26, else `@js-temporal/polyfill`) or Luxon, behind an injected `Clock` | All local-time logic in `packages/core`. |
| Scheduling inside the worker | Explicit loops plus a small cron library with explicit `Europe/Stockholm` timezone | No external queue. pg-boss is acceptable via ADR. |
| Auth | DB-backed hashed sessions (8 h absolute, 60 min idle; `__Host-` cookie, SameSite=Strict, rotated at login and MFA); scrypt first factor; TOTP (otplib) with the last accepted step stored against replay; attempt limits; BankID via Idura OIDC (PKCE, nonce, JWKS via jose), ported from journalsystem (REQ-SEC-011) | WebAuthn optional later. |
| Crypto | AES-256-GCM, ported from journalsystem `src/lib/db/encryption.ts` with its HMAC-key validation (every key must decode to exactly 32 bytes; decryption failure throws; the blank-on-failure `decryptFields` and null-returning `safeDecrypt` are not ported); per-person data keys wrapped by a KEK; HMAC-SHA256 blind index for phone; HMAC token derivation | Keys sit on the same VM as the database; the DPIA says so (RDR-21). |
| Package manager | pnpm 11 workspace, frozen lockfile, `minimumReleaseAge`, `allowBuilds` allowlist | Budget: ≤ about 25 direct runtime dependencies. |
| Tests | Vitest (unit/integration against PostgreSQL 18), DB catalogue tests, Playwright (e2e, axe), k6 or autocannon (load) | CI runs everything against `postgres:18`. |
| Supply chain | Blocking `pnpm audit` at high, Renovate with minimum release age, SBOM + Trivy image scan, digest-pinned base images, signed tags, a transitive package-count ceiling, lockfile-diff review on every PR that changes `pnpm-lock.yaml` | Emergency path in §13. |
| Hosting | Docker Compose on a named Swedish IaaS VM; staging twin; Caddy 2 | A managed EU DBaaS is evaluated at G0 (Q-26) and adopted only if it supports RDR-19's role model. |

### 7.5 Database principles ("A6-lite", RDR-19)

| Role | Kind | Can do | Cannot do |
|---|---|---|---|
| `owner_migrate` | LOGIN, used only by the migrate container | DDL | Not available to any runtime process |
| `app_public` | LOGIN (web-participant) | EXECUTE `pub_resolve_token`, `pub_record_open`, `pub_submit_*`, `pub_consent_*`, `pub_withdraw`, `pub_ingest_dlr`, `pub_ingest_inbound`, `pub_interest_register` | Any direct table access |
| `app_staff` | LOGIN (web-staff) | Capability-scoped SELECT/INSERT/limited UPDATE (status columns) | DELETE; SELECT on any `alloc.*` object; UPDATE of ledgers |
| `app_worker` | LOGIN (worker) | Outbox claim/update, token insert, delivery events, deviations, heartbeats | SELECT on `resp.answer`, `fb.feedback_body`, `inbound.inbound_body`; INSERT on feedback |
| `app_export` | LOGIN (studyctl export) | SELECT on research schemas, INSERT/UPDATE `export.export_run` (only for an approved run) | Writes elsewhere |
| `alloc_owner` | NOLOGIN | Owns `alloc.*` and `alloc.assign()` (SECURITY DEFINER, pinned `search_path`) | — |
| `queue_owner` | NOLOGIN | Owns worker-path and review-queue views and SECURITY DEFINER functions (pinned `search_path`) | SELECT on answer and free-text tables; value opacity is proven by the transitive `pg_depend` test (I-05) |
| `pub_owner` | NOLOGIN | Owns every `pub_*` SECURITY DEFINER function, with only the table grants those functions need | — |
| `retention_owner` | NOLOGIN | Owns `retention.apply(decision_id)` and `erasure.apply(decision_id)` (SECURITY DEFINER), with only the UPDATE/DELETE grants they need; the only role the ledger triggers let through | Any other function |

Additional rules:

- Append-only triggers (UPDATE, DELETE and statement-level TRUNCATE) on `audit.event`, `consent.*`, `study.phase_transition`, `resp.answer`, `sched.delivery_event`, `ref.content_release`/`content_item`, `alloc.allocation`, `wdr.withdrawal`, `ops.deviation`, `ops.deviation_assessment`, `resp.invalidation`, `safety.safety_contact`, `safety.referral`, `safety.harm` and `sched.token_open`. Outcome changes are follow-up rows.
- A NOLOGIN `retention_owner` owns the SECURITY DEFINER functions `retention.apply(decision_id)` and `erasure.apply(decision_id)`, and holds only the UPDATE and DELETE grants they need. Ledger triggers allow a change only when `current_user = 'retention_owner'`, never because of a session setting (GUC). Both functions need a decision row approved by two distinct MFA-authenticated members through the WP06-T04 primitive: a gallringsbeslut, or the controller's DSR decision plus a gallring basis reference. `studyctl` passes only the decision ID. An operator with root or database-owner access could still bypass this; the off-host audit anchor (REQ-AUD-005) is the detective control. Erasure destroys the participant's data key (crypto-shredding); what survives is listed in RDR-15's erasure-footprint table (Q-36).
- EXECUTE on new functions is revoked from PUBLIC by default privileges; TEMPORARY on the database is revoked from PUBLIC; every definer's `search_path` ends in `pg_temp` (REQ-SEC-013).
- Allocation custody (RDR-14): Arm codes are stored in `alloc.slot` (column `arm`), owned by the NOLOGIN `alloc_owner`. No app role holds SELECT on any `alloc.*` object, and the only path to an arm is `alloc.assign()` (SECURITY DEFINER, pinned `search_path`). There is no separate randomisation key. The list file arrives encrypted to the custodian (age/X25519) and is imported with `studyctl alloc import`. Residual risk: an operator with database-owner access could read the list; the randomisation statistician's reconciliation against the commitment is the detective control.

### 7.6 Security architecture

- **Hosts and transport.** Two neutral hostnames: participant/link and staff. HSTS. CSP on both hosts: `default-src 'none'; style-src 'self'; img-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'` (separate policy for the ALTCHA page), with no third parties. `Referrer-Policy: no-referrer` and `noindex` on token pages. Neither Caddy nor the app (Fastify request serializer) logs token paths, webhook secrets, the `whendelivered` HMAC or query strings (fbclid/gclid stripped). Only the Caddy service publishes ports (80/443); app services listen on the internal Compose network only.
- **Tokens.** A token is derived from what it opens with the token-derivation key (worker only), base64url-encoded, and only its SHA-256 is stored; web-participant resolves it by hash lookup with no key. Sources: the daily outbox row (checklist); the `sched.assessment_event`, so the invite and every re-send carry the same link for the whole window; the feedback message (read link); the consent invite. Every outbox row has a NOT NULL `dedupe_key` (§8.1). Validity is set per purpose. Submission consumes a token (an assessment token once every instrument is submitted or the window closes). Every GET writes an append-only `sched.token_open` event (UA class, kind) through `pub_record_open`, rate-limited per token; the first non-bot open is derived offline. A GET never consumes a token.
- **Staff.** MFA is mandatory before any participant data. Re-authentication is required before feedback sends and exports. The capability matrix is enforced server-side (capability checks plus route × role tests); grants separate processes, not staff roles (RSK-23). Session and MFA controls per REQ-SEC-011; MFA reset is a two-person action. Two-person actions:
  - ethics verification;
  - opening enrolment;
  - activating the allocation list;
  - the key-file export;
  - the unblinded export;
  - retention and erasure decisions (§7.5).
- **Secrets.** One env file or set of Compose `secrets:` per service (web-participant, web-staff, worker, migrate), each equal to its column of the §7.2 key-custody table and checked by a compose test; `studyctl` secrets per command; mode 0600, outside the repository; env sync and the parity test per service. Keys are never in images or logs. The key ceremony and rotation follow the ported key-management runbook. Backups use a separate key, stored off-host.
- **Abuse.** Postgres-backed rate limits keyed on the trusted proxy hop (ported `request-ip.ts`). ALTCHA (self-hosted proof-of-work with an accessible fallback) on the RCT interest page only.

### 7.7 Environments and deployment

| Env | Purpose | Data | Notes |
|---|---|---|---|
| dev / CI | Development, unit, integration and catalogue tests | Synthetic only | PostgreSQL 18 required; the cloud-session setup script installs Node 26 and PG18 (REQ-OPS-010) |
| staging | UAT, OQ, time-travel runs, focus-group static prototypes, pen test | Synthetic + staff test phones | Same image tag and configuration as prod; the only place a fake-clock offset is honoured |
| prod | Pilot and RCT | Real participants | One instance per controller. If the pilot and RCT controllers differ, two instances that share no keys or data; pilot participants are kept out of the RCT by self-declaration or a one-bit query answered by the pilot instance (RDR-21 pt 11, Q-02) |

Deploys run from signed tags only, through the ported `deploy-update.sh` pattern (`{}` grouping, re-exec guard, per-service env sync), with rollback by image tag and a deploy log. Production access belongs to named operators (Q-23). Claude Code sessions never touch staging secrets or prod.

### 7.8 External services (sub-processors)

| Service | Role | Status |
|---|---|---|
| Swedish IaaS (GleSYS / Binero / City Network / Bahnhof / Safespring) | Hosting | Choose and contract at G0 (Q-04, BL-40) |
| EU S3-compatible storage with Object Lock, at a second provider | Backups, WAL | Contract by G3; Object Lock period decided by G2 (Q-17(a)); also holds the audit anchors and the erasure register |
| 46elks AB | SMS out/in, delivery reports | Role decided by KI's authorised representative by G3 (Q-04; JF-16): 46elks publicly states that, as a telecom operator, it is a data controller (ePrivacy Directive, LEK and PTS rules; GDPR Art. 95), that its general terms replace a separate agreement, and its llms.txt says that no DPA is needed but that, "if you are legally required to have a signed DPA", 46elks can provide one on request (SRC-GUIDE-29). The plan asserts neither role; the decision covers stored inbound bodies (RDR-21 pts 2 and 8, BL-39), and if 46elks is a processor contracted by Klara Psykiatri, the Art. 28(4) flow-down plus KI's prior written authorisation applies. Whatever the role, the plan's protections stay the default: a dedicated study sub-account with MFA and named dashboard users; `dontlog=message` on token-bearing and feedback SMS; message history off or set to the shortest period 46elks allows; inbound bodies deleted at 46elks once stored in the study system, if the API allows it (WP03 Human). On a provider switch, the number is ported (portability UNVERIFIED). 46elks states that it keeps traffic data 60 days (LEK/PTS), customer history 90 days by default (configurable), hot logs 14 days and backups at most 14 days, on its own servers in Sweden (SRC-GUIDE-29). The plan's reading, six months of traffic data under its own duty (LEK 9 kap. 19 and 22 §§; analyst's reading, SRC-LAW-12, EXT), stays the worst case in the DPIA input until 46elks answers letter A. |
| Idura | BankID for staff (and optionally participants) | Register as a sub-processor before use; TOTP fallback |
| External uptime / dead-man monitor (EU) | Heartbeats | Counts and timestamps only, no personal data |
| Alert e-mail relay (SMTP) | Operator and clinician-team notifications (`dispatch_alarm`, `safety_queue_sla`): counts and timestamps only, to named staff addresses | Named with the sub-processors at G0 (Q-04) |

Nothing else. No analytics, CDN, error-tracking SaaS or AI provider.

### 7.9 Runtime lifecycle

Node 26 LTS until G4, then Node 27 LTS; PostgreSQL 18 throughout. The only runtime major-upgrade window is the pilot→RCT boundary (G4), with re-validation and a CHG record. There is no major upgrade after G5, except through the emergency security path (plan §13). If Node 27 LTS plus validation cannot complete before the rct-1.0 freeze (2027-12-15), the system stays on Node 26 and a CHG plans for Node 26 EOL (2029-04-30). The Fastify major version follows the WP01-T07 framework ADR.

- **PostgreSQL 18** EOL ≈ 2030-11 (UNVERIFIED).
- **Patch updates** are Standard-class changes, deployed outside the send window and logged by date and tag in the deploy log (REQ-OPS-005, §7.7) for CONSORT-EHEALTH 5-iii (SRC-GUIDE-06, EXT).

## 8. Data model

A sketch only. WP02 and later WPs implement it as SQL migrations. Personal and free-text fields marked `_enc` are AES-256-GCM-encrypted with the person's data key, which web-staff creates when the prospect is recorded and which carries over to the participant (participant-side writes per the key-custody ADR, WP02-T10).

### 8.1 Schemas and main tables

| Schema | Tables (key columns) |
|---|---|
| `ref` | `content_release` (code, sha256, git_sha, manifest, approved_by, approved_at, status). `content_item` (release, kind, key, lang, sha256, body). `instrument` (release, code, version, licence_ref). `instrument_item` (instrument, item_code, type, options[{option_code, label, option_score}]). `sms_template` (release, purpose, variant, body, segments) |
| `study` | `study` (gdpr_basis, tz). `controller` (study, legal_entity, role forskningshuvudman/controller/joint_controller, gdpr_task_basis (the Art. 6(3) provision this controller relies on; for KI, högskolelagen 1 kap. 2 § första stycket 2), reglemente_ref and art26_ref (nullable: reglemente_ref only for a Region controller, art26_ref only under an Art. 26 arrangement; REQ-CON-006); one row per controller). `sub_study` (kind focus_group/pilot/rct, status, registry_id, registry_required, opened_by_1, opened_by_2). `arm` (code, has_crossover). `protocol_version` (sub_study, config jsonb validated by zod (offsets, windows, timepoint anchors, default send time, `max_resends`, `max_crossover_postponement_days`, `max_t0_to_allocation_days`, stratum merge rule, optional shortened-T4 cut-off), release, sha256, amendment_required). `ethics_approval` (dnr, kind, application_submitted_on, decision_date, final_on (laga kraft), research_started_on, conditions (shown to staff), law_version (derived from the application-submission and approval dates under the SFS 2026:1229 transitional rule; documentary only), covers_*[], decision_sha256, mdr_memo_sha256, minor_consent_rule, entered_by, verified_by). `account` (scrypt hash, encrypted TOTP secret, last TOTP step, attempt counters), `member` (role, valid_from/to, appointed_by), `delegation` (kind, granted_by). `session` (staff sessions). `approval_request` (two-person primitive). `phase_transition` (append-only) |
| `identity` | `prospect` (first_name_enc, phone_enc, phone_hmac, dob_enc, birth_year_hash (salted), works_in_retail, channel_code (fixed list, path segment), `source` (default and only value `self_referral`), `attested_by`, `dek_wrapped`, sub_study, status incl. `not_proceeding`). `participant` (study_code, sub_study, arm, phase, `stratum_code` (frozen after allocation), first_name_enc, phone_enc, phone_hmac, dob_enc, dek_wrapped (taken over from the prospect), send_time_local). `phone_change`. `phone_block` (per Q-36(b)). `art13_notice` (Art. 13 notice log) |
| `consent` | `oral_information`, `maturity_assessment`, `consent_invite` (token_sha256, expires_at, used_at), `research_consent` (append-only: scope, `scope_kind` (required/optional), granted, text ids + sha256, ethics_approval, protocol_version, registry_id, identity_method, age_at_consent, maturity_ref, ip_trusted, ua_class), `eligibility_decision` (criterion_code, met, reason_code, decided_by; incl. the acute-risk criterion, after consent) |
| `sched` | `plan` (participant, kind intervention/crossover/assessments, activated_at, activated_by, release). `outbox` (`dedupe_key` NOT NULL UNIQUE (I-06), purpose, study_day or timepoint, local_date, due_at, valid_until, status per §8.4, lease_until, attempt, provider_message_id, template_version, release, `withdrawn_during_send`, `release_before`/`release_after` when migrated). `send_attempt` (outbox, attempt, started_at, outcome; UNIQUE (outbox, attempt), CHECK attempt ≤ 2). `token` (source: outbox row, assessment_event, feedback message or consent invite; purpose, sha256, valid_until, revoked_at, consumed_at). `token_open` (append-only: token, at, ua_class, kind get/post). `delivery_event` (append-only). `assessment_event` (participant, timepoint, anchor, window_open, window_close, status). `contact_attempt` |
| `resp` | `submission` (token, instrument, participant, timepoint or study_day, release, received_at, mode, entered_by; UNIQUE (participant, timepoint, instrument) WHERE NOT invalidated; UNIQUE (participant, study_day) for checklists). `answer` (append-only: submission, item_code, value_enc, which holds the option code, option score or `not_answered` per Q-36(a)). `invalidation` (append-only: submission, reason, by) |
| `fb` | `feedback_message` (kind study_feedback/study_admin, category, `compose_key` UNIQUE, sha256, length, sent_by, outbox, token, sent_at, delivered_at; opens are `sched.token_open` events). `feedback_body` (feedback_message, body_enc) |
| `inbound` | `inbound_message` (provider_message_id UNIQUE, phone_hmac, received_at, matched_participants[]). `inbound_body` (inbound_message, participant, body_enc; one copy per matched participant) |
| `safety` | `review_item` (source_kind, source_id, participant (nullable: unmatched inbound), created_at, reviewed_at, reviewed_by). `safety_contact`, `referral` (destination code, disclosure ground, legal-ground ref) and `harm` (`ascertainment_source`): coded fields only, append-only, with outcome changes as follow-up rows |
| `alloc` | `list` (sha256 commitment, imported_by, verified_by, activated_by_1/2, status). `slot` (stratum, seq, arm, used_at, used_by). `allocation` (append-only: participant, list, stratum, seq, arm, protocol_version, app_sha). Functions `alloc.assign(participant_id)` and `alloc.reconcile()` (used-slot comparisons and unused counts per stratum, never arms) |
| `wdr` | `withdrawal` (scope incl. `withdraw_optional:<scope>`, channel, effective_at, recorded_by, cancelled_sms, revoked_tokens). `reinstatement`. `dsr` (kind, received_at, forwarded_at, decision_ref, gallring_ref, erasure_ground, exception_relied_on, impairment_reason_code, executed_at). `retention_decision` (gallringsbeslut ref, retention_map_type, scope, fields_remaining, dry_run_report, approved_by_1/2, applied_at, applied_by). `erasure_tombstone` (participant, decision_ref, gallring_ref, at). Functions `retention.apply`, `erasure.apply` |
| `audit` | `event` (append-only, hash-chained: at, actor_kind, actor_id, actor_role, action, participant_id, sub_study_id, care_unit_code (reserved constant, null unless JF-01 finds care), resource, metadata (IDs and codes only; CHECK, REQ-AUD-006), prev_hash, hash). `chain_head` (one row) |
| `ops` | `deviation` (append-only: participant, kind (list below), detected_by, related entity, system_caused, outbox, detected_at). `deviation_assessment` (append-only). `heartbeat`. `dispatch_daily`. `release_activation` (app SHA, content release, build, enabled flags with their approved RDR ids, at). `rate_limit` (§7.6) |
| `export` | `export_run` (kind, state requested/approved/executed, requested_by, approved_by_2, sha256, row_counts, tombstoned_excluded, codebook_version, release_codes, app_sha, cutoff) |

**Dedupe keys and link tokens.** Every outbox row carries a NOT NULL `dedupe_key` under UNIQUE (`dedupe_key`): `daily:<participant>:<study_day>`, `asm:<participant>:<timepoint>:<send_no>` (invite = 0; re-sends 1 … `max_resends`, ProtocolConfig, default 2), `alloc:<participant>`, `fb:<feedback_id>`, `rcpt:<participant>:<local_date>`, `stopp:<inbound_id>`, `consent:<invite_id>`. A feedback send is idempotent: `fb.feedback_message.compose_key` is UNIQUE, so a double-submitted composer send creates one feedback message and therefore one `fb:<feedback_id>` row. Link tokens are derived from what they open: the daily outbox row (checklist); the `sched.assessment_event`, one per participant and timepoint, so the invite and every re-send carry the same link, valid for the whole window; the feedback message (read link); the consent invite. Only SHA-256 hashes are stored, and web-participant resolves tokens by hash lookup with no key. Assessment submissions are one row per (token, instrument), with UNIQUE (participant, timepoint, instrument) WHERE NOT invalidated. The token is consumed when every instrument is submitted or the window closes. Checklist submissions are UNIQUE (participant, study_day). Corrections are invalidation rows.

**Deviation kinds.** `ops.deviation.kind` is one of: `missed_send`, `uncertain_send`, `sent_during_withdrawal`, `crossover_hold`, `reassigned_number`, `ineligible_randomised`, `wrong_stratum`, `text_version_mismatch`, `identity_mismatch`, `missed_feedback_slot`, `late_feedback`, `out_of_window_assessment`, `erroneous_withdrawal`, `other_coded`. Each row has `detected_by` (system/staff), the related entity id and the participant, and no free text. The PI's classification (major/minor) is an append-only `ops.deviation_assessment` row.

**Referral, disclosure and harm codes.** Referral destination codes: `emergency`, `ordinary_care`, `1177`, `occupational_health` (the study only advises the participant to make contact; no referral and no data are sent, because företagshälsovård is procured by the employer), `student_health`, `other`. Disclosure ground codes: `consent`, `statutory_report_sol`, `necessity_other`, `none_disclosed`; any non-consent ground needs a legal-ground reference. Harm `ascertainment_source`: `questionnaire`, `clinician_contact`, `inbound`, `other`.

**Changes in v0.4.** New or renamed objects: `study.gdpr_task_basis`; `identity.prospect.source` (default and only value `self_referral`), `attested_by`, `dek_wrapped`, `birth_year_hash`; `identity.participant.stratum_code`; `identity.phone_block` (per Q-36(b)); `sched.outbox.dedupe_key`, `withdrawn_during_send`, `release_before`/`release_after`; `sched.send_attempt`; `sched.token_open` (append-only: token, at, ua_class, kind get/post; written by `pub_record_open`); `sched.token` loses `first_opened_at`; `resp.submission` per (token, instrument) with `mode`, `entered_by`; `fb.feedback_body` (feedback_message, body_enc); `fb.feedback_message` loses `body_enc` and `first_read_at` and gains `compose_key` (UNIQUE); `inbound.inbound_message.provider_message_id` (UNIQUE); `inbound.inbound_body` (inbound_message, participant, body_enc); `safety.review_item.participant` nullable; `safety.harm.ascertainment_source`; `alloc.slot.arm` (not `arm_enc`); `alloc.reconcile()`; `wdr.reinstatement`; `wdr.dsr.gallring_ref`; `wdr.erasure_tombstone` (decision_ref, gallring_ref); `audit.chain_head`; `ops.deviation_assessment`; `export.export_run.state` (requested/approved/executed) and `tombstoned_excluded`.

**Changes in v0.5.** `study.controller` (one row per controller) replaces `study.gdpr_task_basis`; `sub_study.registry_required`; `ethics_approval` dates and conditions; `wdr.dsr` per-request erasure fields; `wdr.retention_decision.retention_map_type`, `fields_remaining`; reserved `audit.event.care_unit_code`; named tables `study.session`, `study.approval_request`, `identity.art13_notice`, `ops.rate_limit`; retention map `db/retention-map.yaml` (REQ-DAT-015).

### 8.2 Participant phases

```
prospect ─(consent)→ consented ─(T0 + screening submitted)→ baseline_complete ─(human eligibility confirm)→
   pilot:  ─→ program_active ─(day 28)→ follow_up ─→ completed
   rct:    ─(alloc.assign in the same transaction)→ int_active ─(day 28)→ follow_up ─→ completed
                                                  └→ waiting ─(fixed crossover date)→ crossover_active ─→ follow_up ─→ completed
any phase ─→ withdrawn (scope leave_study)      consented/baseline_complete ─→ excluded (reason code)
prospect ─→ not_proceeding (no reason stored)
```

**RCT stratum (REQ-RND-009).** At the `baseline_complete` transition, web-staff derives a non-health `identity.participant.stratum_code` from the participant's own T0 self-reported gender answer (and, if the randomisation plan uses it, the age band 16–19 / 20–25 from the date of birth), using the merge rule frozen in ProtocolConfig. It writes an audit row citing the source submission. `alloc.assign(participant_id)` reads `stratum_code` itself, takes no stratum argument and depends on no `resp.*` column. A trigger blocks any change to `stratum_code` after allocation. Allocation is refused if baseline is older than `max_t0_to_allocation_days`.

Every transition is one transaction in `packages/core` with a transition-table check, a `study.phase_transition` row and a fail-closed audit row. `pause_program_sms` is a flag, not a phase (RDR-15).

### 8.3 Invariants proven in the database (tested by catalogue/integration tests)

| ID | Invariant | REQ |
|---|---|---|
| I-01 | No prospect, consent invite, research consent, participant or outbox row unless the sub-study is open with a verified ethics approval covering the active protocol version and texts | REQ-GOV-001 |
| I-02 | A sub-study flagged `registry_required` (always the RCT; the pilot if Q-18 so decides): no consent invite or consent without a registry ID | REQ-GOV-002 |
| I-03 | Ledgers are append-only (UPDATE/DELETE/TRUNCATE blocked); only `retention_owner` passes the trigger (REQ-SEC-014) | REQ-SEC-002, REQ-AUD-003, REQ-SEC-014 |
| I-04 | No app role holds DELETE on any study table | REQ-SEC-002 |
| I-05 | The transitive `pg_depend` closure of every worker-path and review-queue object (views via pg_rewrite, functions, triggers on tables they write) reaches no answer-value or free-text table, with no table-level dependency on `resp.answer`, `inbound.inbound_body` or `fb.feedback_body`, and no reached function outside pg_catalog lacks a SQL body. Database objects only; TypeScript consumers are covered by route, sort-parameter and template-context tests | REQ-MDR-001, REQ-SAF-002 |
| I-06 | NOT NULL `dedupe_key` UNIQUE on outbox; assessment submissions UNIQUE (participant, timepoint, instrument) WHERE NOT invalidated; checklist submissions UNIQUE (participant, study_day); `fb.feedback_message.compose_key` UNIQUE | REQ-SCH-004, REQ-ASM-003, REQ-FBK-001 |
| I-07 | Arms are readable only through `alloc.assign()` (no app role has SELECT on `alloc.*`); used slots are immutable | REQ-RND-002, REQ-RND-004 |
| I-08 | Audit hash chain verifies end to end (`studyctl audit verify`) and against the off-host anchors | REQ-AUD-001, REQ-AUD-005 |
| I-09 | `release_id` NOT NULL on every outbox row, token, submission and consent | REQ-INT-002 |
| I-10 | No outbox row is claimed or sent for a withdrawn or paused participant (claim and dispatch step B re-check under lock) | REQ-SCH-007, REQ-WDR-001 |
| I-11 | Feedback rows are insertable only by `app_staff`, through a function that checks the arm/phase guard | REQ-FBK-001, REQ-FBK-003 |
| I-12 | `app_public` has no table privileges; every `pub_*` function is owned by `pub_owner` | REQ-SEC-001, REQ-SEC-013 |

### 8.4 Outbox state machine

Normative for WP03, WP09 and WP15; REQ-SCH-005/006/012/017 and REQ-WDR-001 use these names.

States: `scheduled` → `claimed` → `sending` → `accepted` | `failed` | `uncertain`; `accepted` → `delivered` | `undelivered`; end states `missed` and `cancelled`.
- The worker claims due `scheduled` rows (SKIP LOCKED, lease) → `claimed`.
- Step A commits `claimed` → `sending`. Step B, in a new transaction, locks the row `FOR UPDATE` and re-checks withdrawal, pause, phase and status. If the re-check fails, the row becomes `cancelled` with no provider call. Otherwise step B calls the provider (`fetchWithTimeout`), records the outcome and commits: 2xx → `accepted` (provider id stored); a definite 4xx → `failed` plus a deviation; a timeout or 5xx → `uncertain`.
- An expired lease on a `sending` row moves it to `uncertain`, never back to claimable.
- Reconciliation resolves `uncertain` in this order: delivery report by dispatch id → provider history by recipient and window → operator queue. At most one resend inside the window, and only when non-acceptance is positively established (`sched.send_attempt`: UNIQUE (outbox, attempt), CHECK (attempt ≤ 2)).
- Delivery reports move `accepted` → `delivered` | `undelivered`.
- `valid_until` is the only window column. A row not sent by `valid_until` becomes `missed` plus a deviation; there is no catch-up.
- Withdrawal (and pause, within its scope) moves `scheduled` and `claimed` rows to `cancelled`. Rows already `sending`, `uncertain` or `accepted` keep their state and get `withdrawn_during_send` with timestamps for reconciliation and the deviation record. Such a row is never resent.
- The daily metric counts due / sent / delivered / missed.

## 9. Functional design by journey

The decisions are fixed in the RDRs. This section shows how they fit together.

| # | Journey | Design (RDR) |
|---|---|---|
| 9.1 | Study set-up | The data manager creates study, sub-study, arms and protocol version (typed config). The PI and a second member verify the ethics approval. `studyctl content import` loads the release, which the PI approves in-app. Two people open enrolment (RDR-12; REQ-GOV-*). |
| 9.2 | Pilot entry | Prospects contact the study themselves through channels that only distribute study information. Staff record them with minimal data, a source code and an attestation, and log the short Art. 13 notice given at first contact. A delegated researcher calls, gives oral information, checks age and retail work and, for 16–17-year-olds, records a maturity assessment. Acute risk is not assessed or stored before consent. If it comes up, the clinician acts outside the platform per the safety SOP, and the prospect is recorded only as `not_proceeding` (RDR-12, RDR-13, RDR-10). |
| 9.3 | RCT entry | Adds the static interest page (channel code as a path segment from a fixed list; no SMS, no third parties, abuse controls). Then the same call flow as the pilot (RDR-12). Paid social-media ads target ages 18–25 only; 16–17-year-olds come through workplace and union channels (RDR-12 pt 9). |
| 9.4 | Consent | A single-use 7-day link goes to the called number, unless that number already belongs to a non-withdrawn participant. The page shows the approved texts (adult or youth) and their hashes. Each scope is `required` or `optional` and has its own tick, then "Jag samtycker". The participant record is created in the same transaction only if every required scope is granted, and it takes over the data key created with the prospect; otherwise the outcome is "declined consent". A receipt page lets the participant re-read the texts (RDR-12). |
| 9.5 | Screening and T0 | One bundle after consent, with "Formulär X av Y" position only. A delegated clinician or the PI decides eligibility per criterion, including acute risk. A bare sum is shown to the reviewer only if the protocol has a cut-off and the PI wants it shown (RDR-08, Q-07). |
| 9.6 | Activation / allocation | Pilot: confirming eligibility activates the plan. RCT: at `baseline_complete`, web-staff derives the stratum code. `alloc.assign()` runs in the eligibility-confirmation transaction if baseline is within `max_t0_to_allocation_days`, and both arms' plans are materialised (the wait-list with a fixed crossover date). The allocation notice is queued inside the send window and carries the send-time link (RDR-14, RDR-03). |
| 9.7 | Daily programme | Programme day 1 is the first local day after the allocation notice (pilot: after enrolment; wait-list: the crossover date). The participant may choose a send time (15-minute steps within the window) through the allocation-notice link; until then, the ProtocolConfig default applies. On the first page of their own programme they choose a goal (catalogue). They get 28 daily neutral SMS with a link. The checklist has three sections with Ja/Nej per item (an item left blank is stored as `not_answered`) and "Dag N av 28". There is a static crisis block, an "Avsluta deltagande" link and an offer to save the sender as a contact (vCard) (RDR-03, RDR-06, RDR-16, RDR-17). |
| 9.8 | Feedback | The worklist follows the protocol calendar. The composer shows one block per submission or inbound message since the last feedback, with raw values only and no counts or grids. The clinician sends by click. The participant gets a neutral SMS and a read link; opens are recorded as events. Feedback in the wrong arm is refused. AI is absent (RDR-05, RDR-07). |
| 9.9 | Inbound and review | Every inbound SMS, STOPP included, is stored once (deduplicated by the provider's message id), encrypted per matched participant, and matched to all participants with that phone hash. A message from an unmatched number gets a review item with no participant, and no receipt. One static receipt per 24 h. Review items for every questionnaire, inbound message, withdrawal note and checklist week. The queue is oldest-first, complete and identical across arms. A count-only SLA monitor; coded safety, referral and harm records (RDR-04, RDR-10, RDR-11). |
| 9.10 | Assessments | One invite when each window opens; the invite and every re-send carry the same link. Coordinators see an arm-masked list of open windows with no submission, and confirm the number before each follow-up window. Protocol-fixed re-sends are human-confirmed. Phone follow-up is a reminder recorded as a contact attempt, unless Q-33 decides otherwise. T2–T4 start pages may ask for a typed birth year (Q-10) (RDR-09). |
| 9.11 | Crossover | Time-based on the stored date. A 7-day pre-start worklist (study code, first name and date only; owned by `queue_owner`) lets a clinician hold or postpone with a coded reason linked to a SafetyContact row. The system never suggests a hold. Each hold creates a deviation (RDR-03). |
| 9.12 | Withdrawal | Via a link on every page, STOPP, or staff. One transaction cancels and revokes everything in scope; in-flight sends are flagged, not relabelled. One confirmation SMS. A multi-match STOPP pauses every matched participant until a staff call. Optional scopes can be withdrawn alone, and an erroneous withdrawal can be reinstated. Data-subject requests (DSR) go to the controller (RDR-15). |
| 9.13 | Data out | A data manager requests an export in web-staff; unblinded and key-file exports need a second member's approval. `studyctl export --run <id>` runs only an approved run: the outcomes package (blinded, allowlist) and the process package; codebook; key file; T1 lock and final lock with hashed dumps (processor-side only). Tombstoned participants are excluded by query (RDR-18). If Q-38 adopts it, the registrator produces a register extract with no content or identity (REQ-DAT-014, F-31). |
| 9.14 | Close-out | Archive package in the formats KI's arkivansvarig confirms, with the strict default until then (structured data as XML with an approved schema or vertical-bar CSV, documents as PDF/A, free text as UTF-8 text files; no JSON or Markdown; SRC-LAW-25), with original timestamps, codes in clear text and a checksum manifest, delivered decrypted in one step to the KI storage that KI's arkivansvarig designates (RDR-18 pt 8; Q-39). Then KI's receipt, deletion at the processor only under KI's decommissioning route (DHP 2.6, 2.7.1; SRC-LAW-29), a destruction record and decommissioning. Klara Psykiatri keeps the code, not the data (RDR-18, RDR-21). The handover README carries the post-project clause (RDR-02). |

**Message purposes and timing.** Every outbound SMS falls into one of these purposes. Nothing else is ever sent.

Tier: `plan` = fixed at activation; `A` = tier-A exception; `B` = tier-B action (intended-purpose-statement §2); `ops` = operations alert with no participant data.

| Purpose | Trigger | Content | Tier | IPS function | RDR |
|---|---|---|---|---|---|
| `consent_link` | Staff action after the call | Neutral text + single-use link | B | F-14 | RDR-12 |
| `allocation_notice` | Eligibility-confirmation transaction (RCT) | Frozen arm-specific text with the send-time link, inside the send window | B | F-17 | RDR-14 |
| `daily_checklist` | Plan materialised at activation | Neutral text + daily link (variant by day index) | plan | F-03 | RDR-03 |
| `assessment_invite` | Plan materialised at activation | Neutral text + link at window open | plan | F-03 | RDR-03 |
| `assessment_resend` | Coordinator-confirmed batch (protocol rule) | Same text and link as the invite | B | F-13 | RDR-09 |
| `feedback_notice` | Clinician click | "Du har ett nytt meddelande från studien: <länk>" | B | F-08 | RDR-05 |
| `admin_notice` | Clinician click (study_admin, categorised) | Neutral text + read link | B | F-08 | RDR-05 |
| `inbound_receipt` | Inbound SMS (≤ 1 per 24 h, after RDR-04 approval) | Static receipt with crisis numbers | A | F-09 | RDR-04 |
| `stopp_confirmation` | STOPP from a matched participant | Static confirmation | A | F-21 | RDR-15 |

**Staff notifications.** The system raises no other alert:

| Notification | Trigger | Content | Tier | IPS function | RDR |
|---|---|---|---|---|---|
| `safety_queue_sla` | Review items older than the SOP limit | Counts per item type | A | F-11 | RDR-10 |
| `dispatch_alarm` | Due rows unclaimed > 10 min; the 21:45 send audit; a missing heartbeat; if the owner adopts it, a daily undelivered rate above a set threshold | Counts and timestamps only | ops | F-30 | RDR-03 |

## 10. Reuse and porting

Code moves between the owner's own repositories. Ownership and licence terms towards Klara Psykiatri and the forskningshuvudman are an open question (Q-21).

### 10.1 Port as code (with their tests where the donor has them; WP18-T07 records which)

| Source | What | Into |
|---|---|---|
| journalsystem `src/lib/security/request-ip.ts` | Trusted proxy hop for audit and rate limits | `packages/auth` / web apps |
| journalsystem `src/lib/resilience/fetch-with-timeout.ts`, `src/lib/base-url.ts`, `src/lib/security/api-key-compare.ts` | Timeouts, fail-loud base URL, constant-time compare | `packages/sms`, web apps |
| journalsystem `src/lib/sms/client.ts` (`normalizePhoneNumber` only, with `tests/unit/sms/phone-normalization.test.ts`) | E.164 normalisation | `packages/sms` |
| journalsystem `src/lib/bankid/{idura,provider,index}.ts`, `src/lib/auth/bankid-state-cookie.ts`, `src/lib/auth/bankid-login.ts` (+ tests) | Idura OIDC with PKCE, nonce, JWKS | `packages/auth` (staff login; optional participant consent) |
| journalsystem `scripts/backup.sh`, `basebackup.sh`, `pitr-restore.sh`, `wal-cleanup.sh`, `restore-drill.sh`, `pitr-restore-drill.sh`, `docker/pg-config/wal-archive.sh`, `wal-restore.sh`, `postgresql.conf`, `docker-entrypoint-wrapper.sh`, `init-wal-dir.sh`, `docker/Dockerfile.db`, `scripts/cron-watchdog.sh` (pruned), `scripts/lib/alert.sh` (use the study's SMTP variable names), `scripts/sync-env-prod.sh` + `tests/unit/ops/env-parity.test.ts` (made per service), `scripts/deploy-update.sh` guard pattern + `tests/unit/ops/deploy-script.test.ts` | Operations chain; port and adapt to postgres:18 (WP05-T10) | `ops/` |
| journalsystem `.github/workflows/ci.yml` patterns, `.github/pull_request_template.md`, `.githooks/pre-commit`, `tests/unit/docs/doc-consistency.test.ts` | CI and process guards; the migration smoke test is a pattern only (journalsystem's job uses `prisma db push` on postgres:17-alpine) | repo root |
| journalsystem `src/lib/db/encryption.ts` (AES-256-GCM, HMAC blind index, HMAC-key validation) | Field encryption; the blank-on-failure `decryptFields` and null-returning `safeDecrypt` are not ported; decryption failure throws | `packages/crypto` (extended with per-person data keys) |

### 10.2 Port as concept or document pattern

- Egenvård: hash-only token storage (`src/lib/tokens/generate.ts`); the append-only consent ledger; the Veckoöversikt click-to-send pattern and composer (`src/components/admin/weekly-review-panel.tsx`; stricter than the donor: `submissionsSummary` and the `totalAnswers`/`materialCount` grouping are not ported, RDR-05); `recoverStuckSms` reconciliation idea; document formats of the IUD, the AI memo (MDCG walk), `adhd-parent-material-design.md` (per-item boundary tests), DPIA and Art. 30.
- journalsystem: ISI and PSS-10 item scaffolds in `prisma/seed-forms.ts` (wording replaced by the licensed Swedish versions; labels never ported); ADR, progress-tracker, change-control (`docs/andringsstyrning.md`), risk-file (`docs/risk-form-scoring.md`), human-review-checklist and regulatory-review formats; the Läkemedelsverket reply (`docs/läkemedelsverket-correspondance.md`) as evidence.
- journalsystem 46elks delivery route `src/app/api/webhooks/46elks/delivery/route.ts` (concept): the 46elks source-IP list as an explicit config value with a test; the last-hop trusted-IP rule; only terminal reports change state, through a conditional update; ack 200 for unknown ids. Tests are rewritten against `pub_ingest_dlr` and the fake provider. `client.ts`'s null returns and 'Info' fallback are not carried over.
- journalsystem `src/lib/validation/age.ts` (concept): reimplemented as `ageOn(dob: PlainDate, today: PlainDate)` in `packages/core`, with `today` from the injected Clock in Europe/Stockholm; daily minor recompute (concept of `scripts/recompute-isminor.ts`) in the worker. `personnummer.ts` is not used.
- journalsystem `src/lib/forms/option-scores.ts`, `scoreValue`/`scoreResponses` (concept only): replaced by the new `sumOptionScores` (WP13-T03). Only the intent carries over: zero and negative scores honoured, explicit scores win, PSS-10 reverse keying. The LOCKED tests, `serializeOptionScores` and every parseFloat or index fallback are not ported.
- journalsystem `docs/software-lifecycle.md` format for the IEC 62304-aligned records (RDR-01).

### 10.3 Never port

| Never port | Why |
|---|---|
| Egenvård `enforce-retention` / `cleanup-expired-tokens` | Destroy adherence evidence; conflict with archive law (BL-16, BL-17) |
| Egenvård and journalsystem scoring with labels (`matchRange`, `getScoreLabel`, `calculateScore`), score trends (`score-trend.tsx`), goal progress (`goal-progress.ts`), `form-journal-text.ts` | Clinical interpretation (RC-04) |
| Egenvård branching, `GroupProgressBar`, bundle percentage | RC-02, RC-05 |
| Any AI code (Egenvård `src/lib/ai/*`, journalsystem `src/lib/ai/*`) | RDR-07 |
| journalsystem `createAuditEntry` (catch-and-count, fail-open) and `withApi` fire-and-forget audit | Audit must be transactional and fail-closed |
| journalsystem Fortnox, `PatientContact`/`consentToShare`, consent v2.0 text, FB 6:13 dual-guardian logic (`src/lib/consent/require-dual-guardian.ts`, which fails open when no guardian is registered) | Wrong purpose or legal basis; guardian path only if the ethics decision requires it (RDR-13) |
| journalsystem `src/lib/utlatande-otp/` | Requires a personnummer and a second channel, neither of which exists in the study; RDR-12 names BankID as the step-up fallback and lists OTP as not built |
| Next.js, RSC, Server Actions, Prisma | ADR |
| Egenvård DPIA R13 and Art. 30 retention figures for 46elks traffic data (60-day LEK-mandated; SMS delivery logs 3 years) | Not ported as written: the donor's "60-day LEK-mandated" figure is 46elks's own statement (LEK/PTS; SRC-GUIDE-29), not a duty the plan has confirmed, and the "3 years" for delivery logs is the donor's own figure, which the plan does not adopt (RDR-18 pt 11 rows 11–12). The plan's reading of LEK 9 kap. 19 and 22 §§ (six months; analyst's reading, SRC-LAW-12, EXT) stays the worst case in the DPIA input until 46elks answers letter A (§7.8); the 90-day history is a configurable commercial feature (SRC-GUIDE-29) |
| Egenvård `docs/regulatory/regelverk.md` as a source for HSLF-FS 2016:40 | Misnumbered paragraphs; cite HSLF-FS 2016:40 as amended by HSLF-FS 2025:57 (SRC-LAW-11) |

### 10.4 Baseline defects become a do-not-repeat specification

Egenvård's 41 baseline defects (`traceability-matrix.md` §5) are no longer work to fix for the study. Each one maps to the requirement that prevents it from recurring in the study system. For example: a superuser runtime (BL-04) → REQ-SEC-001; fail-open audit (BL-09) → REQ-AUD-001; capped review queue (BL-23) → REQ-SAF-002.

Fixing Egenvård itself is outside this plan. One Egenvård item is still recommended to the owner now: take the public dev host (`egenvarddev.terapistod.se`, mock BankID active) off the internet.

## 11. Work packages

**Conventions.**

- Task IDs are `WPnn-Tmm`.
- Code tasks are test-first: write the failing test (its title carries the REQ/BL IDs), run it, implement, run it again, update the matrix and `progress.md`, then commit (`claude-code-playbook.md` §2).
- Paths refer to the new repository (§7.3).
- **Traces** follows this format: `- **Traces:** Implements: <REQ list>. Contributes to: <REQ list, or none>. <RDR approvals>. Do not repeat: <BL list>.` on one line. Implements lists exactly the REQ rows whose matrix WP cell is this WP (plus I-nn invariants). Contributes to lists rows the WP supports without changing their status.
- **RDR approval.** RDR approval gates status and activation, not code. (1) "RDR-nn must be approved" in a WP's Traces gates only (a) setting a REQ to `implemented` and (b) enabling the function outside dev and CI. It does not gate writing or merging code and tests, and the REQ stays `in-progress` meanwhile. (2) A task that hits a playbook §3 tripwire may be built only if an RDR (proposed or approved) scopes exactly that function. The function sits behind a default-off flag, and the release-activation record and a startup check refuse to enable the flag while that RDR is not `approved` (REQ-GOV-011). With no RDR at all, the session stops. (3) WP target dates are code-complete dates. A REQ reaches `implemented` only once its RDRs are approved and, for the areas RDR-01 lists, once the sponsor's preliminary position is recorded (G1).
- **Placeholders.** Claude may write participant-facing text only as clearly marked placeholders prefixed `[PLATSHÅLLARE]`. A content release that contains the marker can be imported only into dev, CI and staging as a placeholder release. It can never be PI-approved, frozen or activated, and the freeze guard refuses the marker in frozen paths. UI labels fixed verbatim in an RDR (for example "Avsluta deltagande", "Jag samtycker") are exempt.
- The checkboxes in this section are the task list. Tick a task with its commit hash; `progress.md` shows which WP is active.
- **Human** lists actions that Claude Code prepares but never performs.

**Order and parallel tracks.** The critical path runs WP00 → WP01 → WP02 → (WP03 ∥ WP06/WP07 ∥ WP04) → WP09 → WP08 → WP11/WP12/WP13/WP15 → WP16 → WP17/WP18 → G3. WP05 runs alongside from WP01. WP19 runs alongside throughout. WP14 and the RCT parts of WP08, WP09 and WP16 come after the pilot starts. WP20 runs from G3. Dependencies are given at task level where a WP is split (WP03, WP16).

| WP | Title | Target | Gate |
|---|---|---|---|
| WP00 | Repository, governance and traceability scaffolding | 2027-01-15 | G1 |
| WP01 | Toolchain, CI and supply-chain baseline | 2027-01-31 | G1 |
| WP02 | Database foundation, roles, audit chain, crypto, staff auth | spike 2027-02-19, done 2027-03-05 | G3 |
| WP03 | SMS dispatch engine and 46elks | spike 2027-02-19, done 2027-03-12 | G3 |
| WP04 | Content releases and participant-web foundation | 2027-03-12 | G3 |
| WP05 | Operations and environments | staging 2027-03-15, prod 2027-07-23 | G3 |
| WP06 | Staff web, team roles and capability matrix | 2027-03-05 | G3 |
| WP07 | Study governance records and hard gates | 2027-03-12 | G3 |
| WP08 | Recruitment, information, consent, eligibility, enrolment | pilot part 2027-03-31; RCT page 2027-11-15 | G3 / G5 |
| WP09 | Protocol scheduling | pilot part 2027-03-24; crossover 2027-11-15 | G3 / G5 |
| WP10 | Content: checklist, goal, SMS templates, texts | pilot-1.0 freeze 2027-06-15; rct-1.0 2027-12-15 | G3 / G4 |
| WP11 | Clinician feedback | 2027-04-16 | G3 |
| WP12 | Safety review support | 2027-04-16 | G3 |
| WP13 | Instruments and assessments | 2027-04-30 | G2 (licences) / G3 |
| WP14 | Randomisation | 2027-11-15 | G5 |
| WP15 | Withdrawal, STOPP, DSR and erasure | 2027-04-16 | G3 |
| WP16 | Research export and data lifecycle | v1 2027-06-15; full 2027-12-15 | G3 / G5 |
| WP17 | Accessibility | audit 2027-06-30 | G3 |
| WP18 | Validation and release management | OQ/UAT 2027-07-15; RCT 2027-12-15 | G3 / G5 |
| WP19 | Regulatory documentation | phases A–D | G0, G2, G3, G4, G7 |
| WP20 | Operations during conduct and close-out | from G3 | G6, G7 |

**Milestone M1 (2027-03-31) — golden path green on staging.** The path runs: staff-entered prospect → call record → consent link → consent → screening/T0 → human eligibility → plan activation → 28 sends to the fake provider across a DST date → checklist submit → review queue → feedback send/read → STOPP cancelling everything. If M1 fails, cut to the pilot-minimum scope (ADR kill criteria).

**M1 slices (dated 2027-03-24)** keep the golden path reachable by 2027-03-31: WP15-T00 core withdrawal; WP12-T01 review items with a minimal list view; WP11-T01 and T03 guarded insert, notice and read token; WP04-T01 placeholder screening/T0 instrument (marked `[PLATSHÅLLARE]`).

---

### WP00 — Repository, governance and traceability scaffolding

- **Goal:** a repository where every later change is traceable and guarded from the first commit.
- **Depends on:** the owner creating the private repository (T01).
- **Traces:** Implements: REQ-DOC-001, -002, -003, -010; REQ-GOV-006; REQ-INT-008 (lint skeleton); REQ-MDR-001, -002 (guard skeletons); REQ-MDR-005 (claims lint); REQ-OPS-010. Contributes to: REQ-GOV-007 (RDR-01 gate test); REQ-MDR-004 (IPS function-row test). Do not repeat: BL-01, BL-29, BL-31.
- **Reuse:**
  - journalsystem `tests/unit/docs/doc-consistency.test.ts`, `.github/pull_request_template.md`, `.githooks/pre-commit`;
  - ADR and progress formats;
  - `claude-code-playbook.md` §5.

**Tasks**

- [x] **T01 (human).** Create the private repository and give the Claude GitHub App access. *Done 2026-12-10: `mammaspappa/study-core`.*
- [x] **T02.** Move the plan set from Egenvård `docs/studies/afa-20260248/` into `docs/`, put the seed `CLAUDE.md` at the root, and leave a pointer README in Egenvård. *Done 2026-12-10; the history before the move is on the Egenvård branch `claude/kind-newton-x64czl`.*
- [x] **T02a.** Minimal toolchain so the guards run in CI: a pnpm 11 workspace, a strict `tsconfig`, a Vitest `guards` project, a CI job that runs the guards, and a pre-commit typecheck. *Done 2026-12-10 in 4c2ed3b.*
- [ ] **T02b (human).** Merge `claude/kind-newton-x64czl` into `main` by PR before any WP branch is cut.
- [x] **T03.** Write `tests/docs/study-traceability.test.ts`. It parses `docs/traceability-matrix.md` and enforces rules 1–5: every REQ has a source and a WP; `implemented` requires a test whose title carries the ID; `verified` requires evidence in `progress.md`; RDR approval comes before an `implemented` REQ; no ID is reused. It also lists EXT sources per gate.
- [x] **T04.** Write `tests/docs/regulatory-docs.test.ts`. It checks that every file under `docs/regulatory/` and every RDR, ADR and system description has a version header and a history row, and that internal links resolve. T04 checks that a version header and a history row are present; it does not diff against main.
- [x] **T05.** Write `tests/docs/terminology-lint.test.ts`. It checks the banned words, efficacy claims and Swedish diacritics in `content/` and participant templates, with an exemption list for EPM-approved texts and licensed instrument wording.
- [x] **T06.** Write `tests/study/boundary-invariants.test.ts` (skeleton; it grows per WP). It checks import rules, a dependency deny-list (no LLM SDKs, no analytics, no Next.js/Prisma), and the tripwire word allowlist in participant, queue and worker code.
- [x] **T07.** Write `tests/docs/freeze-guard.test.ts`. While `docs/freeze.json` declares a freeze, changes to `content/**` or participant routes fail unless a `docs/changes/CHG-nnnn.md` record references them.
- [x] **T08.** Add `.github/pull_request_template.md` (playbook §5), `docs/changes/CHG-template.md`, `docs/adr/` (move the architecture ADR here), and `CODEOWNERS` (informational).
- [ ] **T09.** Write the cloud-environment setup script that installs Node 26 and PostgreSQL 18. Propose it through the environment tools only with the owner's approval. Verify in a fresh session that the server reports 18. *Partly done 2026-12-10:* `scripts/setup-dev-env.sh` installs Node 26.15.0 (SHA-256-verified) and pnpm 11.29.0 from nodejs.org/npm. PostgreSQL 18.7 comes from the npm package `@embedded-postgres/linux-x64`, because PGDG apt is blocked. `scripts/dev-db.sh` runs the server as an unprivileged user (PostgreSQL refuses root). Both were verified in the planning session. Saving the script as the environment's setup script is still pending.
- [x] **T10.** Guard extensions from the 2026-12-10 review: the RDR-01 status gate (`tests/docs/rdr01-gate.test.ts`); the RDR-01 area rule on `implemented`; the Traces Implements/Contributes rule; the D:/I: evidence rule; SRC reverse coverage (matrix rule 6); the RDR Sources-line and controller-signatory rules; the IPS function-row and message-purpose mapping (`tests/docs/ips-functions.test.ts`); shared wording; outbox-state vocabulary; WP structure; the placeholder marker in the freeze guard; the trigger-bypass lint; and the eligibility-sum import allowlist. *Done 2026-12-10.*
- [x] **T11.** Write `tests/docs/design-basis.test.ts` with `tests/lib/basis.ts` (REQ-DOC-010). The guard checks every entry of `regulatory/design-basis-register.md` against `regulatory/design-basis-method.md` §3–§7:
  - complete fields with no template text, dated History starting with the method version, entry numbers without a gap;
  - for a stricter-reading entry, "yes" to all five criteria, a one-off cost within the threshold and negligible recurring effort;
  - evidence filed with a matching SHA-256 or a URL with its retrieval date, quoted, with checker and date; practice resting on a filed level 1–3 source rated strong or moderate;
  - the route not taken and its cost; change control with an existing CHG and, for archive entries, the RDR-18 pt 11 row; a checkable revisit trigger;
  - adoption by an "Adopts:" clause in a dated owner direction, after the owner adopted the method; withdrawal by a "Withdraws:" clause;
  - confirmation by each controller-side role the frameworks, the basis and the Q rows require, never the DPO, the owner, the operator or Claude Code;
  - supersession only once the replacement reaches the same status; back-citation from REQ rows, RDRs and plan §15 Q rows; an index and a delivery table that match.

  It also checks:
  - that every DBR cited in the plan set exists and is written well;
  - that no REQ row is `implemented` on an unconfirmed entry;
  - that the owner's three directions stand verbatim;
  - that the method and register keep their version history in order.

  *Done 2026-12-10 on the owner's direction to document the design basis; revised twice after review the same day.*

**Acceptance**

- All guard tests run in CI.
- The matrix and RDRs are parsed with no errors.
- A deliberately broken fixture fails each guard.

**Human**

- T01.
- T02b.
- Approving the environment change.
- Branch protection with `enforce_admins` (WP01 Human).

### WP01 — Toolchain, CI and supply-chain baseline

- **Goal:** a green, reproducible build before any feature.
- **Depends on:** WP00.
- **Traces:** Implements: REQ-SEC-008; REQ-OPS-004. Contributes to: REQ-DAT-012 (PDF/A toolchain, T09). Do not repeat: BL-01, BL-02, BL-03, BL-31, BL-35.
- **Reuse:** journalsystem `.github/workflows/ci.yml` patterns (changes job, audit gate) and `.githooks/pre-commit`; the migration smoke test is a pattern only: base-branch checkout + seed + apply the PR's SQL migrations with `ON_ERROR_STOP` (journalsystem's job uses `prisma db push` on postgres:17-alpine).

**Tasks**

- [ ] **T01.** Extend the WP00 toolchain (T02a): give the pnpm 11 workspace a frozen lockfile, `minimumReleaseAge`, `allowBuilds` allowlist, `engines` pinned to Node 26, `packageManager` field.
- [ ] **T02.** Extend the WP00 toolchain (T02a): configure TS strict, ESLint (flat config) and Vitest projects (unit / integration with a `postgres:18` service / db-catalogue). Add `typecheck` and `prepare` scripts and a pre-commit hook (typecheck, plus a guard against schema changes without a migration).
- [ ] **T03.** Extend the WP00 toolchain (T02a): write the CI workflow:
  - a docs-only `changes` job;
  - lint, typecheck, unit, integration and DB-catalogue jobs;
  - a migration smoke test on an empty PG18;
  - a blocking `pnpm audit --audit-level=high`;
  - an SBOM and a Trivy image scan;
  - a docker build with digest-pinned bases;
  - Node 24-based action runners.
- [ ] **T04.** Add Renovate config (minimum release age, grouped patches, no auto-merge of majors).
- [ ] **T05.** Write a dependency-budget test: at most 25 direct runtime dependencies per app, and deny-listed packages fail.
- [ ] **T06.** Write `docs/runtime-register.md`: Node 26 → 27 at G4, PostgreSQL 18, and, for Fastify, Kysely, pg, otplib and jose, their supported Node ranges and EOL forecasts; EOL dates marked UNVERIFIED where so.
- [ ] **T07.** Framework ADR (`docs/adr/2027-01-framework.md`). Fastify major version: start on Fastify 6 if it has been GA for at least 30 days when WP02 starts; otherwise Fastify 5, with the 5→6 upgrade scheduled in the G4 window, because v5's security support ends six months after v6 GA. The ADR also chooses the template engine and settles Hono vs Fastify.
- [ ] **T08.** CI checks: the deployed Node major is in every framework's declared support matrix; a transitive package-count ceiling holds; a PR that changes `pnpm-lock.yaml` must carry a lockfile-diff review.
- [ ] **T09.** Archive-format toolchain (strict default formats, `CLAUDE.md`; SRC-LAW-25; KI's arkivansvarig confirms): choose a PDF library that writes PDF/A-1a or PDF/A-2a with tagged structure, declared language sv, embedded fonts and an sRGB output intent; run veraPDF in CI on golden archive files as a development-only tool, never a runtime dependency (REQ-DAT-012).

**Acceptance**

- CI is green on the empty skeleton.
- The audit shows zero high or critical issues.
- Branch protection is on.

**Human:** enabling branch protection with required checks and `enforce_admins`.

### WP02 — Database foundation, roles, audit chain, crypto, staff auth

- **Goal:** the A6-lite database contract and secure staff access, proven by tests.
- **Depends on:** WP01.
- **Traces:** Implements: REQ-SEC-001…007, -011…014; REQ-AUD-001…003, -006; I-03, I-04, I-08, I-12. Contributes to: REQ-AUD-005 (`studyctl audit verify --anchors`); REQ-DAT-015, REQ-DOC-009 (catalogue tests, T11). RDR-19 and RDR-21 must be approved. Do not repeat: BL-04, BL-05, BL-06, BL-07, BL-08, BL-09, BL-10, BL-33, BL-34, BL-41.
- **Reuse:**
  - journalsystem `src/lib/db/encryption.ts` (with its HMAC-key validation; blank-on-failure `decryptFields` and null-returning `safeDecrypt` not ported);
  - journalsystem `src/lib/security/request-ip.ts`, `src/lib/security/api-key-compare.ts`, `src/lib/bankid/*`, `src/lib/auth/bankid-state-cookie.ts`.

**Tasks**

- [ ] **T01.** Write the migration runner (or adopt dbmate) with `ON_ERROR_STOP`, plus the migration smoke test.
- [ ] **T02.** Create the schemas and roles (§7.5). Catalogue tests:
  - `app_public` has no table privileges;
  - no DELETE anywhere;
  - every SECURITY DEFINER function pins `search_path`;
  - no egress extensions;
  - every `pub_*` function owned by `pub_owner`; no SECURITY DEFINER function owned by `owner_migrate` or a superuser;
  - EXECUTE revoked from PUBLIC by default privileges, and each function's EXECUTE ACL exactly as intended;
  - every definer's `search_path` a fixed list ending in `pg_temp`;
  - TEMPORARY revoked from PUBLIC; no CREATE on any schema for app roles;
  - every `pub_*` function `LANGUAGE sql` with `prosqlbody IS NOT NULL`, or PL/pgSQL without `EXECUTE` (REQ-SEC-013).
- [ ] **T03.** Add append-only triggers, including statement-level TRUNCATE, with a generic test over the ledger list. The ledger list includes `ops.deviation`, `ops.deviation_assessment`, `resp.invalidation`, `safety.*` and `sched.token_open`. Triggers let a change through only when `current_user = 'retention_owner'`, never on a session setting; negative tests show that every app role, after `SET` of any custom GUC, still cannot UPDATE or DELETE a ledger (REQ-SEC-014).
- [ ] **T04.** Build the hash-chained `audit.event`: the audit insert function updates the single-row `audit.chain_head` with `UPDATE … RETURNING`, so the row lock serialises writers; audited transactions run in READ COMMITTED and write the audit row as their last statement; same-transaction write; per-participant rows; actor role; `metadata` limited to IDs and codes by a CHECK (REQ-AUD-006). Tests: a 20-writer concurrency test that verifies the chain; fault injection (if the audit insert fails, the action rolls back); `studyctl audit verify`.
- [ ] **T05.** In `packages/crypto`: AES-256-GCM, per-person DEK wrapped by a KEK, HMAC phone index, token derivation. Tests: rotation; decryption failure throws; every KEK, HMAC key and token-derivation key must decode to exactly 32 bytes, including rejection of non-hex input that `Buffer.from` would silently truncate; no decrypt path returns ciphertext, an empty string or null in place of a value (REQ-SEC-012, BL-41).
- [ ] **T06.** Staff accounts and DB-backed sessions (8 h absolute, 60 min idle). Mandatory TOTP before any data route. Port Idura OIDC with its tests. Re-authentication before sends and exports. Controls per REQ-SEC-011 (`__Host-` cookie, SameSite=Strict, rotation at login and MFA, scrypt, TOTP replay block, attempt limits, TOTP secrets under the KEK, two-person MFA reset).
- [ ] **T07.** Trusted-IP extraction and a Postgres-backed rate limiter. Secure headers: HSTS, the CSP of §7.6 on both hosts, no-referrer; an Origin/Sec-Fetch-Site check on every non-GET staff route; e2e tests prove that a cross-origin POST is rejected and that framing is blocked.
- [ ] **T08.** Env templates per service (web-participant, web-staff, worker, migrate) and a per-service env-parity test (example ↔ every prod template). Ensure the key report and secrets never enter the repository or image (`.gitignore`, `.dockerignore`, plus a test).
- [ ] **T09.** Compose tests: the app containers carry no owner or superuser credentials; no service except caddy has `ports:`; each service's secret set equals its column of the §7.2 key-custody table.
- [ ] **T10.** Key-custody ADR (`docs/adr/2027-02-key-custody.md`), accepted by the spike date 2027-02-19. It decides per flow which process holds which key (§7.2 key-custody table): participant-side `_enc` writes (recommended: per-person X25519 key pairs, with web-participant holding public halves only), RCT interest-page writes, the feedback read path, goal storage (recommended: a plain catalogue code), unmatched inbound bodies. Alternatively it states plainly that web-participant holds the KEK, with the residual risk recorded in RDR-21 pt 7 and the DPIA input.
- [ ] **T11.** Retention map and schema comments: create `db/retention-map.yaml` (one information type per table or column group, with the row of KI's dokumenthanteringsplan v1.11 (or 'inferred'), a KI decision reference, or 'pending KI' (SRC-LAW-29), Bevaras or the frist, the frist start event and the information owner) and catalogue tests that fail if a table lacks a mapping or a table or column lacks a COMMENT (REQ-DAT-015, REQ-DOC-009).

**Acceptance**

- The catalogue and privilege tests are green.
- The audit chain verifies on a seeded run.
- A login without MFA cannot reach any data route.
- The spike criteria in the ADR (catalogue/privilege tests) pass by 2027-02-19.
- The key-custody ADR is accepted by 2027-02-19.

**Human**

- Key ceremony for staging (synthetic).
- Idura tenant contract and sub-processor registration before Idura is used.

### WP03 — SMS dispatch engine and 46elks

- **Goal:** time-critical, at-most-once, response-independent dispatch.
- **Depends on:** WP03 spike (T01–T03, T08, T09) depends on WP02-T01–T03; WP03 done depends on WP02 done.
- **Traces:** Implements: REQ-SCH-004…007, -011, -013, -014, -016, -017; REQ-SAF-006. Contributes to: REQ-INT-009 (sender check); REQ-WDR-002 (STOPP ingest through the `WithdrawalPort` interface). RDR-03, RDR-04 and RDR-21 must be approved. Do not repeat: BL-12, BL-13, BL-14, BL-15.
- **Reuse:** journalsystem `normalizePhoneNumber` (with `phone-normalization.test.ts`) and `src/lib/resilience/fetch-with-timeout.ts`; the 46elks delivery route as a concept only (§10.2), with its tests rewritten against `pub_ingest_dlr` and the fake provider; Egenvård `recoverStuckSms` (idea).

**Tasks**

- [ ] **T01.** Build the `packages/sms` adapter interface, a fake provider with a controllable clock and failure modes, and the 46elks adapter (`fetchWithTimeout`, `whendelivered` URL carrying the dispatch id plus a per-dispatch HMAC, `dontlog=message` for token-bearing and feedback SMS). Send outcomes are typed: accepted / rejected-4xx / uncertain (5xx or timeout).
- [ ] **T02.** Outbox claim: `sched.claim_due()` (SECURITY DEFINER, owned by `queue_owner`) with SKIP LOCKED and a lease, and a gate re-check at claim time (phase, withdrawal, scope, sub-study, consent). Leader-only jobs hold the leader lock on a dedicated `pg.Client` outside the pool, with keepalive and a re-check each loop (or take `pg_try_advisory_xact_lock` inside each job transaction). Correctness never depends on leadership. Tests: two workers; two leaders through reconciliation and missed marking with no duplicate provider call.
- [ ] **T03.** Send states per §8.4: step A commits `sending`; step B locks the row FOR UPDATE, re-checks, calls the provider and records the result. An expired lease on a `sending` row → `uncertain`. Test both interleavings with a concurrent withdrawal.
- [ ] **T04.** Reconciliation, in order: delivery report by dispatch id → 46elks history by recipient and time window → operator queue. At most one resend inside the window, and only when non-acceptance is positively established, recorded in `sched.send_attempt` with UNIQUE (outbox, attempt) and CHECK (attempt ≤ 2). A row past `valid_until` becomes `missed` plus a deviation.
- [ ] **T05.** Send window and quiet hours apply to every purpose, including manual and retries.
- [ ] **T06.** Delivery-report and inbound webhooks (REQ-SCH-013). Delivery-report callbacks authenticate by the 46elks IP allowlist (trusted last proxy hop) plus a per-dispatch HMAC carried in the `whendelivered` URL. Inbound-SMS callbacks authenticate by the IP allowlist plus a static path secret configured on the number. All secrets are compared in constant time, and neither Caddy nor the app logs these paths. Terminal delivery states are guarded by a conditional update, and unknown ids are acknowledged with 200. (UNVERIFIED option to check in WP03 Human: HTTP Basic credentials in the callback URL, if 46elks sends them as an Authorization header on both callbacks.) The allowlist is the config value `ELKS_TRUSTED_IPS`, with a test. Inbound messages are deduplicated by `provider_message_id` (ON CONFLICT DO NOTHING; a replay creates no row, review item, STOPP effect or SMS), stored encrypted per matched participant, matched to all participants with that phone hash, and each creates a review item in the same transaction, including every STOPP and unmatched numbers (an item with no participant). STOPP is normalised and handed to the `WithdrawalPort` interface (implemented by WP15-T00). Replay tests for inbound and delivery reports.
- [ ] **T07.** Startup check: in production the sender must be a reply-capable numeric number.
- [ ] **T08.** Crash-after-accept test: kill the worker after the provider accepts. Expect no duplicate and a correct reconciliation outcome.
- [ ] **T09.** DST property tests for 2027-03-28 and 2027-10-31, extended to all dates 2027–2029 in WP09.
- [ ] **T10.** Blocked deliveries: a delivery report or provider history showing that a message was blocked (a provider of a publicly available number-based interpersonal communications service must refrain from transmitting a message when traffic data give reason to assume fraud or misleading of a wider circle of recipients, LEK 4 kap. 12 §; traffic-data processing under 9 kap. 6 a §; SRC-LAW-12, EXT) maps to `undelivered`, is counted in the daily metric and never triggers a resend (REQ-SCH-013). Test with the fake provider.

**Acceptance:** the ADR spike passes by 2027-02-19 (race, crash-after-accept, DST). Zero duplicates across 10,000 simulated sends with injected failures. No provider request starts after a withdrawal commit; an in-flight request is recorded with timestamps.

**Human**

- Ordering the 46elks number.
- The 46elks contract, on the role KI's authorised representative decides (Q-04; RDR-21 pt 2).
- Dedicated study sub-account with MFA and named dashboard users, with periodic access review.
- Verifying on a staff phone that 46elks keeps query parameters on `whendelivered` (UNVERIFIED).
- Verify (UNVERIFIED) whether inbound messages can be deleted or retention-limited through the API, set the account's message history off or to the shortest period 46elks allows (SRC-GUIDE-29), and record the result in the DPIA input and the retention decision.
- Verify (UNVERIFIED) whether HTTP Basic credentials in the callback URL reach the app as an Authorization header on both callbacks.
- Verify the 46elks inbound message `id` field (UNVERIFIED; otherwise SHA-256 of from, to, created and message).
- Assess SMS sender-name registration under the anti-fraud rules in force since 2026-08-01 (LEK as amended by Lag 2026:1302; prop. 2025/26:233; SRC-LAW-12, EXT): the voluntary register covers alphanumeric sender names, so with the numeric sender it is expected not to apply; record the result.
- Send correspondence draft A to 46elks: A2P link filtering, sender whitelisting, how a block shows in delivery reports, LEK notification and traffic-data retention, and, for KI's decision on its role, the basis of its stated controller position and the signed DPA it offers on request (SRC-GUIDE-29; RDR-21 pts 2 and 8).

### WP04 — Content releases and participant-web foundation

- **Goal:** participants only ever see frozen, versioned content, served safely without login.
- **Depends on:** WP02.
- **Traces:** Implements: REQ-INT-001…003, -007, -012; REQ-ASM-003, -004; REQ-PRV-002, -003, -004, -006, -007; I-06, I-09. Contributes to: none. RDR-06 must be approved. Do not repeat: BL-18, BL-19, BL-20, BL-21, BL-22, BL-36.

**Tasks**

- [ ] **T01.** Content schema (Markdown plus YAML with item and option codes) and `studyctl content import`: SHA-256 per file, manifest, immutable release. The PI approves the release in staff-web. Import rejects any instrument option without a finite `option_score`. A release containing `[PLATSHÅLLARE]` is a placeholder release: never approvable or activatable (§11 conventions, Placeholders). M1 slice (2027-03-24): a placeholder screening/T0 instrument.
- [ ] **T02.** web-participant skeleton (Fastify, server-side auto-escaping templates, no JavaScript needed). Token resolution through `pub_resolve_token`. GET never consumes a token. Each GET writes a `sched.token_open` event (UA class, kind) through `pub_record_open`, rate-limited per token, with one audit row per token per day. Token resolution is a SHA-256 lookup; web-participant holds no token-derivation key.
- [ ] **T03.** Submission through `pub_submit_*`: validation against the frozen item definitions; one row per (token, instrument); UNIQUE (participant, timepoint, instrument) WHERE NOT invalidated; checklist UNIQUE (participant, study_day); server timestamps; explicit Ja/Nej per checklist item, with an unanswered checklist item stored as `not_answered` and empty strings refused. Corrections by invalidation only.
- [ ] **T04.** Base layout: versioned crisis block, "Avsluta deltagande" link, "Dag N av 28" / "Formulär X av Y" position only, offer to save the sender as a contact (vCard).
- [ ] **T05.** Headers and logging: the CSP of §7.6, no third parties (network-assertion e2e), noindex, no-referrer. Strip and do not log query strings. Caddy redacts token paths. A Fastify request serializer replaces token and webhook-secret path segments and drops query strings. A test captures logger output during token GET/POST and webhook calls and asserts that no token, secret or HMAC appears; the same assertion runs on the Caddy log-filter config.
- [ ] **T06.** Template-context test: no participant template receives a count, percentage or score.

**Acceptance:** e2e opens a token page with JavaScript disabled and submits it. Link-preview fetches consume nothing. The network log shows only first-party requests. Captured app logs contain no token, webhook secret or HMAC.

### WP05 — Operations and environments

- **Goal:** environments, backups, monitoring and deploys good enough for a three-year trial.
- **Depends on:** WP01 (runs in parallel).
- **Traces:** Implements: REQ-OPS-001, -002, -003, -005, -006, -008, -011; REQ-SCH-012; REQ-GOV-008; REQ-PRV-001, -008; REQ-AUD-005. Contributes to: REQ-OPS-004, -007, -010, -014. RDR-21 must be approved. Do not repeat: BL-26, BL-27, BL-35, BL-03.
- **Reuse:** the journalsystem ops chain (§10.1), ported and adapted to postgres:18 (T10).

**Tasks**

- [ ] **T01.** Compose files: caddy, web-participant, web-staff, worker, migrate, postgres:18. Only caddy publishes ports (80/443); apps listen on the internal network. One env file or set of Compose secrets per service. Staging overlay.
- [ ] **T02.** Port the backup chain: daily dump, weekly base backup, encrypted WAL archive to EU Object Lock storage, PITR restore, restore drills, WAL cleanup.
- [ ] **T03.** Health (DB `SELECT 1` plus worker heartbeat age), `/version` (git SHA, active releases), and an external dead-man switch.
- [ ] **T04.** A daily due/sent/delivered/missed metric and a 21:45 send audit that pages the operator. If the owner adopts it, a count-only alarm when the daily undelivered rate exceeds a set threshold, as part of `dispatch_alarm`.
- [ ] **T05.** Port the cron watchdog (pruned) and `alert.sh` (study SMTP variable names).
- [ ] **T06.** Deploy script: `{}` grouping, re-exec guard, per-service env sync, tag-only deploys, rollback by tag, deploy log. Port the deploy-script tests.
- [ ] **T07.** Provisioning for a Swedish IaaS VM: ufw, SSH hardening, auditd, unattended upgrades. Key report outside the repository.
- [ ] **T08.** Fake-clock offset is honoured only when `STUDY_ENV=staging`. Startup refuses it in prod.
- [ ] **T09.** Runbooks (before G3): restore and PITR (re-applying the erasure register), SMS outage, daily dispatch check, release, key rotation, incident/breach (processor → controller within the deadline set in the DPA annex, Q-27; until set, without undue delay and at most 8 h, stating what the controller needs for its 24-hour upplysning to the FRA CSIRT (NCSC; SRC-LAW-13, EXT); the GDPR Art. 33 track kept separate).
- [ ] **T10.** PostgreSQL 18 adaptation: pin the postgres:18 image by digest; set PGDATA and the volume mount explicitly (`/var/lib/postgresql` with `PGDATA=/var/lib/postgresql/18/docker`, or an explicit override); choose Debian or alpine and use the matching postgres uid; make sure openssl is present for `wal-archive.sh`; adapt `pitr-restore.sh`, the restore drills and the wal-cleanup paths to that layout. The PITR drill runs on the PG18 compose.
- [ ] **T11.** Daily audit anchor: write the audit head hash and row count to the Object Lock bucket, and add them to each lock export. `studyctl audit verify --anchors` (REQ-AUD-005).
- [ ] **T12.** Off-host erasure register (append-only, in the Object Lock bucket). The ported `restore.sh` and `pitr-restore.sh` re-apply every registered erasure before the instance reopens. A drill step shows that a participant erased after the restore point stays unreadable (REQ-OPS-011). The register is also checked against the lock dumps (RDR-15).
- [ ] **T13.** DNS check script: DNSSEC and CAA on the participant domains, run against staging and prod DNS, with an evidence record (REQ-PRV-008).

**Acceptance:** staging is live by 2027-03-15. A recorded PITR drill on staging, and later on prod, meets RPO ≤ 5 min and RTO ≤ 4 h. Prod is live on PostgreSQL 18 by 2027-07-23. The PITR drill runs on the PostgreSQL 18 compose and shows that a participant erased after the restore point stays unreadable.

**Human**

- Choosing the hosting and backup providers.
- DNS for the neutral domains.
- DNSSEC and CAA on the participant domains.
- Secrets and the production key ceremony.
- Production deploys and drill sign-off.

### WP06 — Staff web, team roles and capability matrix

- **Goal:** each study role sees and does exactly what it needs.
- **Depends on:** WP02.
- **Traces:** Implements: REQ-STU-002, -003, -004; REQ-MDR-003; REQ-DAT-010; REQ-FBK-006. Contributes to: REQ-DAT-014 (`registrator` role, T02). RDR-02 and RDR-07 must be approved. Do not repeat: BL-11.

**Tasks**

- [ ] **T01.** Member, role and delegation records. Appointment by the PI, audited. Membership ends when the account is deactivated.
- [ ] **T02.** Capability matrix (`packages/auth/capabilities.ts`). Study roles in the capability matrix (WP06-T02, REQ-STU-003): `pi`, `study_clinician`, `research_coordinator`, `data_manager`, `randomisation_custodian`, `randomisation_statistician` (unblinded; receives the reconciliation report; no analysis role), `trial_statistician` (blinded; never receives the list, the reconciliation report or the key file), `qualitative_researcher` (capability `interview.list` only), `registrator` (controller staff; capability `register.extract` only; only if Q-38 adopts the register extract), `monitor`, `operator`. Database roles: `owner_migrate` (LOGIN, migrate only), `app_public`, `app_staff`, `app_worker`, `app_export` (LOGIN); `pub_owner`, `alloc_owner`, `queue_owner`, `retention_owner` (NOLOGIN). `app_admin_cli` does not exist. A table-driven test covers every route × role.
- [ ] **T03.** Route inventory: every route is listed with its capability, and an unlisted route fails the test.
- [ ] **T04.** Two-person approval primitive (request → second-person approve; both audited). Used by WP07, WP14, WP15 (erasure decisions), WP16 (export approval, retention decisions) and MFA reset (REQ-SEC-011).
- [ ] **T05.** Deny-list test: no employer, union, reference-group or funder role, and no LLM SDK or AI environment variable.

**Acceptance:** the role × route matrix test is green, and the research coordinator cannot see answer values, inbound text or feedback text.

Grants separate processes, not staff roles: role separation inside web-staff rests on the capability matrix and the route × role test, and the residual risk goes into the DPIA input and the risk file (RSK-23). Optional hardening, not required: NOLOGIN roles per study role granted to `app_staff` WITH INHERIT FALSE, SET TRUE, used through `SET LOCAL ROLE` per request.

### WP07 — Study governance records and hard gates

- **Goal:** ethics, registration and change-control gates enforced in code.
- **Depends on:** WP06.
- **Traces:** Implements: REQ-GOV-001…005, -011; REQ-STU-001; REQ-RND-007; I-01, I-02. Contributes to: none. RDR-12 must be approved.

**Tasks**

- [ ] **T01.** Study, sub-study, arm and protocol-version records. ProtocolConfig zod schema (offsets, windows, timepoint anchors and validations (WP09-T01), default send time, send window, quiet hours, feedback calendar, re-send rule, `max_resends`, `max_crossover_postponement_days`, `max_t0_to_allocation_days` (default 14), stratum merge rule, token validity including daily token validity (reference-day rule plus grace), checklist reference-day rule, optional T1b, optional shortened-T4 cut-off). Study record holds `gdpr_basis`; one `study.controller` row per controller holds its role, legal entity, `gdpr_task_basis` (for KI, högskolelagen 1 kap. 2 § första stycket 2) and, where they apply, the reglemente and Art. 26 references (nullable; REQ-CON-006). `sub_study.registry_required` is always true for the RCT and set for the pilot per Q-18.
- [ ] **T02.** Ethics-approval records: entered by one person, verified by the PI. Covers protocol, text and release IDs. Stores the application-submission date, decision date, the date the decision became final (laga kraft) and the research start date; the approval conditions, shown to staff on the sub-study page; the decision and memo hashes; the law version derived from the application-submission and approval dates under the SFS 2026:1229 transitional rule (documentary only: no consent logic branches on it); and the minors' rule (REQ-GOV-003).
- [ ] **T03.** Gate triggers (I-01, I-02) and the two-person opening of enrolment. I-02 applies to every sub-study flagged `registry_required` (REQ-GOV-002).
- [ ] **T04.** Releases or protocol versions flagged "ändringsansökan krävs" stay inactive until a covering amendment is verified.
- [ ] **T05.** Release-activation record (app SHA, content release, build) for each sub-study phase. It also records which default-off flags are enabled, with the approved RDR id for each; a startup check refuses a flag whose RDR is not approved (REQ-GOV-011).

**Acceptance:** gate tests prove that no creation path bypasses an unverified or uncovering approval.

**Human:** entering and verifying real approvals.

### WP08 — Recruitment, information, consent, eligibility, enrolment

- **Goal:** the human-mediated, consent-first funnel.
- **Depends on:** WP04, WP07.
- **Traces:** Implements: REQ-ENR-001…008; REQ-CON-001…009; REQ-ELG-001, -003. Contributes to: none. RDR-12 and RDR-13 must be approved. Do not repeat: BL-30, BL-21.
- **Reuse:** concept of journalsystem `src/lib/validation/age.ts` (`ageOn(dob, today)` with the injected clock) and of `scripts/recompute-isminor.ts`.

**Tasks**

- [ ] **T01 (pilot).** Staff-entered prospects after self-referral: minimal data, `source` plus staff attestation (only `self_referral`), no bulk-import path, Art. 13 notice logged; web-staff creates the prospect's data key and the salted birth-year hash. Tests: no health field exists before consent, including no acute-risk field; `not_proceeding` carries no reason.
- [ ] **T02.** Oral-information record (script and text versions). Maturity assessment by a delegated member. No acute-risk field; acute risk is an eligibility criterion after consent (T06).
- [ ] **T03.** Consent invite: single-use 7-day link to the called number. Refused for a phone hash held by a non-withdrawn participant. Pilot participants are kept out of the RCT per RDR-21 pt 11 (REQ-ENR-006).
- [ ] **T04.** Consent page: adult or youth text with its hash, layered summary and full text, per-scope ticks classified `required`/`optional`, an affirmative act, refusals recorded. The participant row takes over the prospect's data key, and is created only if every required scope is granted; otherwise "declined consent" with a CONSORT code (gate test). A receipt page lets the participant re-read the texts.
- [ ] **T05.** Age at consent from the date of birth: under 16 or 26 and over blocked; the minors' rule comes from the approval; daily `isMinor` recompute. Test the 16/18/26 birthday boundaries at 00:30 Europe/Stockholm with process TZ=UTC. At 18 no automatic action follows; a staff-worklist event is added only if the ethics decision requires an action (Q-09; RDR-13 pt 8).
- [ ] **T06.** Eligibility decision per criterion with a reason code, including the acute-risk criterion. Exclusion moves the participant to `excluded`.
- [ ] **T07 (RCT, after G3).** Static interest page: no SMS, ALTCHA, rate limit, +46 7x only, phone-HMAC dedupe, Art. 13 notice, channel code as a path segment from a fixed list (`/i/<code>`, unknown → `other`); a test proves that all query parameters are dropped before logging and storage.
- [ ] **T08.** Data from prospects who never join is handled only through a retention decision (WP16).
- [ ] **T09.** Interview-invitation list behind the `qualitative_researcher` role (capability `interview.list`): interview scope granted, not withdrawn, arm only after the T1 lock, audited per participant (REQ-ENR-008).

**Acceptance:** the pilot part of the M1 golden path. An e2e consent flow covers a 16-year-old with a maturity assessment and a blocked 15-year-old. Gate tests: one number per participant; a refused required scope creates no participant; acute risk only after consent; self-referral only.

**Human**

- Call scripts.
- Approved texts.
- Delegations.
- Every call and every assessment.

### WP09 — Protocol scheduling

- **Goal:** response-independent plans materialised at activation.
- **Depends on:** WP03, WP07.
- **Traces:** Implements: REQ-SCH-001…003, -008…010, -018; REQ-INT-005; REQ-ASM-008. Contributes to: none. RDR-03 must be approved.

**Tasks**

- [ ] **T01.** Materialiser in `packages/core`: intervention (28 days), crossover (fixed date), assessments (windows from ProtocolConfig). Computed in Europe/Stockholm with an injected clock. One transaction writes the plans, outbox rows and an audit row listing the IDs. Anchors and validations: Programme day 1 is the first local day after the allocation notice is sent (pilot: after the enrolment confirmation; wait-list: the fixed crossover date). Every timepoint has an explicit anchor in ProtocolConfig: `allocation` (R), `own_programme_day1`, `own_programme_last_day`, or `crossover_start` (for T1b). Validation rejects a T1 window that opens before programme day 28 has ended, and overlapping windows for one participant, including after the maximum crossover postponement (`max_crossover_postponement_days`). The participant may choose a send time through the allocation-notice link. Until they do, the ProtocolConfig default send time applies, so programme start never waits for a participant action.
- [ ] **T02.** Static and integration invariants: nothing reads responses (import rule plus `app_worker` grants), and submitting or not submitting changes no plan.
- [ ] **T03.** DST suite for every transition date 2027–2029.
- [ ] **T04.** Participant send-time change, which rewrites only pending rows from the next local day, with an audit row. The send time can be chosen through the allocation-notice link; the ProtocolConfig default applies until then.
- [ ] **T05.** Checklist attribution by token, using the frozen reference-day rule.
- [ ] **T06 (RCT).** Crossover hold or postpone, only with a coded reason linked to a SafetyContact row (no free text), recorded as a deviation. The 7-day pre-start worklist lists every waiting participant whose crossover date falls in the next 7 days, ordered by date, showing study code, first name and date only. It is a view owned by `queue_owner` inside the I-05 test, and the system never pre-selects, flags or suggests a hold.
- [ ] **T07.** Time-travel harness (staging): 160 or more synthetic participants over 400 days (used in WP18).
- [ ] **T08.** Release migration (RDR-03 §2(d)): migrate pending rows for a pre-defined cohort, citing a CHG, with `release_before`/`release_after` on each row and one audit row. An integration test proves that sent rows, consumed tokens, submissions and consents keep their original release and that migration never depends on responses (REQ-SCH-018).

**Acceptance:** property tests show each planned SMS exactly once and inside the window. Crossover dates hold. Migration never touches sent rows, consumed tokens, submissions or consents.

### WP10 — Content: daily checklist, personal goal, SMS templates, texts

- **Goal:** co-designed content, frozen and traceable.
- **Depends on:** WP04; humans author the content.
- **Traces:** Implements: REQ-INT-004, -006, -009…011; REQ-ACC-003. Contributes to: REQ-INT-008; REQ-PRV-001, -008. RDR-06, RDR-16 and RDR-17 must be approved. Do not repeat: BL-32, BL-38.

**Tasks**

- [ ] **T01.** Checklist schema test: three sections, Ja/Nej items, stable codes, no free text, no time or duration fields.
- [ ] **T02.** Goal catalogue and the goal-choice page (first page of the participant's own programme), stored as a catalogue code, as the key-custody ADR decides (recommended: plain code), with a static echo and weekly change with history.
- [ ] **T03.** SMS templates per purpose (§9 table): one GSM-7 segment test, variant chosen by day index only, STOPP footer, a second footer keyword if Q-30 adopts it (both fit one segment), neutral wording; links only on the study's own hosts (REQ-PRV-008).
- [ ] **T04.** Reviewer export (HTML/PDF) of each release, for the PI, the ethics annex and the reference group (content only, no data), rendered to PDF/A at approval, which is also the release's archive copy (a strict default; RA-FS 2009:1 4 kap. 1 §, SRC-LAW-25; KI's arkivansvarig confirms).
- [ ] **T05.** `CODESIGN-LOG.md` with decision IDs, and the per-item MDR boundary tests (pattern from `adhd-parent-material-design.md`) in `content/afa-20260248/CONTENT-DESIGN.md`.
- [ ] **T06.** Freeze pilot-1.0 by 2027-06-15 and rct-1.0 by 2027-12-15. Freeze guard on.

**Acceptance:** checklist schema and one-segment template tests green; no release containing `[PLATSHÅLLARE]` can be approved; reviewer export renders every release; pilot-1.0 frozen with the freeze guard on.

**Human**

- All authoring (PI, clinicians, focus group).
- Approving releases.
- Reference-group review (content only).

### WP11 — Clinician feedback

- **Goal:** click-to-send personal feedback behind a read link.
- **Depends on:** WP03, WP06.
- **Traces:** Implements: REQ-FBK-001…005; I-11. Contributes to: REQ-FBK-007. RDR-05 and RDR-07 must be approved. Do not repeat: BL-24.
- **Reuse:** the Egenvård Veckoöversikt composer (concept; stricter: no `submissionsSummary` or `totalAnswers`/`materialCount` grouping).

**Tasks**

- [ ] **T01 (M1 slice, 2027-03-24).** Feedback insert function with guards checked before the row is created: consent, phase, arm, withdrawal. `study_feedback` vs `study_admin` (category required). A refusal returns 409 and writes an audit row. One click sends one message: the composer form carries a single-use `compose_key` minted when the composer opens; `fb.feedback_message.compose_key` is UNIQUE, and a repeated submit returns the existing message. Test: a double-submitted composer send (two concurrent POSTs with the same key) yields one feedback message, one `fb:<feedback_id>` outbox row and one provider call (REQ-FBK-001).
- [ ] **T02.** Composer per RDR-05 point 3: one block per submission or inbound message since the last feedback, in received order, item code, label and raw value only; no counts, tallies, grids, percentages or trends. A view-context test proves that no number derived from more than one answer reaches the template. Optional frozen phrase bank, inserted by hand.
- [ ] **T03 (M1 slice, 2027-03-24).** Neutral notice SMS plus a message-only read token valid 14–30 days. The read page shows the crisis block and records open events in `sched.token_open`. The body lives only in `fb.feedback_body`. Test that no feedback text reaches the outbox or provider payload.
- [ ] **T04.** Worklist from the protocol calendar and the clinicians' own sends only.
- [ ] **T05.** Fidelity fields (sent, delivered, read, length, SHA-256).

**Acceptance:** an e2e send and read. The wrong-arm send is refused. A test proves the worker cannot insert feedback.

**Human:** all feedback.

### WP12 — Safety review support

- **Goal:** every incoming item is seen by a named human, and the platform judges nothing.
- **Depends on:** WP03, WP04.
- **Traces:** Implements: REQ-SAF-001…005, -007; REQ-DEV-001…003; I-05. Contributes to: REQ-INT-012. RDR-04, RDR-10 and RDR-11 must be approved. Do not repeat: BL-23.

**Tasks**

- [ ] **T01 (M1 slice, 2027-03-24, with a minimal list view).** Review items created in the same transaction as each source event, including every STOPP message with its full text and unmatched inbound numbers (item without participant). Tests: exactly one per source; a table-driven case: STOPP with trailing text gives one withdrawal, one confirmation and exactly one review item.
- [ ] **T02.** Queue view (SECURITY DEFINER functions and views owned by `queue_owner`; value-blind; transitive value-opacity test (I-05)): oldest first, uncapped, paginated, exact count, team-wide. Mark-reviewed with an audit row.
- [ ] **T03.** `safety_queue_sla` monitor: counts only. Checklist weeks are excluded from the SLA.
- [ ] **T04.** Coded, append-only safety-contact, referral and harm records (codes in §8.1), with outcome changes as follow-up rows. Schema test: no free-text columns.
- [ ] **T05.** Inbound receipt (static, at most one per 24 h), built behind a flag that stays off until RDR-04 is approved.
- [ ] **T06.** Deviation capture: the coded taxonomy, the audited "record deviation" staff function behind a capability, an append-only `ops.deviation`, and append-only `ops.deviation_assessment` rows for the PI's classification (REQ-DEV-001…003).

**Acceptance:** the completeness invariants hold over the time-travel run.

**Human**

- The safety SOP.
- All reviews, contacts and referrals.
- Orosanmälan when required.

### WP13 — Instruments and assessments

- **Goal:** licensed instruments captured raw; follow-up without automated reminders.
- **Depends on:** WP04, WP09.
- **Traces:** Implements: REQ-ASM-001, -002, -005…007, -009; REQ-ELG-002; REQ-SAF-008; REQ-PRV-005. Contributes to: none. RDR-08, RDR-09 and RDR-20 must be approved.
- **Reuse:** journalsystem ISI/PSS-10 scaffolds; option-scores and scoring as concept only (§10.2).

**Tasks**

- [ ] **T01.** Instrument YAML with code, version, licence reference, item and option codes, and explicit option scores. Characterisation test for PSS-10 reverse keying. Content import rejects any option without a finite `option_score`. Intent tests: zero and negative scores honoured, explicit scores win.
- [ ] **T02.** `INSTRUMENTS.md` licence register: holder, scope incl. electronic administration and post-project maintenance, date. Gate G2.
- [ ] **T03.** Only if the protocol cut-off exists and the PI wants a displayed sum (Q-07): `sumOptionScores` with explicit option scores only. `sumOptionScores(answers, instrument)` lives in `packages/core/src/eligibility-sum.ts` and is never re-exported. Only the staff eligibility-view module under `apps/web-staff/src/eligibility/` may import it or name it (boundary-invariants test). It throws on an unknown code or a missing or non-finite score, with no parseFloat or index fallback and no subscale path; it fails closed (no number shown). No label; never shown next to the cut-off; never persisted or exported (catalogue/schema test and export test). Import allowlist test; snapshot test that no other view renders an aggregate.
- [ ] **T04.** Assessment events per timepoint. An arm-masked list of open windows without a submission. Protocol-fixed re-sends, confirmed by a human in batch, with a contact attempt and audit row per participant. Tokens derived from `sched.assessment_event` (invite and re-sends share the link); re-sends up to `max_resends`; the coordinator confirms the number before each window; phone follow-up per Q-33. Integration tests: abandon a bundle mid-way and resume; submit from the invite link and a re-send link; a second re-send; phone entry if chosen.
- [ ] **T05.** Battery completeness test against the protocol: recovery questionnaire in both arms, tiling sickness-absence recall, concomitant care, demographics without employer, a PI-approved self-reported kön item; an AE item set only if Q-32 adopts it.
- [ ] **T06.** If Q-10 adopts it: a birth-year identity check on T2–T4 start pages through a `pub_*` function against the salted hash written when the prospect was recorded. A mismatch stores no answers and records an `identity_mismatch` deviation (REQ-ASM-009). Participant text uses `[PLATSHÅLLARE]` until the PI supplies approved wording.

**Acceptance:** PSS-10 reverse-keying test; the eligibility view is the only view rendering an aggregate; no table or export carries a computed sum; INSTRUMENTS.md complete except the human fields.

**Human**

- Licences.
- Verbatim Swedish wording.
- Recall periods.
- Cut-offs.

### WP14 — Randomisation

- **Goal:** concealed allocation from an independent list.
- **Depends on:** WP07, WP08 (after G3).
- **Traces:** Implements: REQ-RND-001…006, -008, -009; I-07. Contributes to: none. RDR-14 must be approved.

**Tasks**

- [ ] **T01.** `studyctl alloc import`: decrypt the list (age/X25519 recipient), verify the SHA-256 commitment, produce a balance report, require second-person verification.
- [ ] **T02.** `alloc` schema owned by `alloc_owner`, and `alloc.assign()` (SECURITY DEFINER, pinned `search_path`). Arm codes sit in `alloc.slot` (column `arm`); no app role holds SELECT on any `alloc.*` object, `alloc.assign()` is the only path to an arm, and there is no separate randomisation key (custody per §7.5 and RDR-14). `alloc.assign(participant_id)` reads `stratum_code` and takes no stratum argument; allocation is refused if baseline is older than `max_t0_to_allocation_days`. It runs inside the eligibility-confirmation transaction, fails closed when a stratum is exhausted, and writes an append-only allocation row.
- [ ] **T02a.** `pg_depend` test: `alloc.assign()` depends on no `resp.*` column (REQ-RND-008).
- [ ] **T03.** Allocation notice from frozen arm texts, queued inside the send window. Both plans materialised.
- [ ] **T04.** OQ suite: a separate test list, 10,000 or more simulated allocations, a concurrency test and a leakage test (no API or role reveals unused slots).
- [ ] **T05.** Reconciliation report from `alloc.reconcile()` (used-slot comparisons and per-stratum unused counts, never arms), monthly and at each lock, delivered to the randomisation statistician only; it includes days from baseline_complete to allocation by arm.
- [ ] **T06.** Stratum derivation at `baseline_complete` in web-staff from the T0 gender answer (plus the age band if used), with the ProtocolConfig merge rule, an audit row citing the submission, and a trigger that freezes `stratum_code` after allocation (REQ-RND-009).

**Acceptance:** OQ suite green on staging (≥10,000 allocations, concurrency, leakage); catalogue test that no app role can SELECT `alloc.*`; stratum derivation tested; `validation/oq-randomisation.md` drafted for human sign-off.

**Human**

- Generating the sequence (randomisation statistician).
- Custody: the list file arrives encrypted to the custodian; the residual risk that a database-owner operator could read `alloc.slot` goes into the risk file and the DPIA input.
- Two-person activation.

### WP15 — Withdrawal, STOPP, DSR and erasure

- **Goal:** withdrawal takes effect immediately everywhere; rights requests are handled lawfully.
- **Depends on:** WP03, WP09.
- **Traces:** Implements: REQ-WDR-001…010; I-10. Contributes to: none. RDR-15 must be approved. Do not repeat: BL-14, BL-15.

**Tasks**

- [ ] **T00 (M1 slice, 2027-03-24).** Core `withdrawParticipant` for `leave_study` (cancels `scheduled`/`claimed` rows, revokes tokens), implementing the `WithdrawalPort` interface that WP03-T06 calls. The rest of WP15 builds on it.
- [ ] **T01.** `withdrawParticipant(scope, channel, actor)`: one transaction, idempotent, fail-closed audit; locks the participant's outbox rows FOR UPDATE (no SKIP LOCKED) so it serialises with dispatch step B; cancels `scheduled` and `claimed` rows; flags `sending`, `uncertain` and `accepted` rows `withdrawn_during_send` (§8.4); revokes tokens; ends plans; blocks feedback; stores the counts.
- [ ] **T02.** Self-service page: scope choice, no one-time code, no required reason.
- [ ] **T03.** STOPP: one number per participant, so normally one match → withdrawal plus one confirmation; every STOPP also creates a review item with its full text; multi-match → pause all matched participants, list for staff (phone-hash metadata only), `leave_study` only after a staff call (REQ-WDR-009); unmatched STOPP → no confirmation; keyword set per Q-30.
- [ ] **T04.** Staff-recorded withdrawal with the effective time.
- [ ] **T05.** DSR register with a 2-working-day forwarding deadline to the controller. Art. 20 export absent. Each DSR decision is recorded per request: the Art. 17(1) ground, the Art. 17(3) exception relied on and, where Art. 17(3)(d) is relied on, why erasure is likely to render impossible or seriously impair the achievement of the research or archiving objectives (REQ-WDR-005).
- [ ] **T06.** `studyctl erase` requires both the DSR decision reference and a gallring basis reference (a gallringsbeslut or an archive-authority föreskrift covering the records). It records both in `wdr.dsr` and the tombstone, runs `erasure.apply(decision_id)` on a two-person-approved decision, destroys the participant's data key, and appends an entry (participant ID, decision ref, time) to the off-host erasure register. Dry-run then apply; it writes a tombstone and an audit row, and the hash chain stays intact.
- [ ] **T07.** Phone change verified by a staff call. Tokens sent to the old number revoked. Deviation if a message reached a reassigned number.
- [ ] **T08.** `withdraw_optional:<scope>` through the same service (REQ-WDR-008).
- [ ] **T09.** `reinstate_erroneous_withdrawal`: an audited staff action with a reason and a deviation record. It restores only schedules not yet passed and replays nothing (REQ-WDR-010).

**Acceptance:** integration tests show zero valid tokens and no feedback after withdrawal, and no provider request starting after the withdrawal commit; any in-flight request is recorded with timestamps. Both interleavings with dispatch step B are tested.

### WP16 — Research export and data lifecycle

- **Goal:** analysis-ready, pseudonymised data; no wrongful deletion; a readable archive.
- **Depends on:** WP16 v1 depends on WP08 (pilot), WP09 (pilot), WP11–WP13 and WP15; WP16 full also depends on WP14 and the RCT parts of WP08/WP09.
- **Traces:** Implements: REQ-DAT-001…007, -009, -011…016; REQ-FBK-007. Contributes to: REQ-ENR-005. RDR-18 must be approved. Do not repeat: BL-16, BL-17, BL-25.

**Tasks**

- [ ] **T01.** Export model (RDR-18). Exports are requested in web-staff by a data manager after MFA re-authentication. A run is `approved` when requested (blinded outcomes and process packages), or only after a second member approves through the WP06-T04 two-person primitive (unblinded and key-file exports). `studyctl export --run <id>` executes only an approved run, under `app_export`, operated by a named operator on the controller's instruction. It excludes participants with an erasure tombstone by query before any decryption and reports their count. It records the SHA-256, row counts, codebook version, release codes and app SHA in `export.export_run` with an audit row, and encrypts the output to the controller's recipient key for delivery to the controller's storage. Exports never run as worker jobs, and there is no web download. The export module declares the tables and columns its answer and free-text queries read in one exported constant; a catalogue test (`tests/db/export-grants.test.ts`) proves that `app_worker` holds no SELECT, table- or column-level, on any of them (REQ-DAT-001).
- [ ] **T02.** Outcomes package. The blinded outcomes package contains only: study code; masked arm (A/B); stratum; T0, T1 and T2–T4 questionnaire answers (item and option codes, raw values) with the timepoint and the day offset from allocation; mode of administration, if phone collection is allowed (Q-33); demographics, including the age in whole years at the participant's first research consent, taken from `consent.research_consent.age_at_consent` (never the date of birth). Everything else stays in the process or unblinded package until unblinding (Q-34). That includes T1b, deviations, checklist days, feedback events, open events, inbound metadata, safety records, contact attempts, crossover dates and allocation notices. A golden-file test on a synthetic study with known arms fails if any blinded-package variable is present for only one arm, or if its presence or timing alone separates the arms. Process package per REQ-DAT-013 (daily, feedback events, delivery, deviations, open events, release-exposure history, baseline-to-allocation days, withdrawal, pause and reinstatement events with scope, channel and day offset (RDR-15 pt 4)). Day offsets plus year-month instead of calendar dates. Codebook generated from the instruments, plus a fixed description of every process-package variable: planned, sent, delivered and missed follow the §8.4 outbox states, and `system_caused` is the `ops.deviation` flag (§8.1); an open event is one `sched.token_open` row written by `pub_record_open` on a GET or POST of the token page, with its time, UA class and kind, and the codebook lists the UA-class values and the rule that assigns them; the submit lag is relative to the reference day (Q-14); `not_answered` marks an item left unanswered (REQ-INT-004); no login, session or time-on-page measure exists, so no session timeout applies (REQ-PRV-004). The codebook defines no "use" or adherence threshold: that is the protocol's, applied offline. These descriptions serve CONSORT-EHEALTH 6a-ii and 17a-i (SRC-GUIDE-06, EXT).
- [ ] **T03.** Key file as a separate two-person export, to the controller only, requested and approved through the two-person primitive.
- [ ] **T04.** CONSORT counter: one pure module with characterisation tests. It distinguishes discontinued intervention (pause) from withdrawal (leave_study) by channel, and records declined consent.
- [ ] **T05.** Lock exports and hashed dumps (T1 lock and final lock), with deviation counts by kind and arm; lock dumps are processor-side evidence only.
- [ ] **T06.** `studyctl retention plan|apply` through `retention.apply(decision_id)` (owned by `retention_owner`) on a two-person-approved decision. No other destruction path exists, including key destruction: a catalogue test proves that only `retention.apply` and `erasure.apply`, as owner, can change `dek_wrapped`, and only with a non-null gallring reference. `retention.apply()` refuses a scope whose retention-map entry has no decision reference (REQ-DAT-015); the reference is a row of KI's dokumenthanteringsplan, the PI's signed KI gallring form or a KI särskilt gallringsbeslut (SRC-LAW-29). Gallring of an information type removes or overwrites every field of the type in scope, including hashes, HMACs and codes, unless the decision names the coded fields that remain; who executes follows Q-17(e).
- [ ] **T07.** Archive export (REQ-DAT-012): runs at any time on an approved export run, for one sub-study or all; formats as confirmed by KI's arkivansvarig, with the strict list until then (`CLAUDE.md`; SRC-LAW-25) (structured data as XML 1.0 against an approved schema, or RFC 4180 CSV in UTF-8 with the vertical bar as separator and a column-description file per table; documents as PDF/A, level a when generated; free text as UTF-8 text files named by object ID with SHA-256; no JSON, Markdown or YAML; no compression or container unless KI's delivery instruction, if any, requires one); every code with its clear-text meaning in the same row; original timestamps (ISO 8601 with UTC offset) and creation metadata kept; unique object IDs; delivery metadata and a SHA-256 manifest as KI's delivery instruction, if any, requires; delivered decrypted to the KI storage that KI's arkivansvarig designates over a secure channel. Format tests in `tests/study/archive-formats.test.ts` (veraPDF on every PDF/A, schema validation, separator and column checks) and a readability test that opens every file in the manifest without processor keys. Before G3, a minimal version passes these tests on synthetic data covering every record type of the pilot release, and its output goes to KI as input to its test before operation (RA-FS 2009:1 3 kap. 5 §, SRC-LAW-25; arkivförordningen 19 a §, SRC-LAW-05).
- [ ] **T08.** Golden-file tests on a synthetic full study, with known arms: fails if any blinded-package variable is present for only one arm, or if its presence or timing separates the arms.
- [ ] **T09.** Register extract, only if Q-38 adopts it: the capability `register.extract` produces, per sub-study and period, the record ID, record type in clear text, direction and time of received and dispatched records, with no content or identity; each extract writes an audit row (REQ-DAT-014; IPS F-31).
- [ ] **T10.** Consent archive record: the archive export renders one PDF/A (level a) consent record per participant from the immutable ledger, with the approved texts as separate PDF/A files from the release rendering (REQ-DAT-016; rendering time per Q-17(d)).

**Acceptance:** golden-file export of a synthetic full study; decryption failure aborts except for tombstoned participants excluded by query; the blinded package passes the allowlist test; the archive is readable without processor keys.

**Human**

- Approving exports.
- Receiving the key file and archive package.
- Retention decisions.
- The registrator's decision on the register (Q-38).

### WP17 — Accessibility

- **Goal:** the accessibility level the föreskrifter under lag (2018:1937) require (currently MDFFS 2019:2; SRC-LAW-06, EXT), built to WCAG 2.2 AA, on every participant page.
- **Depends on:** WP04, WP08, WP10.
- **Traces:** Implements: REQ-ACC-001, -002. Contributes to: none.

**Tasks**

- [ ] **T01.** axe checks with the `wcag22aa` rule set in Playwright CI over all participant routes and states.
- [ ] **T02.** Manual checks with VoiceOver (iOS) and TalkBack (Android) on real devices. Keyboard and zoom checks. The BankID third-party step is noted if used. The manual checklist covers the six success criteria new in WCAG 2.2.
- [ ] **T03.** Draft the accessibility statement for the controller to publish. It names Digitaliseringsmyndigheten as the supervisory authority from 2027-01-01 and links to its procedure.

**Acceptance:** axe green on every participant route and state in CI; manual device checks recorded for a human; statement draft ready for the controller.

**Human**

- Real-device checks.
- The external audit.
- Publishing the statement.

### WP18 — Validation and release management

- **Goal:** evidence that the system does what the ethics description says, before real participants.
- **Depends on:** all pilot WPs.
- **Traces:** Implements: REQ-SCH-015; REQ-OPS-007; REQ-SEC-009, -010; REQ-DOC-007…009. Contributes to: REQ-RND-005; REQ-GOV-010 (provenance table, T07). Do not repeat: BL-35.

**Tasks**

- [ ] **T01.** `docs/validation/validation-plan.md`: OQ scripts per journey; the pilot as performance qualification of pilot paths only; RCT-only paths (`alloc.assign`, allocation notice, wait-list and crossover plans, T2–T4 windows, interest page) qualified by the staging OQ, time-travel and T08 before G5; acceptance criteria (fewer than 2 system-caused missed windows per 100 sends; no provider request after a withdrawal commit); a "Development method and review evidence" section (REQ-DOC-008).
- [ ] **T02.** Soak and chaos test: 200 synthetic participants × 28 days on a compressed clock, the worker killed mid-send, both DST dates. Zero duplicates and zero unexplained misses.
- [ ] **T03.** Threat model and OWASP ZAP baseline before G3. External pen test before G3 (pilot surface) and G5 (full).
- [ ] **T04.** Load test before G5: 160 sends/min, webhook burst, 80 concurrent pages.
- [ ] **T05.** Release notes generated from CHG records, with CONSORT-EHEALTH change notes. Signed tags. `/version`.
- [ ] **T06.** Pilot technical validation report (G4), including call → consent → eligible yield, T1 completion, adherence per the protocol definition, STOPP and pause rates by phase, feedback read rate, and the first-open rate of daily links (bots excluded by UA class) against a pre-set threshold, with the pre-agreed action if it is missed.
- [ ] **T07.** Generate the ported-module provenance table for the system description from plan §10.1. For each module: source, whether it came with donor tests, and the study-system test that now covers it (REQ-GOV-010, RDR-22 point 1).
- [ ] **T08.** End-to-end staging walkthrough of the RCT journey on the post-upgrade build with staff test phones: interest page, call, consent, T0, eligibility, allocation and both plans, crossover, T1–T4 windows on a time-shifted clock, withdrawal. A G5 entry item.
- [ ] **T09.** Handset delivery check before G3: link SMS from the production sender to Telia, Tele2, Telenor and Tre handsets on iOS and Android, with an evidence record (`docs/validation/handset-delivery.md`); any blocked or missing delivery is taken up with 46elks before G3 (RSK-17).
- [ ] **T10.** Schema document at each release tag, generated from the live catalogue (tables, columns, types, constraints, relations, comments), with an information-model diagram and the retention map, rendered to PDF/A for the system-description annex and the archive package (REQ-DOC-009; RA-FS 2009:1 5 kap. 4 §, SRC-LAW-25; if KI applies Riksarkivet's general gallring föreskrifter, its tillämpningsbeslut is attached).

**Acceptance:** validation plan drafted; soak, chaos and load scripts green on staging; release notes generated from CHG records; provenance table generated.

**Human**

- UAT sign-off.
- Pen-test contracting.
- Gate approvals.

### WP19 — Regulatory documentation

- **Goal:** the regulatory documents each gate needs, drafted for human signature.
- **Depends on:** nothing; runs alongside from G0.
- **Traces:** Implements: REQ-GOV-007, -009, -010, -012; REQ-MDR-004; REQ-DOC-004…006; REQ-SAF-009. Contributes to: REQ-ACC-002; REQ-DOC-010.

Phases follow §14.

**Tasks**

- [ ] **T01 (human, G0–G2).** Verify every EXT source cited in the system description against the primary text, and set the status to VER with name and date.
- [ ] **T02.** Intended-purpose statement (`intended-purpose-statement.md`), steps 1–5 per function and §3a per Art. 2(1) indent; approved and signed before G2. It replaces the earlier plan's planned (never written) Egenvård IUD v2.3; the current Egenvård declaration is v2.2.
- [ ] **T03.** Sponsor MDR qualification memo template (RDR-01).
- [ ] **T04.** System description v1.0 for the pilot application, generated from the REQ and RDR set and tagged. Records that the system is new and reuses journalsystem components (RDR-22).
- [ ] **T05.** DPA v1.3-equivalent for the study plus study annex; sub-processor list; Object Lock and erasure clause. Archive clauses (RA-FS 2009:1 1 kap. 9–10 §§, SRC-LAW-25; arkivförordningen 19 a §, SRC-LAW-05): KI has access to the programs and documentation the föreskrifter require; a written agreement binds the processor to follow the applicable provisions and gives KI and Riksarkivet the right to check compliance; responsibility for the content and for disclosure decisions stays with KI. Kept as plan and GDPR Art. 28 safeguards, not as RA-FS requirements: KI owns all data, metadata, document files, logs and timestamps; the processor delivers a complete export in the agreed archive format at any time and at contract end; every record and export carries KI as information owner; gallring only on KI's documented decision; custody limited to the contract term, ending with export, deletion under KI's decision and a destruction record; sub-processor copies covered. The signatory follows Q-22 and JF-15; the signed DPA is diariefört and kept (DHP 4.4; SRC-LAW-29). Breach notification refers to Art. 33 as in force (W-02). The annex supports the controller's own Cybersäkerhetslag duties on supply-chain security and on assessing the effectiveness of security measures (2 kap. 3 § andra stycket 4 and 6), and its duty to cooperate with the supervisory authority's information requests, access, security audits and security scans (3 kap. 3–8 §§; the audits and scans are the supervisor's powers, not the controller's) (SRC-LAW-13, EXT).
- [ ] **T06.** Controller DPIA input pack: IMY criteria, risks including minors, employees, employer and funder disclosure, keys next to data, inbound text at 46elks, recruitment ads; prospect data that may indirectly reveal health status (C-184/20, SRC-GUIDE-17, EXT); recruitment via workplaces and social partners (dependency relationship); the self-referral intake route; the ad rule set; the interview contact flow; the key-custody residual risk; coordinator-route residual risk (RSK-23); 46elks account controls; harms ascertainment asymmetry; the disclosure rules of RDR-10 pt 5: study information goes to a care provider only with the participant's recorded consent (OSL 12 kap. 2 §, SRC-LAW-17, EXT), unless a statutory duty applies, such as orosanmälan for a child under 18 (SoL 2025:400 19 kap. 1 §, SRC-LAW-16, EXT), and any other ground follows the G0 referral-disclosure opinion; employer-procured företagshälsovård gets advice only, with no referral and no data; nothing goes to an employer, union, reference group or the funder; the pilot↔RCT exclusion route chosen under RDR-21 pt 11 (Q-02): a phone-hash lookup if one controller runs both sub-studies on one instance, otherwise (a) self-declaration in the RCT screening call or (b) a one-bit query answered by the pilot instance under a written inter-controller arrangement; crypto-shredding and the holders of the KEK and backup key (SRC-GUIDE-19, EXT; W-05); statutory traffic-data retention at 46elks as a residual risk (RDR-21 pt 8); prospect and interest-page records treated as possible Art. 9 data (SRC-GUIDE-17, EXT); intervention delivery and safety declared as purposes separate from research until the 4 kap. 3 § opinion (Q-41); any later ad-platform tool must not rely on the EU–US DPF alone (W-16). Mapped to the sections of KI's DPIA instructions and template (Dnr 1-282/2022; SRC-GUIDE-27), with the DPO consulted (Art. 35(2)), and built on IMY's current DPIA guide and templates (SRC-GUIDE-04, EXT). The pack applies IMY's Art. 35(4) list directly: its own research example (pseudonymised sensitive personal data processed for research meets criteria 4 and 7), and criterion 7 (vulnerable data subjects: children, employees, patients) for 16–17-year-olds and for employees recruited via workplaces (SRC-GUIDE-04, EXT; the Swedish wording is checked before it is quoted). The controller's residual-risk conclusion is due by 2027-05-10 (M-DPIA).
- [ ] **T07.** Answers for KI's registeranmälan form, filed by the PI before processing starts (SRC-GUIDE-24 §4.1; SRC-GUIDE-27), including the pilot↔RCT exclusion route chosen under RDR-21 pt 11 (Q-02; for option (b), the inter-controller arrangement and its OSL ground). Adult and youth participant privacy notices (6(1)(e) + 9(2)(j) + 89), naming KI as controller and following KI's instructions for information to the data subject (SRC-GUIDE-27); notices state the storage period or criteria and the Art. 6(3) task basis; interview contact flow. The adult and youth information texts state the disclosure rules of RDR-10 pt 5, as listed in T06: care providers only with recorded consent; the statutory exception (orosanmälan); företagshälsovård advice only, because the employer procures it; nothing to an employer, union, reference group or the funder. If option (b) is chosen, the pilot information and consent text states that the hashed number will be checked to exclude the participant from the later RCT. The notices name the recipients or categories of recipients of the pseudonymised datasets (SRC-GUIDE-18, EXT), each controller's Art. 6(3) basis and the essence of any Art. 26 arrangement (W-17), a contact point reachable by phone and by e-mail or post, the research-participant insurance (Q-19) and the data-sharing and results-dissemination decision (Q-18). Once JF-06 (e) is answered, they add one layered sentence that erasure requests are assessed case by case. They promise nothing absolute about future secondary use (W-15). Retention wording follows Q-40; draft for the PI and the lawyer: "[PLATSHÅLLARE] Dina uppgifter sparas i minst tio år efter att projektet har avslutats. Därefter gallras de enligt Karolinska Institutets regler för bevarande och gallring. Om uppgifterna bedöms ha särskilt värde för framtida forskning kan de i stället bevaras i Karolinska Institutets arkiv." The texts give special attention to 16–17-year-olds and to participants recruited through workplaces. EPL 14 § second paragraph requires that questions of information and consent be given special attention at the ethics review ("vid etikprövningen") where a research person "står i ett beroendeförhållande till forskningshuvudmannen eller en forskare" or "kan antas ha särskilda svårigheter att ta till vara sin rätt" (SRC-LAW-01, EXT). The employer is neither huvudman nor researcher. EPM's guidance applies the same principle to employer–employee relationships (FAQ "Vad ska informationen till forskningspersonerna innehålla?": "Samma princip gäller i situationer mellan arbetsgivare och anställd"; Vägledning 2023 p. 29: "mellan chefer och anställda"; FAQ "Vad är otillbörlig påverkan?": anställda "ska försäkras om att deras situation i … anställning inte påverkas"; SRC-GUIDE-03, EXT). Whether either group falls under the statute's second limb is for JF-05 j. Checked at G2 (draft texts) and G3 (published texts).
- [ ] **T08.** Research statute section, `regelverk-forskning.md`: EPL with SFS 2026:1229, GDPR Art. 89, DSL, OSL 24:8, Arkivlagen, DOS-lagen, lag 2021:600 / HSLF-FS 2021:32, AI Act, DSA Art. 26(3) and 28(2), NIS2 (Cybersäkerhetslagen 2025:1506); PDL, SoL (2025:400), TF, OSL 10 and 12 kap., LOU, lag (2020:914), and högskolelagen as KI's Art. 6(3) basis (SRC-LAW-07, SRC-LAW-13, SRC-LAW-14, SRC-LAW-15, SRC-LAW-16, SRC-LAW-17, SRC-LAW-18, SRC-LAW-19, SRC-LAW-20; none yet VER), with HSL noted as not relied on (SRC-LAW-21); dataskyddslagen 4 kap. 3 §, HSLF-FS 2016:40 as amended by HSLF-FS 2025:57, arkivlagen, arkivförordningen, RA-FS and KI's dokumenthanteringsplan v1.11 (SRC-LAW-03, SRC-LAW-05, SRC-LAW-11, SRC-LAW-25, SRC-LAW-29), lag (2019:504) om ansvar för god forskningssed (SRC-LAW-33), förvaltningslagen 16 § on jäv, which applies to KI as a state authority while kommunallagen 6 kap. 28 § does not (SRC-LAW-31), patientskadelagen for the insurance question (SRC-LAW-32; Q-19), brottsbalken 24 kap. 4 § (nöd) for the emergency-disclosure question (SRC-LAW-30; JF-03), TTPA (SRC-LAW-26), EHDS as a watch item (SRC-LAW-27; none yet VER); it records that no 6 a § exemption is claimed (W-09).
- [ ] **T09.** Study risk file (RSK-nn, ISO 14971-style).
- [ ] **T10.** Safety and enrolment SOP drafts. Breach procedure with the processor → controller step within the deadline set in the DPA annex (Q-27); until set, without undue delay and at most 8 h.
- [ ] **T11.** Copy the Läkemedelsverket reply into `docs/evidence/`.
- [ ] **T12.** System description v2.0 (G4), archive plan (formats, conversion timing, migration, validation, control, and a short section on threats to preservation as input to KI's risk analysis under RA-FS 2009:1 6 kap. 3 §), drafted by G3 as input to KI's preservation strategy (RA-FS 2009:1 3 kap. 1–3 §§; SRC-LAW-25) and final at G4, final review (G7).
- [ ] **T13.** Departures-from-the-application table (RDR-22 point 5), drafted for the PI to sign before G2 and re-check at G4 (REQ-GOV-012).
- [ ] **T14.** `coi-and-ip-memo.md` (phase A): code ownership and licence, the post-project clause, the contracting chain, COI declarations, the Q-03 procurement route (Q-21).
- [ ] **T15.** Repurposed 2026-12-11 (the samråd with Regionarkivet does not apply under KI; OD-2, OD-3 dropped; Q-37): send the KI archive question list (`governance/frågor-till-KI-arkivansvarig.md`, KA-01…KA-14) to KI's arkivansvarig at G0; the answers are recorded in its §4 answer register and, for KA rows that settle a Q row, in the G0 pack §7 (human action).
- **T16.** *Withdrawn 2026-12-11 (owner direction; KI as forskningshuvudman): the informationsredovisning was a Region Stockholm duty. KI's archivist enters preserved research data in KI's arkivredovisning; the PI's signed KI form, the retention map and the schema document are the input if KI asks (SRC-LAW-29).*
- [ ] **T17.** Regulatory watch, before each gate:
  - re-check each watch-list row (traceability-matrix §2.4) by its date and before its gate, and update the row;
  - check the "Revisit if" triggers of every design-basis entry (`regulatory/design-basis-register.md`);
  - list the entries still awaiting the controller's confirmation, and those whose point of no return comes before the next gate;
  - render the method, the register and the owner-direction entries of `progress.md` to PDF/A, validate them with veraPDF and deliver them with the snapshot; the registrator's receipt fills the register's delivery table;
  - record the results in the gate review snapshot (REQ-DOC-005, REQ-DOC-010).

  An entry whose trigger has fired is decided again by a superseding entry.

**Acceptance:** each phase's documents exist with a version header, a history row and EXT/VER statuses, ready for signature; no human field filled in.

**Human:** every signature and submission. The controller owns the DPIA, notices and statement.

### WP20 — Operations during conduct and close-out

- **Goal:** operate the study safely from G3 to decommissioning.
- **Depends on:** G3 (WP05, WP18).
- **Traces:** Implements: REQ-OPS-009, -012, -013, -014; REQ-AUD-004; REQ-DAT-008; REQ-DEV-004. Contributes to: REQ-DAT-006; REQ-OPS-008; REQ-DEV-003 (PI classification rows, T05).

**Tasks**

- [ ] **T01.** Daily dispatch check, weekly deviation review, monthly allocation reconciliation, and quarterly logguppföljning, each with a runbook and evidence record. Also a monthly recruitment-rate check against 22 per month using the CONSORT counter, with a decision rule pre-specified at G4; STOPP and pause rates by phase and arm (REQ-OPS-012); logguppföljning includes systematic sample checks and suspicion-triggered log controls if JF-01 finds care (REQ-OPS-009).
- [ ] **T02.** Runtime per §7.9: Node 26 → 27 only at the pilot→RCT boundary (G4), with re-validation and a CHG record; no major upgrade after G5 except through the emergency security path (§13); if Node 27 cannot be validated before the rct-1.0 freeze, stay on Node 26 with a CHG for its EOL; a database major-version migration or a hosting move also records a readability check and a risk assessment (RA-FS 2009:1 4 kap. 1 and 9 §§, 11 §, 13 § andra stycket; 6 kap. 3 § for a hosting move, which is a new uppdrag, and for a migration that KI's arkivansvarig treats as a driftsättning; SRC-LAW-25) and passes the archive check (§13).
- [ ] **T03.** Summer operator and clinician rota (Q-23) — signed before G5 (target 2027-12-15).
- [ ] **T04.** T1 lock (G6) and final lock (G7). Archive handover in one step to the KI storage that KI's arkivansvarig designates (RDR-18 pt 8; Q-39); deletion at the processor only under KI's decommissioning route (DHP 2.6, 2.7.1; SRC-LAW-29); destruction record and decommissioning. Domain and number continuity per Q-24 (redirect only after the final web capture). The handover README carries the post-project clause (RDR-02).
- [ ] **T05.** Weekly deviation review with PI classification rows, and the monthly offline eligibility audit: exported raw T0 answers checked against the cut-offs outside the system, with findings recorded as deviations (REQ-DEV-003, REQ-DEV-004).
- [ ] **T06.** Web archiving: capture the public study pages (RCT interest page, information pages, accessibility statement, post-close notice) as WARC 1.1 or WACZ 1.1.x at each published change and before the post-close redirect, and each release's participant pages on staging with synthetic tokens; captures go into the archive package (REQ-OPS-013; KI's dokumenthanteringsplan 4.4 "Webbsidor: Bevaras", SRC-LAW-29; WARC/WACZ as the strict default format until KI's arkivansvarig confirms).
- **T07.** *Withdrawn 2026-12-11 (owner direction; KI as forskningshuvudman): pilot avställning rested on ARK 2026/112 rule 7, a Region Stockholm rule. The pilot data stay in the live instance until the final package, unless KI's arkivansvarig asks for an earlier delivery.*
- [ ] **T08.** Incident and outage log (REQ-OPS-014). Write it as a section of the incident runbook, drafted with WP05-T09 before G3, holding the coded kinds and the column description. Entries are never edited, and corrections are new entries. Copy the uptime monitor's outage history into the log each month. Review the log in the weekly deviation review and hand it to the PI with each lock export. Deliver it in the archive package; its class in KI's dokumenthanteringsplan is confirmed by KI's arkivansvarig (RDR-18 pt 11 row 31).

**Acceptance:** each runbook has dated evidence records; locks and handover done by the G6 and G7 dates.

**Human:** production operation, rota, deviation classification by the PI.

## 12. Verification and validation strategy

*Detailed per WP in §11 (especially WP18). In summary:*

- **Tests carry their IDs.** Every REQ has a test whose title includes the REQ ID, or a named inspection, demonstration or analysis record.
- **Invariant tests in CI:** boundary imports, route inventory, tripwire words, terminology, freeze guard, archive-format checks (veraPDF, XML schema, CSV separator and column descriptions).
- **Simulation:** an injectable clock plus a staging time-travel run of the full 12-month journey for at least 160 synthetic participants across all DST dates 2027–2029.
- **Qualification:**
  - OQ on staging before G3 and G5, including the randomisation OQ;
  - the pilot serves as performance qualification of the production configuration for pilot paths only; RCT-only paths are qualified by the staging OQ, the time-travel run and the G5 staging walkthrough (WP18-T08);
  - external pen test and load test before G5.
- **Pilot technical validation report** (G4). Its criteria include fewer than 2 system-caused missed send windows per 100 scheduled sends, no provider request after a withdrawal commit, and a pre-set first-open rate of daily links with a pre-agreed action, plus the progression metrics in WP18-T06.

## 13. Change control

Change classes are Standard, Normal, Kritisk and Kritisk-Studie (`claude-code-playbook.md` §4).

- **Kritisk-Studie triggers (from G2):**
  - participant-facing text, ads or channels (including the ad rule set in RDR-12 pt 9);
  - timing or frequency;
  - instruments, items or windows;
  - eligibility;
  - identity or consent method;
  - arms, strata or crossover;
  - data categories, flows or sub-processors (including AI);
  - the safety routine;
  - retention, archiving, the storage method or the operating arrangement;
  - any function on the study `CLAUDE.md` Non-negotiables or a playbook §3 tripwire (these also need a new row in `intended-purpose-statement.md` §3, a version bump and an RDR).
- **Layers.** Before G2, participant-facing changes are Normal. From G2 to the content freeze of the active phase, they are Kritisk-Studie with a CHG record in `docs/changes/`; while the ethics decision is pending, the CHG records whether the change goes in as a komplettering to the pending application. After the freeze, tripwire T9 and the freeze guard apply as well.
- **Archive check.** With KI as forskningshuvudman (OD-9), a change to the storage method (hosting, backup or SMS provider, a database major-version migration or the archive export format), to records-handling routines, to retention, to the huvudman or to the operating arrangement is not applied before its CHG records KI's arkivansvarig's answer: archive impact yes/no, and whether KI consults Riksarkivet (arkivförordningen 6 §, SRC-LAW-05). A database major-version migration or a hosting move also records a readability check and a risk assessment of its effect on the records (RA-FS 2009:1 4 kap. 1 and 9 §§, 11 §, 13 § andra stycket; 6 kap. 3 § for a hosting move, which is a new uppdrag, and for a migration that KI's arkivansvarig treats as a driftsättning; SRC-LAW-25).
- **Records.** Each such change gets a CHG record under `docs/changes/CHG-nnnn.md`. It holds the class, IDs, risk assessment, and the forskningshuvudman's written "ändringsansökan behövs? ja/nej + skäl", made by the PI under a recorded delegation from the forskningshuvudman's behörig företrädare (REQ-GOV-006; EPM: "Forskningshuvudmannen ansvarar för att bedöma om en ändringsansökan behöver göras", SRC-GUIDE-03, EXT). If the answer is yes, code refuses to activate the release or protocol version until the amendment is recorded and verified (REQ-GOV-005).
- **Applying an amendment to active participants** (RDR-03 §2(d), REQ-SCH-018). Pending rows move to a new release only through the fourth plan change of RDR-03 §2: (d) response-independent migration of pending (unsent) rows to a newly activated release or protocol version. It is applied uniformly to a cohort defined in advance (by sub-study, phase and/or allocation-date range) and cites the CHG id. It records `release_before` and `release_after` on each migrated row and writes one audit row listing the row ids. Sent rows, consumed tokens, submissions and consents keep their original release (REQ-SCH-018). Proposed policy, for the PI to confirm: safety and crisis text → all pending rows; instruments and items → new participants only; timing → new allocations only, unless the CHG says otherwise.
- Emergency security change (Kritisk). When a high or critical advisory has no fix that the normal rules allow, a CHG may add a time-boxed `auditConfig.ignoreGhsas` entry or a package-specific `minimumReleaseAgeExclude` entry in `pnpm-workspace.yaml` (setting names to be confirmed against the pnpm 11 docs). Each entry carries an expiry date that a test enforces, and the next Renovate cycle removes it. A major upgrade forced by security or EOL after G5 is a Kritisk-Studie change, with re-validation (a full OQ and time-travel re-run on staging), a dated CONSORT-EHEALTH 5-iii change note, a release-activation record and the PI's ändringsansökan assessment.
- **Design basis.** A change that settles a regulatory question by practice, robust design, the stricter reading or a lenient practice carries its entry in `regulatory/design-basis-register.md` in the same PR, under that change's class.
  - The entry does not replace the change class, the tripwires or the archive check, and it names the CHG.
  - A later answer that allows less, or a controller request, is recorded as a new entry that supersedes the old one.
  - Entries are never deleted, and they are not edited in substance once adopted (`regulatory/design-basis-method.md` §6).

- **Release notes** are generated from CHG records and carry the CONSORT-EHEALTH 5-iii change notes (REQ-DOC-007).
- **Approvals.** In a solo-owner repository, approvals are recorded in CHG and RDR records, not by CODEOWNERS alone, because a PR author cannot approve their own PR.

## 14. Regulatory documentation programme

| Phase | By gate | Documents |
|---|---|---|
| A | G0 / G2 | Roles and data-flow memo. Sponsor MDR qualification: preliminary position (G1), memo with claims audit (G2). Intended-purpose statement v1.0 approved and signed (G2). System description v1.0 (`system-description/v1.0.md`, tagged; hash on the ethics approval; states that the system is new and reuses journalsystem components — RDR-22). DPA plus study annex draft (processor and sub-processors). RDR-01…22 reviewed. Legal-opinion questions. Läkemedelsverket reply copied into `evidence/`. Every cited source verified. COI and IP memo (`coi-and-ip-memo.md`). Departures-from-the-application table (RDR-22 point 5). RDR approval batch: every RDR whose index row says G2. Roles memo stating KI's archive responsibility and whether KI's intyg om ansvarsfördelning or another agreement with Region Stockholm as medelsförvaltare is needed; KI's written approval of the study system as storage for research data (SRC-GUIDE-24 §6.2; SRC-GUIDE-28); the KI archive question list sent to KI's arkivansvarig (WP19-T15). Legal questions JF-18 and JF-23 added to the G0 list. |
| B | G3 | Intended-purpose statement re-confirmed against pilot-1.0. DPIA residual-risk conclusion ≤ 2027-05-10 (M-DPIA). Controller study-DPIA input pack, mapped to KI's DPIA instructions (Dnr 1-282/2022; SRC-GUIDE-27) (IMY criteria; minors; employees; employer and funder disclosure; keys next to data; inbound text at 46elks; recruitment ads; NIS2 flow-down). Answers for KI's registeranmälan, filed by the PI (WP19-T07). Adult and youth participant privacy notices, following KI's instructions for information to the data subject (SRC-GUIDE-27). `regelverk-forskning.md` (EPL incl. SFS 2026:1229, GDPR Art. 89, DSL, OSL 24:8, Arkivlagen, DOS-lagen, lag 2021:600 / HSLF-FS 2021:32, AI Act, DSA Art. 26(3)/28(2), Cybersäkerhetslagen 2025:1506; PDL, SoL, TF, OSL 10/12 kap., LOU, lag 2020:914, högskolelagen (Art. 6(3)), with HSL noted as not relied on; dataskyddslagen 4 kap. 3 §; HSLF-FS 2016:40 as amended by 2025:57; arkivlagen, arkivförordningen, RA-FS and KI's dokumenthanteringsplan (SRC-LAW-05, SRC-LAW-25, SRC-LAW-29); lag (2019:504) and förvaltningslagen 16 § (SRC-LAW-33, SRC-LAW-31); TTPA (SRC-LAW-26); SRC IDs as in WP19-T08, none yet VER). Content rules (adapted from Egenvård materialguide-sv). Breach procedure (processor → controller within the deadline set in the DPA annex, Q-27). Key management. Runbooks. Safety SOP and enrolment SOP drafts. Content design doc. Validation plan (incl. development method and review evidence). Data management plan in KI's DMPonline (dmp.ki.se; SRC-GUIDE-24 §6), with SND's checklist and the CESSDA guide as general guidance (SRC-GUIDE-25, SRC-GUIDE-32), and codebook spec. Risk file (RSK-nn). Accessibility statement draft. RDR approval batch: every RDR whose index row says G3. KI decision on prospects who never join (Q-17(b)); retention map with its rows of KI's dokumenthanteringsplan (REQ-DAT-015; SRC-LAW-29); archive-format proof export to KI (WP16-T07); archive-plan draft as input to KI's preservation strategy (WP19-T12). |
| C | G4 | System description v2.0. DPIA re-check. Registry text. Pilot validation report. Randomisation plan (randomisation statistician). Unblinding plan (Q-34). SAP hand-off notes (withdrawal-by-arm sensitivity analysis; harms ascertainment). Archive plan final and given to KI (WP19-T12; Q-39); mapping of the remaining record types to KI's dokumenthanteringsplan confirmed by KI's arkivansvarig, with KI decisions for types no row covers (Q-17(b)). Reporting and protocol standards: the RCT protocol follows SPIRIT 2025 (SRC-GUIDE-07) with SPIRIT-C 2026, and the RCT report as a whole follows CONSORT 2025 (SRC-GUIDE-05) with CONSORT-C 2026, including the age-group items 25.1 and 28.1, because participants aged 16–19 are included (stated scope 0–19 years; SRC-GUIDE-14); the non-randomised pilot reports with TREND (SRC-GUIDE-15), not the CONSORT extension for randomised pilot trials; all EXT. CONSORT-EHEALTH items 5-iii and 6a-ii (keyed to CONSORT 2010) are reported under CONSORT 2025 items 13, 24a and 10 (5-iii) and items 14, 13 and 24a (6a-ii) (crosswalk in SRC-GUIDE-05; SRC-GUIDE-06). |
| D | G7 | Archive package manifest. Final regulatory review. Destruction record. Web captures (REQ-OPS-013). Deletion at the processor only under KI's decommissioning route (DHP 2.6, 2.7.1; SRC-LAW-29). The PI's signed KI form "Bevarande eller gallring av forskningsdata" (Q-40). |

## 15. Open questions for the sponsor

Each question has the default this plan assumes until it is answered.

| ID | Question | Default assumed | Needed by |
|---|---|---|---|
| Q-01 | Which sub-studies does each of the three ethics applications cover, and when? | (1) focus group, (2) pilot, (3) RCT plus post-RCT interviews | G0 |
| Q-02 | Who is forskningshuvudman and controller per application? Owner direction 2026-12-11: Karolinska Institutet, confirmed in writing by KI at G0 (answered by KI's authorised representative). Does Region Stockholm, as the medelsförvaltare named in the application (p. 3), have any controller or processor role? Which national provision lays down KI's public task under Art. 6(3) (`study.controller.gdpr_task_basis`)? Who is KI's authorised representative for controller decisions, and which legal entity issues the intended-purpose statement? The statutory test is in whose verksamhet the research is carried out (EPL 2 §; lag (2019:504) 2 §), and research records are allmänna handlingar of the authority in whose service the research is done (RA-FS 1999:1, inledning; arkivlagen 3 §). Is the PI employed by the medelsförvaltare, as Afa's general terms require unless Afa and the medelsförvaltare agree otherwise (SRC-APP-29 §6)? If not, is that agreement in place? (§16.2 lets Afa move a grant to a new medelsförvaltare when the projektledare changes employer.) | KI for every sub-study; task basis högskolelagen 1 kap. 2 § första stycket 2 (SRC-LAW-20), with the ethics approval recorded alongside (prop. 2017/18:298 pp. 48, 54–55, SRC-LAW-20); KI's own policy states that KI is controller for research participants (SRC-GUIDE-26); one instance (RDR-21 pt 11) and no Art. 26 arrangement; Region Stockholm has no controller or processor role and receives no participant data; Afa's funding does not make it a controller (SRC-GUIDE-09, EXT); issuer: KI. Employment (KI's authorised representative with the PI): the PI and study staff carry out the study in KI's employment or under a KI appointment, recorded in the roles memo (P-04); the PI states the employment at G0, and if it is not with the Region, the medelsförvaltare asks Afa for the §6 agreement, which is recorded; Region Stockholm stays medelsförvaltare. If the study is carried out in Region service, JF-15 a answers whether the Region is also forskningshuvudman or controller, and KI's authorised representative takes the result up with the Region and the PI (Q-25 for Afa) | G0 |
| Q-03 | Who is the processor/operator (Klara Psykiatri AB?), what role do its staff have, and what procurement route applies (LOU)? The contracting authority, and so the LOU route, depends on who pays and contracts Klara Psykiatri (Q-22; JF-08). Klara's Intyg om samarbete (SRC-APP-27) states an intention to contribute "relevant klinisk och/eller organisatorisk kompetens" "efter närmare överenskommelse" and an existing collaboration on the technical platform's functions; it is a declaration of intent, not a processor or service agreement. If Klara staff take study roles (for example as study clinicians, Q-08), how are they kept apart from the operator role (JF-02 h; GB-26)? | Klara Psykiatri AB as sole processor; staff hold no study role; Klara's operator role kept contractually and organisationally separate from any study or care role, plaintext access only as far as necessary, the controller's olämplighetsprövning documented (RDR-21 pt 3) | G0 |
| Q-04 | Which hosting and backup providers, and does KI approve the study system as storage for research data (SRC-GUIDE-24 §5, §6.2; SRC-GUIDE-27; SRC-GUIDE-28)? KI's approval also settles whether the processor service counts as procured, bought or provided by KI (Anvisningar 1-143/2025 §2.1; Q-22). Does Anvisningar 1-143/2025 §2.3 apply to the study system? If it does, does KI accept the processor-hosted system as an exception (KI's central solutions, including ITA's server solutions such as PaaS virtual servers, not possible for this study), and who at KI records the reason? What is 46elks's role: a controller in its operator role, as 46elks publicly states, or a processor under a DPA requested from 46elks, and for which data categories, stored inbound bodies included (SRC-GUIDE-29; RDR-21 pt 2; JF-16)? Who signs the 46elks contract (Q-22)? Is there a second SMS provider? An SMS provider comparison is on file as analysis, not as a decision (`evidence/2026-12-11-sms-provider-comparison/README.md`, run wf_835dad01-794). It recommends staying with 46elks if, before the study number is ordered at G0, 46elks signs a contract meeting Art. 28(3) for a dedicated study account or sub-account; the analysis treats a split role as acceptable (controller for LEK traffic data; processor for history, stored inbound bodies, callback data, hot logs and backups), a point it lists as unverified. If 46elks refuses or does not answer, the first fallback to ask KI about is KI's existing SMS Teknik "SMS Connect" arrangement (KI customer number 8337), usable only if KI and SMS Teknik confirm a PUB-avtal, API use from the processor's server, a dedicated number with replies to a URL and EU-only processing. The analysis's condition (a contract before the number is ordered at G0) is earlier than this plan's default (the contract by G3); that gap, whether KI must sign the SMS contract itself, and whether KI's own agreements then come first are for KI's authorised representative with KI procurement; the DPO is consulted. | Swedish IaaS + Swedish/EU Object Lock, approved by KI in writing at G0, with KI recording the reason if Anvisningar 1-143/2025 §2.3 applies; KI hosting if KI does not accept the processor-hosted system (ADR trigger); 46elks's role decided by KI's authorised representative and the contract signed by G3; whatever the role, the §7.8 protections stay (dedicated sub-account, `dontlog=message`, history off or at the shortest period, inbound bodies deleted at 46elks once stored if the API allows it) | G0 / G3 |
| Q-05 | Which recovery-behaviour questionnaire is given to both arms? What role do daily registrations play? | Questionnaire both arms; daily = process/adherence | G2 |
| Q-06 | Exact Swedish versions and licences of ISI, PSS-10, turnover, sickness absence and recovery instruments; recall periods; any register linkage (personnummer)? | Licensed verbatim versions; no personnummer | G2 |
| Q-07 | Eligibility criteria and cut-offs; exclusions (acute risk, ongoing treatment, language); and whether a displayed bare sum is needed at all, or the reviewer sums the displayed raw items from the codebook (RDR-08) | Cut-offs per protocol; acute risk is an eligibility criterion assessed after consent (RDR-12 pt 5); a displayed sum only if the PI decides it is needed, otherwise REQ-ELG-002 is withdrawn | G2 |
| Q-08 | Do clinician feedback and referrals count as hälso- och sjukvård? Which vårdgivare's journal? What are the clinicians' employer and capacity? Does a clinician's acute-risk assessment of a prospect (pre-consent call) or of a participant at eligibility count as care? If feedback or safety contacts are care, HSLF-FS 2016:40 as amended by HSLF-FS 2025:57 would probably require multi-factor authentication for the read page (SRC-LAW-11, EXT; RDR-05 fallback). | Research record; referrals journaled by the clinician's vårdgivare; acute risk in a pre-consent call is handled outside the platform | G2 (opinion) / G3 |
| Q-09 | EPM consent route for 16–17-year-olds (own consent plus maturity; guardian path?); orosanmälan routine owner; the PI's confirmation of the age range; what happens when a participant included at 16–17 turns 18 during follow-up (fresh consent at 18? guardian information or consent?) | Age range (owner direction, 2026-12-10): plan for the approved range of 16–25 years, with 16–17-year-olds included (option C). This is the owner's direction, to be confirmed by the PI for the forskningshuvudman at G0; it is not a PI or sponsor approval. Options considered: A, 18–25 in the pilot and the RCT; B, 18–25 in the pilot and a decision at G4; C, 16–25 as approved. Option A would have removed the maturity assessment, the youth texts, any guardian path and the orosanmälan duty for participants under 18; CONSORT-C and SPIRIT-C (scope 0–19 years) might still have applied to 18–19-year-olds, which the PI would decide from the statement articles (SRC-GUIDE-14, EXT); but it would have departed from the approved application (SRC-APP-10) and narrowed its target group. Own consent; not-mature excluded; SOP covers orosanmälan. Turning 18 during follow-up: whether a participant included at 16–17 needs fresh consent at 18, and what changes for any guardian information or consent, is for the ethics decision. Default: no automatic action. The system already recomputes minor status daily (RDR-13 pt 6); staff get the birthday event in the staff worklist only if the ethics decision requires an action. | G0 (PI confirms the age range) / G2 |
| Q-10 | Is the identity assurance at consent acceptable (oral call + SMS link vs BankID)? Do T2–T4 start pages ask for a typed birth year as an identity check (REQ-ASM-009)? | Oral call + SMS link; birth-year check on T2–T4 (wording approved by the PI and the ethics review) | G2 / G4 |
| Q-11 | Randomisation plan: strata (non-health variables only: self-reported gender, optionally an age band; baseline severity belongs in the SAP as an offline covariate, and any health-based stratum needs a new RDR, a new IPS §3 row and a Kritisk-Studie change), block sizes, `max_t0_to_allocation_days`, and who are the randomisation statistician (unblinded) and the trial statistician (blinded)? | Gender (merged small categories); block sizes set by the randomisation statistician in the randomisation plan, a separate document unavailable to those who enrol participants or confirm eligibility (SPIRIT 2025 item 21b, SRC-GUIDE-07, EXT); size 2 is not used (too predictable in an open trial with unblinded confirmers); 14 days from baseline to allocation, PI to confirm; two different people | G4 |
| Q-12 | Timepoints: (1) which reading of the application is adopted for T2–T4: anchored on randomisation (R) or on the end of the intervention arm's programme ("3, 6 och 12 månader efter avslutad insats", p.4, versus "uppföljningar efter 3, 6 och 12 månader", p.6)? (2) which timepoints does the pilot protocol include? Any beyond T1 ship in pilot-1.0 and are materialised at activation; the ADR's 2027-07-30 kill criterion cannot defer them. (3) windows, `max_resends`, T1b for the wait-list (anchored on the actual crossover start), the maximum crossover postponement, the default send time, estimands after crossover. Hard-stop sensitivity, keeping the 16-day margin before the G7 lock: R anchor → enrolment hard stop 2028-09-30; intervention-end anchor → ≈2028-09-02; own-programme-end anchor for both arms → ≈2028-07-26, or a shortened T4 or an Afa extension. A choice that departs from p.4 goes into the departures table (RDR-22 point 5). | T2–T4 on R; T1 opens the day after programme day 28 (≈R+29; 7–10 d); T2 R+91 ±14; T3 R+182 ±21; T4 R+365 ±30; 2 re-sends; pilot T0 and T1 only | G2 / G4 |
| Q-13 | Feedback calendar; clinician staffing and deputy rota; SLA; pause/stop rules; DMC decision | Days 4, 7, 11, 14, 18, 21, 25, 28; SLA 1/2 working days; no DMC, harms reviewed by PI | G3 |
| Q-14 | Checklist reference day ("idag"/"igår"), send window, token validity, late-registration rule; may checklist items be left unanswered (stored as `not_answered`); daily token validity (reference-day rule plus grace); whether to jitter the default send time within its slot (owner decision) | Decided in co-design and frozen in pilot-1.0; blank items are stored as `not_answered`; no jitter unless the G3 handset checks or the pilot show traffic-pattern blocking | G3 |
| Q-15 | Participant languages (Swedish only, justified?); who publishes the accessibility statement? | Swedish only as an explicit eligibility criterion; the controller publishes; the statement names Digitaliseringsmyndigheten (from 2027-01-01) | G2 |
| Q-16 | Recruitment channels; social-media ad rules (DSA Art. 26(3) and 28(2), SRC-LAW-14, EXT; the controller's own duties); channel codes; incentives (outside the platform); TTPA scope (SRC-LAW-26, SRC-GUIDE-22, EXT); whether paid channels will carry a health-research ad at all; fallback channels | Paid social-media ads target ages 18–25 only, by age and location; they use no health-revealing interest or behaviour segments and no custom or lookalike audiences built from any prospect, participant or health-revealing list. 16–17-year-olds are reached only through workplace and union channels, by self-referral (RDR-12 pt 1). No pixel, Conversions API or offline-conversion upload; ad landing URLs only from the fixed list; a joint-controllership assessment before any audience tool (SRC-GUIDE-11, EXT); DSA Art. 26(3) and 28(2) and their guidance (SRC-LAW-14, SRC-GUIDE-20, SRC-GUIDE-21, EXT); the controller's own account is the advertiser of record, and no politician, party or party-affiliated organisation fronts, pays for or boosts an ad; platform-policy evidence and a zero-spend review before G4 (W-07), never re-running a refused ad from another page; fallback channels and their codes in the RCT application; the statistician is asked whether a meaningful 16–17 share is realistic; ad texts and targeting in the RCT application (G4) | G4 |
| Q-17 | Retention and archive: (a) the Object Lock period and the retention criteria stated in notices and the DPA (rows of KI's dokumenthanteringsplan v1.11 per the RDR-18 retention table; SRC-LAW-29, SRC-LAW-25); (b) KI decisions for the information types no row of the dokumenthanteringsplan covers (a särskilt gallringsbeslut; RA-FS 1999:1 5 and 8 §§), including identifying data of prospects who never join, and the PI's KI form "Bevarande eller gallring av forskningsdata" at project end (DHP 4.4); (c) the preservation formats KI states in its preservation strategy before operation (RA-FS 2009:1 3 kap. 2 §; XML schema or vertical-bar CSV), and any KI delivery instruction; (d) the archive form of electronic consents: a PDF/A rendering at consent time, or at each archive export from the immutable ledger (REQ-DAT-016; JF-21); (e) who executes a type-level gallring (the operator with `studyctl retention apply` within a deadline set in the DPA annex, or KI staff) and which coded fields a type-level gallring leaves | KI's archive. (a) by G2, and before WP05 configures production backups, with criteria-based wording until KI's arkivansvarig confirms the mapping; (b) for prospects, a KI decision before the first prospect is recorded, or the notices give a criterion tied to a study milestone, by G3; the rest by G4; (c) asked at G0 (WP19-T15), pilot types stated by G3, final by G4, the strict `CLAUDE.md` list until then; (d) at each archive export, the consent PDF/A renderer (C16, OD-12) built with its consent-time trigger off unless KI's archive requires it (SRC-LAW-25); (e) the operator within the DPA deadline on KI's recorded decision, the result shown to KI in web-staff (RA-FS 2009:1 1 kap. 10 §) | G0 (format asked) / G2 / G3 / G4 |
| Q-18 | (PI and controller) Which trial registry? Is the pilot registered before its first consent (ICMJE's definition covers single-arm behavioural trials), or is it recorded that pilot results will not be reported as trial results? Data-sharing statement and IPD access; patient and public involvement (PPI) evidence; dissemination of results to participants, and who posts summary results after G7 (CONSORT 2025 items 4 and 8; SPIRIT 2025 items 6, 8, 11 and 32b; SRC-GUIDE-05, SRC-GUIDE-07, SRC-GUIDE-08, SRC-GUIDE-14, EXT) | Register both, the pilot before its first consent, with the gate widened through `sub_study.registry_required`. No open IPD: access on request only after an OSL 24 kap. 8 § assessment, a new ethics approval and a data-transfer agreement; the codebook, protocol and SAP may be shared. PPI evidence from the reference-group and co-design records, kept apart from focus-group research data. The registry text carries the data-sharing statement | G2 (pilot) / G4 (RCT) |
| Q-19 | Research participant insurance under KI's cover with Kammarkollegiet (SRC-GUIDE-30). SPS pays only for personal injury from an accident (a sudden, involuntary event with external force on the body) or from infection, during the insured activity and not in the insured's home, at the level of skadeståndslagen 5 kap. 1, 2 and 5 §§, and only insofar as no other insurance, ordinance or statute pays (villkor 2025 pts 1.2, 2.1, 2.3, 4.1; definitions 5.4, 5.5). Unless otherwise agreed in the försäkringsbekräftelse, it covers school, work or assignment time and direct travel (pt 1.2). Harm not caused by an accident or infection, for example distress, worse sleep or worsened mental health from taking part, is not covered, so KI also states in writing what cover, if any, applies to the harms this study could plausibly cause, or that KI carries the risk itself (JF-11 f). | KI's authorised representative chooses. Recommended default: an SPS samlingsförsäkring that names this study's försökspersoner as a category for the pilot and the RCT 2027–2030, including 16–17-year-olds and remote participation (Kammarkollegiet's example "en samlingsförsäkring för deltagare i en studie under studiens genomförande"; villkor 2025 pt 1.1.1). An enskild försäkring names each insured person (page "Teckna personförsäkringar"), so it would make Kammarkollegiet a recipient of participant identities; if it is chosen, that disclosure goes into the DPIA, the notices and RDR-12. KI confirms the cover in writing before G2. The terms cover only persons permanently resident in Sweden with a Swedish personnummer and never apply in the insured's home, so KI states in writing what cover applies to participation from home and to participants without a Swedish personnummer; the study collects no personnummer (Q-06), so KI and the PI also decide whether residence becomes an eligibility condition or is only stated in the texts (recommended default: stated in the texts, no eligibility change). KI's authorised representative decides, with the PI, whether that cover suffices for the study's risk profile or whether KI carries remaining risks itself (a state authority may not insure on the open market; SRC-GUIDE-30; EPM, SRC-GUIDE-03, EXT). The information texts describe the cover and its limits only as the terms state them and as KI confirms them, and promise nothing beyond them | G2 |
| Q-20 | Funder reporting format and the deadline for the slutrapport (application p.1; Afa's general terms, SRC-APP-29: the projektledare handles all reporting (§12.1), sends a delrapport every year as the beslutsbrev sets out (§12.2) and a slutrapport within 90 days after the project period ends (§12.3; 2030-04-01 if the beslutsbrev keeps the application's period 2027-01-01–2030-01-01, J-12), and answers follow-up surveys (§12.4); results are published open access within 6 months of publication and acknowledge Afa (§14), and Afa may use and publish the results, the del- and slutrapport included (§15); Afa's public pages add that the slutrapport is published in Afa's research archive and that follow-up surveys come two and five years after the project, SRC-GUIDE-31), which the final lock must precede; any results-posting or registration duties under the Afa terms, Vetenskapsrådet or the forskningshuvudman's local rules (W-25) | Aggregate only, n<5 suppression; a §3 or §5 j request from Afa (SRC-APP-29) goes to KI's registrator for a secrecy assessment, never to the system (RDR-18 pts 9–10) | G4 |
| Q-21 | Code ownership and licence towards Klara Psykiatri and the forskningshuvudman (e.g. perpetual licence, source access, open licence such as EUPL-1.2; Afa's public funding page says that tools and methods developed in FoU projects must always be freely available, with a plan for their use and management after the project, SRC-GUIDE-31; the application answers this in its section "Beskrivning hur verktyg/metoder kommer förvaltas efter projektets slut", p.8, SRC-APP-24; Afa's general terms require open-access publication of the projektresultat (§14), let Afa use the results freely (§15; protecting a result needs Afa's exemption from §14) and forbid agreements that hinder publication (§5 i), SRC-APP-29. Whether the study system's code is a tool or project result in Afa's sense, and whether the default licence meets these texts, is for the PI and the owner with KI's authorised representative; the PI decides whether to ask Afa); the owner's legal relationship with Klara Psykiatri AB; COI declarations; the contracting chain (who signs the DPA, sub-processor status of the owner's company); the post-project clause in the licence and handover terms (RDR-02); whether the system description and any notice to Afa disclose the developer's commercial products and the Klara relationship (PI decision) | Owner keeps the code; Klara and the forskningshuvudman get a perpetual licence with source access; COI declared; the licence carries the post-project clause | G0 |
| Q-22 | Owner capacity January–July 2027 and who funds it; funding for two pen tests, an accessibility audit and hosting; who pays and contracts Klara Psykiatri and hosting, given that Region Stockholm is the medelsförvaltare named in the application (p. 3; JF-15); the cost of KI storage for the archive package from 2030 to about 2040 (KI prices central storage at 800 SEK per TB and year from 2027-01-01, SRC-GUIDE-28; Q-39), PDF/A tooling and web capture. Afa's general terms bear on this (SRC-APP-29). The amounts are final and nothing further is paid (§10). The medelsförvaltare gives the project the resources it needs and covers indirect costs Afa does not fund (§4 c, h). Unless the beslutsbrev says otherwise, the funds may be used until 90 days after the project period (about 2030-04-01), and other dispositions need Afa's approval on a written request (§9). Can archive storage after that date be paid from the grant at all? If Klara or another party funds part of the work, is that funding from another grant-giver that the projektledare reports to Afa (§7)? | ≈ 0.8 FTE; costs in the project budget, any reallocation requested in writing from Afa (§9), or borne by Klara, reported to Afa under §7 if the PI and KI's authorised representative judge it funding; storage at KI after the disposition period from KI's own funds (recommended; KI's authorised representative and the PI decide). Recommended defaults for the contracting questions (KI's authorised representative and the PI decide; JF-15): KI signs the DPA as controller; the PI settles the payment route for Klara Psykiatri and hosting through the medelsförvaltare with the Region; the processor holds the 46elks account and contract (RDR-21 pt 10 allows the controller or the processor), under option (b) as a sub-processor with an Art. 28(4) flow-down and KI's prior written authorisation (RDR-21 pt 2), unless KI's authorised representative chooses to sign directly (cf. the SMS provider comparison, analysis only) | G0 |
| Q-23 | Production operator and deputy for 2027–2029, incl. summers and the 07:00–21:45 send window; who holds production access | Named Klara staff, with the owner as deputy, which makes the owner a sub-processor | G0 / G3 |
| Q-24 | Who registers and holds the neutral domain and the 46elks number, and for how long after 2030; can the journalsystem Idura tenant and 46elks account be reused? Should the domain(s) be registered and the number ordered at G0, so that they gain history and can be named in system description v1.0 and the texts? | Registered at G0 by the controller or Klara; kept ≥ 5 years after close, then redirected to a static notice; a dedicated 46elks study account; the post-close redirect only after the final web capture is in the archive package (REQ-OPS-013) | G0 |
| Q-25 | Which departures from the approved application must Afa be told about under Afa's general terms (SRC-APP-29, on file since 2026-12-11): the projektledare follows the approved project plan and budget (§5 c, §9); if the project cannot be run according to the project plan and the departure can affect the results, the medelsförvaltare tells Afa at once, and the medelsförvaltare and the projektledare consult Afa and agree how to handle it (§16.1); failing to report new circumstances, departing from the project plan reported to and approved by Afa, and departing from the budget are grounds for Afa to end its commitment, with repayment (§16.4 c, d, f); rights and obligations are not transferred without Afa's consent (§5 d); the projektledare handles all reporting (§12.1); a separate beslutsbrev, if one exists, prevails (§1; J-12, low priority): every row of the departures table (RDR-22 point 5), including the new system that reuses journalsystem components, and that KI is forskningshuvudman while Region Stockholm stays the medelsförvaltare (JF-13)? Afa's public pages say each delrapport describes whether the project runs to plan and whether research questions have changed (SRC-GUIDE-31). Do system descriptions say the code was implemented by Claude Code sessions under the owner's supervision? How is this stated in the ethics applications? | The PI decides row by row in the table together with the medelsförvaltare, which gives any §16.1 notice, and with KI's authorised representative for the KI row (JF-13 f); letter E states the KI arrangement (K-30; recommended); system descriptions state the new system plainly (RDR-22); AI-assisted development is stated in the validation plan, and in system descriptions only if the PI decides | G2 / G4 |
| Q-26 | Self-managed Swedish IaaS VM, or a managed EU PaaS/DBaaS that Klara could run with less specialist skill (only if it supports RDR-19's role model)? Would off-host key custody (KMS or HSM) lower the DPIA's residual risk enough to avoid an IMY prior consultation? | Self-managed VM with the ported journalsystem chain, approved by KI as storage for research data (Q-04; SRC-GUIDE-24 §6.2); no KI-hosting requirement unless KI sets one | G0 |
| Q-27 | NIS2 (Cybersäkerhetslagen 2025:1506; SRC-LAW-13, EXT) supply-chain and incident requirements passed down by the controller: (a) the supply-chain assessment under Cybersäkerhetslagen 2 kap. 3 § p.4 before the processor, hosting, backup and 46elks are chosen; (b) the incident-notice deadline | Accepted in the DPA annex; the breach deadline is derived from the controller's NIS2 incident procedure (until set: without undue delay, at most 8 h, recommended range 4–8 h; the controller confirms from MCFFS 2026:8 when kännedom arises; KI confirms its own position under Cybersäkerhetslagen and its incident procedure) | G0 (a) / G3 (b) |
| Q-28 | Option-value questions: may an external server use the KI REDCap API (DET or polling, version freeze), with the Region Stockholm/Karolinska REDCap asked only if the PI wants it (letter C)? Can Karolinska Trial Alliance provide randomisation? | Ask now; answers do not block | G4 |
| Q-29 | May clinicians give individual sleep-restriction advice (sleep windows, time-in-bed or bedtime-restriction prescriptions) in study feedback? (RDR-16) | Option 1: no. The feedback SOP and the frozen phrase bank forbid it, the clinicians' feedback delegation references the SOP, and feedback refers back only to the static educational principles. Option 2 needs a new RDR on collecting sleep times, plus changes to the RDR-01 memo, the intended-purpose statement, the information texts, the protocol, the risk file and RDR-11/Q-08 | G2 |
| Q-30 | Withdrawal keywords: (a) should programme SMS carry a second footer keyword (e.g. "PAUS") mapped to `pause_program_sms`, and/or (b) should STOPP be matched exactly, with other messages containing "stopp" going to the review queue and staff recording the withdrawal effective from when it was expressed? Wording needs EPM approval and must keep withdrawal easy (EPL 19 §). (RDR-15, REQ-WDR-002) | (a): a "PAUS" footer keyword for `pause_program_sms`; STOPP stays tolerant and means `leave_study`; both footers fit one GSM-7 segment | G2 |
| Q-31 | Pilot user experience and research question 1 (desirability, usability): interviews only, or also a T1 acceptability item? If an item, it goes into REQ-ASM-007 and INSTRUMENTS.md | Interviews only (the application ties feasibility understanding to the interviews, p.3) | G2 |
| Q-32 | Should a short, arm-neutral adverse-events or negative-experiences item set be given at T1 (and T1b) in both arms? It would be worded about the past 4 weeks, not about "the programme", and contain no self-harm or suicidality items (REQ-SAF-008) | None added. Harms stay clinician-coded records with `ascertainment_source`, and the SAP acknowledges the ascertainment asymmetry | G2 |
| Q-33 | T4 phone follow-up: a reminder only, or collection of specified instruments through a staff entry path that records `mode='phone'` and `entered_by`, with mode exported in the codebook? (RDR-09, REQ-ASM-006) | Reminder only | G4 |
| Q-34 | Unblinding plan: when are arm codes revealed to the trial statistician (at the T1 lock for the primary analysis, or only at the final lock); who is unblinded; what may be disseminated before the final lock? (RDR-18; SPIRIT/CONSORT) | The trial statistician analyses masked A/B labels; arm codes are revealed only at the final lock; no arm-level result is disseminated before it unless the SAP pre-specifies otherwise | G4 |
| Q-35 | Seasonal recruitment: what monthly rate is assumed in summer (retail summer jobs), and does RCT enrolment pause in July? A pause would be a sub-study status change with two-person approval and a CHG record, and would move the hard-stop arithmetic (§6) | A flat ≈22 per month and no pause, for the PI to confirm | G4 |
| Q-36 | Erasure footprint (controller decision, RDR-15): (a) are answer option codes and scores encrypted under the participant's data key, or do pseudonymous coded answers survive erasure (Art. 17(3)(d); EPL 19 § covers use after consent withdrawal, not erasure requests)? (b) is `phone_hmac` kept after erasure, so that REQ-ENR-006 still keeps the person out of the RCT? | (a) Encrypted inside `value_enc`; nothing in SQL needs plaintext codes. (b) Kept only in the side table `identity.phone_block`, which `studyctl erase` overwrites, so an erased pilot participant is no longer blocked | G1 (before the WP04 schema) |
| Q-37 | Not applicable (owner direction 2026-12-11; OD-2, OD-3 dropped): the samråd with Regionarkivet applied only to a Region Stockholm forskningshuvudman. Under KI, a change to storage, records routines, retention, archive format, the huvudman or the operating arrangement passes the archive check (§13), and the archive questions go to KI's arkivansvarig (`governance/frågor-till-KI-arkivansvarig.md`; WP19-T15) | None (not applicable) | — |
| Q-38 | Registration of study-system records under OSL 5 kap. (SRC-LAW-17, EXT), answered by KI's registrator: the project is diariefört, and KI's dokumenthanteringsplan marks Tillbakadragande av samtycke and requests for erasure and registerutdrag for diarieföring (SRC-LAW-29); do the system's append-only ledgers serve as the register for those and for the remaining record types in the retention map, received (submissions, inbound SMS, consents, withdrawals, interest registrations) and dispatched (programme SMS, clinician feedback); when an SMS counts as inkommen (at 46elks or at the study system; JF-18) | Yes, if KI's registrator agrees, with the register extract of REQ-DAT-014 (IPS F-31); otherwise the items the dokumenthanteringsplan marks are diarieförda one by one; the inkommen moment per the JF-18 opinion. If the registrator does not accept the ledgers, REQ-DAT-014 is withdrawn | G3 |
| Q-39 | Custody of the archive package 2030 to about 2040, answered by KI's arkivansvarig: KI states that it has no electronic system for archiving digital research data (SRC-LAW-29), so which KI storage receives the package; its access and protection; a search procedure for OSL and Art. 15 requests without `studyctl`; who carries out and documents gallring at each frist; the cost (Q-22) | One step (RDR-18 pt 8): at G7 the full package goes to the KI storage that KI's arkivansvarig designates, with KI's receipt; KI's archivist records it in KI's arkivredovisning; records with a frist stay with KI until gallring at the frist on KI's decision; any later delivery to Riksarkivet is KI's matter (arkivförordningen 16 a and 17 §§, SRC-LAW-05) | G4 |
| Q-40 | Retention wording and frist start under KI's dokumenthanteringsplan v1.11, process 4.4, and RA-FS 1999:1 6–8 §§ with bilaga 1 B (SRC-LAW-29, SRC-LAW-25), answered by the PI and KI's arkivansvarig: (a) the definition of projektslut for frist purposes (2030-01-01, the final lock, or Afa's approval of the slutrapport); (b) whether the RCT dataset is unique or of lasting value, so that the raw data are kept (bevaras), decided by the PI on KI's form "Bevarande eller gallring av forskningsdata" at the latest at project end (DHP 4.4); (c) any retention terms in the Afa grant and the ethics decisions (JF-20) | (a) 2030-01-01; (b) undecided, so the information texts keep preservation open (draft wording in WP19-T07); (c) no retention period in Afa's agreement and general terms (SRC-APP-28, SRC-APP-29; INT): Afa may follow and examine the project during and after the project period (§3) and see the full project material on request (§5 j), which KI's DHP retention covers, and the slutrapport is due within 90 days after the project period (§12.3), which KI's arkivansvarig and the PI weigh when defining projektslut in (a); funds usable until 90 days after the project period (§9); open access within 6 months (§14); a separate beslutsbrev, if one exists, sets the project period and the delrapport schedule (§8, §12.2) and is unchecked (J-12); Afa's public pages (SRC-GUIDE-31) concern reporting and Afa's own processing | G2 |
| Q-41 | Research use limitation (dataskyddslagen 4 kap. 3 §, SRC-LAW-03, EXT; JF-23): which declared purpose and which Art. 6 and Art. 9 basis carry each measure the study takes concerning a participant (protocol feedback, RDR-05; safety contacts and referrals, RDR-10; a clinician's individual assessment or referral, RDR-11; advice to contact företagshälsovård; an orosanmälan under SoL 19 kap. 1 §); does the SoL duty prevail through dataskyddslagen 1 kap. 6 § | Until the G0 opinion: intervention delivery and safety are declared as purposes separate from research in the Art. 30 input, the DPIA input and the notices; the principle is settled before G2, and the safety SOP states the ground for each measure by G3 | G0 (opinion) / G2 |

## 16. Risk register (summary)

The full study risk file (RSK-nn, ISO 14971-style hazards with design, protective and information controls) is a WP19 deliverable. Top risks:

| ID | Risk | Mitigation |
|---|---|---|
| RSK-01 | The sponsor's memo concludes the intervention is MDSW, changing the authority route and timeline | Preliminary position by G1; memo with claims audit before G2; status file, CI gate and tripwire T19 (RDR-01); neutral route wording (RC-27), and the MDR revision COM(2025) 1023 re-checked at G2, G4 and G5 (W-01) |
| RSK-02 | Baseline remediation and the study build slip past the pilot window | G1 kill criteria; randomisation and the public page deferred past the pilot; no July pilot |
| RSK-03 | A missed or duplicate daily SMS (protocol deviation in a sleep study) | At-most-once dispatch, quiet hours, dead-man switch, time-travel suite (RDR-03) |
| RSK-04 | A send after withdrawal | One withdrawal service; dispatcher re-check; integration tests (RDR-15) |
| RSK-05 | A distress message unseen | Inbound storage, receipt with crisis numbers, complete queue, SLA counts, SOP (RDR-04, RDR-10) |
| RSK-06 | Feature creep across the MDR boundary (scores, reminders, progress, AI) | Tripwires, invariant tests, RDR-before-REQ rule |
| RSK-07 | Allocation leakage | Independent list; grant-based concealment in `alloc.slot` with no app-role SELECT; no slot API; reconciliation by the randomisation statistician (RDR-14) |
| RSK-08 | Primary-outcome design defect reaches the ethics application | RDR-20 before G2 |
| RSK-09 | Legal uncertainty on journal duty, OSL outsourcing, minors, dataskyddslagen 4 kap. 3 § (measures concerning participants) and the HSLF-FS MFA duty if feedback is care | Opinions commissioned at G0 (JF-01, JF-02, JF-04, JF-05, JF-23); JF-01 and the 4 kap. 3 § principle before G2 (Q-41); RDR-05 MFA fallback pre-drafted |
| RSK-10 | 46elks's role (a controller in its operator role, or a processor under a DPA) undecided when the contract is due, or an SMS outage | The role question goes to KI's authorised representative at G0 (Q-04) and to 46elks in letter A, with the contract by G3 (RDR-21 pt 2); the §7.8 protections apply whatever the role; adapter with a second provider; number ported on a switch |
| RSK-11 | Runtime EOL during follow-up | PostgreSQL 18 from the start; one Node 26→27 upgrade at the pilot→RCT boundary (G4, Q4 2027) with re-validation and a CHG record; none after G5 except the emergency path (§13); stay on Node 26 if Node 27 cannot be validated before the rct-1.0 freeze |
| RSK-12 | Unblinding through process data | Blinded outcomes package by allowlist, with a known-arms golden-file test; separate randomisation and trial statisticians; unblinding plan (Q-34) (RDR-18) |
| RSK-13 | Coordinator and clinician capacity | Staffing derived from about 22 per month; worklists; deputy rota; signed summer rota before G5 (WP20-T03); seasonal assumption (Q-35) |
| RSK-14 | Workplace contamination (colleagues in different arms) | Recorded as a protocol limitation; no workplace identifiers collected |
| RSK-15 | Greenfield schedule slip: the pilot system is not ready by early August 2027 | Kill criteria 2027-02-19 / 03-31 / 07-30 (ADR); pilot-minimum scope; randomisation and the public page deferred; DPIA residual-risk conclusion ≤ 2027-05-10, leaving room for an IMY prior consultation of up to 8 + 6 weeks (Art. 36(2)) and a possible suspension |
| RSK-16 | Klara Psykiatri cannot maintain the TypeScript + PostgreSQL stack | Written statement by 2027-01-31; Django variant pre-approved; managed DBaaS option (Q-26) |
| RSK-17 | SMS links distrusted (fraud warnings) or filtered as unknown sender (iOS) | Co-design the vCard contact name and SMS wording; "spara numret" vCard; exact domain and number stated in the information texts and the call script; domains registered and the number ordered at G0; DNSSEC/CAA and no URL shorteners (REQ-PRV-008); a pilot first-open-rate criterion with a pre-set threshold and action (WP18-T06); since 2026-08-01 providers must refrain from transmitting messages when traffic data suggest fraud or misleading (LEK 4 kap. 12 §, 9 kap. 6 a §; SRC-LAW-12, EXT): a block counts as undelivered and is never resent (WP03-T10); handset checks before G3 (WP18-T09); 46elks asked how blocks show in delivery reports |
| RSK-18 | Recycled or shared phone numbers answer the 3-, 6- and 12-month questionnaires | Typed birth-year check on T2–T4 start pages (REQ-ASM-009, if adopted under Q-10); the coordinator confirms the number before each follow-up window and at the T4 contact attempt (REQ-ASM-006); `identity_mismatch` deviations recorded |
| RSK-19 | Erasure versus immutable ledgers and Object Lock | Per-participant data-key destruction on a controller decision with a gallring reference; erasure-footprint table (RDR-15, Q-36); off-host erasure register re-applied on every restore (REQ-OPS-011); backups expire under the documented lock period (RDR-15, RDR-21); residual ciphertext stays personal data at least while any copy of the wrapped key exists (backups, lock dumps, earlier exports), and is anonymous afterwards only if the EDPB anonymity conditions are met (SRC-GUIDE-19, EXT), and the erasure register is checked against lock dumps too |
| RSK-20 | Domain or number lapses after 2030, so old links can be hijacked | Ownership and continuity per Q-24; tokens expire; a static notice page after close |
| RSK-21 | Differential withdrawal by arm. Before T1 the STOPP footer reaches the intervention arm far more often, so missing T1–T4 data may differ by arm | Q-30 (PAUS keyword or exact matching); STOPP and pause rates by phase and arm in the pilot report and the monthly review (REQ-OPS-012); the CONSORT counter separates discontinued intervention from withdrawal; a pre-specified sensitivity analysis in the SAP hand-off (G4) |
| RSK-22 | Recruitment below ≈22 per month, or a late G5, leaves the sample short of 160 at the enrolment hard stop, or pushes the last T4 window past the final lock, or a paid channel is unavailable for a health-research ad, or ads limited to ages 18–25 leave too few 16–17-year-olds | Latest G5 ≈2028-02-15; the escalation decision at G4 entry; a monthly recruitment-rate check with a pre-specified decision rule (REQ-OPS-012); the end-game table (§6); the slutrapport deadline confirmed with Afa (Q-20); fallback channels in the RCT application (Q-16); platform evidence before G4 (W-07) |
| RSK-23 | A bug in a coordinator route exposes answer values or the arm, because database grants separate processes, not staff roles | Capability matrix and route × role tests (WP06); residual risk in the DPIA input and the risk file; optional per-role database roles (WP06) |
| RSK-24 | Not applicable (owner direction 2026-12-11): the utlån rule (RS 2019-0549 §2.8) and its regionfullmäktige decision bind only a Region Stockholm forskningshuvudman. ID kept | Closed. Whether processor storage is technical storage for KI stays in the G0 OSL opinion (JF-02 (iv)). The remaining hosting risk, that KI does not approve the processor-hosted system as storage for research data, is settled at G0 (Q-04; SRC-GUIDE-24 §6.2), with re-planning under the ADR's G0 revisit trigger |
| RSK-25 | KI's answers on the mapping to its dokumenthanteringsplan, the formats or the custody arrive late, or differ from the strict defaults after data exist; an unanswered archive check blocks the change it concerns | The defaults keep every record in open formats and are reversible; the KI archive question list is sent at G0 (WP19-T15) with a response time agreed with KI; archive-format proof export on synthetic data before G3 (WP16-T07); retention map with its rows of the dokumenthanteringsplan (REQ-DAT-015; SRC-LAW-29) |
| RSK-26 | Afa ends its commitment and the medelsförvaltare must repay the grant, because a departure from the approved project plan or budget, or a new circumstance, was not reported or agreed (Afa's general terms §16.1, §16.4 c, d, f and last paragraph, §19; SRC-APP-29) | Departures table signed before G2 and re-checked at G4 (RDR-22 pt 5; REQ-GOV-012); the PI and the medelsförvaltare decide row by row on notice to Afa (Q-25); budget reallocation requested in writing (§9; Q-22); letter E if the PI so decides |

## History

| Date | Version | Change |
|---|---|---|
| 2026-12-09 | 0.1 | Stack-independent sections: scope, roles, regulatory position, study→system mapping, gates G0–G7, change control, documentation programme, open questions, risks |
| 2026-12-10 | 0.2 | §7–§10 for the separate study system (owner decision): architecture, data model and invariants, journeys, reuse and porting |
| 2026-12-10 | 0.3 | §11 work packages WP00–WP20; §2/§4/§6/§14 re-based; Q-21…Q-28, RSK-15…RSK-20; moved to `mammaspappa/study-core` |
| 2026-12-10 | 0.4 | Review batches 1–2 applied: G1 preliminary MDR position; IPS approved at G2 and re-confirmed at G3; two-tier response-independence rule; gates G0–G7 extended (legal opinions, DPIA/IMY milestone, SFS 2026:1229, notices, OSL, ad texts, end-game, rota); key custody, per-service secrets, definer hardening, retention_owner, audit chain mechanism and anchors; outbox state machine §8.4; dedupe keys and assessment links; token open events; statistician split; stratum derivation; deviations; release migration; Traces split into Implements/Contributes; M1 slices; Acceptance for every WP; Q-29…Q-36; RSK-21…RSK-23. Finisher pass: WP19-T06/T07 carry the RDR-10 pt 5 disclosure rules and the RDR-21 pt 11 exclusion route, checked at G2/G3; feedback `compose_key` (WP11-T01, I-06); export-grants catalogue test (WP16-T01); G5 latest date aligned with the recruitment arithmetic; end-game owner for the last T4 window |
| 2026-12-10 | 0.5 | Round 3: owner direction on the age range (Q-09); SFS 2026:1229 transitional rule from the primary text; Region Stockholm archive rules (samråd, retention map, formats, registration, utlån, custody); regulatory horizon scan and primary-source fetch notes; per-controller task basis; Q-37…Q-41; RSK-24, RSK-25; WP01-T09, WP02-T11, WP03-T10, WP16-T09, -T10, WP18-T09, -T10, WP19-T15…T17, WP20-T06, -T07 |
| 2026-12-10 | 0.6 | Citation check round 4 against the primary texts (`verification/source-verification-checklist.md`; PRIM counts as unverified, §4 pt 7): EPL 14 § qualifiers (§4 pt 6 summary, WP19-T07); G3 EPL 34–35 §§ in force today and 35 a § from 2027-07-01; §7 OSL outsourcing with the olämplighet limb and lag (2020:914) 4 §; WP03-T10 and RSK-17 name the LEK 4 kap. 12 § duty-holder; WP15-T05 Art. 17(3)(d) wording; WP19-T05 cybersäkerhet duties; §13 ändringsansökan assessment by the forskningshuvudman under a recorded delegation; phase C CONSORT-C for the whole RCT report and the CONSORT-EHEALTH crosswalk; Q-02 ethics approval alongside the task basis (prop. 2017/18:298 pp. 54–55); Q-09 option A and the CONSORT-C/SPIRIT-C scope; Q-11 block sizes in the randomisation plan; Q-22 RS §1.1; Q-36 EPL 19 § not an erasure exception; RSK-19 residual ciphertext |
| 2026-12-10 | 0.7 | CONSORT-EHEALTH check (SRC-GUIDE-06 now PRIM, `verification/source-verification-checklist.md` v0.2; PRIM counts as unverified, §4 pt 7): §7.9 patch updates logged by date and tag in the deploy log (REQ-OPS-005) for 5-iii; WP16-T02: the blinded package names the age in whole years at the first research consent, the process package lists withdrawal and pause events (RDR-15 pt 4), and the codebook describes every process variable (6a-ii, 17a-i); REQ-OPS-014 (incident and outage log) implemented by WP20 (new T08), with WP05 contributing |
| 2026-12-10 | 0.8 | Owner directions of 2026-12-10 (stricter reading by design; document the design basis): §4 pt 8, the design basis method and register (`regulatory/design-basis-method.md`, `regulatory/design-basis-register.md`); §13 design-basis bullet; WP00-T11 and REQ-DOC-010 in WP00 Traces |
| 2026-12-10 | 0.8 | Review of the design basis method before first use, still a draft. §4 pt 8 states who decides: the developer proposes, the owner adopts for the build, and the controller-side role confirms before production. §6: the snapshot checks the revisit triggers and open confirmations, and the method and register go to the controller as PDF/A; G3 and G5 require confirmed DBR entries. §13: the entry does not replace change control, and a relaxation is a superseding entry. WP19-T17 checks the DBR revisit triggers. WP00-T11 covers the revised guard. |
| 2026-12-10 | 0.9 | Design basis method v0.2. §3: the authorised representative, arkivansvarig, registrator, issuer and PI confirm design-basis entries for their frameworks. §4 pt 8 and §6: the method, the register and the owner's directions go to the controller as PDF/A, and the snapshot lists points of no return. G0: no legal opinion for JF sub-questions that a confirmed entry closes. G5: entries whose point of no return is the pilot archive delivery are confirmed first. WP19: Contributes to REQ-DOC-010; T17 renders, validates and delivers the PDF/A. WP00-T11: the guard's checks restated. |
| 2026-12-11 | 0.10 | KI re-base (owner direction 2026-12-11, "Karolinska Institutet is forskningshuvudman"; sources filed 2026-12-11). Region Stockholm's archive regime removed (BG-plan 3.0, ARK 2026/112, ARK 2026/92, RS 2019-0549: samråd and tillstyrkan, gallringsframställan, informationsredovisning, utlån, pilot avställning); Region Stockholm kept as medelsförvaltare (§3). KI's dokumenthanteringsplan v1.11 (SRC-LAW-29) and RA-FS (SRC-LAW-25) apply instead: §4 pt 6; §6 G0, G2, M-DPIA, G3, G4, G5 and G7; the samråd paragraph becomes the archive points (ARCHIVE_POINTS); §13 archive check under KI (OD-9); §14 phases A–D; §9.14. KI items from filed sources: KI's approval of the study system as storage for research data at G0 (SRC-GUIDE-24, SRC-GUIDE-28); registeranmälan by the PI and KI's DPIA and information instructions (SRC-GUIDE-27); the DMP in KI's DMPonline; Kammarkollegiet's SPS terms for Q-19 (SRC-GUIDE-30). 46elks: its public controller position recorded and its role made a question for KI's authorised representative, the plan's protections kept (SRC-GUIDE-29; §3, §7.8, §10.3, G3, WP03 Human, Q-04, RSK-10). Afa's public pages for grant holders (SRC-GUIDE-31; Q-20, Q-21, Q-25); statutes filed 2026-12-11 in WP19-T08 (SRC-LAW-30 to SRC-LAW-33). §8 and WP07-T01: reglemente_ref and art26_ref nullable, no schema change. Tasks: WP01-T09, WP02-T11, WP10-T04, WP16-T06, -T07, WP18-T10, WP19-T05…T08, -T12, -T15 (repurposed), -T16 (withdrawn), WP20-T02, -T04, -T06, -T07 (withdrawn), -T08. Q-02, Q-03, Q-04, Q-17, Q-19…Q-22, Q-25…Q-28, Q-37 (not applicable), Q-38, Q-39, Q-40; RSK-10, RSK-24 (not applicable), RSK-25 (re-scoped) |
| 2026-12-11 | 0.11 | KI re-base review (consistency review of the re-base). Afa's signed agreement and general terms (SRC-APP-28, SRC-APP-29) and Klara's statement (SRC-APP-27) are on file: §3 medelsförvaltare and PI rows state the duties under the terms (§4, §5 f, §6, §12.1, §14, §16.1) and the recommended contracting defaults (JF-15); §4 pt 6 and a new §5 row route an Afa request for project material (§3, §5 j) to KI's registrator; Q-20, Q-22, Q-25 and Q-40 (c) rest on the terms instead of "UNVERIFIED"; RSK-26 (Afa ends its commitment). Q-02: the statutory test (whose verksamhet) and the PI's employment (Afa terms §6). Q-03: Klara's statement is a declaration of intent. Q-04: KI's storage rules (Anvisningar 1-143/2025 §2.1, §2.3) and the SMS provider comparison cited as analysis only. Q-19: what SPS covers (accident or infection only; not in the home), a samlingsförsäkring naming försökspersoner as the recommended instrument, and KI's decision on remaining risk. G0: arkivlagen 12 § and 15 §. G2: the insurance limits. §7.8 and §10.3: 46elks's DPA statement with its condition, and six months as the worst case until letter A. Archive points: DHP Läsanvisningar and RA-FS 1999:1 7 § wording. WP02-T02 and §13: RA-FS 2009:1 pinpoints for migrations and hosting moves. WP19-T15: KA-01…KA-14 and the KI list's answer register. No approval, VER, ethics, registry or signature field touched |
