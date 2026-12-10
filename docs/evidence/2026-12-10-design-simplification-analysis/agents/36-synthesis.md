# synthesis

- Workflow run: wf_49e893ec-6e7
- Phase: Synthesis
- Agent ID: a1b3ae86ed85af722
- Tools used: Bash, StructuredOutput, Write
- Content: the agent's returned result, verbatim (raw JSON beside this file).

## counts

### itemRowsTotal

641

### byProposal

#### keep

189

#### simplify

196

#### assume-default

57

#### robust-design

54

#### confirm-fact

43

#### huvudman-decision

24

#### legal-opinion

1

#### cut

32

#### defer

45

### byField

#### F01

##### keep

8

##### simplify

17

##### assume-default

9

##### robust-design

3

##### confirm-fact

6

##### huvudman-decision

3

##### legal-opinion

0

##### cut

4

##### defer

4

##### total

54

#### F02

##### keep

19

##### simplify

17

##### assume-default

9

##### robust-design

2

##### confirm-fact

1

##### huvudman-decision

2

##### legal-opinion

0

##### cut

1

##### defer

6

##### total

57

#### F03

##### keep

12

##### simplify

16

##### assume-default

6

##### robust-design

5

##### confirm-fact

3

##### huvudman-decision

2

##### legal-opinion

0

##### cut

1

##### defer

9

##### total

54

#### F04

##### keep

17

##### simplify

11

##### assume-default

8

##### robust-design

4

##### confirm-fact

4

##### huvudman-decision

3

##### legal-opinion

1

##### cut

2

##### defer

3

##### total

53

#### F05

##### keep

23

##### simplify

15

##### assume-default

0

##### robust-design

4

##### confirm-fact

1

##### huvudman-decision

2

##### legal-opinion

0

##### cut

1

##### defer

5

##### total

51

#### F06

##### keep

12

##### simplify

15

##### assume-default

2

##### robust-design

7

##### confirm-fact

4

##### huvudman-decision

3

##### legal-opinion

0

##### cut

5

##### defer

4

##### total

52

#### F07

##### keep

27

##### simplify

19

##### assume-default

8

##### robust-design

6

##### confirm-fact

6

##### huvudman-decision

0

##### legal-opinion

0

##### cut

3

##### defer

3

##### total

72

#### F08

##### keep

16

##### simplify

18

##### assume-default

1

##### robust-design

9

##### confirm-fact

2

##### huvudman-decision

4

##### legal-opinion

0

##### cut

1

##### defer

1

##### total

52

#### F09

##### keep

19

##### simplify

14

##### assume-default

6

##### robust-design

6

##### confirm-fact

3

##### huvudman-decision

2

##### legal-opinion

0

##### cut

3

##### defer

4

##### total

57

#### F10

##### keep

13

##### simplify

21

##### assume-default

5

##### robust-design

5

##### confirm-fact

8

##### huvudman-decision

3

##### legal-opinion

0

##### cut

4

##### defer

3

##### total

62

#### F11

##### keep

23

##### simplify

33

##### assume-default

3

##### robust-design

3

##### confirm-fact

5

##### huvudman-decision

0

##### legal-opinion

0

##### cut

7

##### defer

3

##### total

77

### deduplicated

#### legalOpinion

1

#### huvudmanDecisions

15

#### confirmFacts

36

#### assumptions

47

#### robustDesignChoices

40

#### ownerDecisions

8

### openQuestionsQ01toQ41

#### decisionNeeded

8

#### oneLineFact

12

#### closedByDefaultRobustDeferCutKeep

21

### legalQuestionsJF01toJF23

#### leaveLegalOrder

22

#### remainingLegalOpinion

1

#### conditionalEscalationsOnly

4

## effortSavedTotal

Roughly 230–360 person-days (PD) saved over 2027–2029. This figure counts each saving once and already subtracts about 15–25 PD of work added to fix gaps. It breaks down as about 55–85 developer days, 85–140 documentation, verification and sign-off days, 45–75 legal, DPO and jurist days (about 25–45 of them external lawyer days, indicatively 250–450 kSEK), and 45–60 operations, coordinator and clinician days. A further 30–50 PD is saved only if certain answers come back: no paid ads, no displayed eligibility sum, reminder option B, Regionarkivet accepting no per-participant PDF/A, and the acute-risk default. Method: each field's own net estimate (or its item sum), with overlaps between fields removed and conditional savings kept apart. These are analyst judgements: plan on the low end and expect ±50 % on single items.

## legalOpinionItems

- JF-01 core (a)(b)(e)(f)(h) and the care part of Q-08: are protocol feedback and the routine review of answers and inbound SMS hälso- och sjukvård? Step 1: ask the PI whether the same huvudman has a precedent. Step 2: one narrowed question to the huvudman's OWN legal function, answered before the G2 texts. Pay for outside counsel only if that function declines or answers 'care'. It stays a legal question because no practice covers research-only clinician feedback, and a wrong default would force MFA on every login-free participant page (HSLF-FS 2016:40 3 kap. 15 § 2, 16 §, 4 kap. 11 §) and the journaling of about 1,440 feedback texts. Escalation only in named branches: JF-04 (KI legal office finds no coverage), JF-23 (controller cannot choose a route), JF-16(c) (46elks refuses, deletion is impossible, and the controller still wants 46elks), JF-02 h (Klara cannot keep operator and study staff separate).

## huvudmanDecisions

- Q-02 / JF-15(a)(b) / BG-plan 3.0 §5: three separate answers via the KI–Region joint routine — huvudmän per application, controller(s) per sub-study, archive-responsible authority. Default: one controller, one recruiting huvudman, archive clause signed in January.
- Q-22: one-page cost table saying who pays (development, hosting and backup, one external pen test, WCAG review, legal, archive, insurance, ads, post-2030). Default: Klara contributes development and operations in kind; the huvudman's in-house legal and DPO are used.
- JF-23 / Q-41: purpose and Art. 6/9 route for feedback and non-emergency measures. Default: copy the controller's existing wording; otherwise route B (6(1)(e) + 9(2)(g) via dataskyddslagen 3 kap. 3 § p.3), decided with JF-01 before the G2 texts.
- JF-02 (i)(ii)(iv), c–g: the controller's own OSL 10 kap. 2 a § assessment as a DPIA section (eSam checklist). Default: covered; the backup provider holds only encrypted data and sees nothing readable.
- JF-16 / RDR-21 pt 2: 46elks sign-or-switch rule in the G0 roles memo. (a) sign Art. 28 terms, (b) LEK operator for transmission only if delete-after-store is verified, (c) otherwise switch, preferably to the controller's own SMS service.
- Q-07: eligibility criteria and cut-offs; no displayed sum if cut-offs are ISI only; acute risk judged by a delegated clinician from what is known, calling when needed.
- Q-05 / RDR-20: primary outcome measurable in both arms (recovery-behaviour questionnaire), plus a departures row.
- Q-29 / RDR-16: option 1 — no individual sleep-window or time-in-bed advice, plus a monthly PI sample.
- Q-30: withdrawal keywords. Default (from the SMS field F08): no per-SMS footer and no PAUS; STOPP always recognised and advertised; the withdrawal page offers 'pausa' or 'avsluta'. The data-protection field (F02) prefers STOPP plus PAUS in the footer.
- RDR-09 / REQ-ASM-006 / F-13: reminder model. Default option B: two reminders per timepoint to everyone in both arms, sent regardless of response. Decide before IPS v1.0 (G2).
- RDR-04 / RDR-03 pt 4: receipt and STOPP confirmation (with crisis numbers) sent immediately even outside the send window, valid for 15 minutes.
- RDR-11: where the study clinician's own note of a safety call is kept. Default: the employer's journal if acting as care staff, otherwise a huvudman research safety file outside the system.
- RDR-03 pt 2(c) / F-19: meaning of a crossover safety hold. Default: a capped 'postpone to date D' plus clinician-initiated discontinuation — not pause_program_sms. Decide by the rct-1.0 freeze.
- RSK-18 / REQ-ASM-009 / Q-10: at least one control against reassigned phone numbers in rct-1.0. Default: F-26 birth-year check plus confirmation on signal (G4).
- RDR-12 pt 9 / Q-16 (only if paid ads run): ad target age. Default 18–25, targeting by age and location only; decide by 2027-11-01.

## confirmFacts

36

## topCuts

- Legal order: 22 of the 23 JF questions leave the paid legal order; only the JF-01 core goes to the huvudman's own legal function — ≈25–50 legal/DPO days (≈25–45 external lawyer days)
- Source verification: named-human VER only for sources cited in signed instruments, participant texts and code gates (REQ-DOC-005, RDR rule 4, G0 criterion 8) — ≈20–23 jurist/DPO days; removes the G0 and G2 blockers
- Operations: no evening on-call, no 21:45 page, no daily dated records; instead a push dead-man alarm to two phones, a 5-minute morning check and one count-only failure alarm — ≈15–30 PD
- Use the controller's own templates for DPIA, DPA, Art. 30 register, notices, DMP and breach documents instead of bespoke ones — ≈8–14 PD
- Conduct routines: event-triggered allocation reconciliation plus one monthly conduct record instead of five cadences — ≈6–10 PD
- Archive formats: pipe-CSV plus UTF-8 text; no in-app PDF/A level a, no XML schema, veraPDF out of CI; drop lock dumps (archive-checked CHG) — ≈6–10 developer days
- Watch list from 30 rows to 4 active plus 3 conditional, re-checked at G2, G3, G4 and annually — ≈6–8 PD
- Per-person data keys and crypto-shredding replaced by a single KEK, one participant-scoped overwrite path and a destruction register — ≈5–8 PD (owner decision: RDR-15 and the key-custody ADR)
- Phone-number re-confirmation before every follow-up window (≈480 calls) replaced by checks on signal plus the F-26 birth-year check in the RCT — ≈4–8 coordinator days
- One external pen test before G3 instead of two, and a recorded own WCAG review instead of an external audit — ≈5–9 consultant and owner days plus the audit fee

## notes

FILES NOT WRITTEN. The Write tool refused to let this subagent write report files ('Subagents should return findings as text, not write report files'). I did not write them another way, so nothing new exists under /tmp/claude-0/s/347011750638/scratchpad/design-analysis/ except my count scripts in synth/. The full text of the three requested documents is below. The orchestrator should save each one verbatim to:
- /tmp/claude-0/s/347011750638/scratchpad/design-analysis/report.md
- /tmp/claude-0/s/347011750638/scratchpad/design-analysis/frågor-till-PI.md
- /tmp/claude-0/s/347011750638/scratchpad/design-analysis/README.md

How the counts were made: parsed from the eleven final field tables in fields/*.md. The parser and its outputs are /tmp/claude-0/s/347011750638/scratchpad/design-analysis/synth/count.py, rows.json and rows_full.json. Completeness check: all of JF-01…JF-23 appear in the JF table, and all of Q-01…Q-41 appear in the Q status table.

Key conflicts the owner must settle (details in §i of the report):
- Default huvudman. The practice dossier says Region (it administers the funds); F10 reads the KI–Region guidance as pointing to KI.
- Q-30 footer. F02 wants a PAUS footer; F08 wants no footer.
- Reminder model. F06 recommends option B; F05 and F08 keep coordinator-confirmed reminders.
- REQ-GOV-011. F05/F11 keep function flags; F10 compiles functions into the release. Recommendation: keep flags.
- Key-file export. F06 cuts it; F02 keeps it. Recommendation: keep it as a profile of the archive export.
- PDF/A. Recommendation: one PDF/A rendering per content release.
- Order of the samråd package. Rows A, C, H, I and M must be settled before the G0 request.

========== FILE: report.md ==========
# Design simplification analysis, 2026-12-10 (read-only; nothing in the plan has been changed)

This is the study system for Afa Försäkring Dnr 20260248. The report pulls together eleven field analyses (F01–F11) of the plan set in /home/user/study-core/docs/. Each field went through the same steps: practice dossier, analyst, challenger with two lenses, reconciler. The final field tables are in fields/.

Items are cited by plan ID (Q-, JF-, RDR-, REQ-, WP-, RSK-, W-, G-), not by line number, because another workflow is editing some plan files at the same time. Nothing here is a VER, an approval, a gate record or a decision. Proposals that touch a CLAUDE.md non-negotiable are marked **owner decision needed**.

## (a) Answer to the owner in ten lines

1. The eleven fields contain 641 item rows. Of these, 573 (89 %) close without anyone having to answer anything: 189 keep, 196 simplify, 57 assume-default, 54 robust-design, 45 defer, 32 cut.
2. After removing duplicates, the remaining 68 rows come down to 1 legal opinion, 15 huvudman decisions and 36 one-line facts. These fit into one meeting with the PI (with the DPO, archive and procurement where needed), five bundled e-mails and letter A to 46elks.
3. JF-01…JF-23 hold about 150 sub-questions. 22 of the 23 leave the paid legal order. They are answered by texts already on file (EPM, EPL, OSL, TF, SoL, prop. 2017/18:298 and 2022/23:97, MCFFS, BG-plan 3.0, ARK 2026/92 and 2026/112, Digg), by the body that decides anyway (Regionarkivet, registrator, insurer, Afa, 46elks), or by a design that works under every answer.
4. Only the JF-01 core remains a legal question. It goes first to the huvudman's own legal function; outside counsel is needed only if that function declines or answers 'care'. Four questions escalate only in named branches: JF-04 (KI legal office finds no coverage), JF-23 (controller cannot choose), JF-16(c) (46elks refuses and deletion is impossible) and JF-02 h (Klara cannot separate staff).
5. Of the 41 open questions Q-01…Q-41, 21 close by default, robust design, defer, cut or keep, and 12 are one-line facts. Eight need a decision: Q-02, Q-05, Q-07, Q-08 (via JF-01), Q-22, Q-29, Q-30 and Q-41.
6. Effort saved (indicative): about 230–360 person-days (PD) over 2027–2029. Each saving is counted once and about 15–25 PD of gap fixes is already subtracted. Another 30–50 PD depends on answers. The total splits into about 55–85 developer days, 85–140 documentation, verification and sign-off days, 45–75 legal, DPO and jurist days (about 25–45 of them external lawyer days) and 45–60 operations, coordinator and clinician days. For scale, the owner has about 115 developer days in January–July 2027 (Q-22).
7. Method: I took each reconciler's own net estimate, or summed its items where none was stated. I removed the overlaps listed in §(i), counting each cut once in the field that owns it, kept conditional savings apart and subtracted the gap fixes. These are analyst judgements: plan on the low end and expect ±50 % on single items.
8. What genuinely remains is three questions. Who are the huvudmän, the controller and the archive authority (Q-02)? Who pays for what the budget lacks (Q-22)? Is feedback research or care (JF-01, decided with the JF-23 route)? Everything else is ordinary protocol choices for the PI.
9. Not negotiable (§g):
   - ethics, registry and amendment gates in code;
   - consent, withdrawal and safety routines;
   - concealed allocation;
   - response-independent sending;
   - no interpretation and no AI;
   - the hash-chained audit;
   - DPIA, Art. 13 notices and Art. 28 contracts;
   - under a Region huvudman, samråd and tillstyrkan before any study record exists.
10. No proposal breaks a non-negotiable; eight touch one and are marked as owner decisions (§f). The largest risks are a late 'care' answer to JF-01, a late 'utlån' answer to JF-17 and a 46elks refusal after G2. Each has a dated early question in §(j).

## (b) Counts

### By proposal and field (item rows in the final field tables)

| Field | keep | simplify | assume | robust | confirm | huvudman | legal | cut | defer | rows |
|---|---|---|---|---|---|---|---|---|---|---|
| F01 Ethics, consent, minors | 8 | 17 | 9 | 3 | 6 | 3 | 0 | 4 | 4 | 54 |
| F02 Data protection | 19 | 17 | 9 | 2 | 1 | 2 | 0 | 1 | 6 | 57 |
| F03 Secrecy, records, archives | 12 | 16 | 6 | 5 | 3 | 2 | 0 | 1 | 9 | 54 |
| F04 Care boundary, safety | 17 | 11 | 8 | 4 | 4 | 3 | 1 | 2 | 3 | 53 |
| F05 MDR, intended purpose | 23 | 15 | 0 | 4 | 1 | 2 | 0 | 1 | 5 | 51 |
| F06 Trial methodology, reporting | 12 | 15 | 2 | 7 | 4 | 3 | 0 | 5 | 4 | 52 |
| F07 Security, infrastructure, ops | 27 | 19 | 8 | 6 | 6 | 0 | 0 | 3 | 3 | 72 |
| F08 SMS, messaging | 16 | 18 | 1 | 9 | 2 | 4 | 0 | 1 | 1 | 52 |
| F09 Accessibility, UX, content, recruitment | 19 | 14 | 6 | 6 | 3 | 2 | 0 | 3 | 4 | 57 |
| F10 Governance, contracts, budget | 13 | 21 | 5 | 5 | 8 | 3 | 0 | 4 | 3 | 62 |
| F11 Engineering process, docs | 23 | 33 | 3 | 3 | 5 | 0 | 0 | 7 | 3 | 77 |
| **Total** | **189** | **196** | **57** | **54** | **43** | **24** | **1** | **32** | **45** | **641** |

Rows overlap, because the same plan item is often analysed in two or more fields. After removing duplicates: 1 legal opinion, 15 huvudman decisions (§e1), 36 confirm-facts (§e2), 47 assumptions (§d), 40 robust designs (§c) and 8 owner decisions (§f).

### Q-01…Q-41 after analysis

| Status | Questions |
|---|---|
| Decision needed (8) | Q-02, Q-05, Q-07, Q-08 (via JF-01), Q-22, Q-29, Q-30, Q-41 (via JF-23) |
| One-line fact (12) | Q-04, Q-09, Q-11, Q-12, Q-16, Q-17 (Regionarkivet SQ items), Q-19, Q-20, Q-23, Q-25, Q-35, Q-38 |
| Closed by default, robust design, defer, cut or keep (21) | Q-01, Q-03, Q-06, Q-10, Q-13, Q-14, Q-15, Q-18, Q-21, Q-24, Q-26, Q-27, Q-28, Q-31, Q-32, Q-33, Q-34, Q-36, Q-37, Q-39, Q-40 |

### JF-01…JF-23: final proposal

| JF | Topic | Final proposal | Handling (who, when; fields) |
|---|---|---|---|
| JF-01 | Journal duty: are feedback and review care? | legal-opinion (core a, b, e, f, h); robust-design (c, g); huvudman-decision (d = Q-07 acute-risk method) | First a PI question on precedent; then a narrowed question to the huvudman's own legal function before the G2 texts; outside counsel only if it declines or answers 'care' (F04) |
| JF-02 | OSL outsourcing (10 kap. 2 a §) | huvudman-decision (i, ii, iv, c–g); cut (a–b); robust-design (h, iii) | The controller writes its own 10:2a section in the DPIA, from the eSam checklist. The backup provider holds only encrypted data, so nothing readable is disclosed (prop. 2022/23:97 p.7). Two separate staff sets. 46elks under 10:2a, with 10:2 as alternative (F03, F07, F08) |
| JF-03 | Disclosure on referral | assume-default; cut (c); keep (e) | OSL 12 kap. 2 § oral consent. In acute danger, call 112 with minimal data; the legal-ground code list is fixed per huvudman at G3 (F04) |
| JF-04 | Orosanmälan coverage | confirm-fact (a–c); assume-default (d, f, g, h) | The huvudman's legal function answers in writing (Region p.1; KI p.21): principle before G2, final before G3. Escalate only if KI finds no coverage (F01, F04) |
| JF-05 | EPL after SFS 2026:1229; minors | cut (c, e, f, g); simplify (a, b, h); assume-default (d, i, j); keep (k) | EPM Vägledning p.39, the FAQs and EPL 18 § in both wordings (on file); one named-person VER (F01) |
| JF-06 | GDPR basis, objection, erasure | assume-default (a–j); robust-design for the records-law part of (e) | Prop. 2017/18:298 p.54 and the EPM Stödmall. Recorded by the controller signatory after DPO consultation; erasure only under a gallringsbeslut (F02, F03) |
| JF-07 | Archive law, BG rows, formats | simplify (a, b, d, f, g); keep (c) = row A | TF 2 kap. and the BG rows answer most of it. Row A tillstyrkt before G3 under a Region huvudman (F03) |
| JF-08 | LOU procurement | assume-default plus confirm-fact | No payment means no kontrakt; any payment is a direktupphandling. Ask procurement only if Q-22 shows a payment (F07, F10) |
| JF-09 | Cybersäkerhetslagen | robust-design (a, e); cut (b); assume-default (c, d) | Build to the MCFFS 2026:11 4 kap. baseline. Annex checklist from the 4 kap. 4 § allmänna råd. Incident notice by kind of event, within 8 h at most (F07) |
| JF-10 | Ads: DSA, TTPA, Art. 26 | defer to G4 (trigger: Q-16); assume-default (a, b, e, f); confirm-fact (c, d) if ads run | A self-imposed ad checklist; EPM reviews the ad pack (F02, F09) |
| JF-11 | Insurance for non-patients | confirm-fact | The huvudman's insurance function, before G2. Silence never closes it (F01, F10) |
| JF-12 | DOS-lagen | assume-default (a, c, d, e); robust-design (b) | Digg guidance on file. Our own statement page links to the controller's feedback form (F09) |
| JF-13 | Afa grant terms | confirm-fact; leaves the legal list | Letter E from the PI (F10, F11) |
| JF-14 | Object Lock backups | assume-default plus robust-design; cut (d, f) | A 90-day lock. The destruction register is re-applied on every restore. Backups are not allmänna handlingar (TF 2 kap. 13 § st. 2) (F02, F03, F07) |
| JF-15 | Huvudman and controller per sub-study | huvudman-decision (a, b) via Q-02; confirm-fact (c); robust-design (d); simplify (e) | The KI–Region joint routine in January. Pilot-to-RCT exclusion option (b) is cut. One DPA, on the controller's template (F01, F02, F06, F10) |
| JF-16 | 46elks Art. 28 terms; inbound SMS bodies | confirm-fact (letter A) plus huvudman-decision (sign-or-switch rule); robust-design (d, e, g) | The controller signatory applies the rule. Delete-after-store is built behind the SMS adapter (F02, F07, F08) |
| JF-17 | Utlån to a private actor? | confirm-fact (high risk if wrong) | Regionarkivet answers in the G0 samråd request, given both readings. An outside opinion cannot bind the Region's reading of its own rule (F03) |
| JF-18 | Registration under OSL 5 kap. | confirm-fact plus robust-design | The registrator answers (PU-10). Storing both timestamps makes (b) moot (F03, F08) |
| JF-19 | Deletion at the processor at study end | confirm-fact at G4 | Decommissioning samråd; deletion waits anyway (F03, F06) |
| JF-20 | Retention wording | robust-design | The formula 'minst tio år … kan i stället bevaras' (F03) |
| JF-21 | What is the original consent record? | robust-design; confirm-fact SQ-05 before G3 | The ledger row is the original. Render a per-participant record only if Regionarkivet requires it (F01, F03, F11) |
| JF-22 | Transfers to KI | assume-default plus confirm-fact | A copy disclosed under a data-transfer agreement (DTA). Confirm the statistician's employer. (c) is avoided by self-declaration (F03, F06) |
| JF-23 | Dataskyddslagen 4 kap. 3 § | huvudman-decision (a, e, f); assume-default (b acute, c, d) | Route A, B or C, decided with JF-01 before the G2 texts. Recommended: route B (6(1)(e) + 9(2)(g) via 3 kap. 3 § p.3) (F02, F04) |

## (c) Robust design choices (designs that make questions irrelevant)

| # | Design | Removes | Cost |
|---|---|---|---|
| R1 | Build the version that can handle 16–17-year-olds | Waiting on Q-09 | ≈1–2 days unused if the range is 18–25 |
| R2 | ProtocolConfig for criteria, windows, the four anchors, T1b, calendar, 0–2 footers, shortened T4, and a repeat baseline 'T0R' | Waiting on Q-07, Q-12, Q-13, Q-14, Q-30, Q-32 and RSK-22 | Config validation only |
| R3 | A generic stratum_code that alloc.assign() reads ('ALL' allowed) | Q-11 strata | 0 |
| R4 | Self-declaration, plus the existing one-number lookup | RDR-21 pt 11 option (b), JF-15(d), JF-22(c) | A few misreports, recorded as deviations |
| R5 | Pilot records stay live until G6 | Pilot avställning would otherwise break the exclusion lookup | 0 |
| R6 | The ledger row is the original consent record | JF-21, Q-17(d), REQ-DAT-016 | ≈1–1.5 days if Regionarkivet asks late |
| R7 | Delete-after-store at 46elks | The main residual risk behind JF-16(d) | +0.5 day |
| R8 | Content minimisation (neutral text and a link), with 10:2a and 10:2 as alternative bases | JF-02(iii), JF-16(e) | 0 |
| R9 | Two separate staff sets: operator and clinicians | JF-02 h, the Q-03 dual-role risk | ≈0.5 day of contract wording |
| R10 | Backups at a second, EU/Swedish-headquartered S3 provider with compliance-mode Object Lock | The RDR-21 pt 1 debate, W-16 | One DPA |
| R11 | Build to the MCFFS 2026:11 4 kap. baseline | JF-09(a)(e), Klara's own NIS2 status | ≈1 day of gap controls |
| R12 | A destruction register for erasure and gallring, re-applied on every restore | JF-14, RSK-19, restored data coming back | +0.25–0.5 day |
| R13 | Feedback bodies and safety free text kept out of erasure scope until JF-01 is answered | Conflict between Q-36 and PDL 3 kap. 14 § | +0.5–1 day |
| R14 | Audit log kept at least 5 years, with suspicion-triggered checks, whatever JF-01 answers | The care branches of REQ-AUD-003 and REQ-OPS-009 | Small |
| R15 | Strictest reading of OSL 40 kap. 7 g § for the safety export | Part of JF-04(a) | 0 |
| R16 | One safety call allowed after a distress STOPP (in the texts and tests) | Withdrawal versus safety | +0.25 day |
| R17 | The crisis block versioned apart from the content release | Wrong crisis numbers on old tokens; makes deferring F-29 safe | +0.5–1 day |
| R18 | The 'minst tio år … kan i stället bevaras' retention formula | JF-20, Q-40 | 0 |
| R19 | Both timestamps stored on inbound SMS | JF-18(b) | ≈0.1 day |
| R20 | IPS wording that covers PAUS and an optional F-14 interest form | A T19 stop after IPS v1.0 | ≈0.5 day |
| R21 | Memo lines that hold whether feedback is care or research | A late memo rewrite after JF-01 | 0 |
| R22 | WCAG 2.2 AA plus an HTML validator | W-10, W-11, the EN 301 549 version question | ≈0.5 day |
| R23 | A first-party /tillganglighet page linking to the controller's feedback form | JF-12(b) | 0 |
| R24 | Host values kept in config | Preparation for the RSK-24 hosting fallback | 0 |
| R25 | The watchdog cannot re-run sending jobs | Catch-up sends that break RDR-03 | +0.25 day |
| R26 | Time-based log retention until row G is decided | G-08, MCFFS 4:21–22 | +0.25 day |
| R27 | The controller holds signed originals; the repository keeps only the SHA-256 | Weak evidence of decisions; RS §2.5 | 0 |
| R28 | A 'carried' list in gates.json for non-law criteria | A whole gate blocked by one paper item | ≈0.5 day |
| R29 | Implementation status derived from test titles | Hand-edited status in every PR. **Owner decision (T19, tightening)** | ≈0.5 day |
| R30 | A neutral identity check at the start of the call script | Revealing the topic to the wrong person | 0 |
| R31 | The phrase bank as frozen, linted content | Drift from the Q-29 limit | 0 |
| R32 | Confirmation steps for consent and withdrawal | WCAG 3.3.4 | 0 |
| R33 | One instance; a second instance only if the controllers differ | Multi-controller analysis | 0 |
| R34 | Re-information by admin message; a re-consent screen only if EPM requires it | The amendment re-consent question | 1–2 days, only if triggered |
| R35 | Re-ingest command (studyctl ingest-inbound) | Inbound SMS lost after the 6 h retry window | +0.5 day |
| R36 | 46elks keeps outbound metadata for at least 14 days | Conflict between R13 and reconciliation | 0 |
| R37 | The sender number goes in the call script and vCard, not in EPM-approved text | The G2 dependency on JF-16 | 0 |
| R38 | Template engine supporting 0–2 footers | Waiting on Q-30 | 0 |
| R39 | Keep the mode and entered_by columns | Q-33 | 0 |
| R40 | Partial UNIQUE index on active phone_hmac, plus a defensive pause | The multi-match STOPP workflow | 0 |

## (d) Assumptions register

Revisit an assumption only if the huvudman objects or its trigger occurs.

| # | Assumption | Practice source | Revisit trigger |
|---|---|---|---|
| A1 | A delegated researcher assesses maturity with teach-back questions, recording one coded result per question | EPM FAQ; Vägledning p.39 | EPM komplettering |
| A2 | No re-consent and no action at 18 | EPM FAQ (EPL has no such rule) | A condition in the ethics decision |
| A3 | Texts use EPM's standard assurances for employees (EPL 14 §) | EPM FAQ on otillbörlig påverkan | EPM komplettering |
| A4 | Orosanmälan is a personal duty; the system keeps only a coded row; texts cite SoL (2025:400) 19 kap. 1 § | Socialstyrelsen handbook 2026-4-10193 | The JF-04 answer |
| A5 | Orosanmälan covers concern for any child, not only participants | Handbook p.17 | The JF-04 answer |
| A6 | Pilot and RCT registered on ClinicalTrials.gov, the pilot before first consent; IPD shared only on request after an OSL 24:8 assessment | NCT05826002, NCT04771234; ICMJE | The PI at G2 |
| A7 | Identity at consent = oral call plus an SMS link | EPM e-consent FAQ; KI REDCap | An eID condition in the ethics decision |
| A8 | Swedish only, as a justified criterion | EPM FAQ; no translation budget | EPM objects |
| A9 | Staff neither confirm nor deny participation to guardians; requests go to the registrator | EPM FAQ | Controller review |
| A10 | Notices state 6(1)(e) + 9(2)(j) + 89 in EPM wording, without naming the national provision | Prop. 2017/18:298 p.54; EPM Stödmall | The DPO asks for the provision |
| A11 | JF-06 (b–d, f–j) taken from the regulation and the EPM template | GDPR Art. 20(3), 21(6) | DPO objection |
| A12 | Erasure requests diarised and normally refused under 17(3)(b),(d); erasure only under a gallringsbeslut | EPM Stödmall; KI integrity policy | The controller grants one |
| A13 | Object Lock 90 days (compliance mode); erasure takes effect at expiry | TF 2 kap. 13 § st. 2; journalsystem backup.sh | The DPO wants a shorter period |
| A14 | One controller per application; no Art. 26 arrangement | IMY; single-instance practice | Q-02 names two controllers |
| A15 | No KMS/HSM; a self-managed VM | journalsystem DPIA §5.2, §7.1 | The DPIA finds high residual risk |
| A16 | GDPR Art. 16, 18 and 19 handled by existing actions | EPM Stödmall; RDR-18 pt 6 | A case arises |
| A17 | Recordings and outside contacts kept in the controller's storage; staff data under personnel records | Controller routine | The controller disagrees |
| A18 | Projektavslut = 2030-01-01 | BG-plan 3.0 §2 | The G4 archive plan |
| A19 | A statistician export is the disclosure of a copy under a DTA | OSL 24:8 third paragraph | The registrator disagrees |
| A20 | The operator executes gallring within 5 working days of a decision | ARK 2026/112 rule 6 | Regionarkivet insists |
| A21 | The repository is a working copy; signed originals are held by the controller | RS 2019-0549 §2.5 | The registrator disagrees |
| A22 | Acute measures rest on the vital-interest exception; orosanmälan on 1 kap. 6 § | Statutes on file | DPO note |
| A23 | Disclosure to care on oral consent (OSL 12:2) | OSL 12:2–3 | Written consent is required |
| A24 | Acute danger: call 112 with minimal data; legal-ground code list fixed per huvudman at G3 | OSL 25:12–13 | Answer given at SOP signature |
| A25 | The STOPP confirmation text includes 112, 1177 and 90101 | RDR-04 pattern | PI or EPM wording |
| A26 | An 'Under 18' marker shown on detail views | RDR-13 pt 6 | — |
| A27 | A non-clinical caller hands over to 112, 1177 or akutpsykiatri | Standard practice | PI SOP |
| A28 | Feedback on days 4, 7, …, 28; SLA 1 working day (inbound) and 2 (assessments); no DMC; the PI reviews harms weekly | Application p.5 | Co-design; EPM asks for a DMC |
| A29 | No adverse-events item set | Q-32 default; CONSORT item 15 | The PI adds one |
| A30 | Arms revealed to the statistician at the T1 lock; lay dissemination after the final lock | PI's 2015/2016 two-step publication | PI or statistician objects |
| A31 | Annex checklist from MCFFS 2026:11 4 kap. 4 § allmänna råd | MCFFS on file | The Region wants other clauses |
| A32 | Incident notice by kind of event, within 8 h at most | MCFFS 2026:8 | The controller's own figure |
| A33 | Lockout after 5 failed logins, escalating; leavers deactivated | MCFFS 4:15; journalsystem | The controller wants admin unlock |
| A34 | No eID for participants (need assessment under MCFFS 4:18) | MCFFS 4 kap. 18 § | JF-01 answers 'care' |
| A35 | Trivy scanning, read-only containers, no uploads; no host antivirus | MCFFS 4 kap. 24 § | The controller insists |
| A36 | Alerts via the hosting provider's or the controller's mail relay; the push monitor listed as a sub-processor | journalsystem pattern | DPO |
| A37 | A dedicated 46elks sub-account and number, kept for at least 5 years | journalsystem deployment.md §2; RDR-21 pt 10 | — |
| A38 | Participant pages are covered by DOS-lagen; the staff web is internal | Digg kap. 6 | Supervisory authority disagrees |
| A39 | If ads run: targeting by age and location only, no health segments, no pixels | C/2025/5519 para 69 | Platform refuses |
| A40 | No incentives | Budget p.10 | Protocol change |
| A41 | Usability assessed through interviews only | Application p.3, p.5 | The PI adds a T1 item |
| A42 | The applying huvudman issues the IPS together with the PI | Egenvård IUD/ToS split | The huvudman objects |
| A43 | Klara is the sole processor and its operations staff have no study role (subject to the Q-08 answer) | Application p.7–8; Intyg Klara | Clinicians turn out to be Klara staff |
| A44 | No payment means no LOU contract | LOU 1 kap. 15 §, 19 a kap. | Q-22 shows a payment |
| A45 | The TMF is the huvudman's studiepärm, held by the PI | Swedish trial practice | The huvudman names another holder |
| A46 | No independent monitor | W-26 | Research support assigns one |
| A47 | Push to the WP branch after each commit; open a PR only on the owner's instruction | journalsystem workflow | Owner instruction |

## (e) What genuinely remains

### (e1) Huvudman decisions (15)

| # | ID | Decision | Recommended default | Who | When |
|---|---|---|---|---|---|
| H1 | Q-02, JF-15(a)(b), BG §5, EPM fee | Huvudmän, controller and archive authority (three separate answers) | Use the KI–Region joint routine. One controller for all study data, so one instance. Only one huvudman recruits, which keeps the EPM fee at 5 000 kr instead of 16 000 kr. Archive clause signed in January. Dossiers disagree (Region as medelsförvaltare vs KI per F10); the build is the same either way | PI with both huvudmän | First week of January 2027 |
| H2 | Q-22 | Who pays | A one-page cost table. Klara contributes in kind; in-house legal and DPO are used; research finance confirms that in-kind contributions are acceptable | PI, Klara, research finance | Before G0 |
| H3 | JF-23, Q-41 | Purpose and legal basis for feedback and non-emergency measures | Copy the controller's own wording; otherwise route B (6(1)(e) + 9(2)(g)). Route C (care) triggers the JF-01 care branch | Controller signatory after DPO consultation | With JF-01, before the G2 texts |
| H4 | JF-02 | The controller's OSL 10:2a assessment | A DPIA section built from the eSam checklist, with 'covered' as the default | DPO, legal, signatory | Preliminary at G0; signed at G3 |
| H5 | JF-16 | 46elks sign-or-switch rule | (a) sign; (b) LEK operator for transmission only, if deletion is verified; (c) switch, preferably to the controller's own service. Default to (c) if no answer by about 2027-01-20 | Controller signatory | G0 memo |
| H6 | Q-07 | Criteria, displayed sum, acute-risk method | Criteria as configuration. No displayed sum if ISI only: a second person checks cases near the cut-off, plus the monthly REQ-DEV-004 audit. A clinician judges acute risk and calls when needed | PI | G2 |
| H7 | Q-05, RDR-20 | Primary outcome | RDR-20 plus a departures row | PI | G2 |
| H8 | Q-29 | Sleep advice | Option 1, plus a monthly PI sample | PI | G2 |
| H9 | Q-30 | Withdrawal keywords | No per-SMS footer and no PAUS; STOPP always recognised and advertised (alternative: STOPP + PAUS in the same SMS segment) | PI, wording via EPM | G2 |
| H10 | RDR-09 | Reminders | Option B: two reminders per timepoint to everyone, sent regardless of response; REQ-ASM-006, RDR-09 and F-13 rewritten | PI; owner confirms the tier-A reading | Before IPS v1.0 |
| H11 | RDR-04 | Receipt and STOPP confirmation timing | Sent immediately, valid for 15 minutes | PI | G2 |
| H12 | RDR-11 | Safety-call note | Employer journal, or a huvudman safety file outside the system | Controller signatory | Before G3 |
| H13 | RDR-03 pt 2(c) | Crossover hold | A capped 'postpone to date D' plus clinician-initiated discontinuation; not pause_program_sms | PI | rct-1.0 freeze |
| H14 | RSK-18 | Reassigned phone numbers | F-26 birth-year check plus confirmation on signal | PI | G4 |
| H15 | RDR-12 pt 9 | Ad target age (only if ads run) | 18–25, by age and location only | PI | By 2027-11-01 |

### (e2) Confirm-facts (36), by who answers

**PI (13)**
1. Age range 16–25 (Q-09).
2. Clinicians' employer, which senders hold a legitimation, who makes the ≈300–400 calls, and who is data manager and second person (Q-08, RSK-13).
3. Whether the huvudman has a precedent for research-only clinician messages (JF-01 step 1).
4. What earlier EPM applications said about medical devices (NCT04771234, NCT05826002).
5. Whether paid ads run, and from which budget; whether a 16–17 share is needed (Q-16).
6. Pilot timepoints are T0 and T1 only (Q-12(2)).
7. Who generates the randomisation list (Q-11).
8. The statistician's employer (JF-22).
9. Summer recruitment rate and whether enrolment pauses in July (Q-35).
10. Crisis numbers verified; Bris added to the youth text?
11. Intyg Klara as a PDF.
12. The named person who verifies the load-bearing sources.
13. Letter E to Afa (JF-13, Q-20, Q-25, W-25, extension); Afa answers.

**Huvudman functions (11)**
14. DPO: which templates to use, and the incident deadline (Q-27(b)).
15. Behörig företrädare and delegation, the Ethix signatory, whether the PI may assess ändringsansökan, and the Art. 6(3) provision (JF-15(c), P-35).
16. Legal function: orosanmälan coverage (JF-04).
17. Insurance: cover for non-patients, including 16–17-year-olds (JF-11).
18. Procurement, only if there is a payment (JF-08).
19. Registrator: whether the system's ledgers serve as the register; 'ringa betydelse'; the rights-request routine (JF-18).
20. Information security: managed devices; where decrypted exports land.
21. Accessibility: feedback-form URL; whether egen granskning is accepted (JF-12(b)).
22. DPO, only if ads run: the standard joint-controllership sentence (JF-10 c, d).
23. Research support: whether an MDR checklist or free review exists (KTA or KI).
24. KI IT: whether SMS Connect can carry the study.

**Archive (7, only if the Region archive regime applies)**
25. Samråd lead time, and whether staff accounts can exist in production before tillstyrkan (RSK-25); phone in December.
26. Utlån or technical storage, given both readings (JF-17).
27. Consent ledger as pipe-CSV plus texts as PDF/A, with no per-participant PDF/A (SQ-05); answer before G3.
28. Pipe-CSV and UTF-8, plus the leveransspecifikation (SQ-02, 03, 04).
29. Row A window, call notes and unknown senders (SQ-19, SQ-06).
30. Classification of repository documents (row 28).
31. JF-19, at G4.

**Klara (4)**
32. Which VPS provider, whether a DPA exists, and ISO 27001.
33. Operator and deputy, at least one of whom is not the owner; who has production access today.
34. Maintainer confirmation by 2027-01-31.
35. The terms of Klara's 46elks account, and any charge to the huvudman.

**46elks (1)**
36. Letter A: Art. 28 terms, deletion via API, port-out, price, incident deadline, history retention, inline replies.

### (e3) Legal-opinion items (1)

**JF-01 core (a)(b)(e)(f)(h).**

*Why practice does not answer it.* No source covers clinician feedback that is research only. Research inside care is journaled in the care journal, but this study is outside care by design. Prop. 2007/08:126 p.202 gives a test, not an answer. The PI group's earlier trials were self-guided, so they are no precedent.

*Cost of a wrong default.* High. A 'care' answer after G2 would force MFA on every login-free page that shows participants their own data (HSLF-FS 2016:40 3 kap. 15 § 2, 16 §, 4 kap. 11 §). That contradicts the approved 'no login' and needs an ethics amendment that Afa will see. It adds about 4–6 weeks of eID work and a new sub-processor, and about 1,440 feedback texts must be journaled after the fact.

*Handling.* First the PI precedent question. Then the huvudman's own legal function answers before the G2 texts. Pay for outside counsel only if it declines or answers 'care'.

**Removed from the legal list as caution only.**
- JF-17: Regionarkivet decides.
- JF-23: a controller choice.
- JF-04: the handbook answers it.
- JF-16: a rule plus a fact.
- JF-02: the controller's own assessment.
- JF-05, 06, 09, 12, 14: texts on file.
- JF-07, 18, 19, 20, 21, 22: the archive or registrator decides.
- JF-08, 11, 13: facts.
- JF-10: deferred.
- JF-03: statute.
- JF-15: part of Q-02.

**Conditional escalations only:**
- JF-04, if KI finds no coverage.
- JF-23, if the controller has no wording and cannot choose.
- JF-16(c), if 46elks refuses, deletion is impossible and the controller still wants 46elks.
- JF-02 h, if Klara cannot separate operator and study staff.

## (f) Cut and simplify list (effort saved, PD = person-days)

| # | What | Proposal | Saved | Fields | Flag |
|---|---|---|---|---|---|
| 1 | 22 of 23 JF questions out of the paid legal order | simplify / assume / confirm | ≈25–50 legal/DPO days (≈25–45 external lawyer days; ≈250–450 kSEK indicative) | F01–F10 | — |
| 2 | VER only for sources in signed instruments, participant texts and code gates; legal tables removed from system descriptions; RDR rule 4 amended | simplify | ≈20–23 jurist/DPO days; removes the G0 and G2 blockers | F11, F10, F01 | — |
| 3 | No evening on-call, no 21:45 page, no daily records → push dead-man alarm, morning check, one failure alarm | simplify | ≈15–30 PD | F08, F07, F10 | — |
| 4 | Controller templates for DPIA, DPA, Art. 30, notices, DMP and breach documents | simplify | ≈8–14 PD | F02, F07, F10, F11 | — |
| 5 | Watch list 30 rows → 4 active + 3 conditional | simplify/cut | ≈6–8 PD | F11, F10, F02, F05 | — |
| 6 | Event-triggered reconciliation plus one monthly conduct record | simplify | ≈6–10 PD | F06 | — |
| 7 | Per-person keys and crypto-shredding → single KEK, one overwrite path, destruction register | simplify | ≈5–8 PD | F02, F07 (F03 condition R13) | **Owner decision** (RDR-15, ADR, §13 archive check) |
| 8 | Pipe-CSV plus text; no in-app PDF/A level a, no XML schema, veraPDF out of CI; one PDF/A per content release | simplify | ≈5–8 dev days | F03, F11, F09 | — |
| 9 | Number re-confirmation before every window → on signal plus F-26 | simplify | ≈4–8 coordinator days | F05, F06, F08 | — |
| 10 | One base information text, a youth insert and a notice page | simplify | ≈4–6 PD | F01, F09, F02 | — |
| 11 | Reporting-guideline crosswalks and their VER out of the plan | simplify | ≈4–6 PD | F06, F11 | — |
| 12 | REQ status derived from test titles | robust | ≈3.5–5.5 PD | F11 | **Owner decision: T19 (tightening)** |
| 13 | Two statisticians → one list generator | simplify | ≈3–5 PD | F06, F10 | — |
| 14 | Option (b): inter-instance query | cut | ≈3–5 PD plus legal time | F01, F02, F06, F07, F10 | — |
| 15 | One external pen test before G3; internal delta review before G5 | simplify | ≈3–5 consultant + 1–2 owner days | F07, F11, F10 | — |
| 16 | Statute compendium (WP19-T08) | cut | ≈3–5 PD | F10, F11 | — |
| 17 | G0 cut to a core of about 10 items plus 5 e-mails; carried list | simplify | ≈3–5 PD plus 2–4 weeks of calendar risk | F10, F11 | — |
| 18 | Baseline tag at G0 instead of further review rounds | simplify | ≈3–5 PD | F11 | — |
| 19 | Boundary audits at G3, at the rct-1.0 freeze and on participant-facing Kritisk-Studie changes only | simplify | ≈3–4 PD | F11, F05 | — |
| 20 | MDR memo of 4–6 pages instead of the 797-line template | simplify | ≈2.5–3.5 PD | F05 | — |
| 21 | MDSW-route detail → one pointer | defer | ≈2–3 PD | F05 | — |
| 22 | In-system DSR register → SOP plus a code | simplify | ≈2–3 PD | F02 | — |
| 23 | Outbox leases, leader lock and two-leader suites (with step B widened) | simplify | ≈1.5–2 dev days | F08 | — |
| 24 | Automated 46elks history-API reconciliation | simplify | ≈2 dev days | F08 | — |
| 25 | F-29 migration (decide at G4) | defer | ≈2–4 dev days | F06, F08 | — |
| 26 | Guardian branch, minors' enum, law_version, laga-kraft date, birthday event, MDR guardian clause | cut | ≈2–3 PD | F01, F10 | — |
| 27 | Release-note and provenance generators | simplify | ≈2–3 PD | F11, F06, F10 | — |
| 28 | External WCAG audit → recorded own review | simplify | ≈2–4 PD plus the fee | F09 | — |
| 29 | Bespoke SOP → clinician handbook | simplify | ≈2–4 PD | F04 | — |
| 30 | eID fallback design (trigger: JF-01 'care' or route C) | defer | ≈2–3 PD | F02, F04 | — |
| 31 | Idura/BankID for staff → TOTP only | defer | ≈2–3 PD | F07 | — |
| 32 | IQ/OQ/PQ → validation plan of 5 pages or less, one run, two staff-run UATs | simplify | ≈1.5–3.5 PD | F11 | — |
| 33 | Fake-clock path in prod and staging 400-day run → CI simulation in the built image | simplify | ≈1.5–2.5 dev days | F08, F11, F06 | — |
| 34 | Separate pilot avställning (single controller) | defer | ≈2–3 PD | F03 | — |
| 35 | RCT interest form (decide by 2027-11-01) | defer | ≈4–8 PD, conditional | F01, F02, F09 | — |
| 36 | ALTCHA | cut | ≈1.5–2 PD | F09, F07 | — |
| 37 | Recruitment host in the pilot | defer to G4 | ≈2–3 PD | F09 | — |
| 38 | F-16 displayed sum (if ISI only) | defer / huvudman | ≈2.5–3 PD, conditional | F01, F05 | Per-item scored display is **not** proposed (it would touch No interpretation) |
| 39 | Birth-year check out of the pilot | defer to G4 | ≈2–3 dev days moved | F01, F05, F06 | — |
| 40 | Reminder option B | huvudman | ≈2–3 dev + 5–10 coordinator days, conditional | F06 | Owner confirms the tier-A reading |
| 41 | Distributional arm-separation test → window-relative timing | simplify | ≈1.5–2 dev days | F06 | — |
| 42 | Lock dumps | drop | ≈1–2 dev days; removes row I | F03, F06, F07 | Archive-checked CHG before the samråd |
| 43 | Retention map of ≈11 types; data-driven gallring | simplify | ≈2–4 PD | F03 | — |
| 44 | Gallringsframställan split (A, B, C, F, G now; D, E, J–N at G4) | simplify | ≈1–2 PD | F03, F07 | Archive rules |
| 45 | Samråd questions 20 → 12 | simplify | ≈0.5–1 PD | F03 | — |
| 46 | Token-page WARC captures → PDF/A export plus a WARC 1.1 tool | simplify | ≈1–2 PD | F09, F03 | **Owner decision: archive rules** |
| 47 | One generic starter prompt | simplify | ≈0.5–1 PD | F11 | — |
| 48 | RDR approvals as one page per gate, with a clause map | simplify | ≈1–3 PD | F10, F11 | — |
| 49 | Version headers on working documents; only the tier rule and T19 locked word for word | simplify | ≈1.5–2.5 PD | F11 | Tier rule and T19 stay locked |
| 50 | Multi-match workflow → index plus pause | simplify | ≈1–1.5 PD | F02, F08 | — |
| 51 | Per-participant inbound copies | simplify | ≈0.5–1 PD | F08 | — |
| 52 | Per-dispatch HMAC key | simplify | ≈1 PD | F08 | — |
| 53 | Standby second SMS provider | defer | ≈1–2 PD | F07, F08 | — |
| 54 | Weekly review item per participant for the checklist (four conditions; IPS rewording before G2) | simplify | ≈0.75 dev day + 12–24 clinician hours | F04, F05 | — |
| 55 | Phrase bank as a document; feedback history list; rater export deferred | simplify | ≈2–3 PD | F04, F02, F06 | — |
| 56 | Re-authentication before every send → step-up or idle timeout | simplify | ≈0.5 PD | F04, F07 | — |
| 57 | Deviation classification kept in the TMF | simplify | ≈0.5–1 PD | F04 (F06/F11 keep it) | — |
| 58 | Per-role DB roles, KMS/DBaaS evaluation, Django variant | cut/assume | ≈2–5 PD | F07, F02, F10, F11 | — |
| 59 | Load test folded into the soak test | simplify | ≈1 PD | F06, F07, F11 | — |
| 60 | PITR drill on staging plus quarterly real drills | simplify | ≈1–2 PD | F07 | — |
| 61 | Token-open audit row | cut | ≈1 PD | F07 | — |
| 62 | Supply-chain extras | simplify | ≈1.5–3 PD | F07, F11 | — |
| 63 | CONSORT counter → SQL view | simplify | ≈1–1.5 PD | F06 | — |
| 64 | Separate key-file export kind | cut | ≈0.5–1 PD; removes row M | F06 (F02 keeps it) | Archive-checked CHG |
| 65 | Consent scope model; refusal rows for non-joiners | simplify | ≈1.5–2 PD | F01 | — |
| 66 | isMinor job → read-time marker | simplify | ≈0.5 PD | F01 | — |
| 67 | Läkemedelsverket letter | cut | ≈1 PD | F05 | — |
| 68 | Claims audit → 7-point check | simplify | ≈1 PD | F05 | — |
| 69 | Separate 10:2a document; register.extract | simplify/defer | ≈1–2 PD | F03 | — |
| 70 | focus_group type and G2b record | simplify | ≈0.5–1 PD | F01, F10 | — |
| 71 | REDCap letters B and C | cut | ≈1–2 PD | F10, F06 | — |
| 72 | phone_block | cut | ≈0.5–1 PD | F02 | — |
| 73 | Pilot fidelity export | defer to G4 | ≈1 PD | F02, F04, F06 | — |
| 74 | Legal-reference columns; art13_notice table | simplify | ≈1–1.5 PD | F01, F02 | — |
| 75 | Staff-web audit scope, statement re-dating, monitor role | assume/simplify/defer | ≈2–3 PD | F09, F11 | — |
| 76 | Participant send-time page | simplify | ≈0.5 PD | F08 | — |
| 77 | Journal-module contingency | cut | avoids 20–40 PD | F04 | Re-adding it would be an **owner decision** (No journal) |

**Not proposed, because each would break a non-negotiable:**
- scored per-item eligibility display;
- offline or KTA allocation (I-07);
- a response-dependent RDR-09b;
- Q-29 option 2;
- free text on safety records;
- removing the tier rule or T19 from CLAUDE.md;
- a journal module.

**Owner decisions (8):**
- OD-1: derived status (T19, tightening).
- OD-2: archive trigger reading when the Region only takes part or administers funds.
- OD-3: archive clause, and holding letter F until Q-02 is answered.
- OD-4: single KEK and erasure redesign.
- OD-5: I-05 proved through catalogue privileges (views, triggers, rules, readable-column allowlist) instead of a pg_depend closure; the invariant stays.
- OD-6: T19 reads 'intervention content' as content scope (decide before WP10).
- OD-7: token-page capture replaced by the PDF/A export.
- OD-8: function flags under REQ-GOV-011 versus a compiled-in function set (§i).

## (g) Things that must stay, and why

| Must stay | Why |
|---|---|
| Ethics, registry and amendment gates in code; content freeze | EPL 6 § and 38 §; ICMJE; non-negotiable |
| The PI's ändringsansökan assessment on the full §13 trigger list, with EPM's lists as an aid | The huvudman decides under EPL |
| Oral plus written information; own consent after a maturity check; the 16/18/26 boundaries; an append-only consent ledger; human eligibility decisions | Application p.1, p.3; EPL 16–18 §§ |
| Immediate withdrawal by link, STOPP or staff; serialised with dispatch | EPL 19 §; RSK-04 |
| All inbound SMS stored and reviewed; a complete queue; SLA counts; coded safety records; a signed routine; a crisis block | Application p.1 ('övervakar löpande', 'fastställd rutin') |
| Click-to-send by a named clinician; neutral SMS plus link; arm guard | Non-negotiable; trial validity |
| Plans materialised at activation; no response-dependent sends; no catch-up | Non-negotiable; RDR-03 |
| Allocation concealed in alloc.assign(); no re-randomisation | Trial validity; I-07 |
| No interpretation, aggregation, AI or sleep computation; tripwires and guards; IPS rows | MDR position; non-negotiables |
| I-01…I-12 (no DELETE, append-only, fail-closed hash-chained audit) | Non-negotiables |
| Controller DPIA before the first prospect (≤2027-05-10); Art. 13; Art. 28; Art. 15 extract; Art. 30(2) | GDPR |
| No employer, union, reference-group or funder access | Application p.1 |
| Neutral domains and sender; no trackers | Art. 32 |
| Under a Region huvudman: samråd and tillstyrkan first; row A; proof export before G3; archive clauses; decommissioning samråd | RS 2019-0549 §2.1; ARK 2026/112; non-negotiable |
| Staff MFA; backups at a second provider; PITR drills; incident routine | MCFFS 2026:11; Art. 32 |
| Departures table; release ID on every row; change log; coded deviations; codebook | Funder and ethics transparency; CONSORT |

## (h) Gaps the plan misses

**Safety**
- Acute-risk method undefined [F04].
- No home for the safety-call note [F04].
- STOPP confirmation lacks crisis numbers [F04].
- A safety call after a STOPP is neither announced nor allowed [F04].
- Clinicians cannot see phone number, under-18 status or earlier feedback [F04].
- Crisis numbers unverified; no youth line [F04].
- Crisis block pinned to the old release [F06].
- No clinician-hours estimate (≈175–350 h) [F04].
- No Q-29 compliance check [F04, F05].
- Incidental findings in adults not covered [F01].
- Orosanmälan scope limited to participants [F01, F04].
- No handover step for a non-clinical caller [F04].
- Receipt timing contradicts RDR-04 [F08].
- No response level for send-window outages [F10].

**Ethics and consent**
- Refusal rows kept for non-joiners, against EPM's rule [F01].
- No cap on re-contact [F01].
- EPM decision times treated as unknown; G4 should be split into 'file by 2027-11-01' and 'freeze by 2027-12-15' [F01].
- Maturity method undefined [F01].
- No check that the minor owns the phone [F01].
- RCT SMS self-referrals would flood the safety queue [F01].
- No buffer for conditions before G3 [F01].
- No EPL 16 § checklist [F01].
- No re-information after amendments [F01].
- No guardian-enquiry SOP [F01].
- Ethix signatory missing from P-35 [F01].
- Call script can reveal the topic [F09].
- Exclusion reason conflicts with not_proceeding [F09].

**Data protection**
- Restores can resurrect gallrade data [F02, F03, F07].
- Rights-request intake and identity check undefined [F02].
- No Art. 34 route [F02].
- Art. 16, 18, 19 and 21(1) not mapped [F02].
- Pilot notice must disclose the exclusion lookup [F02].
- Art. 30(2) record missing [F02].
- Data outside the system and staff data not covered [F02].
- GitHub and the AI tool not on the processor lists [F11].
- JF-23 ↔ JF-01 coupling not stated [F02].
- Row J dependency [F02].
- 46elks sub-account missing at G7 [F02, F08].

**Archives**
- TF 2:13 st. 2 and prop. 2022/23:97 unused [F03].
- Samrådsunderlag §8 sends utlån to a lawyer [F03].
- ARK 92 §6.4 ('|'/'¤') and §4 metadata missing [F03].
- Q-36 conflicts with PDL 3:14 [F03].
- Only received_at stored [F03, F08].
- Signed originals sit in the developer repository (RS §2.5) [F03, F11].
- Archive trigger undefined for a Region that only takes part [F10].
- BG §5 fallback gap [F03, F10].
- Regionarkivet lead time not asked [F03].
- Statisticians' copies have no retention [F03].
- wget writes WARC/1.0 [F09].
- Repository documents lack an archive class and a conversion budget [F11].
- Separate pilot decommissioning if controllers differ [F03].

**SMS**
- Provider decision too late; no sign-or-switch rule; KI SMS Connect not considered [F08].
- No pilot enrolment-notice purpose or key [F08].
- Token generation input missing [F08].
- Inbound SMS lost after 6 h [F08].
- No balance alarm [F08].
- The donor normaliser keeps '+460…' [F08].
- Step B re-check too narrow [F08].
- Inbound 'to' not checked [F08].
- No weekend alerts [F08].
- Conflict between R13 and reconciliation [F08].
- STOPP confirmation keyed per inbound message [F08].

**Security and operations**
- Admin MFA [F07].
- Key escrow, including a sealed controller copy [F07].
- Fresh-host DR scripts [F07].
- SDTS time and chrony [F07, F08].
- fail2ban [F07].
- Log retention: donor size caps delete logs in days [F07].
- 72 h patch target [F07].
- Watchdog could re-send [F07].
- I-05 blind spots [F07].
- Audit and scan clause [F07].
- Certificate and domain expiry checks; security.txt [F07].
- Single maintainer [F07, F10].
- Prod backups must never go to staging [F07].

**Trial methodology**
- Crossover hold has no end [F06].
- Repeat baseline undefined [F06].
- Q-12 anchor moves the hard stop by ≈2 months [F06].
- Wait-list disengagement before T1 [F06].
- Single-arm pilot limits [F06].
- TMF undefined [F06, F10, F11].
- Registration lead time [F06].
- Codebook review too late [F06].
- Open-label status not stated [F06].
- RSK-21 pilot claim [F06].
- REQ-GOV-004 names an unfunded data manager [F10].

**MDR**
- MDCG pages p.9 and pp.9–10 and step 4 not cited [F05].
- Not-included notice rule only in the template [F05].
- Memo route output not a G2 deliverable [F05].
- ISI cut-off consequence [F05].
- IPS F-14 and PAUS wording [F05, F09].
- No no-claims clause [F05].
- RDR-01 area lists differ [F05].

**Governance and budget**
- No costed budget; EPM fee risk up to 22 000 kr [F10].
- Q-02 conflated; KI–Region guidance unused [F10].
- No carried list or silence rule [F10].
- Staffing not checked [F10].
- Post-2030 costs [F10].
- Development terms and in-kind acceptability [F10].
- No template mapping [F10].
- CRA not considered [F10].
- Kill-criterion decision rights [F10].
- No second human reviewer [F11].
- Sign-off hours not budgeted [F11].
- UAT runner not named [F11].
- No baseline [F11].
- Guard retirement plan [F11].
- Ads promised but no budget line [F02, F09, F10].
- Insurance may need study-specific cover [F01, F10].

**Accessibility and content**
- Statement URL and footer link [F09].
- Feedback function [F09].
- 4.1.1 Parsing [F09].
- Ad accessibility [F09].
- WCAG 2.2 items 1.3.5, 3.3.8, 2.2.1, 3.2.6, 2.4.11, 3.3.4 [F09].
- Review sample [F09].
- RCT pages built after G3 [F09].
- Host count §7.6 vs RDR-21 [F09].
- Goal storage [F09].
- RDR-06 pt 4 cites materialguide v1.2 [F09].
- Stale 'EN 301 549 not on file' [F09].
- 'Extern granskning' in the system description [F09].
- Recruitment material destination [F09].
- Phrase-bank freeze [F09].
- One-segment wording in five places [F09].

## (i) Cross-field conflicts and dependencies

1. **Default huvudman.** The external dossier and F01 default to Region (medelsförvaltare); F10 reads the joint guidance as pointing to KI (doctoral student). Recommendation: settle Q-02 in January through the joint routine. The build is the same either way; only the archive regime follows the archive clause. Hold letter F until then (F10), but phone Regionarkivet now (F03).
2. **Q-30.** F02 wants a PAUS footer, F08 no footer, F09 the STOPP footer. Recommendation: one PI decision (H9) with F08's default; build R38 and R20.
3. **Reminders.** F06 recommends option B; F05 and F08 keep option A. Recommendation: H10 before IPS v1.0. Option B is response-independent, but REQ-ASM-006, RDR-09 and F-13 must be rewritten.
4. **REQ-GOV-011.** F05 needs F-09 switchable inside a frozen release; F10 compiles functions into the release; F11 keeps flags tied to a signed approval. Recommendation: F05/F11. A compiled-in set would make RDR-04 approval a G3 blocker.
5. **Key file.** F06 cuts it; F02 keeps it (the EPM 'kodnyckel' practice). Recommendation: a key-table profile of the archive export, with two-person approval, delivered to the controller only; row M goes.
6. **PDF/A.** F03 wants none in-app; F01 and F09 want PDF/A texts and a shared pipeline; F11 keeps veraPDF in dev. Recommendation: one PDF/A per content release, built in CI; no per-participant PDF/A unless SQ-05 requires it; schema as CSV.
7. **Web capture.** F09's swap depends on item 6, and it is an owner decision under the archive rules.
8. **Erasure design.** F02 and F07's redesign must keep F03's condition R13, list the retained columns in the completeness test, and drop phone_block if that is cut.
9. **Before the G0 samråd request (by 2027-01-31).** One archive-checked CHG covering rows I and M and the backup part of row H, plus rows A and C reworded so they do not depend on the key design (the key-custody ADR is due 2027-02-19).
10. **G5 pen test.** An external retest only if the interest form is built.
11. **Deviation classification.** F04 wants it in the TMF; F06 and F11 keep REQ-DEV-003. Owner's choice; 0.5–1 PD either way.
12. **Fidelity.** F05 relies on the rater export at pilot close. F04's composer history list covers the Q-29 check, so the export can stay deferred.
13. **VER scope.** F01's list versus F11's list versus F10's rule. Recommendation: F10's rule (signed instruments, participant texts and code gates); it includes the orosanmälan sources.
14. **Watch list.** F11's list, plus W-03 checked at G2, W-17 conditional on ads, and W-22 in the annual review.
15. **RDR signatures.** One page per gate with a clause map (F10 + F11).
16. **SMS segments.** Follow F09; daily SMS and feedback notices stay at one segment.
17. **Re-authentication.** F04's idle timeout or F07's 15-minute step-up; decide in WP02-T06.
18. **Time travel.** F08's CI simulation in the built image serves as F11's combined run; staging uses backdated seeds.
19. **Interest form.** Decide by 2027-11-01, because its text goes into the RCT application. The F-14 wording must be in place before IPS v1.0.
20. **Number control.** F-26 plus checks on signal; no salted hash in the pilot (F01).
21. **Depends on JF-01 (before the G2 texts):** the texts, the IPS and memo lines, the eID fallback, the erasure scope, the audit retention period, the MFA question. Q-08 feeds JF-01, JF-02 h and A43.
22. **Depends on Q-16:** JF-10, W-06/07/16/17, the ad DPIA section, the interest form, the recruitment host, the target age, the departures row and notice to Afa. 'No ads' is a departure from application p.6.
23. **Depends on 46elks (≈2027-01-20):** H5, the SMS number, delete-after-store, the OSL section. R37 frees the G2 texts from this dependency.
24. **The G4 'file' date (2027-11-01) pulls forward:** the Q-12 anchor, Q-16 and the interest form, the target age, F-26, the randomisation plan and list generator, and the hold meaning if it changes texts.
25. **IPS v1.0 must already carry:** the F-14 optional wording, PAUS-capable STOPP wording, checklist review at slots, STOPP confirmation with crisis numbers, the composer history list, and the MDCG citations.
26. **Q-22 comes first** for everything priced.

## (j) Suggested order of work (no edits now)

**0. December 2026**
- The owner settles K-04/K-05 and sends letter A to 46elks (reply by ≈2027-01-15).
- The PI asks KI IT about SMS Connect.
- Phone Regionarkivet about lead time and staff accounts before tillstyrkan.
- Take egenvarddev offline.

**1. First week of January 2027**
- One meeting using frågor-till-PI.md.
- Q-02 through the joint routine.
- Archive clause signed.
- Q-22 cost table.
- Five bundled e-mails with reply-by dates. Silence means the default only for items that are not required by law.

**2. Owner decisions**
- OD-2 and OD-3 after Q-02.
- OD-4 inside the key-custody ADR (≤2027-02-19).
- OD-6 before WP10.
- The rest before the baseline.

**3. One baseline change set before G0 (2027-01-31)**
- Legal order, VER rule, watch list.
- G0 core and the carried list.
- Cuts that depend on no answer.
- CLAUDE.md conventions edits by the owner.
- The archive-checked CHG for rows A, C, H, I and M, and the shortened samråd request.
- Then tag the baseline.

**4. By 2027-02-19**
- Key-custody ADR.
- Framework ADR with an EOL table.
- Admin MFA, chrony and fail2ban added to WP05.

**5. By early March 2027 (before the G2 texts)**
- JF-01 and the JF-23 route; orosanmälan; insurance.
- Q-05, Q-07, Q-29 and Q-30; reminders; receipt timing.
- IPS v1.0 wording; base text, youth insert and notice page.
- Named VER.
- Pilot registered at least 4 weeks before G3.

**6. G2 → G3 (2027-08-16)**
- M-DPIA (≤2027-05-10) with the 10:2a section.
- SQ-05 answer.
- Pen test; own WCAG review; destruction-register drill.
- H12.
- Crisis numbers verified.
- pilot-1.0 freeze on 2027-06-15.

**7. G4: file by 2027-11-01, freeze by 2027-12-15**
- Q-16 and the interest form; target age; Q-12 anchor.
- F-26; randomisation plan and list generator; crossover hold.
- F-29 decision; RDR-09b only under option A.

**8. G5–G7**
- Delta review.
- Event-based reconciliation.
- Decommissioning samråd with rows D, E and J–N.
- 46elks sub-account at G7.
- Guard-retirement list.

Sources: the eleven reconciled field reports in fields/, practice-internal.md, practice-external.md, and the plan set read on 2026-12-10. No web page was fetched in this synthesis; web facts in the field reports are dated search snippets. No therapeutic or efficacy claims are made.

========== FILE: frågor-till-PI.md ==========
# Frågor till PI – underlag för ett möte (2026-12-10)

Studiesystemet för Afa Dnr 20260248. Här finns bara de frågor som återstår efter analysen i report.md. Varje fråga har ett rekommenderat svar: svara **ja** om det gäller, annars med en mening. Inget är beslutat förrän det har protokollförts.

## A. PI, för forskningshuvudmannen
1. **Ålder (Q-09):** 16–25 år. 16–17-åringar samtycker själva efter en mognadsbedömning i samtalet, och vårdnadshavare kontaktas inte. *Rek: ja.*
2. **Huvudman (Q-02):** Tar du frågan genom KI:s och Regionens gemensamma rutin (compliance@ki.se, SLSO:s forskningsstöd) första veckan i januari? Tre svar protokollförs: forskningshuvudmän per ansökan, personuppgiftsansvarig per delstudie och arkivansvarig myndighet. *Rek: ja. En personuppgiftsansvarig för alla delstudier, en huvudman som rekryterar (5 000 kr per ansökan), arkivklausulen signeras i januari.*
3. **Kostnader (Q-22):** Gör du och Klara före G0 en ensidig tabell (post, kSEK, betalare, grind)? Den ska täcka utveckling, drift och backup, ett externt penetrationstest före G3, tillgänglighetsgranskning, juristtid, arkiv, försäkring och annonser. *Rek: ja. Klara bidrar med utveckling och drift i natura, och huvudmannens egna jurister används.*
4. **Kliniker (Q-08):** Arbetar studieklinikerna på huvudmannens uppdrag med enbart studiekonton, oavsett arbetsgivare? Ange också vilka som skickar återkoppling (namn, legitimation), vem som ringer de 300–400 samtalen och vem som är datahanterare. *Rek: ja.*
5. **Tidigare praxis (JF-01, MDR):** Har huvudmannen haft forskning där kliniker skickat meddelanden till deltagare utan att det räknats som vård? Vad skrev gruppen om medicintekniska produkter i tidigare ansökningar (NCT04771234, NCT05826002)? *Svar: ja eller nej, med diarienummer. Finns ett underlag återanvänds det.*
6. **Behörighet (Q-07):** Gränsvärden bara på ISI, så att ingen summa visas. Granskaren ser råsvaren, och en andra person kontrollerar fall nära gränsen. Akut risk bedöms av en delegerad kliniker, som ringer vid behov. *Rek: ja.*
7. **Primärt utfall (Q-05):** Ett formulär om återhämtningsbeteende i båda armarna, de dagliga registreringarna som processmått och en rad i avvikelsetabellen. *Rek: ja.*
8. **Sömnråd (Q-29):** Inga individuella sömnfönster, tider i säng eller sänggåendetider i återkopplingen, och du gör ett stickprov varje månad. *Rek: ja.*
9. **Avsluta (Q-30):** Ingen STOPP- eller PAUS-rad i varje sms. STOPP fungerar alltid och anges i välkomst-sms:et, i texterna och på varje sida, där man väljer ”pausa” eller ”avsluta”. *Rek: ja (alternativ: STOPP och PAUS i samma sms-del).*
10. **Påminnelser (RDR-09):** Två påminnelser per mättillfälle (dag 3 och dag 6 i fönstret) till alla i båda armarna, oavsett svar, i stället för omutskick som koordinatorn bekräftar. *Rek: ja. Beslut före G2.*
11. **Annonser (Q-16):** Körs de betalda annonser som ansökan lovar (s. 6), och med vilka pengar? *Rek: ja, 18–25 år, styrda bara på ålder och ort. Beslut senast 2027-11-01. Om nej: en avvikelse som meddelas Afa.*
12. **Standardval:** Ja till alla följande?
    - Kvittens och STOPP-bekräftelse med krisnummer skickas direkt, även utanför sändfönstret.
    - Piloten har bara T0 och T1. Ankaret för T2–T4 fastställs senast 2027-10-01.
    - Pilot och RCT registreras på ClinicalTrials.gov, piloten före första samtycket.
    - Ingen DMC; du granskar skador varje vecka.
    - Inga incitament. Användbarhet via intervjuer. Ingen biverkningsenkät.
    - Svenska som behörighetskrav.
    - Armkoderna lämnas till statistikern vid T1-låsningen.
    - Ingen extern monitor. Du håller studiepärmen.
    - Fokusgruppen får en egen ansökan.

    *Rek: ja till alla.*
13. **Fakta:**
    - (a) Intyg Klara som pdf.
    - (b) Vem tar fram randomiseringslistan (en oberoende person utan rekryteringsroll), och var är statistikern anställd?
    - (c) Krisnumren 112, 1177 och 90101 kontrolleras, och Bris 116 111 läggs till i ungdomstexten (*rek: ja*).
    - (d) Sommartakt och eventuell julipaus, senast 2027-10-01.
    - (e) Vem verifierar de få källor som signerade dokument och deltagartexter vilar på?
14. **Afa (brev E):** Skickar du brev E om omfördelning, slutrapportens datum och form, förlängning och resultatredovisning? *Rek: ja.*

## B. Huvudmannens dataskyddsombud, jurister, registrator och stödfunktioner
15. **Mallar:** Vi använder era mallar för PUB-avtal, DPIA, registerförteckning, forskningspersonsinformation och datahanteringsplan. Biträdet anmäler incidenter inom högst 8 timmar tills avtalet säger något annat. *Rek: ja.*
16. **Vård eller forskning (JF-01):** Om återkoppling och granskning organiseras som forskning på huvudmannens uppdrag (inga individuella kliniska bedömningar, akuta ärenden till ordinarie vård eller 112), faller de då utanför PDL 3 kap. 1 § och HSLF-FS 2016:40, så att deltagarsidorna kan vara utan inloggning? *Rek: ja. Skriftligt svar före början av mars 2027.*
17. **Ändamål (JF-23):** Kopiera formuleringen från era egna internetbehandlingsstudier. Finns ingen, används ”genomförande av insatsen” och ”deltagarsäkerhet” som egna ändamål, med grund i art. 6.1 e och 9.2 g (dataskyddslagen 3 kap. 3 § första stycket 3). *Rek: ja. Beslutas tillsammans med fråga 16.*
18. **Orosanmälan (JF-04):** Vilka i studiepersonalen omfattas av anmälningsplikten i SoL 19 kap. 1 §? *Rek: Region/SLSO: alla (p. 1). KI: er egen bedömning enligt p. 21. Principen före G2.*
19. **Utkontraktering (JF-02):** Er bedömning enligt OSL 10 kap. 2 a § skrivs som ett avsnitt i DPIA:n, med eSams checklista. Drift och biträdets personal omfattas. Backupleverantören ser bara krypterade data. För 46elks används 10 kap. 2 § som alternativ. *Rek: ja.*
20. **Företrädare:** Vem undertecknar i Ethix, PUB-avtal, DPIA och gallringsbeslut, och enligt vilken delegation? Får PI bedöma om en ändringsansökan behövs? *Rek: samma behöriga företrädare som för etikansökningar; ja.*
21. **Radering, register, upphandling:**
    - En begäran om radering diarieförs och huvudmannen beslutar. Radering sker bara med gallringsbeslut.
    - Systemets loggar räcker som register enligt OSL 5 kap.
    - Ingen LOU-upphandling behövs om Klara inte får betalt.

    *Rek: ja.*
22. **Försäkring (JF-11):** Omfattas forskningspersoner som inte är patienter, även 16–17-åringar som deltar på distans, eller behövs en särskild försäkring? *Skriftligt svar krävs; tystnad räcker inte.*
23. **Säkerhet och tillgänglighet:** Krävs hanterade enheter för personalens inloggning, och var lagras dekrypterade exporter? Vilken länk har ert formulär för tillgänglighetsbrister, och godtas egen granskning? *Rek: ingen IP-spärr, exporter i er forskningslagring, ja till egen granskning.*
24. **Om annonser körs (JF-10):** Vilken standardmening använder ni om gemensamt personuppgiftsansvar med plattformen när vi väljer målgrupp?

## C. Arkiv (om Regionens arkivregler gäller)
25. **Ledtid:** Hur lång tid tar samrådet, och får personalkonton och releasegodkännande finnas i produktion före tillstyrkan? *Ring redan i december.*
26. **Utlån (JF-17):** Är biträdets drift teknisk lagring för myndighetens räkning (fotnoten om TF 2 kap. 21 §; prop. 2022/23:97) och inte utlån enligt RS 2019-0549 §2.8–2.9? *Rek: ja.*
27. **Format och samtycke (SQ-02–05, SQ-19):**
    - Samtyckesloggen godtas som original i pipe-CSV med kolumnbeskrivning. De godkända texterna lämnas som PDF/A. Ingen PDF/A per deltagare.
    - Övrigt material lämnas som pipe-CSV och UTF-8-text.
    - Uppgifter om den som inte går vidare gallras efter tre månader.
    - Plan, matris och playbook räknas som projektplaner.

    *Rek: ja. Svar före G3.*

## D. Klara Psykiatri
28. **Drift:** Vilken VPS-leverantör används (PUB-avtal, ISO 27001)? Vem är drifttekniker och ersättare, där minst en inte är ägaren? Kan förvaltaren bekräfta skriftligt senast 2027-01-31? *Rek: samma leverantör, backup hos en annan svensk leverantör eller EU-leverantör; ja.*
29. **46elks och betalning:** Vilka villkor gäller ert 46elks-konto, och fakturerar Klara huvudmannen något? *Rek: brev A skickas från Klara; ingen fakturering.*

**Skickas utan möte:**
- Brev A till 46elks: biträdesvillkor, radering av inkommande sms, nummerportering, pris och incidentfrist. Svar senast 2027-01-15.
- En fråga till KI IT om SMS Connect kan användas för studien.

========== FILE: README.md ==========
# design-analysis/ — README

**What this is.** This folder holds the design simplification analysis for the study system of Afa Försäkring Dnr 20260248. It was made on 2026-12-10 because the owner asked for 'a more thorough analysis before we cut', covering every field that affects the design.

**This is analysis only.** No file in /home/user/study-core, /home/user/egenvard or /home/user/journalsystem was changed. No VER was set, no approval or gate was recorded, and no decision was taken. Every proposal has to be applied by the owner through the plan's own change control. Proposals that touch a CLAUDE.md non-negotiable are marked 'owner decision needed'.

**Contents**
- **report.md:** the synthesis, sections (a) to (j):
  - (a) the answer to the owner;
  - (b) counts and the JF-01…JF-23 table;
  - (c) robust designs;
  - (d) the assumptions register;
  - (e) what remains;
  - (f) the cut and simplify list;
  - (g) what must stay;
  - (h) gaps;
  - (i) cross-field conflicts;
  - (j) order of work.
- **frågor-till-PI.md:** a question sheet in Swedish for one meeting, with recommended defaults so that 'ja' closes each question.
- **practice-internal.md:** what is already committed (the approved application, the study flow) or already in place (journalsystem in production, Egenvård templates, huvudman rules on file).
- **practice-external.md:** what comparable Swedish research and the authorities (EPM, IMY, KI, Region Stockholm, Socialstyrelsen) already do. Web entries are search snippets and are marked as such.
- **fields/F01…F11 *.md** (plus .json for F01, F02, F03, F07 and F10): the final reconciled field analyses, each with its table, over-engineering list, gaps, challenge log and sources. The fields are:
  - F01 ethics, consent and minors;
  - F02 data protection;
  - F03 secrecy, records and archives;
  - F04 care boundary and safety;
  - F05 MDR and intended purpose;
  - F06 trial methodology and reporting;
  - F07 security, infrastructure and operations;
  - F08 SMS;
  - F09 accessibility, UX, content and recruitment;
  - F10 governance, contracts and budget;
  - F11 engineering process and documentation.
- **Working material (not deliverables):** app.txt, flow.txt, txt/, build/, f03/, f03-work/, f04scripts/, f04work/, f06c/, f07/, f10scripts/, f10work/, scripts/, and synth/ (the parser that counted the 641 rows).

**How it was made**
1. **Practice dossiers.** Internal practice (the application and the owner's systems) and external practice (Swedish research and authority guidance) were collected first, so that questions could be closed by existing practice instead of debate.
2. **Per field, three steps:**
   - an analyst classified every plan item that touches the field, using a fixed vocabulary;
   - a challenger reviewed it through two lenses: risk (what breaks if this cut or default is wrong?) and simplify (what is still over-built?);
   - a reconciler checked the objections against the files on disk and wrote the final table.
3. **Synthesis.** The proposal counts were parsed from the eleven final tables (641 rows). Items were de-duplicated across fields, conflicts resolved with a recommendation, and an assumptions register and effort estimate built.
4. **Completeness check.** Every JF-01…JF-23 and Q-01…Q-41 is accounted for in report.md (checked at synthesis). The workflow may run a further check.

**Vocabulary**
- **keep** — leave as planned.
- **simplify** — keep the purpose, smaller scope.
- **assume-default** — adopt existing practice and record it as an assumption.
- **robust-design** — a design that works under every answer.
- **confirm-fact** — one email or meeting settles it.
- **huvudman-decision** — a genuine decision for the forskningshuvudman.
- **legal-opinion** — needs a lawyer, and the reason is stated.
- **cut** — remove.
- **defer** — postpone, with a named gate and trigger.

**Limits**
- Effort figures are analyst judgements, not measurements. Plan on the low end.
- Web facts are dated search snippets. Several hosts were outside the session's allowed network: 46elks.com, staff.ki.se, medarbetare.ki.se, clinicaltrials.gov, jmir.org, neqscale.com and iterapi.se.
- Nothing here is legal advice, and no therapeutic or efficacy claims are made.
