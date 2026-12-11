R = []
def r(ids, old, new):
    R.append(("report.md", ids, old, new))

r(["C-20", "M-21"],
'''where they answer a Q row (Q-03, Q-21, Q-23, Q-28), the answer is a Q-row fact.''',
'''where they answer a Q row (Q-03, Q-04, Q-21, Q-22, Q-23, Q-24, Q-26; for Q-28 the owner only drafts), the answer is a Q-row fact.''')

r(["C-05", "C-06"],
'''Labels such as A12 are provisional names for the draft entries in §l, not DBR numbers.''',
'''Labels such as A12 are provisional names for the draft entries in §l, not DBR numbers. Run-1 assumptions in §d are numbered RA1–RA47. G0–G7 always mean gates; MD1–MD8 are the MDR entries (MD4 withdrawn in the review).''')

r(["C-01", "C-03"],
'''(178 keep, 162 simplify, 67 stricter-default, 59 robust-design, 43 defer, 31 cut, 21 assume-default); about 79 of these still carry a residual question (decision keep-question-*), routed to §e.''',
'''(178 keep, 162 simplify, 67 stricter-default, 60 robust-design, 42 defer, 31 cut, 21 assume-default); 92 of these still carry a residual question (decision keep-question-*: 45 robust-design, 25 defer, 13 simplify, 7 keep, 2 cut), routed to §e.''')

r(["M-03", "M-04", "M-05", "M-08", "M-15", "M-23", "M-24", "C-14", "N-04"],
'''After de-duplication 119 items would become proposed entries: 62 stricter readings, 48 robust designs, 9 practice defaults; none rests on a lenient practice. 53 run-1 closures that rested on a lenient reading are reversed: 31 to a stricter reading, 15 to a robust design, 7 reopened for a named role (§k).''',
'''After de-duplication 119 items would become proposed entries: 56 stricter readings, 53 robust designs, 10 practice defaults; none rests on a lenient practice. 53 run-1 closures that rested on a lenient reading are reversed: 29 to a stricter reading, 16 to a robust design, 8 reopened for a named role (§k).''')

r(["M-03", "M-04", "M-10", "N-13", "S-04"],
'''authorised representative 91, PI 51 (+1 conditional), arkivansvarig 38, IPS issuer with the PI 9, registrator 3 (§l).''',
'''authorised representative 92, PI 52, arkivansvarig 39, IPS issuer with the PI 8, registrator 3 (§l).''')

r(["M-05", "M-08", "N-04", "M-17", "S-02", "S-03", "S-04", "S-08", "M-20", "C-07", "C-15", "S-18", "N-21"],
'''72 are proposed closed by an entry: 19 on their run-1 basis, 41 by a stricter reading, 12 by a robust design. 14 rest on statute or an approval and close at step 1 once VER-signed or approved. 67 stay open: 4 go to a lawyer (the narrowed JF-01 core), 40 are decisions with a recommended default, 15 are facts, 8 arise only under a trigger. JF-09, JF-12 and JF-22 close entirely by design; JF-05 needs only VER and approvals.''',
'''69 are proposed closed by an entry: 17 on their run-1 basis, 38 by a stricter reading, 14 by a robust design. 13 rest on statute or an approval and close at step 1 once VER-signed or approved. 71 stay open: 7 go to a lawyer (the narrowed JF-01 core: a, b, e, h, plus f's journalhandling limb; and JF-17 a–c), 43 are decisions with a recommended default, 12 are facts, 9 arise only under a trigger. JF-09 would close entirely once its entries are confirmed; JF-12 too if OD-12 chooses A26 (if not, JF-12 a's staff part goes to the AR as a step-5 decision); JF-05 needs VER, the approvals and confirmation of F1–F5 and A1.''')

r(["C-13", "N-06"],
'''Of Q-01…Q-41, 21 need a decision (run 1: 8), 11 are one-line facts (run 1: 12), 9 are proposed closed (run 1: 21), 2 of them by stricter-default. Seven are partly closed by an entry and listed with their open part.''',
'''Of Q-01…Q-41, 23 need a decision (run 1: 8), 10 are one-line facts (run 1: 12), 8 are proposed closed (run 1: 21), 2 of them by stricter-default. Five are partly closed by an entry and listed with their open part.''')

r(["N-04"],
'''staging premise 1.5; Art. 18 in full 1–1.5; WARC''',
'''staging premise 1.5; Art. 18 in full 1–1.5 (robust, owner choice); WARC''')

r(["N-03", "M-08", "N-04"],
'''Eleven owner decisions remain (§f); OD-0 adopts the method, OD-12 (new) chooses five robust designs whose cost exceeds the cost of asking.''',
'''Twelve owner decisions remain (§f); OD-0 adopts the method, OD-12 (new) chooses seven robust designs whose cost exceeds the cost of asking, OD-13 (review) decides whether the token-open audit row is cut.''')

r(["C-01"],
'''| F03 | 8 | 8 | 1 | 8 | 1 | 6 | 0 | 1 | 9 | 12 | 54 |''',
'''| F03 | 8 | 8 | 1 | 9 | 1 | 6 | 0 | 1 | 8 | 12 | 54 |''')

r(["C-01"],
'''| **Total** | **178** | **162** | **21** | **59** | **39** | **42** | **1** | **31** | **43** | **67** | **643** |''',
'''| **Total** | **178** | **162** | **21** | **60** | **39** | **42** | **1** | **31** | **42** | **67** | **643** |''')

r(["S-03", "M-04", "M-24", "M-03", "M-05", "M-08", "M-15", "M-23", "C-14", "N-04", "N-03"],
'''| Legal opinion | 1 | 1 (JF-01 core, §e3) |
| Huvudman decisions | 15 | 34 (§e1) |
| Confirm-facts | 36 | 39 (§e2) |
| Assumptions / robust designs / proposed entries | 47 and 40 | 119 entries: 62 stricter-reading, 48 robust-design, 9 practice, 0 practice-lenient |
| Owner decisions | 8 | 11 (§f) |''',
'''| Legal opinion | 1 | 2 (JF-01 core; JF-17 a–c, §e3) |
| Huvudman decisions | 15 | 36 (§e1) |
| Confirm-facts | 36 | 39 (§e2) |
| Assumptions / robust designs / proposed entries | 47 and 40 | 119 entries: 56 stricter-reading, 53 robust-design, 10 practice, 0 practice-lenient |
| Owner decisions | 8 | 12 (§f) |''')

r(["C-13", "N-06"],
'''| Decision needed | 8 | 21: Q-02, Q-05, Q-07, Q-08 (via JF-01), Q-10, Q-14 (values), Q-17 (a, b, e; d via SQ-05), Q-18, Q-21 (licence, chain), Q-22, Q-24, Q-26, Q-27 (a, b), Q-29, Q-30, Q-31, Q-32, Q-36, Q-38, Q-40, Q-41 (via JF-23) |
| One-line fact | 12 | 11: Q-03, Q-04, Q-09, Q-11, Q-12 (2), Q-16, Q-19, Q-20, Q-23, Q-35, Q-37 (lead time) |''',
'''| Decision needed | 8 | 23: Q-02, Q-05, Q-07, Q-08 (via JF-01), Q-10, Q-12 ((1) anchor, (3) T1b and estimand; PI and statistician by 2027-10-01; (2) is fact 6), Q-14 (values), Q-17 (a, b, e; d via SQ-05), Q-18, Q-21 (licence, chain), Q-22, Q-24, Q-26, Q-27 (a, b), Q-29, Q-30, Q-31, Q-32, Q-34 (arms at the T1 lock depart from the plan's final-lock default; PI and statistician by G4), Q-36, Q-38, Q-40, Q-41 (via JF-23) |
| One-line fact | 12 | 10: Q-03, Q-04, Q-09, Q-11, Q-16, Q-19, Q-20, Q-23, Q-35, Q-37 (lead time) |''')

r(["N-06"],
'''| 21 | 7: Q-01, Q-06, Q-13, Q-28, Q-33, Q-34, Q-39 |''',
'''| 21 | 6: Q-01, Q-06, Q-13, Q-28, Q-33, Q-39 |''')

r(["C-13", "M-04", "M-09"],
'''**Partly closed** (counted above by their open part): Q-12 (1), (3) values configurable (robust); Q-14 ProtocolConfig (robust; values PI with the focus group by G3; WCAG 2.2.1 reliance H23); Q-17 (c) (D5); Q-21 jäv (A35; licence and chain H33; owner–Klara relation fact 14; PI's disclosure decision, sheet 19 g); Q-23 response level (B27; operators fact 35); Q-27 annex content and processor runbook (A15, B27; the PUA's own assessment and DPA figure H32); Q-37 setup and storage-change triggers (D4, D6; lead time fact 27).''',
'''**Partly closed** (counted above by their open part): Q-17 (c) (D5); Q-21 jäv (A35; licence, chain and the jäv decider H33; owner–Klara relation fact 14; PI's disclosure decision, sheet 19 g); Q-23 response level (B27b; operators fact 35); Q-27 annex content and processor runbook (A15, B27a, B27b; the PUA's own assessment and DPA figure H32); Q-37 setup and storage-change triggers (D4, D6; lead time fact 27). Q-12 (1), (3) and Q-14 are not closed: ProtocolConfig (R2) only makes the build independent of the values, which stay open (Q-12 with the PI and statistician, sheet 18; Q-14 in H31, values with the focus group by G3; WCAG 2.2.1 reliance H23).''')

r(["C-13", "N-06"],
'''**Moves since run 1:** to decision: Q-10, Q-14, Q-18, Q-21, Q-24, Q-26, Q-27, Q-31, Q-32, Q-36, Q-38, Q-40 (closed or fact in run 1) and Q-17;''',
'''**Moves since run 1:** to decision: Q-10, Q-12, Q-14, Q-18, Q-21, Q-24, Q-26, Q-27, Q-31, Q-32, Q-34, Q-36, Q-38, Q-40 (closed or fact in run 1) and Q-17;''')

r(["M-05", "M-08", "N-04", "M-17", "S-02", "S-04", "S-08"],
'''Of run 1's 90 closures: 19 keep their basis with an entry, 31 are re-based on a stricter reading and 6 on a robust design, 10 now rest on step 1, 24 are reopened.''',
'''Of run 1's 90 closures: 17 keep their basis with an entry, 28 are re-based on a stricter reading and 8 on a robust design, 9 now rest on step 1, 28 are reopened.''')

r(["M-08"],
'''| JF-01 | Journal duty | 8 | 1 | 1 | 0 | 0 | 6 | Legal opinion on a, b, e, h and f's journalhandling limb, after a PI precedent check. f staff side C6. c H12; d H6. g A8. |''',
'''| JF-01 | Journal duty | 8 | 1 | 0 | 1 | 0 | 6 | Legal opinion on a, b, e, h and f's journalhandling limb, after a PI precedent check. f staff side robust (C6, OD-12). c H12; d H6. g A8. |''')

r(["S-04", "C-04"],
'''| JF-03 | Disclosure on referral | 7 | 1 | 2 | 0 | 1 | 3 | e, f stricter (B11, A10). c A11. a OSL 12:2–3 once VER-signed. b decision (H29; B10 default). d, g H3. |''',
'''| JF-03 | Disclosure on referral | 7 | 1 | 2 | 0 | 0 | 4 | e, f stricter (B11, A10). c A11. a: adults and form step 1 (OSL 12:2); 16–17 limb open for the AR (OSL 12:3 with FB 6:11). b decision (H29, with its recommended default). d, g H3. |''')

r(["M-17", "M-23"],
'''| JF-04 | Orosanmälan | 8 | 2 | 1 | 0 | 2 | 3 | d stricter (B6). e, g entries (F4, B5). a, c by VER, with fact 17. b fact 17. f PI text. h mandatory part H3. |''',
'''| JF-04 | Orosanmälan | 8 | 1 | 1 | 0 | 3 | 3 | d stricter (B6b; the personal duty by practice, B6a). g entry (B5). a, c by VER, with fact 17; e by SoL 3 kap. 1 § (barn = under 18) with 19 kap. 1 §, once VER-signed. b fact 17. f PI text. h mandatory part H3. |''')

r(["N-04"],
'''| JF-06 | GDPR basis etc. | 10 | 3 | 2 | 0 | 1 | 4 | d, h stricter (B28, B3).''',
'''| JF-06 | GDPR basis etc. | 10 | 3 | 1 | 1 | 1 | 4 | h stricter (B3); d robust (B28, OD-12).''')

r(["S-08"],
'''| JF-07 | Archive law | 7 | 2 | 2 | 0 | 1 | 2 | a, f stricter (C11). e, g entries (C19, A6). d ARK 2026/92 §6.3–6.4 once verified, with fact 30. b, c Regionarkivet and huvudman (H34). |''',
'''| JF-07 | Archive law | 7 | 2 | 2 | 0 | 0 | 3 | a, f stricter (C11). e, g entries (C19, A6). d: format limb step 1 under a Region huvudman once ARK 2026/92 §6.3–6.4 is VER-signed (fact 30 for SQ-02, SQ-03); which archive authority stays with Q-02 (H1); which records are preserved and acceptance of the package go to the samråd (BG-plan, gallringsframställan); a key deposit is a PUA decision only if the PUA wants a dump (conditional). b, c Regionarkivet and huvudman (H34). |''')

r(["M-20", "N-21", "M-04"],
'''| 5 | 1 | 3 | 1 | 0 | 0 | Closed. a, e (A14); d (B27); c robust annex (A15); b entry (A15 flow-down). |''',
'''| 5 | 1 | 3 | 1 | 0 | 0 | Proposed closed (pending confirmation). a, e (A14); d (B27a); c robust annex (A15); b entry (A15 flow-down). |''')

r(["M-20", "C-07", "N-21"],
'''| 5 | 0 | 4 | 1 | 0 | 0 | Closed. b, c, d, e (A27, A28, B14). a robust: participant pages (A28) plus staff web (A26, OD-12). |''',
'''| 5 | 0 | 4 | 1 | 0 | 0 | Proposed closed (pending confirmation), if OD-12 chooses A26. b, c, d, e (A27, A28, B14). a robust: participant pages (A28) plus staff web (A26, OD-12); if A26 is declined, a's staff part goes to the AR (step 5). |''')

r(["C-14"],
'''| 5 | 0 | 1 | 1 | 0 | 3 | b stricter, a robust (F9). c–e facts. |''',
'''| 5 | 0 | 1 | 1 | 0 | 3 | b stricter (F9), a robust (F12). c–e facts. |''')

r(["S-03"],
'''a–c fact 28; d only if utlån. |''',
'''a–c legal opinion under G0 criterion 16 (Regionarkivet's view asked in the samråd as context); d only if utlån. |''')

r(["S-02", "M-20", "N-21"],
'''| JF-22 | Transfers | 4 | 2 | 2 | 0 | 0 | 0 | Closed. a, d (C14); b, c (D4, B8). |''',
'''| JF-22 | Transfers | 4 | 1 | 2 | 0 | 0 | 1 | a, d (C14); c (B8). b conditional (only if the huvudman changes after data exist; plan default: no change): moving originals Region→KI needs avhändande by regionfullmäktige decision (arkivlagen 15 §; RS 2019-0549 §2.9; RDR-18 pt 13), plus samråd (RS §2.1); KI→Region needs a statute, a föreskrift or a regeringsbeslut (arkivlagen 12 §); a copy disclosure after secrecy review avoids both. |''')

r(["M-05"],
'''| JF-23 | DSL 4:3 | 6 | 0 | 1 | 0 | 0 | 5 | d (A9). a, b non-acute, c, e, f H3. |''',
'''| JF-23 | DSL 4:3 | 6 | 0 | 0 | 0 | 0 | 6 | d (F02 SOP line: advice to contact FHV treated as an åtgärd; effective only with H3). a–f H3. |''')

r(["M-05", "M-08", "N-04", "M-17", "S-02", "S-03", "S-04", "S-08"],
'''| **Total** | | **153** | **19** | **41** | **12** | **14** | **67** | Open: legal 4, decisions 40, facts 15, conditional 8 |''',
'''| **Total** | | **153** | **17** | **38** | **14** | **13** | **71** | Open: legal 7, decisions 43, facts 12, conditional 9 |''')

r(["S-03", "S-02", "C-15"],
'''Facts (15): JF-04 b; JF-11 b, c, e; JF-13 c, d, e; JF-15 c; JF-17 a, b, c; JF-20 c; JF-21 b, c, d. Conditional (8): JF-02 f, JF-08 b, JF-10 c, d, g, JF-16 c, JF-17 d, JF-21 e.''',
'''Facts (12): JF-04 b; JF-11 b, c, e; JF-13 c, d, e; JF-15 c; JF-20 c; JF-21 b, c, d. Conditional (9): JF-02 f, JF-08 b, JF-10 c, d, g, JF-16 c, JF-17 d, JF-21 e, JF-22 b. Legal opinion (7): JF-01 a, b, e, h; JF-17 a, b, c. JF-01 f is counted closed for its staff side (C6); its journalhandling limb is part of the legal opinion (§e3).''')

r(["C-24"],
'''R1–R40 from run 1 and R41–R54 from run 2, with status after the gap fill.''',
'''R1–R40 from run 1, R41–R54 from run 2 and R55–R57 from the gap fill, with status after the gap fill.''')

r(["S-06"],
'''behind a default-off flag; SQ-05 decides (C16) |''',
'''behind a default-off flag; the arkivansvarig and the AR decide before the first production consent, on SQ-05's answer if it has come (C16) |''')

r(["M-08"],
'''| R14 | Audit log ≥5 years | Stricter, HSLF-FS 4:2–3 too (C6) |''',
'''| R14 | Audit log ≥5 years | Robust by owner choice (OD-12), HSLF-FS 4:2–3 too (C6) |''')

r(["C-06"],
'''| R20 | IPS wording for PAUS and F-14 | Kept (G5, G8) |
| R21 | Memo lines under either JF-01 answer | Kept (G6) |''',
'''| R20 | IPS wording for PAUS and F-14 | Kept (MD5, MD8) |
| R21 | Memo lines under either JF-01 answer | Kept (MD6) |''')

r(["C-06"],
'''checklist at feedback slots (G7);''',
'''checklist at feedback slots (MD7);''')

r(["S-06", "C-06", "M-08", "N-04", "M-15", "M-04", "C-14"],
'''C16 (criterion 1: Regionarkivet decides the form); recurring effort above negligible A26, C18, F11, G2 (method §4 criterion 3). A26, C16, C18, F11 and G2 cost more than asking, so the owner chooses them (OD-12).''',
'''C16 (cost and dependency; owner choice); recurring effort above negligible A26, C18, F11, MD2 (method §4 criterion 3). A26, C16, C18, F11 and MD2 cost more than asking, so the owner chooses them (OD-12). The review added the robust entries B27b and F12 (splits) and reclassified A25, B28 and C6; B28 and C6 join OD-12.''')
