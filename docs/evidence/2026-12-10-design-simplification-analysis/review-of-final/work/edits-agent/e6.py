r(["M-01", "M-02", "M-03", "M-04", "M-05", "M-06", "M-07", "M-08", "M-09", "M-10", "M-11", "M-12", "M-13", "M-14", "M-15", "M-16", "M-17", "M-18", "M-19", "M-20", "M-21", "M-22", "M-23", "M-24", "M-25", "C-01", "C-03", "C-04", "C-05", "C-06", "C-07", "C-09", "C-10", "C-11", "C-12", "C-13", "C-14", "C-15", "C-17", "C-18", "C-19", "C-20", "C-21", "C-22", "C-23", "C-24", "C-25", "C-26", "S-01", "S-02", "S-03", "S-04", "S-05", "S-06", "S-07", "S-08", "S-09", "S-10", "S-11", "S-14", "S-15", "S-16", "S-18", "N-01", "N-03", "N-04", "N-05", "N-06", "N-07", "N-08", "N-09", "N-10", "N-11", "N-12", "N-13", "N-14", "N-15", "N-16", "N-17", "N-18", "N-19", "N-20", "N-21", "N-22", "N-23", "N-24", "N-25", "N-26", "N-27"],
'''| 29 | Verification log count | 11 logs | 146 rows, 73 changed; row 12 an error correction outside the count |''',
'''| 29 | Verification log count | 11 logs | 146 rows, 73 changed; row 12 an error correction outside the count |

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
- M-08's hour and fee figures for A14, A36 and C12 need facts not on file.''')
