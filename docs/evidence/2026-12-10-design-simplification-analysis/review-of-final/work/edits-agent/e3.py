# (f)
r(["M-02", "S-01", "S-03", "M-05"],
'''| 1 | 22 of 23 JF out of the paid order | ≈25–50 | Each sub-question leaves on entry confirmation or step 1 (H27) |''',
'''| 1 | 21 of 23 JF out of the paid order (JF-17 a–c now ordered) | ≈25–50, less the JF-17 opinion; conditional on the amendment | Under the current G0 criteria 3 and 16 a sub-question leaves the order only when a confirmed entry closes it. H27 (order only the JF-01 core and JF-17 a–c) also needs a recorded amendment of plan §6 G0 row, G0 pack criteria 3 and 16 and the JF list §5, so that sub-questions settled at step 1 or routed to an H decision or a fact also leave the order. Without that amendment, JF-02 (i)–(iv), c; JF-03 a, b, d, g; JF-04 a–c, h; JF-18 a–e and JF-23 a–f are still ordered, possibly from the huvudman's own legal function |''')

r(["M-04"],
'''Plus notice within the annex deadline (B27) |''',
'''Plus notice within the annex deadline (B27a, B27b) |''')

r(["C-06"],
'''| ≈2.5–3.5 | Plus G1 |''',
'''| ≈2.5–3.5 | Plus MD1 |''')

r(["M-05"],
'''| 29 | Clinician handbook | ≈2–4 | A9, A10; H29 |''',
'''| 29 | Clinician handbook | ≈2–4 | A10; H3, H29 |''')

r(["C-06"],
'''| ≈4–8 cond. | G8 |''',
'''| ≈4–8 cond. | MD8 |''')

r(["M-03"],
'''Not built if cut-offs ISI-only (G4); else PI decides (H6)''',
'''Not built if cut-offs ISI-only (H6 default); else PI decides (H6)''')

r(["N-01"],
'''| 40 | Reminder option B | ≈2–3 + 5–10 | H10 |''',
'''| 40 | Reminder option B | ≈2–3 + 5–10 | H10; only once the revised RDR-09 and the IPS v1.0 row are approved |''')

r(["C-06"],
'''| ≈0.75 | Robust (G7) |''',
'''| ≈0.75 | Robust (MD7) |''')

r(["N-03"],
'''| 61 | Token-open audit row | ≈1 | — |''',
'''| 61 | Token-open audit row (T12: removes an audit write; reverses REQ-AUD-002 and do-not-repeat BL-09) | ≈1 if adopted, not counted in the saving | OD-13 |''')

r(["C-06"],
'''| Project texts by owner choice (G2) |''',
'''| Project texts by owner choice (MD2) |''')

r(["N-03"],
'''**Owner decisions (11):**''',
'''**Owner decisions (12):**''')

r(["M-08"],
'''- **OD-0:** adopt the method (§2, §4, §6, §7, v0.2) with the ≈3 PD threshold.''',
'''- **OD-0:** adopt the method (§2, §4, §6, §7, v0.2) with the ≈3 PD threshold and “negligible recurring effort” = automated or at most about one hour of human time a year, with no fee (§k).''')

r(["M-11"],
'''- **OD-2:** adopt for the build the reading of the archive-rules non-negotiable (D12). Adoption only; the arkivansvarig and Regionarkivet confirm, and only Regionarkivet's written answer relaxes it.''',
'''- **OD-2:** adopt for the build the reading of the archive-rules non-negotiable (D12). Adoption for the build only; the arkivansvarig confirms, citing Regionarkivet's answer (fact 26) where there is one; a later relaxation is a superseding entry confirmed by the arkivansvarig (method §6, §7).''')

r(["M-08", "N-04", "C-06", "N-03"],
'''- **OD-12 (new):** choose the robust designs A26, C16, C18, F11 and G2, whose cost exceeds the cost of asking (method §3 step 4). Declining A26 sends Digg kap. 6 to the AR as a step-5 decision.''',
'''- **OD-12 (new):** choose the robust designs A26, B28, C6, C16, C18, F11 and MD2, whose cost exceeds the cost of asking (method §3 step 4). Declining A26 sends Digg kap. 6 to the AR as a step-5 decision.
- **OD-13 (review):** whether token-page opens leave the hash-chained audit and stay only in sched.token_open (cut 61). This is a T12 stop condition and needs a REQ-AUD-002 change; default: keep the row.''')

# (h)
r(["M-24", "M-04", "N-15"],
'''staff data (A2); Art. 34 via admin_notice (B27);''',
'''staff data (H35); Art. 34 via admin_notice, one clinician click per participant (H36);''')

r(["M-04"],
'''outage response (B27);''',
'''outage response (B27a, B27b);''')

# (i)
r(["N-01"],
'''3. **Reminders.** Option B with the AR's Art. 5(1)(c) decision (H10).''',
'''3. **Reminders.** Option B, which replaces RDR-09's no-automated-reminder decision and F-13: revised RDR-09, new IPS row (issuer with the PI), and the AR's Art. 5(1)(c) decision (H10).''')

r(["S-06", "C-18"],
'''F11's objection holds: which form is accepted for an electronically signed consent is Regionarkivet's decision under ARK 2026/92 (SQ-05), so criterion 1 fails. F03's cost point also holds: rendering in the worker adds one direct runtime dependency to that app's budget of about 25 (plan §7; WP01-T05), with veraPDF in CI only. Resolution: C16 is a robust design. The REQ-DAT-016 renderer is built with a consent-time trigger behind a default-off flag; SQ-05 is answered before G3; with no answer the record is rendered at export as planned. Cost: one-off ≈1 PD against the plan (≈3 against run 1).''',
'''SQ-05 asks how ARK 2026/92 §3.2 (PDF/A for e-signed records to be preserved; conversion recommended inside the signing service) applies to a click consent. That is interpretive, so criterion 1 holds. F03's cost point holds: rendering in the worker adds one direct runtime dependency to that app's budget of about 25 (plan §7; WP01-T05), with veraPDF in CI only. Resolution: C16 is a robust design because of cost and the extra runtime dependency (criterion 3; OD-12). The REQ-DAT-016 renderer is built with a consent-time trigger behind a default-off flag. Before the first production consent (C16's point of no return), the arkivansvarig and the AR decide in writing, on Regionarkivet's answer if it has come; the recommended default is the consent-time trigger on. Silence never selects export-time rendering (B26). Cost: one-off ≈1 PD against the plan (≈2–3 against run 1).''')

r(["M-04"],
'''23. **Incident notice.** B27 runbook; the DPA figure is the PUA's (H32).''',
'''23. **Incident notice.** B27a runbook; B27b annex clause; the DPA figure is the PUA's (H32); the Art. 34 route is H36.''')

r(["C-19"],
'''30. **G4 “file” date (2027-11-01):** Q-12 anchor, Q-16, B15, F-26, randomisation plan, crossover hold.''',
'''30. **G4 “file” date (2027-11-01):** Q-16, B15, F-26, randomisation plan, crossover hold; Q-12 anchor by 2027-10-01 (G4 entry).''')

r(["C-06", "M-03"],
'''31. **IPS v1.0:** F-14 wording (G8), keyword list (G5), checklist at slots (G7), STOPP confirmation, F-16 per H6 (G4). Human edits under T19.''',
'''31. **IPS v1.0:** F-14 wording (MD8), keyword list (MD5), checklist at slots (MD7), STOPP confirmation, F-16 per H6. Human edits under T19.''')

r(["M-03"],
'''Resolution: G4 conditional; Q-07's displayed-sum part open until H6.''',
'''Resolution: H6 decides; “F-16 not built” is H6's recommended default, not an entry; Q-07's displayed-sum part open until H6.''')

r(["S-05", "M-05", "C-04"],
'''Fixing necessity_other to BrB 24:4 gives secrecy more weight than the participant's care need in the non-acute cannot-consent case that OSL 25:13 exists for. Resolution: acute table stricter (A9); the non-acute case to the AR and PI (H29), B10 the default.''',
'''Fixing necessity_other to BrB 24:4 reflects that OSL offers no care-need exception for research-secret data in the non-acute cannot-consent case. Resolution: acute table as H3's default; the non-acute case to the AR and PI (H29), with its recommended default.''')

# (j)
r(["M-01", "C-14"],
'''letter E after F9.''',
'''letter E only after F9, F10 and F12 are confirmed (at once, method §7).''')

r(["C-23", "N-03"],
'''**2. Owner decisions.** OD-1, OD-2, OD-3, OD-9, OD-10, OD-12 before the baseline;''',
'''**2. Owner decisions.** OD-1, OD-2, OD-3, OD-5, OD-8, OD-9, OD-10, OD-12, OD-13 before the baseline;''')

r(["M-01", "M-02", "S-01", "M-07", "C-14"],
'''Opinion order (H27); VER rule; watch list; G0 core and law flag; cuts; archive-checked CHG; 10-item samråd request; tag. G0 batch: D11, D12, D13, A32, A35, B26, F9, and H28 at PU-10.''',
'''Opinion order (H27); proposed amendment of plan §6 G0 row, G0 criteria 3 and 16 and JF list §5 to accept a recorded H27 decision not to order; VER rule; watch list; G0 core and law flag; cuts; archive-checked CHG; 10-item samråd request; tag. G0 batch: D11, D12, D13, A32, A35, B26, F9, F10 (its sentence travels in letter E), F12, and H28 at PU-10. A35 and F9 are confirmed at G0 only once their sources are filed and VER-signed; otherwise they, and letter E, wait.''')

r(["M-01", "C-11", "N-20", "N-04", "C-06"],
'''G2 batch: B2, B21, B22, B23, C1, C3, C19, F10, G6.''',
'''G2 batch: B1, B2, B5, B12, B21, B22, B23, B24, B28, C1, C3, C19, MD6.''')

r(["M-01", "C-11", "N-20", "M-25", "M-04"],
'''G3 batch before the first production record: C16, D6, E1, E2 (with H28), C4, C5, B12, C2, A16, A36; H14 before the first pilot T1 invite.''',
'''G3 batch before the first production record: C16, D6, E1, E2 (with H28), C4, C5, C2, A16, A36, B4, D1, D10, C10, C12, D4, D7, D8. Before the DPA signature (G3 at the latest; at once if it is signed earlier): A3, A15, A33, B27b, C13. Before the first pilot T1 invite: H14 with B20 and B13.''')

r(["M-01"],
'''RDR-09b only under A; G4 batch.''',
'''RDR-09b only under A; G4 batch: B15, B16, B17; C14 before the first transfer; C17 before the pilot archive delivery (G5).''')

r(["M-01"],
'''archive delivery only after D9, C8, C11, D2, A6 confirmed''',
'''archive delivery only after D3, D9, C8, C11, D2, A6 confirmed''')

# (k)
r(["M-08"],
'''**negligible recurring effort**, applied here as automated''',
'''**negligible recurring effort**, applied here (subject to OD-0) as automated''')

r(["M-03", "M-05", "M-08", "M-15", "M-24", "N-04"],
'''### Closed by stricter-default: 62 entries; 41 JF sub-questions''',
'''### Closed by stricter-default: 56 entries; 38 JF sub-questions''')

r(["M-23", "N-04", "M-24", "M-04"],
'''| B6 | JF-04 d, h | Personal duty; no third party told; no voluntary report | SOP | 0.1 | JF-04 d; h voluntary part |
| B3 | JF-06 h | Reinstatement on own statement | Refusal rule | 0.25–0.5 | JF-06 h |
| B28 | JF-06 d; Art. 18 | Art. 18 in full | restrict_processing | 1–1.5 | JF-06 d |
| A2 | Staff data | Own processing | Art. 30, DPIA lines | 0.25 | Staff-data coverage |
| B27 | JF-09 d; Q-23 | Processor awareness counts; 1-h threshold; threats count | Runbook 1 h / 8 h / 1-h outage; summary generated from patch log | 0.35–0.45 | JF-09 d; Q-23 response level |''',
'''| B6b | JF-04 d, h | No third party told; no voluntary report (the personal duty rests on practice, B6a) | SOP | 0.1 | JF-04 d (with B6a); h voluntary part |
| B3 | JF-06 h | Reinstatement on own statement | Refusal rule | 0.25–0.5 | JF-06 h |
| B27a | JF-09 d | Processor awareness counts; 1-h threshold; threats count | Runbook 1 h / 8 h / 1-h outage; summary generated from patch log | 0.35–0.45 | JF-09 d |''')

r(["M-05", "N-17"],
'''| A9 | JF-23 d | Acute only under vital interest | Ground table | 0 | JF-23 d |
| A10 | JF-03 f | Scope per ground | Handbook | 0.1 | JF-03 f |
| B11 | JF-03 e | Advice only to FHV | None | 0 | JF-03 e |''',
'''| A10 | JF-03 f | Scope per ground | Handbook | 0.1 | JF-03 f |
| B11 | JF-03 e | Participant only advised to contact FHV; nothing sent to FHV | None | 0 | JF-03 e |''')

r(["M-08", "M-03", "C-06"],
'''| C6 | REQ-AUD-003 | HSLF-FS 4:2–3, 9–10 regardless | Analysis; follow-up | 1.0 | JF-01 f staff side |
| G1 | MK-26 | Categories are statements | T-10 clause | 0.05 | T-10 scope |
| G3 | IPS §5 | Every F-row change may touch integrity | One line per F-row | 0.1 (recurring ≈1–2 h over the project) | IPS §5 |
| G4 | F-16 | Software sum is an MDCG step-3 “yes”; adopted only with ISI-only cut-offs | F-16 not built; hand sum | 0 | None until H6 |''',
'''| MD1 | MK-26 | Categories are statements | T-10 clause | 0.05 | T-10 scope |
| MD3 | IPS §5 | Every F-row change may touch integrity | One line per F-row | 0.1 (recurring ≈1–2 h over the project) | IPS §5 |''')

r(["S-14"],
'''| In scope; 4:3 duty to assess |''',
'''| In scope; MCFFS 2026:11 4 kap. 3 § duty to assess certification |''')

r(["M-15"],
'''
| A25 | RDR-21 pt 8 | LEK binds 46elks | DPIA line | 0.1 | G3 LEK evidence |''',
'''''')

r(["C-14"],
'''| Letter E | 0.25 | JF-13 b (a robust) |''',
'''| Letter E | 0.25 | JF-13 b (a robust, F12) |''')

r(["N-16"],
'''| Truthful description | AI sentence | 0.1 | Q-25 AI part |''',
'''| Truthful description | AI-assisted development sentence (the system itself uses no AI, RDR-07) | 0.1 | Q-25 AI part |''')

r(["N-04"],
'''| 4 | JF-06 d | “gäller dock inte” | B28 | 1–1.5 | Stricter |''',
'''| 4 | JF-06 d | “gäller dock inte” | B28 (OD-12) | 1–1.5 | Robust |''')

r(["M-04"],
'''| Controller figure; 2 h | B27 runbook; DPA figure H32 |''',
'''| Controller figure; 2 h | B27a runbook (B27b annex clause robust); DPA figure H32 |''')

r(["M-24"],
'''| 11 | Staff data | Employers' records | A2 | 0.25 | Stricter |''',
'''| 11 | Staff data | Employers' records | H35 (A2 default) | 0.25 | Reopened |''')

r(["C-04"],
'''| H29 (B10 default) |''',
'''| H29 (with its recommended default) |''')

r(["C-06"],
'''| 25 | MK-26 | Cut | G1 | 0.05 | Stricter |
| 26 | RDR-01 item 4 | Gates only | G2 (OD-12) |''',
'''| 25 | MK-26 | Cut | MD1 | 0.05 | Stricter |
| 26 | RDR-01 item 4 | Gates only | MD2 (OD-12) |''')

r(["C-06"],
'''| 27 | IPS §5 | Not assessed | G3 |''',
'''| 27 | IPS §5 | Not assessed | MD3 |''')

r(["C-12"],
'''| 38 | R13 | DPO chooses |''',
'''| 38 | Egenvård R13 ctrl 1; RDR-21 pt 8 (R36) | DPO chooses |''')

r(["N-04", "M-24"],
'''31 stricter, 15 robust, 7 reopened.''',
'''29 stricter, 16 robust, 8 reopened.''')

r(["M-06"],
'''### Lenient assumptions still relied on''',
'''### Lenient defaults still relied on (step-6 decisions; a step-5 entry only for the staff web if OD-12 declines A26)''')

r(["M-06"],
'''| BankID ≈20–30 PD | PI; EPM (H15) |''',
'''| BankID ≈20–30 PD | PI; EPM (H15); AR for the security side (H22) |''')

r(["N-22", "M-06"],
'''| REQ-ASM-009, pilot | No identity check before follow-ups | ≈3 dev PD and a participant step | PI at G4 |''',
'''| REQ-ASM-009, pilot | No birth-year check in the pilot (T0, T1 only; F-26 covers RCT T2–T4 from rct-1.0) | ≈3 dev PD and a participant step, only if the pilot adds T2–T4 | PI (Q-12(2), G2); AR (Art. 5(1)(f), 32) |''')

r(["M-06"],
'''| 2–3 PD, sub-processor | Deferred |''',
'''| 2–3 PD, sub-processor | PUA, biträdet (G0 §7); AR decides the lenient reading |''')

r(["S-03"],
'''| JF-17 | Technical storage | Authority hosting ≫3 PD | Regionarkivet (fact 28) |''',
'''| JF-17 | Technical storage (plan working assumption; no filed practice) | Authority hosting ≫3 PD | Legal opinion (G0 crit. 16; G3), then AR and arkivansvarig; if utlån, regionfullmäktige decision before the first study record at the processor |''')

r(["S-07"],
'''| SQ-19 | Decliners as coded counts (EPM FAQ, level 2) | Per-person record under Samtycken: archive-strict, conflicts with minimisation and EPM | Arkivansvarig via samråd; PI (H34); before the first prospect (G3) |''',
'''| SQ-19 | Plan: coded per-person declined-consent record under Samtycken (row A; REQ-CON-002) | Counts only (EPM FAQ, level 2) would be a T13 change to rows 5 and 7 and row A | Arkivansvarig and PI (H34), before the first prospect |''')

r(["C-06", "M-08", "S-06", "N-04"],
'''recurring effort: G2, A26, C18, F11 (robust by owner choice) |''',
'''recurring effort: MD2, A26, C6, C18, F11 (robust by owner choice); C16 (cost and dependency); B28 (participant text and a new IPS F-row) |''')

r(["S-03"],
'''JF-08 b; JF-17 a–d; JF-07 b, c;''',
'''JF-08 b; JF-17 d; JF-07 b, c;''')

r(["S-06"],
'''Q-17(b); C16's form (SQ-05); A4, A16 (10:2a);''',
'''Q-17(b); A4, A16 (10:2a);''')

r(["M-05", "M-08", "N-04", "M-17", "S-02", "S-03", "S-04", "S-08", "M-20", "C-07", "S-18", "N-21", "C-13", "N-06", "M-04", "M-24", "M-03", "M-15", "M-23", "C-14"],
'''| JF (153) | 90 closed, 63 open | 72 proposed closed by entry (19 / 41 / 12), 14 step 1, 67 open |
| Fully closed JFs | 8 | 3 (JF-09, 12, 22); JF-05 needs only VER and approvals |
| Open by route | Legal 5 | Legal 4; decisions 40; facts 15; conditional 8 |
| Q rows | 8 / 12 / 21 | 21 decision, 11 fact, 9 proposed closed (2 stricter); 7 partly closed |
| Huvudman decisions | 15 | 34 |
| Confirm-facts | 36 | 39 |
| Entries | — | 119 (62 / 48 / 9 / 0) |''',
'''| JF (153) | 90 closed, 63 open | 69 proposed closed by entry (17 / 38 / 14), 13 step 1, 71 open |
| JFs proposed closed in full | 8 | 1 (JF-09), 2 if OD-12 chooses A26 (JF-12); JF-05 needs VER, the approvals and confirmation of F1–F5 and A1 |
| Open by route | Legal 5 | Legal 7; decisions 43; facts 12; conditional 9 |
| Q rows | 8 / 12 / 21 | 23 decision, 10 fact, 8 proposed closed (2 stricter); 5 partly closed |
| Huvudman decisions | 15 | 36 |
| Confirm-facts | 36 | 39 |
| Entries | — | 119 (56 / 53 / 10 / 0) |''')

r(["M-08", "C-06", "S-16"],
'''≈3 h/yr (C18), ≈0.5–1 PD over 2027–2029 (G2), any extra ändringsansökan (F11; 2 000 kr, ≤35 days) |''',
'''≈2 h/yr (C6), ≈3 h/yr (C18), ≈0.5–1 PD over 2027–2029 (MD2), any extra ändringsansökan (F11; 2 000 kr; normally decided within 35 days, longer in summer and at Christmas) |''')
