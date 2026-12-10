# Intended-purpose statement — study system for Afa Dnr 20260248

**Version:** 0.1 (DRAFT; to be reviewed by the PI and the operator before G2. The sponsor's MDR qualification memo (RDR-01) must be signed first or in parallel.)
**Date:** 2026-12-10
**System:** the study system described in `implementation-plan.md` §7 (working name "Study Core"), release tags vX.Y.Z
**Binds to:** RDR-01, RDR-02, RDR-03 … RDR-22; `adr/2026-12-10-study-system-architecture.md`
**Legal sources:** MDR (EU) 2017/745 Art. 2(1), 2(12) (EXT); MDCG 2019-11 rev.1 (EXT); Läkemedelsverket's reply to the donor platform's guidance request (INT). All citations must be verified before this statement is approved (WP19-T01).

## 1. Intended purpose

The study system is software for **delivering, storing and auditing study data** in the research studies under Afa Försäkring Dnr 20260248 (pilot and RCT), on behalf of the forskningshuvudman. It does the following:

1. Sends text messages that the research protocol fixes in advance, and messages that a named staff member writes and sends by deliberate action.
2. Shows participants study information, consent forms, a daily registration form and questionnaires, all written and approved by the research team and frozen per release. It records their answers.
3. Lets the research team read individual participants' raw answers and messages, record their own decisions (eligibility, safety contacts, referrals, withdrawals), and export pseudonymised data for analysis outside the system.
4. Executes an allocation list that an independent statistician generated, and keeps an immutable audit trail.

The answers below follow Läkemedelsverket's guidance on what an intended purpose should answer (SRC-GUIDE-02 #3):

| Question | Answer |
|---|---|
| **For what?** | Delivery, storage, display to named staff, and export of study data under an approved research protocol. |
| **On whom?** | Research participants aged 16–25 who have consented to a study approved by Etikprövningsmyndigheten. |
| **By whom?** | Research staff appointed by the PI, each with an individual account and MFA, acting under the protocol and their own professional responsibility. |
| **How?** | Text messages with single-use links; web pages that need no login for participants; a staff web for the team; a CLI for import and export. |
| **In which situations?** | Only during an approved sub-study, inside the gates recorded in the system (ethics approval in force, trial registration for the RCT). |
| **Which limitations?** | See §2. |

## 2. What the system does not do

- It does not diagnose, prevent, monitor, predict, prognose, treat or alleviate any disease, injury or condition. It provides no information intended for such purposes.
- It does not interpret answers. It computes no score, total, subscale, trend, label or threshold for any study instrument and shows none to anyone. The single exception is a bare mechanical sum shown only to the eligibility reviewer when the protocol has an instrument cut-off (RDR-08). Even then it has no label and no comparison.
- It sends nothing whose sending, timing or content depends on what or whether a participant answered. The only exceptions are content-independent acknowledgements: the STOPP confirmation and, if approved, one static receipt to an inbound SMS (RDR-03, RDR-04, RDR-09).
- It shows participants no aggregate of their own data (no counts, percentages, streaks or progress). Position text such as "Dag 5 av 28" is not an aggregate (RDR-06).
- It does not monitor participants. It guarantees that a named human sees every incoming item, ordered by time only. It flags, ranks and colours nothing by content (RDR-10).
- It does not compute sleep efficiency, sleep windows or any personalised health parameter, and it collects no clock times (RDR-16).
- It uses no artificial intelligence (RDR-07).
- It is not a patient record. Clinical assessments and referrals are documented in a care provider's own journal (RDR-11).
- It is not for emergencies. Every participant page and the inbound receipt carry crisis information (112, 1177, Självmordslinjen 90101, to be verified).

## 3. MDCG 2019-11 rev.1 walk-through per function

The steps follow the rev.1 decision procedure: software? → beyond storage, archival, communication or simple search? → for the benefit of individual patients? → medical purpose? The step texts are EXT and must be verified.

| Function | Step 3: an action beyond storage, archival, communication or simple search? | Conclusion | RDR |
|---|---|---|---|
| Protocol-scheduled SMS (daily, assessment invitations, crossover) | No. Messages prepared in advance are sent on a calendar fixed at activation. Time arithmetic concerns delivery, not health. | Communication | RDR-03 |
| Login-free pages and answer storage | No. Frozen content is displayed and answers are stored. | Storage / communication | RDR-06 |
| Personal-goal echo | No. A label the participant chose is displayed; it is never evaluated. | Communication | RDR-17 |
| Clinician feedback (click-to-send, read link) | No. Human-authored text is transmitted. The worklist is the protocol calendar. | Communication | RDR-05 |
| Inbound storage and receipt | No. The message is stored; the receipt is a static acknowledgement. | Storage / communication | RDR-04 |
| Review queue | No. Raw items are listed by time, with no content-based ordering. | Simple search | RDR-10 |
| Eligibility bare sum (reviewer only, only if there is a cut-off) | Arithmetic on answers, with no interpretation. Classed as a calculator aid for a human research decision, not care. | Assessed: no medical purpose; minimised | RDR-08 |
| Allocation | Executes a sponsor-generated list on demographic strata; no health data. | Administration | RDR-14 |
| Export, locks, archive | Raw data with day offsets; analysis happens outside the system. | Storage / archival | RDR-18 |
| Withdrawal and STOPP | Stops delivery. | Communication / administration | RDR-15 |

## 4. Limit of this statement

The system is built for one sponsor's intervention, so it cannot rely on being a neutral, general-purpose tool. Läkemedelsverket notes that context can qualify a data-collection tool (SRC-GUIDE-02 #3). This statement therefore holds together with the sponsor's qualification of the intervention (RDR-01). If the sponsor concludes that the intervention is medical-device software, this system is very likely part of the investigational device, and the plan's stop condition applies (RC-27).

## 5. Change control

Any new function, or any change to a function in §3, needs:

- a new row in §3;
- a version bump with a history row;
- an RDR;
- a Kritisk-Studie change record with the PI's ändringsansökan assessment (implementation plan §13).

## 6. History

| Date | Version | Change |
|---|---|---|
| 2026-12-10 | 0.1 | First draft, after the owner's architecture decision |
