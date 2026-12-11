# Cluster c1-legal-process

## Notes

I verified this in a scratch copy at /tmp/claude-0/s/347011750638/scratchpad/cuts/c1-verify/repo; nothing in the repository was written. The guard edits for cuts 5, 17 and 49 and their fixtures pass: 115 guard tests, and tsc --noEmit is clean. The same run used a sample of cut watch rows and the G0 Lag column. B25 and B26 were placed in a scratch register as DBR-001 and DBR-002, with REQ-DOC-005 citing them back, and the design-basis guard passed. A negative test confirmed the guard actually parses them. Every anchor was counted with python3 -I and occurs exactly once at HEAD; the anchors added in this review were checked too. Evidence hashes and quotes match the filed files.

Cross-cut interactions:
- REQ-DOC-005 is edited by cuts 2, 5 and 17, each with its own anchor: the second sentence, the watch-list clause, and the end of the row with Verification.
- The plan §6 preamble paragraph is edited by cut 2 (first sentence), cut 5 (snapshot sentence) and cut 17 (appended paragraph).
- G0 pack §3:
  - Cut 17 adds the Lag column, rewrites rows 11 and 13 and adds row 20.
  - Cut 2 rewrites row 8 and cut 18 rewrites row 7.
  - Apply the column last, or append each Lag cell after the row edit.
- The G0 pack §8 checklist and §9 are edited by cuts 2, 5, 17 and 18.
- The plan G0 row is edited by cuts 1, 17 and 18; the plan §6 G3 row by cut 17.
- The sponsor template is edited by cuts 2, 5 and 11, with one version bump. If cut 20 rewrites it, carry these over.
- The RDR document gets history rows from cuts 2, 5, 11, 48 and 49; one combined row is fine.
- Cut 16 edits W-09's Action cell; cut 5 edits its other cells.

Version headers: cut 49 ends in-document versions of the working documents at the G0 baseline tag, so this change set still bumps them. The IPS bump (Binds-to only) leaves the ADR and G0 pack §1 naming IPS v0.6; update those in the same pass.

Dependencies:
- (a) Cut 17 keeps criterion 9, and criterion 1's hosting part, at G0 until A36 is validly drafted (M-08 fee test). Criterion 17 waits for cut 62/A15. Criteria 3 and 16 wait for cut 1.
- (b) The licence moves to G3, but the contracting chain stays at G0 because criterion 12 and PU-04 need the contracting party at G0.
- (c) Cut 5 relies on WCAG 2.2 AA (A28 belongs to the accessibility cluster) and routes W-26 to H25 (cuts 32/75).
- (d) Cut 4's breach procedure leaves the deadline to cut 3 (B27a, B27b).
- (e) Cut 11 settles the progress.md follow-up 'RDR-03 still says TREND checklist not on file'. Record that in progress.md.
- (f) CHG-0001 is shared with other clusters' held cuts. Its ändringsansökan, approval and arkivansvarig-answer fields stay blank.
- (g) D15 is not filed in this cluster. If a records cluster files it now, its confirmers per report §(l) are the arkivansvarig and the registrator, and its REQ row is REQ-DOC-005 (weak fit).
- (h) GB-42 and G0 criterion 20 are new; renumber them if another cluster takes the numbers.
- (i) The orchestrator replaces DBR-[B25] and DBR-[B26] everywhere with gap-free numbers: plan §6, REQ-DOC-005, the G0 pack §3, §8 a and row 20, trace.ts comments, and the index rows. It also bumps the register version with a history row (shared with cut 5's template edit).
- (j) B25 and B26 are in the G0 batch; adoption needs a later 'Adopts:' clause before any merge into main.

Left open:
- F11's 3–4 page G0 memo and F10's roles instrument.
- The texts of the e-mails themselves.
- SRC-LAW-13's status after W-13 is closed (open citation check).
- The README version column.
- The source register's SRC-GUIDE-05 crosswalk text, kept as a record.
- The checklist rows that cite WP19-T08 as a location.
- The G0 pack §10 summary listing ÄG-01 at G0.

## Verdicts

- cut 1: corrected — Disposition right and anchors unique. Corrected: the notes no longer write H27's recommended default into the plan or the JF list (under KI its JF-17 part is moot and the technical-storage limb is now JF-02 (iv), which the draft's default omitted); 'H decision' replaced by 'decision of the forskningshuvudman'; the KI form of the default moved to humanActions for KI's authorised representative; JF list version bump added.
- cut 2: corrected — Disposition and definition match §(f), F11, F10 and F05; all anchors unique. Added the missing G0 pack GB-19 location ('EXT-källor'); RDR rule 4 and the JF list sentence now also count sources cited by a gate-relied DBR; the JF list no longer says provisions 'become VER' under the lawyer's name (only 'can get' VER); noted that the 6 a § and Art. 6(3) statements survive the table removal in the system description body.
- cut 4: corrected — Apply-partly is right (most applied by the KI re-base). Added the missing plan §10.2 location, which still ports Egenvård's DPIA and Art. 30 formats (F02: controller's template pre-filled from donor text); other anchors unique.
- cut 5: corrected — Row choice matches F11 plus synthesis §(i) 14 and KI; guard edit and fixture verified in a scratch copy (pass, tsc clean). Missing locations added: plan §6 preamble snapshot sentence, plan §16 MDR row ('re-checked at G2, G4 and G5 (W-01)'), G0 pack §9 '(W-01 … W-30)', playbook §8 watch-list row, sponsor template W-01 timing (§7.1, §7.2, V-15) and JF-12 e's reliance on W-10/W-11.
- cut 11: corrected — Disposition right. Missing locations added where the plan set still states the guideline choice as fixed: RDR-20 Context (named in the run-1 F06 proposal), G0 pack FH-14, sponsor template §2.2 and §3.5. RDR-18 pt 4 now writes full SRC IDs. Q-11/Q-18 and REQ source pinpoints named as kept rationale.
- cut 16: corrected — The WP19-T06 append was superfluous: KI's Art. 6(3) basis and the HSL note are already recorded in plan §3, §4 pt 6, §8.1, Q-02, RDR-12, the roles memo and the system description. Location removed; the withdrawn T08 now points to where the conclusions are recorded.
- cut 17: corrected — B25 governs carrying, not where the plan puts a criterion; reasoning corrected. Moving the whole contracting chain to G3 conflicted with criterion 12 and PU-04, which need the contracting party at G0, so only the code licence moves to G3 (plus WP19-T14). The new plan G0 sentence on the e-mails had no G0 pack criterion: criterion 20 (Lag: nej) added. Letter E's condition aligned with §(j). Entry drafts verified against the guard in a scratch copy; Analysis paths completed.
- cut 18: corrected — The baseline paragraph said gate-criterion and REQ changes are recorded in 'the document's history', which contradicts cut 49 (no history rows in the plan or matrix after the tag). Reworded to git history, the RDR history and CHG. The missing WP00 Human-list anchor was added and the 'PI-approved' wording dropped (the G0 pack is not signed).
- cut 47: corrected — Disposition right; anchors unique. The draft's examples of instructions to move (the client.ts 'Info' fallback, the eligibility-sum.ts path) are already in plan §10.2 and WP13-T03. The definition now says to diff each prompt against §11 and expect few or no transfers.
- cut 48: corrected — Hold is right: the per-gate page filed with KI changes a records-handling routine (OD-9). But the REQ-DOC-006 location applied the held design, so it is removed. D15 is dropped from this change set: a held cut makes no design change, so the entry goes in the PR that applies it. The CHG-0001 text must not fill the PI's 'Ändringsansökan behövs?' field, so it is left blank.
- cut 49: corrected — Test edits verified in a scratch copy (pass, tsc clean). The Version-line note 'last in-document version' was premature, because this change set still bumps versions; it now says versions end at the G0 baseline tag. The RDR Binds-to wording is fixed. The plan's archive-points replacement now keeps the operative content: arkivförordningen 14 §, Riksarkivet's föreskrifter and the storage-method parenthetical.


# Cluster c2-ops-security

## Notes

1. Verification done at HEAD ee32ce3, writing nothing in the repository.
- Anchors. The spec's 139 anchors and the 11 anchors added here (G0 PU-02, ADR library list, roles memo P-12 and §10 serverloggar row, system description Uthållighetstest row, WP05-T02, the two REQ Verification-cell anchors, and the rest) each occur exactly once in their file. I checked them with python3 -I; the scripts are /tmp/claude-0/s/347011750638/scratchpad/cuts/c2-verify/anchors.py and check.py.
- Evidence. The SHA-256 of every evidence file was recomputed and matches. Every quote was found in the filed copies; for the PDFs I used pdftotext into scratch. The 72-hour quote is hyphenated across a line in the PDF.
- Entries. The five drafts as corrected (B27a, B27b, C18, A19, A15) were run through tests/lib/basis.ts checkDbrRegister. They were numbered DBR-001…005, the index rows were added, the back-citations of this spec were simulated, and CHG-0001 was simulated as existing. Result: no violations. checkIdsExist on the register text also passes. A negative run without CHG-0001 fails on DBR-004 (A19), as it should. The harness is /tmp/claude-0/s/347011750638/scratchpad/cuts/c2-verify/check.ts, run with node --experimental-strip-types; the corrected drafts are in /tmp/claude-0/s/347011750638/scratchpad/cuts/c2-verify/draft/.

2. Composer prerequisites.
- Create docs/changes/CHG-0001.md before or with the register entries, because A19's Change control cites it.
- Renumber DBR-[B27a], DBR-[B27b], DBR-[C18], DBR-[A19] and DBR-[A15] consistently in the drafts and in every location: plan, matrix, G0 pack, roles memo, JF list, system description and CHG-0001.
- History lines must not contain ';'.
- Index rows are given in each entry's 'why'.
- REQ-DOC-006 and REQ-DOC-005 then wait for every entry that cites them (M-25).

3. Shared cells. Each edit has its own non-overlapping anchor.
- G5 row: cut 15 'Pen-test highs closed.', cut 59 'Load test, time-travel/DST suite', cut 60 'and second restore drill passed.'.
- WP20-T01: cuts 3 and 15.
- WP02-T06: cuts 31 and 56.
- §7.4 Auth row: cuts 56 and 31.
- Q-27 row: cut 3 (default cell) and cut 62 (question cell).
- WP01-T06: cut 62 (lead-in) and cut 31 (framework list).
- REQ-SEC-010 and REQ-OPS-007: requirement cell plus Verification cell.
- G0 PU-02: cut 31's appended question sits at the end of the Vad bullet, apart from the L-14 'Servrar och lagring' correction earlier in the same bullet.
- §12 (cut 15) carries cut 59's wording; WP18 Acceptance (cut 59) carries cut 15's re-test job.
- REQ-DOC-006 (cut 3) cites B27b and A15; the G0 §7 Q-27 row (cut 3) also names A15.
- The ADR v1.6 history row covers cuts 31 and 58.

4. Archive dispositions.
- Only cut 60 is held. It gets notes at G3, G5, WP05-T02, WP05 Acceptance, REQ-OPS-002, REQ-OPS-011 and the system description, plus a CHG-0001 row whose arkivansvarig answer is left blank.
- Cut 15 is applied. F11 writes 'archive check' for C18, but the final report and review M-12 do not, and the reports are further instances of an existing row-28 record type. If KI's arkivansvarig treats the series as a new records routine, only the C18 part moves into CHG-0001, by a superseding entry.
- Cut 3 names the automated metric as the dated evidence that REQ-OPS-012 already requires. That is no change of records routine, and F08 gives 'Normal'.

5. Left to other clusters or the composer.
- G0 criterion 17 and the plan §6 G0 row (G0-core cut 17).
- KP-07 (Klara's NIS2 statement; G0-core cut).
- A14 (MCFFS 4:6 points in the G3 snapshot).
- A20, A21 and A22. If A22 is drafted, B27a's 72-h trigger can point to the release runbook's patch target.
- H35 (staff data, which now includes the monitor's two staff numbers).
- JF-01 h wording (cut 1 is flagged; if rewritten it should cover every login-free page that shows participants their own data).
- L-14 (the plan text that still says 'Servrar och lagring' is not on file: SRC-GUIDE-28, checklist, roles memo §5.1, G0 PU-02).
- The SMS-comparison hedges other than REQ-SCH-014 and RDR-21 pt 2.

6. No VER, approval, ethics, registry or signature field and no [ATT FYLLA I] field is filled.
- GB-10, GB-32, P-07, P-13, P-15, P-16, P-17, SB-35 and SB-36 markers stay as they are.
- docs/gates.json, rdr-01-status.json, CLAUDE.md, docs/evidence/ and the IPS are untouched. IPS F-30 stays accurate, so no T19 human act arises from this cluster.

7. Version bumps for the composer, one each:
- the plan, the matrix and the RDRs;
- the G0 pack, the roles memo and the JF list;
- system description v1.0-utkast;
- the playbook;
- the ADR (to v1.6);
- the sponsor MDR template;
- the register (index and entries);
- the new CHG-0001.

The progress.md log line and any 'Adopts:' clause belong to the composer and the owner.

## Verdicts

- cut 3: corrected — Disposition upheld. Every anchor occurs once at HEAD, and B27a and B27b pass the guard. Corrections: (1) The Q-23 default stated 'the PI accepts the deviation risk' as if it were the PI's answer. It now says the PI is asked at G0, and KP-04 routes the question to the PI with a recommended default. Before, the only route named was the PI question sheet under evidence/, which cannot be edited. (2) The roles memo monitor row asserted that the monitor 'är därför underbiträde', which is a role assignment reserved by method §5. It now says 'troligen', as the original did. Naming the monitor 'at G0' clashed with the roles memo, P-17 and SB-36 (all G3). It is now named before it receives the numbers, at G3 at the latest. (3) Q-23 is only partly closed by B27b (report §(b)), so the plan and G0 §7 say the response level is proposed closed, not the whole row. (4) Definition (e) misread run 1: its 'no daily records' already made the automated metric the dated evidence (agents/31 row 13 (d)). The archiveCheck is restated on that basis. (5) The B27b Frameworks cell gave KI's AR as the answerer of Q-23; per G0 §7 it is answered by Klara and KI's AR.
- cut 15: corrected — Disposition apply upheld. The verified F11 field table writes 'archive check' for C18. The final report (§(l) C18, completeness row 28) and review correction M-12 do not, and the re-test reports are further instances of an existing record type under row 28. So the cut does not clearly touch a records routine. The archiveCheck now says so and names the fallback. Corrections: (1) The G5 change added a gate criterion ('the monthly security re-tests have no open high finding') that is in neither the report, F07 row 139 nor C18. It is removed: no more than the cut. (2) The REQ-SEC-010 Verification cell change was optional ('may add'). It is now a precise location. (3) Two missing locations are added: roles memo P-12 (pen-test funding wording, the twin of GB-16) and a roles memo §10 production-action row for the operator's monthly production-host checks (T16).
- cut 30: corrected — Disposition upheld; the anchors and scope match F04 row 42 and agents/28 row 25. Correction: RDR-05 pt 8 and the definition said a triggered change needs 'a Kritisk-Studie CHG and an ethics amendment'. The trigger is decided before the G2 texts, and Kritisk-Studie applies only from G2 (plan §13). The text now says: an IPS review (T19), T14, a CHG (Kritisk-Studie once G2 has passed) and the ethics texts in the pilot application, or else a komplettering or ändringsansökan. This matches F02 row 57 ('ethics komplettering') and F04. The birth-year sentence is softened to 'not treated as' MFA, from run 1, so it states the design scope rather than a legal reading.
- cut 31: corrected — Disposition upheld. Corrections: (1) The 'why' called TOTP-as-MFA 'settled (step 1)'. Under the method, step 1 needs an approved RDR or a VER row, and SRC-LAW-13 is EXT. The 'why' now rests on the plan already having password plus TOTP as the mandatory MFA, so no new reading is adopted. (2) The spec said KI's AR confirms TOTP at G0 but routed that question nowhere KI sees it. A G0 pack PU-02 location is added, with the recommended default, at an anchor separate from the L-14 'Servrar och lagring' correction. (3) A location was missing: the ADR Decision library list 'zod; jose; otplib.' still named jose. It is made conditional on the deferred port, and the ADR v1.6 history row mentions it.
- cut 53: corrected — Disposition upheld. Corrections to the RDR-21 pt 2 text and the definition: (1) 'KI's prior written authorisation (Art. 28(2))' applies only if the new provider is a sub-processor; under 46elks-style controller roles it would not. It is now conditional. (2) The fallback order of the 2026-12-11 SMS provider comparison is analysis, not a decision (progress.md; Q-04). 'The fallback order … applies' adopted it. It is now 'put to KI's authorised representative'. Letter A question 12 was verified to ask about port-out.
- cut 56: corrected — Disposition, definition and all seven anchors upheld. Correction: the quote 'No REQ row and no law backs the feedback part' comes from run-1 agents/28-reconcile-F04 row 51, not from fields-strict F04. The 'why' and the sources now attribute it correctly, beside F04 row 84's 'Login MFA meets 3 kap. 15 § 2 even on the strict reading'.
- cut 58: corrected — Disposition upheld. Correction: the ADR and G0 §5 kill-criterion rows added a new trigger, 'or Klara names no maintainer and deputy'. That goes beyond the cut. Run-1 agents/32 row 54 says 'The ADR kill criterion still exists as text', with the single-maintainer risk stated in the G0 pack. It also, in effect, settles GB-10 ('Vad som gäller om beskedet uteblir', an [ATT FYLLA I] field for the owner and the PI). The trigger text is restored and only the action changes. The single-maintainer sentence moves to the ADR Consequences bullet, and GB-10 stays open. The WP03→WP02 alignment is kept: ADR v1.1 recorded 'Django switch before WP02'.
- cut 59: corrected — Disposition upheld. Corrections: (1) The REQ-OPS-007 Verification cell change was optional ('may become'). It is now a precise location to D:validation/soak-report.md. (2) A location was missing: the system description §3.3 'Uthållighetstest' row now carries the load steps and the before-RCT run, since the system description had no load-test row of its own.
- cut 60: corrected — Disposition hold-archive-check upheld: M-12 and F07 row 72 name the archive check for A19, and the quarterly real-data drills are a new routine that creates and deletes copies of study records (T13). Corrections: (1) A19's criterion 2 said 'the one possible conflict … is put to KI's arkivansvarig'. That admits a conflict, and under method §4 a conflict means no single stricter reading. It is reworded: no conflict with minimisation, and the deletion question is a T13 matter for the archive check (criterion 3), which criterion 3 now names. The criteria and Frameworks now agree on GDPR Art. 32(1)(c). The guard passes, and fails as expected if CHG-0001 is missing. (2) A held note at WP05-T02, where the drill scripts are ported, is added. The CHG-0001 row's plan-location list now matches the notes actually placed.
- cut 62: corrected — Disposition and all anchors upheld; A15 passes the guard. Correction: humanActions listed 'Klara states its position under cybersäkerhetslagen (KP-07)'. fields-strict F07 row 103 and F10 row 114 drop Klara's NIS2 statement under the G0-core cut, so it is not part of cut 62. The line is replaced by a pointer.


# Cluster c3-sms-scheduling

## Notes

Verification
- All 146 anchors were checked with python3 -I against HEAD ee32ce3: the spec's 143 plus 3 new ones (plan §7.2 worker row, RDR-10 pt 4, and the REQ-SAF-006 replay sentence). Each occurs exactly once in its file, and none overlaps another.
- A scratch copy of HEAD (/tmp/claude-0/s/347011750638/scratchpad/cuts/c3-verify/repo) took the edits the guards read: the corrected B20 entry numbered DBR-001 with its index row; its back-citations in REQ-ASM-006, RDR-09 pt 4, plan §15 Q-10 and plan §16 RSK-18; the REQ-ASM-009 cross-reference without a DBR ID; the RDR-04 Sources line and third bullet; the REQ-WDR-009 row; the I-06 row; the cut 23 vocabulary-guard change and fixture; and the cut 23 doc edits. All 133 guard tests and tsc --noEmit pass.
- The B20 draft avoids the guard's case-insensitive placeholder words ("name", "<…>"), and its evidence SHA-256 values match the filed files.

Placeholder
- DBR-[B20] appears in REQ-ASM-006, RDR-09 pt 4, plan Q-10, plan RSK-18, and the register index and entry. Replace it with the number the register assigns; IDs run without gaps across all clusters.
- REQ-ASM-009 deliberately carries no DBR ID.

Archive
- No cut in this cluster is archive-held, so the cluster adds no row to CHG-0001.

Shared text with other clusters (sequence or merge these edits)
- Cut 3 rewrites the daily dispatch check and the dispatch_alarm cell. Cut 6 keeps "the daily dispatch check" in REQ-OPS-012 and WP20-T01 as a slot for it. Cut 23 changes only "Due rows unclaimed > 10 min" in that cell.
- Cut 7 (single KEK, overwrite erasure) may restate the RDR-15 erasure-footprint Fate column and the key-custody table. Cut 51 changes only the inbound row and is now key-neutral.
- Cut 13 (one list generator) renames the reconciliation recipient in the same sentences that cut 6 edits: RDR-14 pt 6, REQ-RND-006, WP14-T05, plan §3, the G0 pack and the roles memo.
- Cut 39 (birth-year check out of the pilot) may edit REQ-ASM-009 and Q-10, where cut 9 appends text.
- Cut 59 edits the G5 "Load test" phrase that cut 33 extends.
- Cut 40 stays flagged. Cut 9 touches only RDR-09 pt 4.

Entries other clusters draft on rows this cluster rewrites
- C5 (14-day history) cites REQ-SCH-017, which cut 24 rewrites, so the rewritten row must cite C5 back.
- B13, C4 and E2 cite REQ-SAF-006, and E2 adds a column to the plan §8.1 inbound row. Cut 51 rewrites both.
- B28 (restrict_processing; OD-12) relies on the pause primitive that cut 50 keeps in REQ-WDR-009 and RDR-15 pt 3.

Retired vocabulary
- After cut 23, the guard refuses `claimed` (backticked) and lease_until in the plan, matrix, RDRs, playbook and IPS, history rows included.
- In version-bump rows, write "the claim state" and "the lease column" instead.
- The ADR is not scanned, and its 2027-02-19 row ("two-worker race") stays accurate.

Version bumps and history rows
- One per document for the whole change set: implementation plan, matrix, RDRs, playbook, ADR, register (its header says "no entry yet"), G0 pack (its line 41 also says "registret har ännu inga poster"), roles memo, system description and letters.
- This cluster does not edit the IPS.

Choices to confirm
- R17 (the crisis block versioned apart) is specified under cut 25 as its precondition. Merge it if another cluster also plans it.
- Cut 50's index predicate is "non-withdrawn", matching REQ-CON-003, not F08's NOT IN ('withdrawn','excluded').
- Cut 6 keeps the eligibility audit monthly, as the run-2 tables do.
- Cut 9 routes the RCT T1 decision to KI's authorised representative through the plan §14 phase B DPIA input, due before the rct-1.0 freeze. The pilot keeps its T1 call, so nothing lenient is relied on earlier.
- Cut 76 stores the send time only on the participant record.

Letter A
- Letter A gets question 13 (cut 9; report §(e2) fact 39) and revised questions 4 a and 5 b, with their A.3 and A.4 lines (cuts 52 and 24).
- progress.md plans to rewrite letter A as a direct DPA request. That rewrite should keep these questions.

Deliberately not edited
- RDR-21 pt 8 ("reconciliation through the history (RDR-03)") stays true under cut 24. Its retention wording belongs to the C5 and H5 work.
- WP03-T10 and RDR-03 pt 5 still say a block may show in "provider history". That stays true, because the operator's dashboard check is a provider-history check.

Open for the implementer
- Cut 51: an inbound message from a withdrawn participant's number is matched to that participant, as HEAD already does. Whether a receipt follows is governed by the withdrawal rules, not by this cut.

## Verdicts

- cut 6: disposition-changed — "apply-partly" should be "apply". The one sub-proposal the spec held back was moving the eligibility audit to the reconciliation points. That idea comes only from the run-1 reconciler (agents/29 over-engineering item 3). The verified run-2 rows drop it: F06 says only "Daily dispatch check plus one monthly conduct record", and F05 and F11 keep REQ-DEV-004 monthly. So the approved cut is applied in full. Also: the RDR-14 pt 6 text no longer carries the comparison "about five instead of about nine", and the by-arm counts come "from the process export", as F08 says. All 15 anchors occur exactly once.
- cut 9: corrected — Several fixes. (1) The B20 Design no longer names REQ-ASM-009, and REQ-ASM-009 gets a plain cross-reference instead of a DBR citation. Otherwise checkReqDbrGate would hold the PI's independent Q-10 function until B20 is confirmed; report §(l) B20 names REQ-ASM-006 only. (2) The OD-8 sentence was wrong: it would have flagged off the birth-year check. Until confirmation, the calls before T2–T4 stay in production. (3) Number confirmation at the T4 contact attempt is now explicit. (4) Readings and Why are stated so that the robust claim holds. (5) "Revisit if" no longer cites an identity_mismatch in the pilot, which has no T2–T4. The corrected entry, numbered DBR-001, passes every guard on a scratch copy of HEAD, back-citations included.
- cut 23: corrected — The spec renamed the WP03 spike tests away from "two-worker race", which left the ADR's 2027-02-19 kill-criterion row inconsistent. The playbook text now keeps "two-worker race" and says what the test covers, so the ADR needs no edit. Everything else holds. Every backticked `claimed` and every lease_until at HEAD has a location here. With the edits applied to a scratch copy, the extended vocabulary guard and its fixture pass.
- cut 24: corrected — A location was missing. The plan §7.2 processes table still lists "reconciliation" among the worker's jobs, which would contradict "no history client". It now names the periodic stale-row check. The disposition stands: under RDR-21 pt 2 after the re-base, both branches keep an account history, and if the history is off the design degrades to a recorded deviation. So the run-1 note "Needs H5 (a)/(c)" does not block the cut.
- cut 25: corrected — A location was missing. F06's R17 row names RDR-10, together with RDR-03 and REQ-INT-002/-012, as texts that change. RDR-10 pt 4 says "Crisis information is a versioned text in every page footer…" and now states that the block is versioned apart from the release. The disposition and the other locations hold.
- cut 33: upheld — The disposition, definition and locations match report §(f) row 33 and the F08, F06 and F11 rows. Every time-travel and fake-clock mention at HEAD is covered or still accurate: WP18-T01, plan §12 and ADR l.87 say "time-travel run" without "staging". All 13 anchors are unique.
- cut 41: upheld — This matches F06 run 1 item 23 and run 2. The REQ-DAT-004, RDR-18 pt 4 and WP16-T02 texts stay identical to each other. RDR-20's exposure-timing variable already stays out of the blinded package. All anchors are unique.
- cut 50: corrected — The spec said a STOPP that matches only withdrawn participants is "treated as unmatched". That conflicts with cut 51, which stores and matches such a message to the most recently withdrawn participant. The wording now follows F08: the STOPP has no effect (no withdrawal, no confirmation) and is stored and reviewed like any inbound SMS. This is applied in REQ-WDR-009, REQ-WDR-002, RDR-15 pt 3, the RDR-15 invariants, WP15-T03 and the definition.
- cut 51: corrected — (1) The key wording is now neutral ("as the key-custody ADR sets out"). OD-4 decided a single KEK and cut 7 removes the per-person data keys, so writing "that participant's data key" would have planted a conflict. (2) Without the SHA-256 fallback, the absolute claim "a replayed callback creates nothing" fails for a callback with no id, so REQ-SAF-006 gets a new location and the RDR-04 text is qualified. (3) The why and the sources record report §(h) item 7: inactive-only matching stays flagged, and this cut neither resolves nor worsens it.
- cut 52: upheld — This matches F08 run 1 item 22 and run 2. Every HMAC, query-parameter and HTTP Basic mention in the plan, the matrix, letter A and the roles memo is covered. The filed 46elks DLR page confirms the body `id` and that the response body is ignored. All 18 anchors are unique.
- cut 76: corrected — "At the call" would have stored the send time on a prospect before consent, which is a new prospect-stage data item. The participant record exists only from consent (plan §9.4). The text now says staff record the time on the participant record, asking by phone or at eligibility confirmation. This is applied in REQ-SCH-010, RDR-03 pt 1, WP09-T01, WP09-T04, plan §9.7 and the system description. The other locations hold.


# Cluster c4-dataprotection-consent

## Notes

I found no ground to change any disposition. Three cuts stay on hold for the archive check (7, 22, 72) and eight are applied (26 as apply-partly, because two of its parts were already in HEAD). The corrections are missing locations, wording, and entry details.

Validation. Every anchor, the original ones and the 26 I added or changed, occurs exactly once in its file at HEAD ee32ce3. Each is at most 420 characters, and no two anchors in the same file overlap (checked with python3 -I).

I applied the corrected location set to a scratch copy of the repository at /tmp/claude-0/s/347011750638/scratchpad/cuts/c4-verify/repo:
- the 11 entries went in as DBR-001…DBR-011, in the order C2, B1, B23, B8, B12, F1, F2, F4, F5, F6, MD8, with index rows;
- the CHG-0001 draft was added.
The whole vitest suite passes: 133 tests, including the design-basis back-citations, shared wording, traceability and regulatory docs. The merged location data are in /tmp/claude-0/s/347011750638/scratchpad/cuts/c4-verify/locs_fixed_out.json and the entries in /tmp/claude-0/s/347011750638/scratchpad/cuts/c4-verify/entries_fixed.json. Every evidence path, SHA-256 and quote in the 11 drafts was re-checked against the filed copies, and all were found.

Main corrections:
- Missing locations added in cuts 7, 10, 14, 26, 35 and 65.
- The G2 anchor in cut 26 now starts at the comma, which also keeps it clear of cut 2's VER sentence.
- RDR-13 pt 7 said \"adopted\" for an entry that is only proposed; fixed.
- JF-15 d still asked \"Räcker deltagarens egen uppgift?\", which contradicts B8's robust claim; it now carries a \"proposed closed by DBR-[B8]\" marker.
- B12 now cites REQ-CON-001, as report §(l) does.
- B23's Cost is now one-off 0 PD, as in §(l).
- The test sentence of cut 66 now sits in WP08-T05.
- The two RDR-21 (b) deletion instructions conflicted; they now read clearly.
- Swedish notes said \"snitt\" for a cut; they now say \"förenkling\".

Index rows (Plan items; each ID appears in the entry's Question or Design):
- C2: REQ-WDR-007, REQ-OPS-011, REQ-DAT-007, RDR-15, RDR-18, RDR-21
- B1: REQ-CON-001, RDR-12, RDR-13, WP19-T07
- B23: REQ-CON-001, WP19-T07
- B8: REQ-ENR-006, RDR-21, RDR-14, JF-15, JF-22
- B12: REQ-ENR-006, REQ-CON-003, REQ-CON-001, RDR-21, RDR-14
- F1: REQ-CON-008, REQ-GOV-003, RDR-13, Q-09, JF-05
- F2: REQ-GOV-003, RDR-13, JF-05
- F4: REQ-CON-009, RDR-13, Q-09, JF-05
- F5: REQ-GOV-001, REQ-GOV-003, RDR-12, JF-05
- F6: REQ-CON-002, RDR-12
- MD8: REQ-ENR-002, REQ-GOV-009, RDR-12, Q-16

Guard pitfalls:
- The PLACEHOLDER regex is case-insensitive, so the bare word \"name\" fails.
- History must not contain \";\".
- In a stricter-reading entry, the \"3 minor:\" clause must not name a PD figure above 3.

Coupling inside this cluster:
- REQ-CON-001's DBR-[B12] back-citation is a cut-14 location anchored on the row's trailing cells. It applies with or without cut 10, but the guard needs it whenever B12 is in the register.
- The F4 back-citation in REQ-CON-009 comes from cut 66.
- Cuts 10 and 26 edit JF-04 f with separate anchors.
- Cuts 7 and 14 edit WP19-T06 with adjacent, non-overlapping anchors.
- Cuts 7 and 74 edit JF-06 Planens standardantagande with separate anchors.
- Cuts 10, 14, 26 and 74 edit the G3 row with separate anchors.
- Cut 39's WP08-T01 edit keeps the data-key wording, because cut 7 is held.

Interactions with other clusters:
- Cut 47 (one starter prompt) may collapse playbook §9, which carries this cluster's WP02, WP08 and WP15 anchors; apply cut 47 after this cluster, or move these notes into its prompt.
- Cut 46 / REQ-OPS-013 and WP20-T06: these still say \"RCT interest page\"; I left them untouched on purpose.
- Cut 9: shares RSK-18 and Q-10 with cut 39, which edits only their birth-year parts.
- Cut 51: REQ-SAF-006 and RDR-04 still say \"per matched participant's data key\", so it depends on cut 7.
- Cuts 42 and 64: they touch the cut-7 register text (lock dumps; key file).
- Cuts 36 and 37: they share WP08-T07 and §7.6; cut 35 avoids the ALTCHA text.
- Cut 1: the JF \"Föreslås stängd\" markers do not change the JF order or §5.
- Cut 2: the G2 VER sentence is untouched.

Entries other clusters need:
- B21 (both bases) is attached to no cut. Cut 74 does not newly rely on it, because the plan already names both bases.
- C1, B28 and C3 back B23's clauses 2–4; B23 stands alone as the template test.

CHG-0001 is shared:
- C2's Change control cites CHG-0001, so the file must exist in the same change set. If C2 is dropped while cut 7 is held, also remove \"; DBR-[C2]\" from the cut-7 notes and from the CHG-0001 IDs.
- Hold notes are deliberately not placed inside the RDR-18 pt 11 table rows; CHG-0001 lists rows 8, 21 and 27 instead.

Version bumps are not specified here. One per touched document is needed: the plan, matrix, RDRs, register, JF list, roles memo, G0 pack, system description, playbook and checklist.

Open points:
- H30 gives Q-36's default as a side table, which conflicts with cut 72. The plan keeps its default with a hold note, and KI's authorised representative decides at G1.
- The IPS edits to F-14 (cut 35) and F-24 (cut 22) are human acts of the issuer with the PI.

## Verdicts

- cut 7: corrected — Hold upheld: OD-4 changes the destruction method and turns the erasure register into a destruction register (records routine, RDR-18 pt 11 rows 21 and 27), so CHG-0001 must hold it under OD-9. C2 passes the guard. Three places that change when the cut is applied had no hold note; notes were added there: WP19-T06 (DPIA pack: crypto-shredding), JF-06 e (the key-destruction question) and roles memo F6 (escrow of huvudnyckeln och datanycklarna, the Swedish twin of RDR-18 pt 8). The Swedish notes said "snitt", which is not a Swedish term for a design cut; they now say "förenkling". The CHG-0001 cut-7 row and its IDs field now list WP19-T06, JF-06 e and JF-14.
- cut 10: corrected — Disposition and definition upheld. Eight places at HEAD still named adult and youth texts or notices and were missing: JF-03 (disclosure rules), JF-04 f (text part), JF-20 (Vad planen innebär), JF-23 (ändamålen), roles memo §8 Orosanmälan ("ungdomsversionen"), and G0 pack §2 and §4 (two PI items and the DPIA/notice item). All eight were added. B23's Cost was changed to "one-off 0 PD" to match report §(l) (0/n) and the F02 row ("0 extra").
- cut 14: corrected — Disposition upheld, but some places at HEAD were missing. WP19-T06, the DPIA input, still lists options (a) and (b). RDR-21 pt 11 and roles memo §3.5 say "The choice"/"Valet" after the choice is gone. The JF list §3 table and the §6 G2 list still say "metoden mot dubbeldeltagande". The spec left JF-15 d asking "Räcker deltagarens egen uppgift?", which contradicts B8's robust claim; it now carries a "Föreslås stängd genom DBR-[B8]" marker. B12 now cites REQ-CON-001, as report §(l) does, with a back-citation location in REQ-CON-001. The two RDR-21 (b) deletion instructions conflicted and were made unambiguous. Swedish "snitt" became "förenkling".
- cut 22: corrected — Hold upheld. The cut moves DSR recording out of the system into KI's diarium (KI DHP 2.7.2) and removes the DSR-register type from RDR-18 pt 11 row 21, so it clearly touches a records routine. IPS F-24 is correctly left to its issuer with the PI. The only correction is wording: Swedish hold notes now say "förenkling" instead of "snitt".
- cut 26: corrected — Disposition and entries F1, F2, F4 and F5 upheld; they pass the guard, follow S-04 and M-17, and give F1 the authorised representative's confirmation. Fixes and additions:
- The G2 anchor left "by a named human, (RDR-13 …)". It now starts at the comma, which leaves the cut-2 VER sentence intact.
- RDR-13 pt 7 said "Stricter reading adopted by design" although DBR-[F2] is only proposed. It now says "Stricter reading by design".
- Missing guardian-path places were added: RDR-13 pt 4 ("by default"), JF-05 Bakgrund and Planens standardantagande, JF-04 f (guardian part), the G0 pack PI item on Q-09 (kept as the PI's decision, with F1 as the proposal) and system description §4 item 2.
- cut 35: corrected — Disposition and MD8 upheld; IPS F-14 stays a human act. The roles memo F0 row still described a fixed RCT intresseanmälningssida, and WP18-T01 still listed the interest page; both were added. The web-capture lists in REQ-OPS-013 and WP20-T06 were deliberately left as they are: they capture whichever public pages exist, and they overlap cut 46. The definition now says so.
- cut 39: upheld — The deferral matches report §(f) and N-22. Every birth-year reference at HEAD is covered or stays RCT-conditional (plan §9 row, IPS F-26). No entry is needed, the anchors are unique, and no archive subject is touched.
- cut 65: corrected — Scope-only cut upheld per S-07/H34, with the refusal rows kept. F6 passes the guard. One place was missing: system description §4 item 3 still described open-ended "frivilliga delar, t.ex. intervju". It was added, and its SB-10 marker is untouched.
- cut 66: corrected — Disposition and locations upheld. The spec's test sentence was left floating outside the inserted text of the REQ-CON-009 change, so no editor would place it. It is now part of the WP08-T05 replacement, and the REQ-CON-009 note points there.
- cut 72: corrected — Hold upheld: the cut changes the erasure footprint and the phone-block type of RDR-18 pt 11 row 8 (F02: T13 with the archive check), and Q-36 (b) is routed to KI's authorised representative (H30). The only correction is wording: the Swedish G0 note now says "förenkling" instead of "snitt".
- cut 74: upheld — Matches report §(f) and the F01/F02 rows (basis none). The notice columns keep RDR-18 pt 11 row 5, so no archive check is needed. Every study.controller, gdpr_task_basis, art13_notice and notice-log reference at HEAD is covered; the history rows are left alone. B21 is not newly relied on, because the plan already names both bases.


# Cluster c5-archive-records

## Notes

Verification result (refuting verifier, 2026-12-11). Every anchor in the corrected spec was checked against HEAD ee32ce3 with python3 -I and occurs exactly once (the CHG-0001 rows are new). The corrected spec was then applied in full to a scratch copy of the repository (/tmp/claude-0/s/347011750638/scratchpad/cuts/c5-verify/repo2; entries numbered DBR-001 for C16 and DBR-002 for D9, with index rows and CHG-0001 built from the skeleton and the five rows), and the full guard suite passed (9 files, 133 tests), including the register parse, back-citation, archive-row, role and evidence-hash checks; a probe confirmed both entries were parsed. The SHA-256 of the three evidence files and every quoted passage were checked against the filed copies (DHP p. 43 and p. 47, RA-FS 2009:1 3 kap. 2 § and 4 kap. 1 §, CONSORT-EHEALTH p. 5 item 5-vi). Nothing was written in the repository (git status clean).

Corrections made. (1) Cut 46/D9: the drafted CI check passed a WACZ package, which is a ZIP container holding JSON index files; RDR-18 pt 8 (d) and (e) and the CLAUDE.md rule (no JSON in archive exports until KI confirms) exclude that, so captures are delivered as uncompressed WARC 1.1 until KI accepts WACZ through KA-03, the capture metadata go in the warcinfo record and the CSV manifest, row 29's format cell says so, and D9's Change control no longer claims a CHG for a Normal change; the playbook WP20 prompt and the system description (which named only the public pages) are added. This is a pre-existing tension at HEAD (row 29 and REQ-OPS-013 list WACZ beside pt 8 (d), (e)); the correction chooses the WARC option already in the list and leaves WACZ to KI. (2) Cut 43: the G0 pack location was mislabelled §7 (it is the §4.4 'Senare grindar' row Q-17 b), and the §7 row Q-17 part (b) also gave G4 for row 12, so it is added. (3) Cut 69: the 10:2a part is H4's recommended default, so the RDR-21 pt 3 bullets, plan G3 and WP19-T06, the roles memo and KP-07 now say 'by default' and the G3 criterion requires the assessment, not its form. (4) Cut 71: Q-28 is closed by the PI with the owner drafting (G0 pack §7; report §(l) intro), and the PI question sheet item 18 asks the PI to confirm; so letters B and C are 'not sent by default; the PI decides', which is what letter C already says (moot by default, per the KI re-base note), and letter C's overview row is no longer edited. (5) Cut 8: REQ-DAT-016 now says that with the flag on the export delivers the stored rendering; the playbook WP16 prompt names the flag; CHG-0001 row 8 says D3 is drafted when the row is applied, if still needed. (6) Cuts 42, 43 and 64: the CHG-0001 rows' lists of consequential locations are completed from a grep of docs/ (RSK-19, JF-07 a, JF-14 d, JF-19 a and the SRC-LAW-19 row for dumps; REQ-DOC-009, WP18-T10 and KA-11 for the map; plan §7.6, JF list §2 and W-02 for the key file).

Upheld. The dispositions: cut 8 apply-partly (C16 built default-off under OD-12; the format simplification held, as the KI re-base note says cut 8 rests on the strict format defaults pending KI); cuts 34, 44 and 45 moot under KI (KI re-base note; HEAD already reflects them: WP20-T07 withdrawn, KA-02 and KA-10, the Region drafts marked Utgår); cuts 42 and 64 held (storage and export kinds, RDR-18 pt 11 row 24 and row 8; T13); cut 43 apply-partly (the coarse map and data-driven gallring touch the retention map, which T13 names, so they are held although the KI re-base note says 'applied with DHP rows'; only the J/L timing alignment is applied, which fixes a real HEAD inconsistency: RDR-18 row 12 and RDR-21 pt 8 need KI's decision before the first participant SMS while KA-02 and Q-17(b) said G4); cut 46 apply-partly (the cut is not made; only D9's addition and entry are applied); cut 69 apply-partly (register extract held, N-13). The C16 conflict (report §(i) 6 and S-06 recommended the trigger on by default; OD-12 says off unless KI requires it) is resolved for the owner, with S-06's point kept: KI's written decision before the first production consent is part of confirming DBR-[C16], and the existing G3 criterion on design-basis entries blocks go-live without it.

Shared pieces and order. CHG-0001 (docs/changes/CHG-0001.md) is created once; its skeleton is under cut 8, and cuts 42, 43, 64 and 69 add rows. Other clusters that hold cuts (for example cut 7, OD-4, and any backup or retention cut) add rows to the same 'Held cuts' table and extend its IDs field. The two generic pointers (KI question list §2 and WP19-T15) and the docs/README.md row for changes/ are under cut 8. Every touched document needs one version bump and one history row for the whole change set: plan, matrix, RDRs, register (index rows and the '(DRAFT: no entry yet)' header), KI question list, G0 pack, roles memo, letters, ADR, playbook and system description. Suggested index rows: '| DBR-[C16] | Consent-record renderer with a default-off consent-time trigger | robust-design | proposed | REQ-DAT-016, RDR-18, JF-21 |' and '| DBR-[D9] | Participant token pages captured per release as web archives | stricter-reading | proposed | REQ-OPS-013, RDR-18, WP20-T06 |'.

Entries not drafted, and why. E1 (register extract) is drafted only when CHG-0001 row 69 is applied (confirmers registrator, authorised representative and arkivansvarig; plan §13 archive check; RDR-18 pt 11 row 28). D1 and D2 are KI decisions after the re-base. D3 is not needed now (WP10-T04 already renders each release to PDF/A at approval); CHG-0001 row 8 records that it is drafted when the row is applied, if still needed. H4 and H28 are huvudman decisions, not entries.

Interactions with other clusters. Cut 1 stays flagged, so cut 69 keeps 'OSL outsourcing opinion received' in plan G3 and RDR-21 pt 3. Cut 27 and D10 touch REQ-DOC-009 and WP18-T10, which CHG-0001 rows 8 and 43 list; the cluster doing cut 27 should check whether its schema-document format change is also an archive-format change for CHG-0001. Cut 7 (OD-4) shares the overwrite path with cut 43's data-driven retention.apply(), and cut 42 removes the dump check in WP05-T12 and RDR-15 pt 5. E2 (provider timestamp, H28), if drafted elsewhere, sits next to REQ-DAT-014's held note. B2 (participant copy of consent) refers to 'the C16 PDF/A if its flag is on', which is consistent.

Editor cautions. Several anchors are prefixes of their replacements (REQ-OPS-013 Verification cell, RDR-18 pt 8 item (h), letter B heading, every CHG append): apply each location exactly once. The REQ-DAT-012 anchor ends with ' |' so that it is unique. Cut 43 and cut 69 both edit the plan §6 G3 cell at different anchors. The ARCHIVE_POINTS paragraph (plan §6, RDR-18 pt 12) is not touched, and no location is in the three Utgår drafts. Nothing is filled in: no VER, approval, ethics, registry, signature or ATT FYLLA I field (KP-07 keeps GB-36; K-01, K-09, K-10 unchanged), and CHG-0001's answer columns stay blank. New Swedish text uses å, ä, ö and names roles only.

Scratch files: /tmp/claude-0/s/347011750638/scratchpad/cuts/c5-verify/ (spec.json, correct.py, correct2.py, corrected.json, final_out.json, apply.py, anchors.py, repo2/).

## Verdicts

- cut 8: corrected — Disposition upheld (C16 built default-off under OD-12; the format simplification held for the archive check, as cut 8 rests on the strict format defaults pending KI). Corrected: REQ-DAT-016 now says that with the flag on the archive export delivers the stored rendering (the draft read as if export-time rendering still happened); the playbook WP16 prompt location was missing; CHG-0001 row 8 records that D3 is drafted when the row is applied and labels the G0 pack rows correctly. C16 draft passes the guard as DBR-001.
- cut 34: upheld — Moot under KI per the progress.md re-base note; HEAD already withdraws WP20-T07, the playbook says T07 is withdrawn, JF-19 d is Utgår and KA-10 asks KI with the default no. No location needed.
- cut 42: corrected — Hold upheld (drops a stored record type, RDR-18 pt 11 row 24, and changes the decommissioning route; T13). The CHG-0001 row missed consequential locations found by grep: plan RSK-19, JF-07 a, JF-14 d, JF-19 a and the matrix SRC-LAW-19 row.
- cut 43: corrected — Split upheld (coarse map and data-driven gallring held under T13; J/L timing applied, fixing the HEAD mismatch between RDR-18 row 12 / RDR-21 pt 8 and KA-02 / Q-17(b)). Corrected: the G0 pack location is §4.4 (not §7), and the §7 Q-17 row part (b) also gave G4 for row 12 and was missing; CHG-0001 row 43 adds REQ-DOC-009, WP18-T10 and KA-11.
- cut 44: upheld — Moot under KI per the re-base note; the gallringsframställan is Utgår and KA-02 asks KI for one decision per uncovered type. The surviving J/L timing is handled under cut 43.
- cut 45: upheld — Moot under KI: the samråd with Regionarkivet does not apply (OD-2, OD-3 dropped; samrådsunderlag Utgår); the KI question list KA-01…KA-14 is at HEAD.
- cut 46: corrected — Reversal by D9 upheld (stricter reading, all five criteria hold; DBR-002 passes the guard). Corrected because applying it as drafted would break the archive-format non-negotiable: the CI check accepted a WACZ package, a ZIP container holding JSON index files that RDR-18 pt 8 (d) and (e) exclude until KI confirms; captures are now uncompressed WARC 1.1 until KI accepts WACZ (KA-03), metadata go in warcinfo and the CSV manifest, row 29 format cell aligned. D9 Change control no longer claims a CHG for a Normal change. Playbook WP20 prompt and system description locations added.
- cut 64: corrected — Hold upheld (removes an export kind, RDR-18 pt 11 rows 24 and 8; T13). CHG-0001 row 64 now also lists plan §7.6 two-person actions, the JF list §2 and matrix W-02; humanActions no longer asserts which roles the cut needs beyond the archive check, and notes that the AR approves RDR-18 with whichever pt 3 stands.
- cut 69: corrected — Split upheld (10:2a part applied; register extract held per N-13). Corrected: the 10:2a placement in the DPIA is H4's recommended default, a decision for KI's authorised representative, so RDR-21 pt 3, plan G3 and WP19-T06, the roles memo and KP-07 now say 'by default', and the G3 criterion requires the assessment recorded, not its form.
- cut 71: corrected — Q-28 is closed by the PI with the owner drafting (G0 pack §7; report §(l)), and the PI question sheet item 18 asks the PI to confirm that the REDCap letters are not sent. The draft removed the PI's decision ('PI avgör' deleted). Corrected to 'not sent by default; the PI decides', matching letter C at HEAD, which is moot by default per the KI re-base note; the letter C overview-row edit is dropped.


# Cluster c6-trial-methodology

## Notes

All anchors were checked with python3 -I against HEAD ee32ce3 (133 from the input spec, plus 23 added or split here). Each occurs exactly once in its file and is at most 420 characters long. The one empty anchor is the new file tests/lib/trace-report.ts: package.json already declares `trace:report` → tests/lib/trace-report.ts, but the file is missing.

No cut in this cluster is held for the archive check, so CHG-0001 gets no row from it. No cut needs a register entry. The cuts rest on:
- owner decisions (OD-1; 'Approve all 77');
- PI facts and decisions (Q-11, Q-01, Q-34);
- H25, a step-6 decision in report §k;
- rows the fields-strict tables mark no-open-question or confirm-fact.

Main corrections:
1. Cut 12, non-file T: entries. Without the non-file rule, REQ-SEC-008 ('T:CI audit job') would derive to implemented with no evidence. Simulated derived statuses at HEAD, with the correction:
   - REQ-OPS-010 goes from in-progress to planned;
   - REQ-FBK-006 stays in-progress only once its deny-list tests are named;
   - REQ-ELG-002, REQ-INT-010, REQ-SEC-014 and REQ-GOV-012 go from planned to in-progress, held by an RDR.
   WP01 should give REQ-SEC-008 a file path when its CI audit job lands.
2. Cut 12, the line-398 fixture. The fixture test 'flags a primary WP listing its REQ only under Contributes…' must change its Status cells to '—'.
3. Cut 13, KTA recipient. If KTA is the list generator, it supplies the file only and gets no reconciliation report (T11).
4. Cut 13, missing locations: letter D heading, subject line, Q1, the D.3 bullet, K-13, the ADR row, the JF-22 line and the system description line.
5. Cut 32: ADR line 87, the G0 §B line, and T01 item (3) worded neutrally for cuts 33 and 59.
6. Cut 27: the provenance table is checked at each release tag, and the GC row gets a pointer to the table.

Interactions with other clusters:
1. Cut 6 (event-triggered reconciliation) edits the same sentences as cut 13: plan §3 row, WP14-T05, REQ-RND-006, RDR-14 pt 6, roles memo §9, the G0 pack §4.5 'Senare' paragraph and REQ-OPS-012/WP20-T01. Apply cut 13's role rename together with cut 6's cadence. Cut 13 writes the cadence neutrally ('at the points RDR-14 pt 6 sets'; 'avstämningsrapporten (RDR-14 p. 6)'). WP20-T01 also carries cut 63's edit.
2. Cut 64 rewrites RDR-18 pt 3 and the roles memo F4 row. Cut 13 changes 'never to either statistician', and cut 73 changes the F4 rater sentence; the substrings differ.
3. Cut 55 overlaps cut 73 on REQ-FBK-007 and RDR-05 pt 6. Use cut 73's wording; cut 55 adds only the history list.
4. Cut 75 (monitor; H25). Cut 32 places the single H25 line (G0 pack §4.1 'Roller' row and the §B G0 line). Cut 75 should not add a second one.
5. Cuts 33, 59 and 15 edit the rest of WP18: T02–T04, the rest of the WP18 Acceptance line, the third §12 sub-bullet, the playbook WP18 prompt's soak/chaos/load part, the G5 'Load test, time-travel/DST suite' sentence and the system description 'Uthållighetstest'/'Säkerhetsgranskning' rows. The anchors here are disjoint substrings, and cut 32's T01 item (3) no longer says where the time-travel run happens.
6. F10's 'staff test phones → project test SIMs' change edits WP18-T08 and the G5 row. The anchors here stop before 'with staff test phones'.
7. Cut 47 (one generic starter prompt) may remove the per-WP prompts in playbook §9. The WP14, WP16 and WP18 prompt edits of cuts 13, 27, 32 and 63 then lapse.
8. Cut 71 (REDCap letters; letter C moot) and cut 13 both touch Q-28 (plan §15, G0 pack §7, ÄG-07). Cut 13 removes only the KTA part.
9. Cut 48 may rewrite the RDR rules section. Cut 12 changes only rule 1's 'may not be set to'.
10. Version bumps. Each touched document gets one bump and history row per change set (progress.md L-14 note), unless cut 49 removes headers from working documents. The touched documents are: plan v0.11, matrix v0.12, RDRs v0.11, playbook v0.9, G0 pack v0.7, roles memo v0.7, JF list v0.6, letters v0.5, system description v1.0-utkast v0.5, sponsor MDR template v0.4, summary-for-researchers v0.1 and ADR v1.5 (cuts 13 and 32 share one ADR bump).
11. Cut 12 and the other clusters' register entries:
   - Today checkReqDbrGate fails any implemented row (REQ-DOC-001–003, -010, REQ-GOV-006) that cites an unconfirmed entry, so entries must cite planned or in-progress rows.
   - After cut 12, such a row is held at in-progress instead.
   - If entries land before cut 12's code, the old rule still applies.
   - Land cut 12's code, the 190-cell Status edit and the §1 rewording in one commit.
12. Cut 19's snapshot uses cut 12's `pnpm trace:report`. Without cut 12, use the checkMatrix output.
13. Left unedited on purpose:
   - design-basis-method §6/§7 and register line 35 ('set to implemented'): owner-adopted v0.4 text, still true;
   - the CLAUDE.md Conventions lines: a human act, listed under cut 12;
   - G0 pack lines 141, 308 and 523: still true;
   - WP00-T03/T10/T11 task texts: done tasks, history;
   - IPS F-22 ('CONSORT counter') and the IPS 'randomisation statistician' wording: issuer with the PI;
   - frågor-till-PI.md and source-verification-checklist rows 990/1027: still true;
   - the Utgår governance files.
14. Rule 7(b) at HEAD and at G1:
   - At HEAD it passes: every RDR-01-area ID in a test title is in tests/docs/ or in tests/study/boundary-invariants.test.ts, which REQ-MDR-001/002 (WP00) name.
   - The WP03 spike is due 2027-02-19, after G1 on 2027-02-15. Its REQ-SCH-titled tests fail CI on the branch until rdr-01-status is a not-MDSW position. That is the intended G1 sequencing.
   - The guard set is broad: anyone may add an RDR-01-area title to boundary-invariants.test.ts, so reviewers should watch that file.
15. Pre-existing, not this cluster's change: the Swedish area lists in G0 pack line 177/652 and sponsor template line 52 omit DEV, which matrix rule 7 lists. The cut 12 edits keep their lists as they are.
16. Pre-existing gap: progress.md's WP00 task table has no T11 row.

## Verdicts

- cut 12: corrected — The disposition and the scope are right under OD-1: no entry and no archive hold. The derivation itself had defects.

1. Under the spec's own semantics, REQ-SEC-008 ('T:CI audit job', no RDR) would derive straight to implemented with no evidence. A simulation over the 190 rows at HEAD confirmed this. Corrected: a T: entry that names no test file is not evidence, and rule 8 applies when no T: test file is named.
2. Missing location: the fixture test 'flags a primary WP listing its REQ only under Contributes…' (study-traceability.test.ts line 398) uses Status 'planned' with an exact toEqual. It would fail under the hand-status rule.
3. Wrong fixture expectation: in the 'every rule violation' fixture, REQ-AAA-001 derives to planned (its test file has no title with the ID), not in-progress.
4. The design-basis fixture's 'T:x' must name a test file.
5. Three edits had no anchors of their own. They now do: the basis.ts header bullet, the doc comment above checkReqDbrGate, and design-basis.test.ts lines 577 and 579.
6. testFiles is limited to test files, excluding the tests/lib helpers.
7. Added the G0 pack (FH-06 'Om det dröjer', the §5 G1 row) and sponsor template line 52, which must state the new consequence of rule 7(b) for the PI and KI.
8. Listed the six derived-status differences at HEAD.

All anchors occur exactly once at HEAD.
- cut 13: corrected — The disposition and the definition match report §(f) row 13 and the F06/F10 rows. Several locations were missing:
- letter D's heading, subject line and question 1 (still 'randomisering som tjänst');
- the D.3 bullet citing 'fråga 2–4' after questions 3 and 4 are deleted;
- the K-13 row, orphaned when its marker leaves D.1 (kept and marked 'Utgår', not filled in);
- the ADR options row ('Ask KTA as option value (Q-28)');
- the JF-22 line 'exportflödet till statistikerna';
- the system description recipients line 'statistikerna'.
Edits that had shared one anchor are split into locations with their own unique anchors: Q-11 'two different people', the G0 pack 'stämmer av' sentence and the Q-11 answerer cell.

Run-1 F06 item 2 limits KTA to supplying a list file. The spec would nonetheless have routed the reconciliation report to KTA as list generator, a new external recipient (T11, RDR-18 pt 13). Corrected: KTA receives nothing back, and the PI names an in-group member for the report. Added to plan §3, RDR-14 pts 2 and 6, the roles memo and ST-01.
- cut 19: upheld — The disposition, definition and locations match report §(f) row 19, the synthesis, F11 item 5 and F05 item 40. A grep finds the per-gate audit only in playbook §6 and the snapshot rule in plan §6. Both anchors occur exactly once. No entry or archive hold is needed.
- cut 27: corrected — The disposition is right. Two corrections:
- The provenance-table check is narrowed back to 'at each release tag'. F11 item 27 says 'checked at tag time'; the spec's 'each tag that changes ported code' would skip tags that change the covering tests named in REQ-GOV-010.
- Added the plan §6 GC row ('CONSORT item-10 change log') with a pointer to the 'Ändringar efter studiestart' table.
All other anchors are unique and the changes are precise.
- cut 32: corrected — The disposition is right: H25 is a step-6 PI decision (report §k), so there is no entry. Three corrections:
- Missing location: ADR line 87 still says the pilot's performance qualification covers pilot paths and names the staging OQ.
- T01 item (3) named 'staging runs (time-travel, soak, load)'. Cut 33 moves the time-travel run to a CI simulation, so it is reworded to stay true after cuts 33 and 59.
- The H25 line sat in the G0 pack's 'Senare grindar' table with 'G0' as its deadline but was not listed among the G0 decisions. Its deadline cell now says the default holds until the PI answers, and the §B G0 line lists it as recommended.
- cut 63: upheld — The definition matches F06 item 27 and the fields-strict row: one view, one characterisation test, the arm split only in exports, and RDR-09 masking. All five locations are found by grep and their anchors are unique. IPS F-22 needs no edit. No entry or archive hold is needed.
- cut 70: upheld — The definition matches the F01/F10 rows. The three locations (REQ-STU-001, the §8.1 sub_study kind, the G2b row) are the only ones that change; the other G2b and focus-group mentions stay true. WATCH_GATE_RE keeps G2b. Not an archive subject, since the platform never held focus-group data.
- cut 73: upheld — The definition matches F02, F04 and F06 and F06 item 28 (deferred to G4, metadata and bodies kept). Grep confirms the rater export appears only in the four locations given. The archive reasoning holds: the export is not an RDR-18 export kind or pt 11 row, and no stored record is removed.


# Cluster c7-care-mdr-safety

## Notes

Verification (scratch: /tmp/claude-0/s/347011750638/scratchpad/cuts/c7-verify/, nothing written in the repository):
- All 140 original anchors were re-checked against HEAD ee32ce3 with python3 -I. Each occurs exactly once and is at most 420 characters.
- The 25 anchors added or changed in this verification were checked the same way, and each occurs once. Two merge into existing locations: the §2 heading rename and the Art. 62(1) sentences. The T-10 location now uses a wider anchor that replaces the spec's.
- No new anchor falls inside a ranged edit of this cluster. The §4 heading (line 280) lies outside the §4.1–§4.7 range.
- The five drafts (MD1, A10, MD7, F8, MD2) were run through the repo's own checkDbrRegister (tests/lib/basis.ts) via node --experimental-strip-types:
  - MD1 and MD7 were run as corrected.
  - With the back-citations simulated (DBR-001…005), the guard reports no violations.
  - Without them, it reports exactly 16 missing back-citations. Each is placed by a location above: REQ-GOV-007 (cuts 20, 68), RDR-01 (cuts 20, 68), REQ-SAF-005 and -009, RDR-10, REQ-SAF-001 and -004, REQ-FBK-004, REQ-INT-001, RDR-05, RDR-06, plan Q-29, REQ-MDR-005.
- Evidence files exist and their SHA-256 values match. The quotes were located in the filed copies:
  - Afa application: pages 1, 2, 5 and 7, read via pdftotext into scratch.
  - OSL 12 kap. 2 § wraps over l.1569–1570.
  - EPM "Några exempel på vanliga bilagor är:" is at l.820, so F8 now cites l.820–822.
- When numbering, replace every DBR-[id] placeholder in all files and add the index rows. Do not use the word "name" in entry fields: the guard's NAME regex is case-insensitive.

Shared files and version bumps:
- The template takes edits from cuts 20, 21, 38, 67 and 68. Give it one bump, 0.4→0.5, with Datum 2026-12-11, and one Versionshistorik row that lists all five cuts and says no [ATT FYLLA I] or signature field was filled.
- REQ-GOV-007: cuts 20, 21, 68. RDR-01: cuts 20, 21, 67, 68. RDR-10: cuts 29, 54. RDR-11: cuts 29, 77. Plan Q-29: cuts 29, 55. Plan RSK-01: cuts 21, 68.
- System description: line 39 (cut 21), line 122 (cuts 29, 54), Spårbarhet (cut 21). JF list: JF-01 (cuts 29, 77), JF-03 f (cut 29), §1 and Spårbarhet (cut 21).
- Each document bumps its version once for the change set: plan, matrix, RDRs, template, G0 pack, JF list, roles memo, system description, playbook, ADR (1.5→1.6), README. The IPS gets no content edit.

Main corrections to the spec (reasons in the verdicts):
- Cut 21 missed the full MDSW route text in the system description §1 MDR paragraph, plus SRC-LAW-09 in three Spårbarhet lines and the JF list.
- Cut 55 would have had WP11 build a function with no IPS row behind a flag; that trips T19 at build time.
- Cut 20's MD1 clause was in the wrong T-10 cell, and the RDR-01 item 2 edit would have left a duplicate sub-bullet.
- Q-29 and the KI-journal case are no longer presented as decided for the controller.

Pending human IPS edits, issuer with the PI (all under T19; they can be bundled into the IPS v1.0 edit before G2):
- §3 coverage of the earlier-feedback list (cut 55); it is not built until then.
- §2, §3a Monitoring and F-10 (cut 54).
- F-16, §2 and §3a, only after the PI's H6 decision (cut 38).
- Optionally, F-08 and §3a 'feedback/safety SOP' wording (cut 29).
- F-25, only if cut 57 is released.

Interactions with other clusters:
- Cut 2: V-06 and the gate VER list must cover C-427/24 paras 23 and 26–28 (MD1, MD2). Cut 21 rewrites the G0 pack FH-09 "V-01–V-16" line; coordinate if cut 2 narrows it further.
- Cut 5: cut 38 edits W-27's action. After cut 21, W-01's action ("update the route wording in RC-27 and RDR-01") becomes a re-baseline item; align it when the watch list is cut.
- Cut 26: RDR-13 pt 9 (guardian consent if the stop condition fires) is left to cut 26's MDR guardian clause. It is consistent with cut 21's informational line.
- Cut 1 (flagged): JF-03 f and JF-01 d stay in the order. A10's note says so.
- Cut 19: the template §7.3 text (cut 67) keeps a G4 delta check, with a full re-assessment only on change.
- The clinician handbook (REQ-SAF-009, RDR-10 pt 5–6) also carries A11, B11, B6a/B6b, B7 and H3/H29 from other clusters. Reuse cut 29's wording there; REQ-SAF-005 and -009 will then hold several back-citations.
- MD3, MD5, MD6 and MD8 are MD-group entries with no cut here and belong in the G2 batch. MD6 should be drafted against the new outline (template T-09/MK-11, REQ-GOV-007).

Held and flagged:
- Cut 57 is held. Its CHG-0001 row follows the 'Held cuts' table format of the archive cluster's draft (c5): Cut | Proposed change | Archive subject; RDR-18 pt 11 rows | Locations | Arkivkontroll answer | Datum. The c4 cluster drafted different columns, so the integrator must merge both into one CHG-0001.
- H12 (where a safety-call note is kept) is a KI records decision outside cut 29 and needs its own archive check.
- Cut 40 is flagged with no edits. Its route to the PI stays frågor-till-PI.md items 10 and 37.

Nothing under docs/evidence/, CLAUDE.md, gates.json or rdr-01-status.json is edited, and no VER, approval, signature or [ATT FYLLA I] field is filled.

## Verdicts

- cut 20: corrected — Disposition upheld. Fixes: (1) the MD1 fact clause sat in the T-10 'Talar emot' cell, where it argues for relevance; moved to the decision cell as F05 specifies ('inside the T-10 decision line'). (2) RDR-01 item 2 instruction would have left the old 'intervention content' sub-bullet as a duplicate; now replaces the lead line and both sub-bullets. (3) The Läsanvisning edit told the editor to 'update every remaining cross-reference'; replaced by explicit locations: §1.2 MK-20 bullet ('bör' to optional), MK-04 row (§4.6), §9 reviewer row label, §4 heading, and the §2 heading rename merged into the §2 location. (4) Missing G0 checklist line 763 ('metoden godtagen (D-01)'). (5) Spårbarhet: BL-29 added to the removals, and SRC-GUIDE-14 is removable only with the §1.6 trim (cut 21). (6) §3.4 now keeps the possible F-16 exception; §3.5 keeps 'promemorian styr dem inte' and 'utanför systemet'. (7) MD1 criterion 4 stated the G2 signature as point of no return, contrary to §l and F05 ('none'). All anchors re-checked: each occurs once at HEAD.
- cut 21: corrected — Disposition upheld. Missing locations, where the full route text or SRC-LAW-09 would survive in G2-relied documents: the system description §1 MDR paragraph (it repeats the whole route), the plan §3 roles row (RDR-01 item 5 still described as naming the manufacturer), the JF list §1 bullet and its SRC-LAW-09 source row, the Spårbarhet lines of the JF list, the system description and the G0 pack, the template §1.6 list of filed route statutes, and RSK-01's 'neutral route wording'. Also, the spec kept 'whether an MDSW conclusion makes the RCT an Art. 62(1) investigation' in RDR-01 item 5 and template §7.2. That is route detail run 1 defers, so it moves to the re-baseline list, which also names minors' consent. RDR-13 pt 9 is left to cut 26 (MDR guardian clause).
- cut 29: corrected — Disposition and A10 upheld (guard dry run clean). Fixes: REQ-SAF-009 and RDR-10 pt 6 wrote 'Q-29 option 1' as if the PI's H8 decision were taken; now 'the Q-29 decision', with option 1 as the recommended default (method §5). Added the locations whose facts change when the caller, not a clinician, acts in the pre-consent call: JF-01 sub-question d and the RDR-11 default bullet on the opinion's scope. Notes on IPS 'feedback/safety SOP' wording reframed as an optional human alignment, since REQ-SAF-009 defines the SOP as the handbook.
- cut 38: corrected — Disposition apply-partly upheld (H6 default stated; withdrawal waits for the PI and the issuer). Fixes: the spec named an 'eligibility SOP' that the plan does not have; the hand-sum steps go into the enrolment SOP of WP19-T10, as cut 29's WP19-T10 text already says. The REQ-ELG-002, WP13-T03 and humanActions wording now matches. The human alignment after H6 also lists the system description §1 MDR paragraph.
- cut 40: upheld — The owner flagged it (decision 4). Option B reverses RDR-09 and needs a new IPS row (T19, review N-01), both human acts. No location is edited, and H10 stays with the PI before IPS v1.0.
- cut 54: corrected — Disposition and MD7 upheld. The F04 change control names IPS line edits and an RDR-10 edit, not an archive check, so the cut is not held. Missing location: the roles memo's study_clinician bullet still placed checklists in the review queue. MD7's change control was reworded: it asserted 'so not T19' about the IPS rewording, which is a human edit in any case. Its 0.25 PD one-off, against §l's 0, is kept because missed-slot detection is new work; the integrator should note the difference.
- cut 55: corrected — Disposition and F8 upheld; F8's REQ correction to REQ-FBK-004 and REQ-INT-001 is right. Fix: the earlier-feedback list shows clinician-authored bodies, which IPS F-07 does not cover. WP11-T02 told a session to build it behind a default-off flag before any IPS row exists, which T19 ('adds a function that has no row') would stop. It is now built only after IPS §3 covers it (F-07 extended or a new row, by the issuer with the PI; IPS §5; REQ-MDR-004). The OD-8 claim is dropped. The rater-export deferral is confirmed as not an RDR-18 archive export kind.
- cut 57: corrected — Hold upheld: F04 names the archive check, and the PI assessments would leave row 22's ledger (archive rule; OD-9). Two additions. A hold note at the §8.1 `ops` schema table, where deviation_assessment is defined. The CHG-0001 row is aligned with the 'Held cuts' table the archive cluster creates (Cut | Proposed change | Archive subject; RDR-18 pt 11 rows | Locations | answer | date), and its location list now covers the §7.5 trigger list, WP02-T03, the WP20 Traces line and the playbook WP12 prompt.
- cut 67: corrected — Disposition upheld. Missing location: MK-01's location cell still pointed to §8.3, which is deleted. The RDR-01 sentence 'a reply is information, not a re-assessment trigger' decided in advance how the sponsor treats a reply; it is softened to 'non-binding guidance for the sponsor to weigh'. FH-06 Underlag now also lists MK-21 (cut 68) as removed.
- cut 68: corrected — Disposition and MD2 upheld (guard dry run clean; the cost format follows §l). Minor fixes: in §6.2 'anger sponsorn' becomes 'anger PI för sponsorns räkning', matching MK-15b '(PI:s rollval)'. The G0 G2 summary also names the SOP, which plan §6 G2 now requires. humanActions says KI's authorised representative decides on the operator-agreement clause, so the clause is not presented as decided. Notes that REQ-MDR-005 can no longer be set implemented before MD2 is confirmed.
- cut 77: corrected — Disposition upheld. The KI re-base raises an edge case the spec did not cover: if JF-01 e places care in KI's own activity, KI may have no existing PDL journal. The RDR-11 and JF-01 text now leaves that location to KI, outside the study system, and still has no journal module. Missing location: JF-01 bullet 2 ('Svaret avgör om studiesystemet kan förbli utan journalmodul') would contradict the cut. The JF-01 bullet 3 wording 'ett beslut av ägaren mot den icke förhandlingsbara regeln' was clarified.


# Cluster c8-access-recruitment

## Notes

Dry run. The corrected drafts (A29, A26, A30, numbered DBR-001 to DBR-003) pass tests/lib/basis.ts checkDbrRegister and checkDbrCitations with no violations. The run used the real progress.md, JF list, RDRs, plan, G0 pack and evidence SHA-256 values; REQ-ACC-001 and REQ-ACC-002 were given their DBR back-citations, and the index rows carry the plan items below.
- Script: /tmp/claude-0/s/347011750638/scratchpad/cuts/c8-verify/dryrun.ts (run with node --experimental-strip-types)
- Drafts: /tmp/claude-0/s/347011750638/scratchpad/cuts/c8-verify/entries.md and /tmp/claude-0/s/347011750638/scratchpad/cuts/c8-verify/drafts-corrected.json

Every anchor in the corrected spec occurs exactly once at HEAD (python3 -I count). That includes the new ones:
- WP20-T01, WP19-T06 and WP19-T07;
- the extended system-description Tillgänglighet anchor;
- G0 pack FH-08 \"  - Underlag: P-01–P-35.\";
- the full P-22 row;
- roles memo item 11.

No repository file was written.

For the editor:
- Replace the placeholders DBR-[A26], DBR-[A29] and DBR-[A30] everywhere with their final numbers.
- Index Plan items that pass the guard:
  - A29: REQ-ACC-001; WP17-T04; WP20-T01
  - A26: JF-12; REQ-ACC-001; REQ-ACC-002; WP17-T01; WP17-T03
  - A30: REQ-ACC-002; WP17-T03; WP10-T06
- Bump the version and history once per document touched: plan, matrix, RDRs, playbook, G0 pack, roles memo, JF list, system description, letters and register. Add the progress.md log line, and change the register header from \"no entry yet\".
- G0 pack PU-13 and §8 should list A30 under stricter readings, A26 under owner-chosen robust designs and A29 under practice.

Main corrections against the spec:
- Cut 28, system description: the anchor would have duplicated \"tillgänglighetsredogörelsen anger tillsynsmyndigheten\".
- Cut 28, WP20-T01: the yearly own review was missing.
- Cut 28, SB-44: the decider stays the controller.
- Cut 36: \"operations review\" did not exist in REQ-OPS-012.
- Cut 37: WP19-T06 and WP19-T07 locations added, plus the system-description note that KI's page is outside the study system.
- Cut 75: H25's G0 question moved from the \"Senare grindar\" table to FH-08, with the P-22 deadline.
- All three entries: W-10 and W-11 dropped from Revisit if, because cut 5 may remove them.
- A29's recurring cost of 0.25 PD a year is kept, although report §(l) says \"0/n\". The yearly full own review is Digg-recommended practice, so it belongs to A29. A30, a stricter reading, must stay \"recurring: negligible\" and covers only the stamps and the diff.

Interactions with other clusters (all anchors are distinct substrings, but text may move):
- Cut 15 (one pen test) edits the same sentences as cut 28 in plan Q-22, G0 pack ÄG-02, the §7 Q-22 row, GB-16, roles memo P-12 and RDR-22 pt 5. Apply cut 28 first, or merge the two.
- Cut 5 (watch list): it may delete W-11, which makes cut 28's W-11 location moot, and W-26. W-26's GCP question becomes the G0 line now placed in FH-08 and P-22, so cut 5 should not add a second one.
- Cut 32 (validation plan, H25): WP18-T01's GCP assumption should cite the same G0 answer (FH-08; P-22).
- Cut 35 (RCT interest form, MD8): it may rewrite WP08-T07 and §7.6 Abuse. Carry over \"no challenge script (no ALTCHA)\". The recruitment host (cut 37) is built at G4 only on its trigger.
- Cuts 31 and 56 edit other parts of REQ-SEC-011.
- Cut 69 edits the registrator part of REQ-STU-003, WP06-T02 and the playbook roles line.
- Cut 47 may remove the playbook §9 WP17 prompt.
- Cut 6 may rewrite WP20-T01 or rename the REQ-OPS-012 review.
- Cuts 10 and 74 may rewrite WP19-T07 (the anchor here is its last two sentences).
- A cluster that edits the P-22 row for other roles (statistician, registrator) must merge with the full-row replacement here.

Entries other clusters may need (not drafted here):
- A27: JF-12 b and Q-15, with the PI confirming. It should not re-anchor the G0 pack §4.4 \"Q-15 (del)\" row, which cut 28 replaces.
- A28: JF-12 c and e, the HTML validator and the BankID 11 § line in WP17-T02.
- B14: JF-12 d.
- H23: a decision, not an entry.

Left open:
- The Digg guidance files have no SRC ID; the entries cite them by path and SHA-256.
- The plan Q-15 and G0 §7 Q-15 rows still say \"the accessibility statement\" in the singular. That is still accurate per statement and is left to A27's cluster.
- tests/docs/freeze-guard.test.ts needs no change now.

## Verdicts

- cut 28: corrected — The disposition, definition and entry A29 are right, and every anchor occurs once at HEAD. Corrected:
(1) The system-description Tillgänglighet anchor ended at "extern granskning;", so the old clause "tillgänglighetsredogörelsen anger tillsynsmyndigheten" would have stayed after the new text and duplicated it. The anchor now runs through that clause (still unique).
(2) Added the missing WP20-T01 location for the yearly own review during conduct (F09: "the yearly review goes into the WP20 calendar"). A29's Design names WP20-T01.
(3) SB-44: the spec moved the decision to the PI. It now keeps the controller as decider, as at HEAD, with the PI proposing the reviewer. humanActions match.
(4) G3 wording: the review must show the pages at the required level, as "passed" did, and the statements name the evaluation method.
(5) A29's Revisit if no longer names W-10 and W-11, which cut 5 may remove; it names the G3 check instead.
The corrected drafts pass checkDbrRegister in a dry run, with the real index plan items.
- cut 36: corrected — The disposition and locations are right, and all four anchors are unique. The §7.6 Abuse text cited "the operations review (REQ-OPS-012)", but REQ-OPS-012 has no operations review, only the weekly deviation review and the other listed checks. It now says that the CHG that builds the form adds a count of rejected submissions to the weekly deviation review (REQ-OPS-012). REQ-OPS-012 therefore needs no change now, and the definition matches.
- cut 37: corrected — The disposition (apply, not held) and the five spec locations are right, and the anchors are unique. Corrected:
(1) Added WP19-T07, where the pilot page text is drafted for the G2 application; RDR-21 pt 6 already points there.
(2) Added WP19-T06 (DPIA input pack), so that KI's answer on the page's third-party scripts has a place in the plan.
(3) The system-description flow item now says the KI page is outside the study system, so its "Inga spårare" line is not read as covering KI's site.
(4) G0 row wording: "underlag till DPIA-underlaget" becomes "underlag till konsekvensbedömningen", and "dagar" becomes "persondagar".
- cut 61: corrected — Not-made under OD-13 is right, and no location is needed. Only the why text changed: it cited plan §7.6 Tokens as already stating the audit row, but that bullet does not mention it. REQ-AUD-002 and WP04-T02 do, so the §7.6 reference is dropped.
- cut 75: corrected — The disposition, definition and entries A26 and A30 are right, and all anchors are unique. The monitor deferral matches F09 strict, where a role built now is "Not adopted", and H25. Corrected:
(1) The spec put H25's G0 question into the G0 pack's "Senare grindar" Roller row with a G0 deadline, which is inconsistent with that table. The question now sits in FH-08 (roles memo signature, G0), and the Roller row keeps only the G3 appointments.
(2) The P-22 row's deadline column still said "Roller före G3" for the monitor question. The whole row is replaced, adding the G0 deadline and REQ-STU-003.
(3) Added the roles-memo decision item 11, which now covers both statements.
(4) A26's and A30's Revisit if no longer name W-10, which cut 5 may remove.
The dry run of the corrected A26 and A30 passes the guard.

