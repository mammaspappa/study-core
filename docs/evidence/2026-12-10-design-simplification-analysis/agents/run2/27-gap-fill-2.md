# gap-fill-2

- Workflow run: wf_f7f5616d-2bf
- Phase: Completeness
- Agent ID: a10847eab424936d2
- Tools used: Bash, StructuredOutput
- Content: the agent's returned result, verbatim (raw JSON beside this file).

## reportMd

# Design simplification analysis, 2026-12-10 (read-only; nothing in the plan has been changed)

**Second edition, after the owner's directions of 2026-12-10, corrected by the completeness check.** This report covers the study system for Afa Försäkring Dnr 20260248. It replaces the pre-direction report, kept unchanged in `stages/2-synthesis-before-rule/`. It rests on:

- **Run 1:** two practice dossiers and eleven field analyses (F01–F11), each through analyst, challenger (risk, simplify) and reconciler.
- **The owner's directions:** “stricter reading by design” (§k) and “document the design basis”, written up as `docs/regulatory/design-basis-method.md` v0.2 and `design-basis-register.md` v0.2 (commits e00b30b, de8255d, aa27670). The register holds no entry yet.
- **Run 2:** a stricter-reading pass and a verifier per field. The verifiers applied method v0.2 §3–§7 in 146 verification rows; 73 of them changed a decision or the set of questions it closes, and 73 confirmed the decision with a refined design, basis or wording. Final tables: `fields-strict/`.
- **Gap fill:** a completeness critic raised 29 findings. Each was checked against the files on disk (method, `tests/lib/basis.ts`, G0 pack §7, RDR-18, the matrix, EPM Vägledning, MCFFS 2026:11) and fixed or narrowed. The list is at the end (“Completeness check”); field-table corrections are applied in `fields-strict/`.

Items are cited by plan ID. Nothing here is a VER, an approval, a gate record, a register entry or a decision.

**How to read “closed”.** Every closure is a proposal.

- Under method §3, §6 and §7 each closure becomes a `proposed` register entry. The owner may adopt it for development and CI only, after adopting the method (OD-0).
- Before production the controller-side role for each framework confirms it: the authorised representative (behörig företrädare) for GDPR, secrecy and any other framework; the arkivansvarig for archives; the registrator for OSL 5 kap. registration; the PI for the scope of the ethics approval; the IPS issuer with the PI for MDR. A plan §15 Q row is closed by the answerer named in the G0 pack §7 “Svarar” column for that row.
- The DPO is consulted and never confirms. The owner, the operator and Klara never confirm an entry; where they answer a Q row (Q-03, Q-21, Q-23, Q-28), the answer is a Q-row fact.
- Until confirmation a Q row or JF sub-question stays open, marked “proposed closed by DBR-nnn”. Silence is not confirmation.

Labels such as A12 are provisional names for the draft entries in §l, not DBR numbers.

## (a) Answer to the owner in ten lines

1. **Rows.** The corrected tables hold 643 item rows (run 1: 641; F08's verifier added one, the gap fill added REQ-DOC-010). 82 rows propose a question as their handling: 39 confirm-facts, 42 huvudman decisions, 1 legal opinion. The other 561 propose no new question of their own type (178 keep, 162 simplify, 67 stricter-default, 59 robust-design, 43 defer, 31 cut, 21 assume-default); about 79 of these still carry a residual question (decision keep-question-*), routed to §e.
2. **Register entries.** After de-duplication 119 items would become proposed entries: 62 stricter readings, 48 robust designs, 9 practice defaults; none rests on a lenient practice. 53 run-1 closures that rested on a lenient reading are reversed: 31 to a stricter reading, 15 to a robust design, 7 reopened for a named role (§k). One more row (rows J and L) corrects a factual error and is not counted.
3. **Who confirms.** Each entry is confirmed once, before production, by the role holding its framework, ideally in one batch per gate: authorised representative 91, PI 51 (+1 conditional), arkivansvarig 38, IPS issuer with the PI 9, registrator 3 (§l).
4. **JF sub-questions.** JF-01…JF-23 hold 153. 72 are proposed closed by an entry: 19 on their run-1 basis, 41 by a stricter reading, 12 by a robust design. 14 rest on statute or an approval and close at step 1 once VER-signed or approved. 67 stay open: 4 go to a lawyer (the narrowed JF-01 core), 40 are decisions with a recommended default, 15 are facts, 8 arise only under a trigger. JF-09, JF-12 and JF-22 close entirely by design; JF-05 needs only VER and approvals.
5. **Q rows.** Of Q-01…Q-41, 21 need a decision (run 1: 8), 11 are one-line facts (run 1: 12), 9 are proposed closed (run 1: 21), 2 of them by stricter-default. Seven are partly closed by an entry and listed with their open part. The decision list grew because method §5 reserves roles, contracts, registration and the controller's own processing decisions, because level-4 practice alone can no longer carry a default, and because the gap fill moved rows that had been listed both as closed and as open. Each decision has a recommended “ja”.
6. **Effort (indicative).** Summed once per §l entry against run 1: ≈25–31 PD one-off. Largest: staff web under DOS-lagen 2.5–3 (robust, owner choice); PDF/A consent renderer 2–3 against run 1 (≈1 against the plan, behind a default-off flag); staging premise 1.5; Art. 18 in full 1–1.5; WARC captures 1–1.5; monthly re-tests 1–1.25 (robust, owner choice). Avoided: ≈15–24 PD of legal, DPO and analysis work. Saving against the plan: ≈215–355 PD (run 1: 230–360).
7. **What genuinely remains** is the same in kind: Q-02 (huvudmän, controller, archive authority), Q-22 (who pays), and JF-01 with the JF-23 route.
8. **What the direction cannot settle:** real conflicts between frameworks; participant or prospect text; roles, contracts and registration; the controller's own processing decisions; anything above about 3 PD one-off or with more than negligible recurring effort.
9. **Not negotiable (§g):** ethics, registry and amendment gates in code; consent, withdrawal and safety routines; concealed allocation; response-independent sending; no interpretation and no AI; the hash-chained audit; DPIA, Art. 13 and Art. 28; under a Region huvudman, samråd and tillstyrkan before any study record; no function shaped by an entry enabled outside dev and CI before confirmation.
10. **Owner decisions and risks.** No proposal breaks a non-negotiable. Eleven owner decisions remain (§f); OD-0 adopts the method, OD-12 (new) chooses five robust designs whose cost exceeds the cost of asking. OD-6 and OD-7 stay withdrawn. Largest risks: a late “care” answer to JF-01; a late “utlån” answer to JF-17; a 46elks refusal after G2; any entry whose point of no return passes before confirmation.

## (b) Counts

### By proposal and field (corrected tables)

| Field | keep | simplify | assume | robust | confirm | huvudman | legal | cut | defer | stricter | rows |
|---|---|---|---|---|---|---|---|---|---|---|---|
| F01 | 8 | 14 | 6 | 4 | 6 | 5 | 0 | 4 | 4 | 3 | 54 |
| F02 | 18 | 14 | 1 | 6 | 1 | 5 | 0 | 1 | 6 | 5 | 57 |
| F03 | 8 | 8 | 1 | 8 | 1 | 6 | 0 | 1 | 9 | 12 | 54 |
| F04 | 17 | 9 | 4 | 3 | 4 | 5 | 1 | 2 | 3 | 5 | 53 |
| F05 | 24 | 10 | 0 | 5 | 1 | 3 | 0 | 1 | 4 | 3 | 51 |
| F06 | 12 | 15 | 2 | 6 | 3 | 3 | 0 | 5 | 4 | 2 | 52 |
| F07 | 24 | 16 | 2 | 6 | 6 | 4 | 0 | 2 | 3 | 9 | 72 |
| F08 | 16 | 17 | 0 | 8 | 2 | 5 | 0 | 1 | 1 | 3 | 53 |
| F09 | 18 | 12 | 1 | 4 | 3 | 2 | 0 | 3 | 4 | 10 | 57 |
| F10 | 10 | 16 | 2 | 5 | 7 | 3 | 0 | 4 | 2 | 13 | 62 |
| F11 | 23 | 31 | 2 | 4 | 5 | 1 | 0 | 7 | 3 | 2 | 78 |
| **Total** | **178** | **162** | **21** | **59** | **39** | **42** | **1** | **31** | **43** | **67** | **643** |
| Run 1 | 189 | 196 | 57 | 54 | 43 | 24 | 1 | 32 | 45 | — | 641 |

68 rows carry a stricter-default decision (F05's MK-26 row is labelled simplify). Rows overlap across fields.

### After removing duplicates

| | Run 1 | Run 2 (corrected) |
|---|---|---|
| Legal opinion | 1 | 1 (JF-01 core, §e3) |
| Huvudman decisions | 15 | 34 (§e1) |
| Confirm-facts | 36 | 39 (§e2) |
| Assumptions / robust designs / proposed entries | 47 and 40 | 119 entries: 62 stricter-reading, 48 robust-design, 9 practice, 0 practice-lenient |
| Owner decisions | 8 | 11 (§f) |

### Q-01…Q-41

| Status | Run 1 | Corrected |
|---|---|---|
| Decision needed | 8 | 21: Q-02, Q-05, Q-07, Q-08 (via JF-01), Q-10, Q-14 (values), Q-17 (a, b, e; d via SQ-05), Q-18, Q-21 (licence, chain), Q-22, Q-24, Q-26, Q-27 (a, b), Q-29, Q-30, Q-31, Q-32, Q-36, Q-38, Q-40, Q-41 (via JF-23) |
| One-line fact | 12 | 11: Q-03, Q-04, Q-09, Q-11, Q-12 (2), Q-16, Q-19, Q-20, Q-23, Q-35, Q-37 (lead time) |
| Proposed closed by stricter-default | — | 2: Q-15 (A27, B14), Q-25 (F9, F10) |
| Proposed closed by default, robust design, defer, cut or keep | 21 | 7: Q-01, Q-06, Q-13, Q-28, Q-33, Q-34, Q-39 |

**Partly closed** (counted above by their open part): Q-12 (1), (3) values configurable (robust); Q-14 ProtocolConfig (robust; values PI with the focus group by G3; WCAG 2.2.1 reliance H23); Q-17 (c) (D5); Q-21 jäv (A35; licence and chain H33; owner–Klara relation fact 14; PI's disclosure decision, sheet 19 g); Q-23 response level (B27; operators fact 35); Q-27 annex content and processor runbook (A15, B27; the PUA's own assessment and DPA figure H32); Q-37 setup and storage-change triggers (D4, D6; lead time fact 27).

**Moves since run 1:** to decision: Q-10, Q-14, Q-18, Q-21, Q-24, Q-26, Q-27, Q-31, Q-32, Q-36, Q-38, Q-40 (closed or fact in run 1) and Q-17; to fact: Q-03, Q-37; Q-07's displayed-sum part stays open until the PI fixes the cut-offs (H6). A row closes only when its G0 pack §7 answerer answers or confirms it.

### JF-01…JF-23

Columns: **Entry** = run-1 closure kept, with a named entry; **Stricter** / **Robust** = closed by a run-2 entry; **Step 1** = settled by statute or an approval once VER-signed or approved, no entry; **Open** = goes to a named role.

Run 1 closed 90 and left 63 open. Of run 1's 90 closures: 19 keep their basis with an entry, 31 are re-based on a stricter reading and 6 on a robust design, 10 now rest on step 1, 24 are reopened. Of run 1's 63 open: 10 close by a stricter reading, 6 by a robust design, 4 rest on step 1, 43 stay open.

| JF | Topic | Sub | Entry | Stricter | Robust | Step 1 | Open | Handling |
|---|---|---|---|---|---|---|---|---|
| JF-01 | Journal duty | 8 | 1 | 1 | 0 | 0 | 6 | Legal opinion on a, b, e, h and f's journalhandling limb, after a PI precedent check. f staff side C6. c H12; d H6. g A8. |
| JF-02 | OSL outsourcing | 12 | 0 | 0 | 3 | 4 | 5 | (i), (iii), (iv), c: 10:2a DPIA section (H4); f only if (i) negative. e, g robust clauses (A3); h disjoint sets (A4). a, b, (ii), d by OSL 24:8, lag 2020:914, prop. 2022/23:97 once VER-signed. |
| JF-03 | Disclosure on referral | 7 | 1 | 2 | 0 | 1 | 3 | e, f stricter (B11, A10). c A11. a OSL 12:2–3 once VER-signed. b decision (H29; B10 default). d, g H3. |
| JF-04 | Orosanmälan | 8 | 2 | 1 | 0 | 2 | 3 | d stricter (B6). e, g entries (F4, B5). a, c by VER, with fact 17. b fact 17. f PI text. h mandatory part H3. |
| JF-05 | EPL; minors | 11 | 5 | 2 | 0 | 4 | 0 | b, h stricter (F2, F5). c, d, e, f, i entries (F1, F3, A1, F4). a VER; g, j by the approved application; k by RDR-12's approval. |
| JF-06 | GDPR basis etc. | 10 | 3 | 2 | 0 | 1 | 4 | d, h stricter (B28, B3). c, f, g entry (B29). i Art. 20(3) once VER-signed. a, b controller's provision (B21); e per request (C1); j PI text (B22). |
| JF-07 | Archive law | 7 | 2 | 2 | 0 | 1 | 2 | a, f stricter (C11). e, g entries (C19, A6). d ARK 2026/92 §6.3–6.4 once verified, with fact 30. b, c Regionarkivet and huvudman (H34). |
| JF-08 | LOU | 6 | 0 | 5 | 0 | 0 | 1 | a, c, d, f (A32); e (A35). b only if consideration exists. |
| JF-09 | Cybersäkerhetslagen | 5 | 1 | 3 | 1 | 0 | 0 | Closed. a, e (A14); d (B27); c robust annex (A15); b entry (A15 flow-down). |
| JF-10 | Ads | 7 | 0 | 4 | 0 | 0 | 3 | If ads run: a, b, e, f (B15, B16); c, d, g at G4. |
| JF-11 | Insurance | 5 | 0 | 1 | 0 | 0 | 4 | a (A34). b, c, e insurance facts; d PI text. |
| JF-12 | DOS-lagen | 5 | 0 | 4 | 1 | 0 | 0 | Closed. b, c, d, e (A27, A28, B14). a robust: participant pages (A28) plus staff web (A26, OD-12). |
| JF-13 | Afa | 5 | 0 | 1 | 1 | 0 | 3 | b stricter, a robust (F9). c–e facts. |
| JF-14 | Object Lock | 6 | 0 | 2 | 1 | 1 | 2 | b, c (C8). f robust (A16). d TF 2:13 st. 2 once VER-signed (row H keeps the line, C9). a H17; e PI text (C3). |
| JF-15 | Huvudman | 5 | 1 | 0 | 1 | 0 | 3 | d B8. e robust (A33). a, b H1. c fact 16. |
| JF-16 | 46elks | 7 | 0 | 2 | 0 | 0 | 5 | f, g (A23, A24). a, b H5. c only on refusal. d H5 under a recorded basis (C4). e H4. |
| JF-17 | Utlån | 7 | 0 | 1 | 2 | 0 | 4 | e (D4). f, g robust annex (C13). a–c fact 28; d only if utlån. |
| JF-18 | Registration | 6 | 0 | 0 | 1 | 0 | 5 | a–e registrator decisions (H28), AR on the provider time (E2). f robust extract (E1). |
| JF-19 | Deletion at processor | 6 | 0 | 5 | 0 | 0 | 1 | a, b, c, f (D2); d (C15). e at G4. |
| JF-20 | Retention wording | 5 | 1 | 0 | 0 | 0 | 4 | b C19. a PI text (C19). c Afa. d, e Regionarkivet at G4 (conflict). |
| JF-21 | Consent record | 5 | 0 | 0 | 1 | 0 | 4 | a robust (C16). b, c SQ-05 before G3 (fact 29). d arkivansvarig (fact 29). e only if BankID signing. |
| JF-22 | Transfers | 4 | 2 | 2 | 0 | 0 | 0 | Closed. a, d (C14); b, c (D4, B8). |
| JF-23 | DSL 4:3 | 6 | 0 | 1 | 0 | 0 | 5 | d (A9). a, b non-acute, c, e, f H3. |
| **Total** | | **153** | **19** | **41** | **12** | **14** | **67** | Open: legal 4, decisions 40, facts 15, conditional 8 |

Facts (15): JF-04 b; JF-11 b, c, e; JF-13 c, d, e; JF-15 c; JF-17 a, b, c; JF-20 c; JF-21 b, c, d. Conditional (8): JF-02 f, JF-08 b, JF-10 c, d, g, JF-16 c, JF-17 d, JF-21 e.

## (c) Robust design choices

R1–R40 from run 1 and R41–R54 from run 2, with status after the gap fill.

| # | Design | Status (entry) |
|---|---|---|
| R1 | Build for 16–17-year-olds | Kept |
| R2 | ProtocolConfig for criteria, windows, anchors, T1b, calendar, footers, T0R | Kept (Q-12, Q-14 values open) |
| R3 | Generic stratum_code | Kept |
| R4 | Self-declaration plus one-number lookup | Kept (B8); pilot text names it (B12) |
| R5 | Pilot records live until G6 | Stricter: removal only under row K after G5 validation (C15) |
| R6 | Ledger row is the original | Robust: PDF/A renderer with a consent-time trigger behind a default-off flag; SQ-05 decides (C16) |
| R7 | Delete-after-store at 46elks | Kept behind a default-off flag (C4) |
| R8 | 10:2a and 10:2 as alternative bases | Kept (A5) |
| R9 | Two staff sets | Robust: disjoint person sets with a test (A4) |
| R10 | Backups at a second provider | Robust: Swedish or EU-headquartered provider, no non-EU parent, compliance lock; location in the 10:2a section (A16) |
| R11 | MCFFS 4 kap. baseline | Stricter position table (A14); annex checklist robust (A15) |
| R12 | Destruction register on restore | Stricter: dated completion line, Art. 19 list (C8) |
| R13 | Feedback bodies outside erasure until JF-01 | Kept (A6); Q-36 is a PUA decision (H30) |
| R14 | Audit log ≥5 years | Stricter, HSLF-FS 4:2–3 too (C6) |
| R15 | OSL 40:7 g § | Stricter marking (C7); export filter (A13) |
| R16 | Safety call after distress STOPP | Kept (B4) |
| R17 | Crisis block versioned apart | Kept |
| R18 | “minst tio år … kan i stället bevaras” | Kept (C19); PI wording |
| R19 | Both timestamps on inbound SMS | Kept (E2, robust); the date rule is the registrator's (H28) |
| R20 | IPS wording for PAUS and F-14 | Kept (G5, G8) |
| R21 | Memo lines under either JF-01 answer | Kept (G6) |
| R22 | WCAG 2.2 AA plus validator | Stricter (A28) |
| R23 | First-party statement page | Stricter, neutral-wording lint (A27) |
| R24 | Host values in config | Kept (D14) |
| R25 | Watchdog cannot re-run sends | Kept |
| R26 | Time-based log retention until row G | Kept (C10), now also row C; G-08 open (conflict) |
| R27 | Controller holds signed originals | Kept (D15) |
| R28 | “Carried” list | Law flag (B25) |
| R29 | Status derived from tests | OD-1; checkReqDbrGate must read it |
| R30 | Neutral identity check | Kept (B18) |
| R31 | Phrase bank frozen | Stricter (F8) |
| R32 | Confirm steps | Kept (B19); instruments H23 |
| R33 | One instance | Kept |
| R34 | Re-information by admin message | Kept (F7) |
| R35 | Re-ingest command | Kept; needs H5 branch (a) or (c) |
| R36 | 46elks outbound metadata 14 days | Kept; period the controller's (C5) |
| R37 | Sender number outside EPM texts | Kept |
| R38 | 0–2 footers | Kept |
| R39 | mode and entered_by | Kept |
| R40 | Partial UNIQUE index plus pause | Kept; serves B28 |
| R41–R54 | Both bases named (B21); case-by-case erasure (C1); first-layer reply (B22); backup-tail clause (C3); four notice clauses (B23); guard test and SOP table (B24); ad click disclosed (B17); vårdgivare journals own care (A8); checklist at feedback slots (G7); export filter (A13); RCT T2–T4 control (B20); both OSL bases (A5); monitor role unassigned (H25); pilot text names the check (B12) | Kept |
| R55 | Participant keeps a copy of own consent record | New (B2) |
| R56 | Ledgers carry the OSL 5:2 fields for every type; neutral extract | New (E1) |
| R57 | Run-1 JF-06 c, f, g designs recorded | New (B29) |

**Reclassified from stricter reading to robust design in the gap fill (14):** contract clauses A3, A7, A15, A33, C13 (the controller decides them at signature; the clause text holds under every reading); reserved 10:2a prövning A4, A16; registration E1, E2; C16 (criterion 1: Regionarkivet decides the form); recurring effort above negligible A26, C18, F11, G2 (method §4 criterion 3). A26, C16, C18, F11 and G2 cost more than asking, so the owner chooses them (OD-12).

## (d) Run-1 assumptions and what happened to each

| # | Run-1 assumption | Now |
|---|---|---|
| A1 | Teach-back maturity | Practice (F3) |
| A2 | No re-consent at 18 | Practice (F4) |
| A3 | EPL 14 § assurances | Approval settles it |
| A4 | Orosanmälan personal; coded row | Stricter (B6); coded row robust (B5) |
| A5 | Concern for any child | Practice (B7) |
| A6 | Both sub-studies registered | Decision (H16) |
| A7 | Identity by call plus SMS | Decision (H15) |
| A8 | Swedish only | Stricter (B14) |
| A9 | Neither confirm nor deny | Practice (B9) |
| A10 | Notices without the provision | Reversed: both bases (B21) |
| A11 | JF-06 b–d, f–j | b reopened; d, h stricter; c, f, g entry B29; i step 1; j robust |
| A12 | Erasure normally refused | Robust (C1) |
| A13 | Object Lock 90 days | Decision (H17); clause C3 |
| A14 | One controller | H1 |
| A15 | No KMS | H20 |
| A16 | Art. 16/18/19 existing | Reversed: Art. 18 in full (B28) |
| A17 | Staff data under employers | Reversed (A2) |
| A18 | Projektavslut 2030-01-01 | H21 |
| A19 | Statistician copy under a DTA | Reversed (C14) |
| A20 | Operator executes gallring | H18 |
| A21 | Repository a working copy | Robust (D15) |
| A22 | Acute under vital interest | Acute stricter (A9); orosanmälan row H3 |
| A23 | Oral consent (OSL 12:2) | Step 1 once VER-signed; scope per ground stricter (A10) |
| A24 | 112 with code list per huvudman | Acute stricter (A9); non-acute cannot-consent case to AR and PI (H29, B10 default) |
| A25 | Crisis numbers in STOPP confirmation | Kept |
| A26 | “Under 18” marker | Kept |
| A27 | Non-clinical caller hands over | Kept |
| A28 | Feedback calendar, no DMC | Q-13 default |
| A29 | No AE item set | Decision (H31) |
| A30 | Arms at T1 lock | Q-34 default |
| A31 | Annex from 4:4 | All of 4:1–4 as robust contract proposal (A15) |
| A32 | Incident notice 8 h | Stricter runbook (B27); DPA figure H32 |
| A33 | Lockout after 5 | Kept |
| A34 | No eID | H22 |
| A35 | No host antivirus | Reversed (A21) |
| A36 | Alert relay and monitor | Kept |
| A37 | Dedicated number | H19 |
| A38 | Staff web outside DOS-lagen | Robust if the owner chooses it (A26, OD-12); else step 5 to the AR |
| A39 | Ads by age and location | Stricter (B15, B16) |
| A40 | No incentives | Kept |
| A41 | Usability by interviews | Decision (H31) |
| A42 | Applying huvudman issues IPS | H1 |
| A43 | Klara sole processor | Fact (Q-03); role separation robust (A4) |
| A44 | No payment, no contract | Stricter (A32) |
| A45 | TMF is the studiepärm | Kept |
| A46 | No monitor | H25 |
| A47 | Push to WP branch | Kept |

## (e) What genuinely remains

### (e1) Huvudman and controller decisions (34)

| # | ID | Decision | Recommended default | Who | When |
|---|---|---|---|---|---|
| H1 | Q-02; JF-15 a, b | Huvudmän, controller, archive authority, IPS issuer | KI–Region joint routine; one controller and instance; one recruiting huvudman; archive clause in January; applying huvudman issues the IPS with the PI; Afa not a controller once J-12 is filed | Region Stockholm/SLSO, KI | Early January 2027 |
| H2 | Q-22 | Who pays | One-page table incl. ≈25–31 PD, test SIMs, PDF/A and WARC tools | Owner, PI (G0 §7); Klara, research finance | Before G0 |
| H3 | Q-41; JF-23 a, b, c, e, f; JF-03 d, g; JF-04 h | Purposes and basis for feedback and non-emergency measures; SoL via DSL 1:6 | Route B (6(1)(e) + 9(2)(g)); “yes” on 1:6; route C triggers JF-01 care branch | PUA's AR (DPO consulted) | With JF-01, before G2 texts |
| H4 | JF-02 (i), (iii), (iv), c, f; JF-16 e | OSL 10:2a assessment | DPIA section from the eSam checklist; 46elks under 10:2a with 10:2 alternative; who decrypts; backup location stated (A16) | AR | G0 preliminary, G3 signed |
| H5 | JF-16 a, b, d | 46elks role, contract, retention | Processor for study processing; sign Art. 28 or switch; S-08 only by explicit decision; outbound metadata 14 days; inbound deleted after storage once the basis exists | AR | G0; letter A ≈2027-01-15 |
| H6 | Q-07 | Criteria, cut-offs, acute risk | Criteria as configuration. ISI-only cut-offs: no computed sum (G4), hand sum with second check near the cut-off. PSS-10 cut-off: PI chooses between that and the bare sum under RDR-08 (F-16). Clinician judges acute risk | PI | G2 |
| H7 | Q-05 | Primary outcome | RDR-20 plus departures row | PI | G2 |
| H8 | Q-29 | Sleep advice | Option 1, frozen phrase bank (F8) | PI | G2 |
| H9 | Q-30 | Withdrawal keywords | No footer, no PAUS; STOPP always; alt. STOPP+PAUS in one segment | PI; EPM | G2 |
| H10 | RDR-09 | Reminders | Option B; if B, AR decides Art. 5(1)(c) | PI; AR | Before IPS v1.0 |
| H11 | RDR-04 | Receipt timing | Sent at once, valid 15 min | PI | G2 |
| H12 | RDR-11; JF-01 c | Safety-call note | Employer's journal, else safety file outside the system | Forskningshuvudman | Before G3 |
| H13 | RDR-03 pt 2(c) | Crossover hold | One capped postponement; discontinuation by clinician | PI | rct-1.0 |
| H14 | RSK-18; REQ-ASM-006; Q-10 (RCT) | Reassigned numbers | Pilot T1: keep REQ-ASM-006 as written (≈20 calls, ≈0.3 PD, an existing plan step). RCT: F-26 in rct-1.0; T1 on signal only once 46elks confirms quarantine exceeds the gap (stricter RCT option ≈4–8 coordinator PD, ≈480 contacts) | AR (T1, DPIA); PI (G4) | Before the first pilot T1 invite |
| H15 | Q-10 pilot | Identity at consent | Call plus SMS link | PI; EPM | G2 |
| H16 | Q-18 | Registration | Both, pilot before first consent | PI and PUA | G2 |
| H17 | Q-17(a); JF-14 a | Object Lock period | 90 days compliance mode | PUA | G2 |
| H18 | Q-17(e) | Who executes gallring | Operator within 5 working days; departure from ARK 112 rule 6 in the samråd | PUA | First samråd |
| H19 | Q-24 | Number and domain; post-G7 inbound | Klara registers, keeps ≥5 years; post-G7 inbound in the G4 framställan | PUA or Klara | G0 |
| H20 | Q-26 | Key custody | No KMS; limitation in the DPIA | PUA | ≤2027-05-10 |
| H21 | Q-40(a) | Projektavslut | 2030-01-01 | PI and PUA | G2 |
| H22 | MCFFS 4:18 | eID need | Possession-based links | PUA | G2 |
| H23 | WCAG 3.3.4, 2.2.1 | Two lenient readings | Keep flow; name staff correction and windows under 20 h | AR | G3 |
| H24 | REQ-CON-005 | Participant's copy | Offer the participant's own consent record on the completion page (B2, ≈0.5 PD); Vägledning p.38: “forskningspersonen ska alltid kunna behålla ett exemplar av bägge” | PI (text); AR | G2 texts |
| H25 | REQ-STU-003; WP18-T01 | GCP and monitor | Not applied; role unassigned | PI | G0 |
| H26 | IPS §6 | Acceptance form | Sentence above the Ethix signature with both SHA-256 | AR | G2 |
| H27 | G0 criteria 3, 16 | Opinions ordered | JF-01 core only; conditionally JF-04 b, JF-23, JF-16 c, JF-10 c | AR | G0 |
| H28 | Q-38; JF-18 a–e | Registration | One ärende; ledgers as register; every type registered (no “ringa betydelse”, no OSF 2 §); outgoing upprättat at 46elks acceptance; incoming inkommen on arrival at the provider (TF 2:9 with 6 §). First the AR decides whether the provider arrival time may be stored (E2) | Registrator; AR (data item) | G0 (PU-10); before G3 |
| H29 | JF-03 b (non-acute) | Disclosure without consent when a participant cannot consent and is not in acute danger | Only a statutory duty (OSL 10:28) or nödrätt (BrB 24:4), minimum data, one code list (B10). Narrower than OSL 25:13: secrecy weighs over the care need in that case | AR and PI (DPO consulted) | Before the G3 SOP; BrB 24:4 filed and VER-signed first |
| H30 | Q-36 | Erasure footprint | Run-1 robust design: bodies outside erasure until JF-01 (A6); phone hash in an overwritten side table | PUA | G1 |
| H31 | Q-14, Q-31, Q-32 | Protocol details | Q-14 values co-designed, frozen in pilot-1.0; Q-31 interviews only; Q-32 no AE item set | PI | G2 / G3 |
| H32 | Q-27 (a), (b) | Supply-chain assessment; DPA deadline | (a) PUA signs its own assessment on A15's checklist and table; (b) the shorter of 8 h and its figure | PUA | G0 / G3 |
| H33 | Q-21 | Licence and contracting chain | Template licence by G3; chain settled at G0 | Owner, Klara, forskningshuvudman (G0 §7) | G0 / G3 |
| H34 | Q-17(b) | Framställan for NOT COVERED types incl. never-joiners (row A, SQ-19) | Row A tillstyrkt before the first prospect, or the milestone criterion; decliners as coded counts. See D1, fact 31 | Huvudman (gallringsbeslut); Regionarkivet; PI (EPM side) | Before the first prospect (G3) |

### (e2) Confirm-facts (39)

**PI (14):** 1 age 16–25 (Q-09); 2 clinicians' employer, senders, callers, data manager (Q-08); 3 precedent for research-only clinician messages (JF-01); 4 earlier MDR wording and Afa categories (MK-26); 5 paid ads and budget, 16–17 share (Q-16); 6 pilot T0 and T1 only (Q-12(2)); 7 list generator (Q-11); 8 statistician and generator employers (JF-22); 9 summer rate (Q-35); 10 crisis numbers, Bris; 11 Intyg Klara (J-13); 12 named verifier for load-bearing sources incl. every source a gate-relied entry cites: EPL 18 § both wordings, SFS 2026:1229 points 2–3, SoL 19:1, OSL 10:27–28 and 40:7 g §, BrB 24:4 (not on file; to be filed), C-427/24 paras 23 and 26–28; 13 letter E (JF-13 c–e, Q-20); 14 the owner's relation to Klara (J-19) and COI declarations (Q-21 facts).

**Huvudman functions (11):** 15 templates and PUB-avtal incident figure; 16 behörig företrädare, delegation, Ethix signatory, Art. 6(3) provision (JF-15 c); 17 who is covered by SoL 19:1 (JF-04 b; c in the same answer); 18 insurance cover (JF-11 b, c, e; Q-19); 19 procurement value, only if consideration exists; 20 registrator's routine for rights requests; 21 managed devices, export landing; 22 accessibility form URL, authority name, own review; 23 ads: joint control, platform terms (JF-10 c, g); 24 research support: KTA or KI MDR checklist or house format; 25 KI IT: SMS Connect.

**Archive (8):** 26 does Regionarkivet's regime apply where a Region authority only takes part (D12)? 27 samråd lead time (Q-37); 28 utlån or technical storage (JF-17 a–c); 29 SQ-05 (decides C16's flag) and JF-21 d (AdES); 30 SQ-02, SQ-03, leveransspecifikation; 31 row A window, SQ-19 (with H34), SQ-06 unknown senders; 32 row 28 classes; 33 at G4 JF-19 e, JF-20 d, e, SQ-12, Q-39.

**Klara and providers (5):** 34 VPS provider, DPA, ISO 27001; 35 Q-03 (name, organisation number, processor role) and Q-23 (operator, deputy not the owner, no study or care role, who has production access today); 36 maintainer by 2027-01-31; 37 Klara's 46elks terms and any consideration (J-14); 38 the chosen backup provider confirms compliance-mode Object Lock in writing (A16).

**46elks (1):** 39 letter A (Art. 28, deletion, port-out, price, incident deadline, history period, per-user records, arrival time, refusing post-close inbound, blocks in receipts, number quarantine).

### (e3) Legal opinion (1)

**JF-01 core: a, b, e (patient limb), h, and f's journalhandling limb.** The staff-side safeguards of HSLF-FS 2016:40 4:2–3 and 9–10 are built either way (C6). Remaining: are feedback and review care; does MFA apply to login-free pages; do 3 kap. 16–17 §§ apply to study SMS; are study records journalhandlingar; who is vårdgivare. No filed level 1–3 practice covers research-only clinician feedback. The care reading conflicts with the approved login-free access, needs personnummer and an eID sub-processor, costs 4–6 weeks and an amendment, so criteria 2–4 fail. A late “care” answer is costly. Handling: PI precedent question, then the huvudman's legal function before the G2 texts; outside counsel only if it declines or answers “care” (H27). Conditional escalations: JF-04 b, JF-23, JF-16 c, JF-10 c.

## (f) Cut and simplify list (PD saved)

| # | What | Saved | After the direction |
|---|---|---|---|
| 1 | 22 of 23 JF out of the paid order | ≈25–50 | Each sub-question leaves on entry confirmation or step 1 (H27) |
| 2 | VER only for load-bearing sources | ≈20–23 | Incl. sources of gate-relied entries |
| 3 | No evening on-call | ≈15–30 | Plus notice within the annex deadline (B27) |
| 4 | Controller templates | ≈8–14 | — |
| 5 | Watch list 4+3 | ≈6–8 | Cut W- rows replaced by gate or date triggers |
| 6 | Event-triggered reconciliation | ≈6–10 | — |
| 7 | Single KEK, overwrite, register | ≈5–8 | OD-4; C2 |
| 8 | Pipe-CSV; no in-app PDF/A; veraPDF out | ≈5–8 | Partly reversed: renderer with default-off consent-time trigger and veraPDF test (C16, −2–3) |
| 9 | Number re-confirmation on signal | ≈4–8 | Pilot T1 keeps REQ-ASM-006 as recommended (≈0.3); RCT T1 H14 |
| 10 | One base text | ≈4–6 | Plus B23 |
| 11 | Crosswalks out | ≈4–6 | — |
| 12 | Derived REQ status | ≈3.5–5.5 | OD-1 |
| 13 | One list generator | ≈3–5 | — |
| 14 | Option (b) cut | ≈3–5 | Plus B12 |
| 15 | One external pen test | ≈3–5 | Monthly re-tests and G6 granskning by owner choice (C18, −1–1.25) |
| 16 | Statute compendium | ≈3–5 | — |
| 17 | G0 core, carried list | ≈3–5 | Law flag (B25) |
| 18 | Baseline tag | ≈3–5 | — |
| 19 | Fewer boundary audits | ≈3–4 | — |
| 20 | MDR memo 4–6 pages | ≈2.5–3.5 | Plus G1 |
| 21 | MDSW route a pointer | ≈2–3 | — |
| 22 | DSR register to SOP | ≈2–3 | — |
| 23 | Outbox leases | ≈1.5–2 | — |
| 24 | 46elks reconciliation | ≈2 | Needs H5 (a)/(c) |
| 25 | F-29 at G4 | ≈2–4 | — |
| 26 | Guardian branch etc. | ≈2–3 | F2; F5 −0.25 |
| 27 | Release-note generators | ≈2–3 | — |
| 28 | Own WCAG review | ≈2–4 | A29; staff routes if A26 chosen |
| 29 | Clinician handbook | ≈2–4 | A9, A10; H29 |
| 30 | eID fallback deferred | ≈2–3 | — |
| 31 | TOTP only | ≈2–3 | — |
| 32 | Validation plan ≤5 pages | ≈1.5–3.5 | H25 |
| 33 | CI simulation | ≈1.5–2.5 | — |
| 34 | Pilot avställning deferred | ≈2–3 | C15 |
| 35 | RCT interest form deferred | ≈4–8 cond. | G8 |
| 36 | ALTCHA cut | ≈1.5–2 | — |
| 37 | Recruitment host deferred | ≈2–3 | — |
| 38 | F-16 displayed sum | ≈2.5–3 cond. | Not built if cut-offs ISI-only (G4); else PI decides (H6) |
| 39 | Birth-year check out of pilot | ≈2–3 | — |
| 40 | Reminder option B | ≈2–3 + 5–10 | H10 |
| 41 | Window-relative timing | ≈1.5–2 | — |
| 42 | Lock dumps | ≈1–2 | — |
| 43 | Retention map ≈11 types | ≈2–4 | J, L active |
| 44 | Framställan split | ≈1–2 | A, B, C, F, G, J, L first; D, E, K, M, N at G4 (D1) |
| 45 | Samråd 20 → 12 | ≈0.5–1 | 10 (D5) |
| 46 | Token-page WARC to PDF/A | ≈1–2 | Reversed (D9); OD-7 withdrawn |
| 47 | One starter prompt | ≈0.5–1 | — |
| 48 | RDR approvals per gate | ≈1–3 | Also carries DBR confirmations |
| 49 | Version headers on working docs only | ≈1.5–2.5 | Method and register keep them |
| 50 | Index plus pause | ≈1–1.5 | Serves B28 |
| 51 | Per-participant inbound copies | ≈0.5–1 | — |
| 52 | Per-dispatch HMAC key | ≈1 | — |
| 53 | Standby SMS provider | ≈1–2 | §k |
| 54 | Weekly checklist item | ≈0.75 | Robust (G7) |
| 55 | Phrase bank etc. | ≈2–3 | F8 |
| 56 | Idle timeout | ≈0.5 | — |
| 57 | Deviation classification in TMF | ≈0.5–1 | — |
| 58 | DB roles, KMS, Django | ≈2–5 | H20 |
| 59 | Load test in soak | ≈1 | — |
| 60 | PITR on staging, quarterly | ≈1–2 | Real-data drill (A19, −0.5) |
| 61 | Token-open audit row | ≈1 | — |
| 62 | Supply-chain extras | ≈1.5–3 | A15 table |
| 63 | CONSORT SQL view | ≈1–1.5 | — |
| 64 | Key-file export | ≈0.5–1 | — |
| 65 | Consent scope model | ≈1.5–2 | Decliners H34 |
| 66 | isMinor at read time | ≈0.5 | — |
| 67 | Läkemedelsverket letter | ≈1 | — |
| 68 | 7-point claims check | ≈1 | Project texts by owner choice (G2) |
| 69 | 10:2a doc; register.extract | ≈1–2 | Extract per E1 |
| 70 | focus_group type | ≈0.5–1 | — |
| 71 | REDCap letters | ≈1–2 | — |
| 72 | phone_block | ≈0.5–1 | — |
| 73 | Pilot fidelity export | ≈1 | — |
| 74 | Legal-reference columns | ≈1–1.5 | — |
| 75 | Staff-web scope, re-dating, monitor | ≈2–3 | Staff web by owner choice (A26); re-dating (A30); H25 |
| 76 | Send-time page | ≈0.5 | — |
| 77 | Journal contingency | avoids 20–40 | — |

**Saved, indicative:** ≈215–355 PD. **Not proposed** (non-negotiables): scored eligibility display; offline or KTA allocation (I-07); response-dependent RDR-09b; Q-29 option 2; free text on safety records; removing the tier rule or T19; a journal module; an “N obesvarade” prompt.

**Owner decisions (11):**
- **OD-0:** adopt the method (§2, §4, §6, §7, v0.2) with the ≈3 PD threshold.
- **OD-1:** derived REQ status; checkReqDbrGate must read it.
- **OD-2:** adopt for the build the reading of the archive-rules non-negotiable (D12). Adoption only; the arkivansvarig and Regionarkivet confirm, and only Regionarkivet's written answer relaxes it.
- **OD-3:** archive clause timing (D11); letter F held to 2027-01-22.
- **OD-4:** single KEK and overwrite erasure (C2).
- **OD-5:** I-05 through catalogue privileges.
- **OD-8:** default-off flags.
- **OD-9:** adopt for the build the archive check under KI (D13); KI's arkivansvarig confirms.
- **OD-10:** gates.json law flag (B25), schema change by a human.
- **OD-11:** staff names in the repository.
- **OD-12 (new):** choose the robust designs A26, C16, C18, F11 and G2, whose cost exceeds the cost of asking (method §3 step 4). Declining A26 sends Digg kap. 6 to the AR as a step-5 decision.

Withdrawn: OD-6, OD-7.

## (g) Things that must stay

| Must stay | Why |
|---|---|
| Ethics, registry, amendment gates; content freeze | EPL 6, 38 §§; ICMJE; non-negotiable |
| PI's ändringsansökan assessment, with a line per F-row change (G3) | Huvudman decides under EPL |
| Oral and written information; own consent after maturity check; 16/18/26 boundaries; append-only consent; human eligibility | Application; EPL 16–18 §§ |
| Immediate withdrawal by link, STOPP or staff | EPL 19 §; RSK-04 |
| Every inbound stored and reviewed; coded safety records; crisis block | Application p.1 |
| Click-to-send by a named clinician | Non-negotiable |
| Plans at activation; no response-dependent sends | Non-negotiable; RDR-03 |
| Allocation in alloc.assign() | I-07 |
| No interpretation, aggregation, AI, sleep computation | MDR; non-negotiables |
| I-01…I-12 | Non-negotiables |
| DPIA ≤2027-05-10; Art. 13, 28, 15, 30(2) | GDPR |
| No employer, union, reference-group or funder access | Application |
| Neutral domains, no trackers | Art. 32 |
| Region huvudman: samråd and tillstyrkan first | RS 2019-0549; ARK 2026/112 |
| Staff MFA; backups at a second provider; PITR drills | MCFFS 2026:11; Art. 32 |
| Departures table; release ID on every row | Transparency; CONSORT |
| No REQ row citing an unconfirmed entry `implemented`; its function off outside dev and CI | Method §7; REQ-GOV-011 |
| Method, register and owner directions to the controller as PDF/A at each gate | Method §7 |
| Change classes, tripwires, archive check under every entry | Method §3 |
| Points of no return passed only after confirmation | Method §4, §7 |

## (h) Gaps the plan misses

Run-1 gaps now covered by a proposed entry or decision: restores (C8); Art. 16/18/19 (B28); staff data (A2); Art. 34 via admin_notice (B27); orosanmälan scope (B7); phone reveal (A12); Q-36 vs PDL 3:14 (A6, H30); provider time (E2, H28); signed originals (D15); archive trigger (D12); BG §5 fallback (D11); WARC/1.0 (D9); statistician copies (C14); outage response (B27); log retention (C10); 72-h patch (A22); audit clause (A15); fail2ban and AIDE (A20); goal storage (A31); “extern granskning” (A29); phrase bank (F8); pilot lookup disclosure (B12); refusal rows (H34, fact 31). Other run-1 gaps stand as listed in the pre-direction report §(h).

New in run 2 and the gap fill:
1. Post-withdrawal inbound reached research exports (B13).
2. checkReqDbrGate reads the hand-set status (OD-1).
3. REQ-CON-003 reads completed pilot participants' phone_hmac (B12).
4. Rows J and L act during conduct (D1).
5. GCP assumed without a source (H25).
6. Staff names in the repository (OD-11, fact 16).
7. RSK-18 matching to an inactive-only number: flagged only.
8. BrB 24:4 not on file (fact 12; H29).
9. EUCS status rests on snippets; file before A14 is adopted.
10. C-367/19 support only.
11. 46elks per-user records unknown (letter A).
12. No address for the 112 route (PI acceptance).
13. Statement re-dating vs T9 freeze (A30).
14. REQ-DAT-016 already plans per-participant PDF/A (C16).
15. REQ-DOC-010 and REQ-GOV-006 are `implemented`; an unconfirmed entry cited by them trips checkReqDbrGate, so process-only entries need a planned REQ row (§l note).
16. No REQ row for host intrusion detection or anti-malware (A20, A21), the ad rule set (B15, B16) or the Q-22 cost table (A32).

## (i) Cross-field conflicts and dependencies

1. **Default huvudman.** Q-02 in January; build the same either way (D11, D12).
2. **Q-30** is the PI's (H9).
3. **Reminders.** Option B with the AR's Art. 5(1)(c) decision (H10).
4. **REQ-GOV-011.** Default-off flags (OD-8).
5. **Key file.** No separate export.
6. **PDF/A consent record.** F01 proposed PDF/A at consent as a stricter reading. F11's objection holds: which form is accepted for an electronically signed consent is Regionarkivet's decision under ARK 2026/92 (SQ-05), so criterion 1 fails. F03's cost point also holds: rendering in the worker adds one direct runtime dependency to that app's budget of about 25 (plan §7; WP01-T05), with veraPDF in CI only. Resolution: C16 is a robust design. The REQ-DAT-016 renderer is built with a consent-time trigger behind a default-off flag; SQ-05 is answered before G3; with no answer the record is rendered at export as planned. Cost: one-off ≈1 PD against the plan (≈3 against run 1).
7. **Web capture.** WARC 1.1 or WACZ (D9), counted once.
8. **Erasure.** C2; A6.
9. **Before the G0 samråd request:** one archive-checked CHG (rows I, M dropped; H keeps backups; A, C reworded; J, L in the first filing).
10. **Row J timing** resolved (D1).
11. **JF-18 b.** F08 calls the provider time no new item; F03 calls provider_created_at a new participant data item. Registration is reserved (method §5). Resolution: the AR first decides whether the provider time may be stored; the column is robust (E2); the date rule and scope are the registrator's (H28), with the strict defaults recommended.
12. **JF-04 h / JF-23 c:** follow F01; the orosanmälan row is H3's default. VER of SRC-LAW-03 is needed but does not settle it while Q-41 is open.
13. **40:7 g §.** Out of analysis packages (A13), marked in the restricted export (C7).
14. **JF-22 a.** F06 (C14).
15. **JF-19 d.** F06 (C15).
16. **JF-10.** F09 (B15, B16), only if ads run.
17. **Q-24.** F08 (H19).
18. **law_version.** F01 (F2).
19. **REQ-DOC-009.** Per migration tag (D10).
20. **G5 pen-test delta.** Q-22 budget choice.
21. **Number control.** T2–T4 robust (B20). The pilot T1 leg is cheap under the plan's own wording (≈20 calls, ≈0.3 PD), so H14 recommends keeping it; the RCT T1 leg stays with the AR.
22. **Backups.** F02 had an EU provider; F07 a Swedish data centre on “OSL 10:2a olämplighet; MCFFS 4:2 sovereignty”. The MCFFS 2026:11 4:2 allmänt råd only says “bör även beakta myndigheters rekommendationer som syftar till att stärka EU:s och Sveriges digitala suveränitet” (no location rule); the 10:2a prövning is the controller's; a Swedish-only requirement in a contract the authority pays for would also need a LOU check. Resolution: A16 robust (Swedish or EU-headquartered, no non-EU parent, compliance lock; Swedish preferred where available; location confirmed by the AR in the 10:2a section).
23. **Incident notice.** B27 runbook; the DPA figure is the PUA's (H32).
24. **46elks account controls.** A18, C5.
25. **Q-36.** PUA decides at G1 (H30), A6 the default.
26. **JF-14 period.** H17, C3.
27. **Depends on JF-01:** texts, IPS and memo lines, eID fallback, A6, journalhandling limb, route C, Q-08.
28. **Depends on Q-16:** JF-10, W-06/07/16/17, ad DPIA section, interest form, recruitment host, B15–B17.
29. **Depends on 46elks:** H5, number, C4, H4, A18, A25.
30. **G4 “file” date (2027-11-01):** Q-12 anchor, Q-16, B15, F-26, randomisation plan, crossover hold.
31. **IPS v1.0:** F-14 wording (G8), keyword list (G5), checklist at slots (G7), STOPP confirmation, F-16 per H6 (G4). Human edits under T19.
32. **Q-22 first** for everything priced.
33. **F-16 (F01 vs F05).** F05 adopts “F-16 not built” as the stricter MDR reading; F01 found it holds cleanly only with ISI-only cut-offs, because a PSS-10 cut-off (reverse-keyed items) makes hand-scoring risky for enrolment within the approved criteria (trial validity vs MDR, criterion 2). Resolution: G4 conditional; Q-07's displayed-sum part open until H6.
34. **Row C (F03 vs F07).** F03 ran rows B and C during conduct; F07 keeps G-08 and row G open as logging against minimisation, and row C sessions and rate-limit counters sit on the same conflict. Resolution: row B stricter (C12); row C built but run only after tillstyrkan and the controller's period (C10).
35. **JF-03 b (F04 vs safety).** Fixing necessity_other to BrB 24:4 gives secrecy more weight than the participant's care need in the non-acute cannot-consent case that OSL 25:13 exists for. Resolution: acute table stricter (A9); the non-acute case to the AR and PI (H29), B10 the default.
36. **Contract terms (F02, F08, F10 vs F03, F07, F10 entries).** One rule: contract clauses are robust proposals the controller decides at signature (A3, A7, A15, A33, C13).

## (j) Suggested order of work (no edits now)

**0. December 2026.** Owner adopts the method (OD-0) and chooses proposals; Claude Code drafts entries as `proposed` on a branch. The owner checks K-04/K-05 and drafts letter A; **Klara, as processor and the party that will hold the 46elks account (K-01), sends it** (reply ≈2027-01-15). PI asks KI IT. Phone Regionarkivet (lead time; D12). Take egenvarddev offline.

**1. First week of January 2027.** One meeting with frågor-till-PI.md; Q-02; archive clause; Q-22 table; five bundled e-mails (silence builds only in dev and CI, B26); letter E after F9.

**2. Owner decisions.** OD-1, OD-2, OD-3, OD-9, OD-10, OD-12 before the baseline; OD-4 in the key-custody ADR (≤2027-02-19) with A31; OD-11 before new documents.

**3. Baseline change set before G0 (2027-01-31).** Opinion order (H27); VER rule; watch list; G0 core and law flag; cuts; archive-checked CHG; 10-item samråd request; tag. G0 batch: D11, D12, D13, A32, A35, B26, F9, and H28 at PU-10.

**4. By 2027-02-19.** Key-custody ADR; framework ADR; AIDE, ClamAV, chrony, fail2ban (A20, A21).

**5. Before the G2 texts (early March).** JF-01 core and H3; H29; orosanmälan coverage; insurance; Q-05, Q-07 (H6), Q-10, Q-18, Q-29, Q-30, Q-31, Q-32, Q-40; reminders; receipt timing; IPS v1.0 wording; texts with B2, B21–B23, C1, C3, C19; named VER. G2 batch: B2, B21, B22, B23, C1, C3, C19, F10, G6.

**6. G2 → G3 (2027-08-16).** M-DPIA with 10:2a section and backup location (H4, H20, A16); SQ-05 answer (C16 flag); first framställan with J and L; H34 before the first prospect; pen test; WCAG review; H12; pilot-1.0 freeze 2027-06-15; pilot registration. G3 batch before the first production record: C16, D6, E1, E2 (with H28), C4, C5, B12, C2, A16, A36; H14 before the first pilot T1 invite.

**7. G4.** Q-16 with B15–B17; Q-12 anchor; F-26; randomisation plan; crossover hold; F-29; RDR-09b only under A; G4 batch.

**8. G5–G7.** Delta review; C18 if chosen; row K (C15); decommissioning samråd; archive delivery only after D9, C8, C11, D2, A6 confirmed; 46elks sub-account closed.

## (k) Stricter reading by design

**The direction, verbatim** (`docs/progress.md`, “Owner direction (stricter reading by design)”):

> “If there is a question that is difficult to answer but design implications are minor in scope (such as archiving an extra field from material that is already being archived), then perhaps we should solve that question via design and not legal advice or similar. Meaning we should always, in these instances, default to the stricter interpretation of the relevant regulatory framework.”

**Criteria** (method §4): interpretive; one stricter reading satisfies every framework; minor (≈3 PD one-off, no new data item, text, step, flow or recipient, and **negligible recurring effort**, applied here as automated or at most about one hour of human time a year and no fee); reversible with a named point of no return; recorded. Method §3 tries practice no less strict first; §5 reserves roles, contracts, registration and the controller's own decisions. The rule cuts both ways.

### Closed by stricter-default: 62 entries; 41 JF sub-questions

| Entry | ID | Reading adopted | Design change | PD | Questions closed |
|---|---|---|---|---|---|
| F2 | JF-05 b | EPL 18 § 2027 wording for every consent | No law_version | 0 | JF-05 b |
| F5 | JF-05 h | Lapse from decision date, enforced | Gate; tests | 0.25 | JF-05 h |
| B6 | JF-04 d, h | Personal duty; no third party told; no voluntary report | SOP | 0.1 | JF-04 d; h voluntary part |
| B3 | JF-06 h | Reinstatement on own statement | Refusal rule | 0.25–0.5 | JF-06 h |
| B28 | JF-06 d; Art. 18 | Art. 18 in full | restrict_processing | 1–1.5 | JF-06 d |
| A2 | Staff data | Own processing | Art. 30, DPIA lines | 0.25 | Staff-data coverage |
| B27 | JF-09 d; Q-23 | Processor awareness counts; 1-h threshold; threats count | Runbook 1 h / 8 h / 1-h outage; summary generated from patch log | 0.35–0.45 | JF-09 d; Q-23 response level |
| C2 | REQ-WDR-007 | Overwrite, not key destruction | One path | 0 | — |
| C11 | JF-07 a, f | Processor logs are records; destruction record Bevaras | Row G; template | 0.25 | JF-07 a, f |
| D1 | Rows J, L | Filed before they act | First filing | 0.1 | SQ-07 |
| D2 | JF-19 | Every deletion at processor is gallring | G7 wording | 0 | JF-19 a, b, c, f |
| C14 | JF-22 | No transfer by default; fallback meets both readings | Runbook; samråd | 0.25–0.5 | JF-22 a, d |
| C12 | WP16-T06 row B | A tillstyrkt row B executes at its frist | Row B scope; quarterly runs | 0.25 | — |
| D3 | RDR-18 pt 8 | Copy at approval | UTF-8 plus manifest | 0.25 | — |
| D4 | RDR-18 pt 12 | Storage changes are samråd triggers | Changes described in advance | 0.1 | JF-17 e |
| D5 | SQ-04 | Codes in clear text | Codebook | 0 | SQ-04 |
| D6 | RSK-25 | Setup counts as taking into use | No record before tillstyrkan | 0.25–0.5 | Q-37 setup part |
| D7 | WP19-T16 | “hållas uppdaterad” | CHG line | 0.1 | — |
| D8 | WP19-T12 | Strategy at introduction | Preamble | 0.1 | — |
| D9 | REQ-OPS-013 | Token pages are project website | WARC/WACZ | 1–1.5 | SQ-14; SQ-06 link pages |
| A9 | JF-23 d | Acute only under vital interest | Ground table | 0 | JF-23 d |
| A10 | JF-03 f | Scope per ground | Handbook | 0.1 | JF-03 f |
| B11 | JF-03 e | Advice only to FHV | None | 0 | JF-03 e |
| C7 | 40:7 g § | Treated as applying | Marking | 0 | — |
| A12 | Roles memo §9 | Art. 25(2) | Audited reveal | 0.5 | — |
| C6 | REQ-AUD-003 | HSLF-FS 4:2–3, 9–10 regardless | Analysis; follow-up | 1.0 | JF-01 f staff side |
| G1 | MK-26 | Categories are statements | T-10 clause | 0.05 | T-10 scope |
| G3 | IPS §5 | Every F-row change may touch integrity | One line per F-row | 0.1 (recurring ≈1–2 h over the project) | IPS §5 |
| G4 | F-16 | Software sum is an MDCG step-3 “yes”; adopted only with ISI-only cut-offs | F-16 not built; hand sum | 0 | None until H6 |
| C17 | REQ-ASM-005 | Licence covers archive and repository copies | INSTRUMENTS.md | 0.1 | Licence scope |
| C15 | JF-19 d | Removing the live copy is gallring | Row K | 0.25 | JF-19 d |
| A14 | JF-09 a, e | In scope; 4:3 duty to assess | Position table | 0.5–1 | JF-09 a, e |
| C8 | JF-14 b, c | Backups beyond use | Re-apply; dated record | 0.1 | JF-14 b, c |
| C9 | Row H | Keep the line | Unchanged | 0 | — |
| A18 | RDR-21 pt 8 | 4:21 admin logs | Quarterly review | 0.1 | — |
| A19 | REQ-OPS-002 | 4:28 on real data | Drill within 30 days | 0.5 | — |
| A20 | WP05-T07 | 4:29 needs more than a firewall | AIDE, fail2ban, auditd | 0.5–1 | WP05-T07 point |
| A21 | MCFFS 4:24 | Anti-malware exists, so used | ClamAV alert only | 0.5 | — |
| A23 | JF-16 f | LEK 9:27 only transient | None | 0.05 | JF-16 f |
| A24 | JF-16 g | Blocking possible, silent | Mapping test | 0 | JF-16 g |
| A25 | RDR-21 pt 8 | LEK binds 46elks | DPIA line | 0.1 | G3 LEK evidence |
| B13 | REQ-SAF-006 | EPL 19 § | Export predicate | 0.3 | — |
| A27 | JF-12 b; Q-15 | Neutrality covers content | Lint | 0.25 | JF-12 b |
| B14 | JF-12 d | Justification needed | Protocol | 0 | JF-12 d |
| A28 | JF-12 c, e | Every participant page covered; 11 §; union of EN versions | Validator | 0 | JF-12 c, e |
| A30 | REQ-ACC-002 | “spegla aktuella” | Two dates | 0.5 | — |
| B16 | JF-10 b, e, f | Strictest of DSA, EDPB, TTPA | Checklist | 0.25 | JF-10 b, e, f |
| B15 | JF-10 a | No targeting of 16–17 | 18–25 | 0 | JF-10 a |
| A31 | REQ-INT-006 | Goal is an answer value | Encrypted | 0.5–1 | — |
| F8 | Q-29 phrase bank | Material in the ethics pack | Item kind | (run 1) | Lint scope |
| D11 | BG-plan §5 | Fallback until signed | Roles line | 0 | Clause timing |
| D12 | Archive trigger | Any named Region huvudman or §5 fallback | Letter | 0.5 | Trigger wording (OD-2) |
| A32 | JF-08 | Any consideration is a kontrakt | Cost column | 0.25 | JF-08 a, c, d, f |
| A34 | JF-11 a | Patientskadelagen not relied on | Insurance e-mail | 0.1 | JF-11 a |
| F9 | JF-13 b | Every departure reported | Letter E | 0.25 | JF-13 b (a robust) |
| A35 | JF-08 e; Q-21 | Jäv | Non-tied decider | 0.25 | JF-08 e |
| F10 | RDR-22 pt 6 | Truthful description | AI sentence | 0.1 | Q-25 AI part |
| D13 | Plan §13 | Arkivförordningen 6 § | Check under KI (OD-9) | 0.1 | — |
| A36 | REQ-GOV-008 | Synthetic includes staff | Test SIMs etc. | 1.5 | Staging timing |
| B25 | gates.json | Law-based never carried | Law flag | 0.5 | — |
| B26 | Fact e-mails | Silence never closes | Tags | 0.1 | — |
| D10 | REQ-DOC-009 | Rule 4 currency | Per migration tag | 0.25–0.5 | — |

### Lenient defaults reversed (53, plus one error correction)

| # | ID | Before | Now | PD | Status |
|---|---|---|---|---|---|
| 1 | JF-05 h | PI calendar | Gate (F5) | 0.25 | Stricter |
| 2 | JF-06 a | Provision not named | B21 | 0.25 | Robust |
| 3 | JF-06 b | Approval suffices | Controller confirms | 0 | Reopened |
| 4 | JF-06 d | “gäller dock inte” | B28 | 1–1.5 | Stricter |
| 5 | JF-06 h | Staff reinstate | B3 | 0.25–0.5 | Stricter |
| 6 | JF-06 j | Short notice | B22 | 0.25 | Robust |
| 7 | JF-06 e | Blanket line | C1 | 0.1 | Robust |
| 8 | Q-17(a) | Silent on backups | C3 | 0.1 | Robust |
| 9 | WP19-T07 | EPM line | B23 | 0 | Robust |
| 10 | Q-27(b); JF-09 d | Controller figure; 2 h | B27 runbook; DPA figure H32 | 0.35–0.45 | Stricter |
| 11 | Staff data | Employers' records | A2 | 0.25 | Stricter |
| 12 | Rows J, L | Act after G7 (factual error) | D1 | 0.1 | Error corrected, not counted |
| 13 | JF-18 a, e | “Ringa betydelse” | Registrator decides, strict default (H28; E1) | 0.15 | Reopened |
| 14 | JF-22 a | Copy without samråd | C14 | 0.25–0.5 | Stricter |
| 15 | WP16-T06 | B, C left to G7 | Row B at frist (C12); row C via C10 | 0.5 | Stricter (row B) |
| 16 | RDR-18 pt 8 | Copy at G7 | D3 | 0.25 | Stricter |
| 17 | RDR-18 pt 9 | 2 days | 1 day in the annex (A7) | 0 | Robust |
| 18 | RDR-18 pt 12 | Yes/no | D4 | 0.1 | Stricter |
| 19 | WP19-T16 | At gates | D7 | 0.1 | Stricter |
| 20 | WP19-T12 | At G4 | D8 | 0.1 | Stricter |
| 21 | REQ-OPS-013 | PDF/A substitute | D9 | 1–1.5 | Stricter |
| 22 | JF-03 f | Coded record | A10 | 0.1 | Stricter |
| 23 | JF-03 b | 25 kap. list | H29 (B10 default) | 0.25 | Reopened |
| 24 | Roles memo §9 | Number in header | A12 | 0.5 | Stricter |
| 25 | MK-26 | Cut | G1 | 0.05 | Stricter |
| 26 | RDR-01 item 4 | Gates only | G2 (OD-12) | 0.25 + recurring | Robust |
| 27 | IPS §5 | Not assessed | G3 | 0.1 | Stricter |
| 28 | IPS §6 | Implied | H26 | 0 | Reopened |
| 29 | REQ-ASM-005 | Electronic only | C17 | 0.1 | Stricter |
| 30 | RDR-14 pt 7 | “Ordinary” | B12 | 0.25 | Robust |
| 31 | JF-09 e | Not required | A14 | in A14 | Stricter |
| 32 | JF-09 a | Scope unstated | A14 | 0.5–1 | Stricter |
| 33 | Row H | Line removed | C9 | 0 | Stricter |
| 34 | RDR-21 pt 1 | Sweden or EU | A16 | 0 | Robust |
| 35 | RDR-21 pt 8 | Log dropped | A18 | 0.1 | Stricter |
| 36 | REQ-OPS-002 | Quarterly | A19 | 0.5 | Stricter |
| 37 | MCFFS 4:24 | No antivirus | A21 | 0.5 | Stricter |
| 38 | R13 | DPO chooses | C5 | 0.1 | Robust |
| 39 | Q-24 | Deleted | H19 | 0.1 | Reopened |
| 40 | REQ-SAF-006 | Exported | B13 | 0.3 | Stricter |
| 41 | REQ-ACC-001 | Staff web internal | A26 (OD-12) | 2.5–3 | Robust |
| 42 | JF-12 b | Hostname | A27 | 0.25 | Stricter |
| 43 | REQ-ACC-002 | At reviews | A30 | 0.5 | Stricter |
| 44 | BG §5 | Late clause | D11 | 0 | Stricter |
| 45 | Letter F | Cut on KI | Narrowed | 0 | Reopened |
| 46 | Q-02 delegation | PI counts | Fact 16 | 0 | Reopened |
| 47 | JF-15 e | One DPA | A33 | 0 (≈1) | Robust |
| 48 | REQ-GOV-006 | Broad formalia | F11 (OD-12) | 0.5 | Robust |
| 49 | Plan §13 | Region only | D13 | 0.1 | Stricter |
| 50 | REQ-GOV-008 | Staff phones | A36 | 1.5 | Stricter |
| 51 | Fact e-mails | Silence settles | B26 | 0.1 | Stricter |
| 52 | REQ-SEC-010 | G3, G5 only | C18 (OD-12) | 1–1.25 | Robust |
| 53 | REQ-DOC-009 | G4, G7 | D10 | 0.25–0.5 | Stricter |
| 54 | REQ-CON-005 | No copy (FAQ read beyond its subject) | Copy offered (B2; H24) | 0.5 | Robust |

31 stricter, 15 robust, 7 reopened. The decliner reversal stays withdrawn (SQ-19, H34).

### Lenient assumptions still relied on

| ID | Lenient reading | Stricter reading and cost | Who |
|---|---|---|---|
| RDR-05 pt 8; JF-01 a, b, h | Login-free pages lawful | MFA/eID: 4–6 weeks, sub-processor, personnummer, amendment | JF-01 core |
| Q-10 | No eID at consent | BankID ≈20–30 PD | PI; EPM (H15) |
| MCFFS 4:18 | Possession links | As above | PUA (H22) |
| RSK-18, T1 leg | No check before T1 | Pilot T1: ≈20 calls, ≈0.3 PD (recommended); RCT all windows ≈4–8 coordinator PD, ≈480 contacts | AR (H14) |
| REQ-ASM-009, pilot | No identity check before follow-ups | ≈3 dev PD and a participant step | PI at G4 |
| RDR-09 B | Reminders to responders | Back to A: 2–3 + 5–10 PD | AR (H10) |
| Q-26 | Keys on the host | KMS 4–8 PD, sub-processor | PUA (H20) |
| Q-04 | No second SMS provider | 2–3 PD, sub-processor | Deferred |
| JF-16 c; S-08 | LEK operator only if refusal | Switch ≈1 PD before G2, 5–10 after G3 | AR (H5) |
| Q-17(e) | Operator executes | 2–3 PD, weaker least privilege | PUA (H18) |
| WP20-T07; SQ-12 | No separate pilot delivery | 2–3 PD, decrypted copy | Regionarkivet |
| JF-17 | Technical storage | Authority hosting ≫3 PD | Regionarkivet (fact 28) |
| JF-21 d | Anchors without AdES | Trust service | Arkivansvarig (fact 29) |
| SQ-19 | Decliners as coded counts (EPM FAQ, level 2) | Per-person record under Samtycken: archive-strict, conflicts with minimisation and EPM | Arkivansvarig via samråd; PI (H34); before the first prospect (G3) |
| WCAG 3.3.4 | Submissions not “test responses” | Confirm step ≈1 PD plus a participant step | AR (H23) |
| WCAG 2.2.1 | Essential exception | ≥20 h windows conflict with co-design | AR (H23) |
| WP18-T01 | GCP not binding | 3–6 PD plus monitoring | PI (H25) |
| Q-17(a) | 90-day lock (level 4) | Shorter conflicts with restorability | PUA (H17) |
| Q-24 | Klara registers (level 4) | Role reserved | PUA or Klara (H19) |
| Q-40(a) | 2030-01-01 | Latest date vs storage limitation | PI and PUA (H21) |
| JF-01 d | No risk call to all | 65–85 clinician hours, new step | PI (H6) |
| F04 gap | No 112 address | New data item | PI |
| REQ-ACC-001 staff web (only if OD-12 declines A26) | Digg kap. 6 l.45 (level 2) | A26: 2.5–3 PD + ≈0.25 PD a year | AR (step 5) |

### Questions kept open, and why

| Reason | Questions |
|---|---|
| **Conflict** (criterion 2) | JF-01 a, b, h; JF-03 b (secrecy vs care need, H29); JF-04 b, h, JF-23 c; JF-06 e and Q-36; JF-14 a, Q-17(a); JF-16 d and the history period; JF-19 e, JF-20 d, e, SQ-19, row 28; G-08 with row C; Q-17(e); REQ-INT-005; Q-07 sum part with a PSS-10 cut-off |
| **Not minor** (criterion 3, incl. recurring effort) | eID cluster; Q-26; Q-04; RSK-18; REQ-ASM-009; JF-17 fallback; JF-21 d; WP20-T07; GCP; WCAG 3.3.4; participant text (JF-04 f, JF-06 j, JF-10 d, JF-11 d, JF-14 e, JF-20 a, WP19-T07, REQ-CON-005, Q-30, Q-31, Q-32); recurring effort: G2, A26, C18, F11 (robust by owner choice) |
| **Not interpretive** | Q-02, JF-15 a–c; Q-22; Q-41 with JF-23 and JF-03 d, g; JF-02 (i), (iii), (iv), c, f; JF-16 a–c, e; JF-11 b–e; JF-13 c–e; JF-08 b; JF-17 a–d; JF-07 b, c; JF-01 c, d, e; JF-10 c, g; registration (Q-38, JF-18 a–e); contract clauses (A3, A7, A15, A33, C13 as robust proposals); Q-27 (a), (b); Q-21 licence; Q-17(b); C16's form (SQ-05); A4, A16 (10:2a); Q-05, Q-07, Q-18, Q-24, Q-29, Q-30, Q-40; facts in §e2 |

### Net effect

| Measure | Run 1 | Corrected run 2 |
|---|---|---|
| JF (153) | 90 closed, 63 open | 72 proposed closed by entry (19 / 41 / 12), 14 step 1, 67 open |
| Fully closed JFs | 8 | 3 (JF-09, 12, 22); JF-05 needs only VER and approvals |
| Open by route | Legal 5 | Legal 4; decisions 40; facts 15; conditional 8 |
| Q rows | 8 / 12 / 21 | 21 decision, 11 fact, 9 proposed closed (2 stricter); 7 partly closed |
| Huvudman decisions | 15 | 34 |
| Confirm-facts | 36 | 39 |
| Entries | — | 119 (62 / 48 / 9 / 0) |
| Effort added | — | ≈25–31 PD one-off against run 1 (sum once per §l entry; run-1 robust costs and F8's run-1 ≈1 PD excluded; C16 counted against run 1 at 2–3, ≈1 against the plan). Recurring: negligible for stricter entries; owner-chosen robust designs ≈0.25 PD/yr (A26), ≈3 h/yr (C18), ≈0.5–1 PD over 2027–2029 (G2), any extra ändringsansökan (F11; 2 000 kr, ≤35 days) |
| Avoided | ≈25–50 | A further ≈15–24 PD plus ≈1–1.5 late rework |
| Saving vs plan | 230–360 | ≈215–355 |

## (l) Draft register entries

If the owner adopts them (after OD-0), the 119 items become `proposed` entries DBR-001… without gaps, adopted by “Adopts:” clauses, each in the PR of its design change, confirmed by the named roles before production in a batch per gate (G0, G2, G3, G4), at once where a point of no return comes first.

**Register formalities the guard enforces (method §6; `tests/lib/basis.ts`):**
- An adopted entry's Design names at least one REQ row, and that row cites the entry back. The row must be `planned` or `in-progress`: REQ-DOC-010, REQ-GOV-006, REQ-DOC-001–003 are `implemented`, and checkReqDbrGate fails an implemented row that cites an unconfirmed entry. Process-only entries therefore cite a planned row, mostly REQ-DOC-006 (§14 documents) or REQ-DOC-005 (gate snapshot). **Flagged, no fitting planned row:** A20, A21 (host intrusion detection, anti-malware: propose a new REQ-SEC row), A32 (Q-22 cost table not a §14 document), B15, B16 (ad rule set: add a REQ row at G4 if ads run), D13 (natural row REQ-GOV-006 is implemented: propose a new planned row). **Weak fits:** A34, B26, D11, D12, D15.
- An entry whose frameworks touch arkiv, BG-plan, ARK or gallring names “RDR-18 pt 11 row N” in Design or Change control (the guard reads that exact form). Rows are given below. D4, D6, D11, D12 have no type row of their own; they cite row 28, 4 or 28 with pt 12 and are flagged.
- Cost states “one-off N PD” and “recurring: negligible” or “N PD per year”; a stricter-reading entry needs “recurring: negligible” and ≤3 PD.

Abbreviations: AR authorised representative; ark arkivansvarig; reg registrator; iss+PI IPS issuer with the PI. Cost = one-off PD / recurring (n = negligible).

### Entries per confirming role

| Role | Entries | Groups |
|---|---|---|
| AR (GDPR, DSL, OSL/TF, cybersäkerhetslagen, LOU, FL/KL, DOS-lagen, other; Q rows answered by the PUA) | 91 | A (33), B (28), C (24), D4, D6, E (2), G2, G8 |
| PI (ethics-approval scope; Q rows the PI answers) | 51 (+1 conditional, A27) | B (28), F (11), G (8), C1, C3, C17, C19 |
| ark (Regionarkivet via samråd where plan §13 requires) | 38 | C (24), D (13), E2 |
| iss+PI (MDR) | 9 | G (8), B28 |
| reg (OSL 5 kap.) | 3 | E1, E2, D15 |

Q rows are closed by the G0 pack §7 answerer for each row: PI (Q-01, Q-06, Q-07, Q-13, Q-14, Q-25, Q-29, Q-31, Q-32, Q-33); PI and statistician (Q-34); PI and PUA (Q-15, Q-18, Q-40); PI, with the owner drafting (Q-28); PUA (Q-17, Q-27, Q-36, Q-37, Q-39); PUA registrator (Q-38); forskningshuvudman (Q-19); Klara and PUA (Q-03, Q-23); owner, Klara and forskningshuvudman (Q-21). Answers from Klara and the owner are Q-row facts; the entries resting on them (A4, A35, B27) are confirmed by the PUA's AR only.

### A. Authorised representative (33)

| Entry | ID | Basis | Title | Design | REQ | Cost | Change control | Confirm | PoNR |
|---|---|---|---|---|---|---|---|---|---|
| A1 | JF-05 f | robust | Art. 8 not relied on | None | REQ-CON-006 | 0/n | n/a | AR | none |
| A2 | Staff data | stricter | Staff data named | Art. 30, DPIA, SOP | REQ-STU-002, REQ-DOC-006 | 0.25/n | Standard | AR | none |
| A3 | JF-02 e, g | robust (contract) | Annex measures; 10:2a on operator change | Annex; access review | REQ-DOC-006, REQ-OPS-009 | 0.25/n | Contract | AR | DPA signature |
| A4 | JF-02 h; Q-03 | robust | Disjoint person sets | Test | REQ-STU-003 | 0.25/n | Normal | AR | none |
| A5 | JF-02 (iii) | robust | Both OSL bases | None | REQ-SCH-016 | 0/n | n/a | AR | none |
| A7 | RDR-18 pt 9 | robust (contract) | Extract in 1 working day | Annex | REQ-DAT-011, REQ-DOC-006 | 0/n | Contract | AR | none |
| A8 | JF-01 c, d, g | robust | Vårdgivare journals its care | RDR-11 | REQ-STU-004, REQ-SAF-009 | 0/n | RDR-11 edit | AR | none |
| A9 | JF-23 b acute, d | stricter | Acute ground table | Handbook | REQ-SAF-009, REQ-SAF-005 | 0/n | n/a | AR | none |
| A10 | JF-03 f | stricter | Scope per ground | Handbook | REQ-SAF-005 | 0.1/n | n/a | AR | none |
| A11 | JF-03 c | robust | Consent or statute | None | REQ-SAF-005 | 0/n | n/a | AR | none |
| A12 | Roles memo §9 | stricter | Audited reveal | Action; test | REQ-STU-003, REQ-AUD-002 | 0.5/n | Kritisk (access control) | AR | none |
| A13 | JF-04 a, c | robust | Export filter | Filter | REQ-DAT-002 | 0.1/n | Kritisk (export) | AR | none |
| A14 | JF-09 a, e | stricter | All of 4 kap. | Table | REQ-DOC-004 | 0.5–1/n | Standard | AR | none |
| A15 | JF-09 b, c; Q-27(a) | robust (contract) | Annex checklist; supply-chain table | Annex; table | REQ-DOC-006, REQ-DOC-005 | 0.5/n | Contract | AR (H32) | DPA signature |
| A17 | RDR-21 pt 3 | robust | Controller names decrypter | None | REQ-DAT-001 | 0/n | n/a | AR | none |
| A18 | RDR-21 pt 8 | stricter | 46elks records reviewed | Access review | REQ-OPS-009 | 0.1/n | Standard | AR | none |
| A20 | WP05-T07 | stricter | AIDE, fail2ban, auditd | Provisioning | REQ-OPS-003 (flag) | 0.5–1/n | Normal | AR | none |
| A21 | MCFFS 4:24 | stricter | ClamAV alert only | Provisioning | flag | 0.5/n | Normal | AR | none |
| A22 | 4:31 | practice | 72-h patch start | Runbook | REQ-OPS-008, REQ-SEC-008 | 0/n | n/a | AR | none |
| A23 | JF-16 f | stricter | No LEK role replaces Art. 28 | None | REQ-SAF-006 | 0.05/n | n/a | AR | none |
| A24 | JF-16 g | stricter | Blocks not resent | Test | REQ-SCH-013 | 0/n | Normal | AR | none |
| A25 | LEK | stricter | LEK retention assumed | DPIA line | REQ-DOC-006 | 0.1/n | n/a | AR | none |
| A26 | JF-12 a staff part | robust (OD-12) | Staff web under DOS-lagen | CI, review, statement | REQ-ACC-001, REQ-ACC-002 | 2.5–3/0.25 PD per year | Normal | AR | none |
| A27 | JF-12 b; Q-15 | stricter | Neutral statement | Lint | REQ-ACC-002 | 0.25/n | Normal; T9 | AR (PI if in G2 pack) | none |
| A28 | JF-12 c, e | stricter | Participant pages; 11 §; union build | Validator | REQ-ACC-001 | 0/n | CI | AR | none |
| A29 | REQ-ACC-001 | practice | Own review (Digg) | Sample | REQ-ACC-001 | 0/n | G3 wording | AR | none |
| A30 | REQ-ACC-002 | stricter | Two dates | Stamps | REQ-ACC-002 | 0.5/n | Date exemption | AR | none |
| A31 | REQ-INT-006 | stricter | Encrypted goal | ADR; test | REQ-INT-006 | 0.5–1/n | ADR; T18 checked | AR | none |
| A32 | JF-08 a, c, d, f | stricter | Any consideration a kontrakt | Cost column | flag | 0.25/n | n/a | AR | none |
| A33 | JF-15 e | robust (contract) | One DPA per controller | WP19-T05 | REQ-DOC-006 | 0 (≈1)/n | Contract | AR of each | DPA signature |
| A34 | JF-11 a | stricter | No patientskadelag reliance | E-mail; G2 item | REQ-DOC-005 (weak) | 0.1/n | n/a | AR | none |
| A35 | JF-08 e; Q-21 | stricter | Jäv | Roles paragraph | REQ-DOC-006 | 0.25/n | n/a | AR | none |
| A36 | REQ-GOV-008 | stricter | Staging synthetic | SIMs, aliases | REQ-GOV-008 | 1.5/n | Kritisk | AR | none |

### B. Authorised representative and PI (28)

| Entry | ID | Basis | Title | Design | REQ | Cost | Change control | Confirm | PoNR |
|---|---|---|---|---|---|---|---|---|---|
| B1 | REQ-CON-001 | practice | 15–17 text | WP19-T07 | REQ-CON-001 | 0/n | Kritisk-Studie | PI; AR | none |
| B2 | REQ-CON-005 | robust | Participant keeps a copy | Download; PI text | REQ-CON-005 | 0.5/n | Kritisk (endpoint); Kritisk-Studie | PI (H24); AR | G2 submission |
| B3 | JF-06 h | stricter | Own-statement reinstatement | Rule; test | REQ-WDR-010 | 0.25–0.5/n | Kritisk | PI; AR | none |
| B4 | RDR-15 pt 2 | robust | Post-withdrawal call | Texts | REQ-WDR-001, REQ-SAF-005 | run 1 | Texts | PI; AR | first such record |
| B5 | JF-04 a–g | robust | “kan vara skyldiga”; coded row | Youth text | REQ-CON-001, REQ-SAF-009 | 0/n | T9 | PI; AR | first orosanmälan |
| B6 | JF-04 d, h | stricter | Personal duty | SOP | REQ-SAF-009 | 0.1/n | Kritisk-Studie | AR; PI | none |
| B7 | REQ-SAF-009 | practice | Any child | SOP | REQ-SAF-009 | 0.1/n | Kritisk-Studie | AR; PI | none |
| B8 | JF-15 d; JF-22 c | robust | Self-declaration | Script | REQ-ENR-006 | 0/n | Kritisk-Studie (G4) | AR; PI | none |
| B9 | Guardians | practice | Neither confirm nor deny | SOP | REQ-DOC-006 | 0/n | SOP | AR; PI | none |
| B11 | JF-03 e | stricter | FHV advice only | None | REQ-SAF-005 | 0/n | n/a | AR; PI | none |
| B12 | RDR-14 pt 7 | robust | Pilot text names check | Sentence | REQ-ENR-006, REQ-CON-001 | 0.25/n | Normal; T9 | PI; AR | first pilot consent |
| B13 | REQ-SAF-006 | stricter | Post-withdrawal inbound out | Predicate | REQ-SAF-006, REQ-DAT-002 | 0.3/n | Kritisk (export); Kritisk-Studie from G2 | PI; AR | pilot T1 lock |
| B14 | JF-12 d | stricter | Swedish-only justified | Protocol | REQ-ELG-001 | 0/n | Protocol | PI; AR | none |
| B15 | JF-10 a | stricter | Ads 18–25 | None | flag | 0/n | Kritisk-Studie | PI; AR | G4 application |
| B16 | JF-10 b, e, f | stricter | Ad checklist | RDR-12 text | flag | 0.25/n | Kritisk-Studie | AR; PI | G4 application |
| B17 | JF-10 d | robust | Click disclosed | G4 texts | REQ-ENR-002 | 0.1–0.25/n | Kritisk-Studie | AR; PI | first ad |
| B18 | Call script | robust | Neutral identity check | Script | REQ-ENR-004 | 0/n | Kritisk-Studie | PI; AR | none |
| B19 | WCAG 3.3.4 | robust | Confirm steps | None | REQ-WDR-003, REQ-CON-003 | 0/n | Kritisk-Studie | AR; PI | none |
| B20 | REQ-ASM-006 | robust | RCT T2–T4 control | None | REQ-ASM-006 | 0/n | Kritisk-Studie | AR; PI | first pilot T1 invite (H14) |
| B21 | JF-06 a, b | robust | Both bases | Slots | REQ-CON-006, REQ-CON-001 | 0.25/n | Normal | AR; PI | G2 submission |
| B22 | JF-06 j | robust | First-layer reply | Template | REQ-ENR-007 | 0.25/n | Normal | AR; PI | G2 submission |
| B23 | WP19-T07 | robust | Four clauses | Test | REQ-CON-001 | 0/n | Normal; T9 | AR; PI | G2 submission |
| B24 | JF-23; Q-41 | robust | Guard test; SOP table | Test | REQ-STU-003, REQ-SAF-009 | 0.25–0.5/n | Standard | AR; PI | G2 submission |
| B25 | gates.json | stricter | Law flag | Guard | REQ-DOC-005 | 0.5/n | Normal (human schema) | PI; AR | none |
| B26 | Fact e-mails | stricter | Silence never closes | Tags | REQ-DOC-005 (weak) | 0.1/n | n/a | AR; PI | none |
| B27 | JF-09 d; Q-23 | stricter | 1 h / 8 h runbook | Runbook | REQ-OPS-008, REQ-OPS-014 | 0.35–0.45/n | Standard | AR (DPA figure H32); PI (Art. 34 SMS) | none |
| B28 | JF-06 d | stricter | restrict_processing | Scope; tests | REQ-WDR-001, REQ-WDR-008, REQ-DAT-001 | 1–1.5/n | Kritisk; T3 (tier-B pause, F-20); RDR-15 pt 2 | AR; iss+PI | none |
| B29 | JF-06 c, f, g | robust | Run-1 designs recorded | None | REQ-ENR-003, REQ-WDR-001 | 0.1/n | n/a | AR; PI | none |

### C. Authorised representative and arkivansvarig (24)

| Entry | ID | Basis | Title | REQ | Cost | Change control (archive row) | Confirm | PoNR |
|---|---|---|---|---|---|---|---|---|
| C1 | JF-06 e | robust | Two references; case-by-case | REQ-WDR-005, REQ-WDR-007 | 0.1/n | T13; RDR-18 pt 11 row 21 | AR; ark; PI | first erasure; G2 |
| C2 | REQ-WDR-007 | stricter | Overwrite erasure | REQ-WDR-007, REQ-OPS-011 | 0/n | T13; RDR-18 pt 11 row 21; OD-4 | AR; ark | first erasure |
| C3 | JF-14 e | robust | Backup-tail clause | REQ-CON-001, REQ-OPS-002 | 0.1/n | Normal; RDR-18 pt 11 row 27 | AR; PI; ark | G2 |
| C4 | JF-16 d | robust | Delete-after-store flag | REQ-SAF-006, REQ-SCH-014 | 0/n | T13; RDR-18 pt 11 row 12 | AR; ark | first provider deletion |
| C5 | R13 | robust | 14-day history | REQ-SCH-017 | 0.1/n | T13; RDR-18 pt 11 row 12 | AR; ark | first purge |
| C6 | REQ-AUD-003 | stricter | HSLF-FS staff side | REQ-AUD-003, REQ-OPS-009 | 1.0/n | T13; RDR-18 pt 11 row 23 | AR; ark | none |
| C7 | 40:7 g § | stricter | Marking | REQ-SAF-005, REQ-DAT-001 | 0/n | RDR-18 pt 11 row 18 | AR; ark | none |
| C8 | JF-14 b, c | stricter | Restore re-applies | REQ-OPS-011, REQ-DAT-008 | 0.1/n | Kritisk; RDR-18 pt 11 row 27, row 21 | AR; ark | G7 record |
| C9 | Row H | stricter | Row H keeps backups | REQ-DAT-015 | 0/n | RDR-18 pt 11 row 27 | AR; ark | none |
| C10 | Rows G, C; G-08 | robust | Time-based retention; row C built, run after tillstyrkan and period | REQ-DAT-015, REQ-PRV-003 | 0.25/n | T13; RDR-18 pt 11 row 26, row 4 | ark; AR | first log or session gallring |
| C11 | JF-07 a, f | stricter | Logs are records; template | REQ-DAT-008, REQ-DAT-015 | 0.25/n | RDR-18 pt 11 row 26, row 21 | ark; AR | G7 |
| C12 | Row B | stricter | Row B during conduct | REQ-DAT-007, REQ-DAT-015 | 0.25/n | T13; RDR-18 pt 11 row 16 | ark; AR | first row-B run |
| C13 | JF-17 f, g | robust (contract) | Archive annex | REQ-DOC-006 | 0.25/n | Contract; RDR-18 pt 11 row 27, row 12 | ark; AR | DPA signature |
| C14 | JF-22 a, d | stricter | No transfer by default | REQ-DAT-001 | 0.25–0.5/n | Kritisk; RDR-18 pt 11 row 24 | ark; AR | first transfer |
| C15 | JF-19 d | stricter | Row K | REQ-DAT-015, REQ-DAT-007 | 0.25/n | T13; RDR-18 pt 11 row 8 | ark; AR | row-K run |
| C16 | JF-21 a; Q-17(d) | robust (OD-12) | Renderer with default-off consent-time trigger | REQ-DAT-016 | 1 (base: plan)/n | T13; RDR-18 pt 11 row 7; Kritisk-Studie; dependency budget | ark; AR | first consent (G3) |
| C17 | REQ-ASM-005 | stricter | Licence scope | REQ-ASM-005 | 0.1/n | Normal; RDR-18 pt 11 row 3 | PI; ark; AR | before G5 |
| C18 | REQ-SEC-010 | robust (OD-12) | Monthly re-tests; G6 granskning | REQ-SEC-010 | 1–1.25/≈3 h per year | Normal; T16 (operator runs prod-host checks); RDR-18 pt 11 row 28 | AR; ark | none |
| C19 | JF-20; JF-07 e | robust | Retention formula | REQ-CON-001 | 0/n | Kritisk-Studie; RDR-18 pt 11 row 7 | PI; ark; AR | first consent |
| A6 | Q-36; JF-07 g | robust | Bodies outside erasure | REQ-WDR-007, REQ-DAT-015 | run 1 | T13; RDR-18 pt 11 row 19 | AR (H30); ark | G7 |
| A16 | JF-14 f | robust | Second provider, SE or EU, lock | REQ-OPS-002 | 0/n | Kritisk; RDR-18 pt 11 row 27 | AR; ark | first locked backup |
| A19 | REQ-OPS-002 | stricter | Real-data drill | REQ-OPS-002, REQ-OPS-011 | 0.5/n | Kritisk; RDR-18 pt 11 row 27 | AR; ark | none |
| D1 | Rows J, L | stricter | Filed before acting | REQ-DAT-015 | 0.1/n | T13; RDR-18 pt 11 row 12, row 10 | ark; AR | first J/L deletion |
| D2 | JF-19 | stricter | Processor deletion is gallring | REQ-DAT-008, REQ-DAT-007 | 0/n | T13; RDR-18 pt 11 row 12, row 10, row 11 | ark; AR | G7 deletion |

### D. Arkivansvarig (13)

| Entry | ID | Basis | Title | REQ | Cost | Change control (archive row) | Confirm | PoNR |
|---|---|---|---|---|---|---|---|---|
| D3 | RDR-18 pt 8 | stricter | Copy at approval | REQ-INT-001, REQ-DAT-008 | 0.25/n | RDR-18 pt 11 row 3 | ark | G7 |
| D4 | RDR-18 pt 12; Q-37; JF-22 b | stricter | Samråd for unplanned changes | REQ-DOC-006 | 0.1/n | RDR-18 pt 11 row 28 (flag; pt 12) | ark; AR (Q-37) | none |
| D5 | SQ-04 | stricter | Clear-text codes | REQ-DAT-012 | 0/n | RDR-18 pt 11 row 24 | ark | none |
| D6 | RSK-25; Q-37 | stricter | No record before tillstyrkan | REQ-OPS-008 | 0.25–0.5/n | RDR-18 pt 11 row 4 (flag; pt 12) | ark; AR (Q-37) | none |
| D7 | WP19-T16 | stricter | Kept current | REQ-DOC-006 | 0.1/n | RDR-18 pt 11 row 28 | ark | none |
| D8 | WP19-T12 | stricter | Strategy at introduction | REQ-DOC-006 | 0.1/n | RDR-18 pt 11 row 28 | ark | none |
| D9 | REQ-OPS-013 | stricter | WARC/WACZ | REQ-OPS-013 | 1–1.5/n | T13; RDR-18 pt 11 row 29 | ark | G7 |
| D10 | REQ-DOC-009 | stricter | Schema per tag | REQ-DOC-009 | 0.25–0.5/n | RDR-18 pt 11 row 28 | ark | pilot package |
| D11 | BG §5 | stricter | Fallback | REQ-DOC-006 | 0/n | RDR-18 pt 11 row 28 (flag) | ark | none |
| D12 | Trigger | stricter | Any named Region huvudman | REQ-DOC-006 | 0.5/n | OD-2 adoption; RDR-18 pt 11 row 28 (flag) | ark; Regionarkivet (written answer) | first production record |
| D13 | Plan §13 | stricter | Check under KI | flag | 0.1/n | OD-9 adoption; RDR-18 pt 11 row 2 | ark (KI) | none |
| D14 | RSK-24 | robust | Host values in config | REQ-OPS-006 | 0/n | RDR-18 pt 11 row 28 | ark | none |
| D15 | Human records | robust | Controller holds originals | REQ-DOC-005 (weak) | 0/n | RDR-18 pt 11 row 2 | ark; reg | none |

### E. Registrator (2)

| Entry | ID | Basis | Title | REQ | Cost | Change control | Confirm | PoNR |
|---|---|---|---|---|---|---|---|---|
| E1 | JF-18 f; Q-38 | robust | Ledgers carry OSL 5:2 fields; neutral extract | REQ-DAT-014 | 0.15/n | Normal | reg; AR | none |
| E2 | JF-18 b column | robust | Both timestamps; extract follows H28 | REQ-DAT-014, REQ-SAF-006 | 0.25/n | Normal; RDR-18 pt 11 row 16 | AR (H28); reg; ark | first inbound registered |

### F. PI (11)

| Entry | ID | Basis | Title | REQ | Cost | Change control | Confirm |
|---|---|---|---|---|---|---|---|
| F1 | Q-09; JF-05 c, e | practice | No guardian path | REQ-CON-008 | 0/n | Normal | PI |
| F2 | JF-05 b | stricter | 2027 18 § | REQ-GOV-003 | 0/n | Normal | PI |
| F3 | JF-05 d | practice | Teach-back | REQ-CON-008, REQ-STU-002 | 0/n | Kritisk | PI |
| F4 | JF-05 i; JF-04 e | practice | No action at 18 | REQ-CON-009 | 0/n | none | PI |
| F5 | JF-05 h | stricter | Lapse gate | REQ-GOV-001, REQ-GOV-003 | 0.25/n | Normal | PI |
| F6 | REQ-CON-002 | practice | Fixed scopes | REQ-CON-002 | 0/n | Kritisk-Studie | PI |
| F7 | Re-information | robust | Re-consent only if EPM requires | REQ-CON-001 | 0/n | Kritisk-Studie | PI |
| F8 | Q-29 | stricter | Frozen phrase bank | REQ-FBK-002, REQ-INT-001 | run 1/n | Kritisk-Studie; T7 | PI |
| F9 | JF-13 a, b | stricter | Afa told of departures | REQ-GOV-012 | 0.25/n | none | PI |
| F10 | RDR-22 pt 6 | stricter | AI-development sentence | REQ-DOC-008, REQ-GOV-010 | 0.1/n | n/a | PI |
| F11 | Formalia | robust (OD-12) | Narrow formalia | REQ-GOV-001, REQ-GOV-005 | 0.5/≈5 min per text plus any ändringsansökan | Kritisk (schema) | PI |

### G. IPS issuer with the PI (8)

| Entry | ID | Basis | Title | REQ | Cost | Change control | Confirm |
|---|---|---|---|---|---|---|---|
| G1 | MK-26 | stricter | Categories line | REQ-GOV-007 | 0.05/n | Normal | iss+PI |
| G2 | RDR-01 item 4 | robust (OD-12) | Claims check on project texts | REQ-GOV-007, REQ-MDR-005 | 0.25/≈0.5–1 PD over 2027–2029 | Normal | iss+PI; AR; PI |
| G3 | IPS §5 | stricter | Line per F-row | REQ-GOV-009 | 0.1/n | IPS bump | PI; iss+PI |
| G4 | F-16 | stricter (conditional on ISI-only cut-offs) | No computed sum | REQ-ELG-002, REQ-DEV-004 | 0/n | T19 (human edit) | PI (H6); iss+PI |
| G5 | Q-30 wording | robust | Fixed keyword list | REQ-GOV-009, REQ-WDR-002 | 0/n | T19 | iss+PI; PI |
| G6 | JF-01 memo | robust | Memo under either answer | REQ-GOV-007 | 0/n | Normal | iss+PI |
| G7 | RDR-10 pt 1 | robust | Checklist at slots | REQ-SAF-001, REQ-SAF-004 | 0/n | IPS edits | PI; iss+PI |
| G8 | F-14 | robust | Optional interest form wording | REQ-ENR-002, REQ-GOV-009 | 0/n | Before IPS v1.0 | iss+PI; AR |

### Items whose closing needs a decision of the forskningshuvudman

1. **JF legal opinions.** The AR decides at G0 (H27): order only the JF-01 core. Each other sub-question leaves the order when its entry is confirmed, or at step 1 when its source is VER-signed or the approval issues: JF-02 a, b, (ii), d; JF-03 a; JF-04 a, c (with fact 17); JF-05 a, g, j, k; JF-06 i; JF-07 d; JF-14 d. Every run-1 closure now has a named entry (19) or a step-1 basis (10); none is left without one.
2. **Q rows.** Closed by the G0 pack §7 answerer: proposed closed Q-01, Q-06, Q-13, Q-33 (PI); Q-28 (PI; owner drafts); Q-34 (PI, statistician); Q-15 (PI, PUA); Q-25 (PI); Q-39 (PUA, deferred). Partly closed: Q-12, Q-14, Q-17 (c), Q-21, Q-23, Q-27, Q-37 (§b).

## Completeness check

| # | Finding | Checked against | Fix |
|---|---|---|---|
| 1 | Owner and Klara named as confirmers (D12, D13, A4, A35, B27; Q-03, Q-21, Q-23) | Method §2, §6; basis.ts NOT_CONFIRMING; G0 §7 | Owner reading recorded as adoption (OD-2, OD-9). D12: ark and Regionarkivet; D13: ark (KI). Klara/owner answers are Q-row facts; A4, A35, B27 confirmed by the AR. Owner row dropped from the role table; sheet wording changed. F03, F10 items corrected |
| 2 | Q rows both closed and open | F02, F05, F08, F09, G0 §7 | Q-36 decision (H30). Q-31, Q-32 decisions (H31) and removed from proposed closed. Q-21, Q-27, Q-37, Q-14 partly closed with open parts named (H31–H33, facts 14, 27). Q table and §a 5 recounted (21/11/9) |
| 3 | Proposed-closed Q rows with no route in the sheet | Sheet | Sheet 18 adds Q-06, Q-14, Q-33 and Q-28 (owner drafts); Q-36 is sheet 28 |
| 4 | B2 lenient basis unsupported | Vägledning p.38 l.954–956 (SHA-256 8c0cbaff…); FAQ (9879600a…) | B2 now robust: copy offered (≈0.5 PD); H24 and sheet 17 quote p.38; 0 practice-lenient entries; reversal 54 |
| 5 | E1, E2 rest on a reserved decision / new data item | Method §5; F03, F08 | E1, E2 robust; registration and date rule to the registrator, provider time to the AR (H28); JF-18 a–e open, f robust; Q-38 decision |
| 6 | G4 vs F01 PSS-10 caveat | F01 REQ-ELG-002; CLAUDE.md (bare sum allowed) | G4 conditional; Q-07 sum part open (H6); §i 33; sheet 6 caveat |
| 7 | C12 row C vs logging conflict | F07 G-08; method §4 | C12 row B only (0.25); row C into C10 (robust, run after tillstyrkan and period); §k conflict line |
| 8 | A16 basis overstated; A4 | MCFFS 2026:11 4:2 allmänt råd (PDF l.662–666); method §5 | A16 robust (SE or EU, location in 10:2a section); A4 robust; R9, R10, §i 22 reworded. LOU check unnecessary once no location is imposed |
| 9 | B10 secrecy vs care need | F04; BrB 24:4 not on file | Acute table stays (A9); non-acute case is H29 with B10 default; JF-03 b open |
| 10 | C16 criterion 1, dependency, cost | REQ-DAT-016; plan WP01-T05 (≤25 per app) | C16 robust behind a default-off flag; SQ-05 before G3; one runtime dependency in the worker; cost 1 PD against the plan (3 against run 1); §i 6 concedes criterion 1 |
| 11 | Recurring effort above negligible | basis.ts “recurring: negligible” | Rule stated (≈1 h a year, no fee). G2, A26, C18, F11 robust by owner choice (OD-12). G3 kept: ≈1–2 h over the project. B27 summary generated. §k net effect updated |
| 12 | Confirming roles incomplete | Method §6; basis.ts requiredRoles | D1, D2 add AR; A6, A16, A19 add ark; all five moved to group C; D4, D6 add AR (Q-37 by PUA); C19 adds AR. Totals 91/51/38/9/3 |
| 13 | Register formalities | basis.ts l.414, l.451, checkReqDbrGate | REQ column and RDR-18 pt 11 rows added in §l; note added. Partly rejected: citing REQ-DOC-010 or REQ-GOV-006 would trip the guard (both implemented); planned rows used and gaps flagged |
| 14 | Q-row answerers misstated | Method §6 | Reworded in intro, §l and sheet |
| 15 | JF-03 e counted as kept | §k B11 | Counted as stricter |
| 16 | 22 vs 24 in run-1 arithmetic | — | Pre-gap-fill figure was 24 (31+37+24 = 92). New movement statement in §b |
| 17 | VER-only items counted both ways | Method §3 step 1 | Own “Step 1” column (14) |
| 18 | Kept closures without entry | — | B29 added (JF-06 c, f, g); F1 lists JF-05 c, e; B5 JF-04 g; C19 JF-07 e, JF-20 b; A6 JF-07 g; A15 JF-09 b; D4 JF-22 b; B8 JF-22 c; JF-05 g, j, k, JF-06 i, JF-07 d, JF-14 d, JF-03 a, JF-02 a, b to step 1; JF-21 e and JF-18 b to open |
| 19 | 563 rows overstated | Field tables | §a 1 restated: 561 rows with no new question of their type; ≈79 carry a residual |
| 20 | Sheet gaps | Report §e2, §k | Fact 24 (sheet 33); 19 e completed; 50 adds row A window, SQ-06, row C; 53 adds Q-23 access; REQ-ASM-009 and SQ-19 added to both lists |
| 21 | Sheet recommendations where fields refused | F01, F04; JF-08 b | Sheet 24 asks only; sheet 30 rephrased |
| 22 | Cheap pilot T1 option hidden | REQ-ASM-006; F05 | H14, §k, sheet 38 show ≈0.3 PD and recommend keeping it for the pilot T1 |
| 23 | Contract terms uneven | Method §4 crit 1, §5 | A3, A7, A15, A33, C13 robust; JF-02 e, g, JF-09 c, JF-15 e, JF-17 f, g closed by robust design |
| 24 | Effort double-counted | §l | Recomputed once per entry: ≈25–31 PD; method in §k; sheet 3 updated; saving ≈215–355 |
| 25 | REQ-DOC-010 uncovered | Matrix (190 REQ) | Added to F11 as keep |
| 26 | Q-17(b) missing | G0 §7 | H34; Q table; fact 31; D1 |
| 27 | Letter A sender | Correspondence K-01 | Klara sends, owner drafts (§j, sheet 54) |
| 28 | Change classes and tripwires | F01, F02, F11 | B13 Kritisk (export), Kritisk-Studie from G2; A12 Kritisk (access control); B28 T3; C18 T16 |
| 29 | Verification log count | 11 logs | 146 rows, 73 changed; row 12 an error correction outside the count |


## fragorMd

# Frågor till PI – underlag för ett möte (2026-12-10, andra upplagan, rättad)

Bladet gäller studiesystemet för Afa Dnr 20260248 och ersätter första upplagan (`stages/2-synthesis-before-rule/`). Det innehåller bara frågor som återstår efter båda analysomgångarna och fullständighetskontrollen i report.md.

**Så används bladet.** Varje fråga har ett rekommenderat svar, formulerat så att **ja** stänger den. Svara annars med en mening. Inget är beslutat förrän den som svarar har protokollfört det. Tystnad räknas inte som svar eller bekräftelse.

**Registret för designunderlag.** Varje ”ja” till ett antagande och varje post i de tre sista avsnitten blir en post i `docs/regulatory/design-basis-register.md`.

- Ägaren beslutar bara att bygga posten i utveckling och CI (ägarens inriktning, aldrig en bekräftelse).
- Före produktion bekräftar den roll som svarar för regelverket: behörig företrädare för dataskydd, sekretess och övriga regelverk; arkivansvarig för arkiv; registrator för registrering; PI för etikgodkännandets omfattning; utfärdaren av avsiktsförklaringen tillsammans med PI för MDR.
- En Q-fråga i planen stängs av den som anges i kolumnen ”Svarar” i G0-underlaget §7 för just den frågan. Klaras och ägarens svar på Q-03, Q-21 och Q-23 är fakta; posterna som vilar på dem bekräftas av den behöriga företrädaren.
- Dataskyddsombudet ger råd men bekräftar inte.
- Bekräftelsen görs gärna samlat per registerversion vid en grind (G0, G2, G3, G4), utom för poster vars sista tidpunkt kommer före nästa grind.

## A. PI, för forskningshuvudmannen

1. **Ålder (Q-09):** 16–25 år; 16–17-åringar samtycker själva efter mognadsbedömning, vårdnadshavare kontaktas inte. *Rek: ja.*
2. **Huvudman (Q-02):** Genom KI:s och Regionens gemensamma rutin första veckan i januari: forskningshuvudmän, personuppgiftsansvarig, arkivansvarig myndighet, utfärdare av avsiktsförklaringen. Afa är inte personuppgiftsansvarig när anslagsvillkoren finns i akten. *Rek: ja; en personuppgiftsansvarig, en rekryterande huvudman, arkivklausul i januari.*
3. **Kostnader (Q-22):** En ensidig tabell (post, kSEK, betalare, grind) före G0 med drift, backup, penetrationstest, tillgänglighet, jurist, arkiv, försäkring, annonser och det den strängare tolkningen lägger till: cirka 25–31 utvecklardagar, testsimkort (cirka 300 kr), verktyg för PDF/A och webbarkivering. *Rek: ja (du och ägaren; Klara bidrar).*
4. **Kliniker (Q-08):** Studieklinikerna arbetar på huvudmannens uppdrag med studiekonton. Ange arbetsgivare, vilka som skickar återkoppling (legitimation), vem som ringer, datahanterare och andra person. *Rek: ja.*
5. **Tidigare praxis (JF-01, MDR):** Forskning där kliniker skickat meddelanden utan att det räknats som vård? Vad skrevs om medicintekniska produkter (NCT04771234, NCT05826002)? Kommer kategorierna på ansökans s. 2 ur Afas listor? *Svar med diarienummer.*
6. **Behörighet (Q-07):** Gränsvärden enligt protokollet. Gäller gränsvärdena bara ISI räknar systemet inte ut någon summa: granskaren summerar för hand från kodboken, utan anteckningar utanför systemet, och en andra delegerad person kontrollerar fall nära gränsen. Gäller ett gränsvärde PSS-10 (omvänt kodade frågor) väljer du mellan handsummering med andra kontroll och en visad summa enligt RDR-08. En delegerad kliniker bedömer akut risk. *Rek: ja; gränsvärden på ISI ger den enklaste vägen.*
7. **Primärt utfall (Q-05):** Återhämtningsformulär i båda armarna; dagliga registreringar som processmått; rad i avvikelsetabellen. *Rek: ja.*
8. **Sömnråd (Q-29):** Inga individuella sömnfönster; frasbanken fryses; stickprov varje månad. *Rek: ja.*
9. **Avsluta (Q-30):** Ingen STOPP- eller PAUS-rad i varje sms; STOPP fungerar alltid. *Rek: ja (alternativ: STOPP och PAUS i samma sms-del).*
10. **Påminnelser (RDR-09):** Två påminnelser till alla i båda armarna (alternativ B). *Rek: B; den behöriga företrädaren beslutar då om uppgiftsminimering (fråga 37).*
11. **Annonser (Q-16):** Körs betalda annonser, och med vilka pengar? *Rek: ja, bara 18–25 år; beslut senast 2027-11-01.*
12. **Registrering (Q-18):** Pilot och RCT på ClinicalTrials.gov, piloten före första samtycket. *Rek: ja (du och PUA).*
13. **Identifiering vid samtycke (Q-10):** Samtal och sms-länk, ingen BankID. *Rek: ja.*
14. **Projektavslut (Q-40 a):** 2030-01-01. *Rek: ja (du och PUA).*
15. **Anteckning efter säkerhetssamtal (RDR-11):** Arbetsgivarens journal, annars en säkerhetsakt utanför systemet. *Rek: ja; före G3.*
16. **GCP och monitor:** Inte tillämpligt; du håller studiepärmen. *Rek: ja.*
17. **Kopia av samtycket (REQ-CON-005):** Etikprövningsmyndighetens vägledning (s. 38) säger: ”forskningspersonen ska alltid kunna behålla ett exemplar av bägge”. Avslutningssidan erbjuder därför deltagaren en egen kopia av sitt samtycke och de texter hen godkände. Du formulerar texten och Etikprövningsmyndigheten godkänner den. *Rek: ja.*
18. **Standardval och beslut:** Ja till alla följande?
    - Kvittens och STOPP-bekräftelse skickas direkt (RDR-04).
    - Piloten har bara T0 och T1; ankaret för T2–T4 senast 2027-10-01 (Q-12).
    - Ingen DMC; du granskar skador varje vecka (Q-13).
    - Checklistans referensdag, sändfönster och länkgiltighet samskapas och fryses i pilot-1.0 senast G3 (Q-14).
    - Användbarhet bara via intervjuer (Q-31) och ingen biverkningsenkät; skador förblir klinikerkodade (Q-32).
    - Inga incitament. Svenska är behörighetskrav med motivering.
    - Inget personnummer och ingen registerlänkning (Q-06).
    - Telefonkontakt vid T4 är bara påminnelse (Q-33).
    - REDCap-breven skickas inte; KTA-frågan ingår i Q-11 (Q-28; ägaren skriver, du skickar).
    - Armkoderna till statistikern vid T1-låsningen (Q-34). Fokusgruppen egen ansökan (Q-01).
    - Crossover: ett uppskov med tak. Födelseårskontroll i RCT:n från G4.
    - Ingen jour på kvällstid; morgonkontroll och larm.
    - Checklistveckorna granskas vid återkopplingstillfällena. Pilottexten nämner den hashade nummerkontrollen. Bris 116 111 i ungdomstexten.

    *Rek: ja till alla.*
19. **Fakta:** (a) Intyg Klara som pdf. (b) Randomiseringslistan; statistikerns och listframtagarens arbetsgivare (Q-11, JF-22). (c) Krisnumren kontrollerade. (d) Sommartakt och julipaus (Q-35). (e) Vem verifierar källorna som signerade dokument, deltagartexter och registerposter vilar på: etikprövningslagen 18 § i båda lydelserna och SFS 2026:1229 punkterna 2–3, SoL 19 kap. 1 §, OSL 10 kap. 27–28 §§ och 40 kap. 7 g §, brottsbalken 24 kap. 4 § (finns inte i akten och ska arkiveras) och EU-domstolens mål C-427/24 punkterna 23 och 26–28? (f) Annonsbudget; andel 16–17-åringar. (g) Ägarens relation till Klara och jävsdeklarationerna (Q-21); ska systembeskrivningen nämna relationen?
20. **Afa (brev E, JF-13):** Brev E i januari med avvikelsetabellen och meningen om AI-stödd utveckling. *Rek: ja.*

## B. Forskningshuvudmannens behöriga företrädare, jurister, registrator och stödfunktioner (dataskyddsombudet rådfrågat)

21. **Leverantörskedja och incidentfrist (Q-27):** (a) Ni gör er egen bedömning av leverantörskedjan med biträdesbilagans checklista och tabellen per underleverantör. (b) Biträdet underrättar er inom en timme från att en namngiven operatör misstänker en incident, skriftligt inom 8 timmar eller kortare om ert PUB-avtal säger det; ett avbrott över en timme räknas som incident. Vilken frist anger ert PUB-avtal? *Rek: ja.*
22. **Vård eller forskning (JF-01):** Personalsidan byggs enligt HSLF-FS 2016:40 oavsett svar. Är återkoppling och granskning vård, krävs inloggning med flerfaktor, ska något journalföras och vem är vårdgivare? Skriftligt före mars 2027. Beställer ni rättsutlåtande? *Rek: bara om JF-01:s kärna, och bara om er juridiska funktion avböjer eller svarar ”vård”.*
23. **Ändamål (JF-23, Q-41):** Er formulering från egna studier, annars ”genomförande av insatsen” och ”deltagarsäkerhet” med art. 6.1 e och 9.2 g. Har orosanmälan företräde genom dataskyddslagen 1 kap. 6 §? *Rek: ja till båda.*
24. **Orosanmälan (JF-04):** Vilka i studiepersonalen omfattas av SoL 19 kap. 1 §, och bryter plikten forskningssekretessen även för uppgifter som bara finns i forskningsdata? *Skriftligt svar före G3.*
25. **Utlämnande utan samtycke utanför akut fara (JF-03 b):** När en deltagare inte kan samtycka men inte är i akut fara: lämnas uppgifter bara vid lagstadgad skyldighet (OSL 10 kap. 28 §) eller nödrätt (brottsbalken 24 kap. 4 §), med minsta möjliga uppgifter och en kodlista för alla huvudmän, eller får OSL 25 kap. 12–13 §§ användas när Regionen är huvudman? Det strängare valet skyddar sekretessen mer men ger deltagarens vårdbehov mindre vikt. *Rek: skyldighet eller nödrätt; beslutas av dig och PI före säkerhetsrutinen vid G3.*
26. **Utkontraktering (JF-02):** Bedömningen enligt OSL 10 kap. 2 a § i DPIA:n med eSams checklista; 46elks enligt 2 a § med 2 § som alternativ; ni anger vem som får dekryptera; säkerhetskopiornas plats (svenskt datacenter eller annan EU-leverantör utan ägare utanför EU) anges och bekräftas i avsnittet. *Rek: ja.*
27. **Företrädare och delegation (JF-15 c):** Vem undertecknar Ethix, PUB-avtal, DPIA och gallringsbeslut? Får PI bedöma ändringsansökan enligt protokollförd delegation? Vilken författning anger forskningsuppgiften? Godtar ni avsiktsförklaringen genom en mening ovanför underskriften i Ethix? *Rek: ja.*
28. **Radering (Q-36 och per begäran):** Återkopplingstexter lämnas utanför radering tills JF-01 är besvarad; telefonnumrets hash sparas i en sidotabell som skrivs över. Varje begäran diarieförs och ni beslutar; radering sker bara med ert beslut och ett gallringsbeslut, genom överskrivning. *Rek: ja; Q-36 senast G1.*
29. **Registrering (registrator, Q-38, JF-18):** Först: godtar den behöriga företrädaren att leverantörens ankomsttid lagras för varje inkommande sms? Sedan registrator: projektet är ett ärende; liggarna är registret; alla handlingstyper registreras utan undantag för handlingar av ringa betydelse; utgående sms upprättade när 46elks tar emot dem; inkommande inkomna när de når leverantören; utdraget röjer inte deltagande. *Rek: ja; vid G0.*
30. **Upphandling (LOU):** Om Klara inte får någon ersättning av något slag finns inget kontrakt. Finns någon ersättning beslutar ni upphandlingsväg utifrån värdet (JF-08 b). *Rek: ja till första ledet.*
31. **Försäkring (JF-11):** Omfattas forskningspersoner som inte är patienter, även 16–17-åringar på distans, och återkoppling, säkerhetskontakt och hänvisning i båda delstudierna? *Skriftligt svar krävs.*
32. **Säkerhet och tillgänglighet:** Hanterade enheter? Var lagras dekrypterade exporter? Länk till formuläret för tillgänglighetsbrister och myndighetens namn? Godtas egen granskning? *Rek: ingen IP-spärr; er forskningslagring; ja.*
33. **Forskningsstöd:** Har KTA eller KI:s forskningsstöd en checklista eller mall för MDR-bedömning?
34. **Säkerhetskopior (Q-17 a):** 90 dagar i compliance-läge; radering får verkan när låset löper ut; återställning tillämpar förstörelseregistret. *Rek: ja.*
35. **Verkställande av gallring (Q-17 e):** Operatören inom fem arbetsdagar efter beslut av två personer; avvikelsen från regel 6 anges i samrådet. *Rek: ja.*
36. **Nycklar (Q-26):** Ingen KMS/HSM; begränsningen anges i DPIA:n; backupnyckeln utanför värden. *Rek: ja.*
37. **Påminnelser till dem som svarat (om B i fråga 10):** Förenligt med uppgiftsminimering? *Rek: ja.*
38. **Telefonnummer före T1 (RSK-18):** I piloten bekräftar koordinatorn numret före T1 som planen redan säger (cirka 20 samtal, cirka 0,3 persondagar). I RCT:n kontrolleras T1 bara vid signal, om 46elks bekräftar att ett nummer vilar längre än glappet; full kontroll i RCT:n kostar cirka 4–8 koordinatordagar och 480 kontakter. *Rek: ja till båda.*
39. **E-legitimation (MCFFS 2026:11 4 kap. 18 §):** Personliga länkar utan e-legitimation. *Rek: ja.*
40. **46elks (JF-16):** Biträde för studien, egen ansvarig bara för trafikuppgifter; vägrar 46elks art. 28 byts leverantör; enbart operatör kräver uttryckligt beslut; utgående metadata 14 dagar; inkommande raderas efter lagring när arkivgrunden finns. *Rek: ja.*
41. **Nummer och domän (Q-24):** Klara registrerar och behåller minst fem år. *Rek: ja.*
42. **Tillgänglighet vid G3 (WCAG 3.3.4, 2.2.1):** Flödet behålls; redogörelsen anger rättning via personalen och länktider under 20 timmar. *Rek: ja.*
43. **Personaluppgifter:** Nya dokument anger roller; ska befintliga namn i kodförrådet tas upp i registerförteckningen? *Rek: ja.*
44. **Om annonser körs (JF-10):** Gemensamt ansvar med plattformen? Informationstexten anger att plattformen ser klicket.

## C. Arkiv (om Regionens arkivregler gäller)

45. **Tillämplighet:** Gäller Regionarkivets regler om en regionmyndighet bara deltar eller förvaltar medel? Ägarens inriktning för bygget är att reglerna gäller; arkivansvarig och Regionarkivet bekräftar. *Rek: ja, tills ni skriftligen svarar nej.*
46. **Ledtid (Q-37):** Hur lång tid tar samrådet? Produktionen har inga handlingar före tillstyrkan. *Ring i december.*
47. **Utlån (JF-17):** Teknisk lagring och inte utlån? *Rek: ja.*
48. **Samtycken (SQ-05, JF-21 d):** Vi bygger en PDF/A per deltagare som kan skapas när samtycket lämnas; funktionen är avstängd tills ni svarat. Krävs dokumentet vid samtycket, eller räcker det vid exporten? Räcker postens id och kedjans ankare utan avancerad underskrift? *Svar före G3; utan svar skapas dokumentet vid exporten.*
49. **Format (SQ-02, SQ-03):** CSV med lodstreck, UTF-8, koder i klartext med kodbok. *Rek: ja.*
50. **Första gallringsframställan (Q-17 b):** Raderna A, B, C, F, G, J och L nu. Rad A tillstyrks före första prospektet, standardfönster tre månader. Rad B (okända avsändare, SQ-06) verkställs under studien när fristen löpt ut. Rad C (sessioner, räknare) och rad G (tekniska loggar, 12 månader plus utredningstid) verkställs först när de är tillstyrkta och ni satt perioden. Rad H behåller säkerhetskopiorna. Avböjande (SQ-19): kodade räkningar eller en kodad post per person? *Rek: ja till raderna; kodade räkningar, svara nej om arkivreglerna kräver en post per person.*
51. **Projektdokument (rad 28):** Plan, matris och playbook är projektplaner; övrigt rapporter som bevaras? *Rek: ja.*
52. **Vid G4:** JF-19 e, SQ-17, SQ-18, SQ-12, Q-39 i avvecklingssamrådet.

## D. Klara Psykiatri

53. **Drift (Q-03, Q-23):** Juridiskt namn och organisationsnummer som biträde; VPS-leverantör (PUB-avtal, ISO 27001); säkerhetskopior hos en annan leverantör i Sverige eller med huvudkontor i EU, som skriftligen bekräftar Object Lock; drifttekniker och ersättare (minst en inte ägaren, ingen roll i studien eller vården); vem har produktionsåtkomst i dag; förvaltare senast 2027-01-31. *Rek: ja.*
54. **46elks och ersättning:** Villkoren för ert 46elks-konto; fakturerar Klara något, även vidarefakturerade kostnader? Brev A skickas från Klara som biträde; ägaren skriver utkastet och kontrollerar K-04/K-05. *Rek: ingen ersättning.*
55. **Kod och licens (Q-21):** Mallicens senast G3 och avtalskedjan vid G0 (ägaren, Klara, forskningshuvudmannen).

**Skickas utan möte:** brev A till 46elks från Klara (svar senast 2027-01-15) med art. 28, radering, portering, pris, incidentfrist, historikens lagringstid, loggar per användare, ankomsttid, spärr efter avslut, blockering i leveransrapporter, karenstid för nummer; en fråga till KI IT om SMS Connect.

## Antaganden enligt strängare tolkning (62)

Varje post får grunden ”strängare tolkning vald genom utformningen”. Vill ni ha mindre skrivs en ny post.

**Behörig företrädare:** personaluppgifter i registerförteckning och DPIA; uppgiftslämnande med fast uppgiftsmängd per grund; akuta åtgärder bara på vitalt intresse; telefonnumret efter loggad visning; hela MCFFS 2026:11 4 kap.; 46elks loggar granskas kvartalsvis; filintegritetsövervakning och blockering; skydd mot skadlig kod som bara larmar; ingen LEK-roll ersätter art. 28; blockerat sms skickas aldrig om; 46elks antas omfattas av LEK; alla deltagarsidor och intressesidan omfattas av DOS-lagen och steg hos tredje part bedöms enligt 11 §; neutral tillgänglighetsredogörelse; båda versionerna av EN 301 549; redogörelsen dateras vid varje driftsättning; personligt mål krypterat; all ersättning gör avtalet till kontrakt; patientförsäkringen förutsätts inte gälla; jäviga deltar inte i beslut om Klara; testmiljön utan verkliga personers uppgifter.

**Behörig företrädare och PI:** återkallelse återställs bara på deltagarens eget besked; anmälningsskyldigheten är personlig, ingen tredje part får veta, inga frivilliga anmälningar från forskningsdata; företagshälsovården får inga uppgifter; sms efter att deltagaren lämnat studien tas inte med i forskningsdata; kravet på svenska motiveras; annonser bara 18–25 enligt egen checklista; lagbaserade grindkriterier förs aldrig vidare; tystnad stänger aldrig; incidentunderrättelse inom en timme enligt biträdets rutin; begränsning enligt art. 18 fullt ut.

**Behörig företrädare och arkivansvarig:** radering genom överskrivning; HSLF-FS 2016:40 för personalen oavsett JF-01; orosanmälningsposter märks hemliga; återställning tillämpar förstörelseregistret; rad H behåller säkerhetskopiorna; biträdets loggar är handlingar och förstörelseprotokollet bevaras; rad B verkställs under studien; inga handlingar till annan myndighet utan sekretessprövning, samråd och avtal; pilotens poster bort bara enligt rad K efter G5; instrumentlicenserna täcker arkivexemplaret; första återställningsövningen med verkliga data inom 30 dagar; raderna J och L i första framställan; all radering hos biträdet är gallring.

**Arkivansvarig:** texterna arkiveras vid godkännande; ändringar av lagringssätt som inte beskrivits kräver samråd (behörig företrädare med, Q-37); koder i klartext; inga handlingar före tillstyrkan (behörig företrädare med); informationsredovisningen hålls aktuell; bevarandestrategi vid införandet; webbarkiv per release; schemabeskrivning per databasändring; Regionens regler från projektstart tills klausulen undertecknas; Regionens regler gäller om någon regionmyndighet är namngiven huvudman (ägarens inriktning för bygget; arkivansvarig och Regionarkivet bekräftar); arkivkontroll även under KI (KI:s arkivansvarig bekräftar).

**PI:** 18 § i 2027 års lydelse; godkännandet förfaller två år efter beslutsdagen; frasbanken fryst; Afa informeras om varje avvikelse; systembeskrivningen anger AI-stöd.

**Utfärdaren med PI (MDR):** promemorian anger hur kategorierna valdes; varje ändring av en funktionsrad får en bedömning av ändringsansökan; ingen behörighetssumma räknas ut om gränsvärdena bara gäller ISI (annars beslutar PI, fråga 6).

## Robusta utformningar som ersätter en tolkning

Fungerar oavsett svar; den angivna rollen bekräftar. Märkta (*) väljs av ägaren eftersom kostnaden överstiger kostnaden för att fråga.

- Biträdesbilagans klausuler (åtkomst från Sverige/EU, tystnadsförbindelser, utdrag inom en arbetsdag, 4 kap. 1–4 §§, ett PUB-avtal per ansvarig, arkivbilaga): ni beslutar när ni undertecknar. Behörig företrädare (arkivansvarig för arkivbilagan).
- Skilda personkretsar för drift och studie eller vård, med test. Behörig företrädare.
- Säkerhetskopior hos en andra leverantör i Sverige eller med huvudkontor i EU, platsen i 10:2a-avsnittet. Behörig företrädare och arkivansvarig.
- Rad C byggs men verkställs först efter tillstyrkan och er period. Arkivansvarig och behörig företrädare.
- Liggarna bär registreringsuppgifterna för alla typer; båda tidsstämplarna sparas (fråga 29). Registrator och behörig företrädare.
- Kopia av samtycket till deltagaren (fråga 17). PI och behörig företrädare.
- (*) PDF/A per deltagare vid samtycket, avstängd tills fråga 48 besvarats. Arkivansvarig och behörig företrädare.
- (*) Personalens webb under DOS-lagen. Behörig företrädare.
- (*) Säkerhetstester varje månad och en granskning vid G6. Behörig företrädare och arkivansvarig.
- (*) Formalia tolkas snävt. PI.
- (*) Texter i projektets namn kontrolleras mot avsett ändamål. Utfärdaren med PI.

## Antaganden som vilar på mildare praxis — kräver ert beslut

- Ingen kontroll av numret före T1 i RCT:n (fråga 38); i piloten rekommenderas kontroll.
- Ingen identitetskontroll före pilotens uppföljningar (REQ-ASM-009): cirka 3 utvecklardagar och ett deltagarsteg. PI vid G4.
- Avböjande sparas bara som kodade räkningar (fråga 50): konflikt mellan arkivregler och minimering; sista tidpunkt första prospektet (G3).
- Påminnelser även till dem som svarat (37). Nycklar på värden (36). Operatören verkställer gallring (35). Låsperiod 90 dagar (34). Ingen e-legitimation (39). Inloggningsfria sidor (22). WCAG (42). GCP (16). Klara registrerar nummer (41). Projektavslut 2030-01-01 (14). 46elks som operatör (40). Teknisk lagring (47). Ankarna utan avancerad underskrift (48). Ingen andra sms-leverantör. Ingen separat pilotleverans (52). Ingen riskbedömning per telefon för alla (6). Ingen adress för 112.
- Om ägaren inte väljer personalens webb: Digg kap. 6 som mildare praxis, beslut av behörig företrädare.

**Om registret.** Varje post bekräftas före produktion av den roll som anges, aldrig av dataskyddsombudet, ägaren eller Klara. Tystnad räknas inte som bekräftelse. Inget i bladet är ett rättsutlåtande, ett godkännande eller ett beslut.


## readmeMd

# README — design simplification analysis, 2026-12-10

**What this is.** This folder holds the design simplification analysis for the study system of Afa Försäkring Dnr 20260248, made under three owner directions of 2026-12-10: practice and budget (“needless debate of regulations need to be avoided”), stricter reading by design, and document the design basis.

**Analysis only.** No file in study-core, egenvard or journalsystem was changed by it; no VER, approval, gate or signature was recorded; `docs/gates.json` and `docs/regulatory/rdr-01-status.json` are unchanged. Every “closed” question is a proposal that becomes a `proposed` register entry under `docs/regulatory/design-basis-method.md`; the owner may adopt it for development and CI only; the controller-side role confirms it before production (never the DPO, the owner, the operator or Klara). A plan §15 Q row is closed by its G0 pack §7 answerer.

## How it was made

**Run 1** (`wf_49e893ec-6e7`): practice dossiers; per field (F01–F11) analyst, challenger, reconciler; synthesis (kept in `stages/2-synthesis-before-rule/`); a completeness check stopped by the new direction (`work/critic-work-stopped/`).

**Run 2** (`wf_f7f5616d-2bf`):
1. A stricter-reading pass per field.
2. A verifier per field applying method v0.2: 146 verification rows, 73 of which changed a decision or the questions it closes.
3. Synthesis: `report.md`, `frågor-till-PI.md`, this README.
4. Completeness critic and gap fill: 29 findings checked against the files and fixed or narrowed (report.md, “Completeness check”). Main effects: no entry rests on the owner or Klara as confirmer; contract clauses, the reserved 10:2a and registration questions, and entries with more than negligible recurring effort became robust designs; B2 (consent copy) became robust after EPM Vägledning p.38; a step-1 column separates statute-only JF items; register formalities (REQ row, RDR-18 pt 11 row) added; the field tables in `fields-strict/` carry the corrections.

**Method documents:** `design-basis-method.md` v0.2 (decision order, five criteria, reserved decisions, confirming roles, production gate) and `design-basis-register.md` v0.2 (no entry yet).

## Layout

- `report.md` (final): (a) answer; (b) counts and JF table; (c) robust designs; (d) run-1 assumptions; (e) what remains; (f) cuts and owner decisions; (g) must stay; (h) gaps; (i) conflicts; (j) order of work; (k) stricter reading; (l) draft entries by confirming role; completeness check.
- `frågor-till-PI.md` (final): Swedish question sheet, with lists of stricter readings, robust designs and lenient practices for the controller.
- `ARCHIVE.md`; `fields-strict/` (verified tables with gap-fill corrections); `stages/`; `agents/`; `work/`.

## Vocabulary

Proposals: keep, simplify, assume-default, robust-design, stricter-default, confirm-fact, huvudman-decision, legal-opinion, cut, defer.

Register bases: `practice` (filed level 1–3 source), `stricter-reading`, `robust-design`, `practice-lenient` (none after the gap fill). JF items settled by statute or an approval once VER-signed are “step 1”, not entries.

## Limits

- Effort figures are judgements (±50 %). Totals in report.md are summed once per §l entry.
- Web facts are dated search snippets unless a filed copy is cited. Unreachable hosts: www.riksdagen.se and certification.enisa.europa.eu (run 2); 46elks.com, staff.ki.se, medarbetare.ki.se, clinicaltrials.gov, jmir.org, neqscale.com, iterapi.se (run 1).
- De-duplication involves judgement; merges are in report.md §(i).
- Nothing here is legal advice, an approval or a decision. No therapeutic or efficacy claims are made.


## fieldCorrections

37 rows

| # | field | item |
|---|---|---|
| 1 | F01-ethics-consent-minors | {"id": "REQ-CON-005; WP08-T04 (receipt page)", "previousProposal": "simplify", "questionType": "interpretation", "decision": "keep-question-not-minor", "reversesLenient": true, "stricterReading": "EPM Vägledning p.38 (EPM-Vagledning-om-etikprovning.txt l.954–956, SHA-256 8c0cbaffdfde691e…): 'forskningspersonen ska alltid kunna behålla ett exemplar av bägge', read as a lasting copy of the participant's own consent and the texts agreed to. The e-consent FAQ ('inget krav på visst format') concerns the form of consent, not keeping a copy, so no level 1–3 practice supports the lenient reading.", "conflictNote": "A copy needs participant text and a token endpoint (criterion 3), and the text is the PI's (method §5), so it is a robust design, not a stricter default. Scopes in the welcome SMS would conflict with neutral SMS (OSL 12 kap. 3 §).", "designChange": "Robust design (B2): the completion page offers the participant's own consent record through the consent token: the C16 PDF/A if its flag is on, otherwise the exact approved texts with time and scopes. [PLATSHÅLLARE] wording for the PI.", "effortPD": "≈0.5 one-off; recurring negligible", "questionsClosed": [], "residualQuestion": "The PI decides the text with the G2 texts (H24); EPM approves; the authorised representative confirms.", "newProposal": "robust-design", "newHandling": "Run 1's static pages without a copy are reversed; offering the copy meets every reading of Vägledning p.38. No practice-lenient entry.", "riskIfStricterIsWrong": "≈0.5 PD and one sentence EPM might not require.", "basisIfEntry": "robust-design", "confirmationNeededFrom": "PI (text; H24); authorised representative", "changeControl": "Kritisk (public endpoint); Kritisk-Studie from G2; T9 after the freeze", "pointOfNoReturn": "G2 submission (text)", "scopeTests": {"withinExistingFunctions": true, "noNewParticipantData": true, "noNewParticipantTextOrStep": false, "noNewDataFlowOrRecipient": true, "noNonNegotiableBreach": true, "withinEffortThreshold": true, "reversible": true}} |
| 2 | F01-ethics-consent-minors | {"id": "JF-21; REQ-DAT-016; WP16-T10; Q-17(d) (per-participant PDF/A consent record)", "previousProposal": "robust-design", "questionType": "mixed", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "ARK 2026/92 §1.3 and §3.2 read as requiring a PDF/A made at consent for a simply signed consent.", "conflictNote": "Which form Regionarkivet accepts is its decision under ARK 2026/92 (SQ-05), so criterion 1 fails (F11). Consent-time rendering adds one direct runtime dependency to the worker app's budget of about 25 (WP01-T05); veraPDF runs in CI only.", "designChange": "Robust design (C16): the REQ-DAT-016 renderer with a consent-time trigger behind a default-off flag; with the flag off the record is rendered at export as planned. Ledger row stays the original; veraPDF golden test.", "effortPD": "one-off ≈1 PD against the plan (≈3 against run 1); recurring negligible", "questionsClosed": ["JF-21 a (proposed, robust-design)"], "residualQuestion": "SQ-05 before G3 (JF-21 b, c; Q-17(d)). JF-21 d to the arkivansvarig. JF-21 e only if BankID signing.", "newProposal": "robust-design", "newHandling": "Build the trigger off; switch it on only if SQ-05 requires rendering at consent and the entry is confirmed. Owner chooses it (OD-12).", "riskIfStricterIsWrong": "≈1 PD for a trigger that stays off.", "basisIfEntry": "robust-design", "confirmationNeededFrom": "arkivansvarig; authorised representative (Q-17 answered by the PUA)", "changeControl": "T13 with the archive check; RDR-18 pt 11 row 7; Kritisk, Kritisk-Studie from G2; dependency-budget test", "pointOfNoReturn": "First consent in production (G3): SQ-05 answered and entry confirmed before; with no answer the flag stays off.", "scopeTests": {"withinExistingFunctions": true, "noNewParticipantData": true, "noNewParticipantTextOrStep": true, "noNewDataFlowOrRecipient": true, "noNonNegotiableBreach": true, "withinEffortThreshold": true, "reversible": true}} |
| 3 | F01-ethics-consent-minors | {"id": "REQ-ELG-002; F-16; RDR-08 (sum exception); Q-07 (displayed sum)", "previousProposal": "huvudman-decision", "questionType": "role-or-reserved-decision", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "No displayed number (MDCG 2019-11 step 3), removing F-16.", "conflictNote": "Holds cleanly only with ISI-only cut-offs; a PSS-10 cut-off makes hand-scoring risky for enrolment within the approved criteria.", "designChange": "", "effortPD": "0", "questionsClosed": [], "residualQuestion": "The PI fixes the cut-offs (H6, G2). ISI-only: F05's G4 is the recommended default. PSS-10: the PI chooses between hand sum with second check and the bare sum under RDR-08. Q-07's sum part stays open until then.", "newProposal": "huvudman-decision", "newHandling": "PI decision; G4 conditional.", "riskIfStricterIsWrong": "", "basisIfEntry": "none", "confirmationNeededFrom": "none", "changeControl": "T4 and RDR-08 if the sum stays; T19 if F-16 is removed", "pointOfNoReturn": "none"} |
| 4 | F02-data-protection | {"id": "JF-06(b), (c), (d), (f), (g), (h), (i), (j)", "previousProposal": "assume-default", "questionType": "interpretation", "decision": "stricter-default", "reversesLenient": true, "stricterReading": "(d) A research objection restricts processing until the controller decides; non-research objections take effect at once. (h) Reinstatement only on the participant's own statement.", "conflictNote": "(d), (h) consistent with GDPR, EPL 19 §, arkivlagen, OSL, MDR. (j) is prospect text (robust). (b) is the controller's basis.", "designChange": "(d) restrict_processing (B28). (h) RDR-15 pt 7 (B3). (j) reply template (B22). (c), (f), (g) recorded in one robust-design entry (B29).", "effortPD": "0.25 for (j); ≈0.1 for B29", "questionsClosed": ["JF-06(d)", "JF-06(h)", "JF-06 c, f, g (robust-design entry B29)"], "residualQuestion": "(b) with JF-06(a). (i) settled at step 1 once SRC-LAW-02 Art. 20(3) is VER-signed. (d) per-case decisions stay with the controller.", "newProposal": "stricter-default", "newHandling": "(d), (h) stricter entries; (c), (f), (g) entry B29; (i) step 1; (j) robust.", "riskIfStricterIsWrong": "A pending objection briefly keeps one participant out of exports.", "basisIfEntry": "stricter-reading", "confirmationNeededFrom": "authorised representative; PI", "changeControl": "Kritisk (withdrawal service); RDR-15 pts 5, 7", "pointOfNoReturn": "none; (j) G2 submission", "scopeTests": {"withinExistingFunctions": true, "noNewParticipantData": true, "noNewParticipantTextOrStep": true, "noNewDataFlowOrRecipient": true, "noNonNegotiableBreach": true, "withinEffortThreshold": true, "reversible": true}} |
| 5 | F03-secrecy-records-archives | {"id": "JF-02 (i),(ii),(iv), c–g; RDR-21 pt 3; Q-23 (owner as deputy)", "previousProposal": "huvudman-decision", "questionType": "mixed", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "e: every JF-02 e measure; g: 10:2a redone also when the operator set changes.", "conflictNote": "The annex clauses are contract terms the controller decides at signature (method §5), so they are a robust-design proposal: the clause text holds under every reading. The (i)/(iv) prövning is the controller's.", "designChange": "WP19-T05 annex: Sweden/EU access, signed undertakings; access-review step re-confirms the 10:2a section on operator change (A3).", "effortPD": "≈0.25 one-off; negligible recurring", "questionsClosed": ["JF-02 e (robust)", "JF-02 g (robust)"], "residualQuestion": "The 10:2a section by the authorised representative (H4).", "newProposal": "huvudman-decision", "newHandling": "DPIA 10:2a section (H4); e, g as robust contract clauses.", "riskIfStricterIsWrong": "Redundant clauses.", "basisIfEntry": "robust-design", "confirmationNeededFrom": "authorised representative", "changeControl": "Contract annex; access-review routine", "pointOfNoReturn": "DPA signature"} |
| 6 | F03-secrecy-records-archives | {"id": "JF-02 h; Q-03 (role separation)", "previousProposal": "robust-design", "questionType": "mixed", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "Considered: any overlap takes the assignment outside 10:2a. That is part of the controller's reserved 10:2a prövning (criterion 1).", "conflictNote": "Disjoint sets work under every 10:2a answer, so robust design.", "designChange": "REQ-STU-003 test: an operator holds no other study role; access review; disjoint person sets in the operator DPA (A4).", "effortPD": "≈0.25", "questionsClosed": ["JF-02 h (proposed, robust-design)"], "residualQuestion": "Klara and the PUA answer Q-03 and Q-23 at G0 (facts). If disjoint sets cannot be staffed, the authorised representative decides in the 10:2a section.", "newProposal": "robust-design", "newHandling": "Disjoint person sets enforced; staffing facts at G0.", "riskIfStricterIsWrong": "One more non-clinical person on the rota.", "basisIfEntry": "robust-design", "confirmationNeededFrom": "authorised representative", "changeControl": "Normal (WP06-T02)", "pointOfNoReturn": "none"} |
| 7 | F03-secrecy-records-archives | {"id": "JF-18; Q-38; PU-10", "previousProposal": "confirm-fact", "questionType": "role-or-reserved-decision", "decision": "keep-question-not-interpretive", "reversesLenient": true, "stricterReading": "Considered: OSL 5:1 strictly (every type, no ringa betydelse, upprättat at acceptance). Registration is reserved to the controller and decided by the registrator (method §5; Q-38), so criterion 1 fails.", "conflictNote": "The provider timestamp is disputed as a new data item (F03 vs F08); the authorised representative decides.", "designChange": "Robust design (E1): the ledgers carry the OSL 5:2 fields for every type; the REQ-DAT-014 extract carries no study code, phone hash or derived ID.", "effortPD": "≈0.15", "questionsClosed": ["JF-18 f (robust)"], "residualQuestion": "Registrator at G0 (H28): one ärende, ledgers as register, all types registered, upprättat at 46elks acceptance, inkommen on arrival at the provider. Closes JF-18 a, c, d, e.", "newProposal": "robust-design", "newHandling": "Ledgers ready for any answer; strict defaults recommended to the registrator.", "riskIfStricterIsWrong": "", "basisIfEntry": "robust-design", "confirmationNeededFrom": "registrator; authorised representative", "changeControl": "Normal (REQ-DAT-014 spec)", "pointOfNoReturn": "none"} |
| 8 | F03-secrecy-records-archives | {"id": "RDR-18 pt 9; REQ-DAT-011", "previousProposal": "keep", "questionType": "contract-or-agreement", "decision": "keep-question-not-interpretive", "reversesLenient": true, "stricterReading": "TF 2:15–16 'skyndsamt': processor share at most 1 working day.", "conflictNote": "A DPA annex term, decided by the controller at signature; recorded as a robust contract proposal.", "designChange": "DPA annex: extract within 1 working day (A7).", "effortPD": "0", "questionsClosed": [], "residualQuestion": "The controller signs the annex.", "newProposal": "robust-design", "newHandling": "Clause proposed for the controller's contract.", "riskIfStricterIsWrong": "Faster turnaround than needed.", "basisIfEntry": "robust-design", "confirmationNeededFrom": "authorised representative", "changeControl": "Contract annex", "pointOfNoReturn": "none"} |
| 9 | F03-secrecy-records-archives | {"id": "RDR-21 pt 13; WP19-T05 (archive clauses)", "previousProposal": "keep", "questionType": "contract-or-agreement", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "RS §2.8–2.9 substance applies whatever the utlån answer.", "conflictNote": "Contract terms, decided at signature; worded as processing terms so JF-17 a is not prejudged.", "designChange": "One-page archive annex (C13).", "effortPD": "≈0.25", "questionsClosed": ["JF-17 f (robust)", "JF-17 g (robust)"], "residualQuestion": "The controller signs the DPA.", "newProposal": "robust-design", "newHandling": "Robust contract proposal.", "riskIfStricterIsWrong": "Duplicate clauses.", "basisIfEntry": "robust-design", "confirmationNeededFrom": "arkivansvarig; authorised representative", "changeControl": "Contract; RDR-18 pt 11 row 27, row 12", "pointOfNoReturn": "DPA signature"} |
| 10 | F03-secrecy-records-archives | {"id": "WP16-T06 (type-level gallring engine); ARK 2026/112 rules 5–6", "previousProposal": "simplify", "questionType": "interpretation", "decision": "stricter-default", "reversesLenient": true, "stricterReading": "A tillstyrkt row B executes at its frist during conduct (Art. 5(1)(e); RS §2.7).", "conflictNote": "Row C (sessions, rate-limit counters) sits on the logging-vs-minimisation conflict with G-08, so it is not adopted here; it is built and run only after tillstyrkan and the controller's period (C10, robust).", "designChange": "Row B scope and quarterly two-person runs entered in the destruction register (C12).", "effortPD": "≈0.25 one-off; negligible recurring", "questionsClosed": [], "residualQuestion": "Rows B, C tillstyrkt; the controller sets row C's period with G-08.", "newProposal": "stricter-default", "newHandling": "Row B during conduct; row C via C10.", "riskIfStricterIsWrong": "A few quarterly approvals.", "basisIfEntry": "stricter-reading", "confirmationNeededFrom": "arkivansvarig; authorised representative", "changeControl": "T13 with the archive check; RDR-18 pt 11 row 16", "pointOfNoReturn": "First row-B run", "scopeTests": {"withinExistingFunctions": true, "noNewParticipantData": true, "noNewParticipantTextOrStep": true, "noNewDataFlowOrRecipient": true, "noNonNegotiableBreach": true, "withinEffortThreshold": true, "reversible": true}} |
| 11 | F03-secrecy-records-archives | {"id": "JF-21; Q-17(d); REQ-DAT-016; WP16-T07", "previousProposal": "defer", "questionType": "mixed", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "Considered: PDF/A at consent (ARK 92 §1.3, §3.2).", "conflictNote": "Regionarkivet decides the form (SQ-05). Aligned with F01's C16.", "designChange": "C16 robust; the consent CSV carries ledger row and anchor IDs either way.", "effortPD": "≈0.1 (IDs); C16 counted in F01", "questionsClosed": [], "residualQuestion": "SQ-05 before G3; JF-21 d to the arkivansvarig (AdES).", "newProposal": "robust-design", "newHandling": "Follows C16; JF-21 d stays open.", "riskIfStricterIsWrong": "", "basisIfEntry": "robust-design", "confirmationNeededFrom": "arkivansvarig", "changeControl": "T13; RDR-18 pt 11 row 7", "pointOfNoReturn": "First pilot consent (G3)"} |
| 12 | F03-secrecy-records-archives | {"id": "RDR-18 pt 12; Q-37; WP19-T15; samrådsunderlag-regionarkivet.md; G0 criterion 15; G3 tillstyrkan criterion", "previousProposal": "keep", "questionType": "interpretation", "decision": "stricter-default", "reversesLenient": true, "stricterReading": "RS §2.1: storage and system changes are samråd triggers.", "conflictNote": "Security vs availability resolved by describing fallbacks in advance.", "designChange": "Samrådsunderlag §1 describes the G4 window and fallback providers (D4).", "effortPD": "≈0.1", "questionsClosed": ["JF-17 e"], "residualQuestion": "Tillstyrkan; lead time (fact 27).", "newProposal": "stricter-default", "newHandling": "As run 2.", "riskIfStricterIsWrong": "An extra samråd request.", "basisIfEntry": "stricter-reading", "confirmationNeededFrom": "arkivansvarig; authorised representative (Q-37 is answered by the PUA)", "changeControl": "Own CHG with the archive check; RDR-18 pt 11 row 28", "pointOfNoReturn": "none", "scopeTests": {"withinExistingFunctions": true, "noNewParticipantData": true, "noNewParticipantTextOrStep": true, "noNewDataFlowOrRecipient": true, "noNonNegotiableBreach": true, "withinEffortThreshold": true, "reversible": true}} |
| 13 | F03-secrecy-records-archives | {"id": "RSK-25", "previousProposal": "keep", "questionType": "mixed", "decision": "stricter-default-plus-confirm", "reversesLenient": false, "stricterReading": "Setting up production counts as taking the system into use.", "conflictNote": "No control weakened.", "designChange": "No record of any kind in production before tillstyrkan (D6).", "effortPD": "≈0.25–0.5", "questionsClosed": ["Q-37 (setup part)"], "residualQuestion": "Lead time (fact 27).", "newProposal": "stricter-default", "newHandling": "As run 2.", "riskIfStricterIsWrong": "Account setup on go-live day.", "basisIfEntry": "stricter-reading", "confirmationNeededFrom": "arkivansvarig; authorised representative (Q-37 is answered by the PUA)", "changeControl": "none (runbook); RDR-18 pt 11 row 4", "pointOfNoReturn": "none", "scopeTests": {"withinExistingFunctions": true, "noNewParticipantData": true, "noNewParticipantTextOrStep": true, "noNewDataFlowOrRecipient": true, "noNonNegotiableBreach": true, "withinEffortThreshold": true, "reversible": true}} |
| 14 | F03-secrecy-records-archives | {"id": "PROC-gallringsframställan rows B–N", "previousProposal": "simplify", "questionType": "interpretation", "decision": "stricter-default", "reversesLenient": true, "stricterReading": "Rows J and L act during conduct, so they are filed before they act.", "conflictNote": "Archive law and GDPR storage limitation both favour filing first.", "designChange": "First filing A, B, C, F, G, J, L; G4 filing D, E, K, M, N (D1).", "effortPD": "≈0.1", "questionsClosed": ["SQ-07"], "residualQuestion": "Tillstyrkan of J and L.", "newProposal": "stricter-default", "newHandling": "As run 2.", "riskIfStricterIsWrong": "Two rows reviewed unnecessarily.", "basisIfEntry": "stricter-reading", "confirmationNeededFrom": "arkivansvarig (Regionarkivet via samråd); authorised representative (GDPR storage limitation)", "changeControl": "T13 with the archive check; RDR-18 pt 11 row 12, row 10", "pointOfNoReturn": "First J or L deletion", "scopeTests": {"withinExistingFunctions": true, "noNewParticipantData": true, "noNewParticipantTextOrStep": true, "noNewDataFlowOrRecipient": true, "noNonNegotiableBreach": true, "withinEffortThreshold": true, "reversible": true}} |
| 15 | F03-secrecy-records-archives | {"id": "JF-19", "previousProposal": "confirm-fact", "questionType": "interpretation", "decision": "stricter-default", "reversesLenient": false, "stricterReading": "Every deletion at the processor is gallring.", "conflictNote": "Art. 28(3)(g) yields where law requires storage.", "designChange": "G7 criterion wording (D2).", "effortPD": "0", "questionsClosed": ["JF-19 a", "JF-19 b", "JF-19 c", "JF-19 f"], "residualQuestion": "e at G4; row K tillstyrkan.", "newProposal": "stricter-default", "newHandling": "As run 2.", "riskIfStricterIsWrong": "Rows filed unnecessarily.", "basisIfEntry": "stricter-reading", "confirmationNeededFrom": "arkivansvarig; authorised representative (GDPR Art. 28(3)(g))", "changeControl": "T13 at G7; RDR-18 pt 11 row 12, row 10, row 11", "pointOfNoReturn": "G7 deletion", "scopeTests": {"withinExistingFunctions": true, "noNewParticipantData": true, "noNewParticipantTextOrStep": true, "noNewDataFlowOrRecipient": true, "noNonNegotiableBreach": true, "withinEffortThreshold": true, "reversible": true}} |
| 16 | F03-secrecy-records-archives | {"id": "Q-36; RDR-15 erasure footprint vs PDL 3 kap. 14 § (new)", "previousProposal": "robust-design", "questionType": "interpretation", "decision": "keep-question-conflict", "reversesLenient": false, "stricterReading": "Considered: feedback bodies as possible journalhandlingar.", "conflictNote": "Erasure vs PDL and archive retention (method §4).", "designChange": "Bodies outside erasure until JF-01; retention flag (A6).", "effortPD": "≈0.5–1 (run 1)", "questionsClosed": [], "residualQuestion": "PUA decides Q-36 at G1 (H30); JF-01 later.", "newProposal": "robust-design", "newHandling": "As run 2; Q-36 a PUA decision.", "riskIfStricterIsWrong": "Bodies readable until a CHG.", "basisIfEntry": "robust-design", "confirmationNeededFrom": "authorised representative; arkivansvarig", "changeControl": "T13 with the archive check; RDR-18 pt 11 row 19", "pointOfNoReturn": "G7 delivery"} |
| 17 | F04-care-boundary-safety | {"id": "JF-03(b); RDR-10 pt 5 (`necessity_other`); REQ-SAF-005 legal-ground reference", "previousProposal": "assume-default", "questionType": "mixed", "decision": "keep-question-conflict", "reversesLenient": true, "stricterReading": "Only a statutory duty (OSL 10:28) or nödrätt (BrB 24:4), with OSL 7:3 precedence.", "conflictNote": "Narrower than OSL 25:13 for a participant who cannot consent but is not in acute danger: secrecy against the care need bearing on the safety routines (criterion 2). BrB 24:4 not on file.", "designChange": "Recommended default (B10), built in dev and CI only: necessity_other fixed to BrB 24:4; test; SRC row.", "effortPD": "0.25 (default build)", "questionsClosed": [], "residualQuestion": "The authorised representative and the PI decide (H29) before the G3 SOP; BrB 24:4 filed and VER-signed first.", "newProposal": "huvudman-decision", "newHandling": "Acute grounds stay stricter (A9); the non-acute case is a decision with B10 as the default.", "riskIfStricterIsWrong": "", "basisIfEntry": "none", "confirmationNeededFrom": "none (decision H29)", "changeControl": "REQ-SAF-005 code table and test", "pointOfNoReturn": "First non-acute disclosure"} |
| 18 | F04-care-boundary-safety | {"id": "Q-32; RDR-10 pt 5 (CONSORT-C 15.1 / SPIRIT-C 17.1 paragraph)", "previousProposal": "assume-default", "questionType": "role-or-reserved-decision", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "", "conflictNote": "Harms reporting against burden and ethics scope (F05, F06).", "designChange": "", "effortPD": "0", "questionsClosed": [], "residualQuestion": "The PI decides Q-32 at G2 (H31; default: no AE item set).", "newProposal": "huvudman-decision", "newHandling": "PI decision with default.", "riskIfStricterIsWrong": "", "basisIfEntry": "none", "confirmationNeededFrom": "none (Q-32 answered by the PI)", "changeControl": "Added items checked against REQ-SAF-008", "pointOfNoReturn": "none"} |
| 19 | F04-care-boundary-safety | {"id": "Roles memo §9 (study_clinician); REQ-STU-003; RDR-10 pt 5 safety contacts (analyst gap, challenger S6)", "previousProposal": "simplify", "questionType": "interpretation", "decision": "stricter-default", "reversesLenient": true, "stricterReading": "Art. 25(2): the number only for the purpose that needs it.", "conflictNote": "No conflict.", "designChange": "Audited reveal action (A12).", "effortPD": "0.5", "questionsClosed": [], "residualQuestion": "", "newProposal": "stricter-default", "newHandling": "As run 2.", "riskIfStricterIsWrong": "One extra click.", "basisIfEntry": "stricter-reading", "confirmationNeededFrom": "authorised representative", "changeControl": "Kritisk (access control); WP12 test", "pointOfNoReturn": "none", "scopeTests": {"withinExistingFunctions": true, "noNewParticipantData": true, "noNewParticipantTextOrStep": true, "noNewDataFlowOrRecipient": true, "noNonNegotiableBreach": true, "withinEffortThreshold": true, "reversible": true}} |
| 20 | F05-mdr-intended-purpose | {"id": "IPS F-16 / RDR-08 pt 3 / REQ-ELG-002 / WP13-T03 / template §4.6, D-03 / W-27 and V-16 (Borderline Manual part)", "previousProposal": "defer", "questionType": "mixed", "decision": "stricter-default-plus-confirm", "reversesLenient": false, "stricterReading": "A software-computed eligibility sum is an MDCG step-3 'yes'; adopted only if the PI's cut-offs are ISI-only.", "conflictNote": "With a PSS-10 cut-off (reverse-keyed) hand-scoring risks enrolment outside the approved criteria (F01): trial validity vs MDR, no single stricter reading.", "designChange": "ISI-only: F-16 not built; hand sum with second check. PSS-10: PI chooses (H6). IPS edit by a human under T19.", "effortPD": "0 (saves 2.5–3 if ISI-only)", "questionsClosed": [], "residualQuestion": "Q-07 sum part, D-03, W-27, V-16 close only when H6 confirms ISI-only cut-offs.", "newProposal": "stricter-default", "newHandling": "Conditional entry G4.", "riskIfStricterIsWrong": "Hand-summing effort.", "basisIfEntry": "stricter-reading", "confirmationNeededFrom": "PI (Q-07); issuer with the PI", "changeControl": "T19 (human edit); RDR-08", "pointOfNoReturn": "none (G2 cheap point)", "scopeTests": {"withinExistingFunctions": true, "noNewParticipantData": true, "noNewParticipantTextOrStep": true, "noNewDataFlowOrRecipient": true, "noNonNegotiableBreach": true, "withinEffortThreshold": true, "reversible": true}} |
| 21 | F05-mdr-intended-purpose | {"id": "RDR-01 item 4 claims audit / template §6 K-01…K-17, §6.2, MK-15 / REQ-MDR-005 / RC-08 (external documents) / K-14, V-13 (registry health-condition field)", "previousProposal": "simplify", "questionType": "interpretation", "decision": "keep-question-not-minor", "reversesLenient": true, "stricterReading": "Written texts in the project's name are 'statements' (C-427/24 paras 23, 26–27).", "conflictNote": "Recurring effort (≈0.5–1 PD over 2027–2029) is not negligible (criterion 3), so robust design.", "designChange": "Claims-check SOP for written project texts (G2); briefing for individually authored pieces.", "effortPD": "≈0.25 one-off; recurring ≈0.5–1 PD over 2027–2029", "questionsClosed": [], "residualQuestion": "The owner chooses it (OD-12); MK-15b stays the PI's.", "newProposal": "robust-design", "newHandling": "Robust design by owner choice.", "riskIfStricterIsWrong": "PI time on texts that did not matter.", "basisIfEntry": "robust-design", "confirmationNeededFrom": "issuer with the PI; authorised representative (TF); PI", "changeControl": "SOP, Normal", "pointOfNoReturn": "none", "scopeTests": {"withinExistingFunctions": true, "noNewParticipantData": true, "noNewParticipantTextOrStep": true, "noNewDataFlowOrRecipient": true, "noNonNegotiableBreach": true, "withinEffortThreshold": false, "reversible": true}} |
| 22 | F05-mdr-intended-purpose | {"id": "IPS §5 change control / RC-12 / plan §13 Kritisk-Studie triggers", "previousProposal": "simplify", "questionType": "interpretation", "decision": "stricter-default", "reversesLenient": true, "stricterReading": "Every F-row change may touch integrity; the PI's assessment is asked for each.", "conflictNote": "No conflict.", "designChange": "One ändringsansökan line per F-row change from G2 (G3).", "effortPD": "≈0.1 one-off; recurring negligible (≈5 min per change, ≈1–2 h over the project)", "questionsClosed": ["IPS §5 assessment scope"], "residualQuestion": "", "newProposal": "stricter-default", "newHandling": "As run 2.", "riskIfStricterIsWrong": "Minutes of PI time.", "basisIfEntry": "stricter-reading", "confirmationNeededFrom": "PI; issuer with the PI", "changeControl": "IPS bump; Normal", "pointOfNoReturn": "none", "scopeTests": {"withinExistingFunctions": true, "noNewParticipantData": true, "noNewParticipantTextOrStep": true, "noNewDataFlowOrRecipient": true, "noNonNegotiableBreach": true, "withinEffortThreshold": true, "reversible": true}} |
| 23 | F07-security-infrastructure-ops | {"id": "RDR-21 pt 1 (backups at a second provider; no US-HQ provider); Q-04 (backup); W-16", "previousProposal": "keep", "questionType": "mixed", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "Considered: a Swedish data centre on OSL 10:2a olämplighet and MCFFS 4:2.", "conflictNote": "The 4:2 allmänt råd only says 'bör även beakta myndigheters rekommendationer som syftar till att stärka EU:s och Sveriges digitala suveränitet' (no location rule); the 10:2a prövning is the controller's; a Swedish-only term in a paid contract engages LOU.", "designChange": "A16: second provider in Sweden or EU-headquartered with no non-EU parent, compliance-mode lock, write-only credentials, off-host key; Swedish preferred where available; location stated in the 10:2a section.", "effortPD": "0", "questionsClosed": ["JF-14 (f) (robust)"], "residualQuestion": "The authorised representative confirms the location in the DPIA (H4); the provider confirms compliance mode (fact 38).", "newProposal": "robust-design", "newHandling": "Robust design.", "riskIfStricterIsWrong": "", "basisIfEntry": "robust-design", "confirmationNeededFrom": "authorised representative; arkivansvarig (storage method)", "changeControl": "Kritisk; archive check; RDR-18 pt 11 row 27", "pointOfNoReturn": "First production backup under compliance lock"} |
| 24 | F07-security-infrastructure-ops | {"id": "JF-09 (c); Q-27 (a); G0 criterion 17 (supply-chain assessment); WP19-T05 (annex)", "previousProposal": "assume-default", "questionType": "contract-or-agreement", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "Every allmänt råd in 4:1–4 as annex content.", "conflictNote": "Annex terms are contract (method §5); the assessment is the PUA's (Q-27 a). Robust contract proposal; the flow-down also moots JF-09 b.", "designChange": "Annex checklist, flow-down and audit clause; supply-chain table (A15).", "effortPD": "0.5", "questionsClosed": ["JF-09 (c) (robust)", "JF-09 (b) (entry A15)"], "residualQuestion": "The PUA signs its own assessment and sets the DPA figure (H32).", "newProposal": "robust-design", "newHandling": "Robust contract proposal.", "riskIfStricterIsWrong": "Longer annex.", "basisIfEntry": "robust-design", "confirmationNeededFrom": "authorised representative", "changeControl": "Contract annex; Standard", "pointOfNoReturn": "DPA signature"} |
| 25 | F07-security-infrastructure-ops | {"id": "JF-14 (d), (f); gallringsframställan row H (backup part)", "previousProposal": "cut", "questionType": "interpretation", "decision": "stricter-default-plus-confirm", "reversesLenient": true, "stricterReading": "Row H keeps its backup line.", "conflictNote": "(d) rests on TF 2:13 st. 2 (step 1 once VER-signed); (f) moved to the backups item (robust).", "designChange": "Row H unchanged (C9).", "effortPD": "0", "questionsClosed": [], "residualQuestion": "Regionarkivet notes whether the line is needed.", "newProposal": "stricter-default", "newHandling": "C9.", "riskIfStricterIsWrong": "None.", "basisIfEntry": "stricter-reading", "confirmationNeededFrom": "authorised representative; arkivansvarig", "changeControl": "T13; RDR-18 pt 11 row 27", "pointOfNoReturn": "none", "scopeTests": {"withinExistingFunctions": true, "noNewParticipantData": true, "noNewParticipantTextOrStep": true, "noNewDataFlowOrRecipient": true, "noNonNegotiableBreach": true, "withinEffortThreshold": true, "reversible": true}} |
| 26 | F07-security-infrastructure-ops | {"id": "Technical-log retention: gallringsframställan row G (G-08); REQ-PRV-003; REQ-PRV-006; MCFFS 2026:11 4 kap. 21–22 §§", "previousProposal": "robust-design", "questionType": "mixed", "decision": "keep-question-conflict", "reversesLenient": false, "stricterReading": "Considered: 4:21 read strictly.", "conflictNote": "Logging vs minimisation; the period is a reserved gallringsbeslut. Row C (sessions, rate-limit counters, from F03 WP16-T06) sits on the same conflict.", "designChange": "C10: time-based retention; nothing deleted before rows G and C are tillstyrkt and the controller sets the period; row C scope built, default off.", "effortPD": "0.25 (row C scope)", "questionsClosed": [], "residualQuestion": "G-08 and row C period (PUA); tillstyrkan.", "newProposal": "robust-design", "newHandling": "Rows G and C robust.", "riskIfStricterIsWrong": "", "basisIfEntry": "robust-design", "confirmationNeededFrom": "arkivansvarig; authorised representative", "changeControl": "T13; RDR-18 pt 11 row 26, row 4", "pointOfNoReturn": "First log or session gallring"} |
| 27 | F07-security-infrastructure-ops | {"id": "REQ-OPS-002; REQ-OPS-011; WP05-T02; WP05-T10; WP05-T12; G3 'PITR drills on staging and prod'; G5 'second restore drill'", "previousProposal": "simplify", "questionType": "interpretation", "decision": "stricter-default", "reversesLenient": true, "stricterReading": "MCFFS 4:28 shown on real data as soon as they exist.", "conflictNote": "Verification copy deleted with a record (archive routine).", "designChange": "Real-data drill within 30 days (A19).", "effortPD": "0.5", "questionsClosed": [], "residualQuestion": "", "newProposal": "stricter-default", "newHandling": "As run 2.", "riskIfStricterIsWrong": "One extra drill.", "basisIfEntry": "stricter-reading", "confirmationNeededFrom": "authorised representative; arkivansvarig", "changeControl": "Kritisk; archive check; RDR-18 pt 11 row 27", "pointOfNoReturn": "none", "scopeTests": {"withinExistingFunctions": true, "noNewParticipantData": true, "noNewParticipantTextOrStep": true, "noNewDataFlowOrRecipient": true, "noNonNegotiableBreach": true, "withinEffortThreshold": true, "reversible": true}} |
| 28 | F08-sms-messaging | {"id": "JF-18 (b) (SMS part); Q-38 (SMS part)", "previousProposal": "robust-design", "questionType": "role-or-reserved-decision", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "Considered: inkommen on arrival at the provider (TF 2:9 with 6 §).", "conflictNote": "Registration is reserved (method §5); whether the provider time is a new data item is disputed (F03) and goes to the authorised representative.", "designChange": "E2: received_at plus nullable provider time; ingest stores the 46elks time; the extract prints the date the registrator chooses.", "effortPD": "≈0.25 (+0.1 run 1)", "questionsClosed": [], "residualQuestion": "Authorised representative on the data item, then the registrator on the moment (H28).", "newProposal": "robust-design", "newHandling": "Robust column; strict default recommended.", "riskIfStricterIsWrong": "", "basisIfEntry": "robust-design", "confirmationNeededFrom": "authorised representative; registrator; arkivansvarig", "changeControl": "Normal with the archive check; RDR-18 pt 11 row 16", "pointOfNoReturn": "First inbound registered (G3)"} |
| 29 | F08-sms-messaging | {"id": "REQ-SAF-006 / RDR-15 pt 2 / RDR-18 pt 2 / WP16-T01–T02: inbound metadata received after a leave_study withdrawal in research exports (new)", "previousProposal": "not covered", "questionType": "interpretation", "decision": "stricter-default", "reversesLenient": true, "stricterReading": "EPL 19 § with prop. 2025/26:260 p.129: post-withdrawal inbound is not research data.", "conflictNote": "Stored, reviewed and archived as now.", "designChange": "Export predicate; golden test (B13).", "effortPD": "≈0.3", "questionsClosed": [], "residualQuestion": "", "newProposal": "stricter-default", "newHandling": "As run 2.", "riskIfStricterIsWrong": "Re-export restores rows.", "basisIfEntry": "stricter-reading", "confirmationNeededFrom": "PI; authorised representative", "changeControl": "Kritisk (export); Kritisk-Studie from G2", "pointOfNoReturn": "Pilot T1 lock export", "scopeTests": {"withinExistingFunctions": true, "noNewParticipantData": true, "noNewParticipantTextOrStep": true, "noNewDataFlowOrRecipient": true, "noNonNegotiableBreach": true, "withinEffortThreshold": true, "reversible": true}} |
| 30 | F09-accessibility-ux-content-recruitment | {"id": "REQ-ACC-001 (scope: staff web) / Digg kap. 6", "previousProposal": "assume-default", "questionType": "interpretation", "decision": "keep-question-not-minor", "reversesLenient": true, "stricterReading": "DOS-lagen 9–10 §§ cover the staff web.", "conflictNote": "Recurring ≈0.25 PD a year (staff statement review) is not negligible (criterion 3); robust design by owner choice.", "designChange": "Staff routes in CI and the review; TOTP paste; public staff statement (A26).", "effortPD": "2.5–3 one-off; ≈0.25 PD per year", "questionsClosed": ["JF-12 a staff part (robust)"], "residualQuestion": "The owner chooses it (OD-12); otherwise Digg kap. 6 l.45 goes to the authorised representative (step 5).", "newProposal": "robust-design", "newHandling": "Robust by owner choice.", "riskIfStricterIsWrong": "2.5–3 PD.", "basisIfEntry": "robust-design", "confirmationNeededFrom": "authorised representative", "changeControl": "Normal", "pointOfNoReturn": "none", "scopeTests": {"withinExistingFunctions": true, "noNewParticipantData": true, "noNewParticipantTextOrStep": true, "noNewDataFlowOrRecipient": true, "noNonNegotiableBreach": true, "withinEffortThreshold": false, "reversible": true}} |
| 31 | F09-accessibility-ux-content-recruitment | {"id": "Q-31", "previousProposal": "assume-default", "questionType": "role-or-reserved-decision", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "", "conflictNote": "Protocol choice (F05 REQ-ASM-007).", "designChange": "", "effortPD": "0", "questionsClosed": [], "residualQuestion": "The PI decides Q-31 at G2 (H31; default interviews only).", "newProposal": "huvudman-decision", "newHandling": "PI decision.", "riskIfStricterIsWrong": "", "basisIfEntry": "none", "confirmationNeededFrom": "none (Q-31 answered by the PI)", "changeControl": "none", "pointOfNoReturn": "none"} |
| 32 | F10-governance-contracts-budget | {"id": "CLAUDE.md archive-rules non-negotiable (trigger wording), plan §6 'Samråd with Regionarkivet … applies only if a Region Stockholm authority is forskningshuvudman'", "previousProposal": "huvudman-decision", "questionType": "interpretation", "decision": "stricter-default-plus-confirm", "reversesLenient": false, "stricterReading": "The trigger fires for any named Region huvudman or under the BG §5 fallback.", "conflictNote": "No conflict.", "designChange": "Roles instrument line; letter to Regionarkivet (D12).", "effortPD": "≈0.5", "questionsClosed": ["Archive-trigger wording (proposed)"], "residualQuestion": "Regionarkivet's written answer.", "newProposal": "stricter-default", "newHandling": "The owner adopts the reading of its own non-negotiable for the build (OD-2, adoption only); the arkivansvarig and Regionarkivet confirm.", "riskIfStricterIsWrong": "G3 may wait for an answer.", "basisIfEntry": "stricter-reading", "confirmationNeededFrom": "arkivansvarig of each named huvudman; Regionarkivet (written answer, plan §13)", "changeControl": "n/a (documents); RDR-18 pt 11 row 28", "pointOfNoReturn": "First production record (G3)", "scopeTests": {"withinExistingFunctions": true, "noNewParticipantData": true, "noNewParticipantTextOrStep": true, "noNewDataFlowOrRecipient": true, "noNonNegotiableBreach": true, "withinEffortThreshold": true, "reversible": true}} |
| 33 | F10-governance-contracts-budget | {"id": "WP19-T05, JF-15 (e), RDR-21 pt 13 (contract form), Art. 28(2)/(4) sub-processor chain, Q-27 (b) deadline in the annex", "previousProposal": "simplify", "questionType": "contract-or-agreement", "decision": "keep-question-not-interpretive", "reversesLenient": true, "stricterReading": "One DPA per controller.", "conflictNote": "Contract form is reserved (method §5); robust contract proposal.", "designChange": "One DPA and annex per controller (A33).", "effortPD": "0 (≈1 with two controllers)", "questionsClosed": ["JF-15 (e) (robust)"], "residualQuestion": "Controller template fact.", "newProposal": "robust-design", "newHandling": "Robust contract proposal.", "riskIfStricterIsWrong": "≈1 PD duplicated.", "basisIfEntry": "robust-design", "confirmationNeededFrom": "authorised representative of each controller", "changeControl": "Contract", "pointOfNoReturn": "DPA signature (G3)"} |
| 34 | F10-governance-contracts-budget | {"id": "REQ-GOV-006, plan §13 (Kritisk-Studie triggers, layers, records), playbook §4, docs/changes/CHG-template.md, GC", "previousProposal": "simplify", "questionType": "interpretation", "decision": "keep-question-not-minor", "reversesLenient": true, "stricterReading": "EPM formalia read narrowly.", "conflictNote": "Expected recurring cost (1–2 extra ändringsansökningar, 2 000 kr and ≤35 days each, plus PI time) is not negligible (criterion 3); robust by owner choice. REQ-GOV-006 is implemented, so the entry cites REQ-GOV-001/005.", "designChange": "Enumerated coverage reasons (F11).", "effortPD": "0.5 one-off; ≈5 min per edited text plus any ändringsansökan", "questionsClosed": [], "residualQuestion": "The owner chooses it (OD-12); the PI confirms.", "newProposal": "robust-design", "newHandling": "Robust by owner choice.", "riskIfStricterIsWrong": "Extra amendments.", "basisIfEntry": "robust-design", "confirmationNeededFrom": "PI", "changeControl": "Kritisk (schema)", "pointOfNoReturn": "none", "scopeTests": {"withinExistingFunctions": true, "noNewParticipantData": true, "noNewParticipantTextOrStep": true, "noNewDataFlowOrRecipient": true, "noNonNegotiableBreach": true, "withinEffortThreshold": false, "reversible": true}} |
| 35 | F10-governance-contracts-budget | {"id": "plan §13 archive check (CHG field 'Samråd med Regionarkivet behövs?'), RS 2019-0549 §2.1", "previousProposal": "keep", "questionType": "interpretation", "decision": "stricter-default", "reversesLenient": true, "stricterReading": "The archive check runs under KI too (arkivförordningen 6 §).", "conflictNote": "No conflict.", "designChange": "CHG field generalised (D13).", "effortPD": "≈0.1", "questionsClosed": ["Archive check under KI"], "residualQuestion": "", "newProposal": "stricter-default", "newHandling": "The owner adopts it for the build (OD-9); KI's arkivansvarig confirms.", "riskIfStricterIsWrong": "One line per change.", "basisIfEntry": "stricter-reading", "confirmationNeededFrom": "arkivansvarig (KI's if KI is archive-responsible)", "changeControl": "Standard; RDR-18 pt 11 row 2; REQ row flagged (REQ-GOV-006 implemented)", "pointOfNoReturn": "none", "scopeTests": {"withinExistingFunctions": true, "noNewParticipantData": true, "noNewParticipantTextOrStep": true, "noNewDataFlowOrRecipient": true, "noNonNegotiableBreach": true, "withinEffortThreshold": true, "reversible": true}} |
| 36 | F11-engineering-process-documentation | {"id": "WP18-T03, REQ-SEC-009, REQ-SEC-010, plan §12, G5 'Pen-test highs closed', WP18 Human 'Pen-test contracting', Q-22", "previousProposal": "simplify", "questionType": "interpretation", "decision": "keep-question-not-minor", "reversesLenient": true, "stricterReading": "Art. 32(1)(d) and MCFFS 4:27 as standing duties.", "conflictNote": "Recurring ≈15 min a month (≈3 h a year) is not negligible (criterion 3); robust by owner choice.", "designChange": "Monthly staging job G3–G7; G6 granskning (C18).", "effortPD": "1–1.25 one-off; ≈3 h per year", "questionsClosed": [], "residualQuestion": "The owner chooses it (OD-12); Q-22 funding.", "newProposal": "robust-design", "newHandling": "Robust by owner choice.", "riskIfStricterIsWrong": "≈1 PD plus triage.", "basisIfEntry": "robust-design", "confirmationNeededFrom": "authorised representative; arkivansvarig", "changeControl": "Normal; T16 (the operator runs prod-host checks, never a Claude Code session); archive check; RDR-18 pt 11 row 28", "pointOfNoReturn": "none", "scopeTests": {"withinExistingFunctions": true, "noNewParticipantData": true, "noNewParticipantTextOrStep": true, "noNewDataFlowOrRecipient": true, "noNonNegotiableBreach": true, "withinEffortThreshold": false, "reversible": true}} |
| 37 | F11-engineering-process-documentation | {"id": "REQ-DOC-010 (design-basis register guard, tests/docs/design-basis.test.ts)", "previousProposal": "keep", "questionType": "no-open-question", "decision": "no-open-question", "reversesLenient": false, "stricterReading": "", "conflictNote": "", "designChange": "", "effortPD": "0", "questionsClosed": [], "residualQuestion": "", "newProposal": "keep", "newHandling": "Keep. The guard imposes the entry formalities: an adopted entry names a planned REQ row that cites it back; archive entries name 'RDR-18 pt 11 row N'; stricter entries state ≤3 PD and 'recurring: negligible'. REQ-DOC-010 is itself implemented, so it must not cite an unconfirmed entry.", "riskIfStricterIsWrong": "", "basisIfEntry": "none", "confirmationNeededFrom": "none", "changeControl": "none", "pointOfNoReturn": "none"} |

## jfCorrections

41 rows

| # | field | sub |
|---|---|---|
| 1 | F01-ethics-consent-minors | {"jf": "JF-05", "sub": "g", "question": "No 6 a § exemption after 2027-07-01", "run1Status": "cut; no exemption claimed", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "", "designChange": "", "effortPD": "0", "residualQuestion": "Step 1: settled when the approved application (claiming no exemption) issues.", "whoAnswersNow": "EPM decision"} |
| 2 | F01-ethics-consent-minors | {"jf": "JF-05", "sub": "j", "question": "EPL 14 § special attention", "run1Status": "assume-default", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "", "designChange": "", "effortPD": "0", "residualQuestion": "Step 1: settled by the ethics approval.", "whoAnswersNow": "EPM decision"} |
| 3 | F01-ethics-consent-minors | {"jf": "JF-05", "sub": "k", "question": "EPL 6 § measures; do the code gates suffice", "run1Status": "keep", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "", "designChange": "", "effortPD": "0", "residualQuestion": "Step 1: settled on RDR-12 pt 7's approval.", "whoAnswersNow": "RDR approvers"} |
| 4 | F01-ethics-consent-minors | {"jf": "JF-05", "sub": "c", "question": "Duty to inform guardians; guardian access", "run1Status": "cut (Q-09 consent route)", "decision": "no-open-question", "reversesLenient": false, "stricterReading": "", "designChange": "", "effortPD": "0", "residualQuestion": "", "whoAnswersNow": "nobody (entry F1, practice, PI confirms)"} |
| 5 | F01-ethics-consent-minors | {"jf": "JF-05", "sub": "e", "question": "Excluding non-mature 16–17-year-olds", "run1Status": "cut", "decision": "no-open-question", "reversesLenient": false, "stricterReading": "", "designChange": "", "effortPD": "0", "residualQuestion": "", "whoAnswersNow": "nobody (entry F1, PI confirms)"} |
| 6 | F01-ethics-consent-minors | {"jf": "JF-04", "sub": "g", "question": "Is a coded record enough; documentation elsewhere", "run1Status": "assume-default", "decision": "no-open-question", "reversesLenient": false, "stricterReading": "", "designChange": "Coded row only; reporter's employer documents (entry B5, robust).", "effortPD": "0", "residualQuestion": "", "whoAnswersNow": "nobody (B5 confirmed by PI and authorised representative)"} |
| 7 | F02-data-protection | {"jf": "JF-06", "sub": "c", "question": "Same basis for prospect data; Art. 9?", "run1Status": "robust-design", "decision": "no-open-question", "reversesLenient": false, "stricterReading": "", "designChange": "Recorded in entry B29.", "effortPD": "≈0.1 (B29)", "residualQuestion": "", "whoAnswersNow": "nobody (B29 confirmed by authorised representative and PI)"} |
| 8 | F02-data-protection | {"jf": "JF-06", "sub": "f", "question": "Use after withdrawal", "run1Status": "assume-default", "decision": "no-open-question", "reversesLenient": false, "stricterReading": "", "designChange": "Withdrawal timestamp as cut-off; recorded in B29.", "effortPD": "0", "residualQuestion": "", "whoAnswersNow": "nobody (B29)"} |
| 9 | F02-data-protection | {"jf": "JF-06", "sub": "g", "question": "Partial withdrawal documentation", "run1Status": "keep", "decision": "no-open-question", "reversesLenient": false, "stricterReading": "", "designChange": "Scope, time, channel in the ledger; recorded in B29.", "effortPD": "0", "residualQuestion": "", "whoAnswersNow": "nobody (B29)"} |
| 10 | F02-data-protection | {"jf": "JF-06", "sub": "i", "question": "Art. 20 not applicable under 6(1)(e)", "run1Status": "assume-default", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "", "designChange": "", "effortPD": "0", "residualQuestion": "Step 1 once SRC-LAW-02 Art. 20(3) is VER-signed.", "whoAnswersNow": "named verifier"} |
| 11 | F03-secrecy-records-archives | {"jf": "JF-02", "sub": "a", "question": "Damage test, duration, participation covered", "run1Status": "cut", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "", "designChange": "", "effortPD": "0", "residualQuestion": "Step 1 once SRC-LAW-04 is VER-signed.", "whoAnswersNow": "named verifier"} |
| 12 | F03-secrecy-records-archives | {"jf": "JF-02", "sub": "b", "question": "Secrecy keeps the no-employer/funder promise", "run1Status": "cut", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "", "designChange": "", "effortPD": "0", "residualQuestion": "Step 1 once SRC-LAW-04 is VER-signed.", "whoAnswersNow": "named verifier"} |
| 13 | F03-secrecy-records-archives | {"jf": "JF-02", "sub": "(ii)", "question": "Backup provider holds ciphertext only", "run1Status": "huvudman-decision item", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "", "designChange": "", "effortPD": "0", "residualQuestion": "Step 1 once prop. 2022/23:97 p.7 is VER-signed.", "whoAnswersNow": "named verifier"} |
| 14 | F03-secrecy-records-archives | {"jf": "JF-02", "sub": "d", "question": "Owner as deputy sub-processor", "run1Status": "huvudman-decision item", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "", "designChange": "", "effortPD": "0", "residualQuestion": "Step 1 once lag 2020:914 3 § is VER-signed.", "whoAnswersNow": "named verifier"} |
| 15 | F03-secrecy-records-archives | {"jf": "JF-02", "sub": "e", "question": "Contractual and technical measures", "run1Status": "huvudman-decision item", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "Every listed measure, as a robust contract clause.", "designChange": "WP19-T05 annex (A3).", "effortPD": "≈0.15", "residualQuestion": "", "whoAnswersNow": "nobody (A3 confirmed by the authorised representative)"} |
| 16 | F03-secrecy-records-archives | {"jf": "JF-02", "sub": "g", "question": "Who documents; redone on change", "run1Status": "huvudman-decision item", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "Also on operator change, as a robust access-review step.", "designChange": "A3.", "effortPD": "≈0.1", "residualQuestion": "", "whoAnswersNow": "nobody (A3)"} |
| 17 | F03-secrecy-records-archives | {"jf": "JF-02", "sub": "h", "question": "Klara staff in study or care roles", "run1Status": "robust-design", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "Disjoint sets work under every 10:2a answer.", "designChange": "REQ-STU-003 test (A4).", "effortPD": "≈0.25", "residualQuestion": "Q-03, Q-23 facts from Klara and the PUA.", "whoAnswersNow": "Klara; PUA (facts); authorised representative confirms A4"} |
| 18 | F03-secrecy-records-archives | {"jf": "JF-07", "sub": "d", "question": "Package content and format", "run1Status": "simplify", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "", "designChange": "", "effortPD": "0", "residualQuestion": "Step 1 once SRC-LAW-23 (ARK 2026/92 §6.3–6.4) is verified; leveransspecifikation fact 30.", "whoAnswersNow": "named verifier; Regionarkivet"} |
| 19 | F03-secrecy-records-archives | {"jf": "JF-07", "sub": "e", "question": "Retention of consents and texts", "run1Status": "moved to JF-20", "decision": "no-open-question", "reversesLenient": false, "stricterReading": "", "designChange": "Entry C19.", "effortPD": "0", "residualQuestion": "", "whoAnswersNow": "nobody (C19)"} |
| 20 | F03-secrecy-records-archives | {"jf": "JF-07", "sub": "g", "question": "PDL retention", "run1Status": "simplify", "decision": "no-open-question", "reversesLenient": false, "stricterReading": "", "designChange": "Entry A6.", "effortPD": "0", "residualQuestion": "", "whoAnswersNow": "nobody (A6)"} |
| 21 | F03-secrecy-records-archives | {"jf": "JF-17", "sub": "f", "question": "RS §2.9 for term, return, residual copies", "run1Status": "partly covered", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "§2.8–2.9 substance as robust contract terms.", "designChange": "Archive annex (C13).", "effortPD": "≈0.15", "residualQuestion": "", "whoAnswersNow": "nobody (C13)"} |
| 22 | F03-secrecy-records-archives | {"jf": "JF-17", "sub": "g", "question": "Does the riktlinje reach the processor", "run1Status": "not covered", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "Imported by contract (robust).", "designChange": "C13.", "effortPD": "≈0.05", "residualQuestion": "", "whoAnswersNow": "nobody (C13)"} |
| 23 | F03-secrecy-records-archives | {"jf": "JF-18", "sub": "a", "question": "Which types must be registered", "run1Status": "confirm-fact", "decision": "keep-question-not-interpretive", "reversesLenient": true, "stricterReading": "Recommended default: every type.", "designChange": "Ledgers ready (E1).", "effortPD": "0", "residualQuestion": "Registrator decides (H28).", "whoAnswersNow": "registrator"} |
| 24 | F03-secrecy-records-archives | {"jf": "JF-18", "sub": "b", "question": "When is an SMS inkommen", "run1Status": "robust-design", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "Recommended default: on arrival at the provider.", "designChange": "Both timestamps (E2).", "effortPD": "≈0.1 (run 1)", "residualQuestion": "Authorised representative on the data item; registrator on the rule (H28).", "whoAnswersNow": "authorised representative; registrator"} |
| 25 | F03-secrecy-records-archives | {"jf": "JF-18", "sub": "c", "question": "When is outgoing SMS upprättat", "run1Status": "not covered", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "Recommended: 46elks acceptance.", "designChange": "", "effortPD": "0", "residualQuestion": "Registrator (H28).", "whoAnswersNow": "registrator"} |
| 26 | F03-secrecy-records-archives | {"jf": "JF-18", "sub": "d", "question": "Ledgers as register; content; extract", "run1Status": "confirm-fact", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "", "designChange": "E1.", "effortPD": "≈0.05", "residualQuestion": "Registrator accepts at PU-10 (H28).", "whoAnswersNow": "registrator"} |
| 27 | F03-secrecy-records-archives | {"jf": "JF-18", "sub": "e", "question": "Mass-document exemption or ringa betydelse", "run1Status": "confirm-fact (default yes)", "decision": "keep-question-not-interpretive", "reversesLenient": true, "stricterReading": "Recommended: no exemption.", "designChange": "", "effortPD": "0", "residualQuestion": "Registrator (H28).", "whoAnswersNow": "registrator"} |
| 28 | F03-secrecy-records-archives | {"jf": "JF-18", "sub": "f", "question": "Public part without revealing participation", "run1Status": "partly covered", "decision": "no-open-question", "reversesLenient": false, "stricterReading": "", "designChange": "No study code, phone hash or derived ID in the extract (E1, robust).", "effortPD": "≈0.05", "residualQuestion": "", "whoAnswersNow": "nobody (E1 confirmed by registrator and authorised representative)"} |
| 29 | F03-secrecy-records-archives | {"jf": "JF-21", "sub": "b", "question": "Is the tick a simple e-signature requiring PDF/A", "run1Status": "defer: SQ-05", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "", "designChange": "C16 renderer behind a default-off flag.", "effortPD": "in C16", "residualQuestion": "SQ-05 before G3.", "whoAnswersNow": "Regionarkivet"} |
| 30 | F03-secrecy-records-archives | {"jf": "JF-21", "sub": "c", "question": "PDF/A at export or at consent", "run1Status": "defer: SQ-05", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "", "designChange": "C16 flag decides.", "effortPD": "in C16", "residualQuestion": "SQ-05 before G3.", "whoAnswersNow": "Regionarkivet"} |
| 31 | F03-secrecy-records-archives | {"jf": "JF-21", "sub": "d", "question": "Are hashes, chain and anchors enough", "run1Status": "partly covered", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "", "designChange": "Ledger row and anchor IDs in the consent CSV (built either way).", "effortPD": "≈0.1", "residualQuestion": "Enough without an AdES seal? (fact 29)", "whoAnswersNow": "arkivansvarig"} |
| 32 | F03-secrecy-records-archives | {"jf": "JF-22", "sub": "b", "question": "Change of huvudman", "run1Status": "assume-default", "decision": "no-open-question", "reversesLenient": false, "stricterReading": "", "designChange": "Samråd before a change of huvudman (D4).", "effortPD": "0", "residualQuestion": "", "whoAnswersNow": "nobody (D4)"} |
| 33 | F04-care-boundary-safety | {"jf": "JF-03", "sub": "a", "question": "Oral consent lifts research secrecy", "run1Status": "assume-default", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "", "designChange": "", "effortPD": "0", "residualQuestion": "Step 1 once SRC-LAW-17 (OSL 12:2–3) is VER-signed.", "whoAnswersNow": "named verifier"} |
| 34 | F04-care-boundary-safety | {"jf": "JF-03", "sub": "b", "question": "Disclosure without consent", "run1Status": "assume-default (code list per huvudman)", "decision": "keep-question-conflict", "reversesLenient": true, "stricterReading": "Duty or nödrätt only (B10) as the recommended default.", "designChange": "Default built in dev and CI.", "effortPD": "0.25", "residualQuestion": "Non-acute cannot-consent case: AR and PI decide (H29); BrB 24:4 filed and VER-signed.", "whoAnswersNow": "authorised representative; PI"} |
| 35 | F07-security-infrastructure-ops | {"jf": "JF-09", "sub": "c", "question": "Annex requirements; supply-chain assessment", "run1Status": "assume-default", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "All of 4:1–4 as robust contract content.", "designChange": "A15.", "effortPD": "0.5", "residualQuestion": "PUA's own assessment (H32).", "whoAnswersNow": "authorised representative; PUA"} |
| 36 | F07-security-infrastructure-ops | {"jf": "JF-09", "sub": "b", "question": "Klara as verksamhetsutövare", "run1Status": "cut", "decision": "no-open-question", "reversesLenient": false, "stricterReading": "", "designChange": "Moot under A15's flow-down clause.", "effortPD": "0", "residualQuestion": "", "whoAnswersNow": "nobody (A15)"} |
| 37 | F07-security-infrastructure-ops | {"jf": "JF-14", "sub": "d", "question": "Backups as allmänna handlingar", "run1Status": "cut (TF 2:13 st. 2)", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "", "designChange": "Row H keeps the line anyway (C9).", "effortPD": "0", "residualQuestion": "Step 1 once TF 2:13 st. 2 is VER-signed.", "whoAnswersNow": "named verifier"} |
| 38 | F07-security-infrastructure-ops | {"jf": "JF-14", "sub": "f", "question": "Backup provider in another EU country", "run1Status": "cut", "decision": "keep-question-not-interpretive", "reversesLenient": false, "stricterReading": "Location stated in the 10:2a section (robust).", "designChange": "A16.", "effortPD": "0", "residualQuestion": "", "whoAnswersNow": "authorised representative confirms A16"} |
| 39 | F09-accessibility-ux-content-recruitment | {"jf": "JF-12", "sub": "a", "question": "Personal-link pages, interest page, staff web under DOS-lagen", "run1Status": "assume-default", "decision": "keep-question-not-minor", "reversesLenient": true, "stricterReading": "All covered; the staff part as a robust design (recurring effort).", "designChange": "A28 participant pages; A26 staff web (OD-12).", "effortPD": "2.5–3 (A26)", "residualQuestion": "If OD-12 declines A26, Digg kap. 6 goes to the authorised representative.", "whoAnswersNow": "owner (OD-12); authorised representative"} |
| 40 | F09-accessibility-ux-content-recruitment | {"jf": "JF-12", "sub": "c", "question": "Third-party step such as BankID", "run1Status": "assume-default", "decision": "stricter-default", "reversesLenient": false, "stricterReading": "11 § applied, not the 9 § exemption.", "designChange": "Conditional WP17-T02 line (entry A28).", "effortPD": "0", "residualQuestion": "", "whoAnswersNow": "nobody (A28)"} |
| 41 | F10-governance-contracts-budget | {"jf": "JF-15", "sub": "e", "question": "One DPA with annexes or separate DPAs", "run1Status": "simplify", "decision": "keep-question-not-interpretive", "reversesLenient": true, "stricterReading": "One DPA per controller, as a robust contract proposal.", "designChange": "A33.", "effortPD": "0 (≈1 with two)", "residualQuestion": "Controller template fact.", "whoAnswersNow": "authorised representative of each controller"} |

## summary

Gap fill applied all 29 critic findings, each checked against the files on disk: the method, tests/lib/basis.ts, G0 pack §7, RDR-18 pt 11, the matrix, EPM Vägledning p.38 and MCFFS 2026:11 4:2. Some were narrowed. The suggestion to cite REQ-DOC-010 or REQ-GOV-006 was rejected, because both rows are implemented and the checkReqDbrGate test would fail.

Main changes:
- Neither the owner nor Klara confirms entries any more. OD-2 and OD-9 are adoptions only; D12 and D13 are confirmed by the arkivansvarig and Regionarkivet.
- 14 stricter entries became robust designs:
  - contract clauses: A3, A7, A15, A33, C13;
  - reserved 10:2a questions: A4, A16;
  - registration: E1, E2, now routed to a new decision H28;
  - C16 (default-off flag; SQ-05 answered before G3);
  - recurring effort above negligible: A26, C18, F11, G2, chosen by the owner through the new OD-12.
- B10 became decision H29 (the non-acute case). B2 (consent copy) is now robust, quoting Vägledning p.38.
- G4 is conditional on ISI-only cut-offs.
- C12 now covers row B only; row C moves to C10.
- A new entry B29 covers JF-06 c, f and g.
- §l gains REQ rows and RDR-18 pt 11 rows, with gaps flagged.
- REQ-DOC-010 is added to F11. Q-17(b) is added as decision H34. Klara sends letter A.
- Change classes fixed: B13 Kritisk (export), A12 Kritisk (access control), B28 T3, C18 T16.
- The sheet is renumbered to 55 questions.

Updated counts:
- Rows: 643 (keep 178, simplify 162, stricter 67, robust 59, defer 43, confirm 39, huvudman 42, cut 31, assume 21, legal 1).
- Entries: 119 (62 stricter, 48 robust, 9 practice, 0 lenient).
- Confirming roles: authorised representative 91, PI 51 (+1 conditional), arkivansvarig 38, IPS issuer with PI 9, registrator 3.
- JF (153): 72 proposed closed (19 entry, 41 stricter, 12 robust), 14 step 1 (VER or approval), 67 open (legal 4, decisions 40, facts 15, conditional 8). Fully closed: JF-09, JF-12, JF-22.
- Q rows: 21 decision, 11 fact, 9 proposed closed (2 stricter), 7 partly closed.
- Huvudman decisions: 34. Facts: 39. Owner decisions: 11.
- Reversals: 53 (31 stricter, 15 robust, 7 reopened), plus 1 error correction.
- Verification log: 146 rows, 73 of which changed a decision.
- Effort: ≈25–31 PD one-off against run 1. Avoided ≈15–24 PD. Saving ≈215–355 PD.
