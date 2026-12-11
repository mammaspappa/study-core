## plan (docs/implementation-plan.md)
- Same-commit dependencies outside this file: (a) the matrix needs rows SRC-LAW-29, -30, -31, -32, -33 and SRC-GUIDE-27, -28, -29, -30, -31, -32 (all EXT), or the ID-existence guard fails on the plan; (b) tests/docs/shared-wording.test.ts must swap SAMRAD_POINTS to ARCHIVE_POINTS, with RDR-18 pt 12 changed in the same commit; (c) with 11 new SRC rows, the source count in study-traceability.test.ts becomes 65, not the 55 the brief assumed (54 + SRC-LAW-29 only), and the checklist needs a sign-off section for each new row.
- RDR-21 pt 2 still says a 46elks Art. 28(3) contract is mandatory and that an operator role cannot replace it for stored inbound bodies. The plan now treats 46elks's role as a question for KI's authorised representative and points to RDR-21 pt 2 for the inbound-bodies analysis. The RDR owner should align pt 2 with the controller-position finding (SRC-GUIDE-29; JF-16; letter A). The brief had flagged the 46elks finding as out of scope; this task brought it in.
- Open for KI, not decided here, each with the plan's default: whether KI approves the processor-hosted system as storage for research data (Q-04, G0); who pays and contracts Klara and hosting, and who signs the DPA and the 46elks contract (Q-22, JF-15); whether an intyg om ansvarsfördelning with the Region is needed (G0 criterion 14); whether Afa must be told (Q-25, JF-13); the DHP mapping, formats and custody (Q-17, Q-39); projektslut (Q-40); registration (Q-38); KI's cybersäkerhetslagen position (Q-27); the SPS cover (Q-19).
- Two new findings from filed sources go to humans: the SPS terms 2025 exclude injuries in the insured's home and cover only persons permanently resident in Sweden with a Swedish personnummer, which matters for SMS participation from home (Q-19); Afa's funding page requires that tools and methods developed be freely available, which bears on the Q-21 licence default (owner keeps the code). Both are recorded in the plan, and neither is decided.
- 46elks states 60 days for traffic data, while the plan reads LEK 9 kap. 19 and 22 §§ as six months. The plan keeps six months as the worst case and asks about it in letter A (§7.8, §10.3).
Notes: I edited only docs/implementation-plan.md (v0.9 → 0.10, with a History row). Deviations from the brief:
1. The brief puts the reglemente/Art. 26 references in WP09-T01, but they are in WP07-T01, so WP07-T01 was edited. WP09-T01 is the materialiser and has no Region text.
2. The plan's Q-26 has no "Region- or KI-hosted" wording; that wording is in the G0 pack. KI's approval was added to the Q-26 default instead, and the approval question itself is in Q-04 and G0.
3. The "Svarar" column exists only in the G0 pack §7 (basis.ts reads it from there). In the plan, the answering role is named in the question text: Q-02 KI's authorised representative, Q-38 KI's registrator, Q-39 KI's arkivansvarig, Q-40 the PI and KI's arkivansvarig.
4. WP19-T16 and WP20-T07 keep their IDs as withdrawn items without a checkbox, so they do not show up as open work. WP19-T15 is repurposed and keeps its checkbox.
5. The G0 row: criterion 15 is deleted, utlån/JF-17 is removed, and criteria 14 and 18 are re-based. Added: the approved-storage approval; KI's written confirmation before the first study record anywhere (arkivlagen 12 §, brief risk 1); and the KI archive question list (WP19-T15).
6. WP16-T06 now says the retention decision cites a DHP row, the PI's signed KI form or a KI särskilt gallringsbeslut (brief risk 3).

Source IDs are used as the task assigned them:
- SRC-GUIDE-27: KI DPIA instructions, registeranmälan, information to the data subject.
- SRC-GUIDE-28: Lagra och dela filer.
- SRC-GUIDE-29: 46elks.
- SRC-GUIDE-30: SPS.
- SRC-GUIDE-31: Afa pages.
- SRC-GUIDE-32: CESSDA.
- SRC-LAW-29: DHP v1.11.
- SRC-LAW-30…33: statutes, used in WP19-T08 and §14 B.

DMPonline (dmp.ki.se) is cited to SRC-GUIDE-24 §6. KI's DMP page is filed under auto-2026-12-11/ki-research-data; the matrix agent may want to place it under SRC-LAW-29 or SRC-GUIDE-24.

No VER, approval, ethics, registry or signature field was touched. The PI's existing name in §3 is unchanged (OD-11 applies to new text only), and no new text names a person. Scratch files: /tmp/claude-0/s/347011750638/scratchpad/ki-rebase/work-plan/ (edits.py, edits.json, simulate.py, implementation-plan.result.md, repo/ copy used for the guard run).

## rdr-ips (docs/regulatory-decision-records.md, docs/adr/2026-12-10-study-system-architecture.md, docs/intended-purpose-statement.md, docs/regulatory/sponsor-mdr-kvalificering-mall.md, docs/regulatory/design-basis-method.md)
- 46elks role now differs across the plan set. RDR-21 pt 2 no longer asserts a processor role, but these still call an Art. 28(3) 46elks contract mandatory and need the same change by their owning agents: implementation-plan §7.8 (46elks sub-processor row), the G3 criterion ('46elks contract meeting GDPR Art. 28(3) … signed (RDR-21 pt 2)'), Q-04, RSK-10, the WP03 Human list, letter A in correspondence/utkast-2026-12-10.md, and the matrix (BL-39 context, REQ rows citing RDR-21 pt 2). The brief's verifier flagged the 46elks finding as out of re-base scope; the task brought it in for RDR-21 pts 2 and 8.
- Traffic-data period: 46elks states 60 days (LEK/PTS). The SRC-LAW-12 matrix row and plan §7.8 and §10 still say six months under LEK 9 kap. 19 and 22 §§. RDR-21 pt 8 records both and leaves it to letter A; it does not decide which applies.
- SRC-LAW-29 and SRC-GUIDE-29 are cited in RDR-12, RDR-18 and RDR-21. The matrix agent must add both rows (EXT), and the checklist agent must add their sections with sign-off lines in the same commit, or the ID-existence and checklist-section guards fail. The test constant SAMRAD_POINTS → ARCHIVE_POINTS must also change in that commit.
- design-basis-method.md is bumped to v0.3 as this task instructs. The brief's verifier had advised keeping the header at 0.2 and adding only a history row. progress.md records the owner's adoption as 'Adopts: design-basis-method §2, §4, §6 and §7 (v0.2)'. The 0.3 history row says no rule changed, but the owner may want to note in progress.md that v0.3 is wording only. The §5 and §10 lists still say 'gallringsbeslut, samråd and tillstyrkan' (inert under KI); I kept them so the reserved-decision lists stay unchanged.
- RDR-18 pt 11 points to `governance/frågor-till-KI-arkivansvarig.md` (the new KI question list from another agent) and to `governance/gallringsframställan.md` rows A–N as 'former row X' proposals. Both files must exist under those names. These are backticked paths, not links, so no guard fails if a name differs.
- DHP page numbers in RDR-18 pt 11 are page indexes of the filed PDF, which has no printed page numbers: p. 5 reading notes; p. 6–7 general rows; p. 23–24 rows 2.6/2.7; p. 43–47 process 4.4. The checklist's SRC-LAW-29 quotes should use the same pages. The whole mapping is the project's reading, for KI's arkivansvarig to confirm.
- RDR-12 pt 1 still names the task basis as 'SRC-LAW-20 or SRC-LAW-21'. The brief did not list RDR-12 pt 1, so I left it, and SRC-LAW-21 stays on RDR-12's Sources line. Under the KI default only SRC-LAW-20 applies.
- The RDR header now binds to traceability-matrix v0.11, method v0.3 and IPS v0.5. This assumes the matrix agent's 0.10 → 0.11 bump. The IPS and ADR 'Binds to'/'Related' lines were already stale (matrix v0.8, IPS v0.3) and are unchanged.
- Existing personal names (for example the PI in the RDR 'Approval roles' and in sponsor-mdr-kvalificering-mall.md line 8) are unchanged, per OD-11 (existing files are not changed).
Notes: I edited five files, 49 edits in total; there are no new files.

**docs/regulatory-decision-records.md** (0.9 → 0.10)
- RDR-12:
  - pt 6: the BankID archive note goes to KI's arkivansvarig (JF-21 e).
  - pt 8: never-joiners' data are removed only under a recorded KI särskilt gallringsbeslut, because no DHP row covers prospects.
  - Sources line: SRC-LAW-23 replaced by SRC-LAW-25; SRC-LAW-29 added.
- RDR-18:
  - pt 6: lock dumps are deleted only under a KI decision.
  - pt 7: a RetentionDecision cites the DHP row, the PI's KI form or KI's särskilt beslut. The records of gallring are Bevaras under DHP 4.4 and RA-FS 2009:1 5 kap. 4 §.
  - pt 8: one-step handover to the KI storage KI's arkivansvarig designates (Q-39). Formats (a)–(h) stay as the strict default, and deletion goes through KI's decommissioning route (DHP 2.6, 2.7.1).
  - pt 11: re-sourced to KI DHP v1.11 (SRC-LAW-29) and RA-FS 1999:1, with new column headings. Rows that name a DHP row are stated as fact; the rest are marked inferred. Types without a row read 'KI decision pending (särskilt gallringsbeslut; KI question list); proposal as former row X; kept until decided'. ARK §-refs are removed from the format cells, and the Bevaras paragraph cites the DHP and RA-FS 1999:1 6–8 §§.
  - pt 12: '**Archive points.**' + ARCHIVE_POINTS verbatim + the WP10-T04 tail.
  - pt 13: a KI statistician is inside KI; transfers rest on arkivförordningen 7 § and arkivlagen 12 §.
  - Sources line: SRC-LAW-22, -23 and -24 dropped; SRC-LAW-29 added.
- RDR-21:
  - pt 2: records 46elks's public controller position (SRC-GUIDE-29). The role becomes a choice for KI's authorised representative, DPO consulted: (a) controller as operator, or (b) a DPA requested from 46elks. The LEK reading is kept.
  - pt 8: records 46elks's published retention facts. The defaults are dontlog, history off or the shortest period reconciliation needs, and deletion after storage under KI's decision (RDR-18 pt 11 row 12).
  - pt 4: the deletion question goes to KI's arkivansvarig.
  - pt 9: NIS2 is KI's position to confirm; the Region is relevant only if it contracts.
  - pt 11: one instance under the KI default.
  - pt 12: archival custody under KI; whether lag (2015:602) or arkivförordningen 6 § andra stycket applies goes to the arkivansvarig, default no.
  - pt 13: RA-FS 2009:1 1 kap. 9–10 §§ and arkivförordningen 19 a § are cited only for the parts they cover; the other clauses are GDPR Art. 28 and plan safeguards.
  - Sources line updated.

**docs/adr/2026-12-10-study-system-architecture.md** (1.3 → 1.4)
- The BankID note goes to KI's arkivansvarig.
- The hosting option reads 'KI-hosted or KI-approved infrastructure (SRC-GUIDE-24 §6.2)'.
- The consequence cites arkivförordningen 19 a § and the archive check under KI (OD-9).
- The G0 trigger drops the utlån limb and adds KI's approval of the system.

**docs/intended-purpose-statement.md** (0.4 → 0.5)
- F-23 citation only: 'formats stated by the forskningshuvudman's archive (KI; stric

## matrix (docs/traceability-matrix.md, docs/verification/source-verification-checklist.md, tests/docs/study-traceability.test.ts, tests/docs/shared-wording.test.ts)
- Source count: the brief said 54 → 55 (SRC-LAW-29 only). Following the task, the pin is 54 + 11 new rows = 65.
- Status of the new rows: the brief let SRC-LAW-29 go to PRIM once quoted, but the task says all new rows stay EXT. All 11 new rows (and SRC-GUIDE-24, -26) are EXT, and each Status cell names the open item: the KI re-base citations have not had the second review pass that round 4 gave its findings. SRC-LAW-25 goes EXT → PRIM, as the brief directs, after the image quotes.
- The brief is wrong that FGS is not on file. Riksarkivet's FGS Paketstruktur RAFGS1V1.2 is in auto-2026-12-10/guidance/riksarkivet/. SRC-LAW-25 records it as context that is not relied on; the instruktion vid överlämnande and KI's preservation strategy are not on file.
- The brief says the RA-FS 1999:1 transcription matches 5–8 §§. It does not: against the page images, Riksarkivet's .txt transcription differs in 2 § ('tillämpas' for 'tillämpad'), 4 § ('myndighetens' for 'myndigheters'), 5 § ('i 6-8 §§ är uppfyllda Gallring' for 'enligt 6-8 §§ är uppfyllda. Gallring') and 8 § ('Myndighetens skall' for 'Myndigheten skall'). The round-4 checklist quote, taken from the transcription, is replaced. Plan wording that quotes the transcription may need the same fix (other workers' files).
- 46elks.se pages (including the Swedish privacy-policy original) were filed in commit bb3285d after the brief was written. SRC-GUIDE-29 includes and quotes them. The 2026-12-11 progress.md entry still implies that the Swedish original is missing; progress.md is not mine to edit.
- The matrix 'Binds to' line assumes the other workers bump the plan to v0.10, the RDRs to v0.10, the IPS to v0.5 and the ADR to v1.4, as the brief lists.
- The Afa signed agreement and Afa's general terms in docs/evidence/source-documents/ have no SRC row; the task assigned no ID. SRC-GUIDE-31 only notes that they govern.
- Högskoleförordningen (filed 2026-12-11) has no ID of its own; it is included as context under SRC-LAW-33.
- The Location cells of the new checklist rows name re-based sections, not line numbers. 'KA' assumes the new file governance/frågor-till-KI-arkivansvarig.md that another worker creates.
- CLAUDE.md still writes '(SRC-LAW-25, EXT)'. SRC-LAW-25 is now PRIM, but inline EXT markers mean 'not VER' under the §2 legend. CLAUDE.md is untouched and stays owner-only.
- The SRC-GUIDE-25 checklist section still says that no plan document cites it, although the re-based plan now does (WP19 DMP line). This is outside my brief; it is left for the second review pass.
Notes: What I changed and why, in my four files:

1. docs/traceability-matrix.md (0.10 → 0.11)
- New rows, all EXT and all naming their on-file paths: SRC-LAW-29…33 after SRC-LAW-28, and SRC-GUIDE-27…32 after SRC-GUIDE-26.
- SRC-LAW-05: Source cell cut to arkivlagen and arkivförordningen. Added arkivlagen 4, 11, 12 §§ and arkivförordningen 6 (both paragraphs), 7, 8, 16 a, 17 and 19 a §§. The BG-plan, RS and kommunal clauses are marked not applicable under KI.
- SRC-LAW-25: re-based with the RA-FS pinpoints from the brief. RA-FS 2026:2 is recorded as only repealing RA-FS 2009:2, and the funktionskrav are attributed to the PM. KI's plan moved to SRC-LAW-29. Status EXT → PRIM.
- SRC-LAW-22…24 and -28 are prefixed 'Not applicable' and kept, because the ROUND3_SRC guard needs them.
- Also revised: SRC-LAW-01, -13, -15, -20, -21 and SRC-GUIDE-24, -26; RC-17 and RC-19.
- The 13 REQ rows from the idMap: text and Sources only, with no REQ added or withdrawn and no status changed.
- W-14 is now operative; W-27 notes the SPS terms are on file.

2. 46elks (task rule)
- SRC-LAW-12 and BL-39 now record 46elks's public controller position (SRC-GUIDE-29) and make the role a question for KI's authorised representative (Q-04).
- The plan's protections stay as the default.

3. docs/verification/source-verification-checklist.md (0.5 → 0.6)
- §1 notes version 0.6 and the KA abbreviation; §2 lists the auto-2026-12-11 folder.
- §3 now shows all 65 rows; SRC-GUIDE-24…26 were missing until now.
- New sections for SRC-LAW-29…33 and SRC-GUIDE-27…32, each with primary texts and SHA-256, verbatim quotes and a blank sign-off line.
- SRC-LAW-05: seven new rows.
- SRC-LAW-25: RA-FS 1999:1 and 2002:1 quoted from the page images, plus rows for RA-FS 2009:1, RA-FS 2021:6 and the PM. The row on KI's older plan is retired ('moved to SRC-LAW-29').
- SRC-GUIDE-24: located in its Swedish original. SRC-GUIDE-26: located in the HTML page.
- SRC-LAW-22…24 and -28 carry a note that they are not relied on under KI.

4. tests/docs/study-traceability.test.ts
- The source-count pin is 65, and the comment is extended.

5. tests/docs/shared-wording.test.ts
- SAMRAD_POINTS becomes ARCHIVE_POINTS (the brief's text verbatim) and SAMRAD_DOCS becomes ARCHIVE_DOCS, with the same two documents.
- The test is retitled, the Round 5 comment added, and the optional 'Regionarkivet's tillstyrkan' fixture added.

Coordination with the other workers:
- The archive-points test fails until docs/implementation-plan.md and docs/regulatory-decision-records.md carry the text, so all four files must land in one commit with the plan and RDR edits.
- I checked that the work-plan and work-rdr edit files contain the text verbatim and that the combined set passes all guards.

No VER, approval, ethics, registry or signature field is filled anywhere. No personal names are copied (OD-11). Region Stockholm stays the medelsförvaltare. Who pays and contracts, who signs the DPA, and whether Afa must be told all stay open questions for 

## g0-roles (docs/governance/g0-beslutsunderlag.md, docs/governance/roller-och-dataflöden.md)
- `governance/frågor-till-KI-arkivansvarig.md` is cited in backticks, not as a Markdown link, in both files (G0 §1, PU-08, Q-37; roles memo Spårbarhet, §3.6). Per the brief another agent creates it. If it is not created in the same commit, the reference dangles, but no link test fails.
- The matrix agent must add SRC-LAW-29, SRC-LAW-31, SRC-LAW-32, SRC-LAW-33 and SRC-GUIDE-27 to SRC-GUIDE-31. These files cite them. They do not cite SRC-LAW-30 (BrB 24:4) or SRC-GUIDE-32 (CESSDA).
- The roles memo has a new field P-43 (KI's intyg om ansvarsfördelning or another agreement with the medelsförvaltare; who pays and contracts Klara; whether Afa is told). G0 GB-16 and GB-38 point to it. Other documents that map P-fields may need it added.
- Letter E's field K-30 does not exist yet in `correspondence/utkast-2026-12-10.md`. FH-19 and Q-25 therefore say 'brev E (rekommenderat)' without a K-ID.
- Outside the KI brief and left unchanged: FH-10 and the §9 row for SRC-APP-27 still say Klara's intyg is PEND and not in the repo, although progress.md says it was filed 2026-12-11. In G0 §1 the other drafts' version numbers (v0.2 etc.) are stale; only the roles memo was updated to v0.6.
- Patientskadelagen 2 § puts volunteers in medical research on the same footing as patients. FH-18 records this and sends the question to JF-11 without deciding it. The SPS cover (KI's written confirmation) stays the default.
- In the roles memo §7 46elks row, the earlier analyst reading of LEK (traffic data six months) stands next to 46elks's own 60-day statement (SRC-GUIDE-29). Reconciling them is left to RDR-21 pt 8 and letter A.
- The ARCHIVE_POINTS shared wording is not in ARCHIVE_DOCS for these files, so it was not inserted. The files summarise the same rules in Swedish.
- The KI diarieföring page says an intyg om ansvarsfördelning is drawn up between KI and Karolinska Universitetssjukhuset. Whether it applies with Region Stockholm as medelsförvaltare is put to KI's authorised representative (PU-09, P-43), not decided.
Notes: I re-based both Swedish G0 documents on KI as forskningshuvudman and controller, following brief-verified.json (principles, fileInstructions, idMap) and the sources filed 2026-12-11.

G0 pack (0.5 → 0.6):
- §1 now states the owner direction, the open questions about the medelsförvaltare and the arkivlagen 12 § finality. It lists the KI sources and marks the three Region drafts not applicable.
- §2 G0, M-DPIA and G3 rows follow plan §6.
- Criteria 1, 11, 12, 14, 16 and 18 are re-based. Criterion 3 gets a note on the JF-17 residue and cut 1. Criterion 15 reads 'Utgår (ägarens inriktning 2026-12-11; OD-2, OD-3 strukna; brev F skickas inte)' and keeps its number.
- §4 changes FH-01, -04, -06, -08, -18 (SPS, patientskadelagen as a JF-11 question), -19 (Afa notice) and -21 (DHP 4.4 and the PI's KI form). It also changes ÄG-01 (FL 16 § jäv; who pays Klara) and ÄG-02 (KI storage cost).
- PU-02 is now KI-approved storage, PU-03 the 46elks role question, PU-06 KI's DPIA instructions and registeranmälan, PU-07, PU-08 (repurposed: send the KI question list), PU-09 (arkivansvarig and the intyg question), PU-10 (KI registrator) and PU-11 (one step to KI storage).
- A registeranmälan row is added to the §4.1 table. In the §4.4 table, Q-17 b–e are re-sourced and the Informationsredovisning row is deleted. The RSK-24 and RSK-25 rows are deleted.
- §6, §7 (Svarar texts exactly as the brief gives them), §8, §9, the GB fields and §B are updated.

Roles memo (0.5 → 0.6):
- KI is forskningshuvudman and PUA, with [ATT FYLLA I] fields P-01 and P-02. The Region is medelsförvaltare (new §2 row) and its open questions get the new field P-43.
- §3.1 covers lag 2019:504 and archive responsibility under arkivlagen and DHP v1.11, with Riksarkivet as arkivmyndighet. §3.2 is re-based.
- §3.3 pts 3–10 and 12 are updated, and a new pt 13 covers SPS insurance. §3.4 now applies only if KI names another controller. §3.5 assumes one instance.
- §3.6 is rewritten as 'Arkiv under KI': the archive check, gallring, registration, processor storage, decommissioning, one-step custody and arkivlagen 12 §.
- §4 adds the PI's KI items, §5.1 KI-approved storage and §5.2 formats per KI.
- §7 records 46elks's public controller position and makes its role a question for KI's authorised representative, keeping the protections. The diagram label changes to match.
- §9, §10, F6, §13 and §14 are updated, along with fields P-01–03, -06, -13, -15, -21, -25, -26 and -35–38. P-40 and P-41 are retired.

Region Stockholm stays the medelsförvaltare. Who pays Klara, who signs the DPA and the 46elks contract, the intyg and the Afa notice stay open. New text names roles only. The PI's name is kept only where it already stood (OD-11).

Scratch files are in /tmp/claude-0/s/347011750638/scratchpad/ki-rebase/work-g0/: build_g0.py, build_roles.py, edits_compact.json, simulate.py, and result-*.md with the applied text.

## jf (docs/governance/frågor-till-juridisk-bedömning.md)
- Afa's signed agreement and general terms (evidence/source-documents/afa-avtal-…, afa-generella-villkor-…) have no SRC ID yet; the JF list cites them by path as INT 'ännu inte i källregistret'. If the matrix agent registers them, the JF-13/JF-15/JF-20 references and the §7 row can switch to the new ID.
- 46elks states traffic data are kept 60 days (LEK/PTS), while the plan's reading of LEK 9 kap. 19 and 22 §§ is six months; recorded as new JF-16 h and in the Bakgrund, not resolved.
- JF-21 c (consent-time trigger) was added to the KI arkivansvarig routing alongside the brief's JF-21 d, because the KI list's brief includes the consent-time trigger; the KI list agent should carry it.
- The KI list file governance/frågor-till-KI-arkivansvarig.md is referenced in backticks only (no Markdown link); it must exist in the same commit for consistency, though no link guard depends on it.
- J-01, J-20 and J-30 were left as written; 'PI Martin Kraepelien' in the header and §8 is existing text, kept unchanged (OD-11 applies to new documents).
Notes: Re-base of docs/governance/frågor-till-juridisk-bedömning.md v0.4 → v0.5 on KI as forskningshuvudman. Region Stockholm remains medelsförvaltare everywhere; who pays/contracts Klara, who signs the DPA and the 46elks contract, and whether Afa must be told stay open (recommended defaults per questionsForKI, marked as defaults). JF-17 is 'Utgår' (residual lag 2015:602 / arkivförordningen 6 § andra stycket question to KI's arkivansvarig); JF-18 goes to KI's registrator (b to the jurist); JF-19–JF-21 archive limbs go to KI's arkivansvarig list; JF-22 re-based to OSL 8 kap. 2 § within KI, arkivlagen 12 § as a fact and DHP 4.4 DTA rows; JF-19 c/d, JF-21 b, JF-22 c, JF-11 c moot. 46elks: no processor role asserted; its public controller position (SRC-GUIDE-29) recorded; role is KI's authorised representative's choice with dontlog/history-off-or-shortest/deletion-after-storage kept as defaults. JF-07 l.399 memory claim replaced by DHP v1.11 row 4.4 Samtycken (quoted). Quotes used were checked against the filed texts (RA-FS 1999:1 6–8 §§ via the checklist draft's page-image quotes, DHP rows via the extracted PDF text, KI archive page, SPS 2025 terms, patientskadelagen 2/3/12 §§, OSL 5 kap. 1 § and 8 kap. 2 §, arkivlagen 12 §, arkivförordningen 6 § andra stycket, RA-FS 2009:1 4 kap. 9 § and 5 kap. 4 §, RA-FS 1991:1 6 kap. 7 § allmänna råd, Afa terms §§1, 5 d, 6, 8, 16.1, 16.4). No VER, approval, ethics, registry or signature field filled; CLAUDE.md, gates.json, rdr-01-status.json, progress.md and evidence/ untouched.

## region-docs (docs/governance/samrådsunderlag-regionarkivet.md, docs/governance/gallringsframställan.md, docs/governance/informationsredovisning-underlag.md, docs/correspondence/utkast-2026-12-10.md, docs/system-description/v1.0-utkast.md)
- RDR-21 pt 2, P-15 in roller-och-dataflöden.md and JF-16 still say 46elks is a processor or sub-processor and that an Art. 28(3) contract is mandatory. These edits make 46elks' role a question for KI's authorised representative: a DPA requested from 46elks, or an RDR-approved controller analysis, which are the two paths RDR-21 pt 2 already allows. Whoever owns those files should align their wording (the brief calls the 46elks finding a separate follow-up).
- New source IDs cited here need their rows from the matrix agent: SRC-LAW-29 (system description, governance drafts, new KI list), SRC-GUIDE-28 (new KI list), SRC-GUIDE-29 (letter A, system description), SRC-GUIDE-31 (letter E.3).
- The new KI list numbers its questions KA-01 to KA-11 in the brief's order: DHP mapping; types with no row; formats; consent trigger; processor storage and lag (2015:602); archive-check routine; projektslut and the PI form; decommissioning; custody and cost; pilot delivery; arkivredovisning. The plan (WP19-T15) and the G0 pack should cite these IDs. KA-02 and KA-11 are already cited from the gallringsframställan and informationsredovisning status lines.
- Letter A still depends on human checks K-04 and K-05: was the 2026-03-09 request sent, and did a reply come? The opening sentence and question 1 e are now conditional on K-04.
- Letter A.2 still says not to disclose the name of the forskningshuvudman, while K-01 (the sender who signs with 46elks) may be KI. This contradiction was already there and is left for the sender to resolve.
- SB-42 and the §8 Klara row in the system description were not changed. With KI as controller of every sub-study, RDR-21 pt 11 points to one instance, but the brief gave no instruction for SB-42.
Notes: Files: /home/user/study-core/docs/governance/samrådsunderlag-regionarkivet.md (0.4→0.5), /home/user/study-core/docs/governance/gallringsframställan.md (0.3→0.4), /home/user/study-core/docs/governance/informationsredovisning-underlag.md (0.4→0.5), /home/user/study-core/docs/correspondence/utkast-2026-12-10.md (0.3→0.4), /home/user/study-core/docs/system-description/v1.0-utkast.md (0.3→0.4), plus a new file /home/user/study-core/docs/governance/frågor-till-KI-arkivansvarig.md (v0.1 UTKAST).

Three Region drafts: each gets a Swedish "Utgår – används inte" block under the H1, an updated Status field, a version bump and a history row. The body is untouched. Each block says what replaces the draft:
- samrådsunderlag → the KI question list and the archive check (OD-9);
- gallringsframställan → KI's DHP 4.4, the PI form and KI's särskilt gallringsbeslut. Rows A–N survive only as proposals (KA-02). Row M is now covered by DHP Kodnyckel, and RA-FS 2021:6 is a candidate for rows C, F and G;
- informationsredovisning → KI's arkivredovisning (DHP 2.7.1, arkivlagen 6 § 2, RA-FS 1991:1 6 kap.); WP19-T16 is withdrawn.

Correspondence:
- Title kept, with a status line.
- Letter F: header "Skickas inte"; overview row marked; K-27, K-28 and K-29 retired.
- Letter C: not sent by default (Q-28). K-10 is KI only. B.2, B.3 and C.2 are aligned with KI.
- Letter E: optional paragraph and new field K-30 (the PI decides whether Afa is told). K-17, K-18 and the medelsförvaltare fact are kept.
- Letter A is rewritten. It records 46elks' published controller position (GDPR page, llms.txt, terms §14, privacy policy: 60 days for traffic data, 14 days for hot logs, 90-day history that can be changed or switched off, 72 h for failed callbacks). It asks for the signed DPA on request and for the retention settings, and it asserts no processor role. KI's authorised representative decides the role under RDR-21 pt 2. The plan's protections stay the default: dontlog, history off or at the shortest period reconciliation allows, and deletion at 46elks after storage.

System description:
- KI named as forskningshuvudman (to be confirmed at G0); the Region stays medelsförvaltare.
- §7 states KI as controller, with högskolelagen as the proposed Art. 6(3) basis.
- §9 storage and archive bullets: arkivlagen 3–4 §§, arkivförordningen 14 and 19 a §§, RA-FS 1999:1, KI's DHP, one-step handover, strict formats until KI confirms, deletion via KI's decommissioning route.
- §8, §11 and SB-34 updated for 46elks. The samråd and utlån risk rows are deleted, and utlån is dropped from l.209 and SB-37.
- SB-01, SB-29 (KI-approved storage, SRC-GUIDE-24 §6.2), SB-39 and SB-41 rewritten; the sources table and traceability line updated (Region SRC-LAW-22–24, Q-37 and RSK-24/25 no longer cited).

General: no VER, approval, signature, ethics or registry field was filled, and new text names roles only. The verifier's word list found no missing diacritics. No therapeutic or efficacy claims.

## process (docs/claude-code-playbook.md, docs/README.md, docs/changes/CHG-template.md, .github/pull_request_template.md, tests/lib/basis.ts, tests/docs/design-basis.test.ts)
- The playbook Binds-to line and the README index use the version bumps in the brief: plan 0.10, matrix 0.11, RDRs 0.10, intended-purpose statement 0.5, ADR 1.4, checklist 0.6, KI question list 0.1. One conflict: the RDR agent's scratch output bumps docs/regulatory/design-basis-method.md to v0.3 (with a History row at 0.3), but the brief says to add only a History row at 0.2. I left the method at v0.2 in the playbook Binds-to line and the README. If the 0.3 bump is kept, both should read v0.3.
- The playbook now cites SRC-GUIDE-27, SRC-GUIDE-29 and SRC-LAW-29. These must land in the matrix in the same commit, or 'every ID cited in the plan set is defined' fails. The matrix agent's output has these rows.
- docs/governance/frågor-till-KI-arkivansvarig.md comes from the archive-drafts agent and is not created here. The playbook and README refer to it only in inline code, so the link guard does not depend on it.
- Who signs the DPA and the 46elks contract, and 46elks's role, stay open as questions for KI's authorised representative (Q-04, Q-22). The playbook records only the two options and keeps the plan §7.8 protections.
Notes: Files changed: docs/claude-code-playbook.md (0.7 → 0.8 with a History row), docs/README.md, docs/changes/CHG-template.md, .github/pull_request_template.md, tests/lib/basis.ts and tests/docs/design-basis.test.ts. There are no new files.

**Beyond the per-file brief lines**
- Playbook §8 "Sign the DPA…": the "mandatory 46elks Art. 28(3) contract" asserted a processor role. It now records 46elks's public controller position (SRC-GUIDE-29) and makes the role KI's authorised representative's decision (Q-04). Who signs stays open (Q-22). This follows the rule: "46elks: do not assert a processor role".
- Playbook §8 "Gallringsbeslut": the decider changes from "Controller (authorised representative)" to a recorded KI decision. That is a row of KI's dokumenthanteringsplan, the PI's signed KI form, or a särskilt gallringsbeslut whose taker KI's arkivansvarig names (SRC-LAW-29). This mirrors the re-based plan WP16-T06. Erasure stays with the controller.
- Playbook §9 WP20 prompt: T07 (pilot avställning) is marked withdrawn, as in the re-based plan.
- README: index versions updated (the matrix and checklist entries were already stale), and auto-2026-12-11/ added to the evidence row.

**Design choices**
- basis.ts: the brief's regex is one exported constant, ARCHIVE_FRAMEWORK_RE, used by both requiredRoles and the RDR-18 pt 11 row check, so the two cannot drift. It uses a non-capturing group `SRC-LAW-(?:05|25|29)\b`, which matches the same strings as the brief's version.
- The new arkivansvarig answerer check is a separate if. "(PUA)" still adds the authorised representative, and "PUA (registrator)" still gives the registrator only, as before.
- The existing BG-plan fixtures are kept.

**Roles and IDs**
- New text names roles only (OD-11), and no VER, approval or signature field is filled.
- The CHG-template line is in Swedish, with arkivpåverkan, samråd med Riksarkivet and arkivförordningen 6 § spelled correctly.
- Every SRC, Q and RDR ID cited exists today or is in the matrix agent's output (SRC-GUIDE-27, SRC-GUIDE-29, SRC-LAW-29).
