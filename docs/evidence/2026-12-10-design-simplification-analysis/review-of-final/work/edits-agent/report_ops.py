import re
from lib import Doc


def build_report():
    R = Doc('report.md')
    s = R.sub

    # ---- intro
    s(16, '(Q-03, Q-21, Q-23, Q-28)', '(Q-03, Q-04, Q-21, Q-22, Q-23, Q-24, Q-26; for Q-28 the owner only drafts)', 'C-20')
    s(19, 'not DBR numbers.', 'not DBR numbers. Run-1 assumptions in §d are numbered RA1–RA47. G0–G7 always mean gates; MD1–MD8 are the MDR entries.', ['C-05', 'C-06'])

    # ---- (a)
    s(23, '(178 keep, 162 simplify, 67 stricter-default, 59 robust-design, 43 defer, 31 cut, 21 assume-default); about 79 of these still carry a residual question (decision keep-question-*), routed to §e.',
      '(178 keep, 162 simplify, 67 stricter-default, 60 robust-design, 42 defer, 31 cut, 21 assume-default); 92 of these still carry a residual question (decision keep-question-*: 45 robust-design, 25 defer, 13 simplify, 7 keep, 2 cut), routed to §e.', ['C-01', 'C-03'])
    s(24, '62 stricter readings, 48 robust designs, 9 practice defaults', '56 stricter readings, 53 robust designs, 10 practice defaults', ['M-03', 'M-04', 'M-05', 'M-08', 'M-15', 'M-23', 'M-24', 'N-04', 'C-14'])
    s(24, '31 to a stricter reading, 15 to a robust design, 7 reopened for a named role', '29 to a stricter reading, 16 to a robust design, 8 reopened for a named role', ['M-24', 'N-04'])
    s(25, 'authorised representative 91, PI 51 (+1 conditional), arkivansvarig 38, IPS issuer with the PI 9, registrator 3',
      'authorised representative 92, PI 52, arkivansvarig 39, IPS issuer with the PI 8, registrator 3', ['M-03', 'M-04', 'M-10', 'M-23', 'C-14', 'N-13', 'S-04'])
    R.setline(26, '4. **JF sub-questions.** JF-01…JF-23 hold 153. 69 are proposed closed by an entry: 17 on their run-1 basis, 38 by a stricter reading, 14 by a robust design. 13 rest on statute or an approval and close at step 1 once VER-signed or approved. 71 stay open: 7 go to a lawyer (the narrowed JF-01 core: a, b, e, h, plus f\'s journalhandling limb; and JF-17 a–c under G0 criterion 16), 43 are decisions with a recommended default, 12 are facts, 9 arise only under a trigger. JF-09 would close entirely once its entries are confirmed, and JF-12 too if OD-12 chooses A26 (if not, a\'s staff part goes to the AR as a step-5 decision); JF-05 needs VER, the approvals and confirmation of F1–F5 and A1.',
              ['M-05', 'M-08', 'M-17', 'M-20', 'N-04', 'N-21', 'C-07', 'C-15', 'S-02', 'S-03', 'S-04', 'S-08', 'S-18'], expect='4. **JF sub-questions.**')
    s(27, '21 need a decision (run 1: 8), 11 are one-line facts (run 1: 12), 9 are proposed closed (run 1: 21), 2 of them by stricter-default. Seven are partly closed',
      '23 need a decision (run 1: 8), 10 are one-line facts (run 1: 12), 8 are proposed closed (run 1: 21), 2 of them by stricter-default. Four are partly closed', ['C-13', 'N-06', 'M-09'])
    s(28, 'Art. 18 in full 1–1.5;', 'Art. 18 in full 1–1.5 (robust, owner choice);', 'N-04')
    s(32, 'Eleven owner decisions remain (§f); OD-0 adopts the method, OD-12 (new) chooses five robust designs',
      'Twelve owner decisions remain (§f); OD-0 adopts the method, OD-12 (new) chooses seven robust designs', ['N-03', 'N-04', 'M-08'])

    # ---- (b) counts
    R.setline(42, '| F03 | 8 | 8 | 1 | 9 | 1 | 6 | 0 | 1 | 8 | 12 | 54 |', 'C-01', expect='| F03 | 8 | 8 | 1 | 8 |')
    R.setline(51, '| **Total** | **178** | **162** | **21** | **60** | **39** | **42** | **1** | **31** | **42** | **67** | **643** |', 'C-01', expect='| **Total** | **178**')
    s(60, '| 1 (JF-01 core, §e3) |', '| 2 (JF-01 core; JF-17 a–c, §e3) |', 'S-03')
    s(61, '| 34 (§e1) |', '| 36 (§e1) |', ['M-04', 'M-24'])
    s(63, '119 entries: 62 stricter-reading, 48 robust-design, 9 practice, 0 practice-lenient', '119 entries: 56 stricter-reading, 53 robust-design, 10 practice, 0 practice-lenient', ['M-03', 'M-04', 'M-05', 'M-08', 'M-15', 'M-23', 'M-24', 'N-04', 'C-14'])
    s(64, '| 11 (§f) |', '| 12 (§f) |', 'N-03')
    R.setline(70, '| Decision needed | 8 | 23: Q-02, Q-05, Q-07, Q-08 (via JF-01), Q-10, Q-12 ((1) anchor, (3) T1b and estimand; PI and statistician by 2027-10-01; (2) is fact 6), Q-14 (values), Q-17 (a, b, e; d via SQ-05), Q-18, Q-21 (licence, chain, jäv decider; H33), Q-22, Q-24, Q-26, Q-27 (a, b), Q-29, Q-30, Q-31, Q-32, Q-34 (PI and statistician by G4), Q-36, Q-38, Q-40, Q-41 (via JF-23) |',
              ['C-13', 'N-06', 'M-09'], expect='| Decision needed | 8 | 21:')
    R.setline(71, '| One-line fact | 12 | 10: Q-03, Q-04, Q-09, Q-11, Q-16, Q-19, Q-20, Q-23, Q-35, Q-37 (lead time) |', 'C-13', expect='| One-line fact | 12 | 11:')
    R.setline(73, '| Proposed closed by default, robust design, defer, cut or keep | 21 | 6: Q-01, Q-06, Q-13, Q-28, Q-33, Q-39 |', 'N-06', expect='| Proposed closed by default, robust design')
    R.setline(75, '**Partly closed** (counted above by their open part): Q-17 (c) (D5); Q-23 response level (B27b; operators fact 35); Q-27 annex content and processor runbook (A15, B27a, B27b; the PUA\'s own assessment and DPA figure H32); Q-37 setup and storage-change triggers (D4, D6; lead time fact 27). Q-12 (1), (3) and Q-14 are not closed: ProtocolConfig (R2) only makes the build independent of the PI\'s values, which stay open (H31; WCAG 2.2.1 reliance H23). Q-21 is not closed in part: A35 records the jäv reading only; the decider, licence and chain are H33\'s (owner–Klara relation fact 14; PI\'s disclosure decision, sheet 19 g).',
              ['C-13', 'M-04', 'M-09'], expect='**Partly closed**')
    s(77, 'to decision: Q-10, Q-14, Q-18, Q-21, Q-24, Q-26, Q-27, Q-31, Q-32, Q-36, Q-38, Q-40 (closed or fact in run 1)',
      'to decision: Q-10, Q-12, Q-14, Q-18, Q-21, Q-24, Q-26, Q-27, Q-31, Q-32, Q-34, Q-36, Q-38, Q-40 (closed or fact in run 1)', ['C-13', 'N-06'])
    s(83, 'Of run 1\'s 90 closures: 19 keep their basis with an entry, 31 are re-based on a stricter reading and 6 on a robust design, 10 now rest on step 1, 24 are reopened.',
      'Of run 1\'s 90 closures: 17 keep their basis with an entry, 28 are re-based on a stricter reading and 8 on a robust design, 9 now rest on step 1, 28 are reopened.', ['M-17', 'S-02', 'M-05', 'M-08', 'N-04', 'S-04', 'S-08'])

    # JF table rows
    R.setline(87, '| JF-01 | Journal duty | 8 | 1 | 0 | 1 | 0 | 6 | Legal opinion on a, b, e, h and f\'s journalhandling limb, after a PI precedent check. f staff side C6 (robust, OD-12). c H12; d H6. g A8. |', 'M-08', expect='| JF-01 | Journal duty |')
    R.setline(89, '| JF-03 | Disclosure on referral | 7 | 1 | 2 | 0 | 0 | 4 | e, f stricter (B11, A10). c A11. a: adults and form step 1 (OSL 12:2); 16–17 limb open for the AR (OSL 12:3 with FB 6:11). b decision (H29, with its recommended default). d, g H3. |', ['S-04', 'C-04'], expect='| JF-03 |')
    R.setline(90, '| JF-04 | Orosanmälan | 8 | 1 | 1 | 0 | 3 | 3 | d stricter (B6b; the personal-duty part rests on practice, B6a). g entry (B5). a, c by VER, with fact 17; e by SoL 3 kap. 1 § (barn = under 18) with 19 kap. 1 §, once VER-signed. b fact 17. f PI text. h mandatory part H3. |', ['M-17', 'M-23'], expect='| JF-04 |')
    R.setline(92, '| JF-06 | GDPR basis etc. | 10 | 3 | 1 | 1 | 1 | 4 | h stricter (B3); d robust (B28, OD-12). c, f, g entry (B29). i Art. 20(3) once VER-signed. a, b controller\'s provision (B21); e per request (C1); j PI text (B22). |', 'N-04', expect='| JF-06 |')
    R.setline(93, '| JF-07 | Archive law | 7 | 2 | 2 | 0 | 0 | 3 | a, f stricter (C11). e, g entries (C19, A6). d: format limb step 1 under a Region huvudman once ARK 2026/92 §6.3–6.4 is VER-signed (fact 30 for SQ-02, SQ-03); which archive authority stays with Q-02 (H1); which records are preserved and acceptance of the package go to the samråd (BG-plan, gallringsframställan); a key deposit is a PUA decision only if the PUA wants a dump (conditional). b, c Regionarkivet and huvudman (H34). |', 'S-08', expect='| JF-07 |')
    s(95, '| Closed. a, e (A14); d (B27);', '| Proposed closed (all sub-questions; open until confirmed). a, e (A14); d (B27a);', ['M-20', 'N-21', 'M-04'])
    R.setline(98, '| JF-12 | DOS-lagen | 5 | 0 | 4 | 1 | 0 | 0 | Proposed closed (all sub-questions; open until confirmed), if OD-12 chooses A26. b, c, d, e (A27, A28, B14). a robust: participant pages (A28) plus staff web (A26, OD-12); if A26 is declined, a\'s staff part goes to the AR (step 5). |', ['M-20', 'N-21', 'C-07'], expect='| JF-12 |')
    s(99, '| b stricter, a robust (F9). c–e facts. |', '| b stricter (F9), a robust (F12). c–e facts. |', 'C-14')
    s(103, 'a–c fact 28; d only if utlån.', 'a–c legal opinion under G0 criterion 16 (Regionarkivet\'s view asked in the samråd as context); d only if utlån.', 'S-03')
    R.setline(108, '| JF-22 | Transfers | 4 | 1 | 2 | 0 | 0 | 1 | a, d (C14); c (B8). b conditional (only if the huvudman changes after data exist; plan default: no change): moving originals Region→KI needs avhändande by regionfullmäktige decision (arkivlagen 15 §; RS 2019-0549 §2.9; RDR-18 pt 13), plus samråd (RS §2.1); KI→Region needs a statute, a föreskrift or a regeringsbeslut (arkivlagen 12 §); a copy disclosure after secrecy review avoids both. |', ['S-02', 'M-20', 'N-21'], expect='| JF-22 |')
    R.setline(109, '| JF-23 | DSL 4:3 | 6 | 0 | 0 | 0 | 0 | 6 | d (F02 SOP line: advice to contact FHV treated as an åtgärd; effective only with H3). a–f H3. |', 'M-05', expect='| JF-23 |')
    R.setline(110, '| **Total** | | **153** | **17** | **38** | **14** | **13** | **71** | Open: legal 7, decisions 43, facts 12, conditional 9 |', ['M-05', 'M-08', 'M-17', 'N-04', 'S-02', 'S-03', 'S-04', 'S-08'], expect='| **Total** | | **153**')
    R.setline(112, 'Facts (12): JF-04 b; JF-11 b, c, e; JF-13 c, d, e; JF-15 c; JF-20 c; JF-21 b, c, d. Conditional (9): JF-02 f, JF-08 b, JF-10 c, d, g, JF-16 c, JF-17 d, JF-21 e, JF-22 b. Legal (7): JF-01 a, b, e, h; JF-17 a, b, c. JF-01 f is counted closed for its staff side (C6); its journalhandling limb is part of the legal opinion (§e3).',
              ['S-03', 'S-02', 'C-15'], expect='Facts (15):')

    # ---- (c)
    s(116, 'R1–R40 from run 1 and R41–R54 from run 2, with status after the gap fill.', 'R1–R40 from run 1, R41–R54 from run 2 and R55–R57 from the gap fill, with status after the gap fill.', 'C-24')
    s(133, '| Stricter, HSLF-FS 4:2–3 too (C6) |', '| Robust by owner choice (OD-12), HSLF-FS 4:2–3 too (C6) |', 'M-08')
    s(139, 'Kept (G5, G8)', 'Kept (MD5, MD8)', 'C-06')
    s(140, 'Kept (G6)', 'Kept (MD6)', 'C-06')
    s(160, '(G7)', '(MD7)', 'C-06')
    s(165, 'C16 (criterion 1: Regionarkivet decides the form)', 'C16 (cost and dependency; owner choice)', 'S-06')
    s(165, 'A26, C18, F11, G2 (method §4 criterion 3). A26, C16, C18, F11 and G2 cost', 'A26, C18, F11, MD2 (method §4 criterion 3). A26, C16, C18, F11 and MD2 cost', 'C-06')

    # ---- (d)
    s(167, '## (d) Run-1 assumptions and what happened to each', '## (d) Run-1 assumptions and what happened to each\n\nRA numbers are run-1 assumption numbers; labels in the right column (A…, B…, H…) are §l entries and §e decisions.', 'C-05')
    for ln in range(171, 218):
        m = re.match(r'^\| A(\d+) \|', R.line(ln))
        assert m, ln
        s(ln, '| A%s |' % m.group(1), '| RA%s |' % m.group(1), 'C-05')
    s(174, '| Stricter (B6); coded row robust (B5) |', '| Practice (B6a); no third party told stricter (B6b); coded row robust (B5) |', 'M-23')
    s(187, '| Reversed (A2) |', '| Decision (H35; A2 default) |', 'M-24')
    s(192, '| Acute stricter (A9); orosanmälan row H3 |', '| Acute ground table as H3 default; orosanmälan row H3 |', 'M-05')
    s(193, '| Step 1 once VER-signed; scope per ground stricter (A10) |', '| Step 1 once VER-signed for adults and form; 16–17 limb open for the AR; scope per ground stricter (A10) |', 'S-04')
    s(194, '| Acute stricter (A9); non-acute cannot-consent case to AR and PI (H29, B10 default) |', '| Acute ground table as H3 default; non-acute cannot-consent case to AR and PI (H29, with its recommended default) |', ['M-05', 'C-04'])
    s(200, '| Q-34 default |', '| Proposed default for Q-34; departs from the plan\'s default (final lock); PI and statistician decide by G4 |', 'N-06')
    s(202, '| Stricter runbook (B27); DPA figure H32 |', '| Stricter runbook (B27a); annex clauses robust (B27b); DPA figure H32 |', 'M-04')

    # ---- (e1)
    s(221, '### (e1) Huvudman and controller decisions (34)', '### (e1) Huvudman and controller decisions (36)', ['M-04', 'M-24'])
    s(225, 'Afa not a controller once J-12 is filed', 'Afa not a controller if the grant conditions (J-12), once filed, give Afa no say over purposes and means', 'S-10')
    s(227, '| H3 | Q-41; JF-23 a, b, c, e, f; JF-03 d, g; JF-04 h |', '| H3 | Q-41; JF-23 a–f; JF-03 d, g; JF-04 h |', 'M-05')
    s(227, 'route C triggers JF-01 care branch |', 'route C triggers JF-01 care branch; acute measures only under the 4 kap. 3 § vital-interest exception; 6(1)(d)/9(2)(c) only where the participant cannot consent; 9(2)(j) not relied on for safety measures (ground table in the handbook) |', 'M-05')
    s(230, 'ISI-only cut-offs: no computed sum (G4), hand sum with second check near the cut-off.',
      'ISI-only cut-offs: F-16 not built (the IPS F-16 edit by the issuer with the PI under T19), hand sum with an in-session second check: a second delegated person sums independently from the same raw data before the decision is recorded; no sum, distance to the cut-off or record of the check is kept (≈1–2 min per review).', ['M-03', 'N-05'])
    R.setline(233, '| H9 | Q-30 | Withdrawal keywords | No footer and no PAUS keyword; STOPP always recognised; pause via the self-service page or staff (RDR-15; F08); alt. STOPP+PAUS footer in one GSM-7 segment (the plan\'s default) | PI; EPM | G2 |', 'N-07', expect='| H9 | Q-30 |')
    R.setline(234, '| H10 | RDR-09 | Reminders | Option B. B replaces RDR-09\'s decision (“Not built. Automated reminder jobs”) and F-13\'s re-send rule, so it needs a revised RDR-09 and a new IPS F-row (scheduled reminders fixed at activation, tier plan), written by a human (T19) and approved by the issuer with the PI in IPS v1.0. After IPS v1.0, IPS §5 applies (Kritisk-Studie). If B, the AR decides Art. 5(1)(c) | PI; IPS issuer with the PI (MDR); AR (Art. 5(1)(c)) | Before IPS v1.0 |', 'N-01', expect='| H10 | RDR-09 |')
    R.setline(236, '| H12 | RDR-11; JF-01 c | Safety-call note | The clinician\'s vårdgivare\'s journal if the clinician acts as its staff (never the participant\'s employer); else a brief note in the forskningshuvudman\'s safety file outside the system (archive check in the CHG) | Forskningshuvudman | Before G3 |', 'N-08', expect='| H12 | RDR-11; JF-01 c |')
    s(238, 'T1 on signal only once 46elks', 'T1 on signal only (signal = a 46elks non-delivery receipt or a participant-reported change, seen by staff; no system flag from inbound content; does not detect recycled numbers) once 46elks', 'N-14')
    R.setline(251, '| H27 | G0 criteria 3, 16 | Opinions ordered, with the proposed amendment of plan §6 G0 row, G0 criteria 3 and 16 and JF list §5 (a recorded AR decision not to order, per sub-question) | JF-01 core and JF-17 a–c; conditionally JF-04 b, JF-23, JF-16 c, JF-10 c | AR | G0 |', ['S-01', 'M-02', 'S-03'], expect='| H27 | G0 criteria 3, 16 |')
    s(253, 'one code list (B10). Narrower than OSL 25:13: secrecy weighs over the care need in that case |',
      'one code list. For data under research secrecy (OSL 24:8) there is no care-need secrecy breaker (10 kap. 27 § does not apply to 24:8). OSL 25:12–13 lift only health-care secrecy at a health-care authority, so they could matter only if JF-01 finds care data at a Region health-care authority that 24:8 does not also cover (OSL 7 kap. 3 §) |', ['C-04', 'S-05'])
    s(257, '| Template licence by G3; chain settled at G0 |', '| Template licence by G3; chain settled at G0; a non-tied decider for Klara matters, named in the roles instrument |', 'M-09')
    s(258, 'decliners as coded counts.', 'decliners as in row A (coded per-person record) unless the arkivansvarig and PI decide counts only under T13.', 'S-07')
    R.insert_after(258, '| H35 | Staff data (A2) | Staff data in the study system | Recorded as the controller\'s own processing (accounts, MFA, capabilities, audit rows; purpose: security and accountability) in the Art. 30 input, the processor\'s Art. 30(2) record and the DPIA input; a staff Art. 13 paragraph in the onboarding SOP (A2 default) | AR | Before staff accounts in production (G3) |', 'M-24')
    R.insert_after(258, '| H36 | GDPR Art. 34 | Whether and how participants are told of a breach | admin_notice (F-08) as the route: one admin_notice per affected participant, each sent by a named clinician\'s own click, never batched or scheduled; wording by the PI, approved by EPM. A batched or system-sent breach notice needs a new RDR and IPS row first (T3, T7) | AR (Art. 34); PI (text) | Before the G2 texts |', ['M-04', 'N-15'])

    # ---- (e2)
    s(262, '12 named verifier for load-bearing sources incl. every source a gate-relied entry cites: EPL 18 § both wordings, SFS 2026:1229 points 2–3, SoL 19:1, OSL 10:27–28 and 40:7 g §, BrB 24:4 (not on file; to be filed), C-427/24 paras 23 and 26–28;',
      '12 named verifier for load-bearing sources: every source a step-1 closure in §b rests on (OSL 24:8, lag 2020:914, prop. 2022/23:97, OSL 12:2–3, GDPR Art. 20(3), ARK 2026/92 §6.3–6.4, TF 2 kap. 13 § st. 2, SoL 3 kap. 1 § and 19:1, OSL 10:28, EPL 18 § in both wordings, SFS 2026:1229 points 2–3) and every source cited by an entry that a gate relies on (method §6; REQ-DOC-005), listed per entry in the register; also OSL 10:27 and 40:7 g §, BrB 24:4 (not on file; to be filed), C-427/24 paras 23 and 26–28; FL 16 § and KL 6 kap. 28 § (A35) and lag (2019:504) (F9), not on file: file each with SHA-256 and an SRC ID before the G0 batch; patientskadelagen (A34), not on file: file before the batch that confirms A34; LOU 1:15, 3:17, 5:3 (A32), on file: VER before G0; C-367/19 stays support only;',
      ['S-09', 'M-07', 'M-17'])
    s(266, '28 utlån or technical storage (JF-17 a–c);', '28 Regionarkivet\'s view on utlån (JF-17), asked in the samråd as context for the opinion;', 'S-03')
    s(266, '33 at G4 JF-19 e, JF-20 d, e, SQ-12, Q-39.', '33 at G4 SQ-12, Q-39. The conflicts JF-19 e (AR with Regionarkivet), JF-20 d (the authority; PI and PUA record the default) and JF-20 e (Regionarkivet, SQ-18) are decisions at G4 (§b).', 'C-09')

    # ---- (e3)
    s(272, '### (e3) Legal opinion (1)', '### (e3) Legal opinions (2)', 'S-03')
    R.insert_after(274, '\n**JF-17 a–c (utlån).** Ordered under G0 criterion 16 (plan G3: “Utlån opinion received”); Regionarkivet\'s view is asked in the samråd as context (fact 28). RS 2019-0549 §2.8 defines utlån as handing the handling of records to a private actor under contract for a time; an utlån to a private actor needs regionfullmäktige\'s decision before the first study record at the processor. No filed practice supports the plan\'s working assumption of technical storage.', 'S-03')

    # ---- (f)
    R.setline(280, '| 1 | 22 of 23 JF out of the paid order (JF-17 a–c now ordered too, §e3) | ≈25–50, conditional on the amendment (not recomputed for JF-17) | Under the current G0 criteria 3 and 16 a sub-question leaves the order only when a confirmed entry closes it. H27 (order only the JF-01 core and JF-17 a–c) also needs a recorded amendment of plan §6 G0 row, G0 pack criteria 3 and 16 and the JF list §5, so that sub-questions settled at step 1 or routed to an H decision or a fact also leave the order by the AR\'s recorded H27 decision. Without that amendment, JF-02 (i)–(iv), c; JF-03 a, b, d, g; JF-04 a–c, h; JF-18 a–e and JF-23 a–c, e, f are still ordered, possibly from the huvudman\'s own legal function |', ['S-01', 'M-02', 'S-03'], expect='| 1 | 22 of 23 JF')
    s(282, 'annex deadline (B27)', 'annex deadline (B27b)', 'M-04')
    s(299, 'Plus G1', 'Plus MD1', 'C-06')
    s(308, '| A9, A10; H29 |', '| A10; H3, H29 |', 'M-05')
    s(314, '| G8 |', '| MD8 |', 'C-06')
    s(317, 'Not built if cut-offs ISI-only (G4); else PI decides (H6)', 'Not built if cut-offs ISI-only (H6 default); else PI decides (H6)', ['M-03', 'C-06'])
    s(319, '| ≈2–3 + 5–10 | H10 |', '| ≈2–3 + 5–10 | H10; only once the revised RDR-09 and the IPS v1.0 row are approved |', 'N-01')
    s(333, 'Robust (G7)', 'Robust (MD7)', 'C-06')
    R.setline(340, '| 61 | Token-open audit row (T12: removes an audit write; reverses REQ-AUD-002 and do-not-repeat BL-09) | ≈1 if adopted, not counted in the saving | OD-13 |', 'N-03', expect='| 61 | Token-open audit row |')
    s(347, '(G2)', '(MD2)', 'C-06')
    s(360, '**Owner decisions (11):**', '**Owner decisions (12):**', 'N-03')
    s(361, 'with the ≈3 PD threshold.', 'with the ≈3 PD threshold and “negligible recurring effort” = automated or at most about one hour of human time a year, with no fee (§k).', 'M-08')
    R.setline(363, '- **OD-2:** adopt for the build the reading of the archive-rules non-negotiable (D12). Adoption for the build only; the arkivansvarig confirms, citing Regionarkivet\'s answer (fact 26) where there is one; a later relaxation is a superseding entry confirmed by the arkivansvarig (method §6, §7).', 'M-11', expect='- **OD-2:**')
    s(371, 'choose the robust designs A26, C16, C18, F11 and G2,', 'choose the robust designs A26, B28, C6, C16, C18, F11 and MD2,', ['N-04', 'M-08', 'C-06'])
    R.insert_after(371, '- **OD-13:** whether token-page opens leave the hash-chained audit and stay only in sched.token_open (cut 61). This is a T12 stop condition and needs a REQ-AUD-002 change; default: keep the row.', 'N-03')

    # ---- (g)
    s(380, '(G3)', '(MD3)', 'C-06')

    # ---- (h)
    s(402, 'staff data (A2); Art. 34 via admin_notice (B27);', 'staff data (H35); Art. 34 via admin_notice, one clinician click per participant (H36);', ['M-24', 'M-04', 'N-15'])
    s(402, 'outage response (B27)', 'outage response (B27a, B27b)', 'M-04')

    # ---- (i)
    R.setline(426, '3. **Reminders.** Option B, which replaces RDR-09\'s no-automated-reminder decision and F-13: revised RDR-09, new IPS row (issuer with the PI), and the AR\'s Art. 5(1)(c) decision (H10).', 'N-01', expect='3. **Reminders.**')
    s(429, 'F11\'s objection holds: which form is accepted for an electronically signed consent is Regionarkivet\'s decision under ARK 2026/92 (SQ-05), so criterion 1 fails. F03\'s cost point also holds: rendering in the worker adds one direct runtime dependency to that app\'s budget of about 25 (plan §7; WP01-T05), with veraPDF in CI only. Resolution: C16 is a robust design. The REQ-DAT-016 renderer is built with a consent-time trigger behind a default-off flag; SQ-05 is answered before G3; with no answer the record is rendered at export as planned.',
      'SQ-05 asks how ARK 2026/92 §3.2 (PDF/A for e-signed records to be preserved; conversion recommended inside the signing service) applies to a click consent. That is interpretive, so criterion 1 holds; C16 is a robust design because of cost and the extra runtime dependency (criterion 3; OD-12). The renderer is built with a consent-time trigger behind a default-off flag. Before the first production consent (C16\'s point of no return), the arkivansvarig and the AR decide in writing, on Regionarkivet\'s answer if it has come; the recommended default is the consent-time trigger on. Silence never selects export-time rendering (B26).', 'S-06')
    s(429, '(≈3 against run 1)', '(≈2–3 against run 1)', 'C-18')
    s(446, 'B27 runbook;', 'B27a runbook; B27b annex clauses;', 'M-04')
    s(453, '**G4 “file” date (2027-11-01):** Q-12 anchor, Q-16, B15, F-26, randomisation plan, crossover hold.', '**G4 “file” date (2027-11-01):** Q-16, B15, F-26, randomisation plan, crossover hold; Q-12 anchor by 2027-10-01 (G4 entry).', 'C-19')
    s(454, 'F-14 wording (G8), keyword list (G5), checklist at slots (G7), STOPP confirmation, F-16 per H6 (G4).', 'F-14 wording (MD8), keyword list (MD5), checklist at slots (MD7), STOPP confirmation, F-16 per H6.', ['C-06', 'M-03'])
    s(456, 'Resolution: G4 conditional;', 'Resolution: H6 decides; “F-16 not built” is H6\'s recommended default, not an entry;', ['M-03', 'C-06'])
    R.setline(458, '35. **JF-03 b (F04 vs safety).** Fixing necessity_other to BrB 24:4 reflects that OSL offers no care-need exception for research-secret data in the non-acute cannot-consent case. Resolution: acute table as H3\'s default; the non-acute case to the AR and PI (H29), its recommended default.', ['S-05', 'M-05', 'C-04'], expect='35. **JF-03 b')
    s(459, '(A3, A7, A15, A33, C13)', '(A3, A7, A15, A33, B27b, C13)', 'M-04')

    # ---- (j)
    s(465, 'letter E after F9.', 'letter E only after F9, F10 and F12 are confirmed (at once, method §7).', ['M-01', 'C-14'])
    R.setline(467, '**2. Owner decisions.** OD-1, OD-2, OD-3, OD-5, OD-8, OD-9, OD-10, OD-12, OD-13 before the baseline; OD-4 in the key-custody ADR (≤2027-02-19) with A31; OD-11 before new documents.', ['C-23', 'N-03'], expect='**2. Owner decisions.**')
    R.setline(469, '**3. Baseline change set before G0 (2027-01-31).** Opinion order (H27), with the amendment of plan §6 G0 row, G0 criteria 3 and 16 and JF list §5 to accept a recorded H27 decision not to order; VER rule; watch list; G0 core and law flag; cuts; archive-checked CHG; 10-item samråd request; tag. G0 batch: D11, D12, D13, A32, A35, B26, F9, F10 (its sentence travels in letter E), F12, and H28 at PU-10. A35 and F9 are confirmed at G0 only once their sources are filed and VER-signed; otherwise they, and letter E, wait.', ['M-01', 'M-02', 'S-01', 'M-07', 'C-14'], expect='**3. Baseline change set')
    s(473, 'G2 batch: B2, B21, B22, B23, C1, C3, C19, F10, G6.', 'G2 batch: B1, B2, B5, B12, B21, B22, B23, B24, B28, C1, C3, C19, MD6.', ['M-01', 'C-11', 'N-20', 'N-04', 'C-06'])
    s(475, 'G3 batch before the first production record: C16, D6, E1, E2 (with H28), C4, C5, B12, C2, A16, A36; H14 before the first pilot T1 invite.',
      'G3 batch before the first production record: C16, D6, E1, E2 (with H28), C4, C5, C2, A16, A36, B4, D1, D4, D7, D8, D10, C10, C12. Before the DPA signature (G3 at the latest; at once if it is signed earlier): A3, A15, A33, B27b, C13. Before the first pilot T1 invite: H14 with B20 and B13.', ['M-01', 'C-11', 'N-20', 'M-25', 'M-04'])
    s(477, 'G4 batch.', 'G4 batch: B15, B16, B17; C14 before the first transfer; C17 before the pilot archive delivery (G5).', 'M-01')
    s(479, 'archive delivery only after D9, C8, C11, D2, A6 confirmed', 'archive delivery only after D3, D9, C8, C11, D2, A6 confirmed', 'M-01')

    # ---- (k)
    s(489, '### Closed by stricter-default: 62 entries; 41 JF sub-questions', '### Closed by stricter-default: 56 entries; 38 JF sub-questions', ['M-03', 'M-05', 'M-08', 'M-15', 'M-24', 'N-04'])
    R.setline(495, '| B6b | JF-04 d, h | No third party told; no voluntary report (the personal duty rests on practice, B6a) | SOP | 0.1 | JF-04 d; h voluntary part |', 'M-23', expect='| B6 | JF-04 d, h |')
    R.delete(497, 'N-04', expect='| B28 | JF-06 d; Art. 18 |')
    R.delete(498, 'M-24', expect='| A2 | Staff data |')
    R.setline(499, '| B27a | JF-09 d | Processor awareness counts; 1-h threshold; threats count | Runbook 1 h / 8 h / 1-h outage; summary generated from patch log | 0.35–0.45 | JF-09 d |', 'M-04', expect='| B27 | JF-09 d; Q-23 |')
    R.delete(513, 'M-05', expect='| A9 | JF-23 d |')
    R.setline(515, '| B11 | JF-03 e | Participant only advised to contact FHV; nothing sent to FHV | None | 0 | JF-03 e |', 'N-17', expect='| B11 | JF-03 e |')
    R.delete(518, 'M-08', expect='| C6 | REQ-AUD-003 |')
    s(519, '| G1 | MK-26 |', '| MD1 | MK-26 |', 'C-06')
    s(520, '| G3 | IPS §5 |', '| MD3 | IPS §5 |', 'C-06')
    R.delete(521, 'M-03', expect='| G4 | F-16 |')
    s(524, '| In scope; 4:3 duty to assess |', '| In scope; MCFFS 2026:11 4 kap. 3 § duty to assess certification |', 'S-14')
    R.delete(533, 'M-15', expect='| A25 | RDR-21 pt 8 |')
    R.setline(547, '| F9 | JF-13 b | Every departure reported | Letter E | 0.25 | JF-13 b (a robust, F12) |', 'C-14', expect='| F9 | JF-13 b |')
    R.setline(548, '| A35 | JF-08 e (jäv reading) | Tied persons declare and take no huvudman decision on Klara | Non-tied decider named by the forskningshuvudman (H33) | 0.25 | JF-08 e |', 'M-09', expect='| A35 | JF-08 e; Q-21 |')
    R.setline(549, '| F10 | RDR-22 pt 6 | Truthful description | AI-assisted development sentence (the system itself uses no AI, RDR-07) | 0.1 | Q-25 AI part |', 'N-16', expect='| F10 | RDR-22 pt 6 |')
    R.insert_after(554, '\nMoved out of this list in the review: A25 is a robust design (its DPIA line holds whatever 46elks answers to letter A; RDR-21 pt 8 G3 evidence becomes “46elks LEK status confirmed, or the DPIA records assumed LEK retention”, a plan change for the owner; the AR confirms the sentence as input to the controller\'s DPIA). B28 and C6 are robust designs chosen under OD-12. A2 (now H35), A9 (now H3\'s default) and MD4 (now H6\'s default) are withdrawn as entries.', ['M-15', 'N-04', 'M-08', 'M-24', 'M-05', 'M-03'])
    s(563, '| 4 | JF-06 d | “gäller dock inte” | B28 | 1–1.5 | Stricter |', '| 4 | JF-06 d | “gäller dock inte” | B28 (OD-12) | 1–1.5 | Robust |', 'N-04')
    s(569, '| B27 runbook; DPA figure H32 |', '| B27a runbook; B27b clauses; DPA figure H32 |', 'M-04')
    R.setline(570, '| 11 | Staff data | Employers\' records | H35 (A2 default) | 0.25 | Reopened |', 'M-24', expect='| 11 | Staff data |')
    s(582, 'H29 (B10 default)', 'H29 (with its recommended default)', 'C-04')
    s(584, '| G1 |', '| MD1 |', 'C-06')
    s(585, '| G2 (OD-12) |', '| MD2 (OD-12) |', 'C-06')
    s(586, '| Not assessed | G3 |', '| Not assessed | MD3 |', 'C-06')
    s(597, '| 38 | R13 |', '| 38 | Egenvård R13 ctrl 1; RDR-21 pt 8 (R36) |', 'C-12')
    s(615, '31 stricter, 15 robust, 7 reopened.', '29 stricter, 16 robust, 8 reopened.', ['N-04', 'M-24'])
    s(617, '### Lenient assumptions still relied on', '### Lenient defaults still relied on (step-6 decisions; a step-5 entry only for the staff web if OD-12 declines A26)', ['M-06', 'N-09'])
    s(622, '| PI; EPM (H15) |', '| PI; EPM (H15); AR for the security side (H22) |', 'M-06')
    R.setline(625, '| REQ-ASM-009, pilot | No birth-year check in the pilot (T0, T1 only; F-26 covers RCT T2–T4 from rct-1.0) | ≈3 dev PD and a participant step, only if the pilot adds T2–T4 | PI (Q-12(2), G2); AR (Art. 5(1)(f), 32) |', ['N-22', 'M-06'], expect='| REQ-ASM-009, pilot |')
    s(628, '| Deferred |', '| PUA, biträdet (G0 §7); AR decides the lenient reading |', 'M-06')
    R.setline(632, '| JF-17 | Technical storage (plan working assumption; no filed practice) | Authority hosting ≫3 PD | Legal opinion (G0 crit. 16; G3), then AR and arkivansvarig; if utlån, regionfullmäktige decision before the first study record at the processor |', 'S-03', expect='| JF-17 | Technical storage |')
    R.setline(634, '| SQ-19 | Plan: coded per-person declined-consent record under Samtycken (row A; REQ-CON-002) | Counts only (EPM FAQ, level 2) would be a T13 change to rows 5 and 7 and row A | Arkivansvarig and PI (H34), before the first prospect |', 'S-07', expect='| SQ-19 |')
    s(650, 'recurring effort: G2, A26, C18, F11 (robust by owner choice) |', 'recurring effort: MD2, A26, C6, C18, F11 (robust by owner choice); C16\'s form (SQ-05; cost and dependency, OD-12) |', ['C-06', 'M-08', 'S-06'])
    s(651, 'JF-17 a–d;', 'JF-17 d;', 'S-03')
    s(651, ' C16\'s form (SQ-05);', '', 'S-06')
    s(660, '| 21 decision, 11 fact, 9 proposed closed (2 stricter); 7 partly closed |', '| 23 decision, 10 fact, 8 proposed closed (2 stricter); 4 partly closed |', ['C-13', 'N-06', 'M-09'])
    s(657, '| 72 proposed closed by entry (19 / 41 / 12), 14 step 1, 67 open |', '| 69 proposed closed by entry (17 / 38 / 14), 13 step 1, 71 open |', ['M-05', 'M-08', 'M-17', 'N-04', 'S-02', 'S-04', 'S-08'])
    R.setline(658, '| JFs proposed closed in full | 8 | 1 (JF-09), 2 if OD-12 chooses A26 (JF-12); JF-05 needs VER, the approvals and confirmation of F1–F5 and A1 |', ['M-20', 'N-21', 'C-07', 'S-02', 'S-18'], expect='| Fully closed JFs |')
    s(659, '| Legal 4; decisions 40; facts 15; conditional 8 |', '| Legal 7; decisions 43; facts 12; conditional 9 |', ['S-03', 'M-05', 'S-02', 'S-04', 'S-08'])
    s(661, '| Huvudman decisions | 15 | 34 |', '| Huvudman decisions | 15 | 36 |', ['M-04', 'M-24'])
    s(663, '| 119 (62 / 48 / 9 / 0) |', '| 119 (56 / 53 / 10 / 0) |', ['M-03', 'M-04', 'M-05', 'M-08', 'M-15', 'M-23', 'M-24', 'N-04', 'C-14'])
    s(664, 'owner-chosen robust designs ≈0.25 PD/yr (A26), ≈3 h/yr (C18), ≈0.5–1 PD over 2027–2029 (G2), any extra ändringsansökan (F11; 2 000 kr, ≤35 days) |',
      'owner-chosen robust designs ≈0.25 PD/yr (A26), ≈2 h/yr (C6), ≈3 h/yr (C18), ≈0.5–1 PD over 2027–2029 (MD2), any extra ändringsansökan (F11; 2 000 kr; normally decided within 35 days, longer in summer and at Christmas) |', ['M-08', 'C-06', 'S-16'])

    # ---- (l)
    s(673, 'An adopted entry\'s Design names at least one REQ row, and that row cites the entry back.',
      'Every non-withdrawn, non-superseded entry, proposed included, has the REQ rows and RDRs in its Design and the plan §15 Q rows in its Question cite it back; an adopted entry names at least one REQ row.', 'M-13')
    s(673, 'mostly REQ-DOC-006 (§14 documents) or REQ-DOC-005 (gate snapshot).',
      'mostly REQ-DOC-006 (§14 documents) or REQ-DOC-005 (gate snapshot). Each such row then waits for every entry citing it (checkReqDbrGate): D4, D7 and D8 go in the G3 batch, or each process-only entry gets its own planned REQ row per document.', 'M-25')
    R.setline(675, '- Cost states “one-off N PD” (a single number; write a range as its upper bound, e.g. “one-off 3 PD (2.5–3)”) and “recurring: negligible” or “recurring: N PD per year”; a stricter-reading entry needs “recurring: negligible” and ≤3 PD. Restate when drafted: C18 “one-off 1.25 PD (1–1.25); recurring: 0.4 PD per year”; MD2 “one-off 0.25 PD; recurring: 0.33 PD per year”; A26 “one-off 3 PD (2.5–3); recurring: 0.25 PD per year”; F11 “one-off 0.5 PD; recurring: N PD per year”, with N estimated from ≈5 min per text plus any ändringsansökan; F8 “one-off 1 PD (run 1); recurring: negligible”; A6 “one-off 1 PD (run 1, 0.5–1); recurring: negligible”; B4 its run-1 one-off figure.\n- Change control names an existing CHG-nnnn or starts “n/a (”: before its CHG exists a proposed entry writes “n/a (CHG opened in the design PR; class …)”.\n- Confirmation needed from lists only “authorised representative”, “arkivansvarig”, “registrator”, “PI”, “issuer”, each with an optional parenthesis, separated by “;” (so “issuer; PI”, “authorised representative (of each controller)”).\n- The cells below are draft shorthand (“Standard”, “Contract”, “AR”, “iss+PI”, ranges); align them with these rules when the entries are drafted.',
              ['C-26', 'M-13'], expect='- Cost states “one-off N PD”')
    R.setline(683, '| AR (GDPR, DSL, OSL/TF, cybersäkerhetslagen, LOU, FL/KL, DOS-lagen, other; Q rows answered by the PUA) | 92 | A (33), B (28), C (24), D4, D6, E (2), MD2, MD8, F1 |', ['M-03', 'M-04', 'M-05', 'M-24', 'M-23', 'S-04', 'C-06'], expect='| AR (GDPR')
    R.setline(684, '| PI (ethics-approval scope; Q rows the PI answers) | 52 | B (28), F (12), MD (7), C1, C3, C17, C19, A27 |', ['M-10', 'M-03', 'M-04', 'M-23', 'C-14', 'C-06'], expect='| PI (ethics-approval')
    R.setline(685, '| ark (Regionarkivet via samråd where plan §13 requires) | 39 | C (24), D (13), E1, E2 |', 'N-13', expect='| ark (Regionarkivet')
    R.setline(686, '| iss+PI (MDR) | 8 | MD (7), B28 |', ['M-03', 'C-06'], expect='| iss+PI (MDR)')
    s(689, 'Answers from Klara and the owner are Q-row facts; the entries resting on them (A4, A35, B27) are confirmed by the PUA\'s AR only.',
      'Q-03 and Q-23 name the PUA beside Klara in G0 §7, so the entries resting on them (A4, B27a, B27b) need the AR. Q-21 names the owner, Klara and the forskningshuvudman, so its jäv decider is the forskningshuvudman\'s (H33), and A35 is confirmed by the forskningshuvudman\'s AR. The method has no rule for answerers who never confirm (owner, Klara); OD-0 can add one.', ['M-09', 'M-04'])

    # group A
    R.delete(696, 'M-24', expect='| A2 | Staff data |')
    s(698, '| A4 | JF-02 h; Q-03 |', '| A4 | JF-02 h |', 'M-16')
    s(701, '| A8 | JF-01 c, d, g |', '| A8 | JF-01 g |', 'M-16')
    R.delete(702, 'M-05', expect='| A9 | JF-23 b acute, d |')
    R.setline(716, '| A25 | LEK | robust | LEK retention assumed | DPIA line (holds whatever 46elks answers to letter A question 8); RDR-21 pt 8 G3 evidence becomes “46elks LEK status confirmed, or the DPIA records assumed LEK retention” (a plan change for the owner) | REQ-DOC-006 | 0.1/n | n/a | AR (the sentence as input to the controller\'s DPIA) | none |', 'M-15', expect='| A25 | LEK |')
    s(718, '| AR (PI if in G2 pack) |', '| AR; PI |', 'M-10')
    R.setline(726, '| A35 | JF-08 e (jäv reading; Q-21 under Revisit if) | stricter | Tied persons declare and take no huvudman decision on Klara | Roles-instrument paragraph; the decider is named by the forskningshuvudman (H33) | REQ-DOC-006 | 0.25/n | n/a | AR (of the forskningshuvudman) | none |', 'M-09', expect='| A35 | JF-08 e; Q-21 |')
    R.insert_after(727, '| B27a | JF-09 d | stricter | Processor runbook 1 h / 8 h / 1-h outage | Runbook | REQ-OPS-008, REQ-OPS-014 | 0.35–0.45/n | Standard | AR | none |', 'M-04')
    R.insert_after(727, '| B27b | Q-27(b); Q-23 response level | robust (contract) | Annex and operator-agreement incident clauses | Annex | REQ-DOC-006 | 0.1/n | Contract | AR (H32) | DPA signature |', 'M-04')

    # group B
    s(733, '| PI; AR | none |', '| PI; AR | G2 submission |', 'N-20')
    s(737, '| B5 | JF-04 a–g |', '| B5 | JF-04 g |', 'M-16')
    s(737, '| first orosanmälan |', '| G2 submission (text); first orosanmälan (coded row) |', 'N-20')
    R.setline(738, '| B6a | JF-04 d (personal duty) | practice | Personal duty (Socialstyrelsen handbook p.26, level 2, on file; strength to be recorded) | SOP | REQ-SAF-009 | 0/n | Kritisk-Studie | AR; PI | none |\n| B6b | JF-04 d (no third party told); JF-04 h voluntary part | stricter | No third party told; no voluntary report from research data | SOP | REQ-SAF-009 | 0.1/n | Kritisk-Studie | AR; PI | none |', 'M-23', expect='| B6 | JF-04 d, h |')
    s(742, '| FHV advice only |', '| Participant only advised to contact FHV; nothing sent to FHV |', 'N-17')
    s(743, '| first pilot consent |', '| G2 submission |', 'N-20')
    s(755, '| B24 | JF-23; Q-41 |', '| B24 | JF-23 (design support; closes no sub-question; Q-41 under Revisit if) |', 'M-16')
    R.delete(758, 'M-04', expect='| B27 | JF-09 d; Q-23 |')
    R.setline(759, '| B28 | JF-06 d | robust (OD-12) | restrict_processing | Scope; tests; Art. 18(3) notice text | REQ-WDR-001, REQ-WDR-008, REQ-DAT-001 | 1–1.5/n | Kritisk; new IPS F-row superseding F-20 (restriction and export exclusion), written by a human under T19 and approved by the issuer with the PI before build; Art. 18(3) notice text by the PI through EPM (Normal before G2, Kritisk-Studie from G2); RDR-15 pt 2 | AR; iss+PI; PI (text) | G2 submission |', 'N-04', expect='| B28 | JF-06 d |')
    R.insert_after(760, '\nB10 is withdrawn: it is not an entry. The label names H29\'s recommended default (only a statutory duty or nödrätt, minimum data, one code list), built in dev and CI only until the AR and PI decide. B27 is split into B27a and B27b (group A); its Art. 34 part is H36. If p.26 of the handbook cannot be rated strong or moderate, B6a folds back into B6b.', ['C-04', 'M-04', 'M-23'])

    # group C
    s(770, '| C5 | R13 |', '| C5 | Egenvård R13 ctrl 1; RDR-21 pt 8 (R36) |', 'C-12')
    s(771, '| C6 | REQ-AUD-003 | stricter | HSLF-FS staff side | REQ-AUD-003, REQ-OPS-009 | 1.0/n |', '| C6 | REQ-AUD-003 | robust (OD-12) | HSLF-FS staff side | REQ-AUD-003, REQ-OPS-009 | 1.0/≈2 h per year |', 'M-08')
    s(772, '| 0/n | RDR-18 pt 11 row 18 |', '| 0/n | T13 if the restricted export enters the archive package (archive check); RDR-18 pt 11 row 18 |', 'M-12')
    s(773, '| Kritisk; RDR-18 pt 11 row 27, row 21 |', '| Kritisk; T13 with the archive check; RDR-18 pt 11 row 27, row 21 |', 'M-12')
    s(774, '| 0/n | RDR-18 pt 11 row 27 |', '| 0/n | T13 with the archive check; RDR-18 pt 11 row 27 |', 'M-12')
    s(776, '| 0.25/n | RDR-18 pt 11 row 26, row 21 |', '| 0.25/n | T13 with the archive check; RDR-18 pt 11 row 26, row 21 |', 'M-12')
    s(781, '| C16 | JF-21 a; Q-17(d) |', '| C16 | JF-21 a (Q-17(d) under Revisit if) |', 'M-16')
    s(785, '| A6 | Q-36; JF-07 g |', '| A6 | JF-07 g (Q-36 under Revisit if) |', 'M-16')
    s(786, '| Kritisk; RDR-18 pt 11 row 27 |', '| Kritisk; T13 (storage method) with the archive check; RDR-18 pt 11 row 27 |', 'M-12')
    s(787, '| Kritisk; RDR-18 pt 11 row 27 |', '| Kritisk; archive check; RDR-18 pt 11 row 27 |', 'M-12')

    # group D
    s(795, '| 0.25/n | RDR-18 pt 11 row 3 |', '| 0.25/n | T13 (archive format) with the archive check; RDR-18 pt 11 row 3 |', 'M-12')
    s(796, '| RDR-18 pt 12; Q-37; JF-22 b |', '| RDR-18 pt 12; Q-37 |', 'S-02')
    s(803, '| Fallback | REQ-DOC-006 |', '| Fallback | REQ-DOC-006 (weak) |', 'C-25')
    R.setline(804, '| D12 | Trigger | stricter | Any named Region huvudman | REQ-DOC-006 (weak) | 0.5/n | OD-2 adoption; RDR-18 pt 11 row 28 (flag); evidence: Regionarkivet\'s written answer (fact 26), when received | ark | first production record |', ['C-25', 'M-11'], expect='| D12 | Trigger |')

    # group E
    R.setline(813, '| E1 | JF-18 f | robust | Ledgers carry OSL 5:2 fields; neutral extract | REQ-DAT-014 | 0.15/n | Normal; plan §13 archive check (records-handling routine; RS 2019-0549 §2.6); RDR-18 pt 11 row 28 (flag: no type row for the register) | reg; AR; ark | none |', ['M-16', 'N-13'], expect='| E1 | JF-18 f; Q-38 |')

    # group F
    s(816, '### F. PI (11)', '### F. PI (12)', 'C-14')
    R.setline(818, '| Entry | ID | Basis | Title | REQ | Cost | Change control | Confirm | PoNR |', 'M-14', expect='| Entry | ID | Basis | Title | REQ | Cost | Change control | Confirm |')
    R.setline(819, '|---|---|---|---|---|---|---|---|---|', 'M-14', expect='|---|')
    s(820, '| Normal | PI |', '| Normal | PI; AR (OSL 12 kap. 3 § limb of JF-05 c) | none |', ['S-04', 'M-14'])
    for ln in (821, 822, 824, 825, 826, 827, 830):
        cur = R.new[ln - 1]
        assert cur.endswith(' |')
        R.setline(ln, cur + ' none |', 'M-14')
    R.setline(823, '| F4 | JF-05 i | practice | No action at 18 | REQ-CON-009 | 0/n | n/a (no build change) | PI | none |', ['M-17', 'M-14'], expect='| F4 | JF-05 i; JF-04 e |')
    R.setline(828, '| F9 | JF-13 b | stricter | Afa told of every departure | REQ-GOV-012 | 0.25/n | none | PI | sending letter E (January; cannot be recalled) |', ['C-14', 'M-14'], expect='| F9 | JF-13 a, b |')
    R.setline(829, R.line(829) + ' letter E if it carries the AI sentence, else G2 submission (v1.0 hash) |', 'M-14', expect='| F10 | RDR-22 pt 6 |')
    R.insert_after(830, '| F12 | JF-13 a | robust | Afa notified of the new system whatever the terms say | REQ-GOV-012 | 0/n (in F9\'s letter E) | none | PI | sending letter E (January) |', 'C-14')

    # group MD
    s(832, '### G. IPS issuer with the PI (8)', '### MD. IPS issuer with the PI (7)', ['C-06', 'M-03'])
    R.setline(834, '| Entry | ID | Basis | Title | REQ | Cost | Change control | Confirm | PoNR |', 'M-14', expect='| Entry | ID | Basis | Title | REQ | Cost | Change control | Confirm |')
    R.setline(835, '|---|---|---|---|---|---|---|---|---|', 'M-14', expect='|---|')
    for ln, lab in ((836, 'G1'), (837, 'G2'), (838, 'G3'), (840, 'G5'), (841, 'G6'), (842, 'G7'), (843, 'G8')):
        s(ln, '| %s |' % lab, '| MD%s |' % lab[1], 'C-06')
        cur = R.new[ln - 1]
        pon = 'memo signature at G2 (after JF-01)' if lab == 'G6' else 'none'
        R.setline(ln, cur + ' %s |' % pon, ['C-06', 'M-14'])
    R.delete(839, 'M-03', expect='| G4 | F-16 |')
    R.insert_after(843, '\nMD4 is withdrawn: “F-16 not built” with a hand sum is H6\'s recommended default, not an entry (the IPS F-16 edit by the issuer with the PI under T19).', 'M-03')

    # items needing forskningshuvudman decision
    R.setline(847, '1. **JF legal opinions.** The AR decides at G0 (H27): order only the JF-01 core and JF-17 a–c. G0 criteria 3 and 16 as written accept one exception to ordering: a sub-question closed by a confirmed entry. No entry that closes a criteria-3/16 sub-question is in the G0 batch. H27 therefore needs a plan change, proposed in the baseline change set (§j 3): an amendment of plan §6 G0 row, G0 pack criteria 3 and 16 and JF list §5 under which the authorised representative may record, per sub-question in the svarsregister and dated, a decision not to order it. The reason given is the proposed entry, the H row or fact the sub-question is routed to, or its step-1 source (JF-02 a, b, (ii), d; JF-04 a, c with fact 17, e; JF-05 a, g, j, k; JF-06 i; JF-14 d). A step-1 source settles the design question (method §3) but does not by itself take a sub-question off the G0 order; the step-1 items leave it only once that amendment is recorded. JF-15 d and e (B8, A33), needed at G0 (FH-04), are recorded the same way. Of run 1\'s 90 closures, 53 now rest on a named entry (17 on their run-1 basis, 28 stricter, 8 robust), 9 on step 1, and 28 are reopened to a named role; none keeps a closure without a basis.',
              ['M-02', 'S-01', 'C-10', 'S-03', 'S-04', 'S-08', 'M-17'], expect='1. **JF legal opinions.**')
    R.setline(848, '2. **Q rows.** Closed by the G0 pack §7 answerer: proposed closed Q-01, Q-06, Q-13, Q-33 (PI); Q-28 (PI; owner drafts); Q-15 (PI, PUA); Q-25 (PI); Q-39 (PUA, deferred). Partly closed: Q-17 (c), Q-23, Q-27, Q-37 (§b).', ['N-06', 'C-13', 'M-09'], expect='2. **Q rows.**')

    # completeness check (named rows only)
    s(854, 'D12: ark and Regionarkivet;', 'D12: ark (Regionarkivet\'s answer as evidence);', 'M-11')
    s(859, '| 6 | G4 vs F01 PSS-10 caveat |', '| 6 | MD4 vs F01 PSS-10 caveat |', 'C-06')
    s(859, '| G4 conditional;', '| MD4 conditional (later withdrawn, see review corrections);', 'C-06')
    s(861, 'LOU check unnecessary once no location is imposed', 'A LOU check is needed only if the authority pays for the backup service directly or through Klara (A32); the origin condition (SE or EU headquarters, no non-EU parent) then goes into that check', 'S-11')
    s(862, 'Acute table stays (A9); non-acute case is H29 with B10 default;', 'Acute table is H3\'s default; non-acute case is H29 with its recommended default;', ['M-05', 'C-04'])
    s(863, '(3 against run 1); §i 6 concedes criterion 1', '(2–3 against run 1); §i 6: criterion 1 holds; robust on cost', ['C-18', 'S-06'])
    s(864, 'G2, A26, C18, F11 robust by owner choice (OD-12). G3 kept:', 'MD2, A26, C18, F11 robust by owner choice (OD-12). MD3 kept:', 'C-06')
    s(871, ' D4 JF-22 b;', '', 'S-02')
    s(872, '≈79 carry a residual', '92 carry a residual', 'C-03')
    return R
