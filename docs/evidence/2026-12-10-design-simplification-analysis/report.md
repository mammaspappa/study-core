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
- The DPO is consulted and never confirms. The owner, the operator and Klara never confirm an entry; where they answer a Q row (Q-03, Q-04, Q-21, Q-22, Q-23, Q-24, Q-26; for Q-28 the owner only drafts), the answer is a Q-row fact.
- Until confirmation a Q row or JF sub-question stays open, marked “proposed closed by DBR-nnn”. Silence is not confirmation.

Labels such as A12 are provisional names for the draft entries in §l, not DBR numbers. Run-1 assumptions in §d are numbered RA1–RA47. G0–G7 always mean gates; MD1–MD8 are the MDR entries (MD4 withdrawn in the review).

## (a) Answer to the owner in ten lines

1. **Rows.** The corrected tables hold 643 item rows (run 1: 641; F08's verifier added one, the gap fill added REQ-DOC-010). 82 rows propose a question as their handling: 39 confirm-facts, 42 huvudman decisions, 1 legal opinion. The other 561 propose no new question of their own type (178 keep, 162 simplify, 67 stricter-default, 60 robust-design, 42 defer, 31 cut, 21 assume-default); 92 of these still carry a residual question (decision keep-question-*: 45 robust-design, 25 defer, 13 simplify, 7 keep, 2 cut), routed to §e.
2. **Register entries.** After de-duplication 119 items would become proposed entries: 56 stricter readings, 53 robust designs, 10 practice defaults; none rests on a lenient practice. 53 run-1 closures that rested on a lenient reading are reversed: 29 to a stricter reading, 16 to a robust design, 8 reopened for a named role (§k). One more row (rows J and L) corrects a factual error and is not counted.
3. **Who confirms.** Each entry is confirmed once, before production, by the role holding its framework, ideally in one batch per gate: authorised representative 92, PI 52, arkivansvarig 39, IPS issuer with the PI 8, registrator 3 (§l).
4. **JF sub-questions.** JF-01…JF-23 hold 153. 69 are proposed closed by an entry: 17 on their run-1 basis, 38 by a stricter reading, 14 by a robust design. 13 rest on statute or an approval and close at step 1 once VER-signed or approved. 71 stay open: 7 go to a lawyer (the narrowed JF-01 core: a, b, e, h, plus f's journalhandling limb; and JF-17 a–c), 43 are decisions with a recommended default, 12 are facts, 9 arise only under a trigger. JF-09 would close entirely once its entries are confirmed; JF-12 too if OD-12 chooses A26 (if not, JF-12 a's staff part goes to the AR as a step-5 decision); JF-05 needs VER, the approvals and confirmation of F1–F5 and A1.
5. **Q rows.** Of Q-01…Q-41, 23 need a decision (run 1: 8), 10 are one-line facts (run 1: 12), 8 are proposed closed (run 1: 21), 2 of them by stricter-default. Five are partly closed by an entry and listed with their open part. The decision list grew because method §5 reserves roles, contracts, registration and the controller's own processing decisions, because level-4 practice alone can no longer carry a default, and because the gap fill moved rows that had been listed both as closed and as open. Each decision has a recommended “ja”.
6. **Effort (indicative).** Summed once per §l entry against run 1: ≈25–31 PD one-off. Largest: staff web under DOS-lagen 2.5–3 (robust, owner choice); PDF/A consent renderer 2–3 against run 1 (≈1 against the plan, behind a default-off flag); staging premise 1.5; Art. 18 in full 1–1.5 (robust, owner choice); WARC captures 1–1.5; monthly re-tests 1–1.25 (robust, owner choice). Avoided: ≈15–24 PD of legal, DPO and analysis work. Saving against the plan: ≈215–355 PD (run 1: 230–360).
7. **What genuinely remains** is the same in kind: Q-02 (huvudmän, controller, archive authority), Q-22 (who pays), and JF-01 with the JF-23 route.
8. **What the direction cannot settle:** real conflicts between frameworks; participant or prospect text; roles, contracts and registration; the controller's own processing decisions; anything above about 3 PD one-off or with more than negligible recurring effort.
9. **Not negotiable (§g):** ethics, registry and amendment gates in code; consent, withdrawal and safety routines; concealed allocation; response-independent sending; no interpretation and no AI; the hash-chained audit; DPIA, Art. 13 and Art. 28; under a Region huvudman, samråd and tillstyrkan before any study record; no function shaped by an entry enabled outside dev and CI before confirmation.
10. **Owner decisions and risks.** No proposal breaks a non-negotiable. Twelve owner decisions remain (§f); OD-0 adopts the method, OD-12 (new) chooses seven robust designs whose cost exceeds the cost of asking, OD-13 (review) decides whether the token-open audit row is cut. OD-6 and OD-7 stay withdrawn. Largest risks: a late “care” answer to JF-01; a late “utlån” answer to JF-17; a 46elks refusal after G2; any entry whose point of no return passes before confirmation.

## (b) Counts

### By proposal and field (corrected tables)

| Field | keep | simplify | assume | robust | confirm | huvudman | legal | cut | defer | stricter | rows |
|---|---|---|---|---|---|---|---|---|---|---|---|
| F01 | 8 | 14 | 6 | 4 | 6 | 5 | 0 | 4 | 4 | 3 | 54 |
| F02 | 18 | 14 | 1 | 6 | 1 | 5 | 0 | 1 | 6 | 5 | 57 |
| F03 | 8 | 8 | 1 | 9 | 1 | 6 | 0 | 1 | 8 | 12 | 54 |
| F04 | 17 | 9 | 4 | 3 | 4 | 5 | 1 | 2 | 3 | 5 | 53 |
| F05 | 24 | 10 | 0 | 5 | 1 | 3 | 0 | 1 | 4 | 3 | 51 |
| F06 | 12 | 15 | 2 | 6 | 3 | 3 | 0 | 5 | 4 | 2 | 52 |
| F07 | 24 | 16 | 2 | 6 | 6 | 4 | 0 | 2 | 3 | 9 | 72 |
| F08 | 16 | 17 | 0 | 8 | 2 | 5 | 0 | 1 | 1 | 3 | 53 |
| F09 | 18 | 12 | 1 | 4 | 3 | 2 | 0 | 3 | 4 | 10 | 57 |
| F10 | 10 | 16 | 2 | 5 | 7 | 3 | 0 | 4 | 2 | 13 | 62 |
| F11 | 23 | 31 | 2 | 4 | 5 | 1 | 0 | 7 | 3 | 2 | 78 |
| **Total** | **178** | **162** | **21** | **60** | **39** | **42** | **1** | **31** | **42** | **67** | **643** |
| Run 1 | 189 | 196 | 57 | 54 | 43 | 24 | 1 | 32 | 45 | — | 641 |

68 rows carry a stricter-default decision (F05's MK-26 row is labelled simplify). Rows overlap across fields.

### After removing duplicates

| | Run 1 | Run 2 (corrected) |
|---|---|---|
| Legal opinion | 1 | 2 (JF-01 core; JF-17 a–c, §e3) |
| Huvudman decisions | 15 | 36 (§e1) |
| Confirm-facts | 36 | 39 (§e2) |
| Assumptions / robust designs / proposed entries | 47 and 40 | 119 entries: 56 stricter-reading, 53 robust-design, 10 practice, 0 practice-lenient |
| Owner decisions | 8 | 12 (§f) |

### Q-01…Q-41

| Status | Run 1 | Corrected |
|---|---|---|
| Decision needed | 8 | 23: Q-02, Q-05, Q-07, Q-08 (via JF-01), Q-10, Q-12 ((1) anchor, (3) T1b and estimand; PI and statistician by 2027-10-01; (2) is fact 6), Q-14 (values), Q-17 (a, b, e; d via SQ-05), Q-18, Q-21 (licence, chain), Q-22, Q-24, Q-26, Q-27 (a, b), Q-29, Q-30, Q-31, Q-32, Q-34 (arms at the T1 lock depart from the plan's final-lock default; PI and statistician by G4), Q-36, Q-38, Q-40, Q-41 (via JF-23) |
| One-line fact | 12 | 10: Q-03, Q-04, Q-09, Q-11, Q-16, Q-19, Q-20, Q-23, Q-35, Q-37 (lead time) |
| Proposed closed by stricter-default | — | 2: Q-15 (A27, B14), Q-25 (F9, F10) |
| Proposed closed by default, robust design, defer, cut or keep | 21 | 6: Q-01, Q-06, Q-13, Q-28, Q-33, Q-39 |

**Partly closed** (counted above by their open part): Q-17 (c) (D5); Q-21 jäv (A35; licence, chain and the jäv decider H33; owner–Klara relation fact 14; PI's disclosure decision, sheet 19 g); Q-23 response level (B27b; operators fact 35); Q-27 annex content and processor runbook (A15, B27a, B27b; the PUA's own assessment and DPA figure H32); Q-37 setup and storage-change triggers (D4, D6; lead time fact 27). Q-12 (1), (3) and Q-14 are not closed: ProtocolConfig (R2) only makes the build independent of the values, which stay open (Q-12 with the PI and statistician, sheet 18; Q-14 in H31, values with the focus group by G3; WCAG 2.2.1 reliance H23).

**Moves since run 1:** to decision: Q-10, Q-12, Q-14, Q-18, Q-21, Q-24, Q-26, Q-27, Q-31, Q-32, Q-34, Q-36, Q-38, Q-40 (closed or fact in run 1) and Q-17; to fact: Q-03, Q-37; Q-07's displayed-sum part stays open until the PI fixes the cut-offs (H6). A row closes only when its G0 pack §7 answerer answers or confirms it.

### JF-01…JF-23

Columns: **Entry** = run-1 closure kept, with a named entry; **Stricter** / **Robust** = closed by a run-2 entry; **Step 1** = settled by statute or an approval once VER-signed or approved, no entry; **Open** = goes to a named role.

Run 1 closed 90 and left 63 open. Of run 1's 90 closures: 17 keep their basis with an entry, 28 are re-based on a stricter reading and 8 on a robust design, 9 now rest on step 1, 28 are reopened. Of run 1's 63 open: 10 close by a stricter reading, 6 by a robust design, 4 rest on step 1, 43 stay open.

| JF | Topic | Sub | Entry | Stricter | Robust | Step 1 | Open | Handling |
|---|---|---|---|---|---|---|---|---|
| JF-01 | Journal duty | 8 | 1 | 0 | 1 | 0 | 6 | Legal opinion on a, b, e, h and f's journalhandling limb, after a PI precedent check. f staff side robust (C6, OD-12). c H12; d H6. g A8. |
| JF-02 | OSL outsourcing | 12 | 0 | 0 | 3 | 4 | 5 | (i), (iii), (iv), c: 10:2a DPIA section (H4); f only if (i) negative. e, g robust clauses (A3); h disjoint sets (A4). a, b, (ii), d by OSL 24:8, lag 2020:914, prop. 2022/23:97 once VER-signed. |
| JF-03 | Disclosure on referral | 7 | 1 | 2 | 0 | 0 | 4 | e, f stricter (B11, A10). c A11. a: adults and form step 1 (OSL 12:2); 16–17 limb open for the AR (OSL 12:3 with FB 6:11). b decision (H29, with its recommended default). d, g H3. |
| JF-04 | Orosanmälan | 8 | 1 | 1 | 0 | 3 | 3 | d stricter (B6b; the personal duty by practice, B6a). g entry (B5). a, c by VER, with fact 17; e by SoL 3 kap. 1 § (barn = under 18) with 19 kap. 1 §, once VER-signed. b fact 17. f PI text. h mandatory part H3. |
| JF-05 | EPL; minors | 11 | 5 | 2 | 0 | 4 | 0 | b, h stricter (F2, F5). c, d, e, f, i entries (F1, F3, A1, F4). a VER; g, j by the approved application; k by RDR-12's approval. |
| JF-06 | GDPR basis etc. | 10 | 3 | 1 | 1 | 1 | 4 | h stricter (B3); d robust (B28, OD-12). c, f, g entry (B29). i Art. 20(3) once VER-signed. a, b controller's provision (B21); e per request (C1); j PI text (B22). |
| JF-07 | Archive law | 7 | 2 | 2 | 0 | 0 | 3 | a, f stricter (C11). e, g entries (C19, A6). d: format limb step 1 under a Region huvudman once ARK 2026/92 §6.3–6.4 is VER-signed (fact 30 for SQ-02, SQ-03); which archive authority stays with Q-02 (H1); which records are preserved and acceptance of the package go to the samråd (BG-plan, gallringsframställan); a key deposit is a PUA decision only if the PUA wants a dump (conditional). b, c Regionarkivet and huvudman (H34). |
| JF-08 | LOU | 6 | 0 | 5 | 0 | 0 | 1 | a, c, d, f (A32); e (A35). b only if consideration exists. |
| JF-09 | Cybersäkerhetslagen | 5 | 1 | 3 | 1 | 0 | 0 | Proposed closed (pending confirmation). a, e (A14); d (B27a); c robust annex (A15); b entry (A15 flow-down). |
| JF-10 | Ads | 7 | 0 | 4 | 0 | 0 | 3 | If ads run: a, b, e, f (B15, B16); c, d, g at G4. |
| JF-11 | Insurance | 5 | 0 | 1 | 0 | 0 | 4 | a (A34). b, c, e insurance facts; d PI text. |
| JF-12 | DOS-lagen | 5 | 0 | 4 | 1 | 0 | 0 | Proposed closed (pending confirmation), if OD-12 chooses A26. b, c, d, e (A27, A28, B14). a robust: participant pages (A28) plus staff web (A26, OD-12); if A26 is declined, a's staff part goes to the AR (step 5). |
| JF-13 | Afa | 5 | 0 | 1 | 1 | 0 | 3 | b stricter (F9), a robust (F12). c–e facts. |
| JF-14 | Object Lock | 6 | 0 | 2 | 1 | 1 | 2 | b, c (C8). f robust (A16). d TF 2:13 st. 2 once VER-signed (row H keeps the line, C9). a H17; e PI text (C3). |
| JF-15 | Huvudman | 5 | 1 | 0 | 1 | 0 | 3 | d B8. e robust (A33). a, b H1. c fact 16. |
| JF-16 | 46elks | 7 | 0 | 2 | 0 | 0 | 5 | f, g (A23, A24). a, b H5. c only on refusal. d H5 under a recorded basis (C4). e H4. |
| JF-17 | Utlån | 7 | 0 | 1 | 2 | 0 | 4 | e (D4). f, g robust annex (C13). a–c legal opinion under G0 criterion 16 (Regionarkivet's view asked in the samråd as context); d only if utlån. |
| JF-18 | Registration | 6 | 0 | 0 | 1 | 0 | 5 | a–e registrator decisions (H28), AR on the provider time (E2). f robust extract (E1). |
| JF-19 | Deletion at processor | 6 | 0 | 5 | 0 | 0 | 1 | a, b, c, f (D2); d (C15). e at G4. |
| JF-20 | Retention wording | 5 | 1 | 0 | 0 | 0 | 4 | b C19. a PI text (C19). c Afa. d, e Regionarkivet at G4 (conflict). |
| JF-21 | Consent record | 5 | 0 | 0 | 1 | 0 | 4 | a robust (C16). b, c SQ-05 before G3 (fact 29). d arkivansvarig (fact 29). e only if BankID signing. |
| JF-22 | Transfers | 4 | 1 | 2 | 0 | 0 | 1 | a, d (C14); c (B8). b conditional (only if the huvudman changes after data exist; plan default: no change): moving originals Region→KI needs avhändande by regionfullmäktige decision (arkivlagen 15 §; RS 2019-0549 §2.9; RDR-18 pt 13), plus samråd (RS §2.1); KI→Region needs a statute, a föreskrift or a regeringsbeslut (arkivlagen 12 §); a copy disclosure after secrecy review avoids both. |
| JF-23 | DSL 4:3 | 6 | 0 | 0 | 0 | 0 | 6 | d (F02 SOP line: advice to contact FHV treated as an åtgärd; effective only with H3). a–f H3. |
| **Total** | | **153** | **17** | **38** | **14** | **13** | **71** | Open: legal 7, decisions 43, facts 12, conditional 9 |

Facts (12): JF-04 b; JF-11 b, c, e; JF-13 c, d, e; JF-15 c; JF-20 c; JF-21 b, c, d. Conditional (9): JF-02 f, JF-08 b, JF-10 c, d, g, JF-16 c, JF-17 d, JF-21 e, JF-22 b. Legal opinion (7): JF-01 a, b, e, h; JF-17 a, b, c. JF-01 f is counted closed for its staff side (C6); its journalhandling limb is part of the legal opinion (§e3).

## (c) Robust design choices

R1–R40 from run 1, R41–R54 from run 2 and R55–R57 from the gap fill, with status after the gap fill.

| # | Design | Status (entry) |
|---|---|---|
| R1 | Build for 16–17-year-olds | Kept |
| R2 | ProtocolConfig for criteria, windows, anchors, T1b, calendar, footers, T0R | Kept (Q-12, Q-14 values open) |
| R3 | Generic stratum_code | Kept |
| R4 | Self-declaration plus one-number lookup | Kept (B8); pilot text names it (B12) |
| R5 | Pilot records live until G6 | Stricter: removal only under row K after G5 validation (C15) |
| R6 | Ledger row is the original | Robust: PDF/A renderer with a consent-time trigger behind a default-off flag; the arkivansvarig and the AR decide before the first production consent, on SQ-05's answer if it has come (C16) |
| R7 | Delete-after-store at 46elks | Kept behind a default-off flag (C4) |
| R8 | 10:2a and 10:2 as alternative bases | Kept (A5) |
| R9 | Two staff sets | Robust: disjoint person sets with a test (A4) |
| R10 | Backups at a second provider | Robust: Swedish or EU-headquartered provider, no non-EU parent, compliance lock; location in the 10:2a section (A16) |
| R11 | MCFFS 4 kap. baseline | Stricter position table (A14); annex checklist robust (A15) |
| R12 | Destruction register on restore | Stricter: dated completion line, Art. 19 list (C8) |
| R13 | Feedback bodies outside erasure until JF-01 | Kept (A6); Q-36 is a PUA decision (H30) |
| R14 | Audit log ≥5 years | Robust by owner choice (OD-12), HSLF-FS 4:2–3 too (C6) |
| R15 | OSL 40:7 g § | Stricter marking (C7); export filter (A13) |
| R16 | Safety call after distress STOPP | Kept (B4) |
| R17 | Crisis block versioned apart | Kept |
| R18 | “minst tio år … kan i stället bevaras” | Kept (C19); PI wording |
| R19 | Both timestamps on inbound SMS | Kept (E2, robust); the date rule is the registrator's (H28) |
| R20 | IPS wording for PAUS and F-14 | Kept (MD5, MD8) |
| R21 | Memo lines under either JF-01 answer | Kept (MD6) |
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
| R41–R54 | Both bases named (B21); case-by-case erasure (C1); first-layer reply (B22); backup-tail clause (C3); four notice clauses (B23); guard test and SOP table (B24); ad click disclosed (B17); vårdgivare journals own care (A8); checklist at feedback slots (MD7); export filter (A13); RCT T2–T4 control (B20); both OSL bases (A5); monitor role unassigned (H25); pilot text names the check (B12) | Kept |
| R55 | Participant keeps a copy of own consent record | New (B2) |
| R56 | Ledgers carry the OSL 5:2 fields for every type; neutral extract | New (E1) |
| R57 | Run-1 JF-06 c, f, g designs recorded | New (B29) |

**Reclassified from stricter reading to robust design in the gap fill (14):** contract clauses A3, A7, A15, A33, C13 (the controller decides them at signature; the clause text holds under every reading); reserved 10:2a prövning A4, A16; registration E1, E2; C16 (cost and dependency; owner choice); recurring effort above negligible A26, C18, F11, MD2 (method §4 criterion 3). A26, C16, C18, F11 and MD2 cost more than asking, so the owner chooses them (OD-12). The review added the robust entries B27b and F12 (splits) and reclassified A25, B28 and C6; B28 and C6 join OD-12.

## (d) Run-1 assumptions and what happened to each

RA numbers are run-1 assumption numbers; labels in the right column (A…, B…, H…) are §l entries and §e decisions.

| # | Run-1 assumption | Now |
|---|---|---|
| RA1 | Teach-back maturity | Practice (F3) |
| RA2 | No re-consent at 18 | Practice (F4) |
| RA3 | EPL 14 § assurances | Approval settles it |
| RA4 | Orosanmälan personal; coded row | Personal duty practice (B6a); no third party told stricter (B6b); coded row robust (B5) |
| RA5 | Concern for any child | Practice (B7) |
| RA6 | Both sub-studies registered | Decision (H16) |
| RA7 | Identity by call plus SMS | Decision (H15) |
| RA8 | Swedish only | Stricter (B14) |
| RA9 | Neither confirm nor deny | Practice (B9) |
| RA10 | Notices without the provision | Reversed: both bases (B21) |
| RA11 | JF-06 b–d, f–j | b reopened; h stricter; d robust (B28, OD-12); c, f, g entry B29; i step 1; j robust |
| RA12 | Erasure normally refused | Robust (C1) |
| RA13 | Object Lock 90 days | Decision (H17); clause C3 |
| RA14 | One controller | H1 |
| RA15 | No KMS | H20 |
| RA16 | Art. 16/18/19 existing | Reversed: Art. 18 in full (B28, robust, OD-12) |
| RA17 | Staff data under employers | Reversed: decision (H35; A2 default) |
| RA18 | Projektavslut 2030-01-01 | H21 |
| RA19 | Statistician copy under a DTA | Reversed (C14) |
| RA20 | Operator executes gallring | H18 |
| RA21 | Repository a working copy | Robust (D15) |
| RA22 | Acute under vital interest | Acute ground table as H3 default; orosanmälan row H3 |
| RA23 | Oral consent (OSL 12:2) | Step 1 once VER-signed for adults and form; 16–17 limb open for the AR; scope per ground stricter (A10) |
| RA24 | 112 with code list per huvudman | Acute ground table as H3 default; non-acute cannot-consent case to AR and PI (H29, with its recommended default) |
| RA25 | Crisis numbers in STOPP confirmation | Kept |
| RA26 | “Under 18” marker | Kept |
| RA27 | Non-clinical caller hands over | Kept |
| RA28 | Feedback calendar, no DMC | Q-13 default |
| RA29 | No AE item set | Decision (H31) |
| RA30 | Arms at T1 lock | Proposed default for Q-34; departs from the plan's default (final lock); PI and statistician decide by G4 |
| RA31 | Annex from 4:4 | All of 4:1–4 as robust contract proposal (A15) |
| RA32 | Incident notice 8 h | Stricter runbook (B27a); annex clause robust (B27b); DPA figure H32 |
| RA33 | Lockout after 5 | Kept |
| RA34 | No eID | H22 |
| RA35 | No host antivirus | Reversed (A21) |
| RA36 | Alert relay and monitor | Kept |
| RA37 | Dedicated number | H19 |
| RA38 | Staff web outside DOS-lagen | Robust if the owner chooses it (A26, OD-12); else step 5 to the AR |
| RA39 | Ads by age and location | Stricter (B15, B16) |
| RA40 | No incentives | Kept |
| RA41 | Usability by interviews | Decision (H31) |
| RA42 | Applying huvudman issues IPS | H1 |
| RA43 | Klara sole processor | Fact (Q-03); role separation robust (A4) |
| RA44 | No payment, no contract | Stricter (A32) |
| RA45 | TMF is the studiepärm | Kept |
| RA46 | No monitor | H25 |
| RA47 | Push to WP branch | Kept |

## (e) What genuinely remains

### (e1) Huvudman and controller decisions (36)

| # | ID | Decision | Recommended default | Who | When |
|---|---|---|---|---|---|
| H1 | Q-02; JF-15 a, b | Huvudmän, controller, archive authority, IPS issuer | KI–Region joint routine; one controller and instance; one recruiting huvudman; archive clause in January; applying huvudman issues the IPS with the PI; Afa not a controller if the grant conditions (J-12), once filed, give Afa no say over purposes and means | Region Stockholm/SLSO, KI | Early January 2027 |
| H2 | Q-22 | Who pays | One-page table incl. ≈25–31 PD, test SIMs, PDF/A and WARC tools | Owner, PI (G0 §7); Klara, research finance | Before G0 |
| H3 | Q-41; JF-23 a–f; JF-03 d, g; JF-04 h | Purposes and basis for feedback and non-emergency measures; SoL via DSL 1:6 | Route B (6(1)(e) + 9(2)(g)); “yes” on 1:6; route C triggers JF-01 care branch; acute measures only under the 4 kap. 3 § vital-interest exception; 6(1)(d)/9(2)(c) only where the participant cannot consent; 9(2)(j) not relied on for safety measures (ground table in the handbook) | PUA's AR (DPO consulted) | With JF-01, before G2 texts |
| H4 | JF-02 (i), (iii), (iv), c, f; JF-16 e | OSL 10:2a assessment | DPIA section from the eSam checklist; 46elks under 10:2a with 10:2 alternative; who decrypts; backup location stated (A16) | AR | G0 preliminary, G3 signed |
| H5 | JF-16 a, b, d | 46elks role, contract, retention | Processor for study processing; sign Art. 28 or switch; S-08 only by explicit decision; outbound metadata 14 days; inbound deleted after storage once the basis exists | AR | G0; letter A ≈2027-01-15 |
| H6 | Q-07 | Criteria, cut-offs, acute risk | Criteria as configuration. ISI-only cut-offs: F-16 not built (the IPS F-16 edit by the issuer with the PI under T19); the reviewer sums by hand and a second delegated person sums independently from the same raw data in the system before the decision is recorded; neither sum, distance to the cut-off nor the second check is recorded, only the decision per criterion with its reason code (recurring ≈1–2 min per eligibility review, ≈180 reviews). PSS-10 cut-off: PI chooses between that and the bare sum under RDR-08 (F-16). Clinician judges acute risk | PI | G2 |
| H7 | Q-05 | Primary outcome | RDR-20 plus departures row | PI | G2 |
| H8 | Q-29 | Sleep advice | Option 1, frozen phrase bank (F8) | PI | G2 |
| H9 | Q-30 | Withdrawal keywords | No footer and no PAUS keyword; STOPP always recognised; pause via the self-service page or staff (RDR-15; F08); alt. STOPP+PAUS footer in one GSM-7 segment (the plan's default) | PI; EPM | G2 |
| H10 | RDR-09 | Reminders | Option B. B replaces RDR-09's decision (“Not built. Automated reminder jobs”) and F-13's re-send rule, so it needs a revised RDR-09 and a new IPS F-row (scheduled reminders fixed at activation, tier plan), written by a human (T19) and approved by the issuer with the PI in IPS v1.0. After IPS v1.0, IPS §5 applies (Kritisk-Studie). If B, the AR decides Art. 5(1)(c) | PI; IPS issuer with the PI (MDR); AR (Art. 5(1)(c)) | Before IPS v1.0 |
| H11 | RDR-04 | Receipt timing | Sent at once, valid 15 min | PI | G2 |
| H12 | RDR-11; JF-01 c | Safety-call note | The clinician's vårdgivare's journal if the clinician acts as its staff (never the participant's employer); else a brief note in the forskningshuvudman's safety file outside the system (archive check in the CHG) | Forskningshuvudman | Before G3 |
| H13 | RDR-03 pt 2(c) | Crossover hold | One capped postponement; discontinuation by clinician | PI | rct-1.0 |
| H14 | RSK-18; REQ-ASM-006; Q-10 (RCT) | Reassigned numbers | Pilot T1: keep REQ-ASM-006 as written (≈20 calls, ≈0.3 PD, an existing plan step). RCT: F-26 in rct-1.0; T1 on signal only (signal = a 46elks non-delivery receipt or a participant-reported change, seen by staff; no system flag from inbound content; does not detect recycled numbers) once 46elks confirms quarantine exceeds the gap (stricter RCT option ≈4–8 coordinator PD, ≈480 contacts) | AR (T1, DPIA); PI (G4) | Before the first pilot T1 invite |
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
| H27 | G0 criteria 3, 16 | Opinions ordered | JF-01 core and JF-17 a–c (G0 criterion 16); conditionally JF-04 b, JF-23, JF-16 c, JF-10 c; with the proposed amendment of plan §6 G0 row, G0 criteria 3 and 16 and JF list §5 (§l item 1) | AR | G0 |
| H28 | Q-38; JF-18 a–e | Registration | One ärende; ledgers as register; every type registered (no “ringa betydelse”, no OSF 2 §); outgoing upprättat at 46elks acceptance; incoming inkommen on arrival at the provider (TF 2:9 with 6 §). First the AR decides whether the provider arrival time may be stored (E2) | Registrator; AR (data item) | G0 (PU-10); before G3 |
| H29 | JF-03 b (non-acute) | Disclosure without consent when a participant cannot consent and is not in acute danger | Only a statutory duty (OSL 10:28) or nödrätt (BrB 24:4), minimum data, one code list. For data under research secrecy (OSL 24:8) there is no care-need secrecy breaker (10 kap. 27 § does not apply to 24:8). OSL 25:12–13 lift only health-care secrecy at a health-care authority, so they could matter only if JF-01 finds care data at a Region health-care authority that 24:8 does not also cover (OSL 7 kap. 3 §) | AR and PI (DPO consulted) | Before the G3 SOP; BrB 24:4 filed and VER-signed first |
| H30 | Q-36 | Erasure footprint | Run-1 robust design: bodies outside erasure until JF-01 (A6); phone hash in an overwritten side table | PUA | G1 |
| H31 | Q-14, Q-31, Q-32 | Protocol details | Q-14 values co-designed, frozen in pilot-1.0; Q-31 interviews only; Q-32 no AE item set | PI | G2 / G3 |
| H32 | Q-27 (a), (b) | Supply-chain assessment; DPA deadline | (a) PUA signs its own assessment on A15's checklist and table; (b) the shorter of 8 h and its figure | PUA | G0 / G3 |
| H33 | Q-21 | Licence and contracting chain | Template licence by G3; chain settled at G0; a non-tied decider for Klara matters, named in the roles instrument | Owner, Klara, forskningshuvudman (G0 §7) | G0 / G3 |
| H34 | Q-17(b) | Framställan for NOT COVERED types incl. never-joiners (row A, SQ-19) | Row A tillstyrkt before the first prospect, or the milestone criterion; decliners as in row A (coded per-person record) unless the arkivansvarig and PI decide counts only under T13. See D1, fact 31 | Huvudman (gallringsbeslut); Regionarkivet; PI (EPM side) | Before the first prospect (G3) |
| H35 | Staff data | Staff data in the study system | Recorded as the controller's own processing (accounts, MFA, capabilities, audit rows; purpose: security and accountability) in the Art. 30 input, the processor's Art. 30(2) record and the DPIA input; a staff Art. 13 paragraph in the onboarding SOP (A2 default) | AR | Before staff accounts in production (G3) |
| H36 | GDPR Art. 34 | Whether and how participants are told of a breach | admin_notice (F-08) as the route: one admin_notice per affected participant, each sent by a named clinician's own click, never batched or scheduled; wording by the PI, approved by EPM. A batched or system-sent breach notice needs a new RDR and IPS row first (T3, T7) | AR (Art. 34); PI (text) | Before the G2 texts |

### (e2) Confirm-facts (39)

**PI (14):** 1 age 16–25 (Q-09); 2 clinicians' employer, senders, callers, data manager (Q-08); 3 precedent for research-only clinician messages (JF-01); 4 earlier MDR wording and Afa categories (MK-26); 5 paid ads and budget, 16–17 share (Q-16); 6 pilot T0 and T1 only (Q-12(2)); 7 list generator (Q-11); 8 statistician and generator employers (JF-22); 9 summer rate (Q-35); 10 crisis numbers, Bris; 11 Intyg Klara (J-13); 12 named verifier for load-bearing sources: every source a step-1 closure in §b rests on (OSL 24:8, lag 2020:914, prop. 2022/23:97, OSL 12:2–3, GDPR Art. 20(3), ARK 2026/92 §6.3–6.4, TF 2 kap. 13 § st. 2, SoL 19:1 and 3 kap. 1 §, OSL 10:28, EPL 18 § in both wordings, SFS 2026:1229 points 2–3) and every source cited by an entry that a gate relies on (method §6; REQ-DOC-005), listed per entry in the register; also OSL 10:27 and 40:7 g §, BrB 24:4 (not on file; to be filed), C-427/24 paras 23 and 26–28; FL 16 § and KL 6 kap. 28 § (A35) and lag (2019:504) (F9), not on file: file each with SHA-256 and an SRC ID before the G0 batch; patientskadelagen (A34), not on file: file before the batch that confirms A34; LOU 1:15, 3:17, 5:3 (A32), on file: VER before G0; C-367/19 stays support only; 13 letter E (JF-13 c–e, Q-20); 14 the owner's relation to Klara (J-19) and COI declarations (Q-21 facts).

**Huvudman functions (11):** 15 templates and PUB-avtal incident figure; 16 behörig företrädare, delegation, Ethix signatory, Art. 6(3) provision (JF-15 c); 17 who is covered by SoL 19:1 (JF-04 b; c in the same answer); 18 insurance cover (JF-11 b, c, e; Q-19); 19 procurement value, only if consideration exists; 20 registrator's routine for rights requests; 21 managed devices, export landing; 22 accessibility form URL, authority name, own review; 23 ads: joint control, platform terms (JF-10 c, g); 24 research support: KTA or KI MDR checklist or house format; 25 KI IT: SMS Connect.

**Archive (8):** 26 does Regionarkivet's regime apply where a Region authority only takes part (D12)? 27 samråd lead time (Q-37); 28 Regionarkivet's view on utlån (JF-17), asked in the samråd as context for the opinion; 29 SQ-05 (informs C16's flag) and JF-21 d (AdES); 30 SQ-02, SQ-03, leveransspecifikation; 31 row A window, SQ-19 (with H34), SQ-06 unknown senders; 32 row 28 classes; 33 at G4 SQ-12, Q-39. The conflicts JF-19 e (AR with Regionarkivet), JF-20 d (the authority; PI and PUA record the default) and JF-20 e (Regionarkivet, SQ-18) are decisions at G4 (§b).

**Klara and providers (5):** 34 VPS provider, DPA, ISO 27001; 35 Q-03 (name, organisation number, processor role) and Q-23 (operator, deputy not the owner, no study or care role, who has production access today); 36 maintainer by 2027-01-31; 37 Klara's 46elks terms and any consideration (J-14); 38 the chosen backup provider confirms compliance-mode Object Lock in writing (A16).

**46elks (1):** 39 letter A (Art. 28, deletion, port-out, price, incident deadline, history period, per-user records, arrival time, refusing post-close inbound, blocks in receipts, number quarantine).

### (e3) Legal opinions (2)

**JF-01 core: a, b, e (patient limb), h, and f's journalhandling limb.** The staff-side safeguards of HSLF-FS 2016:40 4:2–3 and 9–10 are built either way (C6, if the owner chooses it under OD-12). Remaining: are feedback and review care; does MFA apply to login-free pages; do 3 kap. 16–17 §§ apply to study SMS; are study records journalhandlingar; who is vårdgivare. No filed level 1–3 practice covers research-only clinician feedback. The care reading conflicts with the approved login-free access, needs personnummer and an eID sub-processor, costs 4–6 weeks and an amendment, so criteria 2–4 fail. A late “care” answer is costly. Handling: PI precedent question, then the huvudman's legal function before the G2 texts; outside counsel only if it declines or answers “care” (H27). Conditional escalations: JF-04 b, JF-23, JF-16 c, JF-10 c.

**JF-17 a–c (utlån).** Whether the processor arrangement is utlån or technical storage is a legal characterisation, not a fact: RS 2019-0549 §2.8 can by its wording cover a private processor running and storing the system, and an utlån to a private actor needs regionfullmäktige's decision. G0 criterion 16 names JF-17, and plan G3 requires the utlån opinion. Regionarkivet's view is asked in the samråd as context (fact 28).

## (f) Cut and simplify list (PD saved)

| # | What | Saved | After the direction |
|---|---|---|---|
| 1 | 21 of 23 JF out of the paid order (JF-17 a–c now ordered) | ≈25–50, less the JF-17 opinion; conditional on the amendment | Under the current G0 criteria 3 and 16 a sub-question leaves the order only when a confirmed entry closes it. H27 (order only the JF-01 core and JF-17 a–c) also needs a recorded amendment of plan §6 G0 row, G0 pack criteria 3 and 16 and the JF list §5, so that sub-questions settled at step 1 or routed to an H decision or a fact also leave the order. Without that amendment, JF-02 (i)–(iv), c; JF-03 a, b, d, g; JF-04 a–c, h; JF-18 a–e and JF-23 a–f are still ordered, possibly from the huvudman's own legal function |
| 2 | VER only for load-bearing sources | ≈20–23 | Incl. sources of gate-relied entries |
| 3 | No evening on-call | ≈15–30 | Plus notice within the annex deadline (B27a, B27b) |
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
| 20 | MDR memo 4–6 pages | ≈2.5–3.5 | Plus MD1 |
| 21 | MDSW route a pointer | ≈2–3 | — |
| 22 | DSR register to SOP | ≈2–3 | — |
| 23 | Outbox leases | ≈1.5–2 | — |
| 24 | 46elks reconciliation | ≈2 | Needs H5 (a)/(c) |
| 25 | F-29 at G4 | ≈2–4 | — |
| 26 | Guardian branch etc. | ≈2–3 | F2; F5 −0.25 |
| 27 | Release-note generators | ≈2–3 | — |
| 28 | Own WCAG review | ≈2–4 | A29; staff routes if A26 chosen |
| 29 | Clinician handbook | ≈2–4 | A10; H3, H29 |
| 30 | eID fallback deferred | ≈2–3 | — |
| 31 | TOTP only | ≈2–3 | — |
| 32 | Validation plan ≤5 pages | ≈1.5–3.5 | H25 |
| 33 | CI simulation | ≈1.5–2.5 | — |
| 34 | Pilot avställning deferred | ≈2–3 | C15 |
| 35 | RCT interest form deferred | ≈4–8 cond. | MD8 |
| 36 | ALTCHA cut | ≈1.5–2 | — |
| 37 | Recruitment host deferred | ≈2–3 | — |
| 38 | F-16 displayed sum | ≈2.5–3 cond. | Not built if cut-offs ISI-only (H6 default); else PI decides (H6) |
| 39 | Birth-year check out of pilot | ≈2–3 | — |
| 40 | Reminder option B | ≈2–3 + 5–10 | H10; only once the revised RDR-09 and the IPS v1.0 row are approved |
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
| 54 | Weekly checklist item | ≈0.75 | Robust (MD7) |
| 55 | Phrase bank etc. | ≈2–3 | F8 |
| 56 | Idle timeout | ≈0.5 | — |
| 57 | Deviation classification in TMF | ≈0.5–1 | — |
| 58 | DB roles, KMS, Django | ≈2–5 | H20 |
| 59 | Load test in soak | ≈1 | — |
| 60 | PITR on staging, quarterly | ≈1–2 | Real-data drill (A19, −0.5) |
| 61 | Token-open audit row (T12: removes an audit write; reverses REQ-AUD-002 and do-not-repeat BL-09) | ≈1 if adopted, not counted in the saving | OD-13 |
| 62 | Supply-chain extras | ≈1.5–3 | A15 table |
| 63 | CONSORT SQL view | ≈1–1.5 | — |
| 64 | Key-file export | ≈0.5–1 | — |
| 65 | Consent scope model | ≈1.5–2 | Decliners H34 |
| 66 | isMinor at read time | ≈0.5 | — |
| 67 | Läkemedelsverket letter | ≈1 | — |
| 68 | 7-point claims check | ≈1 | Project texts by owner choice (MD2) |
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

**Owner decisions (12):**
- **OD-0:** adopt the method (§2, §4, §6, §7, v0.2) with the ≈3 PD threshold and “negligible recurring effort” = automated or at most about one hour of human time a year, with no fee (§k).
- **OD-1:** derived REQ status; checkReqDbrGate must read it.
- **OD-2:** adopt for the build the reading of the archive-rules non-negotiable (D12). Adoption for the build only; the arkivansvarig confirms, citing Regionarkivet's answer (fact 26) where there is one; a later relaxation is a superseding entry confirmed by the arkivansvarig (method §6, §7).
- **OD-3:** archive clause timing (D11); letter F held to 2027-01-22.
- **OD-4:** single KEK and overwrite erasure (C2).
- **OD-5:** I-05 through catalogue privileges.
- **OD-8:** default-off flags.
- **OD-9:** adopt for the build the archive check under KI (D13); KI's arkivansvarig confirms.
- **OD-10:** gates.json law flag (B25), schema change by a human.
- **OD-11:** staff names in the repository.
- **OD-12 (new):** choose the robust designs A26, B28, C6, C16, C18, F11 and MD2, whose cost exceeds the cost of asking (method §3 step 4). Declining A26 sends Digg kap. 6 to the AR as a step-5 decision.
- **OD-13 (review):** whether token-page opens leave the hash-chained audit and stay only in sched.token_open (cut 61). This is a T12 stop condition and needs a REQ-AUD-002 change; default: keep the row.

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

Run-1 gaps now covered by a proposed entry or decision: restores (C8); Art. 16/18/19 (B28); staff data (H35); Art. 34 via admin_notice, one clinician click per participant (H36); orosanmälan scope (B7); phone reveal (A12); Q-36 vs PDL 3:14 (A6, H30); provider time (E2, H28); signed originals (D15); archive trigger (D12); BG §5 fallback (D11); WARC/1.0 (D9); statistician copies (C14); outage response (B27a, B27b); log retention (C10); 72-h patch (A22); audit clause (A15); fail2ban and AIDE (A20); goal storage (A31); “extern granskning” (A29); phrase bank (F8); pilot lookup disclosure (B12); refusal rows (H34, fact 31). Other run-1 gaps stand as listed in the pre-direction report §(h).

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
3. **Reminders.** Option B, which replaces RDR-09's no-automated-reminder decision and F-13: revised RDR-09, new IPS row (issuer with the PI), and the AR's Art. 5(1)(c) decision (H10).
4. **REQ-GOV-011.** Default-off flags (OD-8).
5. **Key file.** No separate export.
6. **PDF/A consent record.** F01 proposed PDF/A at consent as a stricter reading. SQ-05 asks how ARK 2026/92 §3.2 (PDF/A for e-signed records to be preserved; conversion recommended inside the signing service) applies to a click consent. That is interpretive, so criterion 1 holds. F03's cost point holds: rendering in the worker adds one direct runtime dependency to that app's budget of about 25 (plan §7; WP01-T05), with veraPDF in CI only. Resolution: C16 is a robust design because of cost and the extra runtime dependency (criterion 3; OD-12). The REQ-DAT-016 renderer is built with a consent-time trigger behind a default-off flag. Before the first production consent (C16's point of no return), the arkivansvarig and the AR decide in writing, on Regionarkivet's answer if it has come; the recommended default is the consent-time trigger on. Silence never selects export-time rendering (B26). Cost: one-off ≈1 PD against the plan (≈2–3 against run 1).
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
23. **Incident notice.** B27a runbook; B27b annex clause; the DPA figure is the PUA's (H32); the Art. 34 route is H36.
24. **46elks account controls.** A18, C5.
25. **Q-36.** PUA decides at G1 (H30), A6 the default.
26. **JF-14 period.** H17, C3.
27. **Depends on JF-01:** texts, IPS and memo lines, eID fallback, A6, journalhandling limb, route C, Q-08.
28. **Depends on Q-16:** JF-10, W-06/07/16/17, ad DPIA section, interest form, recruitment host, B15–B17.
29. **Depends on 46elks:** H5, number, C4, H4, A18, A25.
30. **G4 “file” date (2027-11-01):** Q-16, B15, F-26, randomisation plan, crossover hold; Q-12 anchor by 2027-10-01 (G4 entry).
31. **IPS v1.0:** F-14 wording (MD8), keyword list (MD5), checklist at slots (MD7), STOPP confirmation, F-16 per H6. Human edits under T19.
32. **Q-22 first** for everything priced.
33. **F-16 (F01 vs F05).** F05 adopts “F-16 not built” as the stricter MDR reading; F01 found it holds cleanly only with ISI-only cut-offs, because a PSS-10 cut-off (reverse-keyed items) makes hand-scoring risky for enrolment within the approved criteria (trial validity vs MDR, criterion 2). Resolution: H6 decides; “F-16 not built” is H6's recommended default, not an entry; Q-07's displayed-sum part open until H6.
34. **Row C (F03 vs F07).** F03 ran rows B and C during conduct; F07 keeps G-08 and row G open as logging against minimisation, and row C sessions and rate-limit counters sit on the same conflict. Resolution: row B stricter (C12); row C built but run only after tillstyrkan and the controller's period (C10).
35. **JF-03 b (F04 vs safety).** Fixing necessity_other to BrB 24:4 reflects that OSL offers no care-need exception for research-secret data in the non-acute cannot-consent case. Resolution: acute table as H3's default; the non-acute case to the AR and PI (H29), with its recommended default.
36. **Contract terms (F02, F08, F10 vs F03, F07, F10 entries).** One rule: contract clauses are robust proposals the controller decides at signature (A3, A7, A15, A33, C13).

## (j) Suggested order of work (no edits now)

**0. December 2026.** Owner adopts the method (OD-0) and chooses proposals; Claude Code drafts entries as `proposed` on a branch. The owner checks K-04/K-05 and drafts letter A; **Klara, as processor and the party that will hold the 46elks account (K-01), sends it** (reply ≈2027-01-15). PI asks KI IT. Phone Regionarkivet (lead time; D12). Take egenvarddev offline.

**1. First week of January 2027.** One meeting with frågor-till-PI.md; Q-02; archive clause; Q-22 table; five bundled e-mails (silence builds only in dev and CI, B26); letter E only after F9, F10 and F12 are confirmed (at once, method §7).

**2. Owner decisions.** OD-1, OD-2, OD-3, OD-5, OD-8, OD-9, OD-10, OD-12, OD-13 before the baseline; OD-4 in the key-custody ADR (≤2027-02-19) with A31; OD-11 before new documents.

**3. Baseline change set before G0 (2027-01-31).** Opinion order (H27); proposed amendment of plan §6 G0 row, G0 criteria 3 and 16 and JF list §5 to accept a recorded H27 decision not to order; VER rule; watch list; G0 core and law flag; cuts; archive-checked CHG; 10-item samråd request; tag. G0 batch: D11, D12, D13, A32, A35, B26, F9, F10 (its sentence travels in letter E), F12, and H28 at PU-10. A35 and F9 are confirmed at G0 only once their sources are filed and VER-signed; otherwise they, and letter E, wait.

**4. By 2027-02-19.** Key-custody ADR; framework ADR; AIDE, ClamAV, chrony, fail2ban (A20, A21).

**5. Before the G2 texts (early March).** JF-01 core and H3; H29; orosanmälan coverage; insurance; Q-05, Q-07 (H6), Q-10, Q-18, Q-29, Q-30, Q-31, Q-32, Q-40; reminders; receipt timing; IPS v1.0 wording; texts with B2, B21–B23, C1, C3, C19; named VER. G2 batch: B1, B2, B5, B12, B21, B22, B23, B24, B28, C1, C3, C19, MD6.

**6. G2 → G3 (2027-08-16).** M-DPIA with 10:2a section and backup location (H4, H20, A16); SQ-05 answer (C16 flag); first framställan with J and L; H34 before the first prospect; pen test; WCAG review; H12; pilot-1.0 freeze 2027-06-15; pilot registration. G3 batch before the first production record: C16, D6, E1, E2 (with H28), C4, C5, C2, A16, A36, B4, D1, D10, C10, C12, D4, D7, D8. Before the DPA signature (G3 at the latest; at once if it is signed earlier): A3, A15, A33, B27b, C13. Before the first pilot T1 invite: H14 with B20 and B13.

**7. G4.** Q-16 with B15–B17; Q-12 anchor; F-26; randomisation plan; crossover hold; F-29; RDR-09b only under A; G4 batch: B15, B16, B17; C14 before the first transfer; C17 before the pilot archive delivery (G5).

**8. G5–G7.** Delta review; C18 if chosen; row K (C15); decommissioning samråd; archive delivery only after D3, D9, C8, C11, D2, A6 confirmed; 46elks sub-account closed.

## (k) Stricter reading by design

**The direction, verbatim** (`docs/progress.md`, “Owner direction (stricter reading by design)”):

> “If there is a question that is difficult to answer but design implications are minor in scope (such as archiving an extra field from material that is already being archived), then perhaps we should solve that question via design and not legal advice or similar. Meaning we should always, in these instances, default to the stricter interpretation of the relevant regulatory framework.”

**Criteria** (method §4): interpretive; one stricter reading satisfies every framework; minor (≈3 PD one-off, no new data item, text, step, flow or recipient, and **negligible recurring effort**, applied here (subject to OD-0) as automated or at most about one hour of human time a year and no fee); reversible with a named point of no return; recorded. Method §3 tries practice no less strict first; §5 reserves roles, contracts, registration and the controller's own decisions. The rule cuts both ways.

### Closed by stricter-default: 56 entries; 38 JF sub-questions

| Entry | ID | Reading adopted | Design change | PD | Questions closed |
|---|---|---|---|---|---|
| F2 | JF-05 b | EPL 18 § 2027 wording for every consent | No law_version | 0 | JF-05 b |
| F5 | JF-05 h | Lapse from decision date, enforced | Gate; tests | 0.25 | JF-05 h |
| B6b | JF-04 d, h | No third party told; no voluntary report (the personal duty rests on practice, B6a) | SOP | 0.1 | JF-04 d (with B6a); h voluntary part |
| B3 | JF-06 h | Reinstatement on own statement | Refusal rule | 0.25–0.5 | JF-06 h |
| B27a | JF-09 d | Processor awareness counts; 1-h threshold; threats count | Runbook 1 h / 8 h / 1-h outage; summary generated from patch log | 0.35–0.45 | JF-09 d |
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
| A10 | JF-03 f | Scope per ground | Handbook | 0.1 | JF-03 f |
| B11 | JF-03 e | Participant only advised to contact FHV; nothing sent to FHV | None | 0 | JF-03 e |
| C7 | 40:7 g § | Treated as applying | Marking | 0 | — |
| A12 | Roles memo §9 | Art. 25(2) | Audited reveal | 0.5 | — |
| MD1 | MK-26 | Categories are statements | T-10 clause | 0.05 | T-10 scope |
| MD3 | IPS §5 | Every F-row change may touch integrity | One line per F-row | 0.1 (recurring ≈1–2 h over the project) | IPS §5 |
| C17 | REQ-ASM-005 | Licence covers archive and repository copies | INSTRUMENTS.md | 0.1 | Licence scope |
| C15 | JF-19 d | Removing the live copy is gallring | Row K | 0.25 | JF-19 d |
| A14 | JF-09 a, e | In scope; MCFFS 2026:11 4 kap. 3 § duty to assess certification | Position table | 0.5–1 | JF-09 a, e |
| C8 | JF-14 b, c | Backups beyond use | Re-apply; dated record | 0.1 | JF-14 b, c |
| C9 | Row H | Keep the line | Unchanged | 0 | — |
| A18 | RDR-21 pt 8 | 4:21 admin logs | Quarterly review | 0.1 | — |
| A19 | REQ-OPS-002 | 4:28 on real data | Drill within 30 days | 0.5 | — |
| A20 | WP05-T07 | 4:29 needs more than a firewall | AIDE, fail2ban, auditd | 0.5–1 | WP05-T07 point |
| A21 | MCFFS 4:24 | Anti-malware exists, so used | ClamAV alert only | 0.5 | — |
| A23 | JF-16 f | LEK 9:27 only transient | None | 0.05 | JF-16 f |
| A24 | JF-16 g | Blocking possible, silent | Mapping test | 0 | JF-16 g |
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
| F9 | JF-13 b | Every departure reported | Letter E | 0.25 | JF-13 b (a robust, F12) |
| A35 | JF-08 e; Q-21 | Jäv | Non-tied decider | 0.25 | JF-08 e |
| F10 | RDR-22 pt 6 | Truthful description | AI-assisted development sentence (the system itself uses no AI, RDR-07) | 0.1 | Q-25 AI part |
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
| 4 | JF-06 d | “gäller dock inte” | B28 (OD-12) | 1–1.5 | Robust |
| 5 | JF-06 h | Staff reinstate | B3 | 0.25–0.5 | Stricter |
| 6 | JF-06 j | Short notice | B22 | 0.25 | Robust |
| 7 | JF-06 e | Blanket line | C1 | 0.1 | Robust |
| 8 | Q-17(a) | Silent on backups | C3 | 0.1 | Robust |
| 9 | WP19-T07 | EPM line | B23 | 0 | Robust |
| 10 | Q-27(b); JF-09 d | Controller figure; 2 h | B27a runbook (B27b annex clause robust); DPA figure H32 | 0.35–0.45 | Stricter |
| 11 | Staff data | Employers' records | H35 (A2 default) | 0.25 | Reopened |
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
| 23 | JF-03 b | 25 kap. list | H29 (with its recommended default) | 0.25 | Reopened |
| 24 | Roles memo §9 | Number in header | A12 | 0.5 | Stricter |
| 25 | MK-26 | Cut | MD1 | 0.05 | Stricter |
| 26 | RDR-01 item 4 | Gates only | MD2 (OD-12) | 0.25 + recurring | Robust |
| 27 | IPS §5 | Not assessed | MD3 | 0.1 | Stricter |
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
| 38 | Egenvård R13 ctrl 1; RDR-21 pt 8 (R36) | DPO chooses | C5 | 0.1 | Robust |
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

29 stricter, 16 robust, 8 reopened. The decliner reversal stays withdrawn (SQ-19, H34).

### Lenient defaults still relied on (step-6 decisions; a step-5 entry only for the staff web if OD-12 declines A26)

| ID | Lenient reading | Stricter reading and cost | Who |
|---|---|---|---|
| RDR-05 pt 8; JF-01 a, b, h | Login-free pages lawful | MFA/eID: 4–6 weeks, sub-processor, personnummer, amendment | JF-01 core |
| Q-10 | No eID at consent | BankID ≈20–30 PD | PI; EPM (H15); AR for the security side (H22) |
| MCFFS 4:18 | Possession links | As above | PUA (H22) |
| RSK-18, T1 leg | No check before T1 | Pilot T1: ≈20 calls, ≈0.3 PD (recommended); RCT all windows ≈4–8 coordinator PD, ≈480 contacts | AR (H14) |
| REQ-ASM-009, pilot | No birth-year check in the pilot (T0, T1 only; F-26 covers RCT T2–T4 from rct-1.0) | ≈3 dev PD and a participant step, only if the pilot adds T2–T4 | PI (Q-12(2), G2); AR (Art. 5(1)(f), 32) |
| RDR-09 B | Reminders to responders | Back to A: 2–3 + 5–10 PD | AR (H10) |
| Q-26 | Keys on the host | KMS 4–8 PD, sub-processor | PUA (H20) |
| Q-04 | No second SMS provider | 2–3 PD, sub-processor | PUA, biträdet (G0 §7); AR decides the lenient reading |
| JF-16 c; S-08 | LEK operator only if refusal | Switch ≈1 PD before G2, 5–10 after G3 | AR (H5) |
| Q-17(e) | Operator executes | 2–3 PD, weaker least privilege | PUA (H18) |
| WP20-T07; SQ-12 | No separate pilot delivery | 2–3 PD, decrypted copy | Regionarkivet |
| JF-17 | Technical storage (plan working assumption; no filed practice) | Authority hosting ≫3 PD | Legal opinion (G0 crit. 16; G3), then AR and arkivansvarig; if utlån, regionfullmäktige decision before the first study record at the processor |
| JF-21 d | Anchors without AdES | Trust service | Arkivansvarig (fact 29) |
| SQ-19 | Plan: coded per-person declined-consent record under Samtycken (row A; REQ-CON-002) | Counts only (EPM FAQ, level 2) would be a T13 change to rows 5 and 7 and row A | Arkivansvarig and PI (H34), before the first prospect |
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
| **Not minor** (criterion 3, incl. recurring effort) | eID cluster; Q-26; Q-04; RSK-18; REQ-ASM-009; JF-17 fallback; JF-21 d; WP20-T07; GCP; WCAG 3.3.4; participant text (JF-04 f, JF-06 j, JF-10 d, JF-11 d, JF-14 e, JF-20 a, WP19-T07, REQ-CON-005, Q-30, Q-31, Q-32); recurring effort: MD2, A26, C6, C18, F11 (robust by owner choice); C16 (cost and dependency); B28 (participant text and a new IPS F-row) |
| **Not interpretive** | Q-02, JF-15 a–c; Q-22; Q-41 with JF-23 and JF-03 d, g; JF-02 (i), (iii), (iv), c, f; JF-16 a–c, e; JF-11 b–e; JF-13 c–e; JF-08 b; JF-17 d; JF-07 b, c; JF-01 c, d, e; JF-10 c, g; registration (Q-38, JF-18 a–e); contract clauses (A3, A7, A15, A33, C13 as robust proposals); Q-27 (a), (b); Q-21 licence; Q-17(b); A4, A16 (10:2a); Q-05, Q-07, Q-18, Q-24, Q-29, Q-30, Q-40; facts in §e2 |

### Net effect

| Measure | Run 1 | Corrected run 2 |
|---|---|---|
| JF (153) | 90 closed, 63 open | 69 proposed closed by entry (17 / 38 / 14), 13 step 1, 71 open |
| JFs proposed closed in full | 8 | 1 (JF-09), 2 if OD-12 chooses A26 (JF-12); JF-05 needs VER, the approvals and confirmation of F1–F5 and A1 |
| Open by route | Legal 5 | Legal 7; decisions 43; facts 12; conditional 9 |
| Q rows | 8 / 12 / 21 | 23 decision, 10 fact, 8 proposed closed (2 stricter); 5 partly closed |
| Huvudman decisions | 15 | 36 |
| Confirm-facts | 36 | 39 |
| Entries | — | 119 (56 / 53 / 10 / 0) |
| Effort added | — | ≈25–31 PD one-off against run 1 (sum once per §l entry; run-1 robust costs and F8's run-1 ≈1 PD excluded; C16 counted against run 1 at 2–3, ≈1 against the plan). Recurring: negligible for stricter entries; owner-chosen robust designs ≈0.25 PD/yr (A26), ≈2 h/yr (C6), ≈3 h/yr (C18), ≈0.5–1 PD over 2027–2029 (MD2), any extra ändringsansökan (F11; 2 000 kr; normally decided within 35 days, longer in summer and at Christmas) |
| Avoided | ≈25–50 | A further ≈15–24 PD plus ≈1–1.5 late rework |
| Saving vs plan | 230–360 | ≈215–355 |

## (l) Draft register entries

If the owner adopts them (after OD-0), the 119 items become `proposed` entries DBR-001… without gaps, adopted by “Adopts:” clauses, each in the PR of its design change, confirmed by the named roles before production in a batch per gate (G0, G2, G3, G4), at once where a point of no return comes first.

**Register formalities the guard enforces (method §6; `tests/lib/basis.ts`):**
- Every non-withdrawn, non-superseded entry, proposed included, has the REQ rows and RDRs in its Design and the plan §15 Q rows in its Question cite it back; an adopted entry names at least one REQ row. The row must be `planned` or `in-progress`: REQ-DOC-010, REQ-GOV-006, REQ-DOC-001–003 are `implemented`, and checkReqDbrGate fails an implemented row that cites an unconfirmed entry. Process-only entries therefore cite a planned row, mostly REQ-DOC-006 (§14 documents) or REQ-DOC-005 (gate snapshot). Each such row then waits for every entry citing it (checkReqDbrGate): D4, D7 and D8 go in the G3 batch, or each process-only entry gets its own planned REQ row per document. **Flagged, no fitting planned row:** A20, A21 (host intrusion detection, anti-malware: propose a new REQ-SEC row), A32 (Q-22 cost table not a §14 document), B15, B16 (ad rule set: add a REQ row at G4 if ads run), D13 (natural row REQ-GOV-006 is implemented: propose a new planned row). **Weak fits:** A34, B26, D11, D12, D15.
- An entry whose frameworks touch arkiv, BG-plan, ARK or gallring names “RDR-18 pt 11 row N” in Design or Change control (the guard reads that exact form). Rows are given below. D4, D6, D11, D12 have no type row of their own; they cite row 28, 4 or 28 with pt 12 and are flagged.
- Cost states “one-off N PD” (a single number; write a range as its upper bound, e.g. “one-off 3 PD (2.5–3)”) and “recurring: negligible” or “recurring: N PD per year”; a stricter-reading entry needs “recurring: negligible” and ≤3 PD. When drafted: C18 “one-off 1.25 PD (1–1.25); recurring: 0.4 PD per year”; MD2 “one-off 0.25 PD; recurring: 0.33 PD per year”; A26 “one-off 3 PD (2.5–3); recurring: 0.25 PD per year”; F11 “one-off 0.5 PD; recurring: N PD per year”, with N estimated from ≈5 min per text plus any ändringsansökan; F8 “one-off 1 PD (run 1); recurring: negligible”; A6 “one-off 1 PD (run 1, 0.5–1); recurring: negligible”; B4 its run-1 one-off figure.
- Change control names an existing CHG-nnnn or starts “n/a (”: before its CHG exists a proposed entry writes “n/a (CHG opened in the design PR; class …)”.
- Confirmation needed from lists only “authorised representative”, “arkivansvarig”, “registrator”, “PI”, “issuer”, each with an optional parenthesis, separated by “;” (so “issuer; PI”, “authorised representative (of each controller)”).
- The cells below are drafts; align them with these rules when the entries are drafted.

Abbreviations: AR authorised representative; ark arkivansvarig; reg registrator; iss+PI IPS issuer with the PI. Cost = one-off PD / recurring (n = negligible).

### Entries per confirming role

| Role | Entries | Groups |
|---|---|---|
| AR (GDPR, DSL, OSL/TF, cybersäkerhetslagen, LOU, FL/KL, DOS-lagen, other; Q rows answered by the PUA) | 92 | A (33), B (28), C (24), D4, D6, E (2), F1, MD2, MD8 |
| PI (ethics-approval scope; Q rows the PI answers) | 52 | A27, B (28), F (12), MD (7), C1, C3, C17, C19 |
| ark (Regionarkivet via samråd where plan §13 requires) | 39 | C (24), D (13), E1, E2 |
| iss+PI (MDR) | 8 | MD (7), B28 |
| reg (OSL 5 kap.) | 3 | E1, E2, D15 |

Q rows are closed by the G0 pack §7 answerer for each row: PI (Q-01, Q-06, Q-07, Q-13, Q-14, Q-25, Q-29, Q-31, Q-32, Q-33); PI and statistician (Q-34); PI and PUA (Q-15, Q-18, Q-40); PI, with the owner drafting (Q-28); PUA (Q-17, Q-27, Q-36, Q-37, Q-39); PUA registrator (Q-38); forskningshuvudman (Q-19); Klara and PUA (Q-03, Q-23); owner, Klara and forskningshuvudman (Q-21). Q-03 and Q-23 name the PUA beside Klara in G0 §7, so the entries resting on them (A4, B27b) need the AR. Q-21 names the owner, Klara and the forskningshuvudman, so its jäv decider is the forskningshuvudman's (H33), and A35 is confirmed by the forskningshuvudman's AR. The method has no rule for answerers who never confirm (owner, Klara); OD-0 can add one.

### A. Authorised representative (33)

| Entry | ID | Basis | Title | Design | REQ | Cost | Change control | Confirm | PoNR |
|---|---|---|---|---|---|---|---|---|---|
| A1 | JF-05 f | robust | Art. 8 not relied on | None | REQ-CON-006 | 0/n | n/a | AR | none |
| A3 | JF-02 e, g | robust (contract) | Annex measures; 10:2a on operator change | Annex; access review | REQ-DOC-006, REQ-OPS-009 | 0.25/n | Contract | AR | DPA signature |
| A4 | JF-02 h | robust | Disjoint person sets | Test | REQ-STU-003 | 0.25/n | Normal | AR | none |
| A5 | JF-02 (iii) | robust | Both OSL bases | None | REQ-SCH-016 | 0/n | n/a | AR | none |
| A7 | RDR-18 pt 9 | robust (contract) | Extract in 1 working day | Annex | REQ-DAT-011, REQ-DOC-006 | 0/n | Contract | AR | none |
| A8 | JF-01 g | robust | Vårdgivare journals its care | RDR-11 | REQ-STU-004, REQ-SAF-009 | 0/n | RDR-11 edit | AR | none |
| A10 | JF-03 f | stricter | Scope per ground | Handbook | REQ-SAF-005 | 0.1/n | n/a | AR | none |
| A11 | JF-03 c | robust | Consent or statute | None | REQ-SAF-005 | 0/n | n/a | AR | none |
| A12 | Roles memo §9 | stricter | Audited reveal | Action; test | REQ-STU-003, REQ-AUD-002 | 0.5/n | Kritisk (access control) | AR | none |
| A13 | JF-04 a, c | robust | Export filter | Filter | REQ-DAT-002 | 0.1/n | Kritisk (export) | AR | none |
| A14 | JF-09 a, e | stricter | All of 4 kap. | Table | REQ-DOC-004 | 0.5–1/n (yearly 3:19 follow-up and SMS-outage exercise: hours a year to be stated and tested against OD-0) | Standard | AR | none |
| A15 | JF-09 b, c; Q-27(a) | robust (contract) | Annex checklist; supply-chain table | Annex; table | REQ-DOC-006, REQ-DOC-005 | 0.5/n | Contract | AR (H32) | DPA signature |
| A17 | RDR-21 pt 3 | robust | Controller names decrypter | None | REQ-DAT-001 | 0/n | n/a | AR | none |
| A18 | RDR-21 pt 8 | stricter | 46elks records reviewed | Access review | REQ-OPS-009 | 0.1/n | Standard | AR | none |
| A20 | WP05-T07 | stricter | AIDE, fail2ban, auditd | Provisioning | REQ-OPS-003 (flag) | 0.5–1/n | Normal | AR | none |
| A21 | MCFFS 4:24 | stricter | ClamAV alert only | Provisioning | flag | 0.5/n | Normal | AR | none |
| A22 | 4:31 | practice | 72-h patch start | Runbook | REQ-OPS-008, REQ-SEC-008 | 0/n | n/a | AR | none |
| A23 | JF-16 f | stricter | No LEK role replaces Art. 28 | None | REQ-SAF-006 | 0.05/n | n/a | AR | none |
| A24 | JF-16 g | stricter | Blocks not resent | Test | REQ-SCH-013 | 0/n | Normal | AR | none |
| A25 | LEK | robust | LEK retention assumed (holds whatever 46elks answers to letter A question 8); RDR-21 pt 8 G3 evidence becomes “46elks LEK status confirmed, or the DPIA records assumed LEK retention” (a plan change for the owner) | DPIA line (input to the controller's DPIA) | REQ-DOC-006 | 0.1/n | n/a | AR | none |
| A26 | JF-12 a staff part | robust (OD-12) | Staff web under DOS-lagen | CI, review, statement | REQ-ACC-001, REQ-ACC-002 | 2.5–3/0.25 PD per year | Normal | AR | none |
| A27 | JF-12 b; Q-15 | stricter | Neutral statement | Lint | REQ-ACC-002 | 0.25/n | Normal; T9 | AR; PI | none |
| A28 | JF-12 c, e | stricter | Participant pages; 11 §; union build | Validator | REQ-ACC-001 | 0/n | CI | AR | none |
| A29 | REQ-ACC-001 | practice | Own review (Digg) | Sample | REQ-ACC-001 | 0/n | G3 wording | AR | none |
| A30 | REQ-ACC-002 | stricter | Two dates | Stamps | REQ-ACC-002 | 0.5/n | Date exemption | AR | none |
| A31 | REQ-INT-006 | stricter | Encrypted goal | ADR; test | REQ-INT-006 | 0.5–1/n | ADR; T18 checked | AR | none |
| A32 | JF-08 a, c, d, f | stricter | Any consideration a kontrakt | Cost column | flag | 0.25/n | n/a | AR | none |
| A33 | JF-15 e | robust (contract) | One DPA per controller | WP19-T05 | REQ-DOC-006 | 0 (≈1)/n | Contract | AR of each | DPA signature |
| A34 | JF-11 a | stricter | No patientskadelag reliance | E-mail; G2 item | REQ-DOC-005 (weak) | 0.1/n | n/a | AR | none |
| A35 | JF-08 e (jäv reading; revisit if Q-21) | stricter | Tied persons declare and take no huvudman decision on Klara | Roles-instrument paragraph; the decider is named by the forskningshuvudman (H33) | REQ-DOC-006 | 0.25/n | n/a | AR (of the forskningshuvudman) | none |
| A36 | REQ-GOV-008 | stricter | Staging synthetic | SIMs, aliases | REQ-GOV-008 | 1.5/n (if the test SIMs carry a subscription fee: recurring fee, robust under OD-12) | Kritisk | AR | none |
| B27a | JF-09 d | stricter | Processor runbook 1 h / 8 h / 1-h outage | Runbook | REQ-OPS-008, REQ-OPS-014 | 0.35–0.45/n | Standard | AR | none |
| B27b | Q-27(b); Q-23 response level | robust (contract) | Annex and operator-agreement incident clauses | Annex | REQ-DOC-006 | 0.1/n | Contract | AR (H32) | DPA signature |

### B. Authorised representative and PI (28)

| Entry | ID | Basis | Title | Design | REQ | Cost | Change control | Confirm | PoNR |
|---|---|---|---|---|---|---|---|---|---|
| B1 | REQ-CON-001 | practice | 15–17 text | WP19-T07 | REQ-CON-001 | 0/n | Kritisk-Studie | PI; AR | G2 submission |
| B2 | REQ-CON-005 | robust | Participant keeps a copy | Download; PI text | REQ-CON-005 | 0.5/n | Kritisk (endpoint); Kritisk-Studie | PI (H24); AR | G2 submission |
| B3 | JF-06 h | stricter | Own-statement reinstatement | Rule; test | REQ-WDR-010 | 0.25–0.5/n | Kritisk | PI; AR | none |
| B4 | RDR-15 pt 2 | robust | Post-withdrawal call | Texts | REQ-WDR-001, REQ-SAF-005 | run 1 | Texts | PI; AR | first such record |
| B5 | JF-04 g | robust | “kan vara skyldiga”; coded row | Youth text | REQ-CON-001, REQ-SAF-009 | 0/n | T9 | PI; AR | G2 submission (text); first orosanmälan (coded row) |
| B6a | JF-04 d (personal duty) | practice | Personal duty (Socialstyrelsen handbook p.26, level 2, on file; strength to be recorded) | SOP | REQ-SAF-009 | 0/n | Kritisk-Studie | AR; PI | none |
| B6b | JF-04 d (no third party told); JF-04 h voluntary part | stricter | No third party told; no voluntary report from research data | SOP | REQ-SAF-009 | 0.1/n | Kritisk-Studie | AR; PI | none |
| B7 | REQ-SAF-009 | practice | Any child | SOP | REQ-SAF-009 | 0.1/n | Kritisk-Studie | AR; PI | none |
| B8 | JF-15 d; JF-22 c | robust | Self-declaration | Script | REQ-ENR-006 | 0/n | Kritisk-Studie (G4) | AR; PI | none |
| B9 | Guardians | practice | Neither confirm nor deny | SOP | REQ-DOC-006 | 0/n | SOP | AR; PI | none |
| B11 | JF-03 e | stricter | Participant only advised to contact FHV; nothing sent to FHV | None | REQ-SAF-005 | 0/n | n/a | AR; PI | none |
| B12 | RDR-14 pt 7 | robust | Pilot text names check | Sentence | REQ-ENR-006, REQ-CON-001 | 0.25/n | Normal; T9 | PI; AR | G2 submission |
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
| B24 | JF-23 (design support; closes no sub-question; revisit if Q-41) | robust | Guard test; SOP table | Test | REQ-STU-003, REQ-SAF-009 | 0.25–0.5/n | Standard | AR; PI | G2 submission |
| B25 | gates.json | stricter | Law flag | Guard | REQ-DOC-005 | 0.5/n | Normal (human schema) | PI; AR | none |
| B26 | Fact e-mails | stricter | Silence never closes | Tags | REQ-DOC-005 (weak) | 0.1/n | n/a | AR; PI | none |
| B28 | JF-06 d | robust (OD-12) | restrict_processing | Scope; tests; Art. 18(3) notice text | REQ-WDR-001, REQ-WDR-008, REQ-DAT-001 | 1–1.5/n | Kritisk; new IPS F-row superseding F-20 (restriction and export exclusion), written by a human under T19 and approved by the issuer with the PI before build; Art. 18(3) notice text by the PI through EPM (Normal before G2, Kritisk-Studie from G2); RDR-15 pt 2 | AR; iss+PI; PI (text) | G2 submission |
| B29 | JF-06 c, f, g | robust | Run-1 designs recorded | None | REQ-ENR-003, REQ-WDR-001 | 0.1/n | n/a | AR; PI | none |

B10 is withdrawn: it is not an entry. The label names H29's recommended default (only a statutory duty or nödrätt, minimum data, one code list), built in dev and CI only until the AR and PI decide. B27 is split into B27a and B27b (group A); the Art. 34 route is H36.

### C. Authorised representative and arkivansvarig (24)

| Entry | ID | Basis | Title | REQ | Cost | Change control (archive row) | Confirm | PoNR |
|---|---|---|---|---|---|---|---|---|
| C1 | JF-06 e | robust | Two references; case-by-case | REQ-WDR-005, REQ-WDR-007 | 0.1/n | T13; RDR-18 pt 11 row 21 | AR; ark; PI | first erasure; G2 |
| C2 | REQ-WDR-007 | stricter | Overwrite erasure | REQ-WDR-007, REQ-OPS-011 | 0/n | T13; RDR-18 pt 11 row 21; OD-4 | AR; ark | first erasure |
| C3 | JF-14 e | robust | Backup-tail clause | REQ-CON-001, REQ-OPS-002 | 0.1/n | Normal; RDR-18 pt 11 row 27 | AR; PI; ark | G2 |
| C4 | JF-16 d | robust | Delete-after-store flag | REQ-SAF-006, REQ-SCH-014 | 0/n | T13; RDR-18 pt 11 row 12 | AR; ark | first provider deletion |
| C5 | Egenvård R13 ctrl 1; RDR-21 pt 8 (R36) | robust | 14-day history | REQ-SCH-017 | 0.1/n | T13; RDR-18 pt 11 row 12 | AR; ark | first purge |
| C6 | REQ-AUD-003 | robust (OD-12) | HSLF-FS staff side (works under either JF-01 answer) | REQ-AUD-003, REQ-OPS-009 | 1.0/≈2 h per year | T13; RDR-18 pt 11 row 23 | AR; ark | none |
| C7 | 40:7 g § | stricter | Marking | REQ-SAF-005, REQ-DAT-001 | 0/n | T13 if the restricted export enters the archive package (archive check); RDR-18 pt 11 row 18 | AR; ark | none |
| C8 | JF-14 b, c | stricter | Restore re-applies | REQ-OPS-011, REQ-DAT-008 | 0.1/n | Kritisk; T13 with the archive check; RDR-18 pt 11 row 27, row 21 | AR; ark | G7 record |
| C9 | Row H | stricter | Row H keeps backups | REQ-DAT-015 | 0/n | T13 with the archive check; RDR-18 pt 11 row 27 | AR; ark | none |
| C10 | Rows G, C; G-08 | robust | Time-based retention; row C built, run after tillstyrkan and period | REQ-DAT-015, REQ-PRV-003 | 0.25/n | T13; RDR-18 pt 11 row 26, row 4 | ark; AR | first log or session gallring |
| C11 | JF-07 a, f | stricter | Logs are records; template | REQ-DAT-008, REQ-DAT-015 | 0.25/n | T13 with the archive check; RDR-18 pt 11 row 26, row 21 | ark; AR | G7 |
| C12 | Row B | stricter | Row B during conduct | REQ-DAT-007, REQ-DAT-015 | 0.25/n (quarterly two-person row-B runs: hours a year to be stated and tested against OD-0) | T13; RDR-18 pt 11 row 16 | ark; AR | first row-B run |
| C13 | JF-17 f, g | robust (contract) | Archive annex | REQ-DOC-006 | 0.25/n | Contract; RDR-18 pt 11 row 27, row 12 | ark; AR | DPA signature |
| C14 | JF-22 a, d | stricter | No transfer by default | REQ-DAT-001 | 0.25–0.5/n | Kritisk; RDR-18 pt 11 row 24 | ark; AR | first transfer |
| C15 | JF-19 d | stricter | Row K | REQ-DAT-015, REQ-DAT-007 | 0.25/n | T13; RDR-18 pt 11 row 8 | ark; AR | row-K run |
| C16 | JF-21 a (revisit if Q-17(d)) | robust (OD-12) | Renderer with default-off consent-time trigger | REQ-DAT-016 | 1 (base: plan)/n | T13; RDR-18 pt 11 row 7; Kritisk-Studie; dependency budget | ark; AR | first consent (G3) |
| C17 | REQ-ASM-005 | stricter | Licence scope | REQ-ASM-005 | 0.1/n | Normal; RDR-18 pt 11 row 3 | PI; ark; AR | before G5 |
| C18 | REQ-SEC-010 | robust (OD-12) | Monthly re-tests; G6 granskning | REQ-SEC-010 | 1–1.25/≈3 h per year | Normal; T16 (operator runs prod-host checks); RDR-18 pt 11 row 28 | AR; ark | none |
| C19 | JF-20; JF-07 e | robust | Retention formula | REQ-CON-001 | 0/n | Kritisk-Studie; RDR-18 pt 11 row 7 | PI; ark; AR | first consent |
| A6 | JF-07 g (revisit if Q-36) | robust | Bodies outside erasure | REQ-WDR-007, REQ-DAT-015 | run 1 | T13; RDR-18 pt 11 row 19 | AR (H30); ark | G7 |
| A16 | JF-14 f | robust | Second provider, SE or EU, lock | REQ-OPS-002 | 0/n | Kritisk; T13 (storage method) with the archive check; RDR-18 pt 11 row 27 | AR; ark | first locked backup |
| A19 | REQ-OPS-002 | stricter | Real-data drill | REQ-OPS-002, REQ-OPS-011 | 0.5/n | Kritisk; archive check; RDR-18 pt 11 row 27 | AR; ark | none |
| D1 | Rows J, L | stricter | Filed before acting | REQ-DAT-015 | 0.1/n | T13; RDR-18 pt 11 row 12, row 10 | ark; AR | first J/L deletion |
| D2 | JF-19 | stricter | Processor deletion is gallring | REQ-DAT-008, REQ-DAT-007 | 0/n | T13; RDR-18 pt 11 row 12, row 10, row 11 | ark; AR | G7 deletion |

### D. Arkivansvarig (13)

| Entry | ID | Basis | Title | REQ | Cost | Change control (archive row) | Confirm | PoNR |
|---|---|---|---|---|---|---|---|---|
| D3 | RDR-18 pt 8 | stricter | Copy at approval | REQ-INT-001, REQ-DAT-008 | 0.25/n | T13 (archive format) with the archive check; RDR-18 pt 11 row 3 | ark | G7 |
| D4 | RDR-18 pt 12; Q-37 | stricter | Samråd for unplanned changes | REQ-DOC-006 | 0.1/n | RDR-18 pt 11 row 28 (flag; pt 12) | ark; AR (Q-37) | none |
| D5 | SQ-04 | stricter | Clear-text codes | REQ-DAT-012 | 0/n | RDR-18 pt 11 row 24 | ark | none |
| D6 | RSK-25; Q-37 | stricter | No record before tillstyrkan | REQ-OPS-008 | 0.25–0.5/n | RDR-18 pt 11 row 4 (flag; pt 12) | ark; AR (Q-37) | none |
| D7 | WP19-T16 | stricter | Kept current | REQ-DOC-006 | 0.1/n | RDR-18 pt 11 row 28 | ark | none |
| D8 | WP19-T12 | stricter | Strategy at introduction | REQ-DOC-006 | 0.1/n | RDR-18 pt 11 row 28 | ark | none |
| D9 | REQ-OPS-013 | stricter | WARC/WACZ | REQ-OPS-013 | 1–1.5/n | T13; RDR-18 pt 11 row 29 | ark | G7 |
| D10 | REQ-DOC-009 | stricter | Schema per tag | REQ-DOC-009 | 0.25–0.5/n | RDR-18 pt 11 row 28 | ark | pilot package |
| D11 | BG §5 | stricter | Fallback | REQ-DOC-006 (weak) | 0/n | RDR-18 pt 11 row 28 (flag) | ark | none |
| D12 | Trigger | stricter | Any named Region huvudman; evidence: Regionarkivet's written answer (fact 26), when received | REQ-DOC-006 (weak) | 0.5/n | OD-2 adoption; RDR-18 pt 11 row 28 (flag) | ark | first production record |
| D13 | Plan §13 | stricter | Check under KI | flag | 0.1/n | OD-9 adoption; RDR-18 pt 11 row 2 | ark (KI) | none |
| D14 | RSK-24 | robust | Host values in config | REQ-OPS-006 | 0/n | RDR-18 pt 11 row 28 | ark | none |
| D15 | Human records | robust | Controller holds originals | REQ-DOC-005 (weak) | 0/n | RDR-18 pt 11 row 2 | ark; reg | none |

### E. Registrator (2)

| Entry | ID | Basis | Title | REQ | Cost | Change control | Confirm | PoNR |
|---|---|---|---|---|---|---|---|---|
| E1 | JF-18 f | robust | Ledgers carry OSL 5:2 fields; neutral extract | REQ-DAT-014 | 0.15/n | Normal; plan §13 archive check (records-handling routine; RS 2019-0549 §2.6); RDR-18 pt 11 row 28 (flag: no type row for the register) | reg; AR; ark | none |
| E2 | JF-18 b column | robust | Both timestamps; extract follows H28 | REQ-DAT-014, REQ-SAF-006 | 0.25/n | Normal; RDR-18 pt 11 row 16 | AR (H28); reg; ark | first inbound registered |

### F. PI (12)

| Entry | ID | Basis | Title | REQ | Cost | Change control | Confirm | PoNR |
|---|---|---|---|---|---|---|---|---|
| F1 | Q-09; JF-05 c, e | practice | No guardian path | REQ-CON-008 | 0/n | Normal | PI; AR (OSL 12 kap. 3 § limb of JF-05 c) | none |
| F2 | JF-05 b | stricter | 2027 18 § | REQ-GOV-003 | 0/n | Normal | PI | none |
| F3 | JF-05 d | practice | Teach-back | REQ-CON-008, REQ-STU-002 | 0/n | Kritisk | PI | none |
| F4 | JF-05 i | practice | No action at 18 | REQ-CON-009 | 0/n | n/a (no build change) | PI | none |
| F5 | JF-05 h | stricter | Lapse gate | REQ-GOV-001, REQ-GOV-003 | 0.25/n | Normal | PI | none |
| F6 | REQ-CON-002 | practice | Fixed scopes | REQ-CON-002 | 0/n | Kritisk-Studie | PI | none |
| F7 | Re-information | robust | Re-consent only if EPM requires | REQ-CON-001 | 0/n | Kritisk-Studie | PI | none |
| F8 | Q-29 | stricter | Frozen phrase bank | REQ-FBK-002, REQ-INT-001 | run 1/n | Kritisk-Studie; T7 | PI | none |
| F9 | JF-13 b | stricter | Afa told of every departure | REQ-GOV-012 | 0.25/n | none | PI | sending letter E (January; cannot be recalled) |
| F10 | RDR-22 pt 6 | stricter | AI-development sentence | REQ-DOC-008, REQ-GOV-010 | 0.1/n | n/a | PI | letter E if it carries the AI sentence, else G2 submission (v1.0 hash) |
| F11 | Formalia | robust (OD-12) | Narrow formalia | REQ-GOV-001, REQ-GOV-005 | 0.5/≈5 min per text plus any ändringsansökan | Kritisk (schema) | PI | none |
| F12 | JF-13 a | robust | Afa notified of the new system whatever the terms say | REQ-GOV-012 | 0/n (in F9's letter E) | none | PI | sending letter E (January) |

### MD. IPS issuer with the PI (7)

| Entry | ID | Basis | Title | REQ | Cost | Change control | Confirm | PoNR |
|---|---|---|---|---|---|---|---|---|
| MD1 | MK-26 | stricter | Categories line | REQ-GOV-007 | 0.05/n | Normal | iss+PI | none |
| MD2 | RDR-01 item 4 | robust (OD-12) | Claims check on project texts | REQ-GOV-007, REQ-MDR-005 | 0.25/≈0.5–1 PD over 2027–2029 | Normal | iss+PI; AR; PI | none |
| MD3 | IPS §5 | stricter | Line per F-row | REQ-GOV-009 | 0.1/n | IPS bump | PI; iss+PI | none |
| MD5 | Q-30 wording | robust | Fixed keyword list | REQ-GOV-009, REQ-WDR-002 | 0/n | T19 | iss+PI; PI | none |
| MD6 | JF-01 memo | robust | Memo under either answer | REQ-GOV-007 | 0/n | Normal | iss+PI | memo signature at G2 (after JF-01) |
| MD7 | RDR-10 pt 1 | robust | Checklist at slots | REQ-SAF-001, REQ-SAF-004 | 0/n | IPS edits | PI; iss+PI | none |
| MD8 | F-14 | robust | Optional interest form wording | REQ-ENR-002, REQ-GOV-009 | 0/n | Before IPS v1.0 | iss+PI; AR | none |

MD4 (formerly G4, F-16) is withdrawn as an entry: “F-16 not built” is H6's recommended default, decided by the PI, with the IPS F-16 edit by the issuer with the PI under T19.

### Items whose closing needs a decision of the forskningshuvudman

1. **JF legal opinions.** The AR decides at G0 (H27): order only the JF-01 core and JF-17 a–c. G0 criteria 3 and 16 as written accept one exception to ordering: a sub-question closed by a confirmed entry. No entry that closes a criteria-3/16 sub-question is in the G0 batch. H27 therefore needs a plan change, proposed in the baseline change set (§j 3): an amendment of plan §6 G0 row, G0 pack criteria 3 and 16 and JF list §5 under which the authorised representative may record, per sub-question in the svarsregister and dated, a decision not to order it. The reason given is the proposed entry, the H row or fact the sub-question is routed to, or its step-1 source (JF-02 a, b, (ii), d; JF-04 a, c with fact 17; JF-04 e; JF-05 a, g, j, k; JF-06 i; JF-14 d). A step-1 source settles the design question (method §3) but does not by itself take a sub-question off the G0 order; without the amendment these sub-questions are still ordered. JF-15 d and e (B8, A33), needed at G0 (FH-04), are recorded the same way. Of run 1's 90 closures, 53 now rest on a named entry (17 on their run-1 basis, 28 stricter, 8 robust), 9 on step 1, and 28 are reopened to a named role; none keeps a closure without a basis.
2. **Q rows.** Closed by the G0 pack §7 answerer: proposed closed Q-01, Q-06, Q-13, Q-33 (PI); Q-28 (PI; owner drafts); Q-15 (PI, PUA); Q-25 (PI); Q-39 (PUA, deferred). Partly closed: Q-17 (c), Q-21, Q-23, Q-27, Q-37 (§b). Q-12 and Q-34 are decisions of the PI and the statistician (§b).

## Completeness check

This table records the gap fill as made. Some counts and labels it names (for example 21/11/9, 91/51/38/9/3, B27, the G-labels of the MDR entries) were changed later by the review; see “Review corrections (2026-12-10)”.

| # | Finding | Checked against | Fix |
|---|---|---|---|
| 1 | Owner and Klara named as confirmers (D12, D13, A4, A35, B27; Q-03, Q-21, Q-23) | Method §2, §6; basis.ts NOT_CONFIRMING; G0 §7 | Owner reading recorded as adoption (OD-2, OD-9). D12: ark (Regionarkivet's answer as evidence); D13: ark (KI). Klara/owner answers are Q-row facts; A4, A35, B27 confirmed by the AR. Owner row dropped from the role table; sheet wording changed. F03, F10 items corrected |
| 2 | Q rows both closed and open | F02, F05, F08, F09, G0 §7 | Q-36 decision (H30). Q-31, Q-32 decisions (H31) and removed from proposed closed. Q-21, Q-27, Q-37, Q-14 partly closed with open parts named (H31–H33, facts 14, 27). Q table and §a 5 recounted (21/11/9) |
| 3 | Proposed-closed Q rows with no route in the sheet | Sheet | Sheet 18 adds Q-06, Q-14, Q-33 and Q-28 (owner drafts); Q-36 is sheet 28 |
| 4 | B2 lenient basis unsupported | Vägledning p.38 l.954–956 (SHA-256 8c0cbaff…); FAQ (9879600a…) | B2 now robust: copy offered (≈0.5 PD); H24 and sheet 17 quote p.38; 0 practice-lenient entries; reversal 54 |
| 5 | E1, E2 rest on a reserved decision / new data item | Method §5; F03, F08 | E1, E2 robust; registration and date rule to the registrator, provider time to the AR (H28); JF-18 a–e open, f robust; Q-38 decision |
| 6 | Entry G4 (later MD4) vs F01 PSS-10 caveat | F01 REQ-ELG-002; CLAUDE.md (bare sum allowed) | Entry conditional (the review withdrew it: “F-16 not built” is H6's default); Q-07 sum part open (H6); §i 33; sheet 6 caveat |
| 7 | C12 row C vs logging conflict | F07 G-08; method §4 | C12 row B only (0.25); row C into C10 (robust, run after tillstyrkan and period); §k conflict line |
| 8 | A16 basis overstated; A4 | MCFFS 2026:11 4:2 allmänt råd (PDF l.662–666); method §5 | A16 robust (SE or EU, location in 10:2a section); A4 robust; R9, R10, §i 22 reworded. A LOU check is needed only if the authority pays for the backup service directly or through Klara (A32); the origin condition (SE or EU headquarters, no non-EU parent) then goes into that check |
| 9 | B10 secrecy vs care need | F04; BrB 24:4 not on file | Acute table is H3's default; non-acute case is H29 with its recommended default; JF-03 b open |
| 10 | C16 criterion 1, dependency, cost | REQ-DAT-016; plan WP01-T05 (≤25 per app) | C16 robust behind a default-off flag; SQ-05 before G3; one runtime dependency in the worker; cost 1 PD against the plan (2–3 against run 1); §i 6: criterion 1 holds; robust on cost |
| 11 | Recurring effort above negligible | basis.ts “recurring: negligible” | Rule stated (≈1 h a year, no fee). MD2, A26, C18, F11 robust by owner choice (OD-12). MD3 kept: ≈1–2 h over the project. B27 summary generated. §k net effect updated |
| 12 | Confirming roles incomplete | Method §6; basis.ts requiredRoles | D1, D2 add AR; A6, A16, A19 add ark; all five moved to group C; D4, D6 add AR (Q-37 by PUA); C19 adds AR. Totals 91/51/38/9/3 |
| 13 | Register formalities | basis.ts l.414, l.451, checkReqDbrGate | REQ column and RDR-18 pt 11 rows added in §l; note added. Partly rejected: citing REQ-DOC-010 or REQ-GOV-006 would trip the guard (both implemented); planned rows used and gaps flagged |
| 14 | Q-row answerers misstated | Method §6 | Reworded in intro, §l and sheet |
| 15 | JF-03 e counted as kept | §k B11 | Counted as stricter |
| 16 | 22 vs 24 in run-1 arithmetic | — | Pre-gap-fill figure was 24 (31+37+24 = 92). New movement statement in §b |
| 17 | VER-only items counted both ways | Method §3 step 1 | Own “Step 1” column (14) |
| 18 | Kept closures without entry | — | B29 added (JF-06 c, f, g); F1 lists JF-05 c, e; B5 JF-04 g; C19 JF-07 e, JF-20 b; A6 JF-07 g; A15 JF-09 b; B8 JF-22 c; JF-05 g, j, k, JF-06 i, JF-07 d, JF-14 d, JF-03 a, JF-02 a, b to step 1; JF-21 e and JF-18 b to open |
| 19 | 563 rows overstated | Field tables | §a 1 restated: 561 rows with no new question of their type; 92 carry a residual |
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

## Review corrections (2026-12-10)

An adversarial review of the final documents raised findings. The verified ones are applied in this report, in frågor-till-PI.md and in one README line. The field-table parts of C-02, C-16, S-04, S-13 and S-17 were applied to `fields-strict/` separately (merged-tables.json, “reviewCorrections”). Nothing here is a VER, an approval, a gate record, a register entry or a decision.

**Counts now.** Entries 119: 56 stricter, 53 robust, 10 practice, 0 practice-lenient (was 62/48/9). Roles: AR 92, PI 52, arkivansvarig 39, IPS issuer with the PI 8, registrator 3. JF: 69 proposed closed by an entry (17/38/14), 13 at step 1, 71 open (legal 7, decisions 43, facts 12, conditional 9). Q rows: 23 decisions, 10 facts, 8 proposed closed, 5 partly closed. Huvudman decisions 36; owner decisions 12. Run-1 closures: 17 kept, 28 stricter, 8 robust, 9 step 1, 28 reopened. Lenient reversals: 29 stricter, 16 robust, 8 reopened. Item rows: robust-design 60, defer 42; 92 rows carry a residual question (C-01, C-03).

**Entries withdrawn, split or re-based.**
- M-03: the entry for F-16 (formerly G4; MD4 is left unused) is withdrawn. It failed criteria 2 and 3 and is a T19 matter; “F-16 not built” is H6's default. N-05: H6 and sheet 6 now define the second check (an independent hand sum; nothing recorded). N-05's proposal to keep the entry as a robust design is superseded.
- M-05: A9 is withdrawn, because the legal basis is reserved (method §5); its ground table is H3's default, and JF-23 d is open.
- M-24: A2 is withdrawn, because purpose and Art. 30/DPIA content are reserved; it becomes the new decision H35.
- M-04, N-15: B27 is split into B27a (processor runbook, stricter) and B27b (annex clauses, robust, DPA signature). The Art. 34 route is the new decision H36: one clinician click per participant, never batched.
- M-08: OD-0 now defines negligible recurring effort. C6 (≈2 h a year) becomes robust under OD-12; A14, A36 and C12 are flagged for the hours or fee test.
- N-04: B28 becomes robust under OD-12, because it adds participant text and a new IPS F-row (T19; issuer with the PI).
- M-15: A25 becomes robust, because it rests partly on a fact and holds either way.
- M-23: B6 is split into B6a (practice, handbook p.26, strength to be recorded) and B6b (stricter).
- C-14: F9 is split; the new robust entry F12 closes JF-13 a.
- M-09: A35 is narrowed to the jäv reading; the decider is the forskningshuvudman's (H33).
- M-10: A27 needs the PI (Q-15).
- M-11: D12 is confirmed by the arkivansvarig; Regionarkivet's answer is evidence; OD-2 is reworded.
- N-13: E1 gets the archive check and the arkivansvarig.
- M-12: T13 and the archive check are named for C7, C8, C9, C11, D3, A16 and A19.
- M-16, S-02, M-17: entry IDs are narrowed to the questions they close (A4, A6, A8, B5, B24, C16, E1; D4 loses JF-22 b; F4 loses JF-04 e, which the statute settles at step 1).
- C-12: C5's ID is corrected.
- N-17: B11's wording is corrected.
- C-25: D11 and D12 are marked weak fits.

**Routes.**
- M-02, S-01: H27 needs an amendment of the plan G0 row, G0 criteria 3 and 16 and JF list §5. A step-1 source does not by itself take a sub-question off the order, and the saving in §f row 1 is conditional.
- S-02: JF-22 b needs a regionfullmäktige decision if the huvudman changes. It is conditional, not closed.
- S-03: JF-17 a–c (utlån) is a legal characterisation, ordered under G0 criterion 16. Fact 28 is Regionarkivet's view as context, and sheet 47 no longer recommends “ja”.
- S-04: JF-03 a's 16–17 limb is open for the AR (OSL 12:3 with FB 6:11), and F1 adds the AR.
- S-08: JF-07 d is open beyond its format limb.
- S-05: OSL 25:12–13 do not lift research secrecy (24:8); H29, §i 35 and sheet 25 are reworded.
- S-06, C-18: C16's consent-time rendering is decided in writing by the arkivansvarig and the AR before the first production consent. Silence never selects export-time rendering. C16 costs 2–3 PD against run 1.
- S-07: SQ-19 is restated as filed. Coded counts only would be a T13 change to REQ-CON-002 and row A.
- C-09: fact 33 no longer lists the conflicts JF-19 e and JF-20 d, e.
- C-13, N-06: Q-12 and Q-34 are decisions of the PI and the statistician; Q-34's T1-lock default departs from the plan.
- C-15: JF-01 f's journalhandling limb is named in the legal core.
- C-20, M-21, N-18: answerers follow G0 §7 (Q-02 by Region Stockholm/SLSO and KI; Q-12 and Q-34 with the statistician; the owner and Klara Q rows listed).
- M-20, C-07, S-18, N-21: no JF row is shown as “Closed”. JF-12 depends on OD-12, JF-22 is no longer fully closed, and JF-05 needs its entries confirmed.
- N-01: reminder option B replaces RDR-09 and F-13 and needs a new IPS row (issuer with the PI).

**Schedule and register formalities.**
- M-01, C-11, N-20, M-25: each entry now sits in a batch before its point of no return. At G2: B1, B5, B12, B24, B28. Before the DPA signature: A3, A15, A33, B27b, C13. At G3: B4, D1, D4, D7, D8, D10, C10, C12. B13 and B20 go with H14. The G4 batch is named, and D3 comes before archive delivery. F10 and F12 travel with F9 in letter E (G0).
- M-14: groups F and MD have a PoNR column.
- M-07, S-09: fact 12 lists every step-1 and gate-relied source, including FL 16 §, KL 6:28, lag 2019:504 and patientskadelagen, which are not on file; A35 and F9 wait for them.
- M-13, C-26: the guard's rules on back-citation, change control, role names and cost form are stated.
- C-23: OD-5 and OD-8 are placed in §j.
- N-03: cut 61 is a T12 matter and needs the new owner decision OD-13.

**Labels and wording.**
- C-04: B10 is named as H29's default, not an entry.
- C-05: run-1 assumptions are renumbered RA1–RA47.
- C-06: the MDR entries are renamed MD1–MD8, so G0–G7 always mean gates.
- C-10: the run-1 closure arithmetic is restated.
- C-19: the Q-12 anchor is due by 2027-10-01.
- C-24: R55–R57 are named.
- S-10: Afa's role depends on the content of the grant conditions.
- S-11: the backup-origin wording is aligned.
- S-14: MCFFS 2026:11 4 kap. 3 § is named.
- S-16: EPM's 35 days is a normal time, not a ceiling.
- N-16: the AI sentence concerns development only.
- N-07, N-08, N-14: the H9, H12 and H14 defaults are stated in full.

**Question sheet.**
- M-06, N-09, M-18, C-22, N-26: the last section holds decisions, not lenient-practice entries, and the sheet says which entries it shows and where the rest are.
- M-19: silence no longer stands as a yes (question 45).
- M-22, C-21: the confirmers match §l.
- C-17: the effort is 25–31 person-days, not developer days.
- N-10: the new question 15 a covers the missing address.
- N-11, N-12, N-19, N-22, N-23, N-24, N-25, N-27, S-15: these questions are made answerable and accurate.

**Not applied here.**
- Field-table parts outside these three files: S-02 (F03 JF-22 b), S-07 (F01 decliner row), N-03 (F07 token-open row) and C-18 (F01 effortPD).
- M-08's hour and fee figures for A14, A36 and C12 need facts not on file.
