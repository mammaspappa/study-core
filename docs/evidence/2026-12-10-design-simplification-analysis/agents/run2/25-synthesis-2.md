# synthesis-2

- Workflow run: wf_f7f5616d-2bf
- Phase: Synthesis
- Agent ID: ab18077c1eef4f8c8
- Tools used: Bash, Read, StructuredOutput
- Content: the agent's returned result, verbatim (raw JSON beside this file).

## reportMd

# Design simplification analysis, 2026-12-10 (read-only; nothing in the plan has been changed)

**Second edition, after the owner's directions of 2026-12-10.** This report covers the study system for Afa Försäkring Dnr 20260248. It replaces the pre-direction report, which is kept unchanged in `stages/2-synthesis-before-rule/`. It rests on three things:

- **Run 1:** two practice dossiers and eleven field analyses (F01–F11). Each field went through an analyst, a challenger with two lenses (risk, simplify) and a reconciler.
- **The owner's directions:** "stricter reading by design" (§k), and the direction to document the design basis. That direction is now written up as `docs/regulatory/design-basis-method.md` v0.2 and `design-basis-register.md` v0.2 (commits e00b30b, de8255d, aa27670). The register holds no entry yet.
- **Run 2:** a stricter-reading pass and a verifier per field. The verifiers applied method v0.2 §3–§7 and changed or corrected 145 decisions of the pass (each field's verification log). Their final tables are in `fields-strict/`.

Items are cited by plan ID (Q-, JF-, RDR-, REQ-, WP-, RSK-, W-, G-, SQ-), not by line number. Nothing here is a VER, an approval, a gate record, a register entry or a decision.

**How to read "closed".** Every closure in this report is a proposal.

- Under method §3, §6 and §7, each closure becomes a `proposed` entry in the register.
- The owner may adopt an entry for development and CI only, and only after adopting the method itself.
- Before production, the controller-side role for each framework confirms the entry:
  - the authorised representative (behörig företrädare) for GDPR, secrecy and any other framework;
  - the arkivansvarig for archives;
  - the registrator for OSL 5 kap. registration;
  - the PI for the scope of the ethics approval and for plan §15 Q rows;
  - the issuer of the intended-purpose statement (IPS), together with the PI, for MDR.
- The DPO is consulted and never confirms.
- Until confirmation, a Q row or JF sub-question stays open, marked "proposed closed by DBR-nnn".
- Silence is not confirmation.

Proposals that touch a CLAUDE.md non-negotiable are marked **owner decision needed**. Labels such as A12 or C16 are provisional names for the draft entries in §l, not DBR numbers.

## (a) Answer to the owner in ten lines

1. **Rows.** The eleven verified tables hold 642 item rows (run 1: 641; F08's verifier added one). 563 rows (88 %) need no new question: 177 keep, 163 simplify, 81 stricter-default, 45 robust-design, 43 defer, 31 cut and 23 assume-default. The other 79 rows are 39 confirm-facts, 39 huvudman decisions and 1 legal opinion.
2. **Register entries.** After de-duplication, 119 items would become proposed register entries: 77 stricter readings, 32 robust designs, 9 practice defaults and 1 lenient practice put to the controller. 53 run-1 closures that rested on a lenient reading are reversed: 41 to a stricter reading, 7 to a robust design, and 5 reopened as questions for a named role (§k).
3. **Who decides.** The method tightens who decides. A default no longer closes a question by itself. Each entry is confirmed once, before production, by the role that holds its framework, ideally in one batch per gate. The counts per role are 86 for the authorised representative, 51 for the PI, 35 for the arkivansvarig, 9 for the IPS issuer with the PI and 3 for the registrator (§l).
4. **JF sub-questions.** JF-01…JF-23 hold 153 sub-questions. 92 are proposed closed: 31 on their run-1 basis, 58 by stricter-default and 3 by robust design or statute. 61 stay open, and only 4 of them go to a lawyer (the narrowed JF-01 core). The rest go to named roles: 26 as facts, 28 as decisions with a recommended default, and 3 that depend on paid ads (G4). JF-09, JF-12, JF-18 and JF-22 close entirely by design; JF-05 needs only a VER.
5. **Q rows.** Of Q-01…Q-41, 14 need a decision (run 1: 8), 10 are one-line facts (run 1: 12) and 17 are proposed closed (run 1: 21), 6 of them by stricter-default. The decision list grew because method §5 reserves roles, contracts and the controller's own processing decisions, and because practice from Egenvård or journalsystem alone (level 4) can no longer carry a default. Each new decision has a recommended "ja".
6. **Effort (indicative).** The stricter defaults add about 25–32 PD one-off against run 1's proposals. The largest items are:
   - the staff web under DOS-lagen: 2.5–3 PD;
   - a PDF/A consent record at consent time: 2–3 PD against run 1, 0.5–1 PD against the plan;
   - the staging premise: 1.5 PD;
   - GDPR Art. 18 in full: 1–1.5 PD;
   - WARC captures: 1–1.5 PD;
   - monthly security re-tests: 1–1.25 PD.

   They avoid about 15–24 PD of legal, DPO and analysis work. The indicative saving against the plan moves from 230–360 PD to about 215–355 PD.
7. **What genuinely remains** is the same in kind:
   - Q-02: who are the huvudmän, the controller and the archive authority?
   - Q-22: who pays?
   - JF-01 with the JF-23 route: is the feedback research or care, and which purposes and bases carry feedback and safety measures?

   Everything else is a protocol choice for the PI, a fact, or a one-line confirmation by a controller-side role.
8. **What the direction cannot settle.** Five kinds of question stay open, and the analysis does not pretend otherwise:
   - real conflicts between frameworks: erasure against archive retention, secrecy against a reporting duty, minimisation against preservation, and the ethics scope against anything not in the approved texts;
   - participant or prospect text, which always belongs to the PI and EPM;
   - roles and contracts;
   - the controller's own processing decisions;
   - anything above about 3 PD.
9. **Not negotiable (§g):**
   - ethics, registry and amendment gates in code;
   - consent, withdrawal and safety routines;
   - concealed allocation;
   - response-independent sending;
   - no interpretation and no AI;
   - the hash-chained audit;
   - the DPIA, Art. 13 notices and Art. 28 contracts;
   - under a Region huvudman, samråd and tillstyrkan before any study record exists;
   - new: no function shaped by a register entry is enabled outside dev and CI before the entry is confirmed.
10. **Owner decisions and risks.** No proposal breaks a non-negotiable. Ten owner decisions remain (§f); the first is to adopt the method itself (§2, §4, §6 and §7, v0.2). Two run-1 owner decisions are withdrawn: OD-6 (the T19 reading) and OD-7 (token-page capture). The largest risks:
    - a late "care" answer to JF-01;
    - a late "utlån" answer to JF-17;
    - a 46elks refusal after G2;
    - new: any entry whose point of no return passes before the entry is confirmed (first consent at G3, first production record, first deletion, archive delivery).

## (b) Counts

### By proposal and field (verified run-2 tables)

| Field | keep | simplify | assume | robust | confirm | huvudman | legal | cut | defer | stricter | rows |
|---|---|---|---|---|---|---|---|---|---|---|---|
| F01 Ethics, consent, minors | 8 | 15 | 6 | 2 | 6 | 5 | 0 | 4 | 4 | 4 | 54 |
| F02 Data protection | 18 | 14 | 1 | 6 | 1 | 5 | 0 | 1 | 6 | 5 | 57 |
| F03 Secrecy, records, archives | 8 | 8 | 1 | 4 | 1 | 6 | 0 | 1 | 9 | 16 | 54 |
| F04 Care boundary, safety | 17 | 9 | 5 | 3 | 4 | 3 | 1 | 2 | 3 | 6 | 53 |
| F05 MDR, intended purpose | 24 | 10 | 0 | 4 | 1 | 3 | 0 | 1 | 4 | 4 | 51 |
| F06 Trial methodology, reporting | 12 | 15 | 2 | 6 | 3 | 3 | 0 | 5 | 4 | 2 | 52 |
| F07 Security, infrastructure, ops | 24 | 16 | 2 | 4 | 6 | 4 | 0 | 2 | 3 | 11 | 72 |
| F08 SMS, messaging | 16 | 17 | 0 | 7 | 2 | 5 | 0 | 1 | 1 | 4 | 53 |
| F09 Accessibility, UX, content, recruitment | 18 | 12 | 2 | 3 | 3 | 1 | 0 | 3 | 4 | 11 | 57 |
| F10 Governance, contracts, budget | 10 | 16 | 2 | 3 | 7 | 3 | 0 | 4 | 2 | 15 | 62 |
| F11 Engineering process, docs | 22 | 31 | 2 | 3 | 5 | 1 | 0 | 7 | 3 | 3 | 77 |
| **Total, run 2** | **177** | **163** | **23** | **45** | **39** | **39** | **1** | **31** | **43** | **81** | **642** |
| Total, run 1 | 189 | 196 | 57 | 54 | 43 | 24 | 1 | 32 | 45 | — | 641 |

The column is the verifier's final proposal for each row. 82 rows carry a stricter-default decision: F05's MK-26 row is labelled simplify but decided by the stricter reading. Rows overlap, because a plan item is often analysed in two or more fields.

### After removing duplicates

| | Run 1 | Run 2 |
|---|---|---|
| Legal opinion | 1 | 1: the JF-01 core, narrowed (§e3) |
| Huvudman decisions | 15 | 27 (§e1) |
| Confirm-facts | 36 | 39 (§e2) |
| Assumptions and robust designs, or proposed register entries | 47 assumptions and 40 robust designs | 119 proposed entries (§l): 77 stricter-reading, 32 robust-design, 9 practice, 1 practice-lenient |
| Owner decisions | 8 | 10 (§f) |

### Q-01…Q-41 after both runs

| Status | Run 1 | Run 2 |
|---|---|---|
| Decision needed | 8 | 14: Q-02, Q-05, Q-07, Q-08 (via JF-01), Q-10, Q-17 (a, e), Q-18, Q-22, Q-24, Q-26, Q-29, Q-30, Q-40, Q-41 (via JF-23) |
| One-line fact | 12 | 10: Q-03, Q-04, Q-09, Q-11, Q-12 (2), Q-16, Q-19, Q-20, Q-23, Q-35 |
| Proposed closed by stricter-default | — | 6: Q-15 (A27, B14), Q-21 (A35), Q-25 (F9, F10), Q-27 (A15, B27), Q-37 (D4, D6), Q-38 (E1, E2) |
| Proposed closed by default, robust design, defer, cut or keep | 21 | 11: Q-01, Q-06, Q-13, Q-14, Q-28, Q-31, Q-32, Q-33, Q-34, Q-36, Q-39 |

**Moves since run 1:**
- Now a decision: Q-10, Q-18, Q-24, Q-26 and Q-40 (closed by default in run 1) and Q-17 (a fact in run 1). Their defaults rested on the controller's own processing decisions or on level-4 practice (method §3, §5).
- Now a fact: Q-03 moved from closed, because the PUA confirms Klara as processor.
- Now proposed closed by stricter-default: Q-15, Q-21, Q-27 and Q-37 (closed in run 1), and Q-25 and Q-38 (facts in run 1).
- Partly closed as well:
  - Q-07, the displayed-sum part (G4);
  - Q-17 (c) and (d) (D5, C16);
  - the Q-23 response level (B27);
  - the Q-12 (1) and (3) values, by robust design through ProtocolConfig.

A row closes only when its answerer in the G0 pack §7 answers or confirms it.

### JF-01…JF-23 after both runs

Columns:
- **Kept** = closed in run 1, with that basis kept in run 2.
- **Stricter** = closed by stricter-default in run 2.
- **Other** = closed in run 2 by robust design or statute.
- **Open** = goes to a named role.

Run 1 itself closed 90 and left 63 open. Run 2 re-based 37 of run 1's closures on a stricter reading, reopened 22 and closed 22 that run 1 had left open. The entry labels are those of §l.

| JF | Topic | Sub-q. | Kept | Stricter | Other | Open | Final proposal |
|---|---|---|---|---|---|---|---|
| JF-01 | Journal duty | 8 | 1 | 1 | 0 | 6 | Legal opinion on the core (a, b, e, h, and the journalhandling limb of f), after a PI precedent check. f (staff side) stricter (C6). c huvudman (H12). d PI (Q-07, H6). g robust (A8). |
| JF-02 | OSL outsourcing | 12 | 2 | 3 | 2 | 5 | Huvudman: the controller's 10:2a DPIA section covers (i), (iii), (iv) and c; f only if (i) is negative (H4). e, g, h stricter (A3, A4). a, b, (ii) and d settled by statute and the prop. once VER-signed. |
| JF-03 | Disclosure on referral | 7 | 3 | 2 | 0 | 2 | b, f stricter (B10, A10). a, c, e kept (A11, B11). d, g follow the JF-23 route (H3). |
| JF-04 | Orosanmälan | 8 | 2 | 1 | 0 | 5 | d and the voluntary part of h stricter (B6). b confirm-fact by the huvudman's legal function before G3; a, c by VER. f PI text. h mandatory part with Q-41 (H3). |
| JF-05 | EPL after SFS 2026:1229; minors | 11 | 8 | 2 | 0 | 1 | b, h stricter (F2, F5). a: VER only. |
| JF-06 | GDPR basis, objection, erasure | 10 | 4 | 2 | 0 | 4 | d, h stricter (B28, B3). a, b: the controller names its provision (robust template B21). e: per-request controller routine (robust C1). j: PI text (robust B22). |
| JF-07 | Archive law, BG rows | 7 | 3 | 2 | 0 | 2 | a, f stricter (C11). b, c to Regionarkivet (classification; row A with SQ-19). |
| JF-08 | LOU | 6 | 0 | 5 | 0 | 1 | a, c, d, f stricter (A32); e stricter (A35). b only if any consideration exists. |
| JF-09 | Cybersäkerhetslagen | 5 | 1 | 4 | 0 | 0 | Closed. a, c, d, e stricter (A14, A15, B27); b cut. |
| JF-10 | Ads: DSA, TTPA, Art. 26 | 7 | 0 | 4 | 0 | 3 | Only if paid ads run (Q-16): a, b, e, f stricter (B15, B16); c, d, g at G4. Moot if there are no ads. |
| JF-11 | Insurance | 5 | 0 | 1 | 0 | 4 | a stricter (A34). b–e from the insurance function in writing before G2 (d is PI text). |
| JF-12 | DOS-lagen | 5 | 0 | 5 | 0 | 0 | Closed: all stricter (A26, A27, A28, B14). |
| JF-13 | Afa grant terms | 5 | 0 | 1 | 1 | 3 | b stricter, a robust (F9). c–e are facts from the PI and Afa. |
| JF-14 | Object Lock backups | 6 | 1 | 3 | 0 | 2 | b, c, f stricter (C8, A16). d kept (C9). a PUA (H17). e PI text (robust C3). |
| JF-15 | Huvudman per sub-study | 5 | 1 | 1 | 0 | 3 | e stricter (A33). d kept (B8). a, b with Q-02 (H1). c confirm-fact (delegation). |
| JF-16 | 46elks | 7 | 0 | 2 | 0 | 5 | f, g stricter (A23, A24). a–c to the authorised representative (H5). d robust under a recorded archive basis (C4). e with JF-02 (H4). |
| JF-17 | Utlån | 7 | 0 | 3 | 0 | 4 | e, f, g stricter (D4, C13). a–c to Regionarkivet in the G0 samråd; d only if the answer is utlån. |
| JF-18 | OSL 5 kap. registration | 6 | 1 | 5 | 0 | 0 | Closed. a, c–f stricter (E1). b robust (provider time), with the stricter date rule (E2). The registrator confirms at G0. |
| JF-19 | Deletion at the processor | 6 | 0 | 5 | 0 | 1 | a, b, c, f stricter (D2); d stricter (C15). e at G4. |
| JF-20 | Retention wording | 5 | 1 | 0 | 0 | 4 | b kept. a PI text (robust formula C19). c Afa fact. d, e to Regionarkivet at G4 (conflict). |
| JF-21 | Original consent record | 5 | 1 | 3 | 0 | 1 | a–c stricter: per-participant PDF/A at consent, with the ledger row as the original (C16). e moot. d to the arkivansvarig (are anchors enough without an AdES seal?). |
| JF-22 | Transfers to KI | 4 | 2 | 2 | 0 | 0 | Closed. a, d stricter (C14); b, c kept. |
| JF-23 | Dataskyddslagen 4 kap. 3 § | 6 | 0 | 1 | 0 | 5 | d stricter (A9). a, b (non-acute part), c, e and f go to Q-41, route B (H3). An opinion only if the controller cannot choose. |
| **Total** | | **153** | **31** | **58** | **3** | **61** | Open by route: legal opinion 4, decisions 28, facts 26, ad-dependent 3 |

## (c) Robust design choices

Run 1's list (R1–R40) is kept and its status after the direction marked. Fourteen robust designs are new in run 2.

| # | Design | Removes | Cost | After the direction (entry) |
|---|---|---|---|---|
| R1 | Build the version that can handle 16–17-year-olds | Waiting on Q-09 | ≈1–2 days unused if the range is 18–25 | Kept |
| R2 | ProtocolConfig: criteria, windows, the four anchors, T1b, calendar, 0–2 footers, shortened T4, repeat baseline T0R | Waiting on Q-07, Q-12, Q-13, Q-14, Q-30, Q-32 and RSK-22 | Validation only | Kept |
| R3 | Generic stratum_code | Q-11 strata | 0 | Kept |
| R4 | Self-declaration plus the one-number lookup | RDR-21 pt 11 (b), JF-15 d, JF-22 c | A few misreports | Kept (B8); on a shared instance the pilot text names the check (B12) |
| R5 | Pilot records live until G6 | Breaking the exclusion lookup | 0 | Now stricter: removal only under row K, after the G5 export validation (C15) |
| R6 | The ledger row is the original; render a record only if asked | JF-21, Q-17(d), REQ-DAT-016 | ≈1–1.5 days if asked late | **Superseded:** PDF/A at consent, with the ledger row still the original (C16) |
| R7 | Delete-after-store at 46elks | Residual risk under JF-16 d | +0.5 day | Kept behind a default-off flag until the archive basis (row J) and the entry are confirmed (C4) |
| R8 | Content minimisation, with 10:2a and 10:2 as alternative bases | JF-02 (iii), JF-16 e | 0 | Kept (A5) |
| R9 | Two staff sets | JF-02 h | ≈0.5 day | Now stricter: disjoint person sets, enforced by a test (A4) |
| R10 | Backups at a second EU or Swedish provider | The RDR-21 pt 1 debate | One DPA | Now stricter: a Swedish data centre (A16) |
| R11 | MCFFS 2026:11 4 kap. baseline | JF-09 a, e | ≈1 day | Now stricter: every allmänt råd, with a position table (A14, A15) |
| R12 | Destruction register re-applied on restore | JF-14, RSK-19 | +0.25–0.5 | Now stricter: dated completion line and an Art. 19 list (C8) |
| R13 | Feedback bodies outside erasure until JF-01 | Q-36 against PDL 3:14 | +0.5–1 | Kept (A6); a listed conflict pair |
| R14 | Audit log kept at least 5 years | Care branches of REQ-AUD-003 and REQ-OPS-009 | Small | Now stricter, extended to HSLF-FS 4 kap. 2–3 §§ (C6) |
| R15 | Strictest reading of OSL 40 kap. 7 g § | Part of JF-04 a | 0 | Now stricter marking (C7), plus the export filter (A13) |
| R16 | One safety call after a distress STOPP | Withdrawal against safety | +0.25 | Kept (B4) |
| R17 | Crisis block versioned apart from the content release | Wrong crisis numbers on old tokens | +0.5–1 | Kept |
| R18 | Retention formula "minst tio år … kan i stället bevaras" | JF-20, Q-40 | 0 | Kept (C19); the wording is the PI's |
| R19 | Both timestamps on inbound SMS | JF-18 b | ≈0.1 | Kept, with the stricter date rule (E2) |
| R20 | IPS wording covering PAUS and an optional F-14 form | A T19 stop | ≈0.5 | Kept (G5, G8) |
| R21 | Memo lines that hold under either JF-01 answer | A memo rewrite | 0 | Kept (G6) |
| R22 | WCAG 2.2 AA plus an HTML validator | W-10, W-11 | ≈0.5 | Now stricter (A28) |
| R23 | First-party /tillganglighet page | JF-12 b | 0 | Now stricter: a neutral-wording lint (A27) |
| R24 | Host values in config | RSK-24 | 0 | Kept (D14) |
| R25 | The watchdog cannot re-run sending jobs | Catch-up sends | +0.25 | Kept |
| R26 | Time-based log retention until row G is decided | G-08 | +0.25 | Kept (C10); G-08 stays open (conflict) |
| R27 | The controller holds signed originals | RS §2.5 | 0 | Kept (D15) |
| R28 | "Carried" list in gates.json | One paper item blocking a gate | ≈0.5 | Now a law flag: law-based criteria are never carried (B25) |
| R29 | Status derived from test titles | Hand-edited status | ≈0.5 | Kept; **owner decision** OD-1; checkReqDbrGate must read it |
| R30 | Neutral identity check in the call script | Revealing the topic | 0 | Kept (B18) |
| R31 | Phrase bank as frozen content | Q-29 drift | 0 | Now stricter (F8) |
| R32 | Confirmation steps for consent and withdrawal | WCAG 3.3.4 | 0 | Kept (B19); instruments go to the controller (H23) |
| R33 | One instance | Multi-controller analysis | 0 | Kept |
| R34 | Re-information by admin message | The re-consent question | 1–2, only if triggered | Kept (F7) |
| R35 | Re-ingest command | Inbound lost after the 6 h retry window | +0.5 | Kept; needs branch (a) or (c) of H5 |
| R36 | 46elks keeps outbound metadata at least 14 days | R13 against reconciliation | 0 | Kept, but the period is the controller's, under a recorded archive basis (C5) |
| R37 | Sender number in the call script and vCard, not in EPM texts | G2 dependency on JF-16 | 0 | Kept |
| R38 | Template engine with 0–2 footers | Waiting on Q-30 | 0 | Kept |
| R39 | mode and entered_by columns | Q-33 | 0 | Kept |
| R40 | Partial UNIQUE index plus a defensive pause | Multi-match STOPP | 0 | Kept; the pause-all also serves restrict_processing (B28) |
| R41 | Notices name the approval and the controller's provision | JF-06 a, b | 0.25 | New (B21) |
| R42 | Case-by-case erasure sentence; erasure needs both references | JF-06 e | 0.1 | New (C1) |
| R43 | First-contact reply carries the Art. 13 first layer | JF-06 j | 0.25 | New (B22) |
| R44 | Backup-tail clause in notices and the erasure letter | Q-17(a) notice part | 0.1 | New (C3) |
| R45 | Four clauses added to the EPM Stödmall text | WP19-T07 notice questions | 0 | New (B23) |
| R46 | Guard test (no staff route filters by answer values), plus an SOP table of purpose and basis | Part of JF-23 | 0.25–0.5 | New (B24) |
| R47 | The ad click disclosed in the DPIA and the notice | JF-10 d | 0.1–0.25 at G4 | New (B17) |
| R48 | RDR-11 default: the vårdgivare journals its own care | JF-01 c, d, g (care part) | 0 | New (A8) |
| R49 | Checklist weeks reviewed at each feedback slot, without weekly marks | RDR-10 pt 1 question | Saves 0.75 + 12–24 h | New (G7) |
| R50 | statutory_report_sol ground left out of analysis packages | JF-04 a, c for research extracts | 0.1 | New (A13) |
| R51 | RCT T2–T4 number control | REQ-ASM-006 | 0 | New (B20) |
| R52 | Both OSL bases recorded for 46elks | JF-02 (iii) | 0 | New (A5) |
| R53 | Monitor role in RBAC, unassigned | GCP question in code | 0 | New (no entry; H25) |
| R54 | Pilot text names the hashed number check | RDR-14 pt 7 | 0.25 | New (B12) |

## (d) Assumptions register (run 1) and what happened to each

| # | Assumption in run 1 | After the direction |
|---|---|---|
| A1 | Teach-back maturity assessment | Practice entry (F3), confirmed by the PI |
| A2 | No re-consent at 18 | Practice entry (F4) |
| A3 | EPM assurances for employees (EPL 14 §) | Kept; the approval settles it |
| A4 | Orosanmälan is a personal duty; a coded row only | Stricter (B6): no third party is told, and no voluntary report is made from research data |
| A5 | Concern for any child | Practice entry (B7; handbook p.17) |
| A6 | Both sub-studies registered, the pilot first | Now a decision (H16, Q-18); the build default stays |
| A7 | Identity at consent by call plus SMS link | Now a decision (H15, Q-10); the earlier practice was search snippets |
| A8 | Swedish only | Stricter (B14): justified in the protocol |
| A9 | Neither confirm nor deny to guardians | Practice entry (B9) |
| A10 | Notices without the national provision | **Reversed**: both bases are named (B21) |
| A11 | JF-06 b–d and f–j taken from the regulation | b reopened; d, h stricter; c, f, g, i kept; j robust |
| A12 | Erasure normally refused | Robust (C1); each request is the controller's decision |
| A13 | Object Lock 90 days | Now a decision (H17); notice clause C3 |
| A14 | One controller, no Art. 26 arrangement | Decision with Q-02 (H1) |
| A15 | No KMS or HSM | Now a decision (H20) |
| A16 | Art. 16, 18 and 19 handled by existing actions | **Reversed**: Art. 18 applies in full (B28) |
| A17 | Staff data under the employers' personnel records | **Reversed**: named in Art. 30, Art. 30(2) and the DPIA (A2) |
| A18 | Projektavslut = 2030-01-01 | Now a decision (H21) |
| A19 | Statistician export disclosed as a copy under a DTA | **Reversed**: no transfer by default; samråd presumed in the fallback (C14) |
| A20 | The operator executes gallring within 5 days | Now a decision (H18) |
| A21 | The repository is a working copy | Robust entry (D15) |
| A22 | Acute measures under vital interest; orosanmälan under 1 kap. 6 § | Acute rows stricter (A9); the orosanmälan row stays with Q-41 (conflict 12) |
| A23 | Oral consent (OSL 12:2) | Stricter: a data scope per ground (A10) |
| A24 | 112 with a code list per huvudman | **Reversed**: only a statutory duty or nödrätt, for every huvudman (B10) |
| A25 | Crisis numbers in the STOPP confirmation | Kept (PI and EPM text) |
| A26 | "Under 18" marker | Kept |
| A27 | A non-clinical caller hands over | Kept |
| A28 | Feedback calendar, SLA, no DMC | Kept as the Q-13 default |
| A29 | No adverse-event item set | Kept (Q-32) |
| A30 | Arms revealed at the T1 lock | Kept (Q-34) |
| A31 | Annex checklist from the 4:4 allmänna råd | Stricter: all of 4:1–4 (A15) |
| A32 | Incident notice within 8 h | Stricter: first notice within 1 h, written within 8 h, a 1-h outage trigger (B27) |
| A33 | Lockout after 5 failures | Kept; no single stricter reading |
| A34 | No eID for participants | Now a decision (H22) |
| A35 | No host antivirus | **Reversed**: ClamAV, alert only (A21) |
| A36 | Alert relay and push monitor | Kept |
| A37 | Dedicated 46elks number for at least 5 years | Now a decision on who registers it (H19) |
| A38 | Staff web outside DOS-lagen | **Reversed**: covered (A26) |
| A39 | Ads targeted by age and location only | Stricter checklist (B16), 18–25 only (B15) |
| A40 | No incentives | Kept |
| A41 | Usability through interviews | Kept |
| A42 | The applying huvudman issues the IPS | Now part of the role decision (H1) |
| A43 | Klara as sole processor, its staff without a study role | Confirm-fact by the PUA; role separation stricter (A4) |
| A44 | No payment means no LOU contract | Stricter: any consideration counts, including pass-through costs (A32) |
| A45 | The TMF is the huvudman's studiepärm | Kept |
| A46 | No independent monitor | Now a G0 line (H25) |
| A47 | Push to the WP branch | Kept (owner decision recorded) |

## (e) What genuinely remains

### (e1) Huvudman and controller decisions (27)

Each decision carries a recommended default, so "ja" closes it.

| # | ID | Decision | Recommended default | Who | When |
|---|---|---|---|---|---|
| H1 | Q-02; JF-15 a, b; IPS issuer; Afa's role | Huvudmän, controller, archive authority, IPS issuer | Use the KI–Region joint routine. One controller and one instance. One huvudman recruits (EPM fee 5 000 kr, not 16 000 kr). Archive clause in January. The applying huvudman issues the IPS with the PI. Afa is not a controller once its terms (J-12) are on file | Region Stockholm/SLSO, KI | First week of January 2027 |
| H2 | Q-22 | Who pays | One-page cost table, now including the stricter defaults (≈25–32 PD), test SIMs and the PDF/A and WARC tools | PI, owner, Klara, research finance | Before G0 |
| H3 | Q-41; JF-23 a, b, c, e, f; JF-03 d, g; JF-04 h | Purposes and basis for feedback and non-emergency measures; whether the SoL duty prevails through dataskyddslagen 1 kap. 6 § | The controller's own wording, otherwise route B (6(1)(e) + 9(2)(g) via 3 kap. 3 § p. 3). "Yes" on 1 kap. 6 §. Route C triggers the JF-01 care branch | PUA's authorised representative (DPO consulted) | With JF-01, before the G2 texts |
| H4 | JF-02 (i), (iii), (iv), c, f; JF-16 e | OSL 10:2a assessment | A DPIA section from the eSam checklist, "covered". 46elks under 10:2a, with 10:2 as the alternative. The controller names who runs the decrypting commands | Authorised representative | Preliminary at G0, signed at G3 |
| H5 | JF-16 a–d; RDR-21 pts 2, 8 | 46elks: role, contract, retention | Processor for all study processing; its own controller only for LEK traffic data. Sign Art. 28 terms or switch provider. S-08 only by explicit decision: it is a lenient reading with no level 1–3 practice. Outbound metadata kept 14 days; inbound deleted after storage once the archive basis is recorded | Authorised representative | G0 memo; letter A reply ≈2027-01-15 |
| H6 | Q-07 | Criteria, cut-offs, acute-risk method | Criteria as configuration; no computed sum (G4); a clinician judges acute risk and calls when needed | PI | G2 |
| H7 | Q-05; RDR-20 | Primary outcome | RDR-20 plus a departures row | PI | G2 |
| H8 | Q-29 | Sleep advice | Option 1, with a frozen phrase bank (F8) and a monthly sample | PI | G2 |
| H9 | Q-30 | Withdrawal keywords | No footer and no PAUS. STOPP is always recognised and advertised. Alternative: STOPP and PAUS in one SMS segment | PI; wording via EPM | G2 |
| H10 | RDR-09 | Reminders | Option B. If B is chosen, the authorised representative decides the Art. 5(1)(c) reading (no filed practice) | PI; authorised representative | Before IPS v1.0 |
| H11 | RDR-04 | Receipt and STOPP-confirmation timing | Sent at once, valid for 15 minutes | PI | G2 |
| H12 | RDR-11; JF-01 c | Where the safety-call note is kept | The employer's journal if the clinician acts as vårdgivare staff; otherwise a research safety file outside the system | Forskningshuvudman | Before G3 |
| H13 | RDR-03 pt 2(c) | Crossover hold | One capped "postpone to date D", plus discontinuation by a clinician | PI | rct-1.0 freeze |
| H14 | RSK-18; REQ-ASM-006; Q-10 (RCT part) | Reassigned phone numbers | F-26 in rct-1.0. T1 checked only on signal, accepted once 46elks confirms that number quarantine exceeds the gap | PI (G4); authorised representative (T1 leg, in the DPIA) | T1 leg before the first pilot T1 invite |
| H15 | Q-10 (pilot) | Identity at consent | Call plus SMS link, no BankID; EPM approves | PI | G2 |
| H16 | Q-18 | Registration | Both sub-studies, the pilot before its first consent; the registry gate always on | PI and PUA | G2 |
| H17 | Q-17(a); JF-14 a | Object Lock period | 90 days in compliance mode; erasure takes effect at expiry | PUA | G2, before WP05 configures backups |
| H18 | Q-17(e) | Who executes gallring | The operator, within 5 working days of a two-person decision; the departure from ARK 112 rule 6 noted in the samråd | PUA (Regionarkivet's view via SQ-11) | First samråd request |
| H19 | Q-24; RDR-21 pt 10 | Who registers the number and domain; inbound SMS after G7 | Klara registers both and keeps them at least 5 years; inbound SMS after G7 enters the G4 framställan | PUA or Klara | G0 |
| H20 | Q-26; RDR-21 pt 7 | Key custody | No KMS; keys next to the data stated in the DPIA; the backup key kept off the host | PUA (DPIA) | M-DPIA ≤2027-05-10 |
| H21 | Q-40(a) | Projektavslut | 2030-01-01, confirmed in the G4 archive plan | PI and PUA | G2 |
| H22 | MCFFS 2026:11 4 kap. 18 § | E-legitimation need for participants | Possession-based links; need assessment in the system description | PUA | G2 |
| H23 | WCAG 3.3.4, 2.2.1 | Two lenient readings | Keep the flow; name the staff correction route in the statement; name any window under 20 h | Authorised representative (accessibility function advises) | G3 |
| H24 | REQ-CON-005 | The participant's copy of the consent record | Static pages, no download (EPM e-consent FAQ) | PI; authorised representative | G2 texts |
| H25 | REQ-STU-003; WP18-T01; W-26 | GCP and monitor | Not applied to this non-drug study; the monitor role stays unassigned | PI for the forskningshuvudman | G0 |
| H26 | IPS §6; G2 criterion | Form of the huvudman's acceptance of the IPS and the memo | One sentence above the Ethix signature, with both SHA-256 values | Behörig företrädare | G2 |
| H27 | G0 criteria 3 and 16 | Which JF opinions are ordered | The JF-01 core only, after the PI precedent check. Conditionally: JF-04 b, JF-23, JF-16 c, JF-10 c (§e3) | Authorised representative | G0 |

### (e2) Confirm-facts (39), by who answers

**PI (14)**
1. Age range 16–25 (Q-09).
2. The clinicians' employer and capacity; who sends feedback and their legitimation; who makes the ≈300–400 calls; the data manager and second person (Q-08, REQ-STU-002, REQ-GOV-004, RSK-13).
3. Whether the huvudman has a precedent for clinician messages in research only (JF-01, step 1).
4. What earlier EPM applications said about medical devices (NCT04771234, NCT05826002), and whether the categories on application p.2 came from Afa's fixed lists (MK-26).
5. Whether paid ads run, and from which budget; whether a 16–17 share is needed (statistician) (Q-16).
6. Pilot timepoints are T0 and T1 only (Q-12(2)).
7. Who generates the allocation list (Q-11).
8. Employer and assignment of the statistician and the list generator (JF-22).
9. Summer recruitment rate, and whether enrolment pauses in July (Q-35).
10. Crisis numbers checked on each service's own page; Bris in the youth text.
11. Intyg Klara as a PDF (J-13).
12. The named verifier for the load-bearing sources, now including every source that a gate-relied entry cites (method §6): EPL 18 § in both wordings and SFS 2026:1229 points 2–3; SoL 19 kap. 1 §; OSL 10 kap. 27–28 §§ and 40 kap. 7 g §; BrB 24 kap. 4 § (not on file); C-427/24 paras 23 and 26–28.
13. Letter E: Afa's grant terms (J-12), consent to reallocation, the date and form of the slutrapport, extension, results posting, and who represents the recipient (JF-13 c–e, Q-20, W-25).
14. The owner's relation to Klara (J-19), and the COI declarations (Q-21).

**Huvudman functions (11)**
15. DPO or legal function: which templates to use (PUB-avtal, DPIA, Art. 30, notices, data management plan), and the incident figure in the PUB-avtal (B27 applies the shorter one).
16. Registrator or DPO:
    - the behörig företrädare and the delegation reference (J-26);
    - the Ethix signatory (P-35);
    - whether the PI assesses ändringsansökan under a recorded delegation;
    - the Art. 6(3) provision (J-23; JF-06 a, b; JF-15 c).
17. Legal function: which study staff the SoL duty covers (JF-04 b), with c confirmed in the same answer.
18. Insurance function: written cover for non-patients, including 16–17-year-olds taking part remotely. It must name feedback, safety contact and referral, for each sub-study and policy (JF-11 b, c, e; Q-19).
19. Procurement, only if any consideration exists: the value and the route (JF-08 b; J-14, J-15).
20. Registrator: a yes at G0 to one ärende with the ledgers as the register (PU-10), and the routine for receiving rights requests.
21. Information security: whether managed devices are required, and where decrypted exports land.
22. Accessibility function: the feedback-form URL, the exact authority name, and whether egen granskning is accepted.
23. Only if ads run: the DPO and communications unit on the joint-controller position, the platform addendum, the platform's ad policy and the zero-spend review (JF-10 c, g; W-07).
24. Research support: whether KTA or KI has an MDR checklist or house format.
25. KI IT: whether SMS Connect can carry the study.

**Archive (8), only if the Region archive regime applies**
26. Regionarkivet: does its regime apply where a Region authority only takes part or administers funds (D12)?
27. Samråd lead time (Q-37). Phone in December.
28. Utlån or technical storage, given both readings (JF-17 a–c; d only if the answer is utlån).
29. SQ-05, now only a relaxation question, and JF-21 d: is rendering at export enough, and do the ledger row ID and anchor ID suffice without an AdES seal?
30. SQ-02, SQ-03 and the leveransspecifikation.
31. The row A window, with SQ-19 (are decliners kept per person or as counts only; the PI answers for the EPM side) and SQ-06 (unknown senders).
32. Row 28: the archive class of the plan, matrix, playbook, gate snapshots, checklist and the design-basis deliberation archive.
33. At G4: JF-19 e, JF-20 d (SQ-17), JF-20 e (SQ-18), SQ-12 and Q-39.

**Klara and providers (5)**
34. The VPS provider, its DPA and ISO 27001.
35. The operator and the deputy: at least one is not the owner, and neither has a study or care role (JF-02 h). Who has production access today (Q-23)?
36. Written confirmation of a maintainer by 2027-01-31 (RSK-16).
37. The terms of Klara's 46elks account, and any consideration from the huvudman, including pass-through costs (J-14).
38. The Swedish backup provider confirms compliance-mode Object Lock in writing (A16).

**46elks (1)**
39. Letter A:
    - Art. 28 terms;
    - deletion by API or dashboard, and how fast;
    - port-out;
    - price;
    - incident deadline;
    - whether the history period can be configured;
    - per-user dashboard records;
    - the arrival time in the receive webhook;
    - whether inbound SMS can be refused after close;
    - how a block shows in delivery reports;
    - how long a released number is quarantined before reuse.

### (e3) Legal opinion (1)

**JF-01 core: a, b, e (the patient limb), h, and the journalhandling limb of f.**

The question is now narrower than in run 1. The staff-side safeguards of HSLF-FS 2016:40 4 kap. 2–3 and 9–10 §§ are built whatever the answer (C6). What remains is the participant side:
- Are feedback and review care?
- Does MFA apply to the login-free pages (3 kap. 15 § 2, 4 kap. 11 §)?
- Do 3 kap. 16–17 §§ apply to study SMS?
- Are study records journalhandlingar?
- Who is the vårdgivare?

**Why practice does not answer it.** No filed level 1–3 source covers clinician feedback that is research only. The PI group's earlier trials were self-guided.

**Why the stricter reading is not adopted.** Building as if the feedback were care conflicts with the approved login-free access (SRC-APP-07). It would need personnummer and an eID sub-processor, cost 4–6 person-weeks, and require an ethics amendment. It fails criteria 2–4 of method §4.

**Cost of a wrong default.** High. A late "care" answer forces all of the above, plus journaling of about 1,440 feedback texts after the fact.

**Handling.** First the PI's precedent question. Then the huvudman's own legal function answers before the G2 texts. Outside counsel only if that function declines or answers "care" (H27).

**Conditional escalations only:**
- JF-04 b, if KI finds no coverage;
- JF-23, if the controller cannot choose a route;
- JF-16 c, if 46elks refuses, deletion is impossible and the controller still wants 46elks;
- JF-10 c, if ads run and the platform terms are unclear.

JF-02 h is no longer an escalation: the disjoint person sets are built (A4), and only a staffing fact remains.

## (f) Cut and simplify list (effort saved; PD = person-days)

"—" means unchanged by the direction.

| # | What | Proposal | Saved | After the direction |
|---|---|---|---|---|
| 1 | 22 of 23 JF questions out of the paid legal order | simplify / assume / confirm | ≈25–50 legal and DPO days | Still 22 of 23, but each sub-question leaves the order only when its entry is confirmed, or its source is VER-signed (H27) |
| 2 | VER only for load-bearing sources | simplify | ≈20–23 | "Load-bearing" now includes every source a gate-relied entry cites (method §6) |
| 3 | No evening on-call: push dead-man alarm, morning check, one failure alarm | simplify | ≈15–30 | Plus outage notice to the controller within the annex deadline (B27) |
| 4 | Controller templates | simplify | ≈8–14 | — |
| 5 | Watch list cut to 4 active + 3 conditional | simplify / cut | ≈6–8 | An entry whose W- row is cut cites a gate or a date as its revisit trigger |
| 6 | Event-triggered reconciliation | simplify | ≈6–10 | — |
| 7 | Single KEK, one overwrite path, destruction register | simplify | ≈5–8 | Overwrite is also the stricter erasure reading (C2); **owner decision** OD-4 |
| 8 | Pipe-CSV and text; no in-app PDF/A level a; veraPDF out of CI | simplify | ≈5–8 dev | **Partly reversed:** per-participant PDF/A at consent with a veraPDF golden test (C16, −2–3); release texts copied at approval (D3) |
| 9 | Number re-confirmation only on signal, plus F-26 | simplify | ≈4–8 coord. | The T1 leg goes to the controller (H14) |
| 10 | One base text, youth insert, notice page | simplify | ≈4–6 | Plus four notice clauses (B23) |
| 11 | Guideline crosswalks out | simplify | ≈4–6 | — |
| 12 | REQ status derived from test titles | robust | ≈3.5–5.5 | **Owner decision** OD-1; checkReqDbrGate must read it |
| 13 | One list generator instead of two statisticians | simplify | ≈3–5 | — |
| 14 | Option (b) cut | cut | ≈3–5 + legal | Plus the pilot-text sentence (B12) |
| 15 | One external pen test; internal delta review | simplify | ≈3–5 + 1–2 | Plus monthly re-tests and a G6 granskning (C18, −1–1.25) |
| 16 | Statute compendium | cut | ≈3–5 | — |
| 17 | G0 core and carried list | simplify | ≈3–5 | Law-based criteria never carried (B25) |
| 18 | Baseline tag | simplify | ≈3–5 | — |
| 19 | Fewer boundary audits | simplify | ≈3–4 | — |
| 20 | MDR memo of 4–6 pages | simplify | ≈2.5–3.5 | Plus the MK-26 line (G1) |
| 21 | MDSW route reduced to a pointer | defer | ≈2–3 | — |
| 22 | DSR register replaced by an SOP and a code | simplify | ≈2–3 | — |
| 23 | Outbox leases and leader suites | simplify | ≈1.5–2 | — |
| 24 | 46elks history reconciliation | simplify | ≈2 | Needs branch (a) or (c) of H5 |
| 25 | F-29 decided at G4 | defer | ≈2–4 | — |
| 26 | Guardian branch, law_version, laga-kraft date, birthday event, MDR guardian clause | cut | ≈2–3 | Confirmed by F2; lapse gate F5 (−0.25) |
| 27 | Release-note and provenance generators | simplify | ≈2–3 | — |
| 28 | External WCAG audit replaced by a recorded own review | simplify | ≈2–4 + fee | Practice entry (A29); staff routes now in scope (A26) |
| 29 | Clinician handbook instead of a bespoke SOP | simplify | ≈2–4 | Plus the ground table with data scope (A9, A10, B10) |
| 30 | eID fallback | defer | ≈2–3 | — |
| 31 | TOTP only for staff, no Idura | defer | ≈2–3 | — |
| 32 | Validation plan of 5 pages or less | simplify | ≈1.5–3.5 | GCP applicability asked (H25) |
| 33 | CI simulation instead of a fake clock | simplify | ≈1.5–2.5 | — |
| 34 | Separate pilot avställning | defer | ≈2–3 | Pilot records removed only under row K (C15) |
| 35 | RCT interest form | defer | ≈4–8 cond. | F-14 wording (G8) |
| 36 | ALTCHA | cut | ≈1.5–2 | — |
| 37 | Recruitment host | defer | ≈2–3 | — |
| 38 | F-16 displayed sum | defer / huvudman | ≈2.5–3 cond. | Now not built (G4); the saving is no longer conditional |
| 39 | Birth-year check out of the pilot | defer | ≈2–3 | — |
| 40 | Reminder option B | huvudman | ≈2–3 + 5–10 cond. | The authorised representative decides if B (H10) |
| 41 | Window-relative timing instead of a distributional test | simplify | ≈1.5–2 | — |
| 42 | Lock dumps | drop | ≈1–2 | — |
| 43 | Retention map of ≈11 types | simplify | ≈2–4 | Rows J and L active during conduct |
| 44 | Gallringsframställan split | simplify | ≈1–2 | **Changed:** A, B, C, F, G, J, L in the first filing; D, E, K, M, N at G4 (D1) |
| 45 | Samråd questions cut from 20 to 12 | simplify | ≈0.5–1 | Now 10 in the first request (D5) |
| 46 | Token-page WARC replaced by PDF/A | simplify | ≈1–2 | **Reversed:** REQ-OPS-013 kept, with WARC 1.1 or WACZ (D9); OD-7 withdrawn |
| 47 | One generic starter prompt | simplify | ≈0.5–1 | — |
| 48 | RDR approvals on one page per gate | simplify | ≈1–3 | The same page can carry DBR confirmations by register version |
| 49 | Version headers on working documents only | simplify | ≈1.5–2.5 | The method and the register keep version headers |
| 50 | Index plus pause for multi-match | simplify | ≈1–1.5 | Also serves restrict_processing (B28) |
| 51 | Per-participant inbound copies | simplify | ≈0.5–1 | — |
| 52 | Per-dispatch HMAC key | simplify | ≈1 | — |
| 53 | Standby second SMS provider | defer | ≈1–2 | Lenient assumption (§k) |
| 54 | Weekly checklist review item | simplify | ≈0.75 + 12–24 h | Now robust design (G7) |
| 55 | Phrase bank, feedback history, rater export | simplify | ≈2–3 | Phrase bank becomes a content item (F8) |
| 56 | Idle timeout instead of re-authentication before every send | simplify | ≈0.5 | — |
| 57 | Deviation classification in the TMF | simplify | ≈0.5–1 | — |
| 58 | Per-role DB roles, KMS, Django variant | cut / assume | ≈2–5 | KMS now a decision (H20) |
| 59 | Load test in the soak test | simplify | ≈1 | — |
| 60 | PITR drill on staging, then quarterly | simplify | ≈1–2 | Plus a real-data drill within 30 days (A19, −0.5) |
| 61 | Token-open audit row | cut | ≈1 | — |
| 62 | Supply-chain extras | simplify | ≈1.5–3 | Plus the supply-chain table (A15) |
| 63 | CONSORT counter as an SQL view | simplify | ≈1–1.5 | — |
| 64 | Separate key-file export | cut | ≈0.5–1 | — |
| 65 | Consent scope model; no refusal rows for non-joiners | simplify | ≈1.5–2 | Kept; decliner coding goes to SQ-19 |
| 66 | isMinor marker at read time | simplify | ≈0.5 | — |
| 67 | Läkemedelsverket letter | cut | ≈1 | — |
| 68 | 7-point claims check | simplify | ≈1 | Plus a check of written texts in the project's name (G2) |
| 69 | 10:2a document; register.extract | simplify / defer | ≈1–2 | Extract spec per E1 |
| 70 | focus_group sub-study type | simplify | ≈0.5–1 | — |
| 71 | REDCap letters B and C | cut | ≈1–2 | — |
| 72 | phone_block | cut | ≈0.5–1 | — |
| 73 | Pilot fidelity export | defer | ≈1 | — |
| 74 | Legal-reference columns; art13_notice table | simplify | ≈1–1.5 | — |
| 75 | Staff-web audit scope, statement re-dating, monitor role | assume / simplify / defer | ≈2–3 | **Reversed** for the staff web (A26) and re-dating (A30); monitor → H25 |
| 76 | Participant send-time page | simplify | ≈0.5 | — |
| 77 | Journal-module contingency | cut | avoids 20–40 | — |

**Saved, indicative:** about 215–355 PD (run 1: 230–360). The direction adds about 25–32 PD and avoids about 15–24 PD.

**Not proposed, because each would break a non-negotiable:**
- a scored per-item eligibility display;
- offline or KTA allocation (I-07);
- a response-dependent RDR-09b;
- Q-29 option 2;
- free text on safety records;
- removing the tier rule or T19;
- a journal module;
- an "N obesvarade" prompt (no participant-facing aggregation).

**Owner decisions (10):**
- **OD-0 (new):** adopt the method: "Adopts: design-basis-method §2, §4, §6 and §7 (v0.2)", including the ≈3 PD threshold. No entry can be adopted before this.
- **OD-1:** derived REQ status (T19, tightening). checkReqDbrGate (`tests/lib/basis.ts`) must then read it too.
- **OD-2:** archive trigger, now entry D12. It widens the archive-rules non-negotiable; only Regionarkivet's written answer relaxes it.
- **OD-3:** archive clause timing (D11). Letter F is held until 2027-01-22 and cut only on the narrowed branch.
- **OD-4:** single KEK and the erasure redesign (C2).
- **OD-5:** I-05 proved through catalogue privileges.
- **OD-8:** default-off function flags rather than a compiled-in set. Method §7 requires the flags.
- **OD-9 (new):** archive check also under KI (D13).
- **OD-10 (new):** the gates.json law flag (B25). The schema change is made by a human.
- **OD-11 (new):** staff names in the repository. A forward-only rule, plus whether to rewrite the git history.

**Withdrawn:** OD-6 (T19 stays literal; a human makes each WP10 content import) and OD-7 (D9).

## (g) Things that must stay, and why

| Must stay | Why |
|---|---|
| Ethics, registry and amendment gates in code; content freeze | EPL 6 § and 38 §; ICMJE; non-negotiable |
| The PI's ändringsansökan assessment on the full §13 trigger list, now with one line for every F-row change (G3) | The huvudman decides under EPL |
| Oral and written information; own consent after a maturity check; the 16/18/26 boundaries; an append-only consent ledger; human eligibility decisions | Application p.1, p.3; EPL 16–18 §§ |
| Immediate withdrawal by link, STOPP or staff, serialised with dispatch | EPL 19 §; RSK-04 |
| Every inbound SMS stored and reviewed; a complete queue; SLA counts; coded safety records; a signed routine; a crisis block | Application p.1 |
| Click-to-send by a named clinician; neutral SMS plus link; arm guard | Non-negotiable; trial validity |
| Plans materialised at activation; no response-dependent sends; no catch-up | Non-negotiable; RDR-03 |
| Allocation concealed in alloc.assign() | Trial validity; I-07 |
| No interpretation, aggregation, AI or sleep computation; tripwires; IPS rows | MDR position; non-negotiables |
| I-01…I-12 | Non-negotiables |
| Controller DPIA before the first prospect (≤2027-05-10); Art. 13 and 28; the Art. 15 extract; Art. 30(2) | GDPR |
| No employer, union, reference-group or funder access | Application p.1 |
| Neutral domains and sender; no trackers | Art. 32 |
| Under a Region huvudman: samråd and tillstyrkan first; row A; proof export before G3; archive clauses; decommissioning samråd | RS 2019-0549 §2.1; ARK 2026/112; non-negotiable |
| Staff MFA; backups at a second provider; PITR drills; incident routine | MCFFS 2026:11; Art. 32 |
| Departures table; release ID on every row; change log; coded deviations; codebook | Funder and ethics transparency; CONSORT |
| **New:** no REQ row citing an entry set to `implemented`, and no function it shapes enabled outside dev and CI, before the entry is confirmed | Method §7; REQ-GOV-011 |
| **New:** the method, register and owner directions go to the controller as PDF/A at each gate, and the controller registers them | Method §7; roles memo §3.6 |
| **New:** change classes, tripwires and the archive check under every entry | Method §3 |
| **New:** each point of no return (first consent, first production record, first deletion, archive delivery) passed only after its entry is confirmed | Method §4 criterion 4, §7 |

## (h) Gaps the plan misses

**Run-1 gaps now covered by a proposed entry:**
- restores that resurrect gallrade data (C8);
- Art. 16, 18 and 19 (B28);
- staff data (A2);
- an Art. 34 route through admin_notice, F-08, with wording approved by the PI and EPM (B27);
- orosanmälan scope (B7);
- clinicians unable to see the phone number (A12);
- Q-36 against PDL 3:14 (A6);
- only received_at stored (E2);
- signed originals in the developer repository (D15);
- the archive trigger for a Region that only takes part (D12);
- the BG-plan §5 fallback (D11);
- wget writing WARC/1.0 (D9, CI header check);
- statisticians' copies without retention (C14);
- no response level for outages (B27);
- log retention (C10);
- the 72-h patch target (A22);
- the audit and scan clause (A15);
- fail2ban and AIDE (A20);
- goal storage (A31);
- "extern granskning" in the system description (A29);
- the phrase-bank freeze (F8);
- the pilot notice disclosing the lookup (B12);
- the refusal rows (SQ-19, fact 31).

The other run-1 gaps stand as listed in the pre-direction report §(h): safety, consent, SMS, trial methodology, governance and budget, accessibility.

**New gaps found in run 2:**
1. Inbound SMS that arrived after a leave_study withdrawal reached the research exports (F08). Covered by B13.
2. checkReqDbrGate reads the hand-set REQ status. With derived status (OD-1), the method §7 production gate goes inert unless it reads the derived status too (F11).
3. On a shared instance, REQ-CON-003 reads completed pilot participants' phone_hmac, so a lookup flag alone does not end that use (F06). Covered by B12.
4. Run 1 said rows J and L act at or after G7, but they act during conduct (F03, F08). Covered by D1.
5. GCP applicability was assumed without a filed source (F11). Covered by H25.
6. Staff names sit in the repository, where GitHub and the AI coding tool process them, with no Art. 30 line (F11). Covered by OD-11 and fact 16.
7. RSK-18: matching an inbound message from an inactive-only number can put a stranger's message under a former participant's key. There is no single stricter reading, so it is flagged only (F08).
8. BrB 24 kap. 4 § is not on file, and www.riksdagen.se was unreachable from the session (F04). Covered by fact 12.
9. The EUCS status rests on search snippets, and certification.enisa.europa.eu was unreachable. It must be filed before A14 is adopted (F07).
10. C-367/19 rests on search snippets only, so it is cited as support only (F10).
11. Whether 46elks keeps per-user dashboard records is unknown (F07). Covered by letter A.
12. There is no address for the 112 route. Collecting one would be a new data item, so it is a PI acceptance, not a design change (F04).
13. Re-dating the statement collides with the T9 freeze guard unless the date fields are exempt (F09). Covered by A30.
14. REQ-DAT-016 already plans a per-participant PDF/A; run 1's R6 would have cut it without saying so (found in this synthesis). Covered by C16.

## (i) Cross-field conflicts and dependencies

1. **Default huvudman.** Unchanged. Settle Q-02 in January. The build is the same either way. The archive regime follows the clause or the BG §5 fallback (D11, D12).
2. **Q-30.** F02, F08 and F09 now agree it is the PI's decision (H9).
3. **Reminders.** F06 recommends option B; F05 and F08 assume option A. Recommendation: B, with the authorised representative's decision on Art. 5(1)(c) (H10).
4. **REQ-GOV-011.** F10 proposes a compiled-in function set. F05, F11 and method §7 require default-off flags until the entry or RDR is confirmed. Recommendation: flags (OD-8).
5. **Key file.** Resolved in run 1: no separate export.
6. **PDF/A consent record (JF-21, Q-17(d)).** F01 proposes PDF/A at consent (stricter). F03 calls it not minor at 3–4 PD and defers to SQ-05. F11 says to build REQ-DAT-016 as written if no answer comes. Recommendation: F01 (C16). The renderer is already planned in REQ-DAT-016, so consent-time rendering adds about 0.5–1 PD to the plan. The point of no return is the first consent. SQ-05 becomes a relaxation question. If the owner reads the cost as above the threshold, fall back to F11 (render at export, as written). Neither route relies on a lenient reading.
7. **Web capture.** F03, F07 and F09 now agree: keep REQ-OPS-013 with WARC 1.1 or WACZ, counted once at 1–1.5 PD (D9).
8. **Erasure design.** Unchanged (C2; keep R13 as A6).
9. **Before the G0 samråd request (by 2027-01-31).** One archive-checked CHG:
   - rows I and M dropped;
   - row H keeps its backup line (C9);
   - rows A and C reworded;
   - rows J and L moved into the first filing (D1).
10. **Row J timing.** F03's run-1 move of row J to G4 was a factual error. F03 run 2 and F08 agree on the first filing. Resolved.
11. **JF-18 b.** F08 adopts the stricter date rule and calls the provider time no new item. F03 counts provider_created_at as a new participant data item. Recommendation: adopt the date rule as E2. The column rests on run 1's robust design, which the authorised representative confirms as a data item.
12. **JF-04 h and JF-23 c (orosanmälan through dataskyddslagen 1 kap. 6 §).** F01 keeps this open as a conflict pair: a report cannot be undone, and the answer depends on the purposes (Q-41). F02 treats it as statute and F04 as a stricter ground-table row. Recommendation: follow F01. The ground table's orosanmälan row becomes the recommended default inside H3 rather than an adopted reading. It becomes step 1 once SRC-LAW-03 is VER-signed.
13. **OSL 40 kap. 7 g §.** F01 leaves the ground out of the restricted safety export and the analysis packages; F04 marks it secret in the restricted export. Recommendation: leave it out of the analysis packages (A13), keep it marked in the restricted safety export (C7), and keep the rows in the archive package.
14. **JF-22 a.** F03 discloses a copy and presents the flow in the samråd. F06 transfers nothing by default, with a fallback that meets both routes. Recommendation: F06 (C14), which covers F03.
15. **JF-19 d.** F03 calls it moot; F06 adopts the row K rule. Recommendation: F06 (C15), which holds either way.
16. **JF-10 a, b, e, f.** F02 keeps the run-1 basis; F09 records stricter entries. Recommendation: F09 (B15, B16). The design is the same, and it applies only if ads run.
17. **Q-24.** F10 has Klara register (simplify); F08 makes it a decision because the default rests on level-4 practice. Recommendation: F08 (H19), with Klara as the default.
18. **law_version.** F01 cuts it, F10 keeps a note, F11 takes it from the EPM decision. Recommendation: F01 (F2).
19. **REQ-DOC-009.** F11 (a copy per migration tag) supersedes F03 (G4 and G7 only). The format stays F03's (D10).
20. **G5 pen-test delta.** F07 proposes an internal review, F11 an external retest. This is a Q-22 budget choice.
21. **Number control.** F05, F06 and F08 agree: T2–T4 robust (B20); the T1 leg is the controller's (H14).
22. **Backups.** F02 has an EU-headquartered S3 provider; F07 has a Swedish data centre. Recommendation: F07 (A16). If no Swedish provider offers compliance mode, the choice goes back to the PUA.
23. **Incident notice.** F02 (8 h cap), F07 (1 h first, 8 h written, 1-h outage) and F10 (send-window outage) merge into B27.
24. **46elks account controls.** F02 keeps the R13 controls; F07 adds per-user record review; F08 replaces R13 control 1 with the history period. They combine as A18 and C5.
25. **Q-36.** F02 (the PUA decides at G1) and F03 (robust exclusion) are compatible (A6).
26. **JF-14 period.** F02 (notice clause), F03 (huvudman) and F07 (conflict) agree that the PUA decides (H17, C3).
27. **Depends on JF-01 (before the G2 texts):**
    - the texts;
    - the IPS and memo lines;
    - the eID fallback;
    - erasure of feedback bodies (A6);
    - the journalhandling limb;
    - route C;
    - Q-08, which feeds JF-01.
28. **Depends on Q-16:**
    - JF-10;
    - W-06, W-07, W-16 and W-17;
    - the ad DPIA section;
    - the interest form;
    - the recruitment host;
    - B15–B17;
    - the departures row and the notice to Afa.
29. **Depends on 46elks (≈2027-01-20):**
    - H5;
    - the number;
    - delete-after-store (C4);
    - the OSL basis (H4);
    - A18 and A25.
30. **The G4 "file" date (2027-11-01) pulls forward:**
    - the Q-12 anchor;
    - Q-16 and the interest form;
    - the target age (B15);
    - F-26 (H14);
    - the randomisation plan;
    - the crossover hold.
31. **IPS v1.0 must already carry:**
    - the F-14 optional wording (G8);
    - the PAUS-capable keyword list (G5);
    - checklist review at the feedback slots (G7);
    - the STOPP confirmation with crisis numbers;
    - no F-16 (G4).

    Each edit is made by a human under T19.
32. **Q-22 comes first** for everything priced, now including the stricter defaults.

## (j) Suggested order of work (no edits now)

**0. December 2026**
- The owner adopts the method (OD-0) and decides which proposals to adopt. Claude Code then drafts the entries as `proposed` (DBR-001…) on a branch; nothing is merged into main before adoption (method §6).
- The owner settles K-04/K-05 and sends letter A with the run-2 additions (reply by ≈2027-01-15).
- The PI asks KI IT about SMS Connect.
- Phone Regionarkivet about lead time and about the case where a Region authority only takes part (D12).
- Take egenvarddev offline.

**1. First week of January 2027**
- One meeting using frågor-till-PI.md.
- Q-02 through the joint routine; the archive clause; the Q-22 cost table.
- Five bundled e-mails with reply-by dates. Silence lets the build proceed on a default in dev and CI only; it never closes a Q row or confirms an entry (B26).
- Letter E: the PI confirms F9 before sending.

**2. Owner decisions**
- OD-1, OD-2, OD-3, OD-9 and OD-10 before the baseline.
- OD-4 inside the key-custody ADR (≤2027-02-19), together with the goal-echo path (A31).
- OD-11 before new documents are written.

**3. One baseline change set before G0 (2027-01-31)**
- The legal-opinion order (H27); the VER rule; the watch list.
- The G0 core and the carried list with the law flag.
- Cuts that depend on no answer.
- The archive-checked CHG (conflict 9).
- A samråd request of 10 items.
- Then tag the baseline.
- G0 confirmation batch: the entries the G0 documents and letters rest on (for example D11–D13, A32, A35, B26, F9), delivered as register PDF/A.

**4. By 2027-02-19**
- Key-custody ADR.
- Framework ADR with an EOL table.
- AIDE, ClamAV, chrony and fail2ban added to WP05 (A20, A21).

**5. By early March 2027 (before the G2 texts)**
- The JF-01 core and H3; orosanmälan coverage; insurance.
- Q-05, Q-07, Q-10, Q-18, Q-29, Q-30 and Q-40.
- Reminders; receipt timing.
- IPS v1.0 wording (G3–G8; human edits).
- Base text, youth insert and notice page with B21–B23, C1, C3 and C19.
- Named VER.
- G2 batch: entries whose point of no return is the G2 submission (B21, B22, B23, C1, C3, C19, F10, G6).

**6. G2 → G3 (2027-08-16)**
- M-DPIA with the 10:2a section (H4, H20).
- SQ-05 answer.
- First gallringsframställan with rows J and L.
- Pen test; own WCAG review including staff routes; destruction-register drill.
- H12; crisis numbers.
- pilot-1.0 freeze 2027-06-15.
- Pilot registered at least 4 weeks before G3.
- G3 batch, before the first production record: every entry the pilot release relies on, especially:
  - C16 (first consent);
  - D6 (go-live);
  - E2 (first inbound registered);
  - C4 and C5 (first provider deletion);
  - B12 (first pilot consent);
  - C2, A16 and A36.

**7. G4: file by 2027-11-01, freeze by 2027-12-15**
- Q-16 with B15–B17; the interest form.
- Q-12 anchor; F-26 (H14).
- Randomisation plan; crossover hold; F-29.
- RDR-09b only under option A.
- G4 batch for the RCT entries.

**8. G5–G7**
- Delta review; monthly re-tests (C18).
- Row K pilot removal after the G5 validation (C15).
- Decommissioning samråd with rows D, E, K, M and N.
- Archive delivery only after D9, C8, C11, D2 and A6 are confirmed.
- 46elks sub-account closed at G7.

## (k) Stricter reading by design (owner direction 2026-12-10)

**The direction, verbatim** (recorded in `docs/progress.md` as "Owner direction (stricter reading by design)"):

> "If there is a question that is difficult to answer but design implications are minor in scope (such as archiving an extra field from material that is already being archived), then perhaps we should solve that question via design and not legal advice or similar. Meaning we should always, in these instances, default to the stricter interpretation of the relevant regulatory framework."

**The criteria.** The five criteria are worded canonically in `docs/regulatory/design-basis-method.md` §4:
1. interpretive;
2. one stricter reading satisfies every framework involved;
3. a minor design change, of about 3 PD;
4. reversible, with the point of no return named;
5. recorded.

"Stricter" means more protection for the people and interests the rule protects; for archive law, it means preserving more. Method §3 tries practice that is no less strict (step 2) before the stricter reading (step 3), and §5 reserves certain decisions to named roles. The rule cuts both ways (§4).

Run 2's pass agents worked from the earlier working criteria. The verifiers re-checked every closure against method v0.2.

### Closed by stricter-default: 77 entries; 58 JF sub-questions

| Entry | ID | Reading adopted | Design change | Effort (PD) | Questions closed |
|---|---|---|---|---|---|
| F2 | F01: JF-05 a, b; RDR-13 pt 7 | EPL 18 § in its 2027 wording governs every consent | No law_version field; no married-minor check | 0 (saves) | JF-05 b; transitional analysis |
| F5 | F01: JF-05 h; REQ-GOV-001/003 | The two-year lapse counts from the decision date; the gate enforces it | Refuse prospects, consents and SMS after decision date + 2 years; tests | 0.25 | JF-05 h |
| B6 | F01: JF-04 d, h; REQ-SAF-009 | The duty is personal; no third party is told; no voluntary report from research data | SOP and RDR-10 pt 5 lines | 0.1 | JF-04 d; JF-04 h, voluntary part |
| C16 | F01 (F03, F11): JF-21; REQ-DAT-016; Q-17(d) | The tick plus button is a simple e-signature; PDF/A made at once (ARK 92 §1.3, §3.2) | Async PDF/A level a at consent; ledger and anchor IDs; veraPDF test | 0.5–1 vs plan (2–3 vs run 1) | JF-21 a, b, c; Q-17(d); SQ-05 as build trigger |
| B3 | F02: RDR-15 pt 7; REQ-WDR-010 | Reinstatement only on the participant's own statement | Refusal without a confirmation reference; test | 0.25–0.5 | JF-06 h |
| B28 | F02: GDPR Art. 16, 18, 19; JF-06 d | Art. 18 applies in full, including while an objection is pending | restrict_processing scope; research exports exclude; tests | 1–1.5 | JF-06 d; the Art. 18 gap |
| A2 | F02: staff data | Staff data are a processing of their own | Art. 30, 30(2), DPIA lines; staff Art. 13 paragraph | 0.25 | Staff-data coverage |
| B27 | F02, F07, F10: Q-27(b); JF-09 d; WP19-T10; Q-23 | Processor awareness counts; vårdgivare 1-h threshold; threats count | 1 h first notice, 8 h written, 1-h outage trigger, monthly summary | 0.35–0.45 | JF-09 d; Q-27(b); Q-23 response level |
| C2 | F02 (F07): RDR-15 pt 5; REQ-WDR-007 | Erasure by overwrite, not by destroying keys (EDPB 01/2025 pt 22) | One overwrite path; destruction register | 0 (saves vs plan) | — (design basis for OD-4) |
| A3 | F03: JF-02 e, g | Every JF-02 e measure; 10:2a redone when operators change | DPA annex: Sweden/EU access, signed undertakings; access review | 0.25 | JF-02 e, g |
| A4 | F03: JF-02 h; Q-03 | Any role overlap takes the assignment outside 10:2a | Disjoint person sets; REQ-STU-003 test | 0.25 | JF-02 h |
| C11 | F03: JF-07 a, f | Processor-only logs are the controller's records; the destruction record is Bevaras | Row G in the first filing; WP20-T04 template | 0.25 | JF-07 a, f |
| D1 | F03: gallringsframställan J, L | Rows that act during conduct are filed before they act | J and L in the first filing | 0.1 | SQ-07 |
| E1 | F03: JF-18; Q-38; REQ-DAT-014 | Every type registered; no "ringa betydelse"; upprättat at acceptance | Extract spec without study code or phone hash | 0.15 | JF-18 a, c, d, e, f |
| D2 | F03: JF-19 | Every deletion at the processor is gallring | G7 criterion wording | 0 | JF-19 a, b, c, f |
| C14 | F03, F06: JF-22; RDR-18 pt 13 | No transfer by default; the fallback meets both the copy and the loan reading | Runbook line; samråd paragraph; DTA classed Bevaras | 0.25–0.5 | JF-22 a, d |
| C12 | F03: WP16-T06 | A tillstyrkt row executes at its frist | Rows B and C run during conduct | 0.5 | — |
| D3 | F03: RDR-18 pt 8 | Archive copy made at once (ARK 92 §1.3) | Release texts as UTF-8 plus a manifest at approval | 0.25 | — |
| A7 | F03: RDR-18 pt 9 | TF 2:15–16 "skyndsamt" | Extract within 1 working day | 0 | — |
| D4 | F03: RDR-18 pt 12; Q-37 | Storage changes are samråd triggers (RS §2.1) | Planned and fallback changes described in advance | 0.1 | JF-17 e |
| D5 | F03: SQ list | Codes in clear text in their context (ARK 112 rule 2) | Clear text plus codebook; 10 first-request items | 0 | SQ-04 |
| D6 | F03: RSK-25; Q-37 | Setting up production counts as taking the system into use | No record of any kind in production before tillstyrkan | 0.25–0.5 | Q-37 (setup part) |
| C13 | F03: RDR-21 pt 13 | RS §2.8–2.9 substance applies whatever the utlån answer | One-page annex worded as processing terms | 0.25 | JF-17 f, g |
| D7 | F03: WP19-T16 | "hållas uppdaterad" | Updated with every qualifying CHG | 0.1 | — |
| D8 | F03: WP19-T12 | Preservation strategy "vid införande" | Samrådsunderlag §5 preamble | 0.1 | — |
| D9 | F03, F07, F09: REQ-OPS-013 | Token pages are part of the project website (BG-plan; ARK 92 §7) | WARC 1.1 or WACZ per release; CI header check | 1–1.5 | SQ-14; SQ-06 (link pages); OD-7 |
| A9 | F04 (F02): RDR-10 pt 5; JF-23 b (acute), d | Acute measures only under the vital-interest exception; FHV advice is an åtgärd | Handbook ground table; the orosanmälan row goes to H3 | 0 | JF-23 d |
| A10 | F04: JF-03 a, f | Every disclosure documented with a scope per ground | Handbook table; REQ-SAF-005 note | 0.1 | JF-03 f |
| B10 | F04: JF-03 b | Without consent, only a duty or nödrätt; OSL 7 kap. 3 § | necessity_other fixed to BrB 24:4; test; SRC row | 0.25 | JF-03 b |
| B11 | F04: JF-03 e | Advice only to företagshälsovården | None | 0 | JF-03 e |
| C7 | F04: RDR-10 pt 5 (40 kap. 7 g §) | 40 kap. 7 g § treated as applying | statutory_report_sol marked secret in the restricted export | 0 | — |
| A12 | F04: roles memo §9; REQ-STU-003 | Art. 25(2): the number only for the purpose that needs it | Audited reveal action | 0.5 | — |
| C6 | F04: REQ-AUD-003; REQ-OPS-009 | HSLF-FS 2016:40 4 kap. 2–3 and 9–10 §§ apply whatever JF-01 says | Care branch removed; behovs- och riskanalys; access follow-up | 1.0 | JF-01 f (staff side); care branches |
| G1 | F05: RDR-01 memo; MK-26 | The categories are "statements" (C-427/24 para 23) | Fact clause in T-10 | 0.05 | T-10 scope |
| G2 | F05: RDR-01 item 4; §6.2 | Statements in the project's name shape the intended purpose | Claims check before written project texts | 0.25 + 0.5–1 recurring | RDR-01 item 4 coverage |
| G3 | F05: IPS §5 | Every F-row change may touch integrity | One ändringsansökan line per F-row from G2 | 0.1 + 0.1–0.25 recurring | IPS §5 assessment |
| G4 | F05: IPS F-16; RDR-08 pt 3 | A software-computed eligibility sum is an MDCG step-3 "yes" | F-16 not built; hand-sum SOP | 0 (saves 2.5–3) | Q-07 sum part; D-03; W-27; V-16 |
| C17 | F05: REQ-ASM-005 | The licence covers the archive and repository copies | INSTRUMENTS.md scope; licence e-mail | 0.1 | REQ-ASM-005 scope |
| C15 | F06: WP20-T07; JF-19 d | Removing the live copy is gallring | Row K; after the G5 validation | 0.25 | JF-19 d |
| A14 | F07: JF-09 a, e | In scope; sektorskritiskt; 4:3 is a duty to assess | 4 kap. position table; yearly 3:19 follow-up | 0.5–1 | JF-09 a, e |
| A15 | F07: JF-09 c; Q-27(a) | Every allmänt råd in 4:1–4 required | Annex checklist; supply-chain table | 0.5 | JF-09 c; Q-27(a) content |
| C8 | F07: JF-14 a–c | Backups beyond use; ciphertext stays personal data until keys are gone | Re-apply on restore; dated completion line; Art. 19 list | 0.1 | JF-14 b, c |
| C9 | F07: JF-14 d; row H | Keeping the line holds under any reading | Row H unchanged | 0 | — |
| A16 | F07: RDR-21 pt 1; JF-14 f | OSL 10:2a olämplighet; MCFFS 4:2 sovereignty | Swedish data centre | 0 | JF-14 f |
| A18 | F07: RDR-21 pt 8 | MCFFS 4:21 logs of administrative use | 46elks per-user records reviewed quarterly | 0.1 | — |
| A19 | F07: REQ-OPS-002 | MCFFS 4:28 shown on real data | Real-data drill within 30 days | 0.5 | — |
| A20 | F07: WP05-T07; MCFFS 4:29 | IDS/IPS needs more than a provider firewall | AIDE, fail2ban, auditd | 0.5–1 | WP05-T07 open point |
| A21 | F07: MCFFS 4:24 | Dedicated anti-malware exists, so it is used | ClamAV, alert only | 0.5 | — |
| A23 | F08: JF-16 f | LEK 9:27 covers only transient storage | None | 0.05 | JF-16 f |
| A24 | F08: JF-16 g | Blocking possible and silent | Status mapping test | 0 | JF-16 g |
| E2 | F08: JF-18 b; Q-38 | Inkommen when the SMS reaches the provider (TF 2:9) | Extract prints the provider time | 0.25 | Q-38 (SMS moment) |
| A25 | F08: RDR-21 pt 8 | LEK binds 46elks | DPIA sentence; G3 criterion dropped | 0.1 | G3 LEK-status evidence |
| B13 | F08: REQ-SAF-006; RDR-18 pt 2 | EPL 19 § (prop. 2025/26:260 p.129) | Export predicate; golden test | 0.3 | — |
| A26 | F09: JF-12 a, c; REQ-ACC-001 | Every page, including the staff web, is covered; 11 § for third-party steps | Staff routes in CI and in the review; a public staff statement | 2.5–3 | JF-12 a, c |
| A27 | F09: JF-12 b; Q-15 | Neutrality covers page content | Topic-word lint | 0.25 | JF-12 b; Q-15 (location) |
| B14 | F09: JF-12 d | Diskrimineringslagen needs a justification | Protocol text | 0 | JF-12 d |
| A28 | F09: JF-12 e | Union of EN 301 549 V3.2.1 and V4.1.1 | Validator in CI | 0 | JF-12 e |
| A30 | F09: REQ-ACC-002 | MDFFS 6 § "spegla aktuella" | Two dates; diff check | 0.5 | Statement cadence |
| B16 | F09: JF-10 b, e, f | Strictest of the DSA, EDPB and the TTPA | Ad checklist | 0.25 | JF-10 b, e, f |
| B15 | F09: RDR-12 pt 9; JF-10 a | DSA 28(2): no targeting of 16–17-year-olds | 18–25 only | 0 | JF-10 a |
| A31 | F09: REQ-INT-006; RDR-17 | The goal code is an answer value under Art. 9 | Encrypted; goal-only decrypt path | 0.5–1 | Goal storage |
| F8 | F09: Q-29 phrase bank | Material reaching participants goes in the ethics pack | Content-release item kind | ≈1 (run 1) | RDR-06 pt 5 lint scope |
| D11 | F10: BG-plan §5 | The fallback governs until the clause is signed | Roles-instrument line | 0 | Clause timing |
| D12 | F10: archive trigger | Any named Region huvudman, or the §5 fallback | Letter to Regionarkivet | 0.5 | Trigger wording (**owner decision**) |
| A32 | F10: JF-08 a, c, d, f | Any consideration makes a kontrakt; naming Klara grants no exception | Q-22 pass-through column | 0.25 | JF-08 a, c, d, f |
| A33 | F10: JF-15 e | One DPA per controller | WP19-T05 | 0 (≈1 with two controllers) | JF-15 e |
| A34 | F10: JF-11 a | Patientskadelagen not relied on | Insurance e-mail; G2 criterion | 0.1 | JF-11 a |
| F9 | F10: JF-13 b; RDR-22 pt 5 | Every departure is reported to Afa | Letter E with the full table | 0.25 | JF-13 b; Q-25 (departures) |
| A35 | F10: JF-08 e; Q-21 | FL 16 § / KL 6:28 jäv | A non-tied decider for Klara matters | 0.25 | JF-08 e |
| F10 | F10, F11: RDR-22 pt 6; REQ-DOC-008 | A truthful system description | One AI-development sentence | 0.1 | Q-25 (AI part) |
| F11 | F10: REQ-GOV-006 | Formalia read narrowly | Enumerated coverage reasons | 0.5 | Formalia scope |
| D13 | F10: plan §13 | Arkivförordningen 6 § | Archive check under KI | 0.1 | Check under KI |
| A36 | F10: G0 criterion 9; REQ-GOV-008 | "Synthetic only" includes staff | Test SIMs, alias accounts, IP-truncated logs | 1.5 | Staging DPA timing |
| B25 | F10: gates.json | Law-based criteria are never carried | Law flag; CI guard | 0.5 | Carried-criteria scope |
| B26 | F10: fact e-mails | Silence never closes or confirms | E-mail tags | 0.1 | Silence-rule scope |
| C18 | F11: REQ-SEC-010 | Art. 32(1)(d) and MCFFS 4:27 are standing duties | Monthly re-tests; G6 granskning | 1–1.25 | Test cadence |
| D10 | F11: REQ-DOC-009 | ARK 112 rule 4 "hållas uppdaterad" | Schema document per migration tag | 0.25–0.5 | Rule-4 currency |

### Lenient defaults reversed (53)

| # | ID | Lenient reading relied on before | Stricter or safer handling now | Effort added (PD) |
|---|---|---|---|---|
| 1 | JF-05 h | The lapse is a PI calendar item | Gate from the decision date (F5) | 0.25 |
| 2 | JF-06 a | The provision is not named | Both bases named (robust, B21) | 0.25 |
| 3 | JF-06 b | The approval suffices for health data | Reopened: the controller confirms its basis | 0 |
| 4 | JF-06 d; Art. 16, 18, 19 | EPM's line that the right "gäller dock inte"; existing actions suffice | Art. 18 in full (B28) | 1–1.5 |
| 5 | JF-06 h; RDR-15 pt 7 | Staff reinstate with a deviation record | Only on the participant's own statement (B3) | 0.25–0.5 |
| 6 | JF-06 j | Short notice at first recording | First-layer reply (robust, B22) | 0.25 |
| 7 | JF-06 e | EPM's blanket line | Case-by-case sentence (robust, C1) | 0.1 |
| 8 | Q-17(a); JF-14 e | Notices silent on backups | Backup-tail clause (robust, C3) | 0.1 |
| 9 | WP19-T07 | The EPM restriction line relied on | Four clauses (robust, B23) | 0 extra |
| 10 | Q-27(b); JF-09 d; Q-23 | Controller's figure; 2-h outage trigger; repair next working day | 1 h / 8 h / 1-h outage / monthly summary (B27) | 0.35–0.45 |
| 11 | Staff data | Covered by employers' records | Named in Art. 30 and the DPIA (A2) | 0.25 |
| 12 | Rows J, L | Act only after G7 (an error) | Filed first (D1) | 0.1 |
| 13 | JF-18 a, e | "Ringa betydelse" for programme SMS | Everything registered (E1) | 0.15 |
| 14 | JF-22 a | A copy without samråd | No transfer by default; samråd presumed (C14) | 0.25–0.5 |
| 15 | WP16-T06 | Rows B, C left to G7 | Run at frist (C12) | 0.5 |
| 16 | RDR-18 pt 8 | Text copy at G7 | Copy at approval (D3) | 0.25 |
| 17 | RDR-18 pt 9 | 2 working days | 1 working day (A7) | 0 |
| 18 | RDR-18 pt 12 | Arkivansvarig's yes/no | Samråd unless described in advance (D4) | 0.1 |
| 19 | WP19-T16 | Updated at gates | With every qualifying CHG (D7) | 0.1 |
| 20 | WP19-T12 | Strategy at G4 | At introduction (D8) | 0.1 |
| 21 | REQ-OPS-013 | PDF/A substitute for token pages (OD-7) | WARC 1.1 or WACZ (D9) | 1–1.5 |
| 22 | JF-03 f | The coded record is enough | Scope per ground (A10) | 0.1 |
| 23 | JF-03 b | 25 kap. 12–13 §§ list per huvudman | Duty or nödrätt only (B10) | 0.25 |
| 24 | Roles memo §9 | Phone number in the composer header | Audited reveal (A12) | 0.5 |
| 25 | MK-26 | Cut | Fact clause (G1) | 0.05 |
| 26 | RDR-01 item 4 | Check at gates only | Plus written project texts (G2) | 0.25 + recurring |
| 27 | IPS §5 | Normal-class rows not assessed | Line for every F-row change (G3) | 0.1 + recurring |
| 28 | IPS §6 | Acceptance implied by the Ethix signature | Reopened (H26) | 0 |
| 29 | REQ-ASM-005 | Licence for electronic administration only | Archive and repository copies (C17) | 0.1 |
| 30 | RDR-14 pt 7 | Same-controller lookup is "ordinary" | Pilot text names it (robust, B12) | 0.25 |
| 31 | JF-09 e | Certification not required | 4:3 duty to assess applied (A14) | in A14 |
| 32 | JF-09 a | Baseline built, scope not stated | All of 4 kap. (A14) | 0.5–1 |
| 33 | JF-14 d; row H | Backup line removed | Kept (C9) | 0 |
| 34 | RDR-21 pt 1; JF-14 f | Sweden or the EU | Swedish data centre (A16) | 0 |
| 35 | RDR-21 pt 8 | Manual log dropped without replacement | Per-user records reviewed (A18) | 0.1 |
| 36 | REQ-OPS-002 | Quarterly cycle only | Real-data drill within 30 days (A19) | 0.5 |
| 37 | MCFFS 4:24 | No host antivirus | ClamAV (A21) | 0.5 |
| 38 | R13 vs reconciliation | Purge period chosen by the DPO, with no archive basis | Controller sets it under a recorded basis (robust, C5) | 0.1 |
| 39 | Q-24 | Post-G7 inbound deleted where possible | Reopened: kept, or a basis first (H19) | 0.1 |
| 40 | REQ-SAF-006 | Post-withdrawal inbound exported | Excluded (B13) | 0.3 |
| 41 | REQ-ACC-001 | Staff web internal (Digg kap. 6) | Covered (A26) | 2.5–3 |
| 42 | JF-12 b | Hostname neutrality enough | Content neutrality (A27) | 0.25 |
| 43 | REQ-ACC-002 | Dated at reviews only | Re-dated per deployment (A30) | 0.5 |
| 44 | BG-plan §5 | A late clause takes effect if no record existed | Fallback from project start (D11) | 0 |
| 45 | Letter F | Cut on a KI clause | Reopened: cut branch narrowed (defer) | 0 |
| 46 | Q-02 delegation | The PI's assessment counts until answered | Reopened: a recorded delegation is required (fact 16) | 0 |
| 47 | JF-15 e | One DPA with an annex per controller | One DPA per controller (A33) | 0 (≈1) |
| 48 | REQ-GOV-006 | Broad formalia | Narrow formalia (F11) | 0.5 |
| 49 | Plan §13 | Archive check for the Region only | Under KI too (D13) | 0.1 |
| 50 | REQ-GOV-008 | "Synthetic only" while staff test phones were listed | Enforced (A36) | 1.5 |
| 51 | Fact e-mails | Silence settles preference items | Never closes a row (B26) | 0.1 |
| 52 | REQ-SEC-010 | Tests at G3 and G5 only | Monthly tests plus a granskning (C18) | 1–1.25 |
| 53 | REQ-DOC-009 | Schema document at G4 and G7 | Per migration tag (D10) | 0.25–0.5 |

Of the 53: 41 move to a stricter reading, 7 to a robust design (rows 2, 6, 7, 8, 9, 30, 38) and 5 are reopened for a named role (rows 3, 28, 39, 45, 46). One stage-1 reversal was withdrawn on verification: the decliner coding, which fails criterion 2 against archive law and stays with SQ-19.

### Lenient assumptions still relied on, because the stricter reading is not minor

| ID | Lenient reading relied on | Stricter reading, and its cost | Who decides |
|---|---|---|---|
| RDR-05 pt 8; JF-01 a, b, h | Login-free participant pages are lawful | MFA or eID everywhere: 4–6 person-weeks, an eID sub-processor, personnummer, an ethics amendment | JF-01 core (§e3), before the G2 texts |
| Q-10 | No eID at consent | BankID: ≈20–30 PD and Idura; may exclude 16–17-year-olds | PI; EPM (H15) |
| MCFFS 4 kap. 18 § | Possession-based links suffice | As above | PUA (H22) |
| REQ-CON-005 | No consent copy (EPM e-consent FAQ, level 2) | ≈0.5 PD plus a token endpoint and new participant text | PI; authorised representative (H24, B2) |
| RSK-18, T1 leg | No number check before T1 | Re-confirmation before every window: ≈4–8 coordinator PD and ≈480 contacts | Authorised representative in the DPIA (H14) |
| REQ-ASM-009, pilot | No identity check before follow-ups | ≈3 dev days plus a participant step | PI at G4 |
| RDR-09 option B | Reminders to responders are proportionate | Back to A: 2–3 dev + 5–10 coordinator PD | Authorised representative (H10) |
| Q-26; RDR-21 pts 3, 7 | Keys on the data host; the operator can reach them | KMS or HSM: 4–8 PD plus a sub-processor | PUA (H20) |
| Q-04; RSK-10 | No contracted second SMS provider | 2–3 PD, a sub-processor and fees | Deferred (F08 triggers) |
| JF-16 c; S-08 | 46elks acts only as a LEK operator if it refuses Art. 28 | Switch: ≈1 PD before G2; 5–10 PD plus a samråd after G3 | Authorised representative (H5) |
| Q-17(e) | The operator executes gallring (ARK 112 rule 6 says "bör") | Controller staff execute it: 2–3 PD, weaker least privilege | PUA (H18) |
| WP20-T07; SQ-12 | No separate pilot archive delivery before G5 | 2–3 PD, a G5 criterion and a decrypted copy outside the system | Regionarkivet |
| JF-17 | Operation is technical storage, not utlån | Authority hosting ≫3 PD, or a fullmäktige decision | Regionarkivet (fact 28) |
| JF-21 d | The hash chain and anchors suffice without AdES | A seal or qualified timestamp adds a trust service | Arkivansvarig (fact 29) |
| WCAG 3.3.4 | Instrument submissions are not "test responses" | A confirm step on every instrument: ≈1 PD plus a participant step | Authorised representative (H23) |
| WCAG 2.2.1 | Windows under 20 h rely on the essential exception | Windows of 20 h or more conflict with co-design (T9) | Authorised representative (H23) |
| WP18-T01; REQ-STU-003 | ICH E6(R3) not binding; no monitor | 3–6 PD plus monitoring and a new recipient | PI for the huvudman (H25) |
| Q-17(a) | 90-day lock (journalsystem, level 4) | A shorter lock conflicts with restorability | PUA (H17) |
| Q-24 | Klara registers the number (level 4) | The role is reserved | PUA or Klara (H19) |
| Q-40(a) | Projektavslut 2030-01-01 (the application's date) | The latest date conflicts with storage limitation | PI and PUA (H21) |
| JF-01 d | No structured acute-risk call to everyone | 65–85 clinician hours plus a new step | PI (H6) |
| F04 gap | No address collected for the 112 route | A new data item | PI acceptance |

### Questions kept open, and why (the shortest list the evidence allows)

| Reason | Questions |
|---|---|
| **Conflict between frameworks** (criterion 2) | JF-01 a, b, h (MFA against approved login-free access). JF-04 b, JF-04 h (mandatory part) and JF-23 c (secrecy against a duty to disclose; a report cannot be undone). JF-06 e and Q-36 (erasure against archive and PDL). JF-14 a and Q-17(a) (storage limitation against restorability). JF-16 d and the 46elks history period (minimisation against archive). JF-19 e, JF-20 d, e, SQ-19 and row 28 (archive against minimisation, or against an existing gallring rule). G-08 (logging against minimisation). Q-17(e) (rule 6 against least privilege). REQ-INT-005 (accessibility against co-design). |
| **Not minor** (criterion 3) | The eID cluster (Q-10, MCFFS 4:18, RDR-05 pt 8). Q-26. Q-04. RSK-18. REQ-ASM-009. REQ-CON-005. The JF-17 fallback. JF-21 d (AdES). WP20-T07. GCP. WCAG 3.3.4. Participant or prospect text: JF-04 f, JF-06 j, JF-10 d, JF-11 d, JF-14 e, JF-20 a, WP19-T07, Q-30, Q-31, Q-32. Robust designs are proposed for these, and the text stays the PI's. |
| **Not interpretive** (a fact, role, approval, contract or reserved decision) | Q-02 and JF-15 a–c. Q-22. Q-41 with JF-23 a, b, e, f and JF-03 d, g. JF-02 (i), (iii), (iv), c, f. JF-16 a–c, e. JF-11 b–e. JF-13 c–e. JF-08 b. JF-17 a–d. JF-07 b, c. JF-04 a, c and JF-05 a (VER). JF-06 a, b. JF-01 c, d, e. JF-10 c, g. Q-05, Q-07, Q-18, Q-24, Q-29, Q-30, Q-40. Every fact in §e2. |

### Net effect

| Measure | Before the direction (run 1) | After (run 2) |
|---|---|---|
| JF sub-questions (153) | 90 closed, 63 open | 92 proposed closed (31 kept, 58 stricter, 3 other), 61 open |
| Change in JF sub-questions | — | 37 run-1 closures re-based on a stricter reading; 22 reopened; 22 open ones closed |
| JFs fully closed | 8 (JF-03, 05, 06, 09, 12, 14, 20, 22) | 4 (JF-09, 12, 18, 22); JF-05 needs only VER |
| Open JF sub-questions by route | Legal 5 (JF-01 core); the rest facts and decisions | Legal 4; decisions 28; facts 26; ad-dependent 3 |
| Q rows | 8 decision, 12 fact, 21 closed | 14 decision, 10 fact, 17 proposed closed (6 by stricter-default) |
| Legal-opinion items | 1 | 1 (narrowed) |
| Huvudman decisions | 15 | 27, each with a "ja" default |
| Confirm-facts | 36 | 39 |
| Register entries | — | 119 proposed (77 stricter-reading) |
| Effort added by stricter defaults | — | ≈25–32 PD one-off; ≈0.6–1.25 PD recurring over 2027–2029 (claims check, F-row line), plus ≈3 h a year of scans |
| Legal, DPO and analysis effort avoided | ≈25–50 legal and DPO days (run 1) | A further ≈15–24 PD, plus ≈1–1.5 PD of late rework |
| Indicative saving against the plan | 230–360 PD | ≈215–355 PD |

The method reserves roles, contracts and the controller's own decisions (§5), so several run-1 "assume-default" closures became decisions. That is why fewer JFs are fully closed and why there are more huvudman decisions. Each such decision carries a default, so the cost is meeting minutes, not person-days.

## (l) Draft register entries

The method and the register exist (`design-basis-method.md` v0.2, `design-basis-register.md` v0.2; commits e00b30b, de8255d, aa27670). The register has no entry yet.

- If the owner adopts them (after OD-0), the 119 items below become `proposed` entries, numbered DBR-001… without gaps, and are adopted by "Adopts:" clauses.
- Each entry goes in the same PR as its design change.
- Each is confirmed by the named roles before production, ideally in one batch per register version at a gate: G0, G2, G3 or G4.
- An entry whose point of no return comes first goes to its roles at once.

Abbreviations:
- **AR** = authorised representative (behörig företrädare);
- **ark** = arkivansvarig;
- **reg** = registrator;
- **iss+PI** = the IPS issuer with the PI.

### Entries per confirming role

| Role | Entries needing it | Group below (primary role) |
|---|---|---|
| Authorised representative (GDPR, dataskyddslagen, OSL and TF secrecy, cybersäkerhetslagen, LOU, FL/KL, DOS-lagen, lenient practice) | 86 | A (36), B (28), C (18 of 19), E (2), G2, G8 |
| PI (scope of the ethics approval; plan §15 Q rows) | 51 (+1 conditional, A27) | F (11), G (8), B (28), C1, C3, C17, C19 |
| Arkivansvarig (Regionarkivet via samråd where plan §13 requires it) | 35 | C (19), D (15), E2 |
| IPS issuer with the PI (MDR) | 9 | G (8), B28 |
| Registrator (OSL 5 kap.) | 3 | E1, E2, D15 |
| Q-row answerers (G0 pack §7), for the Q-row part | — | PUA: Q-17 (C3, C16), Q-27 (A15, B27), Q-36 (A6), Q-37 (D4, D6). Klara and PUA: Q-03, Q-23 (A4). Forskningshuvudman: Q-19 (A34). Owner, Klara and forskningshuvudman: Q-21 (A35). PI: Q-07 (G4), Q-15 (A27, B14), Q-25 (F9, F10), Q-29 (F8) |
| Owner (reading of the owner's own non-negotiable) | 2 | D12, D13 |

### A. Authorised representative (36)

| Entry | ID | Basis | Short title | Design change | Cost | Change control | Confirmation | Point of no return |
|---|---|---|---|---|---|---|---|---|
| A1 | JF-05 f | robust | GDPR Art. 8 not relied on | None | 0 | none | AR | none |
| A2 | F02 staff data | stricter | Staff data named; staff notice | Art. 30, 30(2), DPIA lines; SOP | 0.25 | Standard | AR | none |
| A3 | JF-02 e, g | stricter | Annex measures; 10:2a re-confirmed | WP19-T05 annex; access review | 0.25 | Operator-agreement CHG | AR | none |
| A4 | JF-02 h; Q-03 | stricter | Disjoint operator and study/care persons | REQ-STU-003 test | 0.25 | Normal (WP06-T02) | AR; Klara and PUA | none |
| A5 | JF-02 (iii) | robust | Both OSL bases for 46elks | None here | 0 | none | AR | none |
| A6 | Q-36; RDR-15 pt 5 | robust | Feedback bodies outside erasure until JF-01 | Erasure-map exclusion; retention flag | 0.5–1 | T13 + archive check | AR (Q-36: PUA) | G7 delivery |
| A7 | RDR-18 pt 9 | stricter | Extract within 1 working day | DPA annex | 0 | none | AR | none |
| A8 | JF-01 c, d, g; RDR-11 | robust | The vårdgivare journals its own care | RDR-11 text | 0 | RDR-11 edit | AR | none |
| A9 | RDR-10 pt 5; JF-23 b (acute), d | stricter | Acute ground table; FHV advice is an åtgärd | Handbook table | 0 | none | AR | none |
| A10 | JF-03 a, f | stricter | Data scope per ground | Handbook; REQ-SAF-005 note | 0.1 | none | AR | none |
| A11 | JF-03 c | robust | Consent or statute for every referral | None | 0 | none | AR | none |
| A12 | Roles memo §9 | stricter | Audited phone reveal | Reveal action; audit row; test | 0.5 | WP12 test | AR | none |
| A13 | JF-04 a, c | robust | Export filter for statutory_report_sol | Filter plus test | 0.1 | Kritisk (WP16) | AR | none |
| A14 | JF-09 a, e | stricter | All of MCFFS 4 kap. | Position table | 0.5–1 | Standard | AR | none |
| A15 | JF-09 c; Q-27(a) | stricter | Annex and supply-chain table | Annex; G0 pack table | 0.5 | Standard | AR (Q-27: PUA) | DPA signature |
| A16 | RDR-21 pt 1; JF-14 f | stricter | Swedish backup data centre | REQ-OPS-002, §7.8 text | 0 | Kritisk; archive check (storage) | AR | none |
| A17 | RDR-21 pt 3 | robust | Controller names who decrypts | None | 0 | none | AR | none |
| A18 | RDR-21 pt 8 | stricter | 46elks per-user records reviewed | Letter A; ops calendar | 0.1 | Standard | AR | none |
| A19 | REQ-OPS-002 | stricter | Real-data drill within 30 days | Ops calendar | 0.5 | Kritisk; archive check | AR | none |
| A20 | WP05-T07 | stricter | AIDE, fail2ban, auditd | Provisioning | 0.5–1 | Normal | AR | none |
| A21 | MCFFS 4:24 | stricter | ClamAV, alert only | Provisioning; egress allowlist | 0.5 | Normal | AR | none |
| A22 | Plan §13; MCFFS 4:31 | practice | 72-h patch start | Runbook | 0 | none | AR | none |
| A23 | JF-16 f | stricter | No LEK role replaces Art. 28 | None | 0.05 | none | AR | none |
| A24 | JF-16 g | stricter | Blocks never resent | Mapping test | 0 | Normal | AR | none |
| A25 | RDR-21 pt 8 (LEK) | stricter | LEK retention assumed | DPIA line; G3 criterion dropped | 0.1 | docs | AR | none |
| A26 | JF-12 a, c; REQ-ACC-001 | stricter | Staff web under DOS-lagen | CI, review, statement, TOTP paste | 2.5–3 | Normal | AR | none |
| A27 | JF-12 b; Q-15 | stricter | Neutral statement | Lint; root test | 0.25 | Normal; T9 for text | AR (PI if in the G2 pack) | none |
| A28 | JF-12 e | stricter | EN 301 549 union build | Validator in CI | 0 | CI | AR | none |
| A29 | REQ-ACC-001 audit | practice | Recorded own review (Digg) | WCAG-EM sample | 0 | G3 wording | AR | none |
| A30 | REQ-ACC-002 | stricter | Two dates per deployment | Date stamps; diff check | 0.5 | Freeze-guard date exemption | AR | none |
| A31 | REQ-INT-006; RDR-17 | stricter | Encrypted goal; goal-only decrypt | Key-custody ADR; grant test | 0.5–1 | ADR; T18 checked | AR | none |
| A32 | JF-08 a, c, d, f | stricter | Any consideration is a kontrakt | Cost-table column | 0.25 | docs | AR | none |
| A33 | JF-15 e | stricter | One DPA per controller | WP19-T05 | 0 (≈1) | contract | AR of each controller | DPA signature (G3) |
| A34 | JF-11 a; Q-19 | stricter | Patientskadelagen not relied on | Insurance e-mail; G2 criterion | 0.1 | docs | AR (Q-19: forskningshuvudman) | none |
| A35 | JF-08 e; Q-21 | stricter | Jäv: tied persons abstain | Roles-instrument paragraph | 0.25 | docs | AR (Q-21: owner, Klara, forskningshuvudman) | none |
| A36 | G0 criterion 9; REQ-GOV-008 | stricter | Staging enforced synthetic | Test SIMs; aliases; IP truncation | 1.5 | Kritisk | AR | none |

### B. Authorised representative and PI (28)

| Entry | ID | Basis | Short title | Design change | Cost | Change control | Confirmation | Point of no return |
|---|---|---|---|---|---|---|---|---|
| B1 | REQ-CON-001 | practice | One text at the 15–17 level (EPM p.39) | WP19-T07 | 0 | Kritisk-Studie from G2 | PI; AR | none |
| B2 | REQ-CON-005 | practice-lenient | No consent copy (EPM FAQ) | None | 0 | — | PI; AR | none |
| B3 | RDR-15 pt 7; JF-06 h | stricter | Reinstatement on own statement | Refusal rule; test | 0.25–0.5 | Kritisk | PI; AR | none |
| B4 | RDR-15 pt 2; RDR-10 pt 5 | robust | Announced post-withdrawal safety call | Texts; reveal plus record | 0.25 | Texts; RDR-15 tests | PI; AR | First post-withdrawal safety record |
| B5 | JF-04 a–g | robust | "kan vara skyldiga" wording | Youth text | 0 | T9 after the freeze | PI; AR | First orosanmälan |
| B6 | JF-04 d, h | stricter | Personal duty; no third party; no voluntary report | SOP; RDR-10 line | 0.1 | Kritisk-Studie from G2 | AR; PI | none |
| B7 | REQ-SAF-009 | practice | Concern for any child (handbook p.17) | SOP | 0.1 | Kritisk-Studie from G2 | AR; PI | none |
| B8 | REQ-ENR-006; JF-15 d | robust | Self-declaration, no query between instances | RCT script | 0 | Kritisk-Studie (G4) | AR; PI | none |
| B9 | Guardian enquiries | practice | Neither confirm nor deny | SOP | 0 | SOP | AR; PI | none |
| B10 | JF-03 b | stricter | Duty or nödrätt only | Code table; SRC row | 0.25 | REQ-SAF-005 test | AR; PI | none |
| B11 | JF-03 e | stricter | Advice only to FHV | None | 0 | none | AR; PI | none |
| B12 | RDR-14 pt 7 | robust | Pilot text names the number check | [PLATSHÅLLARE] sentence | 0.25 | Normal; T9 | PI; AR | First pilot consent (G3) |
| B13 | REQ-SAF-006 | stricter | Post-withdrawal inbound out of research exports | Export predicate | 0.3 | Normal | PI; AR | Pilot T1 lock export |
| B14 | JF-12 d | stricter | Swedish-only justified | Protocol | 0 | Protocol (G2) | PI; AR | none |
| B15 | RDR-12 pt 9; JF-10 a | stricter | Ads to 18–25 only | None | 0 | Kritisk-Studie | PI; AR | RCT application (G4) |
| B16 | JF-10 b, e, f | stricter | Ad checklist | RDR-12 pt 9 text | 0.25 | Kritisk-Studie | AR; PI | RCT application (G4) |
| B17 | JF-10 d | robust | Ad click disclosed | G4 texts | 0.1–0.25 | Kritisk-Studie (G4) | AR; PI | First paid ad |
| B18 | WP08 call script | robust | Neutral identity check | Script | 0 | Kritisk-Studie from G2 | PI; AR | none |
| B19 | REQ-WDR-003; WCAG 3.3.4 | robust | Confirm steps | None | 0 | Kritisk-Studie from G2 | AR; PI | none |
| B20 | REQ-ASM-006 | robust | RCT T2–T4 number control | None now | 0 | Kritisk-Studie if REQ-ASM-009 | AR; PI | First pilot T1 invite (T1 leg) |
| B21 | JF-06 a, b | robust | Both bases named | Two basis slots | 0.25 | Normal before G2 | AR; PI | G2 submission |
| B22 | JF-06 j | robust | First-layer reply | Template; test | 0.25 | Normal; Kritisk-Studie | AR; PI | G2 submission |
| B23 | WP19-T07 | robust | Four notice clauses | Element test | 0 | Normal; T9 | AR; PI | G2 submission |
| B24 | JF-23; Q-41 | robust | Guard test; SOP table | Test; SOP draft | 0.25–0.5 | Standard | AR (Q-41: PUA); PI | G2 submission |
| B25 | gates.json | stricter | Law-based criteria never carried | Law flag; guard | 0.5 | Normal (human schema change) | PI; AR | none |
| B26 | Fact e-mails | stricter | Silence never closes or confirms | Tags | 0.1 | none | AR; PI | none |
| B27 | Q-27(b); JF-09 d; Q-23 | stricter | 1 h / 8 h / 1-h outage notice | Runbook; annex | 0.35–0.45 | Standard | AR (Q-27: PUA); PI (Art. 34 SMS) | none |
| B28 | Art. 16, 18, 19; JF-06 d | stricter | restrict_processing | Scope; export exclusion; tests | 1–1.5 | Kritisk; RDR-15 pt 2; IPS F-20 wording | AR; iss+PI | none |

### C. Authorised representative and arkivansvarig (19)

| Entry | ID | Basis | Short title | Design change | Cost | Change control | Confirmation | Point of no return |
|---|---|---|---|---|---|---|---|---|
| C1 | JF-06 e; RDR-15 pt 5 | robust | Two references; case-by-case sentence | Letter; notice | 0.1 | T13 + archive check | AR; ark; PI (text) | First executed erasure; G2 submission |
| C2 | RDR-15 pt 5; REQ-WDR-007 | stricter | Overwrite erasure; register | One path; catalogue test | 0 (saves) | T13 + archive check; ADR (OD-4) | AR; ark | First erasure or gallring |
| C3 | JF-14 e; Q-17(a) | robust | Backup-tail clause | One clause | 0.1 | Normal; T13 for the period | AR (Q-17: PUA); PI; ark | G2 submission |
| C4 | RDR-21 pt 8; JF-16 d | robust | Delete-after-store behind a flag | Adapter flag | 0 | T13 + archive check (row J; RDR-18 pt 11 row 12) | AR; ark | First provider deletion |
| C5 | R13 vs reconciliation | robust | 14-day history set by the controller | Runbook; DPIA | 0.1 | T13 + archive check | AR; ark | First purge |
| C6 | REQ-AUD-003; REQ-OPS-009 | stricter | HSLF-FS staff side always | Analysis; access follow-up | 1.0 | T13 + archive check (row E) | AR; ark | none |
| C7 | RDR-10 pt 5 | stricter | 40 kap. 7 g § marking | Marking | 0 | T13 if archived | AR; ark | none |
| C8 | JF-14 a–c | stricter | Restore re-applies the register; dated record | WP05-T12; WP20-T04 | 0.1 | Kritisk; T13 | AR; ark | G7 destruction record |
| C9 | JF-14 d; row H | stricter | Row H keeps backups | Framställan text | 0 | T13 + archive check | AR; ark | none |
| C10 | Row G; G-08 | robust | Time-based log retention | Config | 0 | T13; row G in samråd | ark; AR | First log gallring |
| C11 | JF-07 a, f | stricter | Processor logs are records; template | WP20-T04 | 0.25 | T13 (row 26) | ark; AR | G7 delivery |
| C12 | WP16-T06 | stricter | Rows B and C during conduct | Test scopes; runs | 0.5 | T13 (RDR-18 pts 7, 11) | ark; AR | First B or C run |
| C13 | RDR-21 pt 13 | stricter | Archive annex | Annex | 0.25 | Contract | ark; AR | none |
| C14 | JF-22 a, d | stricter | No transfer by default | RDR-18 pt 13; runbook | 0.25–0.5 | Kritisk export + archive check | ark; AR | First delivery outside the controller |
| C15 | WP20-T07; JF-19 d | stricter | Pilot removal under row K | Row K wording | 0.25 | T13 + archive check (samråd) | ark; AR | Row-K run |
| C16 | JF-21 a–c; REQ-DAT-016 | stricter | PDF/A at consent | Renderer; veraPDF test | 0.5–1 vs plan | T13; RDR-18 pt 11 row 7; Kritisk-Studie | ark; AR (Q-17: PUA) | First consent rendered (G3) |
| C17 | REQ-ASM-005 | stricter | Licence scope | INSTRUMENTS.md | 0.1 | Normal | PI (Q-06); ark; AR | Licences on file before G5 |
| C18 | REQ-SEC-010 | stricter | Monthly re-tests; G6 granskning | Staging job | 1–1.25 | Normal; archive check (row 28) | AR; ark | none |
| C19 | JF-20 | robust | "minst tio år … kan i stället bevaras" | PI text | 0 | Normal; Kritisk-Studie | PI; ark | First consent under the approved texts |

### D. Arkivansvarig, with Regionarkivet via samråd where required (15)

| Entry | ID | Basis | Short title | Design change | Cost | Change control | Confirmation | Point of no return |
|---|---|---|---|---|---|---|---|---|
| D1 | Rows J, L | stricter | Filed before they act | First filing | 0.1 | T13 + archive check | ark (Regionarkivet) | First J or L deletion |
| D2 | JF-19 a, b, c, f | stricter | Deletion at the processor is gallring | G7 wording | 0 | T13 at G7 | ark | G7 deletion |
| D3 | RDR-18 pt 8 | stricter | Text copy at approval | Release record | 0.25 | T13 + archive check | ark | G7 delivery |
| D4 | RDR-18 pt 12; Q-37 | stricter | Samråd for unplanned storage changes | Samrådsunderlag §1 | 0.1 | Own CHG with archive check | ark; PUA (Q-37) | none |
| D5 | SQ-04 | stricter | Clear-text codes plus codebook | Request list | 0 | none | ark | none |
| D6 | RSK-25; Q-37 | stricter | No production record before tillstyrkan | Go-live runbook | 0.25–0.5 | none | ark; PUA | none |
| D7 | WP19-T16 | stricter | Informationsredovisning kept current | CHG line | 0.1 | Own CHG | ark | none |
| D8 | WP19-T12 | stricter | Strategy at introduction | Preamble | 0.1 | none | ark | none |
| D9 | REQ-OPS-013 | stricter | WARC 1.1 or WACZ per release | CI capture | 1–1.5 | T13 + archive check | ark (Regionarkivet) | G7 delivery |
| D10 | REQ-DOC-009 | stricter | Schema document per migration tag | CI | 0.25–0.5 | Archive check | ark | Pilot archive package |
| D11 | BG-plan §5 | stricter | Fallback until the clause is signed | Roles instrument | 0 | none | ark | none |
| D12 | Archive trigger | stricter | Any named Region huvudman | Letter | 0.5 | **Owner decision** | ark; Regionarkivet (written answer); owner | First production record (G3) |
| D13 | Plan §13 | stricter | Archive check under KI | CHG field | 0.1 | Standard | ark (KI); owner | none |
| D14 | RSK-24 | robust | Host values in config | None | 0 | Hosting move Kritisk-Studie | ark | none |
| D15 | Human records | robust | Controller holds the originals | None | 0 | Archive check | ark; reg | none |

### E. Registrator (2)

| Entry | ID | Basis | Short title | Design change | Cost | Change control | Confirmation | Point of no return |
|---|---|---|---|---|---|---|---|---|
| E1 | JF-18 a, c–f; Q-38 | stricter | Everything registered; neutral extract | REQ-DAT-014 spec | 0.15 | Normal | reg; AR | none |
| E2 | JF-18 b; Q-38 | stricter (+ robust column) | Inkommen at the provider | Provider time in extract and ingest | 0.25 (+0.1) | Normal + archive check | reg; AR (data item); ark | First inbound registered (G3) |

### F. PI (11)

| Entry | ID | Basis | Short title | Design change | Cost | Change control | Confirmation | Point of no return |
|---|---|---|---|---|---|---|---|---|
| F1 | Q-09; RDR-13 pts 3–4 | practice | No guardian path (EPM p.39) | Branch removed | 0 | Normal before G2 | PI | none |
| F2 | JF-05 b | stricter | 2027 wording of 18 § | No law_version field | 0 | Normal | PI | none |
| F3 | JF-05 d | practice | Teach-back maturity | WP08-T02 | 0 | Kritisk | PI | none |
| F4 | JF-05 i; JF-04 e | practice | No action at 18 | None | 0 | none | PI | none |
| F5 | JF-05 h | stricter | Lapse gate | Gate; tests | 0.25 | Normal | PI | none |
| F6 | REQ-CON-002 | practice | Fixed scopes (stödmall) | None | 0 | Kritisk-Studie from G2 | PI | none |
| F7 | Re-information | robust | Re-consent only if EPM requires it | F-08 message | 0 | Kritisk-Studie | PI | none |
| F8 | Q-29 | stricter | Frozen phrase bank | Content item | ≈1 | Kritisk-Studie; T7 | PI | none |
| F9 | JF-13 a, b; RDR-22 pt 5 | stricter | Afa told of all departures | Letter E | 0.25 | none | PI | Sending letter E |
| F10 | RDR-22 pt 6; REQ-DOC-008 | stricter | AI-development sentence | System descriptions | 0.1 | n/a before G2 | PI | G2 submission |
| F11 | REQ-GOV-006 | stricter | Narrow formalia | Coverage reasons | 0.5 | Kritisk (schema) | PI | none |

### G. IPS issuer with the PI (8)

| Entry | ID | Basis | Short title | Design change | Cost | Change control | Confirmation | Point of no return |
|---|---|---|---|---|---|---|---|---|
| G1 | MK-26; T-10 | stricter | Memo records how the categories arose | Template line | 0.05 | Normal | iss+PI | none |
| G2 | RDR-01 item 4 | stricter | Claims check on project texts | SOP | 0.25 + recurring | Normal | iss+PI; AR (TF); PI (MK-15b) | none |
| G3 | IPS §5 | stricter | Ändringsansökan line per F-row | IPS text | 0.1 + recurring | IPS bump | PI; iss+PI | none |
| G4 | F-16; RDR-08 pt 3 | stricter | No computed sum | REQ-ELG-002 withdrawn; SOP | 0 (saves) | T19 (human edit) | PI (Q-07); iss+PI | none (G2 is the cheap point) |
| G5 | IPS §2; F-21; Q-30 | robust | Fixed keyword list | IPS wording | 0 | T19 (human edit) | iss+PI; PI | none |
| G6 | JF-01 memo | robust | Memo holds under either answer | Template | 0 | Normal | iss+PI | Memo signature (G2) |
| G7 | RDR-10 pt 1 | robust | Checklist at feedback slots | IPS §2, §3a, F-10 | 0 (saves) | IPS edits before G2 | PI; iss+PI | none |
| G8 | REQ-ENR-002; F-14 | robust | Optional interest form wording | IPS wording | 0 | Before IPS v1.0 | iss+PI; AR | none |

### Items whose closing needs a decision of the forskningshuvudman

**1. Not ordering a JF legal opinion.** The authorised representative decides at G0 (criteria 3 and 16; H27).

- Proposed: order only the JF-01 core.
- Each other JF sub-question leaves the order when its entry is confirmed. Where it rests on statute text, it leaves when its source is VER-signed (step 1): JF-02 a, b, (ii), d; JF-05 g; JF-06 i; JF-23 c once SRC-LAW-03 is verified.
- The JF table in (b) shows, per JF, which sub-questions go and which stay.
- Run-1 closures without a listed entry need a short entry when the register is drafted: JF-06 c, f, g; JF-05 c, e.

**2. Closing a plan §15 Q row.** The answerer in G0 pack §7 closes each row by answering or confirming.

Proposed closed:
- Q-01, Q-06, Q-13, Q-14, Q-31, Q-32, Q-33 — PI;
- Q-34 — PI and statistician;
- Q-15 — PI and PUA;
- Q-21 — owner, Klara and forskningshuvudman;
- Q-25 — PI;
- Q-27, Q-36, Q-37 — PUA;
- Q-38 — PUA registrator;
- Q-28 — owner and PI;
- Q-39 — PUA, deferred.

Partly closed:
- Q-07, the sum (PI; G4);
- Q-17 (c), (d) (PUA; D5, C16);
- Q-23, the response level (Klara and PUA; B27);
- Q-12 (1), (3) values (PI; robust).

Sources: the eleven verified field tables in `fields-strict/`; the eleven run-1 field reports and two practice dossiers in `stages/1-after-fields/`; the pre-direction synthesis in `stages/2-synthesis-before-rule/`; `docs/regulatory/design-basis-method.md` and `design-basis-register.md` v0.2; `docs/progress.md`; `docs/governance/frågor-till-juridisk-bedömning.md` (153 sub-questions, counted from the document); and the G0 pack §7. No web page was fetched in this synthesis; web facts in the field tables are dated search snippets or filed copies. No therapeutic or efficacy claims are made.


## fragorMd

# Frågor till PI – underlag för ett möte (2026-12-10, andra upplagan)

Bladet gäller studiesystemet för Afa Dnr 20260248 och ersätter första upplagan (`stages/2-synthesis-before-rule/`). Här finns bara de frågor som återstår efter båda analysomgångarna i report.md:

- den första omgången lutade sig mot befintlig praxis;
- den andra tillämpade ägarens inriktning att välja den strängare tolkningen när konsekvenserna för utformningen är små, och metoden i `docs/regulatory/design-basis-method.md`.

**Så används bladet.** Varje fråga har ett rekommenderat svar, formulerat så att **ja** stänger den. Svara annars med en mening. Inget är beslutat förrän det har protokollförts av den som svarar. Tystnad räknas inte som svar eller bekräftelse.

**Registret för designunderlag.** Varje ”ja” till ett antagande och varje antagande i de två sista avsnitten blir en post i registret för designunderlag (`docs/regulatory/design-basis-register.md`).

- Ägaren beslutar bara att bygga posten i utveckling och CI.
- Innan något tas i bruk i produktion bekräftar den roll som svarar för regelverket posten:
  - behörig företrädare för dataskydd, sekretess och övriga regelverk;
  - arkivansvarig för arkivfrågor;
  - registrator för registrering;
  - PI för forskningshuvudmannen, för etikgodkännandets omfattning och planens Q-frågor;
  - utfärdaren av avsiktsförklaringen tillsammans med PI, för MDR.
- Dataskyddsombudet ger råd men bekräftar inte.
- Bekräftelsen görs gärna samlat per registerversion vid en grind (G0, G2, G3, G4). Undantaget är poster vars sista tidpunkt kommer före nästa grind.
- Tystnad räknas inte som bekräftelse.

## A. PI, för forskningshuvudmannen

1. **Ålder (Q-09):** 16–25 år. 16–17-åringar samtycker själva efter en mognadsbedömning i samtalet, och vårdnadshavare kontaktas inte. *Rek: ja.*
2. **Huvudman (Q-02):** Tar du frågan genom KI:s och Regionens gemensamma rutin (compliance@ki.se, SLSO:s forskningsstöd) första veckan i januari? Fyra svar protokollförs:
   - forskningshuvudmän per ansökan;
   - personuppgiftsansvarig per delstudie;
   - arkivansvarig myndighet;
   - utfärdare av avsiktsförklaringen.

   Att Afa inte är personuppgiftsansvarig bekräftas när anslagsvillkoren finns i akten. *Rek: ja. En personuppgiftsansvarig, en huvudman som rekryterar (5 000 kr per ansökan), arkivklausulen signeras i januari, och den sökande huvudmannen utfärdar avsiktsförklaringen tillsammans med dig.*
3. **Kostnader (Q-22):** Gör du och Klara före G0 en ensidig tabell (post, kSEK, betalare, grind)? Den ska täcka:
   - utveckling, drift och backup;
   - ett externt penetrationstest;
   - tillgänglighetsgranskning, juristtid, arkiv och försäkring;
   - annonser;
   - det som den strängare tolkningen lägger till: cirka 25–32 utvecklardagar, testsimkort (cirka 300 kr) och verktyg för PDF/A och webbarkivering.

   *Rek: ja.*
4. **Kliniker (Q-08):** Arbetar studieklinikerna på huvudmannens uppdrag med enbart studiekonton, oavsett arbetsgivare? Ange också:
   - vem som anställer dem;
   - vilka som skickar återkoppling (namn, legitimation);
   - vem som ringer de 300–400 samtalen;
   - vem som är datahanterare och andra person när rekryteringen öppnas.

   *Rek: ja.*
5. **Tidigare praxis (JF-01, MDR):**
   - Har huvudmannen haft forskning där kliniker skickat meddelanden till deltagare utan att det räknats som vård?
   - Vad skrev gruppen om medicintekniska produkter i tidigare ansökningar (NCT04771234, NCT05826002)?
   - Valdes kategorierna på ansökans s. 2 ur Afas fasta listor?

   *Svar: ja eller nej, med diarienummer.*
6. **Behörighet (Q-07):** Gränsvärden enligt protokollet. Systemet räknar inte ut någon summa. Granskaren summerar för hand från kodboken utan att spara anteckningar utanför systemet, och en andra delegerad person kontrollerar fall nära gränsen. En delegerad kliniker bedömer akut risk och ringer vid behov. *Rek: ja.*
7. **Primärt utfall (Q-05):** Ett formulär om återhämtningsbeteende i båda armarna. De dagliga registreringarna blir processmått, och avvikelsen får en rad i avvikelsetabellen. *Rek: ja.*
8. **Sömnråd (Q-29):** Inga individuella sömnfönster, tider i säng eller sänggåendetider i återkopplingen. Frasbanken fryses som granskat innehåll, och du gör ett stickprov varje månad. *Rek: ja.*
9. **Avsluta (Q-30):** Ingen STOPP- eller PAUS-rad i varje sms. STOPP fungerar alltid och anges i välkomst-sms:et, i texterna och på varje sida, där man väljer ”pausa” eller ”avsluta”. *Rek: ja (alternativ: STOPP och PAUS i samma sms-del).*
10. **Påminnelser (RDR-09):** Två påminnelser per mättillfälle till alla i båda armarna, oavsett svar (alternativ B), i stället för nya utskick bara till dem som inte svarat (alternativ A). *Rek: B. Den behöriga företrädaren beslutar då också att utskick till dem som redan svarat är förenligt med uppgiftsminimering (fråga 33).*
11. **Annonser (Q-16):** Körs de betalda annonser som ansökan lovar (s. 6), och med vilka pengar? *Rek: ja, bara till 18–25 år, styrda på ålder och ort enligt en egen checklista. Beslut senast 2027-11-01. Om nej: en avvikelse som meddelas Afa.*
12. **Registrering (Q-18):** Pilot och RCT registreras på ClinicalTrials.gov, piloten före första samtycket. Inga öppna individdata. *Rek: ja (du och PUA).*
13. **Identifiering vid samtycke (Q-10):** Samtal och sms-länk, ingen BankID. Etikprövningsmyndigheten prövar metoden. *Rek: ja.*
14. **Projektavslut (Q-40 a):** 2030-01-01 är startpunkt för gallringsfristen. Myndigheten bekräftar definitionen i arkivplanen vid G4. *Rek: ja (du och PUA).*
15. **Anteckning efter säkerhetssamtal (RDR-11, JF-01 c):** Anteckningen förs i arbetsgivarens journal om klinikern agerar som vårdgivarens personal. Annars förs en kort anteckning i en säkerhetsakt hos huvudmannen, utanför systemet. *Rek: ja. Beslut före G3.*
16. **GCP och monitor:** Huvudmannens rutiner kräver inte GCP eller extern monitor för en studie utan läkemedel, och du håller studiepärmen. *Rek: ja.*
17. **Kopia av samtycket (REQ-CON-005):** Avslutningssidan visar en bekräftelse men ingen nedladdningsbar kopia av deltagarens samtycke. Etikprövningsmyndigheten ställer inget krav på format. *Rek: ja. Den behöriga företrädaren bekräftar också, eftersom svaret vilar på mildare praxis.*
18. **Standardval:** Ja till alla följande?
    - Kvittens och STOPP-bekräftelse med krisnummer skickas direkt, även utanför sändfönstret (RDR-04).
    - Piloten har bara T0 och T1. Ankaret för T2–T4 fastställs senast 2027-10-01 (Q-12).
    - Ingen DMC. Du granskar skador varje vecka (Q-13).
    - Inga incitament. Användbarhet undersöks via intervjuer. Ingen biverkningsenkät (Q-31, Q-32).
    - Svenska är ett behörighetskrav, med motivering i protokollet.
    - Armkoderna lämnas till statistikern vid T1-låsningen (Q-34).
    - Fokusgruppen får en egen ansökan (Q-01).
    - Crossover: ett uppskov till ett datum med tak. Avslut sker bara genom klinikerns beslut.
    - Födelseårskontroll i RCT:n från G4 (Q-10, RSK-18).
    - Ingen jour på kvällstid. En morgonkontroll varje dag och ett larm. Missade utskick blir avvikelser (Q-23).
    - Checklistveckorna granskas vid varje återkopplingstillfälle, utan särskild veckomarkering.
    - Pilottexten nämner att telefonnumret kontrolleras i hashad form vid senare rekrytering.
    - Bris 116 111 läggs till i ungdomstexten.

    *Rek: ja till alla.*
19. **Fakta:**
    - (a) Intyg Klara som pdf.
    - (b) Vem tar fram randomiseringslistan, och var är statistikern och listframtagaren anställda (Q-11, JF-22)?
    - (c) Krisnumren 112, 1177 och 90101 har kontrollerats på varje tjänsts egen sida.
    - (d) Sommartakt och eventuell julipaus, senast 2027-10-01 (Q-35).
    - (e) Vem verifierar de källor som signerade dokument, deltagartexter och registerposter vilar på? Bland dem finns etikprövningslagen 18 § i båda lydelserna, SoL 19 kap. 1 §, OSL 10 kap. 27–28 §§ och 40 kap. 7 g § samt brottsbalken 24 kap. 4 §.
    - (f) Budgetrad för annonser, och om studien behöver en andel 16–17-åringar (frågan går till statistikern).
    - (g) Ägarens relation till Klara och jävsdeklarationerna. Ska systembeskrivningen därefter nämna relationen?
20. **Afa (brev E, JF-13):** Skickar du brev E i januari, med hela avvikelsetabellen och meningen om AI-stödd utveckling bifogade? Brevet frågar också om:
    - omfördelning;
    - slutrapportens datum och form;
    - förlängning;
    - resultatredovisning;
    - vem som företräder mottagaren.

    *Rek: ja.*

## B. Forskningshuvudmannens behöriga företrädare (med dataskyddsombudet rådfrågat), jurister, registrator och stödfunktioner

21. **Mallar och incidentfrist:** Vi använder era mallar för PUB-avtal, DPIA, registerförteckning, forskningspersonsinformation och datahanteringsplan. Biträdet underrättar er inom en timme från att en namngiven operatör misstänker en incident, och skriftligt inom 8 timmar eller kortare om ert PUB-avtal säger det. Ett avbrott över en timme räknas som en incident. Vilken frist anger ert PUB-avtal? *Rek: ja.*
22. **Vård eller forskning (JF-01) och rättsutlåtanden:** Personalsidans krav i HSLF-FS 2016:40 4 kap. 2–3 och 9–10 §§ byggs in oavsett svar. Frågan gäller därför bara deltagarsidan:
    - Är återkoppling och granskning hälso- och sjukvård?
    - Krävs inloggning med flerfaktorsautentisering?
    - Ska något journalföras, och vem är vårdgivare?

    Svara skriftligt före början av mars 2027. Beställer ni något rättsutlåtande? *Rek: bara om JF-01:s kärna, och bara om er juridiska funktion avböjer eller svarar ”vård”. De övriga JF-frågorna lämnar beställningen när deras registerposter bekräftats.*
23. **Ändamål (JF-23, Q-41):** Kopiera formuleringen från era egna internetbehandlingsstudier. Finns ingen, används ”genomförande av insatsen” och ”deltagarsäkerhet” som egna ändamål, med grund i art. 6.1 e och 9.2 g (dataskyddslagen 3 kap. 3 § första stycket 3). Har skyldigheten att göra orosanmälan företräde genom dataskyddslagen 1 kap. 6 §? *Rek: ja till båda. Beslutas tillsammans med fråga 22.*
24. **Orosanmälan (JF-04):** Vilka i studiepersonalen omfattas av anmälningsplikten i SoL 19 kap. 1 §, och bryter plikten forskningssekretessen även för uppgifter som bara finns i forskningsdata? *Rek: Region/SLSO: alla (p. 1); KI: er egen bedömning enligt p. 21. Skriftligt svar före G3.*
25. **Utkontraktering (JF-02):** Er bedömning enligt OSL 10 kap. 2 a § skrivs som ett avsnitt i DPIA:n, med eSams checklista. Driften och biträdets personal omfattas, och backupleverantören ser bara krypterade data. För 46elks gäller 10 kap. 2 a §, med 10 kap. 2 § som alternativ. Ni anger vem som får köra de kommandon som dekrypterar uppgifter. *Rek: ja.*
26. **Företrädare och delegation (JF-15 c):**
    - Vem undertecknar i Ethix, PUB-avtal, DPIA och gallringsbeslut, och enligt vilken delegation?
    - Får PI bedöma om en ändringsansökan behövs, enligt en protokollförd delegation?
    - Vilken författning anger er forskningsuppgift (art. 6.3)?
    - Godtar ni avsiktsförklaringen och MDR-promemorian genom en mening ovanför underskriften i Ethix, med båda kontrollsummorna?

    *Rek: samma behöriga företrädare som för etikansökningar; ja till resten.*
27. **Radering, register och upphandling:**
    - En begäran om radering diarieförs, och ni beslutar i varje fall. Radering sker bara med både ert beslut och ett gallringsbeslut, genom överskrivning.
    - Registrator (Q-38): projektet är ett ärende, och systemets liggare är registret. Alla handlingstyper registreras, utan undantag för handlingar av ringa betydelse. Ett sms anses inkommet när det når leverantören. Det offentliga utdraget röjer inte deltagande.
    - LOU: om Klara inte får någon ersättning av något slag (pengar, kostnader som går via Klara eller rättigheter) finns inget kontrakt. Finns någon ersättning sker en direktupphandling.

    *Rek: ja.*
28. **Försäkring (JF-11):** Patientförsäkringen förutsätts inte gälla. Omfattas forskningspersoner som inte är patienter, även 16–17-åringar som deltar på distans? Täcker skyddet återkoppling, säkerhetskontakt och hänvisning, i båda delstudierna? *Skriftligt svar krävs; tystnad räcker inte.*
29. **Säkerhet och tillgänglighet:**
    - Krävs hanterade enheter för personalens inloggning?
    - Var lagras dekrypterade exporter?
    - Vilken länk har ert formulär för tillgänglighetsbrister, och vilket är myndighetens exakta namn?
    - Godtas egen granskning?

    *Rek: ingen IP-spärr; exporter i er forskningslagring; ja till egen granskning.*
30. **Säkerhetskopior (Q-17 a):** Låsperioden är 90 dagar i compliance-läge. Radering och gallring får verkan när låset löper ut, och varje återställning tillämpar förstörelseregistret igen. *Rek: ja.*
31. **Verkställande av gallring (Q-17 e):** Operatören verkställer inom fem arbetsdagar efter ett beslut som två personer godkänt. Resultatet visas för er i systemet, och avvikelsen från ARK 2026/112 regel 6 anges i samrådet. *Rek: ja.*
32. **Nycklar (Q-26):** Ingen extern nyckeltjänst (KMS/HSM). Att nycklarna finns på samma värd som data anges som en begränsning i DPIA:n. Backupnyckeln förvaras utanför värden. *Rek: ja.*
33. **Påminnelser till dem som svarat (om PI väljer B i fråga 10):** Är utskicken förenliga med uppgiftsminimering? *Rek: ja.*
34. **Telefonnummer före T1 (RSK-18):** Numret kontrolleras inte före T1, om 46elks bekräftar att ett nummer inte delas ut igen förrän efter en längre tid än glappet mellan kontakterna. *Rek: ja.*
35. **E-legitimation (MCFFS 2026:11 4 kap. 18 §):** Deltagarna loggar in med personliga länkar, utan e-legitimation. Behovsbedömningen står i systembeskrivningen. *Rek: ja.*
36. **46elks (JF-16):**
    - 46elks är biträde för all behandling i studien och personuppgiftsansvarig bara för trafikuppgifter enligt LEK.
    - Undertecknar 46elks inte villkor enligt art. 28 byts leverantör, helst till er egen tjänst. Att låta 46elks vara enbart operatör kräver ert uttryckliga beslut, eftersom det vilar på en mildare tolkning.
    - Metadata om utgående sms sparas hos 46elks i 14 dagar.
    - Inkommande sms raderas hos 46elks efter lagring, när arkivgrunden är beslutad.

    *Rek: ja.*
37. **Nummer och domän (Q-24):** Klara registrerar studiens nummer och domän och behåller dem i minst fem år. Sms som kommer in efter avslutet tas med i gallringsframställan vid G4. *Rek: ja.*
38. **Tillgänglighet vid G3 (WCAG 3.3.4 och 2.2.1):** Formulären behåller sitt flöde, och tillgänglighetsredogörelsen anger att personalen rättar svar. Länkar som gäller kortare tid än 20 timmar anges i redogörelsen. *Rek: ja.*
39. **Personaluppgifter i projektets dokument:** Nya dokument anger roller i stället för namn. Ska de namn som redan finns i kodförrådet, och som GitHub och AI-verktyget behandlar, tas upp i registerförteckningen? *Rek: ja.*
40. **Om annonser körs (JF-10):** Delar ni personuppgiftsansvaret med annonsplattformen när målgruppen väljs, och godtar ni plattformens tillägg om gemensamt ansvar? Informationstexten anger att plattformen ser klicket; PI och Etikprövningsmyndigheten godkänner texten.

## C. Arkiv (om Regionens arkivregler gäller): arkivansvarig, Regionarkivet via samråd

41. **Tillämplighet:** Gäller Regionarkivets regler om en myndighet inom Region Stockholm bara deltar eller förvaltar medel? *Rek: ja, tills ni skriftligen svarar nej.*
42. **Ledtid (Q-37):** Hur lång tid tar samrådet? Produktionen har inga personalkonton eller andra handlingar före tillstyrkan. *Ring redan i december.*
43. **Utlån (JF-17):** Är biträdets drift teknisk lagring för myndighetens räkning och inte utlån enligt RS 2019-0549 §2.8–2.9? Vi redovisar båda läsningarna. *Rek: ja (teknisk lagring).*
44. **Samtycken (SQ-05, JF-21 d):** Vi planerar en PDF/A per deltagare när samtycket lämnas, och posten i systemet är originalet. Räcker det att skapa dokumentet vid exporten? Räcker postens id och kedjans ankare som bevis, utan avancerad underskrift? *Rek: dokumentet skapas vid samtycket; ja till att kedjan och ankarna räcker.*
45. **Format (SQ-02, SQ-03):** CSV med lodstreck som avgränsare och UTF-8-text. Koderna anges i klartext, med kodbok. Leveransspecifikationen bifogas. *Rek: ja.*
46. **Första gallringsframställan:**
    - Raderna A, B, C, F, G, J och L lämnas nu, eftersom J och L verkar redan under studien.
    - Rad H behåller säkerhetskopiorna.
    - Rad G gäller tekniska loggar i 12 månader, längre medan en incident utreds.
    - Personer som avböjer (SQ-19): ska de bevaras som en kodad post per person under Samtycken, eller räcker kodade räkningar?

    *Rek: ja till raderna; för avböjda räcker kodade räkningar, Etikprövningsmyndighetens linje. Svara nej om arkivreglerna kräver en post per person.*
47. **Projektdokument (rad 28):** Plan, matris och playbook räknas som projektplaner. Avgör om grindöversikterna, kontrollistan och underlaget för registret för designunderlag är arbetsmaterial eller rapporter. *Rek: ja till projektplaner; resten som rapporter som bevaras.*
48. **Vid G4:** Följande tas upp i avvecklingssamrådet:
    - radering efter överlämnande (JF-19 e);
    - definitionen av projektavslut (SQ-17);
    - identitetsuppgifter i bevarat material (SQ-18);
    - pilotens arkivering (SQ-12);
    - förvaringen av arkivpaketet (Q-39).

## D. Klara Psykiatri

49. **Drift:**
    - Vilken VPS-leverantör används (PUB-avtal, ISO 27001)?
    - Säkerhetskopiorna läggs hos en annan leverantör i ett svenskt datacenter, som skriftligen bekräftar Object Lock i compliance-läge.
    - Vem är drifttekniker och ersättare? Minst en av dem är inte ägaren, och ingen av dem har en roll i studien eller vården.
    - Bekräftar förvaltaren skriftligen senast 2027-01-31?

    *Rek: ja.*
50. **46elks och ersättning:** Vilka villkor gäller ert 46elks-konto? Fakturerar Klara huvudmannen något, även kostnader som går vidare? *Rek: brev A skickas från Klara; ingen ersättning av något slag.*

**Skickas utan möte:**
- **Brev A till 46elks**, svar senast 2027-01-15. Det frågar om:
  - biträdesvillkor enligt art. 28;
  - radering av inkommande sms via API eller kontrollpanel, och hur snabbt;
  - nummerportering, pris och incidentfrist;
  - om historikens lagringstid kan ställas in;
  - loggar per användare;
  - ankomsttid i mottagningsanropet;
  - spärr av inkommande sms efter avslut;
  - hur en blockering syns i leveransrapporten;
  - hur länge ett nummer vilar innan det delas ut igen.
- **En fråga till KI IT** om SMS Connect kan användas för studien.

## Antaganden enligt strängare tolkning

Var och en blir en post i registret med grunden ”strängare tolkning vald genom utformningen”. Den roll som anges bekräftar posten före produktion. Vill ni ha mindre, skrivs en ny post som ersätter den gamla.

**Behörig företrädare (dataskydd, sekretess, säkerhet, upphandling):**
- Personaluppgifter i systemet redovisas i registerförteckningen, i biträdets förteckning och i DPIA:n, och personalen får information enligt art. 13.
- Biträdesbilagan kräver åtkomst bara från Sverige eller EU och undertecknade tystnadsförbindelser. Sekretessbedömningen görs om när operatörerna byts.
- Ingen med produktionsåtkomst har en roll i studien eller vården. Ett test kontrollerar det.
- Biträdet lämnar utdrag för en begäran enligt TF eller OSL inom en arbetsdag.
- Akuta åtgärder grundas bara på undantaget för vitalt intresse. Rådet att kontakta företagshälsovården räknas som en åtgärd.
- Varje uppgiftslämnande dokumenteras med en fast uppgiftsmängd per grund.
- Telefonnumret visas bara efter en loggad visningsåtgärd.
- Systemet byggs enligt hela MCFFS 2026:11 4 kap., med de allmänna råden, som om det vore samhällskritiskt.
- Varje allmänt råd i 4 kap. 1–4 §§ tas in i biträdesbilagan och i bedömningen av leverantörskedjan.
- Säkerhetskopior lagras i ett svenskt datacenter hos en andra leverantör.
- 46elks loggar per användare granskas varje kvartal.
- Den första återställningsövningen med verkliga data görs inom 30 dagar efter den första posten.
- Varje produktionsvärd har filintegritetsövervakning, blockering av angrepp och granskningsloggar.
- Skydd mot skadlig kod finns på värdarna. Det larmar bara och raderar inget själv.
- Ingen roll enligt LEK ersätter ett avtal enligt art. 28 för lagrade inkommande sms.
- Ett blockerat sms räknas som ej levererat och skickas aldrig om.
- 46elks antas omfattas av LEK:s lagring av trafikuppgifter, och DPIA:n anger det.
- Alla sidor, även personalens webb, omfattas av DOS-lagen. Ett steg hos en tredje part bedöms enligt 11 §.
- Tillgänglighetsredogörelsen på länkdomänen anger bara myndigheten och domänen, utan ord som röjer studiens ämne.
- Sidorna byggs mot båda versionerna av EN 301 549 (WCAG 2.2 AA och HTML-validering).
- Tillgänglighetsredogörelsen dateras om vid varje driftsättning och granskas helt en gång om året.
- Deltagarens personliga mål lagras krypterat som ett svar och visas genom en egen avkrypteringsväg.
- All ersättning gör avtalet med Klara till ett kontrakt enligt LOU, även kostnader som går via Klara och rättigheter.
- Varje personuppgiftsansvarig får ett eget PUB-avtal.
- Patientförsäkringen förutsätts inte gälla i någon situation i studien.
- Den som har band till Klara eller ägaren deklarerar dem och fattar inga beslut om Klara.
- Testmiljön innehåller inga verkliga personers uppgifter: den använder testsimkort och aliaskonton, och IP-adresser i loggarna avkortas.

**Behörig företrädare och PI:**
- En återkallelse återställs bara om deltagaren själv säger att den inte var hens.
- Anmälningsskyldigheten är personlig. Ingen tredje part får veta att en anmälan gjorts, och inga frivilliga anmälningar görs från forskningsdata.
- Utan samtycke lämnas uppgifter bara vid lagstadgad skyldighet eller nödrätt, och bara de nödvändigaste, oavsett huvudman.
- Företagshälsovården får inga uppgifter. Deltagaren får bara rådet att själv ta kontakt.
- Sms som kommer in efter att deltagaren lämnat studien lagras, granskas och arkiveras, men tas inte med i forskningsdata.
- Kravet på svenska motiveras i protokollet.
- Betalda annonser riktas bara till 18–25 år.
- Annonserna följer en egen checklista: ålder och ort, inga hälsosegment, inga pixlar och ingen politisk avsändare.
- Grindkriterier som vilar på lag förs aldrig vidare till en senare grind.
- Tystnad stänger aldrig en fråga och bekräftar aldrig en post.
- Biträdet underrättar er om en incident inom en timme från misstanke och skriftligt inom 8 timmar.
- Rätten till begränsning (art. 18) gäller fullt ut, också medan en invändning prövas.

**Behörig företrädare och arkivansvarig:**
- Radering sker genom överskrivning och förs in i ett förstörelseregister.
- HSLF-FS 2016:40 4 kap. 2–3 och 9–10 §§ gäller för personalen oavsett svaret på JF-01: behovs- och riskanalys, loggkontroll och loggar som sparas i minst fem år.
- Poster om orosanmälan märks som hemliga i det begränsade säkerhetsuttaget.
- Varje återställning tillämpar förstörelseregistret igen, och protokollet anger när den sista kopian och nyckeln förstördes.
- Rad H i gallringsframställan behåller säkerhetskopiorna.
- Biträdets tekniska loggar är myndighetens handlingar. Förstörelseprotokollets innehåll bestäms nu, och protokollet bevaras.
- Raderna B och C verkställs under studien, när fristen har löpt ut.
- Riktlinjens §2.8–2.9 tas in i biträdesavtalet som villkor för behandlingen.
- Inga studiehandlingar lämnas till en annan myndighet. Behövs det ändå krävs sekretessprövning, arkivkontroll med samråd och ett överföringsavtal som bevaras.
- Pilotens poster tas bort ur databasen bara enligt rad K, efter valideringen vid G5.
- En PDF/A per deltagare skapas när samtycket lämnas.
- Instrumentlicenserna ska täcka arkivexemplaret och kopian i kodförrådet efter G7.
- Säkerhetstester körs automatiskt varje månad från G3 till G7, och en granskning görs vid G6.

**Arkivansvarig:**
- Raderna J och L lämnas i den första gallringsframställan.
- All radering hos biträdet är gallring och kräver ett tillstyrkt beslut.
- De godkända texterna arkiveras när en release godkänns.
- Varje ändring av lagringssätt som inte beskrivits i förväg kräver samråd.
- Koder lämnas i klartext med kodbok.
- Produktionen innehåller inga handlingar, inte heller personalkonton, före tillstyrkan.
- Informationsredovisningen uppdateras vid varje ändring som berör den.
- Bevarandestrategin anges redan vid införandet.
- Deltagarsidorna i varje release sparas som webbarkiv (WARC 1.1 eller WACZ).
- En aktuell schemabeskrivning tas fram vid varje databasändring.
- Regionens arkivregler gäller från projektstart tills arkivklausulen är undertecknad.
- Regionens arkivregler gäller om någon regionmyndighet är namngiven huvudman, tills Regionarkivet skriftligen säger annat. Detta är ett ägarbeslut.
- Arkivkontrollen görs vid ändringar även när KI är arkivansvarig.

**Registrator:**
- Alla handlingstyper registreras. En handling räknas som upprättad när 46elks tar emot den, och det offentliga utdraget röjer inte deltagande.
- Ett sms räknas som inkommet när det når leverantören.

**PI:**
- Etikprövningslagens 18 § i 2027 års lydelse tillämpas på alla samtycken.
- Etikgodkännandet anses förfalla två år efter beslutsdagen. Systemet stoppar då rekryteringen.
- Frasbanken är fryst och granskat innehåll i releasen.
- Afa informeras om varje avvikelse från ansökan.
- Systembeskrivningen anger att koden skrivits med AI-stöd under utvecklarens granskning.
- Formalia i bedömningen av ändringsansökan tolkas snävt.

**Utfärdaren av avsiktsförklaringen tillsammans med PI (MDR):**
- MDR-promemorian anger hur kategorierna på ansökans s. 2 valdes.
- Texter i projektets namn kontrolleras mot avsett ändamål innan de publiceras.
- Varje ändring av en funktionsrad i avsiktsförklaringen får en bedömning av om ändringsansökan behövs.
- Systemet räknar inte ut någon behörighetssumma.

## Antaganden som vilar på mildare praxis — kräver ert beslut

Här är den strängare tolkningen inte liten, så standardvalet vilar på en mildare läsning. Varje rad blir en post, eller ett protokollfört beslut, som den angivna rollen bekräftar. Den behöriga företrädaren är alltid med.

- Ingen nedladdningsbar kopia av samtycket (fråga 17). Bekräftas av PI och behörig företrädare.
- Ingen kontroll av telefonnumret före T1 (fråga 34). Bekräftas av behörig företrädare.
- Påminnelser även till dem som svarat, alternativ B (fråga 33). Bekräftas av behörig företrädare.
- Nycklarna finns på samma värd som data, och operatören når dem (fråga 32). Beslutas av PUA i DPIA:n.
- Operatören verkställer gallring, trots att ARK 2026/112 regel 6 säger ”bör” (fråga 31). Beslutas av PUA.
- Låsperioden för säkerhetskopior är 90 dagar, med bara ägarens egna system som praxis (fråga 30). Beslutas av PUA.
- Ingen e-legitimation för deltagare (fråga 35). Beslutas av PUA.
- Deltagarsidorna saknar inloggning tills JF-01 är besvarad (fråga 22). Beslutas av behörig företrädare.
- Två mildare läsningar av WCAG: formulärsvar rättas av personalen, och korta länktider beror på undantaget för nödvändiga tidsgränser (fråga 38). Beslutas av behörig företrädare.
- GCP och extern monitor tillämpas inte (fråga 16). Beslutas av PI för huvudmannen.
- Klara registrerar nummer och domän, med bara ägarens egna system som praxis (fråga 37). Beslutas av PUA eller Klara.
- Projektavslut 2030-01-01 (fråga 14). Beslutas av PI och PUA.
- 46elks som enbart operatör om villkor enligt art. 28 vägras (fråga 36). Kräver uttryckligt beslut av behörig företrädare.
- Driften räknas som teknisk lagring och inte som utlån (fråga 43). Regionarkivet svarar.
- Kedjan och ankarna räcker som bevis utan avancerad underskrift (fråga 44). Arkivansvarig svarar.
- Ingen andra sms-leverantör under avtal. Frågan tas upp om 46elks vägrar eller vid långa avbrott.
- Ingen separat leverans av pilotens arkiv före G5 (fråga 48). Regionarkivet svarar.
- Ingen strukturerad riskbedömning per telefon för alla som samtyckt (fråga 6). Beslutas av PI.
- Ingen adress samlas in för larm till 112. Kräver PI:s godkännande.

**Om registret.** Varje antagande ovan blir en post i registret för designunderlag. Den roll som anges bekräftar posten före produktion: behörig företrädare, arkivansvarig, registrator, PI för etikfrågor eller utfärdaren tillsammans med PI för MDR, men inte dataskyddsombudet. Bekräftelsen görs gärna samlat per registerversion vid en grind. Tystnad räknas inte som bekräftelse. Ni kan när som helst begära mindre eller mer, och det blir då en ny post. Inget i bladet är ett rättsutlåtande, ett godkännande eller ett beslut.


## readmeMd

# README — design simplification analysis, 2026-12-10

**What this is.** This folder, `docs/evidence/2026-12-10-design-simplification-analysis/`, holds the design simplification analysis for the study system of Afa Försäkring Dnr 20260248.

The owner asked for a thorough analysis before anything is cut, covering every field that affects the design. The analysis then had to follow three owner directions of 2026-12-10:

- **Practice and budget:** "needless debate of regulations need to be avoided. Perhaps answers can be found by looking at what is being done already."
- **Stricter reading by design:** "we should always, in these instances, default to the stricter interpretation of the relevant regulatory framework."
- **Document the design basis:** "so that any inquiry post design can be adequately answered."

**This is analysis only.**
- No file in `/home/user/study-core`, `/home/user/egenvard` or `/home/user/journalsystem` was changed by it.
- No VER was set, no approval, gate or signature was recorded, and no decision was taken.
- `docs/gates.json` and `docs/regulatory/rdr-01-status.json` are unchanged.
- Every proposal must be applied by the owner through the plan's own change control.
- Every "closed" question is a proposal. Under `docs/regulatory/design-basis-method.md` it becomes a `proposed` register entry, which the owner may adopt for development and CI only. The controller-side role for each framework confirms the entry before production. Silence is not confirmation.
- Proposals that touch a CLAUDE.md non-negotiable are marked "owner decision needed".

## How it was made

**Run 1** (workflow `wf_49e893ec-6e7`):
1. **Practice dossiers.** Two agents wrote them:
   - internal practice: the approved application, Egenvård, journalsystem and the huvudman rules on file;
   - external practice: authority guidance, published comparable trials and public web pages.
2. **Per field, F01–F11:**
   - an analyst classified every plan item that touches the field;
   - a challenger tested that classification through two lenses: risk, and simplify;
   - a reconciler checked the objections against the files on disk and wrote the final field table.
3. **Synthesis.** It wrote a report, a question sheet for the PI and a README. These are kept unchanged in `stages/2-synthesis-before-rule/`.
4. **Completeness check.** It had started when the owner gave the stricter-reading direction, and the run was stopped there. The critic's partial files are in `work/critic-work-stopped/`.

**Run 2** (workflow `design-analysis-stricter-reading`, `wf_f7f5616d-2bf`):
1. **Stricter-reading pass**, one agent per field. Each re-examined every row and every JF sub-question assigned to its field against the direction. Where a run-1 closure rested on a lenient reading, the pass tested whether the stricter reading could be adopted instead.
2. **Verifier**, one per field. Each tried to refute the pass, checked it against the primary texts on file, and wrote the final verified table with a verification log (145 changed or corrected decisions in all).
3. **Synthesis.** This edition of `report.md`, `frågor-till-PI.md` and this README.
4. **Completeness critic and gap fill.** They check that every JF-01…JF-23 sub-question and every Q-01…Q-41 is accounted for, and correct the documents in place.

**The method update.** While run 2 was running, the owner asked that the whole approach be documented, so that any later inquiry can be answered. Two documents were written, reviewed adversarially and revised in that time (commits e00b30b, de8255d, aa27670):

- `docs/regulatory/design-basis-method.md` v0.2, which sets out:
  - the decision order: settled; practice no less strict; stricter reading; robust design; lenient practice put to the controller; ask;
  - the five criteria (§4);
  - the reserved decisions (§5);
  - who confirms, by framework (§6);
  - the production gate (§7).
- `docs/regulatory/design-basis-register.md` v0.2. It has no entry yet.

Run 2's verifiers, synthesis and completeness stages apply method v0.2. Its stricter-reading pass agents worked from the earlier working criteria recorded in `docs/progress.md`, and the verifiers corrected them where the method differs. The main differences:
- practice needs a filed level 1–3 source;
- participant and prospect text is reserved;
- roles, contracts and the controller's own processing decisions are reserved;
- erasure against archive retention, and logging against minimisation, are conflict pairs;
- the confirming role is never the DPO.

## Layout

- **`report.md`** (final). Sections (a)–(l):
  - (a) the answer to the owner;
  - (b) counts, with the JF table;
  - (c) robust designs;
  - (d) the assumptions register;
  - (e) what remains;
  - (f) the cut and simplify list;
  - (g) what must stay;
  - (h) gaps;
  - (i) cross-field conflicts;
  - (j) order of work;
  - (k) stricter reading by design;
  - (l) draft register entries, grouped by confirming role.
- **`frågor-till-PI.md`** (final). The question sheet in Swedish for one meeting. It also has two sections listing the stricter readings proposed and the lenient practices that need the controller's decision.
- **`README.md`** (this file).
- **`ARCHIVE.md`.** How the agent results were kept, and what was left out.
- **`fields-strict/`.** The verified run-2 table for each field, rendered by the orchestrator. Each has its items, its JF sub-questions, effort, notes and verification log.
- **`stages/`.** Snapshots of files as they stood after each stage:
  - `1-after-fields/`: the run-1 practice dossiers and the eleven reconciler field reports;
  - `2-synthesis-before-rule/`: the pre-direction report, question sheet and README;
  - the run-2 snapshots added by the orchestrator.
- **`agents/`.** Every agent result of both runs, verbatim, as JSON and rendered Markdown, numbered in start order. `agents/index.md` lists them.
- **`work/`.** The agents' working files that are results (item tables, challenge logs, render scripts), and the stopped critic's partial files.

## Vocabulary

**Proposals:**
- **keep:** leave as planned.
- **simplify:** keep the purpose, with smaller scope.
- **assume-default:** adopt existing practice and record it.
- **robust-design:** a design that works under every plausible answer.
- **stricter-default:** the owner's direction applies; the stricter reading is adopted by design and recorded as an assumption that can be relaxed later.
- **confirm-fact:** one person confirms it in one e-mail.
- **huvudman-decision:** a decision for the forskningshuvudman or the controller, with a recommended default.
- **legal-opinion:** needs a lawyer, and the reason is stated.
- **cut:** remove.
- **defer:** postpone, with a gate and a trigger.

**Register basis.** The register uses four bases:
- `practice`: assume-default backed by a filed level 1–3 source;
- `stricter-reading`: stricter-default;
- `robust-design`;
- `practice-lenient`: a lenient practice put to the controller.

## Limits

- Effort figures are analyst judgements, not measurements. Plan on the low end and expect ±50 % on single items.
- Web facts in the field tables are dated search snippets unless a filed copy is cited.
- Some hosts were unreachable from the sessions: www.riksdagen.se and certification.enisa.europa.eu in run 2, and in run 1 46elks.com, staff.ki.se, medarbetare.ki.se, clinicaltrials.gov, jmir.org, neqscale.com and iterapi.se.
- Counts after de-duplication involve judgement where two fields analysed the same plan item. The merges are listed in `report.md` §(i).
- Nothing here is legal advice, an approval or a decision. No therapeutic or efficacy claims are made.


## counts

### rowsRun2

642

### rowsRun1

641

### byProposalRun2

#### keep

177

#### simplify

163

#### assume-default

23

#### robust-design

45

#### confirm-fact

39

#### huvudman-decision

39

#### legal-opinion

1

#### cut

31

#### defer

43

#### stricter-default

81

### byProposalRun1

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

### rowsWithStricterDecision

82

### rowsNeedingNoNewQuestion

563

### verifierChangedDecisions

145

### proposedRegisterEntries

#### total

119

#### stricterReading

77

#### robustDesign

32

#### practice

9

#### practiceLenient

1

#### byGroup

##### A_authorisedRepresentative

36

##### B_authorisedRepresentativeAndPI

28

##### C_authorisedRepresentativeAndArkivansvarig

19

##### D_arkivansvarig

15

##### E_registrator

2

##### F_PI

11

##### G_issuerWithPI

8

### entriesPerConfirmingRole

#### authorisedRepresentative

86

#### PI

51

#### PIconditional

1

#### arkivansvarig

35

#### issuerWithPI

9

#### registrator

3

#### ownerOwnNonNegotiable

2

### jfSubQuestions

#### total

153

#### run1Closed

90

#### run1Open

63

#### closedRun1BasisKept

31

#### closedByStricterDefault

58

#### closedOtherRun2

3

#### open

61

#### rebasedOnStricter

37

#### reopened

22

#### openedToClosed

22

#### openByRoute

##### legalOpinion

4

##### decision

28

##### confirmFact

26

##### adsConditional

3

#### jfFullyClosedRun1

8

#### jfFullyClosedRun2

4

#### jfFullyClosedRun2Ids

- JF-09
- JF-12
- JF-18
- JF-22

### qRows

#### run1

##### decision

8

##### fact

12

##### closed

21

#### run2

##### decision

14

##### fact

10

##### proposedClosedStricter

6

##### proposedClosedOther

11

### deduplicated

#### run1

##### legalOpinion

1

##### huvudmanDecisions

15

##### confirmFacts

36

##### ownerDecisions

8

##### assumptions

47

##### robustDesigns

40

#### run2

##### legalOpinion

1

##### huvudmanDecisions

27

##### confirmFacts

39

##### ownerDecisions

10

##### ownerDecisionsWithdrawn

2

### lenientReversed

#### total

53

#### toStricter

41

#### toRobust

7

#### reopened

5

### lenientStillRelied

22

### effortPD

#### addedOneOff

25-32

#### addedRecurring

0.6-1.25 over 2027-2029 plus about 3 h/year scans

#### avoidedLegalDpoAnalysis

15-24

#### savingVsPlanRun1

230-360

#### savingVsPlanRun2

215-355

### questionSheetItems

50

## notes

Read-only synthesis. I wrote no file, set no VER, approval, gate or signature field, and fetched no web page.

**Inputs read:**
- the pre-direction report, question sheet and README in `stages/2-synthesis-before-rule/`;
- `ARCHIVE.md`;
- design-basis-method v0.2 (§1–§10) and design-basis-register v0.2;
- the `docs/progress.md` directions;
- the G0 pack §7 (who answers each Q row);
- `frågor-till-juridisk-bedömning.md`: I counted the sub-questions with a script, 153 in all (JF-02 has 12 because of (i)–(iv));
- REQ-DAT-016, Q-17 and SQ-05;
- the eleven verified run-2 tables, from the task input.

**How I counted.**
- Proposal counts per field are the verifier's newProposal values, counted by hand from the task input. They give 642 rows (F08 added one). 82 rows carry a stricter decision: F05's MK-26 row is labelled simplify but decided by the stricter reading.
- JF status was built per sub-question from each field's jfSubQuestions, with the cross-field conflicts resolved below.
- Register entries: 119 after merging duplicates.
  - The WARC capture appears in F03, F07 and F09.
  - The AI disclosure appears in F10 and F11.
  - The incident notice combines F02, F07 and F10.
  - JF-22 appears in F03 and F06.
  - JF-13 appears in two F10 rows.
  - The JF-06 umbrella row is split into JF-06 d, h and j.
  - JF-12 a and the staff web are one entry.

**Cross-field conflicts I resolved (each is a recommendation; report §(i)):**
1. **JF-21 / Q-17(d) PDF/A.** F01's stricter default (PDF/A at consent) is adopted over F03's not-minor view. REQ-DAT-016 already plans the renderer, and the point of no return is the first consent. The fallback is F11's: build as written, rendering at export.
2. **JF-04 h and JF-23 c.** These stay open with Q-41, per F01: it is a conflict pair and a report cannot be undone. F04's orosanmälan ground-table row therefore becomes the recommended default, not an adopted reading.
3. **JF-18 b.** F08's date rule is adopted as stricter. The provider_created_at column stays on run 1's robust design, per F03.
4. **OSL 40 kap. 7 g §.** F01's filter covers the analysis packages; F04's marking covers the restricted safety export.
5. **JF-22 a and JF-19 d.** F06's versions are adopted.
6. **Q-24.** F08 is followed: a decision, with Klara as the default.
7. **Backups.** F07 is followed: a Swedish data centre.
8. **REQ-GOV-011.** Default-off flags, per method §7.
9. **law_version.** F01 is followed.

**Judgement calls a critic should check:**
- JF-01 c was counted open: the location of the note is a huvudman decision.
- JF-21 d was counted open: whether anchors suffice without AdES. F03 had closed it.
- JF-13 a was counted closed by robust design, in its own column.
- JF-02 (ii) and d were counted closed by statute or the prop.
- The run-1 baseline of 90 closed sub-questions is my reconstruction from each sub-question's run1Status.
- Q-row classification after run 2:
  - Q-10, Q-17, Q-18, Q-24, Q-26 and Q-40 moved to decisions;
  - Q-03 moved to facts;
  - Q-15, Q-21, Q-25, Q-27, Q-37 and Q-38 were proposed closed by stricter-default.
- The huvudman decisions rose from 15 to 27, and the confirm-facts from 36 to 39.
- The 53 reversals are deduplicated from the verifiers' reversesLenient flags.
- Effort added (≈25–32 PD) sums the fields' effortAddedPD, takes JF-21 against run 1 and removes overlaps. Effort avoided (≈15–24 PD) sums the fields' effortAvoidedPD, excluding what run 1 had already counted.

**Owner decisions.** Ten remain: OD-0 (adopt the method), OD-1 to OD-5, OD-8, and OD-9 to OD-11. OD-6 and OD-7 are withdrawn.

**New gaps** are listed in report §(h). One of them: checkReqDbrGate (`tests/lib/basis.ts` line 612) reads the REQ status set by hand, so a derived status (OD-1) would leave the production gate inert unless the gate reads the derived status too.

**Files:**
- Inputs: `/home/user/study-core/docs/evidence/2026-12-10-design-simplification-analysis/stages/2-synthesis-before-rule/report.md`, `/home/user/study-core/docs/regulatory/design-basis-method.md`, `/home/user/study-core/docs/regulatory/design-basis-register.md`, `/home/user/study-core/docs/governance/frågor-till-juridisk-bedömning.md`, `/home/user/study-core/docs/governance/g0-beslutsunderlag.md`.
- Targets the orchestrator writes: `/home/user/study-core/docs/evidence/2026-12-10-design-simplification-analysis/report.md`, `.../frågor-till-PI.md` and `.../README.md`.
