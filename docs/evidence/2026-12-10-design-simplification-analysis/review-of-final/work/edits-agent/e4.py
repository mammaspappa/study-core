# (l) formalities
r(["M-13"],
'''- An adopted entry's Design names at least one REQ row, and that row cites the entry back. The row must be''',
'''- Every non-withdrawn, non-superseded entry, proposed included, has the REQ rows and RDRs in its Design and the plan §15 Q rows in its Question cite it back; an adopted entry names at least one REQ row. The row must be''')

r(["M-25"],
'''or REQ-DOC-005 (gate snapshot). **Flagged''',
'''or REQ-DOC-005 (gate snapshot). Each such row then waits for every entry citing it (checkReqDbrGate): D4, D7 and D8 go in the G3 batch, or each process-only entry gets its own planned REQ row per document. **Flagged''')

r(["C-26", "M-13"],
'''- Cost states “one-off N PD” and “recurring: negligible” or “N PD per year”; a stricter-reading entry needs “recurring: negligible” and ≤3 PD.''',
'''- Cost states “one-off N PD” (a single number; write a range as its upper bound, e.g. “one-off 3 PD (2.5–3)”) and “recurring: negligible” or “recurring: N PD per year”; a stricter-reading entry needs “recurring: negligible” and ≤3 PD. When drafted: C18 “one-off 1.25 PD (1–1.25); recurring: 0.4 PD per year”; MD2 “one-off 0.25 PD; recurring: 0.33 PD per year”; A26 “one-off 3 PD (2.5–3); recurring: 0.25 PD per year”; F11 “one-off 0.5 PD; recurring: N PD per year”, with N estimated from ≈5 min per text plus any ändringsansökan; F8 “one-off 1 PD (run 1); recurring: negligible”; A6 “one-off 1 PD (run 1, 0.5–1); recurring: negligible”; B4 its run-1 one-off figure.
- Change control names an existing CHG-nnnn or starts “n/a (”: before its CHG exists a proposed entry writes “n/a (CHG opened in the design PR; class …)”.
- Confirmation needed from lists only “authorised representative”, “arkivansvarig”, “registrator”, “PI”, “issuer”, each with an optional parenthesis, separated by “;” (so “issuer; PI”, “authorised representative (of each controller)”).
- The cells below are drafts; align them with these rules when the entries are drafted.''')

r(["M-03", "M-04", "M-05", "M-10", "M-24", "N-13", "S-04", "C-14", "C-06"],
'''| 91 | A (33), B (28), C (24), D4, D6, E (2), G2, G8 |
| PI (ethics-approval scope; Q rows the PI answers) | 51 (+1 conditional, A27) | B (28), F (11), G (8), C1, C3, C17, C19 |
| ark (Regionarkivet via samråd where plan §13 requires) | 38 | C (24), D (13), E2 |
| iss+PI (MDR) | 9 | G (8), B28 |''',
'''| 92 | A (33), B (28), C (24), D4, D6, E (2), F1, MD2, MD8 |
| PI (ethics-approval scope; Q rows the PI answers) | 52 | A27, B (28), F (12), MD (7), C1, C3, C17, C19 |
| ark (Regionarkivet via samråd where plan §13 requires) | 39 | C (24), D (13), E1, E2 |
| iss+PI (MDR) | 8 | MD (7), B28 |''')

r(["M-09", "M-04"],
'''Answers from Klara and the owner are Q-row facts; the entries resting on them (A4, A35, B27) are confirmed by the PUA's AR only.''',
'''Q-03 and Q-23 name the PUA beside Klara in G0 §7, so the entries resting on them (A4, B27b) need the AR. Q-21 names the owner, Klara and the forskningshuvudman, so its jäv decider is the forskningshuvudman's (H33), and A35 is confirmed by the forskningshuvudman's AR. The method has no rule for answerers who never confirm (owner, Klara); OD-0 can add one.''')

# group A
r(["M-24"],
'''| A2 | Staff data | stricter | Staff data named | Art. 30, DPIA, SOP | REQ-STU-002, REQ-DOC-006 | 0.25/n | Standard | AR | none |
| A3 |''',
'''| A3 |''')

r(["M-16"],
'''| A4 | JF-02 h; Q-03 | robust |''',
'''| A4 | JF-02 h | robust |''')

r(["M-16", "M-05"],
'''| A8 | JF-01 c, d, g | robust | Vårdgivare journals its care | RDR-11 | REQ-STU-004, REQ-SAF-009 | 0/n | RDR-11 edit | AR | none |
| A9 | JF-23 b acute, d | stricter | Acute ground table | Handbook | REQ-SAF-009, REQ-SAF-005 | 0/n | n/a | AR | none |''',
'''| A8 | JF-01 g | robust | Vårdgivare journals its care | RDR-11 | REQ-STU-004, REQ-SAF-009 | 0/n | RDR-11 edit | AR | none |''')

r(["M-08"],
'''| Table | REQ-DOC-004 | 0.5–1/n |''',
'''| Table | REQ-DOC-004 | 0.5–1/n (yearly 3:19 follow-up and SMS-outage exercise: hours a year to be stated and tested against OD-0) |''')

r(["M-15"],
'''| A25 | LEK | stricter | LEK retention assumed | DPIA line | REQ-DOC-006 | 0.1/n | n/a | AR | none |''',
'''| A25 | LEK | robust | LEK retention assumed (holds whatever 46elks answers to letter A question 8); RDR-21 pt 8 G3 evidence becomes “46elks LEK status confirmed, or the DPIA records assumed LEK retention” (a plan change for the owner) | DPIA line (input to the controller's DPIA) | REQ-DOC-006 | 0.1/n | n/a | AR | none |''')

r(["M-10"],
'''| Normal; T9 | AR (PI if in G2 pack) | none |''',
'''| Normal; T9 | AR; PI | none |''')

r(["M-09"],
'''| A35 | JF-08 e; Q-21 | stricter | Jäv | Roles paragraph | REQ-DOC-006 | 0.25/n | n/a | AR | none |''',
'''| A35 | JF-08 e (jäv reading; revisit if Q-21) | stricter | Tied persons declare and take no huvudman decision on Klara | Roles-instrument paragraph; the decider is named by the forskningshuvudman (H33) | REQ-DOC-006 | 0.25/n | n/a | AR (of the forskningshuvudman) | none |''')

r(["M-08", "M-04"],
'''| A36 | REQ-GOV-008 | stricter | Staging synthetic | SIMs, aliases | REQ-GOV-008 | 1.5/n | Kritisk | AR | none |''',
'''| A36 | REQ-GOV-008 | stricter | Staging synthetic | SIMs, aliases | REQ-GOV-008 | 1.5/n (if the test SIMs carry a subscription fee: recurring fee, robust under OD-12) | Kritisk | AR | none |
| B27a | JF-09 d | stricter | Processor runbook 1 h / 8 h / 1-h outage | Runbook | REQ-OPS-008, REQ-OPS-014 | 0.35–0.45/n | Standard | AR | none |
| B27b | Q-27(b); Q-23 response level | robust (contract) | Annex and operator-agreement incident clauses | Annex | REQ-DOC-006 | 0.1/n | Contract | AR (H32) | DPA signature |''')

# group B
r(["N-20"],
'''| B1 | REQ-CON-001 | practice | 15–17 text | WP19-T07 | REQ-CON-001 | 0/n | Kritisk-Studie | PI; AR | none |''',
'''| B1 | REQ-CON-001 | practice | 15–17 text | WP19-T07 | REQ-CON-001 | 0/n | Kritisk-Studie | PI; AR | G2 submission |''')

r(["M-16", "N-20", "M-23"],
'''| B5 | JF-04 a–g | robust | “kan vara skyldiga”; coded row | Youth text | REQ-CON-001, REQ-SAF-009 | 0/n | T9 | PI; AR | first orosanmälan |
| B6 | JF-04 d, h | stricter | Personal duty | SOP | REQ-SAF-009 | 0.1/n | Kritisk-Studie | AR; PI | none |''',
'''| B5 | JF-04 g | robust | “kan vara skyldiga”; coded row | Youth text | REQ-CON-001, REQ-SAF-009 | 0/n | T9 | PI; AR | G2 submission (text); first orosanmälan (coded row) |
| B6a | JF-04 d (personal duty) | practice | Personal duty (Socialstyrelsen handbook p.26, level 2, on file; strength to be recorded) | SOP | REQ-SAF-009 | 0/n | Kritisk-Studie | AR; PI | none |
| B6b | JF-04 d (no third party told); JF-04 h voluntary part | stricter | No third party told; no voluntary report from research data | SOP | REQ-SAF-009 | 0.1/n | Kritisk-Studie | AR; PI | none |''')

r(["N-17"],
'''| B11 | JF-03 e | stricter | FHV advice only |''',
'''| B11 | JF-03 e | stricter | Participant only advised to contact FHV; nothing sent to FHV |''')

r(["N-20"],
'''| Normal; T9 | PI; AR | first pilot consent |''',
'''| Normal; T9 | PI; AR | G2 submission |''')

r(["M-16"],
'''| B24 | JF-23; Q-41 | robust |''',
'''| B24 | JF-23 (design support; closes no sub-question; revisit if Q-41) | robust |''')

r(["M-04", "N-04", "M-22", "C-21"],
'''| B27 | JF-09 d; Q-23 | stricter | 1 h / 8 h runbook | Runbook | REQ-OPS-008, REQ-OPS-014 | 0.35–0.45/n | Standard | AR (DPA figure H32); PI (Art. 34 SMS) | none |
| B28 | JF-06 d | stricter | restrict_processing | Scope; tests | REQ-WDR-001, REQ-WDR-008, REQ-DAT-001 | 1–1.5/n | Kritisk; T3 (tier-B pause, F-20); RDR-15 pt 2 | AR; iss+PI | none |''',
'''| B28 | JF-06 d | robust (OD-12) | restrict_processing | Scope; tests; Art. 18(3) notice text | REQ-WDR-001, REQ-WDR-008, REQ-DAT-001 | 1–1.5/n | Kritisk; new IPS F-row superseding F-20 (restriction and export exclusion), written by a human under T19 and approved by the issuer with the PI before build; Art. 18(3) notice text by the PI through EPM (Normal before G2, Kritisk-Studie from G2); RDR-15 pt 2 | AR; iss+PI; PI (text) | G2 submission |''')

r(["C-04"],
'''| B29 | JF-06 c, f, g | robust | Run-1 designs recorded | None | REQ-ENR-003, REQ-WDR-001 | 0.1/n | n/a | AR; PI | none |''',
'''| B29 | JF-06 c, f, g | robust | Run-1 designs recorded | None | REQ-ENR-003, REQ-WDR-001 | 0.1/n | n/a | AR; PI | none |

B10 is withdrawn: it is not an entry. The label names H29's recommended default (only a statutory duty or nödrätt, minimum data, one code list), built in dev and CI only until the AR and PI decide. B27 is split into B27a and B27b (group A); the Art. 34 route is H36.''')

# group C
r(["C-12"],
'''| C5 | R13 | robust |''',
'''| C5 | Egenvård R13 ctrl 1; RDR-21 pt 8 (R36) | robust |''')

r(["M-08"],
'''| C6 | REQ-AUD-003 | stricter | HSLF-FS staff side | REQ-AUD-003, REQ-OPS-009 | 1.0/n |''',
'''| C6 | REQ-AUD-003 | robust (OD-12) | HSLF-FS staff side (works under either JF-01 answer) | REQ-AUD-003, REQ-OPS-009 | 1.0/≈2 h per year |''')

r(["M-12"],
'''| REQ-SAF-005, REQ-DAT-001 | 0/n | RDR-18 pt 11 row 18 |''',
'''| REQ-SAF-005, REQ-DAT-001 | 0/n | T13 if the restricted export enters the archive package (archive check); RDR-18 pt 11 row 18 |''')

r(["M-12"],
'''| 0.1/n | Kritisk; RDR-18 pt 11 row 27, row 21 | AR; ark | G7 record |''',
'''| 0.1/n | Kritisk; T13 with the archive check; RDR-18 pt 11 row 27, row 21 | AR; ark | G7 record |''')

r(["M-12"],
'''| C9 | Row H | stricter | Row H keeps backups | REQ-DAT-015 | 0/n | RDR-18 pt 11 row 27 |''',
'''| C9 | Row H | stricter | Row H keeps backups | REQ-DAT-015 | 0/n | T13 with the archive check; RDR-18 pt 11 row 27 |''')

r(["M-12"],
'''| 0.25/n | RDR-18 pt 11 row 26, row 21 | ark; AR | G7 |''',
'''| 0.25/n | T13 with the archive check; RDR-18 pt 11 row 26, row 21 | ark; AR | G7 |''')

r(["M-08"],
'''| Row B during conduct | REQ-DAT-007, REQ-DAT-015 | 0.25/n |''',
'''| Row B during conduct | REQ-DAT-007, REQ-DAT-015 | 0.25/n (quarterly two-person row-B runs: hours a year to be stated and tested against OD-0) |''')

r(["M-16"],
'''| C16 | JF-21 a; Q-17(d) | robust (OD-12) |''',
'''| C16 | JF-21 a (revisit if Q-17(d)) | robust (OD-12) |''')

r(["M-16"],
'''| A6 | Q-36; JF-07 g | robust |''',
'''| A6 | JF-07 g (revisit if Q-36) | robust |''')

r(["M-12"],
'''| REQ-OPS-002 | 0/n | Kritisk; RDR-18 pt 11 row 27 | AR; ark | first locked backup |''',
'''| REQ-OPS-002 | 0/n | Kritisk; T13 (storage method) with the archive check; RDR-18 pt 11 row 27 | AR; ark | first locked backup |''')

r(["M-12"],
'''| Real-data drill | REQ-OPS-002, REQ-OPS-011 | 0.5/n | Kritisk; RDR-18 pt 11 row 27 |''',
'''| Real-data drill | REQ-OPS-002, REQ-OPS-011 | 0.5/n | Kritisk; archive check; RDR-18 pt 11 row 27 |''')

# group D
r(["M-12"],
'''| REQ-INT-001, REQ-DAT-008 | 0.25/n | RDR-18 pt 11 row 3 | ark | G7 |''',
'''| REQ-INT-001, REQ-DAT-008 | 0.25/n | T13 (archive format) with the archive check; RDR-18 pt 11 row 3 | ark | G7 |''')

r(["S-02"],
'''| D4 | RDR-18 pt 12; Q-37; JF-22 b | stricter |''',
'''| D4 | RDR-18 pt 12; Q-37 | stricter |''')

r(["C-25"],
'''| D11 | BG §5 | stricter | Fallback | REQ-DOC-006 |''',
'''| D11 | BG §5 | stricter | Fallback | REQ-DOC-006 (weak) |''')

r(["M-11", "C-25"],
'''| D12 | Trigger | stricter | Any named Region huvudman | REQ-DOC-006 | 0.5/n | OD-2 adoption; RDR-18 pt 11 row 28 (flag) | ark; Regionarkivet (written answer) | first production record |''',
'''| D12 | Trigger | stricter | Any named Region huvudman; evidence: Regionarkivet's written answer (fact 26), when received | REQ-DOC-006 (weak) | 0.5/n | OD-2 adoption; RDR-18 pt 11 row 28 (flag) | ark | first production record |''')

# group E
r(["M-16", "N-13"],
'''| E1 | JF-18 f; Q-38 | robust | Ledgers carry OSL 5:2 fields; neutral extract | REQ-DAT-014 | 0.15/n | Normal | reg; AR | none |''',
'''| E1 | JF-18 f | robust | Ledgers carry OSL 5:2 fields; neutral extract | REQ-DAT-014 | 0.15/n | Normal; plan §13 archive check (records-handling routine; RS 2019-0549 §2.6); RDR-18 pt 11 row 28 (flag: no type row for the register) | reg; AR; ark | none |''')
