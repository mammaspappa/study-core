# Design basis register — Afa Dnr 20260248 study system

**Version:** 0.7 (DRAFT: 27 entries, all proposed)
**Date:** 2026-12-12
**Binds to:** `design-basis-method.md` v0.8; `../traceability-matrix.md` v0.15 (REQ-DOC-010); `../progress.md` (owner directions)

---

## How to read this register

Each entry records one question about what a rule requires. The design proposes to settle that question without a legal opinion and without an authority's decision, using the method in `design-basis-method.md`. An entry gives:

- the question and the readings considered;
- what the design follows, why no further answer was sought, and what asking would have cost;
- the evidence, with who checked it and when;
- the change control;
- the cost and the risk;
- who adopted the entry for the build, who must confirm it for the controller, and who did confirm it.

The guard test `tests/docs/design-basis.test.ts` (REQ-DOC-010) checks every entry.

This register is the developer's working copy. The controller holds the registered PDF/A copy delivered at each gate (method §7), listed under "Deliveries to the controller" below.

**Basis.** These follow the decision order in the method (§3):

- `practice`: existing practice answers the question at least as strictly as the other plausible readings (step 2).
- `stricter-reading`: the stricter reading is proposed by design because all five criteria hold (step 3; owner direction 2026-12-10).
- `robust-design`: the design works under every plausible reading (step 4).
- `practice-lenient`: practice relies on a lenient reading, the stricter reading is not minor, and the controller decides (step 5).

**Status.** These follow the method (§6):

- `proposed`: drafted by Claude Code.
- `adopted`: an owner direction in `../progress.md`, dated, with the clause "Adopts: DBR-nnn". The entry is built and tested in development and CI only. No entry is adopted before the owner has adopted the method.
- `confirmed`: confirmed by the controller-side role for each framework the entry touches, each with a document reference. Only then may a REQ row citing it be set to `implemented`, or its function be enabled outside dev and CI.
- `superseded by DBR-nnn`: set once the replacement reaches the old entry's status (adopted, or confirmed by the same roles).
- `withdrawn`: a proposed entry by Claude Code, or an adopted entry by an owner direction with the clause "Withdraws: DBR-nnn (reason)". A confirmed entry is never withdrawn, only superseded.

**Changes.**

- Entries are never deleted. Entry numbers run from 001 without a gap.
- After adoption, only Status, Confirmed by and History change. Change control and Design may be completed by appending, but never altered.
- History lines are dated and append-only.
- Any other change of substance, including a relaxation, is a new entry that supersedes the old one.

## Index

| DBR | Title | Basis | Status | Plan items |
|---|---|---|---|---|
| DBR-001 | Each disclosure ground has a fixed data scope | stricter-reading | proposed | REQ-SAF-005, REQ-SAF-009, RDR-10, JF-03, WP19-T10 |
| DBR-002 | DPA annex checklist from MCFFS 2026:11 4 kap. 1–4 §§ and a supply-chain table | robust-design | proposed | REQ-DOC-006, REQ-DOC-005, Q-27, JF-09, WP19-T05 |
| DBR-003 | Staff web built and reviewed as covered by DOS-lagen | robust-design | proposed | REQ-ACC-001, REQ-ACC-002, JF-12, WP17-T01, WP17-T03 |
| DBR-004 | Own accessibility review (egen granskning) instead of an external audit | practice | proposed | REQ-ACC-001, REQ-ACC-002, WP17-T03, WP17-T04, WP20-T01 |
| DBR-005 | Accessibility statements carry two dates, re-dated at every production deployment | stricter-reading | proposed | REQ-ACC-002, WP17-T03, WP10-T06 |
| DBR-006 | One information text at the 15–17 reading level | practice | proposed | REQ-CON-001, RDR-12, RDR-13, WP19-T07 |
| DBR-007 | Self-declaration if the controllers differ | robust-design | proposed | REQ-ENR-006, RDR-21, RDR-14, JF-15, JF-22 |
| DBR-008 | The pilot text names the hashed-number check | robust-design | proposed | REQ-ENR-006, REQ-CON-003, REQ-CON-001, RDR-21, RDR-14 |
| DBR-009 | RCT T2–T4 number control: birth-year check with confirmation on signal | robust-design | proposed | REQ-ASM-006, RDR-09, Q-10 |
| DBR-010 | The notice template carries four clauses | robust-design | proposed | REQ-CON-001, WP19-T07 |
| DBR-011 | Law-based gate criteria are never carried | stricter-reading | proposed | REQ-DOC-005 |
| DBR-012 | Silence never closes a question | stricter-reading | proposed | REQ-DOC-005 |
| DBR-013 | Processor incident runbook: first notice within 1 h, written notice within 8 h, 1-h outage trigger | stricter-reading | proposed | REQ-OPS-008, REQ-OPS-014, Q-27, JF-09, WP05-T09, WP19-T10 |
| DBR-014 | Annex and operator-agreement clauses on incident and outage notice | robust-design | proposed | REQ-DOC-006, Q-23, Q-27, WP19-T05, WP19-T10 |
| DBR-015 | Consent-record renderer with a default-off consent-time trigger | robust-design | proposed | REQ-DAT-016, RDR-18, JF-21 |
| DBR-016 | Monthly automated security re-tests from G3 to G7 and a granskning at G6 | robust-design | proposed | REQ-SEC-010, WP18-T03, WP20-T01 |
| DBR-017 | Participant token pages captured per release as web archives | stricter-reading | proposed | REQ-OPS-013, RDR-18, WP20-T06 |
| DBR-018 | No guardian path, and not-mature 16–17-year-olds are excluded | practice | proposed | REQ-CON-008, REQ-GOV-003, RDR-13, Q-09, JF-05 |
| DBR-019 | The 2027 wording of 18 § governs every consent | stricter-reading | proposed | REQ-GOV-003, RDR-13, JF-05 |
| DBR-020 | No action when a participant turns 18 | practice | proposed | REQ-CON-009, RDR-13, Q-09, JF-05 |
| DBR-021 | The two-year lapse counts from the decision date, enforced by the gate | stricter-reading | proposed | REQ-GOV-001, REQ-GOV-003, RDR-12, JF-05 |
| DBR-022 | Fixed consent scopes | practice | proposed | REQ-CON-002, RDR-12 |
| DBR-023 | The phrase bank is a frozen, approved content-release item | stricter-reading | proposed | REQ-FBK-004, REQ-INT-001, RDR-05, RDR-06, Q-29 |
| DBR-024 | The memo records how the application's p.2 categories were chosen | stricter-reading | proposed | REQ-GOV-007, RDR-01, WP19-T03 |
| DBR-025 | Claims check on written texts the project issues | robust-design | proposed | REQ-GOV-007, REQ-MDR-005, RDR-01, WP19-T03 |
| DBR-026 | Daily checklist entries are reviewed in the composer at each feedback slot | robust-design | proposed | REQ-SAF-001, REQ-SAF-004, RDR-10 |
| DBR-027 | IPS F-14 worded for an optional RCT interest form | robust-design | proposed | REQ-ENR-002, REQ-GOV-009, RDR-12, Q-16 |

## Deliveries to the controller

A row is added only from the registrator's receipt (method §7). Claude Code never fills in the reference.

| Register version | Date | SHA-256 of the PDF/A | Registrator's reference |
|---|---|---|---|

## Entries

The entries below were drafted from the design simplification analysis of 2026-12-10 (`../evidence/2026-12-10-design-simplification-analysis/`) when the cuts the owner approved on 2026-12-11 (decisions 1–4, "Approve all 77") were applied. Each is `proposed` until an owner direction in `../progress.md` adopts it with an "Adopts:" clause. Two further drafts, C2 (cut 7) and A19 (cut 60), belong to cuts held for the archive check in `../changes/CHG-0001.md`. They are kept in `../evidence/2026-12-11-cuts/held-entry-drafts.md` and get a number here only when CHG-0001 records the answer of KI's arkivansvarig and the cut is applied.

### DBR-001 — Each disclosure ground has a fixed data scope

| Field | Content |
|---|---|
| Status | proposed |
| Basis | stricter-reading |
| Question | When study staff disclose study information to a care provider or to 112, must the disclosure be documented so that its lawfulness and limits can be shown, and is a coded ground, a legal-ground reference and a recipient category, without free text, enough? (JF-03 f; RDR-10 pt 5; REQ-SAF-005) |
| Frameworks | GDPR Art. 5(1)(c) and 5(2) (SRC-LAW-02, EXT); OSL 12 kap. 2 § and 24 kap. 8 § (SRC-LAW-17, SRC-LAW-04, PRIM) |
| Readings | Lenient (run 1): the coded ground and the recipient category are enough. Strict: the controller must be able to show that each disclosure was lawful and limited (Art. 5(2); OSL 12 kap. 2 § lets the person lift secrecy “helt eller delvis”), so the record shows the ground, recipient category, date and named actor, and each ground has a fixed data scope. |
| Adopted | The strict reading. The clinician handbook's ground table fixes the data disclosed for each ground: consent, the participant's identity, phone number and the reason for the referral as told to the participant; emergency, identity, phone number and the nature of the acute concern; a statutory report, what the duty requires. A note in REQ-SAF-005 says that the disclosure code implies that scope. No new column and no free text. |
| Why no further answer was sought | Stricter reading: all five criteria hold, so JF-03 f is settled by design. Route not taken: a legal opinion on JF-03 f within the JF-03 order, roughly 0.25 PD of lawyer and DPO time. |
| Criteria | 1 interpretive: yes, whether Art. 5(2) and OSL 12 kap. 2 § require a documented scope per disclosure is a reading, not settled text; 2 one stricter reading: yes, a fixed scope per ground meets GDPR, OSL and the no-free-text rule of REQ-SAF-005 at once, no conflict found; 3 minor: yes, one handbook table and one REQ note, 0.1 PD, no new data item, participant text, step, flow or recipient, recurring negligible; 4 reversible: yes, a handbook edit, point of no return none; 5 recorded: this entry |
| Evidence | evidence/primary-sources/auto-2026-12-10/eu/GDPR_2016-679_OJ-L119-2016_32016R0679_EN.txt SHA-256 0dd9d876ab4e3cc43873b90b2c95247e3fb095ce10de2334e93a2354db16dd94, Art. 5(2) (l.967): “The controller shall be responsible for, and be able to demonstrate compliance with, paragraph 1 (‘accountability’).” evidence/primary-sources/auto-2026-12-10/se-statutes/SFS-2009-400_Offentlighets-och-sekretesslagen_OSL_konsoliderad.txt SHA-256 d926e85f81c98a81868a0ed6ba03cddd95e69965165901c4fee86781fd724169, 12 kap. 2 § (l.1569–1570): “En enskild kan helt eller delvis häva sekretess som gäller till skydd för honom eller henne”. Checked by Claude Code, quotes located in the filed copies and not a VER, on 2026-12-11 |
| Design | REQ-SAF-005 (the code implies the scope), REQ-SAF-009 (the handbook's ground table); RDR-10 (pt 5 disclosure rules); WP19-T10 |
| Change control | n/a (CHG opened in the design PR; class Normal; handbook text and a REQ-SAF-005 note, no new column, no tripwire) |
| Cost | one-off 0.1 PD; recurring: negligible |
| Risk if wrong | Slightly less latitude in what staff may disclose under consent. Reversed by a handbook edit and a superseding entry. |
| Revisit if | JF-03 answered by the authorised representative, or G3 (handbook signature) |
| Controller visibility | The JF list (JF-03 f note); the clinician handbook, signed at G3; the G3 gate snapshot |
| Confirmation needed from | authorised representative |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/fields-strict/F04-care-boundary-safety.md (Lenient defaults reversed, row JF-03(a)(f)); report.md §(k) A10 and §(l) A10 |
| History | 2026-12-11 proposed under method v0.4 (design simplification report §l A10, cut 29) |

### DBR-002 — DPA annex checklist from MCFFS 2026:11 4 kap. 1–4 §§ and a supply-chain table

| Field | Content |
|---|---|
| Status | proposed |
| Basis | robust-design |
| Question | JF-09 b and c and Q-27 (a): which supply-chain requirements go into the DPA annex, and what does KI need for its own supply-chain assessment under cybersäkerhetslagen 2 kap. 3 § p. 4 before the processor, hosting, backup and 46elks are chosen, now that the CI supply-chain extras (the transitive package-count ceiling and the automated Node support-matrix check) are dropped (cut 62 of the design simplification analysis)? |
| Frameworks | Cybersäkerhetslagen (2025:1506) 2 kap. 3 § andra stycket 4 and 3 kap. 3–8 §§, MCFFS 2026:11 4 kap. 1–4 §§ with their allmänna råd (SRC-LAW-13, EXT); GDPR Art. 28(3)(h) and 28(4) (SRC-LAW-02, EXT); KI's Anvisningar om informationssäkerhet, Dnr 1-143/2025 (SRC-GUIDE-28, EXT) |
| Readings | Lenient: the annex takes only the allmänt råd of MCFFS 2026:11 4 kap. 4 § on outsourcing contracts, and KI's assessment needs nothing from the processor. Strict: every requirement and allmänt råd of 4 kap. 1–4 §§ is annex content, flowed down to sub-processors with an audit clause, and KI's assessment rests on a table of every supplier and software source. |
| Adopted | The DPA annex (WP19-T05) carries a checklist that takes every requirement and allmänt råd of MCFFS 2026:11 4 kap. 1–4 §§ as annex content, with flow-down to sub-processors and an audit clause that also covers the supervisory authority's audits and scans. A supply-chain table lists each supplier and software source the system depends on (hosting, backup storage, 46elks, the external monitor, the alert relay, the npm registry, container base images, OS package and signature mirrors) with its role, data, location, certification under MCFFS 2026:11 4 kap. 3 §, sub-suppliers, fallback if unavailable and incident contact. KI signs its own Q-27 (a) assessment on this basis and sets the DPA deadline; neither is settled by this entry. |
| Why no further answer was sought | robust-design: the checklist and table hold whether or not KI and Klara Psykiatri are in scope of cybersäkerhetslagen (JF-09 a, b) and whatever KI's own assessment asks for, because annex text is a proposal that KI decides at the DPA signature. Route not taken: a legal opinion on JF-09 b and c as part of the paid JF-09 order, or a huvudman decision on the annex content before drafting; rough cost about 1–2 PD of counsel or controller time, against 0.5 PD of annex text. |
| Criteria | n/a (robust-design: contract text decided by KI at the DPA signature) |
| Evidence | ../evidence/primary-sources/manual/mcffs-2026-11-sakerhetsatgarder-ledningens-utbildning.pdf SHA-256 084d01ee3419cc1c792aaee83d3315d6ddd421a5bb5264010d8e4853c35af66a, 4 kap. 1 § andra stycket: “Verksamhetsutövaren ska säkerställa att de krav som ställs på verksamhetsutövaren i denna författning uppfylls av leverantören utom i de delar kravet i sin helhet uppfylls av verksamhetsutövaren.”; 4 kap. 2 §: “identifiera och hantera behovet av att leverantören ger relevant information om sina underleverantörer”. ../evidence/primary-sources/auto-2026-12-10/se-statutes/SFS-2025-1506_Cybersakerhetslagen_konsoliderad.txt SHA-256 2526fd99ac02b7504ac1c3fbafb03bcd587808287884fa23e002d7bc9b3664bf, 2 kap. 3 §: “4. säkerhet i leveranskedjan”. ../evidence/primary-sources/auto-2026-12-10/eu/GDPR_2016-679_OJ-L119-2016_32016R0679_EN.txt SHA-256 0dd9d876ab4e3cc43873b90b2c95247e3fb095ce10de2334e93a2354db16dd94, Art. 28(3)(h): “allow for and contribute to audits, including inspections, conducted by the controller or another auditor mandated by the controller”. Quotes checked by Claude Code against the filed copies on 2026-12-11; SRC-LAW-02, SRC-LAW-13 and SRC-GUIDE-28 are EXT until a named human verifies them (REQ-DOC-005). |
| Design | REQ-DOC-006, REQ-DOC-005; WP19-T05 (annex checklist, flow-down, audit clause, supply-chain table); G0 pack PU-03 |
| Change control | n/a (CHG opened in the design PR; class Standard: contract-annex text and a table, decided by KI at the DPA signature; no tripwire) |
| Cost | one-off 0.5 PD; recurring: negligible |
| Risk if wrong | A longer annex than KI needs; reversed by a superseding entry before the DPA signature, by an annex amendment after it (point of no return: the DPA signature). |
| Revisit if | JF-09 b or c is answered; KI's Q-27 (a) assessment is signed; MCFFS 2026:11 is amended; before G0 |
| Controller visibility | G0 pack PU-03, PU-13 and §8; the DPA annex draft (WP19-T05); the G0 gate snapshot (REQ-DOC-005) |
| Confirmation needed from | authorised representative |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/report.md §(f) cut 62, §(i) item 36 and §(l) group A, A15; fields-strict/F07-security-infrastructure-ops.md, row JF-09 (c) |
| History | 2026-12-11 proposed under method v0.4 (design simplification cut 62, report §(l) A15, re-based on KI as forskningshuvudman) |

### DBR-003 — Staff web built and reviewed as covered by DOS-lagen

| Field | Content |
|---|---|
| Status | proposed |
| Basis | robust-design |
| Question | JF-12 a (staff part): is the staff web (web-staff, used by the study team that the PI appoints, and by processor staff in the operator role) digital offentlig service under DOS-lagen 10 §, so that it must meet the föreskrifter and have an accessibility statement, or an internal web-based system outside the act? |
| Frameworks | DOS-lagen (lag 2018:1937) 9, 10 and 13 §§ and MDFFS 2019:2 6 § (SRC-LAW-06, EXT); Digg's rättsliga vägledning kap. 6 on intranät, interna webbaserade system and extranät, and Digg's "Skapa en tillgänglighetsredogörelse" on services behind a login (filed, no SRC ID yet, EXT); diskrimineringslagen (2008:567) and arbetsmiljölagen as the baseline Digg sets for internal systems (not in the source register) |
| Readings | (1) Lenient: the staff web is an internal web-based system that Digg kap. 6 places outside the act, so only diskrimineringslagen and arbetsmiljölagen apply: no review and no statement. (2) Strict: DOS-lagen 9 § has no exemption for internal systems, 10 § covers digital service that the actor provides through a technical solution under its control, and the staff web is also used by people outside KI's own staff (processor staff, the operator), closer to an extranet offered to external parties, so it is covered: WCAG 2.2 AA build, review and a statement readable without login. |
| Adopted | Built and reviewed as covered, whatever the answer: staff routes × role in the WP17-T01 axe CI job and in the own-review sample (DBR-004); a desktop screen-reader check of the staff routes (WP17-T02); paste and password managers allowed in the staff login and TOTP fields (WCAG 3.3.8); a staff-web accessibility statement readable without login on the staff host. |
| Why no further answer was sought | robust-design: the design meets both readings. Its cost (about 3 PD one-off and 0.25 PD a year) exceeds the cost of asking, so it rests on the owner's choice under OD-12 (progress.md, 2026-12-11, decision 13: "the staff web meets DOS-lagen"). Route not taken: a legal opinion on JF-12 a (about 0.5–1 lawyer day), or the lenient practice (Digg kap. 6, level 2) put to the authorised representative as a step-5 decision (about 0.1 PD of the representative's time). |
| Criteria | n/a (robust-design; criterion 3 does not hold, because the recurring effort of about 0.25 PD a year is above negligible) |
| Evidence | evidence/primary-sources/auto-2026-12-10/guidance/digg/Digg-rattslig-vagledning-kap-6-tillampningsomrade-vad-omfattas.txt SHA-256 858acb55758695f92d5eca3e3033a0ca10fae0bef9a8c57fa68f390b2838f631, line 45: "Interna ärendehanteringssystem, personaladministrativa system och andra interna webbaserade system räknas inte som intranät som träffas av DOS-lagen." and line 49: "Om en aktör som omfattas av DOS-lagen tillhandahåller en webbplats som är ett extranät, så gäller kraven i lagen för webbplatsen." evidence/primary-sources/auto-2026-12-10/se-statutes/SFS-2018-1937_DOS-lagen_konsoliderad.txt SHA-256 3911c2a24e4c4b4d0f09a737ea8beed61802af81eb99ded52ee212e2eadcfec7, 10 §: "Digital service som tillhandahålls av en offentlig aktör genom en teknisk lösning som står under aktörens kontroll ska följa tillgänglighetskraven enligt föreskrifter som har meddelats med stöd av denna lag." evidence/primary-sources/auto-2026-12-10/guidance/digg/Digg-skapa-en-tillganglighetsredogorelse.txt SHA-256 3ed339c95ace5dcfa8c782b666ed72126c96666fb5998f6290146e4277e7a925, line 93: "En tillgänglighetsredogörelse som enbart är åtkomlig efter att personer har loggat in på webbplatsen eller appen är inte lätt åtkomlig." Checked by Claude Code (quotes located in the filed texts) on 2026-12-11; not VER. |
| Design | REQ-ACC-001 (staff web covered; staff routes in CI; paste in the login and TOTP fields); REQ-ACC-002 (staff-web statement readable without login); WP17-T01, WP17-T02, WP17-T03 and WP17-T04; plan §6 G3 criterion |
| Change control | n/a (CHG opened in the design PR; class Normal; no tripwire: the statement page is static information, and the staff web is the existing function F-02) |
| Cost | one-off 3 PD (2.5–3); recurring: 0.25 PD per year |
| Risk if wrong | If the staff web is outside the act, about 3 PD and 0.25 PD a year buy accessibility the act did not require; the work still serves the diskrimineringslagen and arbetsmiljölagen baseline. The staff statement can be withdrawn at any time, and no participant data are touched. |
| Revisit if | JF-12 a answered by KI's accessibility function or a legal opinion; Digitaliseringsmyndigheten's guidance on internal systems after 2027-01-01 (checked at G3); the G3 own review finds staff-web fixes beyond about 3 PD, which then go to the authorised representative as a step-5 decision on Digg kap. 6 |
| Controller visibility | G0 pack PU-13 and §8 (the owner-chosen robust designs, OD-12); JF list, JF-12 a marked "föreslås stängd" for the staff part; the PI question sheet; the G3 gate snapshot |
| Confirmation needed from | authorised representative |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/fields-strict/F09-accessibility-ux-content-recruitment.md (rows "REQ-ACC-001 (scope: staff web) / Digg kap. 6" and JF-12 a); report.md §(c), §(k) reversal 41 and §(l) A26; review-of-final C-07 and C-26 |
| History | 2026-12-11 proposed under method v0.4 (cut 75, staff-web part, after the owner chose the robust design under OD-12 on 2026-12-11, a choice of what to build that adopts no entry) |

### DBR-004 — Own accessibility review (egen granskning) instead of an external audit

| Field | Content |
|---|---|
| Status | proposed |
| Basis | practice |
| Question | REQ-ACC-001 and the plan §6 G3 criterion: must the accessibility review that the statement reports (MDFFS 2019:2 6 § p. 4, the evaluation method and its date) be done by an external party before G3, or may it be the controller's own review (egen granskning)? |
| Frameworks | DOS-lagen (lag 2018:1937) 10 and 13 §§ and MDFFS 2019:2 6 § p. 4 as amended by MDFFS 2021:2 (SRC-LAW-06, EXT); Digg's guidance "Skapa en tillgänglighetsredogörelse" (filed, no SRC ID yet, EXT); KI's own accessibility policy (not on file; asked by G2) |
| Readings | (1) Lenient: DOS-lagen 13 § asks for a statement, not a review, so a statement without a recorded review would do. (2) The statement reports a review with its method and date (MDFFS 6 § p. 4), and Digg lists egen granskning and granskning av extern part as methods, so a recorded own review meets the rule. No reading on file requires an external party: the external audit before G3 was a plan choice, not a reading of a rule. |
| Adopted | A recorded own review (egen granskning) before G3, at the rct-1.0 OQ and then yearly until G7, on staging with synthetic data. The WP17-T01 axe job and the WP17-T02 manual checklist run over a defined sample of every participant route and state and, with DBR-003, the staff routes × role. The method, the date and the deficiencies found are recorded in validation/a11y-manual.md and signed by a reviewer who did not build the pages. An external review is bought only if KI's policy requires one, after a complaint, or on a supervisory request. |
| Why no further answer was sought | practice: Digg's guidance on the accessibility statement (level 2, the authority that supervised DOS-lagen until 2026-12-31; strong, because it lists the evaluation methods expressly) answers the question, and the own review is at least as strict as every reading on file. Route not taken: a legal opinion on JF-12 (about 0.5–1 lawyer day), or the external audit itself (2–4 PD plus an external fee). KI's accessibility function is asked by G2, as a confirm-fact in one e-mail (about 0.1 PD), whether KI's own policy accepts egen granskning; its answer is input to the authorised representative's confirmation. |
| Criteria | n/a (practice) |
| Evidence | evidence/primary-sources/auto-2026-12-10/guidance/digg/Digg-skapa-en-tillganglighetsredogorelse.txt SHA-256 3ed339c95ace5dcfa8c782b666ed72126c96666fb5998f6290146e4277e7a925, line 37: "Utvärderingsmetod (till exempel egen granskning eller granskning av extern part)." and line 68: "Det rekommenderas att uppgifterna i tillgänglighetsutlåtandet regelbundet – minst en gång om året – ses över med avseende på exaktheten"; level 2, strong. evidence/primary-sources/auto-2026-12-10b/se-foreskrifter/digg/MDFFS-2019-2_Digg-tillganglighet-digital-offentlig-service_konsoliderad-version-page.txt SHA-256 ff1f3b92a2333bb4a51e9ebf865603f58d5140b8d758ee021c28af55d82b258d, 6 § p. 4: "datum för när bedömningen om den digitala servicen uppfyller kraven i 4 §, som ligger till grund för tillgänglighetsredogörelsen, utfördes och vilken metod som har använts för att göra bedömningen". evidence/primary-sources/auto-2026-12-10/se-statutes/SFS-2018-1937_DOS-lagen_konsoliderad.txt SHA-256 3911c2a24e4c4b4d0f09a737ea8beed61802af81eb99ded52ee212e2eadcfec7, 13 §: "En offentlig aktör ska för sådan digital service som avses i 10 § tillhandahålla en tillgänglighetsredogörelse." Checked by Claude Code (quotes located in the filed texts) on 2026-12-11; not VER. |
| Design | REQ-ACC-001 (own review over the WP17-T04 sample); REQ-ACC-002 and WP17-T03 (each statement states the method of this own review); plan §6 G3 criterion (own accessibility review recorded and signed); WP17-T04 and WP17 Human; WP20-T01 (the yearly own review, G3 to G7); system description v1.0, row Tillgänglighet and SB-44 |
| Change control | n/a (CHG opened in the design PR; class Normal; before G2, no tripwire) |
| Cost | one-off 0 PD (it replaces the external audit; the review's own effort, about 1 PD at G3, is inside the WP17 estimate); recurring: 0.25 PD per year (the yearly review Digg recommends, G3 to G7) |
| Risk if wrong | If KI's policy or the supervisory authority requires an external review, one is bought then (2–4 PD plus a fee, a Q-22 cost), known from KI's answer by G2. The pages do not change, and no participant data are touched. |
| Revisit if | KI's accessibility function answers by G2 that KI's policy requires an external review; a complaint or a request from Digitaliseringsmyndigheten; new föreskrifter under DOS-lagen, or a new EN 301 549 citation, before G3 (the one G3 check of the authority, the föreskrift and the EN version) |
| Controller visibility | G0 pack PU-13 and §8; the G0 pack §4.4 row on the accessibility statements; the PI question sheet (item 32); system description v1.0, row Tillgänglighet (PI-approved at G2); the G3 gate snapshot |
| Confirmation needed from | authorised representative |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/fields-strict/F09-accessibility-ux-content-recruitment.md (row "REQ-ACC-001 (external audit)"); agents/33-reconcile-F09-accessibility-ux-content-recruitment.md; report.md §(f) cut 28 and §(l) A29 |
| History | 2026-12-11 proposed under method v0.4 (cut 28 of the design simplification analysis, approved by the owner on 2026-12-11) |

### DBR-005 — Accessibility statements carry two dates, re-dated at every production deployment

| Field | Content |
|---|---|
| Status | proposed |
| Basis | stricter-reading |
| Question | REQ-ACC-002 update cadence: for an e-service deployed in releases, when must the statement's date of last update change, and what does the date of the assessment refer to (MDFFS 2019:2 6 § p. 4 and its second paragraph)? |
| Frameworks | DOS-lagen (lag 2018:1937) 13 § and MDFFS 2019:2 6 § as amended by MDFFS 2021:2 (SRC-LAW-06, EXT); Commission Implementing Decision (EU) 2018/1523 on the model accessibility statement, as Digg quotes it (not on file); Digg's "Skapa en tillgänglighetsredogörelse" (filed, no SRC ID yet, EXT) |
| Readings | (1) Lenient: re-date the statement only when participant templates or routes change, plus a yearly review. (2) Strict: "ska spegla ... aktuella tillgänglighet" (MDFFS 6 §) and Digg's "kan detta innebära att redogörelsen behöver uppdateras vid varje produktionssättning" read as "does": the date of last update follows the review at each production deployment, and the assessment date is the date of the last full review. |
| Adopted | Stricter reading adopted by design. Each statement carries two dates that the build stamps from the release record: "senast uppdaterad", set by each production deployment's review (the blocking axe run plus a manual check of the pages that a CI diff of rendered output flags), and "bedömning utförd", the date of the last full own review (G3, the rct-1.0 OQ, then yearly; DBR-004). The freeze guard exempts only these two date fields, and any other change to a statement after a freeze goes through T9. |
| Why no further answer was sought | stricter-reading: all five criteria hold, so asking is unnecessary. Route not taken: a confirm-fact to KI's accessibility function on its own update routine (about 0.1 PD), or a legal opinion on MDFFS 6 § (about 0.5 lawyer day). |
| Criteria | 1 interpretive: yes, the doubt is what "spegla aktuella tillgänglighet" and the date of last update require for an e-service deployed in releases; 2 one stricter reading: yes, checked against DOS-lagen and MDFFS, GDPR (the dates carry no personal data), the ethics approval (only the two date fields are exempt from the freeze guard, and statement wording after a freeze still goes through T9) and the archive rules (each re-dated statement is a published change that REQ-OPS-013 already captures, with no change to the capture routine), no conflict found; 3 minor: yes, one-off 0.5 PD, no new data item, participant text, step, flow or recipient, no new IPS row, and recurring effort negligible because the stamps and the diff are automated and the manual look covers only flagged pages; 4 reversible: yes, the cadence can be relaxed at any time without touching participant data, point of no return none; 5 recorded: this entry |
| Evidence | evidence/primary-sources/auto-2026-12-10b/se-foreskrifter/digg/MDFFS-2019-2_Digg-tillganglighet-digital-offentlig-service_konsoliderad-version-page.txt SHA-256 ff1f3b92a2333bb4a51e9ebf865603f58d5140b8d758ee021c28af55d82b258d, 6 §: "Tillgänglighetsredogörelsen ska spegla webbplatsens eller den mobila applikationens aktuella tillgänglighet." and p. 4: "samt datum när tillgänglighetsredogörelsen senast uppdaterades". evidence/primary-sources/auto-2026-12-10/guidance/digg/Digg-skapa-en-tillganglighetsredogorelse.txt SHA-256 3ed339c95ace5dcfa8c782b666ed72126c96666fb5998f6290146e4277e7a925, line 127: "För en e-tjänst där en aktör gör produktionssättningar kan detta innebära att redogörelsen behöver uppdateras vid varje produktionssättning." and line 66, Digg quoting the Commission decision on the date of last update: "om en sådan översyn har genomförts utan en fullständig utvärdering av webbplatsen/den mobila applikationen, oavsett om översynen lett till några förändringar i fråga om tillgänglighet." Checked by Claude Code (quotes located in the filed texts) on 2026-12-11; not VER. |
| Design | REQ-ACC-002 (two dates per statement, stamped from the release record); WP17-T01 (rendered-output diff) and WP17-T03; WP10-T06 (freeze-guard exemption for the two date fields) |
| Change control | n/a (CHG opened in the design PR; class Normal; the T9 routine stays for statement wording after a freeze, with only the two date fields exempt) |
| Cost | one-off 0.5 PD; recurring: negligible |
| Risk if wrong | About 0.5 PD for the date stamps and the diff. If the lenient cadence is enough, the per-deployment re-dating can be dropped without touching participant data. |
| Revisit if | Digitaliseringsmyndigheten's guidance on statements after 2027-01-01 (checked at G3); the first published statements at G3; a supervisory request |
| Controller visibility | G0 pack PU-13 and §8, where stricter readings are listed separately; the published statements; the G3 gate snapshot |
| Confirmation needed from | authorised representative |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/fields-strict/F09-accessibility-ux-content-recruitment.md (row "REQ-ACC-002 / WP17-T03 (accessibility statement)"); report.md §(h) item 13, §(k) reversal 43 and §(l) A30 |
| History | 2026-12-11 proposed under method v0.4 (cut 75, re-dating part) |

### DBR-006 — One information text at the 15–17 reading level

| Field | Content |
|---|---|
| Status | proposed |
| Basis | practice |
| Question | Must the study have separate adult and youth information texts and notices, each with a layered summary, or may one text written for 15–17-year-olds serve all ages? (REQ-CON-001; RDR-12 pt 4; WP19-T07) |
| Frameworks | Etikprövningslagen 16–18 §§ (SRC-LAW-01, PRIM); EPM's Vägledning om etikprövning 2023 p. 39 and FAQ on including children and young people in research (SRC-GUIDE-03, PRIM); GDPR Art. 12(1) and 13 (SRC-LAW-02, EXT) |
| Readings | (1) Separate adult and youth texts and notices, each with a layered summary and a full text. (2) One base text written and presented as EPM's age-adapted 15–17 text, used for all ages, with an under-18 section and one linked notice page. (3) One adult text without age adaptation. |
| Adopted | Reading (2). One base information text at a 15–17 reading level with a short under-18 section (own consent after the maturity assessment, guardians not contacted, the duty to report concern for a child) and one linked privacy-notice page, all hashed and linked to the approval. A separate youth text, if EPM asks for one, is a content variant with no code change. A layered summary only if the PI chooses one. |
| Why no further answer was sought | Practice, no less strict: EPM (level 2, strong) recommends age-adapted information for 15–17-year-olds and describes it as like adult information, so a text written for 15–17-year-olds serves both groups at least as strictly. The route not taken is a confirm-fact with EPM or a legal opinion on whether two texts are required, about 1–2 PD and some waiting time; EPM reviews the texts at G2 anyway. |
| Criteria | n/a (basis practice) |
| Evidence | evidence/primary-sources/auto-2026-12-10/guidance/etikprovningsmyndigheten/EPM-Vagledning-om-etikprovning.pdf SHA-256 46169ffa6d594335cb451242b915dffd332c7e7b07b95c56d6f9741f53420164, printed p. 39 (level 2, strong): "Myndigheten rekommenderar åldersanpassad information till barn och ungdomar, uppdelat på 6–11 år, 12–14 år och 15–17 år." evidence/primary-sources/auto-2026-12-10/guidance/etikprovningsmyndigheten/EPM-FAQ-barn-och-unga-inkluderas-i-forskning.txt SHA-256 013cb08a78e0cfc8ba661246b527d8148e034576463c0644b43184c1322611a2 (level 2, strong): "Information till denna åldersgrupp liknar forskningspersonsinformation till vuxna." evidence/2026-12-10-design-simplification-analysis/fields-strict/F01-ethics-consent-minors.md SHA-256 a618359eedd1ec634614d802e38b70f7063cdb526756e22c072c7bc508f1adf1: "As in run 1: one text at the 15–17 level, presented as EPM's age-adapted 15–17 text (Vägledning p.39)." Checked by Claude Code (design simplification analysis, run-2 verifier of the field named) on 2026-12-10, and each quote against the filed copy on 2026-12-11. |
| Design | REQ-CON-001; RDR-12 pt 4; RDR-13 pt 5; WP08-T04; WP19-T07; the G2 and G3 text criteria (plan §6) |
| Change control | n/a (CHG opened in the design PR; class Normal before G2, Kritisk-Studie from G2, T9 after the content freeze) |
| Cost | one-off 0 PD; recurring: negligible |
| Risk if wrong | EPM asks for a separate youth text by komplettering; it is added as a content variant without code. Point of no return: the G2 submission. |
| Revisit if | EPM's komplettering on the pilot application (G2); G4 (RCT texts) |
| Controller visibility | the G2 batch of the register (method §7); the PI question sheet; the G2 draft texts |
| Confirmation needed from | PI; authorised representative |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/report.md §(f) cut 10 and §(l) B1; fields-strict/F01-ethics-consent-minors.md (REQ-CON-001 row) and F09 (youth-variant row); agents/26-reconcile-F01-ethics-consent-minors.md item 26 |
| History | 2026-12-11 proposed under method v0.4 (cut 10) |

### DBR-007 — Self-declaration if the controllers differ

| Field | Content |
|---|---|
| Status | proposed |
| Basis | robust-design |
| Question | If the pilot and the RCT get different controllers, how are pilot participants kept out of the RCT without passing research-secret data between them? (JF-15 d; JF-22 c; REQ-ENR-006; RDR-21 pt 11) |
| Frameworks | OSL 24 kap. 8 §, 10 kap. 15 a § and 27 §, 12 kap. 2 § (SRC-LAW-17, PRIM); GDPR Art. 5(1)(c) and 26 (SRC-LAW-02, EXT); the scope of the RCT ethics approval over the screening script (SRC-LAW-01, PRIM) |
| Readings | (1) A one-bit query answered by the pilot instance under an inter-controller arrangement, which needs a named OSL ground. (2) Self-declaration of pilot participation in the RCT screening call, with no data transfer. |
| Adopted | Reading (2). No query between instances is built. The RCT screening call asks about pilot participation in every case; on a shared instance the phone-hash lookup applies as well (DBR-008). |
| Why no further answer was sought | Robust design: self-declaration discloses nothing, so it holds under every reading of OSL and GDPR, and the question whether a one-bit answer is a disclosure (JF-15 d, a legal opinion of about 2–3 PD plus a fee) is not asked. With KI as controller of every sub-study, the default, the case does not arise. |
| Criteria | n/a (basis robust-design) |
| Evidence | evidence/primary-sources/auto-2026-12-10/se-statutes/SFS-2009-400_Offentlighets-och-sekretesslagen_OSL_konsoliderad.txt SHA-256 d926e85f81c98a81868a0ed6ba03cddd95e69965165901c4fee86781fd724169, 10 kap. 15 a §: "Första stycket gäller inte i fråga om sekretess enligt 24 kap. 2 a och 8 §§". evidence/2026-12-10-design-simplification-analysis/fields-strict/F10-governance-contracts-budget.md SHA-256 ea7052edebfb40fe487420c620db5e3cff706ed83f6c79f96ae801b03160d20a: "No data flows between controllers, which is the strictest OSL reading." Checked by Claude Code (design simplification analysis, run-2 verifier of the field named) on 2026-12-10, and each quote against the filed copy on 2026-12-11. |
| Design | REQ-ENR-006; RDR-21 pt 11; RDR-14 pt 7; the RCT screening script (G4) |
| Change control | n/a (CHG opened in the design PR; class Normal now, Kritisk-Studie for the RCT screening script at G4) |
| Cost | one-off 0 PD; recurring: negligible |
| Risk if wrong | If the controllers differ, a pilot participant who does not declare could enrol in the RCT; an expected 0–1 case, recorded as a deviation and stated as a protocol limitation. |
| Revisit if | Q-02 (KI names a different controller for a sub-study); JF-15; G4 |
| Controller visibility | G0 roles memo §3.5 (P-31); the G2 batch of the register (method §7) |
| Confirmation needed from | authorised representative; PI |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/report.md §(f) cut 14 and §(l) B8; fields-strict/F01, F02, F06 and F10 (RDR-21 pt 11 rows) |
| History | 2026-12-11 proposed under method v0.4 (cut 14) |

### DBR-008 — The pilot text names the hashed-number check

| Field | Content |
|---|---|
| Status | proposed |
| Basis | robust-design |
| Question | On the shared instance, the RCT enrolment looks up pilot participants' phone hashes (REQ-ENR-006) and refuses a consent invite to a number held by a non-withdrawn participant (REQ-CON-003). Must the pilot information text mention that further use? (RDR-14 pt 7; RDR-21 pt 11) |
| Frameworks | GDPR Art. 5(1)(b) and 13(3) (SRC-LAW-02, EXT); Etikprövningslagen 16 § and the scope of the pilot ethics approval (SRC-LAW-01, PRIM) |
| Readings | (1) The same-controller lookup is ordinary processing within the pilot purpose and needs no sentence. (2) It is a further use of pilot data that the pilot notice must mention. (3) Switch the lookup off, which weakens the one-number-per-participant control behind STOPP and inbound matching. |
| Adopted | The pilot information and consent text carries one [PLATSHÅLLARE] sentence for the PI that the hashed number is checked at later enrolment to exclude pilot participants from the RCT and to keep one number per participant. The lookup and REQ-CON-003 rest on that sentence, and the G3 notice criterion checks it. |
| Why no further answer was sought | Robust design: the sentence makes the lookup lawful under both readings and keeps the security control, so neither a huvudman decision by KI's authorised representative on the pilot purpose nor a Kritisk change re-scoping REQ-CON-003 (about 1–2 PD) is needed. The wording stays the PI's (method §5). |
| Criteria | n/a (basis robust-design) |
| Evidence | evidence/primary-sources/auto-2026-12-10/eu/GDPR_2016-679_OJ-L119-2016_32016R0679_EN.txt SHA-256 0dd9d876ab4e3cc43873b90b2c95247e3fb095ce10de2334e93a2354db16dd94, Art. 13(3): "Where the controller intends to further process the personal data for a purpose other than that for which the personal data were collected, the controller shall provide the data subject prior to that further processing with information on that other purpose". evidence/2026-12-10-design-simplification-analysis/fields-strict/F06-trial-methodology-reporting.md SHA-256 13ed4b2a05f3cd487fc851abca1216c18ca4fdf1daee5de81eace26094e1e43f: "the draft pilot information and consent text carries a [PLATSHÅLLARE] sentence saying the number is checked in hashed form at later enrolment, for one number per participant and exclusion from the RCT." Checked by Claude Code (design simplification analysis, run-2 verifier of the field named) on 2026-12-10, and each quote against the filed copy on 2026-12-11. |
| Design | REQ-ENR-006; REQ-CON-003; REQ-CON-001 (the pilot information text); RDR-21 pt 11; RDR-14 pt 7; WP19-T07; the G3 notice criterion (plan §6) |
| Change control | n/a (CHG opened in the design PR; class Normal before G2, T9 after the pilot-1.0 freeze) |
| Cost | one-off 0.25 PD; recurring: negligible |
| Risk if wrong | One sentence of extra pilot text. Without it, adding the sentence after the first pilot consent needs an amendment and re-information. Point of no return: the G2 submission. |
| Revisit if | Q-02; G2 (the PI's draft pilot texts, 2027-03-31) |
| Controller visibility | the G2 batch of the register (method §7); the PI question sheet; the G2 draft texts |
| Confirmation needed from | PI; authorised representative |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/report.md §(f) cut 14 and §(l) B12; fields-strict/F06-trial-methodology-reporting.md (RDR-21 pt 11 row); agents/24-reconcile-F02-data-protection.md (gaps list, pilot notice) |
| History | 2026-12-11 proposed under method v0.4 (cut 14) |

### DBR-009 — RCT T2–T4 number control: birth-year check with confirmation on signal

| Field | Content |
|---|---|
| Status | proposed |
| Basis | robust-design |
| Question | Which control keeps RCT T2–T4 follow-up answers from coming from, and study details from being shown to, a person who now holds a recycled or shared number (RSK-18; REQ-ASM-006; RDR-09 pt 4; Q-10)? The plan had the coordinator confirm the number before every follow-up window and at the T4 contact attempt, about 480 contacts in the RCT. |
| Frameworks | GDPR Art. 5(1)(d) accuracy, Art. 5(1)(f) integrity and confidentiality, and Art. 32 (SRC-LAW-02, EXT); OSL 24 kap. 8 § research secrecy (SRC-LAW-17, PRIM); the scope of the ethics approval for the participant step and text of the birth-year check (SRC-LAW-01, PRIM) |
| Readings | Lenient: a neutral SMS and a start page that shows no identifying or study detail are enough, and the number is checked only when a signal appears. Strict: no answer may be stored from, and no detail about the participant or the study shown to, a person who now holds a recycled or shared number, which the plan met by having the coordinator confirm the number before every follow-up window. |
| Adopted | For the RCT T2–T4 windows, at least one control is fixed in rct-1.0 at G4. Recommended: the birth-year check on the T2–T4 start pages (WP13-T06, IPS F-26), if the PI adopts it under Q-10, with confirmation on signal (a provider non-delivery report or a change the participant reports, seen by staff; no system flag from inbound content); the coordinator still confirms the number at the T4 contact attempt. If Q-10 does not adopt the check, the coordinator confirms the number before the T2, T3 and T4 windows. Outside this entry: the pilot keeps the call before T1, and whether the RCT T1 window may rely on a signal only is decided by KI's authorised representative in the DPIA (RSK-18). |
| Why no further answer was sought | robust-design: under the strict reading a mismatch on the birth-year check stores no answer and records an `identity_mismatch` deviation, and neither the neutral SMS nor the start page shows anything about the participant or the study; under the lenient reading the check is extra. If Q-10 does not adopt the check, the plan's calls before T2–T4 stay, so the design holds under both readings. Route not taken: a legal opinion on GDPR Art. 5(1)(d) and (f) and OSL 24 kap. 8 § for follow-up links (about 1–2 lawyer-days), or a huvudman decision on the full call routine (about 4–8 coordinator PD recurring and about 480 participant contacts). |
| Criteria | n/a |
| Evidence | GDPR, ../evidence/primary-sources/auto-2026-12-10/eu/GDPR_2016-679_consolidated-with-corrigendum_02016R0679-20160504_EN.txt SHA-256 cdd3abef07e3c206902209f9627c1082fea391ee04e089add31e5cc659c636cd: Art. 5(1)(d) "accurate and, where necessary, kept up to date"; Art. 5(1)(f) "processed in a manner that ensures appropriate security of the personal data". The field analysis, ../evidence/2026-12-10-design-simplification-analysis/fields-strict/F05-mdr-intended-purpose.md SHA-256 6605a8d95f457b47861025d903cbe01319602d0f0332f1e1320b678f8f20537c: "confirm the number before each follow-up invite that carries a token, as REQ-ASM-006 says now". Checked by Claude Code (drafting session, no VER) on 2026-12-11. |
| Design | REQ-ASM-006 (number control per window; it refers to the birth-year check of WP13-T06, IPS F-26, if Q-10 adopts it); RDR-09 pt 4; RSK-18 in plan §16. No new function: the birth-year check is already planned and has IPS row F-26. Until this entry is confirmed, the coordinator confirms the number before the T2, T3 and T4 windows outside dev and CI (method §7; owner direction OD-8). |
| Change control | n/a (CHG opened in the design PR; class Normal before G2 for the REQ-ASM-006 and RDR-09 wording; the birth-year step and its text are Kritisk-Studie through the RCT application and rct-1.0 at G4) |
| Cost | one-off 0 PD (the birth-year check is already planned, about 3 developer days if Q-10 adopts it); recurring: negligible |
| Risk if wrong | If the strict reading also requires a call before T2–T4 when the birth-year check is in place, a recycled number could receive a neutral link SMS whose start page shows nothing and stores nothing on a mismatch; the T4 contact attempt and the deviation record catch it. Reversed by restoring the calls before each window through a Normal CHG before G4, or a Kritisk-Studie CHG after it. |
| Revisit if | Q-10 answered at G4; 46elks or a mobile operator states how long a Swedish mobile number is held before reassignment (letter A question 13); the first `reassigned_number` deviation, or the first `identity_mismatch` deviation in the RCT; G4. |
| Controller visibility | G0 pack PU-13 and the register delivered as PDF/A with each gate snapshot; the controller study-DPIA input pack (plan §14 phase B, RSK-18); the G3 and G4 gate snapshots. |
| Confirmation needed from | authorised representative; PI |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/report.md §(e1) H14, §(i) item 21, §(l) B20 and the review corrections (M-01, N-14); fields-strict F05, F06 and F08 rows on RSK-18 and REQ-ASM-006; agents/31-reconcile-F08-sms-messaging.md over-engineering item 14 |
| History | 2026-12-11 proposed under method v0.4 (design simplification cut 9, from report §(l) B20, corrected to the KI re-base: KI's authorised representative decides the RCT T1 leg in the DPIA) |

### DBR-010 — The notice template carries four clauses

| Field | Content |
|---|---|
| Status | proposed |
| Basis | robust-design |
| Question | Which clauses must the WP19-T07 notice template carry beyond the EPM stödmall paragraph while the readings behind them are open: both bases (JF-06 a), case-by-case erasure (JF-06 e), restriction on request (GDPR Art. 18) and the backup tail (Art. 13(2)(a))? (REQ-CON-001; WP19-T07) |
| Frameworks | GDPR Art. 12(1), 13(1)(c), 13(2)(a), 13(2)(b), 17 and 18 (SRC-LAW-02, EXT); dataskyddslagen 5 kap. (SRC-LAW-03, PRIM); EPM's stödmall forskningspersonsinformation 2026-07 (SRC-GUIDE-03, PRIM); the scope of the ethics approval over participant texts |
| Readings | (1) The stödmall paragraph alone, including its line that the rights to erasure and restriction do not apply when the data are needed for the research. (2) The stödmall plus four clauses: both bases, case-by-case assessment of erasure requests, restriction on request, and the backup tail. |
| Adopted | Reading (2). The template carries the four clauses, each drafted as a [PLATSHÅLLARE] for the PI, and a template element test checks them. The wording is the PI's and EPM reviews it at G2. |
| Why no further answer was sought | Robust design: the four clauses are accurate under every reading, so no legal opinion on JF-06 a and e or JF-14 is sought for the text (about 2–3 PD plus a fee). Participant text is reserved to the PI and EPM (method §5), so this is not a stricter-reading default. |
| Criteria | n/a (basis robust-design) |
| Evidence | evidence/primary-sources/auto-2026-12-10/guidance/etikprovningsmyndigheten/EPM-Stodmall-forskningspersonsinformation_2026-07.txt SHA-256 1e80b07b78a8938d0542a1cc6dc86535f83cfc0a3f080bf458c109f329612983: "gäller dock inte" (the stödmall's line on the rights to erasure and restriction). evidence/2026-12-10-design-simplification-analysis/fields-strict/F02-data-protection.md SHA-256 502a19c7d60268aea42f5648a333e0cd900a55cd96e2790bcdc2201c649bbe1d: "four clauses against the EPM Stödmall paragraph". Checked by Claude Code (design simplification analysis, run-2 verifier of the field named) on 2026-12-10, and each quote against the filed copy on 2026-12-11. |
| Design | REQ-CON-001 (template element test); WP19-T07; the G2 and G3 notice criteria (plan §6) |
| Change control | n/a (CHG opened in the design PR; class Normal before G2, Kritisk-Studie from G2, T9 after the content freeze) |
| Cost | one-off 0 PD (counted under JF-06 a, JF-06 e, JF-14 and the Art. 18 item); recurring: negligible |
| Risk if wrong | A notice a few lines longer than EPM's template; a clause found unnecessary is removed by a Kritisk-Studie change. Point of no return: the G2 submission. |
| Revisit if | JF-06; JF-14; G2 (EPM review of the draft texts) |
| Controller visibility | the G2 batch of the register (method §7); the G2 draft notice |
| Confirmation needed from | authorised representative; PI |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/report.md §(f) cut 10 and §(l) B23; fields-strict/F02-data-protection.md (WP19-T07 notice row) |
| History | 2026-12-11 proposed under method v0.4 (cut 10) |

### DBR-011 — Law-based gate criteria are never carried

| Field | Content |
|---|---|
| Status | proposed |
| Basis | stricter-reading |
| Question | Which gate criteria may a human record as carried to a later gate in `docs/gates.json`? Cut 17 of the design simplification analysis introduces carrying (a G0 core with a carried list), and the owner's decision OD-10 adds the law flag. Plan §6; G0 pack §3; REQ-DOC-005. |
| Frameworks | The duties, approvals, contracts and role assignments that gate criteria rest on, among them GDPR Art. 5(2), 13, 14, 26, 28, 30, 35 and 36 (SRC-LAW-02, EXT); Etikprövningslagen (2003:460) 6 and 16–19 §§ with SFS 2026:1229 (SRC-LAW-01, PRIM); ICMJE §III.L.1, registration before first consent (SRC-GUIDE-08, PRIM); lag (2018:1937) om tillgänglighet till digital offentlig service (SRC-LAW-06, EXT); the non-negotiables in the root `CLAUDE.md` |
| Readings | (1) Lenient: any criterion may be carried when the PI records a reason. (2) Run 1 of the analysis: any criterion except six named ones (ethics approval verified, Art. 28 contracts, the DPIA and its Art. 36 outcome, a Region tillstyrkan where that regime applied, the MDR memo and status, insurance cover). (3) Strict: no criterion that rests on a statutory duty, an approval, a contract, a role assignment or a non-negotiable is ever carried, including the Art. 13 and 14 notices, the Art. 30 input (KI's registeranmälan), any Art. 26 arrangement, the accessibility statement and the RCT registry ID |
| Adopted | Reading 3. Each G0 criterion carries a law flag in the G0 pack §3 (column "Lag"), and a criterion not flagged "nej" counts as law-based. Only a "nej" criterion may be carried, to a later gate, by a human record in `docs/gates.json` that gives the criterion, the gate it moves to, the PI's reason and the date. A later gate's criteria can be carried only once they are numbered and flagged the same way. A CI guard refuses every other carried entry. |
| Why no further answer was sought | stricter-reading: criteria 1–4 hold, so no decision is needed on which law-based criteria may slip. Route not taken: a huvudman decision by KI's authorised representative and the PI on a carry list, about 0.5 PD of their time plus a review at each gate (about 0.25 PD per gate) |
| Criteria | 1 interpretive: yes, whether a criterion may slip to a later gate is a reading of what its duty requires by when; 2 one stricter reading: yes, never carrying a law-based criterion meets GDPR, the ethics act, ICMJE and DOS-lagen alike, and no framework requires a criterion to be carried (frameworks checked: GDPR, Etikprövningslagen, ICMJE, DOS-lagen, with no conflict found); 3 minor: yes, a Lag column and one guard function, with no data item, text, step, flow or recipient (effort 0.5 PD); 4 reversible: yes, the controller can allow a carry later by a superseding entry, and no participant data are involved (point of no return: none); 5 recorded: this entry |
| Evidence | evidence/primary-sources/auto-2026-12-10/eu/GDPR_2016-679_OJ-L119-2016_32016R0679_EN.txt SHA-256 0dd9d876ab4e3cc43873b90b2c95247e3fb095ce10de2334e93a2354db16dd94, Art. 28(3): "Processing by a processor shall be governed by a contract or other legal act under Union or Member State law"; evidence/primary-sources/auto-2026-12-10/se-statutes/SFS-2003-460_Etikprovningslagen_konsoliderad.txt SHA-256 d0ee7592b432816f5ae4ee6b87b25615309d85c7232c11e02e9fbb96c1d38949, 6 § (in force until 2027-07-01): "Forskning som avses i 3-5 §§ får utföras bara om den har godkänts vid en etikprövning". Checked by Claude Code, drafting session, not a VER, on 2026-12-11 |
| Design | Plan §6 (carry rule); G0 pack §3 (column Lag); `tests/lib/trace.ts` checkCarriedCriteria, proved by fixture tests in `tests/docs/study-traceability.test.ts`; REQ-DOC-005 |
| Change control | n/a (CHG opened in the design PR; class Normal: a CI guard and documents, no tripwire; the `docs/gates.json` schema change is made by a human, OD-10) |
| Cost | one-off 0.5 PD; recurring: negligible |
| Risk if wrong | A few paper items hold a gate that a carry would have let pass, at a cost of days; the controller can allow a carry by a superseding entry |
| Revisit if | G0 (KI's authorised representative or the PI asks to carry a law-flagged criterion); G2 (later gates' criteria numbered and flagged) |
| Controller visibility | G0 pack §3 (column Lag), §8 and PU-13; the G0 gate snapshot |
| Confirmation needed from | PI; authorised representative |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/report.md §(l) B25 and §(f) cut 17; evidence/2026-12-10-design-simplification-analysis/fields-strict/F10-governance-contracts-budget.md, row "docs/gates.json semantics" |
| History | 2026-12-11 proposed under method v0.4 (design simplification cut 17, OD-10) |

### DBR-012 — Silence never closes a question

| Field | Content |
|---|---|
| Status | proposed |
| Basis | stricter-reading |
| Question | What may silence by the reply-by date settle in the five bundled fact e-mails of cut 17 (G0 pack §8 a)? Run 1 of the analysis let silence apply the plan default to every item that no law requires (fields-strict F10, "PROC-fact-emails"). REQ-DOC-005. |
| Frameworks | GDPR Art. 5(2) accountability and Art. 6(3) (SRC-LAW-02, EXT); Etikprövningslagen (2003:460) 6 § (SRC-LAW-01, PRIM); the reserved decisions of `regulatory/design-basis-method.md` §5 and its rule that silence is not recorded as confirmation (§7) |
| Readings | (1) Lenient (run 1): silence by the reply-by date applies the plan default, except to items a law requires. (2) Strict: silence lets the build proceed on the default in development and CI only; it never closes a plan §15 Q row, never confirms a design-basis entry, and never settles a role or a delegation, a legal basis, a contract or an approval (Afa's consent to a reallocation included), or a fact a legal duty turns on (the clinicians' employer, any consideration to Klara Psykiatri, insurance cover, 46elks's terms, the grant terms) |
| Adopted | Reading 2. Each question in the five e-mails is tagged either "tystnad = standard för bygget (endast utveckling och CI)" or "svar krävs före" a named gate. A Q row closes only on the written answer of its answerer in the G0 pack §7. The PI's gate sign-off may confirm preference defaults in a batch. |
| Why no further answer was sought | stricter-reading: criteria 1–4 hold. Route not taken: a huvudman decision by KI's authorised representative on a silence rule, about 0.25 PD |
| Criteria | 1 interpretive: yes, what silence may settle turns on the accountability duty and on who decides; 2 one stricter reading: yes, requiring a written answer meets GDPR, the ethics act and the method alike (frameworks checked: GDPR, Etikprövningslagen, with no conflict found); 3 minor: yes, one tag per question and no data item, text, step, flow or recipient (effort 0.1 PD); 4 reversible: yes, a later entry can let silence settle named preference items, and no participant data are involved (point of no return: none); 5 recorded: this entry |
| Evidence | evidence/primary-sources/auto-2026-12-10/eu/GDPR_2016-679_OJ-L119-2016_32016R0679_EN.txt SHA-256 0dd9d876ab4e3cc43873b90b2c95247e3fb095ce10de2334e93a2354db16dd94, Art. 5(2): "The controller shall be responsible for, and be able to demonstrate compliance with, paragraph 1 (‘accountability’)"; evidence/primary-sources/auto-2026-12-10/se-statutes/SFS-2003-460_Etikprovningslagen_konsoliderad.txt SHA-256 d0ee7592b432816f5ae4ee6b87b25615309d85c7232c11e02e9fbb96c1d38949, 6 § (in force until 2027-07-01): "Forskning som avses i 3-5 §§ får utföras bara om den har godkänts vid en etikprövning". Checked by Claude Code, drafting session, not a VER, on 2026-12-11 |
| Design | G0 pack §8 a (five e-mails, each question tagged) and §3 criterion 20 (e-mails sent); plan §6 G0 row (e-mails sent with reply-by dates); REQ-DOC-005 (weak fit: the answers feed the G0 snapshot) |
| Change control | n/a (CHG opened in the design PR; class Standard: process text, no tripwire) |
| Cost | one-off 0.1 PD; recurring: negligible |
| Risk if wrong | Some items wait for a written answer rather than a date; batching in the PI's gate sign-off limits the delay |
| Revisit if | G0 (a recipient objects to a tag) |
| Controller visibility | G0 pack §8 a and PU-13; the e-mails themselves |
| Confirmation needed from | authorised representative; PI |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/report.md §(l) B26; evidence/2026-12-10-design-simplification-analysis/fields-strict/F10-governance-contracts-budget.md, row "PROC-fact-emails" |
| History | 2026-12-11 proposed under method v0.4 (design simplification cut 17) |

### DBR-013 — Processor incident runbook: first notice within 1 h, written notice within 8 h, 1-h outage trigger

| Field | Content |
|---|---|
| Status | proposed |
| Basis | stricter-reading |
| Question | JF-09 d and Q-27 (b): for the processor's incident runbook (REQ-OPS-008), when does kännedom arise for KI's 24-hour upplysning under cybersäkerhetslagen 2 kap. 5 §, does the processor's own awareness count, which sector threshold of MCFFS 2026:8 applies to a research study system, and do threats and vulnerabilities count? With no evening on-call (cut 3 of the design simplification analysis), what starts the clock when an alarm arrives outside working hours? |
| Frameworks | GDPR Art. 33(2) (SRC-LAW-02, EXT); cybersäkerhetslagen (2025:1506) 2 kap. 5–8 §§, MCFFS 2026:8 3 kap. and 4 kap. 7 §, MCFFS 2026:11 4 kap. 4 § allmänt råd and 31 § allmänt råd (SRC-LAW-13, EXT; the MCFFS texts are filed under evidence/primary-sources/manual/) |
| Readings | Lenient: the 24 hours run from the identification of a significant incident under MCFFS 2026:8, only KI's own awareness counts, the offentlig förvaltning threshold of 4 hours applies, and only incidents, not threats or vulnerabilities, are notified. Middle: the processor's awareness counts, but the processor notifies only incidents it judges significant. Strict: the 24 hours run from kännedom, the processor's awareness counts, the strictest plausible sector threshold applies (vårdgivare, one hour of reduced service), and threats and vulnerabilities count. |
| Adopted | The strict reading, in the processor's incident runbook (WP05-T09, REQ-OPS-008) and the breach procedure (WP19-T10): a first notice to KI's named contact by phone and e-mail within 1 hour of a named operator's suspicion (an unattended alarm alone does not start the clock, so an alarm that arrives in the evening starts it when a named operator sees it, at the latest at the daily morning check); a written notice within 8 hours, or the shorter figure in the DPA annex; triggers: every suspected confidentiality or integrity incident, incidents at sub-suppliers, any outage of participant pages or the send path over 1 hour, an exploited vulnerability, and a critical vulnerability not mitigated within 72 hours of a fix being available. Other vulnerabilities and system changes go to KI in a monthly summary generated from the patch log. Whether an event is a significant incident or a personal data breach, and any notification to the FRA CSIRT or IMY, stay KI's decisions. |
| Why no further answer was sought | stricter-reading: the five criteria of method §4 hold (see Criteria), so the design follows the stricter reading instead of asking. Route not taken: a legal opinion on JF-09 d as part of the paid JF-09 order, or a huvudman decision by KI's authorised representative on Q-27 (b) before the runbook is drafted; rough cost about 1–2 PD of counsel or controller time and a dependency before G3, against 0.45 PD for the runbook text. KI's own incident deadline for the DPA annex stays KI's decision (Q-27 (b)) and is not settled here. |
| Criteria | 1 interpretive: yes, when kännedom arises, whether a processor's awareness counts and which sector threshold applies to a research study system are readings of cybersäkerhetslagen 2 kap. 5 § and MCFFS 2026:8, not settled text; 2 one stricter reading: yes, counting the processor's awareness, a one-hour outage trigger and threats and vulnerabilities meets GDPR Art. 33(2), cybersäkerhetslagen 2 kap. 5–8 §§ and MCFFS 2026:8 together (frameworks checked: GDPR, cybersäkerhetslagen, MCFFS 2026:8 and 2026:11), and no conflict was found, because an earlier notice to the controller breaks no rule and the classification stays KI's; 3 minor: yes, one-off 0.45 PD of runbook and annex text, no new participant data item, participant text, step, data flow or recipient (KI is an existing recipient of incident notices), and recurring effort negligible, because the monthly summary is generated from the patch log; 4 reversible: yes, runbook text that a superseding entry can change at any time (point of no return: none); 5 recorded: this entry |
| Evidence | ../evidence/primary-sources/auto-2026-12-10/se-statutes/SFS-2025-1506_Cybersakerhetslagen_konsoliderad.txt SHA-256 2526fd99ac02b7504ac1c3fbafb03bcd587808287884fa23e002d7bc9b3664bf, 2 kap. 5 §: “så snart det kan ske, dock senast 24 timmar efter det att verksamhetsutövaren har fått kännedom om incidenten”. ../evidence/primary-sources/manual/mcffs-2026-8-incidentrapportering-informationsskyldighet.pdf SHA-256 8ef667ed04a8facd661f9f1b2ffd2828bdd9c79febb8cf6422d54b5898c10824, 4 kap. 7 § (Vårdgivare): “en eller flera delar av verksamhetsutövarens sektorsverksamhet endast har kunnat bedrivas i begränsad utsträckning i mer än en timme”. ../evidence/primary-sources/auto-2026-12-10/eu/GDPR_2016-679_OJ-L119-2016_32016R0679_EN.txt SHA-256 0dd9d876ab4e3cc43873b90b2c95247e3fb095ce10de2334e93a2354db16dd94, Art. 33(2): “The processor shall notify the controller without undue delay after becoming aware of a personal data breach.” ../evidence/primary-sources/manual/mcffs-2026-11-sakerhetsatgarder-ledningens-utbildning.pdf SHA-256 084d01ee3419cc1c792aaee83d3315d6ddd421a5bb5264010d8e4853c35af66a, 4 kap. 31 § allmänt råd: “påbörja arbetet med att införa en säkerhetsuppdatering inom 72 timmar”. Quotes checked by Claude Code against the filed copies on 2026-12-11; SRC-LAW-02 and SRC-LAW-13 are EXT until a named human verifies them (REQ-DOC-005). |
| Design | REQ-OPS-008, REQ-OPS-014; WP05-T09 (incident runbook); WP19-T10 (breach procedure) |
| Change control | n/a (CHG opened in the design PR; class Standard: runbook and annex text, REQ-OPS-008 amended in the same PR; no tripwire) |
| Cost | one-off 0.45 PD (0.35–0.45); recurring: negligible |
| Risk if wrong | A few more notices a year and a short monthly summary that KI may not need. Reversed by a superseding entry if KI's incident procedure sets other triggers or deadlines. |
| Revisit if | Q-27 (b) is set from KI's incident procedure; JF-09 a is answered (KI in or out of scope of cybersäkerhetslagen); MCFFS 2026:8 is amended; before G3 |
| Controller visibility | G0 pack PU-13 and §8, and the §4.4 row Q-27 b; the incident runbook and breach procedure drafted before G3; the G3 gate snapshot |
| Confirmation needed from | authorised representative |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/report.md §(f) cut 3 and §(l) group A, B27a; fields-strict/F07-security-infrastructure-ops.md, row JF-09 (d); fields-strict/F10-governance-contracts-budget.md, row Q-23 (send-window response level) |
| History | 2026-12-11 proposed under method v0.4 (design simplification cut 3, report §(l) B27a, re-based on KI as forskningshuvudman) |

### DBR-014 — Annex and operator-agreement clauses on incident and outage notice

| Field | Content |
|---|---|
| Status | proposed |
| Basis | robust-design |
| Question | Q-23 (response level for outages in the send window, now that there is no evening on-call) and Q-27 (b) (incident-notice deadline): must an outage of the participant pages or the send path, seen outside working hours or at the morning check, be notified to KI, and on what terms, in the DPA annex and the operator agreement? |
| Frameworks | GDPR Art. 4(12), 28(3)(f) and 33(2) (SRC-LAW-02, EXT); cybersäkerhetslagen (2025:1506) 2 kap. 5 § and MCFFS 2026:8 (SRC-LAW-13, EXT); plan §15 Q-23 (answered by Klara and KI's authorised representative) and Q-27 (answered by KI's authorised representative), per the G0 pack §7 |
| Readings | Lenient: an outage is an operational matter, repaired the next working day and not notified unless data are lost, because Art. 4(12) speaks of destruction, loss, alteration, disclosure or access. Middle: only outages above a sector threshold of MCFFS 2026:8 are notified. Strict: any outage of participant pages or the send path is a potential availability breach and is notified to KI within the annex deadline. |
| Adopted | Clauses in the DPA annex (WP19-T05), the breach procedure (WP19-T10) and the operator agreement: the operator notifies KI's named contact of any outage of participant pages or the send path over 1 hour, and of any suspected confidentiality or integrity incident, within the annex deadline (the shorter of 8 hours and KI's own figure), counted from when a named operator sees it and at the latest at the daily morning check; the notice reference is logged in the incident and outage log (REQ-OPS-014); whether the event is a personal data breach, and any Art. 33 or 34 notification, stay KI's decision; repair is best effort, the next working day for outages that do not affect participant safety; there is no paid on-call, and missed sends are recorded as deviations and never caught up. |
| Why no further answer was sought | robust-design: the clause holds whether or not an outage is a personal data breach and whatever deadline KI sets, because it notifies within KI's deadline and leaves the classification to KI; a contract clause is a proposal that KI decides at the DPA signature. Route not taken: a huvudman decision by KI's authorised representative on the response level before the annex is drafted, or a legal opinion on whether an availability outage is a personal data breach; rough cost about 1 PD of counsel or controller time, against 0.25 PD of clause text. |
| Criteria | n/a (robust-design: contract clause decided by KI at the DPA signature) |
| Evidence | ../evidence/primary-sources/auto-2026-12-10/eu/GDPR_2016-679_OJ-L119-2016_32016R0679_EN.txt SHA-256 0dd9d876ab4e3cc43873b90b2c95247e3fb095ce10de2334e93a2354db16dd94, Art. 4(12): “‘personal data breach’ means a breach of security leading to the accidental or unlawful destruction, loss, alteration, unauthorised disclosure of, or access to, personal data”; Art. 33(2): “The processor shall notify the controller without undue delay after becoming aware of a personal data breach.” ../evidence/primary-sources/auto-2026-12-10/se-statutes/SFS-2025-1506_Cybersakerhetslagen_konsoliderad.txt SHA-256 2526fd99ac02b7504ac1c3fbafb03bcd587808287884fa23e002d7bc9b3664bf, 2 kap. 5 §: “dock senast 24 timmar efter det att verksamhetsutövaren har fått kännedom om incidenten”. Quotes checked by Claude Code against the filed copies on 2026-12-11; SRC-LAW-02 and SRC-LAW-13 are EXT until a named human verifies them (REQ-DOC-005). |
| Design | REQ-DOC-006; WP19-T05 (annex incident clause); WP19-T10 (breach procedure); the operator agreement |
| Change control | n/a (CHG opened in the design PR; class Standard: contract-annex and procedure text, decided by KI at the DPA signature; no tripwire) |
| Cost | one-off 0.25 PD (0.1–0.25); recurring: negligible |
| Risk if wrong | A few notices a year about outages that KI judges not to be breaches. Before the DPA signature it is reversed by a superseding entry; after it, by an annex amendment (point of no return: the DPA signature). |
| Revisit if | Q-27 (b) is set from KI's incident procedure; Q-23 is answered (principles at G0, names at G3); JF-09 d is answered; before G3 |
| Controller visibility | G0 pack PU-13 and §8, the §4.4 row Q-27 b and the §7 rows Q-23 and Q-27; the DPA annex draft (WP19-T05); the G3 gate snapshot |
| Confirmation needed from | authorised representative |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/report.md §(f) cut 3, §(i) item 23 and §(l) group A, B27b; fields-strict/F10-governance-contracts-budget.md, row Q-23 (send-window response level); fields-strict/F08-sms-messaging.md, row Q-23 |
| History | 2026-12-11 proposed under method v0.4 (design simplification cut 3, report §(l) B27b, re-based on KI as forskningshuvudman) |

### DBR-015 — Consent-record renderer with a default-off consent-time trigger

| Field | Content |
|---|---|
| Status | proposed |
| Basis | robust-design |
| Question | Must each participant's consent record be rendered as PDF/A when the consent is given, or is a rendering made at each archive export from the immutable consent ledger enough? Which is the original: the ledger row with its approved text version, or a rendering of it (JF-21 a, as design support: the answer stays with KI's arkivansvarig through KA-04)? (REQ-DAT-016; WP16-T10; report §(f) cut 8, partly reversed by this entry) |
| Frameworks | RA-FS 2009:1 3 kap. 2 § (the preservation strategy states the formats for operation and for preservation before driftsättning) and 4 kap. 1 § (records produced and kept so that they can be presented repeatedly during the retention time) (SRC-LAW-25, PRIM); KI dokumenthanteringsplan v1.11, process 4.4 Samtycken/Medgivande, PDF p. 47 (SRC-LAW-29, EXT); arkivförordningen 14 § (SRC-LAW-05, PRIM); GDPR Art. 5(1)(c), for a second copy of consent data (SRC-LAW-02, EXT); the plan's dependency budget of about 25 direct runtime dependencies per app (WP01-T05), not a legal framework |
| Readings | (1) The immutable consent ledger row with its approved text version is the original, and a PDF/A rendering made from it at each archive export is enough, because the records can be presented repeatedly during the retention time (RA-FS 2009:1 4 kap. 1 §); this is the plan's default. (2) KI's preservation strategy (RA-FS 2009:1 3 kap. 2 §) requires the archive copy of each consent to be made when the consent is given. Under the Region regime the analysis read ARK 2026/92 §1.3 and §3.2 this way; that regime no longer applies, and under KI only KI can require it (KA-04). |
| Adopted | The REQ-DAT-016 renderer is built with a consent-time trigger behind a default-off flag. With the flag off, each consent record is rendered at each archive export from the immutable ledger, as the plan already says. With the flag on, the record is rendered when the consent ledger row is written and stored append-only with its SHA-256, linked to that row, and the export delivers that rendering. The ledger row stays the original either way, and a veraPDF golden test covers both paths. The flag is switched on only if KI's archive requires it (owner direction 2026-12-11, OD-12). KI's arkivansvarig answers KA-04, and KI's decision is recorded in writing before the first production consent; silence is not taken as KI's answer, so without it this entry stays unconfirmed and the G3 criterion on design-basis entries is not met. |
| Why no further answer was sought | robust-design: the build covers both readings, so WP16 need not wait for KI's answer. The question itself is still put to KI as a huvudman decision (KA-04, due before the first consent at G3). Building only after the answer could cost about 2–3 PD of late rework in WP16 if the answer came after the build. No legal opinion is needed: JF-21 goes to KI's arkivansvarig, which avoids about 1–2 lawyer-days. |
| Criteria | n/a (robust design, chosen by the owner under OD-12 because its cost exceeds the cost of asking, method §3 step 4) |
| Evidence | evidence/primary-sources/auto-2026-12-10b/se-foreskrifter/riksarkivet/RA-FS-2009-1_elektroniska-handlingar_konsoliderad.txt SHA-256 7e36359ca332e996f7d33ca0b748c42c645097e3c6f3c78f273f82e52baba95c, 3 kap. 2 §: "I strategin för bevarande ska följande uppgifter anges innan driftsättningen" and "– val av format för bevarande och vid överlämnande till arkivmyndighet," and 4 kap. 1 §: "så att de kan presenteras upprepat under den tid som de ska bevaras." evidence/primary-sources/auto-2026-12-11/ki-research-data/sv-ki-dokumenthanteringsplan-v1-11-dnr-1-1132-2024.pdf SHA-256 18cf19c856c4ed776bc88ae544d289af294e35e57ed2013b98e7b16d715eb4d0, PDF p. 47, 4.4 Samtycken/Medgivande: "Får endast gallras under förutsättning att tillhörande identifierbart forskningsdata också gallras. Om identifierbar forskningsdata bevaras måste även samtyckena bevaras." Checked by Claude Code on 2026-12-11 against the filed copies. |
| Design | REQ-DAT-016; WP16-T10; WP01-T09 (the PDF library counts against the dependency budget of studyctl and of the worker, which carries the trigger; veraPDF in CI only); RDR-18 pt 8 (archive package contents) and pt 11 row 7; T:tests/study/archive-consent-record.test.ts (both paths, veraPDF golden file) |
| Change control | n/a (CHG opened in the design PR; class Kritisk (export, and the schema of the stored rendering), Kritisk-Studie from G2; dependency-budget check for the worker app, WP01-T05). Building the trigger with its flag off changes no archive format, record or routine. Switching it on is a T13 archive-format change: its CHG records the archive check answered by KI's arkivansvarig (plan §13; OD-9) and KI's written decision (KA-04). RDR-18 pt 11 row 7 |
| Cost | one-off 1 PD (against the plan, which already renders at export; 2–3 PD against run 1, which deferred the renderer); recurring: negligible |
| Risk if wrong | If KI requires rendering at consent but the flag was off at the first production consent, the consents already given can only be rendered at export, which cannot be undone: the point of no return is the first production consent, so this entry and KI's decision are confirmed before G3. If KI never requires it, about 1 PD and one worker dependency are spent and the flag stays off. |
| Revisit if | KA-04 answered by KI's arkivansvarig; Q-17 d decided; JF-21 c answered; G3 (first production consent); 2027-02-01 (RA-FS 2026:2 in force) |
| Controller visibility | G0 pack §7 Q-17 d; KI archive question list KA-04 (KI's arkivansvarig) and KA-14; JF-21 in the legal questions; the gate snapshot (WP19-T17) |
| Confirmation needed from | arkivansvarig; authorised representative |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/report.md §(f) row 8, §(i) 6 and §(l) C16; fields-strict/F01-ethics-consent-minors.md and F03-secrecy-records-archives.md (JF-21 rows); review-of-final upheld findings M-16, S-06 and C-18 |
| History | 2026-12-11 proposed under method v0.4 (robust design chosen by the owner under OD-12, decision 13 of the walk-through, and KA-04 replacing SQ-05 after the KI re-base) |

### DBR-016 — Monthly automated security re-tests from G3 to G7 and a granskning at G6

| Field | Content |
|---|---|
| Status | proposed |
| Basis | robust-design |
| Question | With one external pen test before G3 and an internal delta review before G5 (cut 15 of the design simplification analysis), are GDPR Art. 32(1)(d) and MCFFS 2026:11 4 kap. 27 § met by tests before deployment, or are they standing duties during conduct that need regular security tests and a granskning (REQ-SEC-010)? How are the test reports kept? |
| Frameworks | GDPR Art. 32(1)(d) (SRC-LAW-02, EXT); MCFFS 2026:11 4 kap. 27 § (SRC-LAW-13, EXT); for the re-test reports, KI's dokumenthanteringsplan v1.11, process 4.4 Kvalitetskontroller (SRC-LAW-29, EXT) |
| Readings | Lenient: the threat model, the ZAP baseline, the external pen test before G3 and the internal delta review before G5 meet both provisions, because they test the system before each deployment. Strict: both are standing duties (“regularly testing”; “säkerhetstester och granskningar”), so security tests recur during conduct and a granskning checks that the measures still meet the system's needs. |
| Adopted | From G3 to G7, a scheduled monthly job on staging runs the OWASP ZAP baseline and authenticated scans, the Trivy image scan and the dependency audit, and checks patch level and the chosen configuration (MCFFS 2026:11 4 kap. 27 § points 1–3). The operator runs the production-host checks (patch level, configuration) with the same checklist, never a Claude Code session. Findings go to the patch log; a critical one goes to the incident runbook. The G6 gate snapshot records one granskning of whether the technical and operational measures still meet the system's needs. The re-test reports are kept as validation records. |
| Why no further answer was sought | robust-design: the design holds under both readings, and the owner chose it (OD-12, owner direction 2026-12-11) because its recurring effort, about 3 hours a year, is above the negligible-effort test of method §4 criterion 3, so it cannot be a stricter-reading default. Route not taken: a huvudman decision by KI's authorised representative on the test cadence, or a legal opinion on MCFFS 2026:11 4 kap. 27 §; rough cost about 1 PD of counsel or controller time and a G3 dependency, about the same as building the job. |
| Criteria | n/a (robust-design, chosen by the owner under OD-12) |
| Evidence | ../evidence/primary-sources/manual/mcffs-2026-11-sakerhetsatgarder-ledningens-utbildning.pdf SHA-256 084d01ee3419cc1c792aaee83d3315d6ddd421a5bb5264010d8e4853c35af66a, 4 kap. 27 §: “Säkerhetstester ska användas för att kontrollera att 1. systemen är uppdaterade till senaste godkända version, 2. publicerade sårbarheter är omhändertagna, och 3. valda konfigurationer har införts.” and “Granskningar ska användas för att kontrollera att införda tekniska och driftrelaterade säkerhetsåtgärder omhändertar systemets behov av cybersäkerhet.” ../evidence/primary-sources/auto-2026-12-10/eu/GDPR_2016-679_OJ-L119-2016_32016R0679_EN.txt SHA-256 0dd9d876ab4e3cc43873b90b2c95247e3fb095ce10de2334e93a2354db16dd94, Art. 32(1)(d): “a process for regularly testing, assessing and evaluating the effectiveness of technical and organisational measures for ensuring the security of the processing”. ../evidence/primary-sources/auto-2026-12-11/ki-research-data/sv-ki-dokumenthanteringsplan-v1-11-dnr-1-1132-2024.pdf SHA-256 18cf19c856c4ed776bc88ae544d289af294e35e57ed2013b98e7b16d715eb4d0, process 4.4: “Kvalitetskontroller” with “10 år efter projektslut”. Quotes checked by Claude Code against the filed copies on 2026-12-11; SRC-LAW-02, SRC-LAW-13 and SRC-LAW-29 are EXT until a named human verifies them (REQ-DOC-005). |
| Design | REQ-SEC-010; WP18-T03 (the scheduled job); WP20-T01 (the monthly run during conduct); plan §6 G6 (the granskning); playbook §8 (the operator runs the production-host checks) |
| Change control | n/a (CHG opened in the design PR; class Normal; T16 kept: the operator runs the production-host checks, never a Claude Code session; the re-test reports are a new series of validation records under RDR-18 pt 11 row 28, whose class KI's arkivansvarig confirms with this entry) |
| Cost | one-off 1.25 PD (1–1.25); recurring: 0.4 PD per year |
| Risk if wrong | If KI reads 4 kap. 27 § as met by the tests before deployment, about 3 hours a year of re-tests and triage are spent without need; reversed by a superseding entry. If KI wants more, such as an external re-test before G5, that is a controller request recorded as a superseding entry and funded under Q-22. Point of no return: none. |
| Revisit if | Q-22 funding answered; JF-09 a answered (KI in or out of scope of cybersäkerhetslagen); MCFFS 2026:11 amended; G5; G6 |
| Controller visibility | G0 pack PU-13 and §8; each gate snapshot from G3 to G7 lists the re-test record (REQ-DOC-005); the G6 snapshot holds the granskning |
| Confirmation needed from | authorised representative; arkivansvarig |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/report.md §(f) cut 15 and §(l) group C, C18; fields-strict/F11-engineering-process-documentation.md, row WP18-T03, REQ-SEC-009, REQ-SEC-010; fields-strict/F07-security-infrastructure-ops.md, row REQ-SEC-009 |
| History | 2026-12-11 proposed under method v0.4 (design simplification cut 15, report §(l) C18, chosen by the owner under OD-12, re-based on KI as forskningshuvudman) |

### DBR-017 — Participant token pages captured per release as web archives

| Field | Content |
|---|---|
| Status | proposed |
| Basis | stricter-reading |
| Question | Are each release's participant pages behind the SMS links part of the project's web pages that KI's dokumenthanteringsplan keeps (4.4 Webbsidor, Bevaras), so that they are captured on staging with synthetic tokens as web archives (WARC 1.1, or WACZ 1.1.x if KI accepts it), or is their content preserved well enough by the release renderings and the data extract? RDR-18 pt 11 row 29 reads "token pages open". (REQ-OPS-013; WP20-T06; report §(f) cut 46, reversed by this entry) |
| Frameworks | KI dokumenthanteringsplan v1.11, process 4.4 Webbsidor, Bevaras, PDF p. 43 (SRC-LAW-29, EXT); RA-FS 2009:1 3 kap. 2 § and 4 kap. 1 § (SRC-LAW-25, PRIM); arkivförordningen 14 § (SRC-LAW-05, PRIM); CONSORT-EHEALTH items 5-v and 5-vi (SRC-GUIDE-06, PRIM) |
| Readings | (1) Lenient: the participant pages are not the project's web pages; their content survives in the PDF/A rendering of each release at approval (WP10-T04) and their data in the extract, and screenshots meet CONSORT-EHEALTH 5-v. (2) Middle: they are web pages, kept as PDF screenshots, which KI's plan calls the simplest way for single pages. (3) Strict: they are the project's web pages and are kept as they looked and worked, as web-archive captures of each release on staging with synthetic tokens. |
| Adopted | Reading (3): REQ-OPS-013 as written (public pages at each published change and before the post-close redirect, and each release's participant pages on staging with synthetic tokens, as WARC 1.1 or WACZ 1.1.x, the strict default format until KI's arkivansvarig confirms), plus a CI check that fails unless every WARC record header reads WARC/1.1, and capture metadata (URL, time, capture tool and version, release tag, SHA-256) in each file's warcinfo record and the CSV manifest, never in JSON. Until KI's arkivansvarig accepts WACZ (KA-03), the captures are delivered as uncompressed WARC 1.1 files, because a WACZ package is a ZIP container holding JSON index files, which RDR-18 pt 8 (d) and (e) exclude by default. |
| Why no further answer was sought | stricter-reading: all five criteria hold, so the build follows the stricter reading without asking KI first. The route not taken is a confirm-fact from KI's arkivansvarig on whether the participant pages are Webbsidor (KA-01, about 1–2 weeks of calendar time, and the answer could come after the pilot-1.0 release has been captured) or a legal opinion (about 1 lawyer-day). KI's arkivansvarig still confirms this entry before the archive delivery at G7. |
| Criteria | 1 interpretive: yes, whether pages reached only through personal SMS links are "the project's web pages" under KI's dokumenthanteringsplan 4.4 is a reading of KI's own plan, which RDR-18 pt 11 row 29 leaves open; 2 one stricter reading: yes, capturing each release's participant pages on staging with synthetic tokens meets KI's Webbsidor row under any reading, RA-FS 2009:1 4 kap. 1 § and CONSORT-EHEALTH 5-v and 5-vi, and it touches no personal data, secret data or approved text, so data protection, secrecy and the ethics approval are not engaged and no conflict was found; 3 minor: yes, about 1.5 PD one-off against the lenient reading (about 0.25 PD beyond the plan, which already plans the captures, for the header check and the metadata), automated recurring effort and no new data item, text, step, flow or recipient; 4 reversible: yes, the captures can be dropped or converted before delivery if KI's arkivansvarig finds them unnecessary, and the point of no return is the delivery of the archive package at G7, after which removing them needs a KI gallring decision; 5 recorded: this entry |
| Evidence | evidence/primary-sources/auto-2026-12-11/ki-research-data/sv-ki-dokumenthanteringsplan-v1-11-dnr-1-1132-2024.pdf SHA-256 18cf19c856c4ed776bc88ae544d289af294e35e57ed2013b98e7b16d715eb4d0, PDF p. 43, 4.4 Webbsidor, Bevaras: "Om forskargruppen/projektet har webbsidor ska dessa bevaras. Om det är enstaka sidor är enklast att göra skärmdumpar och spara som PDF av de olika sidorna." evidence/primary-sources/manual/consort-ehealth-v1-6-1-checklist-2011-08-30.pdf SHA-256 e892a048b03968da5a598ce9aa74ac531a0b2bad5ffbeaee39a7fbabff898d0c, checklist p. 5, item 5-vi (Highly Recommended): "also make sure the intervention is archived" and "As pages behind login screens cannot be archived, consider creating demo pages which are accessible without login." evidence/primary-sources/auto-2026-12-10b/se-foreskrifter/riksarkivet/RA-FS-2009-1_elektroniska-handlingar_konsoliderad.txt SHA-256 7e36359ca332e996f7d33ca0b748c42c645097e3c6f3c78f273f82e52baba95c, 4 kap. 1 §: "så att de kan presenteras upprepat under den tid som de ska bevaras." Checked by Claude Code on 2026-12-11 against the filed copies. |
| Design | REQ-OPS-013; WP20-T06; RDR-18 pt 11 row 29; T:tests/ops/web-capture-format.test.ts (record-header and metadata check) |
| Change control | n/a (class Normal, so no CHG: no tripwire is hit). T13 is not hit and no archive check is needed: the plan already captures these pages, the record set and retention are unchanged, and the header check and the WARC-first delivery only enforce the strict default list (RDR-18 pt 8 (d), (e); WARC 1.1 within the listed WARC 1.1 or WACZ 1.1.x). KI's arkivansvarig confirms the reading through KA-01 and the formats, WACZ included, through KA-03. RDR-18 pt 11 row 29 |
| Cost | one-off 1.5 PD (1–1.5 against the lenient reading; about 0.25 PD beyond the plan); recurring: negligible (the capture runs in the release pipeline) |
| Risk if wrong | If the strict reading is wrong, about 1–1.5 PD of capture tooling was spent and the captures are dropped or converted before G7 on KI's instruction. If the lenient reading had been followed and was wrong, the participant pages as they looked and worked could not be recreated after the study, and the release renderings alone would not show it. |
| Revisit if | KA-01 or KA-03 answered by KI's arkivansvarig; Q-17 c decided (G3 for the pilot types, G4 final); 2027-02-01 (RA-FS 2026:2 in force, with Riksarkivet's instruktion vid överlämnande) |
| Controller visibility | KI archive question list KA-01 (row 29) and KA-03 (formats); G0 pack §7 Q-17 c; RDR-18 pt 11 row 29; the gate snapshot (WP19-T17) |
| Confirmation needed from | arkivansvarig |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/report.md §(f) row 46 and §(l) D9; fields-strict/F03-secrecy-records-archives.md and F09-accessibility-ux-content-recruitment.md (REQ-OPS-013 rows) |
| History | 2026-12-11 proposed under method v0.4 (cut 46 reversed by this reading, and re-sourced after the KI re-base from the Region rules to KI's dokumenthanteringsplan 4.4 and RA-FS 2009:1) |

### DBR-018 — No guardian path, and not-mature 16–17-year-olds are excluded

| Field | Content |
|---|---|
| Status | proposed |
| Basis | practice |
| Question | Must the study build a guardian path (guardian information or consent) for 16–17-year-olds, or may a 16–17-year-old judged not mature be excluded, with guardians never contacted? (Q-09; JF-05 c, e; RDR-13 pt 3; REQ-CON-008) |
| Frameworks | Etikprövningslagen 18 § in both wordings (SRC-LAW-01, PRIM); EPM's Vägledning om etikprövning 2023 p. 39 and FAQ "Vem ska lämna samtycke till forskning på barn och unga?" (SRC-GUIDE-03, PRIM); OSL 12 kap. 3 § on guardians and secrecy (SRC-LAW-17, PRIM) |
| Readings | (1) Keep a dormant guardian path, driven by a minors' rule on the approval, in case the ethics decision requires one. (2) No guardian path: a mature 16–17-year-old consents alone and guardians are not informed; one judged not mature is excluded, an ordinary eligibility criterion that EPM reviews. |
| Adopted | Reading (2). The `guardian_path` branch, the minors' consent rule on the approval and RC-16's guardian limb are removed. A path is added only on an ethics-decision condition, through a new RDR, built new and never from `require-dual-guardian.ts`. A guardian's request for documents goes to KI's registrator. |
| Why no further answer was sought | Practice, no less strict: EPM (level 2, strong) says there is no support for informing guardians or asking their consent when a 15–17-year-old understands, and guardians come in only for one who does not; excluding the not-mature is the protective reading. The route not taken is a legal opinion on JF-05 c and e, about 1–2 PD plus a fee. The OSL 12 kap. 3 § limb of JF-05 c (guardian access to participation data) is for KI's authorised representative. |
| Criteria | n/a (basis practice) |
| Evidence | evidence/primary-sources/auto-2026-12-10/guidance/etikprovningsmyndigheten/EPM-Vagledning-om-etikprovning.pdf SHA-256 46169ffa6d594335cb451242b915dffd332c7e7b07b95c56d6f9741f53420164, printed p. 39 (level 2, strong): "I sådana fall finns det inget stöd för att även ge information till eller be om samtycke från vårdnadshavare." evidence/primary-sources/auto-2026-12-10/guidance/etikprovningsmyndigheten/EPM-FAQ-vem-ska-lamna-samtycke-barn-och-unga.txt SHA-256 a038177a1d56fbc149f7e57a5769eb1167dbfa8e3588cbefff16ed7cbf59779e (level 2, strong): "För att säkerställa ungdomens rätt att fatta ett eget självständigt beslut om sitt deltagande ska vårdnadshavarna inte informeras om den planerade forskningen i dessa fall." evidence/2026-12-10-design-simplification-analysis/fields-strict/F01-ethics-consent-minors.md SHA-256 a618359eedd1ec634614d802e38b70f7063cdb526756e22c072c7bc508f1adf1: "As in run 1, resting on EPM Vägledning p.39 and the FAQ (level 2, strong, on file): no guardian path, and non-mature minors are excluded." Checked by Claude Code (design simplification analysis, run-2 verifier of the field named) on 2026-12-10, and each quote against the filed copy on 2026-12-11. |
| Design | REQ-CON-008; REQ-GOV-003; RDR-13 pt 3; WP07-T02; WP08-T05; RC-16 |
| Change control | n/a (CHG opened in the design PR; class Normal before G2; the never-port rule for require-dual-guardian.ts, T17, stays) |
| Cost | one-off 0 PD; recurring: negligible |
| Risk if wrong | An ethics-decision condition requiring guardian involvement; the path is then built new under a new RDR, about 5–8 PD after the decision. |
| Revisit if | the pilot ethics decision (G3); Q-09; JF-05 |
| Controller visibility | the PI question sheet (Q-09); G0 pack §7, row Q-09; the G2 batch of the register (method §7) |
| Confirmation needed from | PI; authorised representative (OSL 12 kap. 3 § limb of JF-05 c) |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/report.md §(f) cut 26 and §(l) F1; fields-strict/F01-ethics-consent-minors.md (Q-09 consent-route row); review-of-final finding S-04; agents/26-reconcile-F01-ethics-consent-minors.md item 2 |
| History | 2026-12-11 proposed under method v0.4 (cut 26) |

### DBR-019 — The 2027 wording of 18 § governs every consent

| Field | Content |
|---|---|
| Status | proposed |
| Basis | stricter-reading |
| Question | Which wording of Etikprövningslagen 18 § governs the pilot's and the RCT's consents under the SFS 2026:1229 transitional rule, and must the approval record carry a law version? (JF-05 b; RDR-13 pt 7; REQ-GOV-003) |
| Frameworks | Etikprövningslagen 18 § before and after 2027-07-01 and SFS 2026:1229 transitional points 2–3, with prop. 2025/26:260 pp. 118–119 and 140–142 (SRC-LAW-01, PRIM) |
| Readings | (1) Each consent follows the wording the transitional points select for its application, recorded as a law version on the approval. (2) The 2027 wording governs every consent. |
| Adopted | Reading (2). The 2027 wording has no married-minor paragraph, so every 16–17-year-old gets the maturity assessment; this also meets the older wording, because excluding a participant is always allowed. No law-version field and no G3 married-minor confirmation. The W-08 SFSR and 19 § check at G4 stays. |
| Why no further answer was sought | Stricter reading: all five criteria hold, so the transitional question (JF-05 b) is not sent for a legal opinion (about 0.5–1 PD). The named verifier still verifies both wordings and the transitional points, but the build does not wait for it. |
| Criteria | 1 interpretive: yes, which wording the transitional points select for a consent given after 2027-07-01 under an earlier application is a reading of points 2–3; 2 one stricter reading: yes, the 2027 wording meets both wordings and GDPR, because the older wording's only extra limb treats a married minor as an adult and the study collects no marital data (no conflict found); 3 minor: yes, it removes a field and a gate check, one-off 0 PD, with no new data item, text, step, flow or recipient; 4 reversible: yes, a field can be added by migration at any time, no point of no return; 5 recorded: this entry |
| Evidence | evidence/primary-sources/manual/sfs-2003-460-konsoliderad-riksdagen-2026-12-10.txt SHA-256 d0ee7592b432816f5ae4ee6b87b25615309d85c7232c11e02e9fbb96c1d38949, 18 § in force until 2027-07-01, third paragraph: "I fråga om en forskningsperson som är gift tillämpas vad som föreskrivs för den som har fyllt 18 år." The 18 § in force from 2027-07-01 has no such paragraph. evidence/2026-12-10-design-simplification-analysis/fields-strict/F01-ethics-consent-minors.md SHA-256 a618359eedd1ec634614d802e38b70f7063cdb526756e22c072c7bc508f1adf1: "The 2027 wording of EPL 18 § applies to every consent". Checked by Claude Code (design simplification analysis, run-2 verifier of the field named) on 2026-12-10, and each quote against the filed copy on 2026-12-11. |
| Design | REQ-GOV-003; RDR-13 pt 7; WP07-T02; the G2 and G3 criteria (plan §6) |
| Change control | n/a (CHG opened in the design PR; class Normal before G2, no tripwire) |
| Cost | one-off 0 PD; recurring: negligible |
| Risk if wrong | None for participants: the stricter wording asks more. A later amendment to 18 § is caught by the W-08 check at G4. |
| Revisit if | W-08; G4 (SFSR check); JF-05 |
| Controller visibility | the G2 batch of the register (method §7); the PI question sheet |
| Confirmation needed from | PI |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/report.md §(f) cut 26 and §(l) F2; fields-strict/F01-ethics-consent-minors.md (JF-05 a, b row) |
| History | 2026-12-11 proposed under method v0.4 (cut 26) |

### DBR-020 — No action when a participant turns 18

| Field | Content |
|---|---|
| Status | proposed |
| Basis | practice |
| Question | What happens when a participant included at 16–17 turns 18 during follow-up: fresh consent, a staff worklist event, or nothing? (Q-09; JF-05 i; RDR-13 pt 8) |
| Frameworks | Etikprövningslagen 17–19 §§ (SRC-LAW-01, PRIM); EPM's FAQ on including children and young people in research (SRC-GUIDE-03, PRIM) |
| Readings | (1) Fresh consent at 18. (2) A staff worklist event at 18. (3) No action, because the consent was the participant's own and no guardian consent is ever given. |
| Adopted | Reading (3). No re-consent, and no worklist event is built; an event (about 0.5 PD) is added only if the ethics decision requires an action. Staff see the current status through the "under 18" marker computed on read (RDR-13 pt 6). |
| Why no further answer was sought | Practice, no less strict: EPM (level 2, moderate) notes that the drug-trial law requires new consent at 15 but that the Etikprövningslag has no such rule. Applying it to 18 is an inference, and it holds here because no guardian consent is ever given, so there is nothing to replace. Re-consent at 18 would add a participant step and is not minor. The route not taken is a legal opinion on JF-05 i, about 0.5–1 PD plus a fee. |
| Criteria | n/a (basis practice) |
| Evidence | evidence/primary-sources/auto-2026-12-10/guidance/etikprovningsmyndigheten/EPM-FAQ-barn-och-unga-inkluderas-i-forskning.txt SHA-256 013cb08a78e0cfc8ba661246b527d8148e034576463c0644b43184c1322611a2 (level 2, moderate): "I etikprövningslagen finns ingen sådan regel." Checked by Claude Code (design simplification analysis, run-2 verifier of the field named) on 2026-12-10, and each quote against the filed copy on 2026-12-11. |
| Design | REQ-CON-009; RDR-13 pt 8; WP08-T05 |
| Change control | n/a (no build change; class Normal) |
| Cost | one-off 0 PD; recurring: negligible |
| Risk if wrong | An ethics-decision condition requiring an action at 18; the event is then added before G3. |
| Revisit if | the pilot ethics decision (G3); Q-09; JF-05 |
| Controller visibility | the PI question sheet (Q-09); the G2 batch of the register (method §7) |
| Confirmation needed from | PI |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/report.md §(f) cut 26 and §(l) F4; fields-strict/F01-ethics-consent-minors.md (JF-05 i row); agents/26-reconcile-F01-ethics-consent-minors.md item 6 |
| History | 2026-12-11 proposed under method v0.4 (cut 26) |

### DBR-021 — The two-year lapse counts from the decision date, enforced by the gate

| Field | Content |
|---|---|
| Status | proposed |
| Basis | stricter-reading |
| Question | When does an approval lapse under Etikprövningslagen 6 §, and which dates must the approval record hold? (JF-05 h; REQ-GOV-001; REQ-GOV-003) |
| Frameworks | Etikprövningslagen 6 § in both wordings: the two-year lapse and the forskningshuvudman's duty to take measures (SRC-LAW-01, PRIM) |
| Readings | (1) A PI calendar item, with the laga-kraft date on the record. (2) The gate enforces the lapse, counting two years from the decision date, which is never later than laga kraft. |
| Adopted | Reading (2). Under an original approval with no research consent yet, the gates refuse new prospects, consent invitations, consents, participants and participant SMS once today (Europe/Stockholm) is past the decision date plus two years; the first research consent counts as the start. The record keeps the decision and research-start dates and no laga-kraft field. Boundary tests in tests/study/gates.test.ts. |
| Why no further answer was sought | Stricter reading: all five criteria hold, so JF-05 h is not sent for a legal opinion (about 0.25–0.5 PD), and run 1's lenient calendar-item reading is reversed. The law counts from laga kraft; the design counts from the earlier decision date. |
| Criteria | 1 interpretive: yes, what counts as the start of the research and which date the gate uses are readings of 6 §; 2 one stricter reading: yes, counting from the decision date is never later than the statute's laga-kraft date, and the gate is one of the forskningshuvudman's measures under 6 § (no conflict with GDPR or the ethics scope); 3 minor: yes, one-off 0.25 PD for one gate rule and its boundary tests, with no new data item, text, step, flow or recipient; 4 reversible: yes, a superseding entry can relax the rule, no point of no return; 5 recorded: this entry |
| Evidence | evidence/primary-sources/manual/sfs-2003-460-konsoliderad-riksdagen-2026-12-10.txt SHA-256 d0ee7592b432816f5ae4ee6b87b25615309d85c7232c11e02e9fbb96c1d38949, 6 § in force until 2027-07-01: "Ett godkännande upphör att gälla, om inte forskningen har börjat utföras senast två år efter det att beslutet om godkännande vann laga kraft." evidence/2026-12-10-design-simplification-analysis/fields-strict/F01-ethics-consent-minors.md SHA-256 a618359eedd1ec634614d802e38b70f7063cdb526756e22c072c7bc508f1adf1: "Read strictly, the two years count from the decision date, which is never later than laga kraft." Checked by Claude Code (design simplification analysis, run-2 verifier of the field named) on 2026-12-10, and each quote against the filed copy on 2026-12-11. |
| Design | REQ-GOV-001; REQ-GOV-003; RDR-12 pt 7; WP07-T02; WP07-T03 |
| Change control | n/a (CHG opened in the design PR; class Normal before G2; it strengthens the T15 gate and hits no tripwire) |
| Cost | one-off 0.25 PD; recurring: negligible |
| Risk if wrong | A sub-study that starts late is blocked a few weeks earlier than the statute requires; the PI then seeks a new approval or an amendment. |
| Revisit if | G3; JF-05 |
| Controller visibility | the G2 batch of the register (method §7); the PI question sheet |
| Confirmation needed from | PI |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/report.md §(f) cut 26 and §(l) F5; fields-strict/F01-ethics-consent-minors.md (JF-05 h row); review-of-final finding S-15 |
| History | 2026-12-11 proposed under method v0.4 (cut 26) |

### DBR-022 — Fixed consent scopes

| Field | Content |
|---|---|
| Status | proposed |
| Basis | practice |
| Question | Must research consent use a configurable per-scope model with a required or optional classification in the approved text configuration, or may the scopes be fixed? (REQ-CON-002; RDR-12 pt 4) |
| Frameworks | Etikprövningslagen 16–17 §§ (SRC-LAW-01, PRIM); EPM's stödmall samtyckesblankett 2026-07 and FAQ "Kan vi använda elektroniskt samtycke?" (SRC-GUIDE-03, PRIM) |
| Readings | (1) A configurable model in which each scope is classified as required or optional in the approved text configuration. (2) Fixed scopes in the release configuration: participation (required) and the qualitative interview (optional), each with its own tick, then one affirmative act. |
| Adopted | Reading (2). A further optional scope is added only as a configuration entry if the protocol and the approved texts define one. The append-only ledger and the rule that no participant exists unless the required scope is granted stay, and refusals stay recorded as the plan says. |
| Why no further answer was sought | Practice, no less strict: EPM's consent template (level 2, strong) has one participation line plus optional items, and EPM requires no particular format. The application names no other optional element. The route not taken is a confirm-fact with the PI, one e-mail of about 0.1 PD; the PI confirms the scopes when approving the texts anyway. |
| Criteria | n/a (basis practice) |
| Evidence | evidence/primary-sources/auto-2026-12-10/guidance/etikprovningsmyndigheten/EPM-Stodmall-samtyckesblankett_2026-07.pdf SHA-256 bfc7c79130dca82005fe02857bca136cc537c90ac95cdfb858703abdeca9bb97 (level 2, strong): "Samtycke till att delta i projektet". evidence/primary-sources/auto-2026-12-10/guidance/etikprovningsmyndigheten/EPM-FAQ-kan-vi-anvanda-elektroniskt-samtycke.txt SHA-256 9879600a77807f4f253fd43c914925630f6b39a1cc8e4626324802b2474b44b2 (level 2, strong): "Det finns inget krav på visst format eller ens på skriftlighet." evidence/2026-12-10-design-simplification-analysis/fields-strict/F01-ethics-consent-minors.md SHA-256 a618359eedd1ec634614d802e38b70f7063cdb526756e22c072c7bc508f1adf1: "As in run 1: fixed scopes following the EPM stödmall (level 2)." Checked by Claude Code (design simplification analysis, run-2 verifier of the field named) on 2026-12-10, and each quote against the filed copy on 2026-12-11. |
| Design | REQ-CON-002; RDR-12 pt 4; WP08-T04 |
| Change control | n/a (CHG opened in the design PR; class Normal before G2, Kritisk-Studie from G2 for the consent method) |
| Cost | one-off 0 PD; recurring: negligible |
| Risk if wrong | If the protocol adds an optional scope, it is one configuration entry and a text change. |
| Revisit if | G2 (approved pilot texts); G4 (RCT texts) |
| Controller visibility | the G2 batch of the register (method §7); the G2 draft consent text |
| Confirmation needed from | PI |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/report.md §(f) cut 65 and §(l) F6; fields-strict/F01-ethics-consent-minors.md (REQ-CON-002 scope-model row); agents/26-reconcile-F01-ethics-consent-minors.md item 27 |
| History | 2026-12-11 proposed under method v0.4 (cut 65) |

### DBR-023 — The phrase bank is a frozen, approved content-release item

| Field | Content |
|---|---|
| Status | proposed |
| Basis | stricter-reading |
| Question | Does the ethics review's rule that material reaching research subjects is attached to the application, and to an ändringsansökan when it changes, cover the phrase bank that clinicians draw on when they write feedback, so that the bank must be frozen, versioned and approved like other participant text? (Q-29; RDR-05 pt 3; RDR-06 pt 5; REQ-FBK-004) |
| Frameworks | Etikprövningslagen (2003:460) 16 § and the scope of the ethics approval (SRC-LAW-01, PRIM); Etikprövningsmyndigheten's guidance on attachments (SRC-GUIDE-03, PRIM) |
| Readings | Lenient: the phrase bank is the clinicians' working aid, only the messages actually sent are participant text, and no attachment is needed. Strict: the bank is material that reaches research subjects through the feedback, so it is attached like information texts and ads, frozen per release and changed only with an ändringsansökan assessment. |
| Adopted | The strict reading. If the PI uses a phrase bank (Q-29), it is its own content-release item kind: frozen and hashed in the release, under the RDR-06 pt 5 lint and the freeze guard, approved by the PI, rendered in the release's reviewer export (PDF/A) and attached to the ethics application. Clinicians copy from it by hand, and the composer has no insertion feature (tripwire T7). The PI decides whether a bank is used and what it says. |
| Why no further answer was sought | Stricter reading: all five criteria hold. Route not taken: a confirm-fact by e-mail to Etikprövningsmyndigheten, about 0.25 PD and an uncertain answer, since it gives no förhandsbesked, or a huvudman decision by the PI on the scope of the approval. |
| Criteria | 1 interpretive: yes, the guidance lists examples of attachments and does not mention working aids that clinicians draw on; 2 one stricter reading: yes, freezing and attaching the bank meets EPL 16 § and the approval scope and strengthens the T7 and T9 controls, no conflict found; 3 minor: yes, one content item kind, about 1 PD (run 1), no new data item, participant text, step, flow or recipient, since the bank was already planned as PI-approved text, recurring negligible; 4 reversible: yes, the item kind can stay empty, point of no return the G2 submission; 5 recorded: this entry |
| Evidence | evidence/primary-sources/auto-2026-12-10/guidance/etikprovningsmyndigheten/EPM-vanliga-fragor_all-FAQ.txt SHA-256 f6fff97fd377a25e112ded33b486eb99f02738ad9c6f9de0c3cabf6c356fc964, l.820–822: “Några exempel på vanliga bilagor är:” and “Forskningspersonsinformation, annons och samtycke.”, and l.310: “Du skickar in relevanta handlingar (till exempel ändrad forskningspersonsinformation, nytt eller förändrat annonsmaterial med mera) som bilagor till ändringsansökan.” Checked by Claude Code, quotes located in the filed copy and not a VER, on 2026-12-11 |
| Design | REQ-FBK-004 (no insertion, copy by hand), REQ-INT-001 (content-release item kind); RDR-05 (pt 3), RDR-06 (pt 5 lint scope); WP04-T01, WP10-T04, WP11-T02 |
| Change control | n/a (CHG opened in the design PR; class Normal now, Kritisk-Studie from G2 for the item kind and T9 after the freeze; T7 checked: no insertion feature) |
| Cost | one-off 1 PD (run 1); recurring: negligible |
| Risk if wrong | About 1 PD for an item kind that may stay empty. Reversed by a superseding entry. |
| Revisit if | Q-29 decided by the PI, or G2 |
| Controller visibility | G0 pack FH-13 (Q-29); the release's reviewer export in the G2 ethics application; the G2 gate snapshot |
| Confirmation needed from | PI |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/fields-strict/F09-accessibility-ux-content-recruitment.md (stricter-reading row Q-29 frozen phrase bank, and its verifier log); report.md §(k) F8 and §(l) F8, with the REQ corrected from REQ-FBK-002 to REQ-FBK-004, the row that specifies the phrase bank |
| History | 2026-12-11 proposed under method v0.4 (design simplification report §l F8, cut 55) |

### DBR-024 — The memo records how the application's p.2 categories were chosen

| Field | Content |
|---|---|
| Status | proposed |
| Basis | stricter-reading |
| Question | Does the sponsor MDR memo treat the application's p.2 classifications (Ämnesområde "Behandlingsformer och metoder", Nyckelord "Psykiska sjukdomar och syndrom samt beteendestörningar", SCB-kod "Tillämpad psykologi, klinisk psykologi och psykoterapi") as statements that bear on the intended purpose, and so record how they were chosen, or may it call them an administrative categorisation and drop the fact field MK-26? (RDR-01 Context and Decision item 3; memo outline T-10 and MK-26; run 1 cut MK-26) |
| Frameworks | MDR (EU) 2017/745 Art. 2(12) (SRC-LAW-08, PRIM); CJEU C-427/24 paras 23 and 26–28 (SRC-GUIDE-16, PRIM). Both are unverified until a named human sets VER (V-02, V-06). |
| Readings | Lenient: the p.2 categories are an administrative categorisation in the funder's form, not data on the use of the product, so they are not decisive (C-427/24 para 27, only data that actually relate to the use are decisive) and the memo need not say how they arose. Strict: they are statements in the manufacturer's own application (Art. 2(12), para 23), read from the perspective of the recipient (para 28), so the memo records how they arose and decides whether they are repeated. |
| Adopted | The strict reading. The T-10 decision line of the memo outline keeps one fact clause: how the p.2 categories were chosen, for example from Afa's fixed lists (MK-26, a fact the PI states in one line), with the decision that they are not repeated in the ethics application, the registry entry or the information texts unless they match the decided intended purpose (memo §3.6). |
| Why no further answer was sought | Stricter reading: all five criteria hold, so the question is settled by design and nothing is asked. Route not taken: a legal opinion on whether categories picked in a grant form are Art. 2(12) statements, roughly 0.5–1 PD of lawyer time and weeks of waiting. The fact itself (MK-26) is still a confirm-fact for the PI, but the outline does not wait for it. |
| Criteria | 1 interpretive: yes, whether categories chosen in a funder's form are statements under Art. 2(12) turns on how C-427/24 paras 23 and 27–28 are read; 2 one stricter reading: yes, recording the fact satisfies both readings, and EPL 16 § truthfulness and the claims check point the same way, no conflict found; 3 minor: yes, one clause in the memo outline, effort 0.05 PD, no new data item, participant text, step, flow or recipient, recurring negligible; 4 reversible: yes, a later memo version can drop the clause, point of no return none (once the memo is signed, the line changes only through a new memo version); 5 recorded: this entry |
| Evidence | evidence/primary-sources/auto-2026-12-10/eu/CJEU_C-427-24_Diagramm-Halbach_judgment_2026-07-02_62024CJ0427_EN.txt SHA-256 a111f9feafa98c398ba6caf017b6f1021bcb32b72ec829ed02d59af86ce01879, para 23 (l.265): “the use for which that device is intended according to the data supplied by its manufacturer on the label, in the instructions for use or in promotional or sales materials or statements”, and para 28 (l.285): “the manufacturer’s data must also be interpreted from the perspective of the recipient”. evidence/source-documents/afa-ansokan-dnr-20260248.pdf SHA-256 7bba1fdde9f7bf04621f858bbe00086977e481811ed7f5c4578c053ca9014f27, p.2: “Behandlingsformer och metoder”. Checked by Claude Code, quotes located in the filed copies and not a VER, on 2026-12-11 |
| Design | REQ-GOV-007 (the memo outline, T-10 line); RDR-01 (Decision item 3); WP19-T03 |
| Change control | n/a (CHG opened in the design PR; class Normal; no tripwire: the memo is the sponsor's document and no intended purpose, claim, target group or content changes) |
| Cost | one-off 0.05 PD; recurring: negligible |
| Risk if wrong | One redundant sentence in the memo. Reversed by a later memo version and a superseding entry. |
| Revisit if | G2 (memo signature), or RDR-01 revisited |
| Controller visibility | G0 pack FH-06 (memo outline and MK-26); the memo itself; the G2 gate snapshot |
| Confirmation needed from | issuer; PI |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/fields-strict/F05-mdr-intended-purpose.md (Lenient defaults reversed, row RDR-01 memo content); report.md §(k) and §(l) MD1 |
| History | 2026-12-11 proposed under method v0.4 (design simplification report §l MD1, cut 20) |

### DBR-025 — Claims check on written texts the project issues

| Field | Content |
|---|---|
| Status | proposed |
| Basis | robust-design |
| Question | Which project texts are statements that shape the intervention's intended purpose (MDR Art. 2(12)) and so need a claims check: only the documents the gates rely on (protocol, the information text and its under-18 section, the Ethix form text, the registry text, ads, the system description), or every written text the project issues, including popular-science texts the project issues, reports to Afa and the reference group and post-project method material? (RDR-01 Decision item 4; memo outline §6 and MK-15, MK-15b; REQ-GOV-007; REQ-MDR-005 scope) |
| Frameworks | MDR (EU) 2017/745 Art. 2(12) (SRC-LAW-08, PRIM); CJEU C-427/24 paras 23 and 26–28 (SRC-GUIDE-16, PRIM); TF and academic freedom for individually authored pieces (SRC-LAW-19, EXT) |
| Readings | Lenient: only the gate documents are statements, and other communication is the authors' own and outside Art. 2(12). Strict: every written text the project issues is a statement, read from the perspective of the recipient (paras 23, 26–28), while pieces authored and published by individual researchers, and oral media, are the authors' own (TF). |
| Adopted | Both readings are met. The PI runs a 7-point claims check on the gate documents at G2, at G3 if the pilot is registered (Q-18) and at G4. A claims-check SOP applies the same seven points to every other written text the project issues, before it is issued (about 15–30 minutes per text). Individually authored popular-science pieces and oral media get one briefing of the PI and co-applicants, and operator texts are reached through a no-medical-claims clause in the operator agreement (recommended; KI's authorised representative decides whether it goes into the agreement). Who carries the SOP for other texts (MK-15b) stays the PI's role choice. |
| Why no further answer was sought | Robust design: it meets the strict reading and so holds under the lenient one. Its recurring effort (about 0.5–1 PD over 2027–2029) is above negligible, so the owner chose it under OD-12 (progress.md 2026-12-11, decision 13) instead of asking. Route not taken: a legal opinion on which project texts are Art. 2(12) statements, roughly 1–2 PD of lawyer time and weeks of waiting, plus case-by-case calls on press texts. |
| Criteria | n/a (robust-design) |
| Evidence | evidence/primary-sources/auto-2026-12-10/eu/CJEU_C-427-24_Diagramm-Halbach_judgment_2026-07-02_62024CJ0427_EN.txt SHA-256 a111f9feafa98c398ba6caf017b6f1021bcb32b72ec829ed02d59af86ce01879, para 23 (l.265): “the use for which that device is intended according to the data supplied by its manufacturer on the label, in the instructions for use or in promotional or sales materials or statements”, and para 28 (l.285): “the manufacturer’s data must also be interpreted from the perspective of the recipient”. evidence/source-documents/afa-ansokan-dnr-20260248.pdf SHA-256 7bba1fdde9f7bf04621f858bbe00086977e481811ed7f5c4578c053ca9014f27, p.7: the application plans dissemination through “mediaframträdanden, podcaster och populärvetenskapliga artiklar”. Checked by Claude Code, quotes located in the filed copies and not a VER, on 2026-12-11 |
| Design | REQ-GOV-007 (memo §6 claims check), REQ-MDR-005 (repository lint, with the SOP for written project texts outside the repository); RDR-01 (Decision item 4); WP19-T03 |
| Change control | n/a (CHG opened in the design PR; class Normal; SOP and memo text only, no participant text, no tripwire) |
| Cost | one-off 0.25 PD; recurring: 0.33 PD per year |
| Risk if wrong | PI time spent on texts that did not need a check. Without the SOP, a press text with a treatment claim could be read as an Art. 2(12) statement. The briefing, the clause and a correction mitigate it. Narrowed only by a superseding entry. |
| Revisit if | G4 (RCT texts), Q-18 decided, or RDR-01 revisited |
| Controller visibility | G0 pack FH-06 and FH-19; memo §6 and §6.3; the G2 and G4 gate snapshots |
| Confirmation needed from | issuer; PI; authorised representative (TF) |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/fields-strict/F05-mdr-intended-purpose.md (Lenient defaults reversed, row RDR-01 item 4 claims audit); agents/30-reconcile-F05-mdr-intended-purpose.md row 7; report.md §(l) MD2 |
| History | 2026-12-11 proposed under method v0.4 (design simplification report §l MD2, robust design chosen by the owner under OD-12, cut 68) |

### DBR-026 — Daily checklist entries are reviewed in the composer at each feedback slot

| Field | Content |
|---|---|
| Status | proposed |
| Basis | robust-design |
| Question | Do the application's commitment that a clinician continuously monitors participants' data (SRC-APP-06) and the statement that a named human sees every incoming item require a separate review item per participant per course week of daily checklists, or is review of every checklist entry in the feedback composer at each protocol feedback slot enough? (RDR-10 pt 1 and pt 3; REQ-SAF-001; REQ-SAF-004; WP12-T01) |
| Frameworks | The approved ethics application and its scope (SRC-APP-06, SRC-APP-15; Etikprövningslagen 2003:460, SRC-LAW-01, PRIM); the MDR intended-purpose wording of the study system (intended-purpose-statement §2, §3a Monitoring and F-10; SRC-LAW-08, PRIM) |
| Readings | Lenient: the composer review at each slot is the review, and no per-week record is needed. Strict: each course week of checklist entries is an incoming item that needs its own queue item, marked reviewed by a named reviewer with an audit row. |
| Adopted | No per-course-week checklist item is created. Every checklist entry is shown in the composer at each twice-weekly protocol feedback slot (REQ-FBK-004), sooner than a weekly item would show it. A missed slot is recorded as a `missed_feedback_slot` deviation that the system detects from the feedback calendar against the clinicians' sends, independent of any response. The T0 assessment item is closed from the eligibility screen only by an explicit mark-reviewed by a holder of the review capability, with an audit row. The issuer with the PI rewords intended-purpose-statement §2, §3a Monitoring and F-10 before the G2 signature, and the PI confirms in writing that this meets SRC-APP-06. |
| Why no further answer was sought | Robust design: every checklist entry still reaches a named clinician at least twice a week and gaps are detected, so the design works under both readings and a weekly mark adds no protection. Route not taken: a huvudman decision by the PI on the reading of SRC-APP-06 (about 1 h), with the weekly items kept meanwhile at about 0.75 PD of build and about 720 queue reviews (12–24 clinician-hours). |
| Criteria | n/a (robust-design) |
| Evidence | evidence/source-documents/afa-ansokan-dnr-20260248.pdf SHA-256 7bba1fdde9f7bf04621f858bbe00086977e481811ed7f5c4578c053ca9014f27, p.1: “En kliniker övervakar löpande deltagarnas data och det finns en fastställd rutin för att fånga upp och hänvisa deltagare som uppvisar tecken på allvarlig psykisk försämring”, and p.5: “en kliniker ger personlig feedback via SMS två gånger i veckan”. Checked by Claude Code, quotes located in the filed copy and compared with the matrix rows SRC-APP-06 and SRC-APP-15, not a VER, on 2026-12-11 |
| Design | REQ-SAF-001, REQ-SAF-004; RDR-10 (pt 1, pt 3 and the MDR reasoning); WP12-T01, WP12-T03; tests/integration/review-queue.test.ts |
| Change control | n/a (CHG opened in the design PR; class Normal; RDR-10 edit, no function added; the intended-purpose-statement §2, §3a Monitoring and F-10 wording is a human edit by the issuer with the PI before the G2 signature) |
| Cost | one-off 0.25 PD; recurring: negligible |
| Risk if wrong | Checklist ticks carry little distress signal, and missed slots are detected. If the PI or the issuer declines, the weekly items are restored by an RDR-10 edit before G2. No data are lost, since checklist answers are stored either way. |
| Revisit if | G2 (intended-purpose statement v1.0 signature), Q-13 changes the feedback calendar, or RDR-10 revisited |
| Controller visibility | The PI question sheet (checklist weeks reviewed at the feedback slots); intended-purpose statement v1.0 history; the G2 gate snapshot |
| Confirmation needed from | PI; issuer |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/fields-strict/F04-care-boundary-safety.md (No open question, row RDR-10 pt 1, and the verifier log); agents/28-reconcile-F04-care-boundary-safety.md row 27; report.md §(l) MD7 |
| History | 2026-12-11 proposed under method v0.4 (design simplification report §l MD7, cut 54) |

### DBR-027 — IPS F-14 worded for an optional RCT interest form

| Field | Content |
|---|---|
| Status | proposed |
| Basis | robust-design |
| Question | IPS §3 F-14 names "the RCT interest page", but whether the RCT has an interest form depends on whether paid ads run (Q-16), decided only before the RCT application is filed (2027-11-01), after IPS v1.0 is signed at G2. How is F-14 worded so that IPS v1.0 holds either way? (REQ-ENR-002; REQ-GOV-009) |
| Frameworks | MDR intended purpose, intended-purpose statement §3 row F-14 (SRC-LAW-08, PRIM); GDPR Art. 13 for a form's notice (SRC-LAW-02, EXT) |
| Readings | (1) F-14 names the interest page as built. (2) F-14 omits it, and adding a form at G4 is an IPS change under T19. (3) F-14 names a static study information page and an optional RCT interest form. |
| Adopted | Reading (3). The issuer, with the PI, words F-14 in IPS v1.0 as "static study information page; optional RCT interest form". WP08-T07 is built only if the PI chooses the form before the RCT application; otherwise prospects self-refer by SMS or phone and REQ-ENR-002 is withdrawn. |
| Why no further answer was sought | Robust design: one wording holds under either G4 choice, so no huvudman decision on paid ads is needed before G2 and no IPS re-issue under T19 at G4 (about 1 PD plus re-approval). The wording is a human act of the issuer with the PI; this entry only proposes it. |
| Criteria | n/a (basis robust-design) |
| Evidence | evidence/2026-12-10-design-simplification-analysis/fields-strict/F09-accessibility-ux-content-recruitment.md SHA-256 8d0cac2e59498e5c41e3e2f9094e148c1e452d3c183f86deaa74ae8c5b98e935: "Before IPS v1.0 is signed at G2, its issuer words F-14 as 'static study information page; optional RCT interest form'." Checked by Claude Code (design simplification analysis, run-2 verifier of the field named) on 2026-12-10, and each quote against the filed copy on 2026-12-11. |
| Design | REQ-ENR-002; REQ-GOV-009; RDR-12 pt 1; WP08-T07; intended-purpose-statement §3 row F-14 (a human edit by the issuer with the PI before IPS v1.0) |
| Change control | n/a (CHG opened in the design PR; class Normal; the F-14 wording is the issuer's edit with the PI and adds no function, so T19 is not triggered; building the form at G4 is Kritisk-Studie) |
| Cost | one-off 0 PD; recurring: negligible |
| Risk if wrong | If the wording is not in IPS v1.0, adding or dropping the form at G4 needs an IPS change and re-approval. |
| Revisit if | Q-16; G2 (IPS v1.0); G4 |
| Controller visibility | IPS v1.0 (G2); the G2 batch of the register (method §7) |
| Confirmation needed from | issuer; PI; authorised representative |
| Adopted by | — |
| Confirmed by | — |
| Analysis | evidence/2026-12-10-design-simplification-analysis/report.md §(f) cut 35 and §(l) MD8; fields-strict/F09-accessibility-ux-content-recruitment.md (REQ-ENR-002 row) and F01 (REQ-ENR-002 row) |
| History | 2026-12-11 proposed under method v0.4 (cut 35) |

## Entry template

Copy the block below for a new entry. It sits in a code fence, which the guard ignores. Every field must be filled, and template text left as it is fails the guard. Write "n/a" where a field does not apply. Write "—" in Adopted by and Confirmed by until that step has happened.

```markdown
### DBR-nnn — <short title>

| Field | Content |
|---|---|
| Status | proposed |
| Basis | practice / stricter-reading / robust-design / practice-lenient |
| Question | The question as it was open, with its IDs (JF-nn sub-question, Q-nn, RDR-nn pt n, REQ-…) |
| Frameworks | Each framework and provision considered, with SRC ID and status (VER / PRIM / EXT / INT / PEND) |
| Readings | The plausible readings, from lenient to strict |
| Adopted | The answer the design follows |
| Why no further answer was sought | practice: the practice, its level and its strength; robust-design: the readings it covers; stricter-reading: which criteria make asking unnecessary; practice-lenient: why the stricter reading is not minor (its cost in PD). In every case: the route not taken (confirm-fact / huvudman decision / legal opinion) and its rough cost |
| Criteria | stricter-reading: 1 interpretive: yes, …; 2 one stricter reading: yes, … (frameworks checked, conflicts found); 3 minor: yes, … (effort …); 4 reversible: yes, … (point of no return …); 5 recorded: this entry. Other bases: n/a |
| Evidence | For each source: evidence/… SHA-256 <hex> (a filed copy), or a URL retrieved YYYY-MM-DD; for practice, level 1–4 and strong / moderate / weak; a short verbatim quote. Then: checked by NAME on YYYY-MM-DD |
| Design | REQ, WP, RDR and test IDs that implement it (each REQ and RDR must cite this entry back; an adopted entry names at least one REQ) |
| Change control | CHG-nnnn; tripwires hit (T-n) and their routine (for example the archive check, with its result); approved texts compared (version); for an archive entry, the RDR-18 pt 11 row n covering the item; or "n/a (before G2, no tripwire)" |
| Cost | one-off N PD (including tests and documentation); recurring: negligible, or recurring: N PD per year |
| Risk if wrong | The consequence, and how it is reversed |
| Revisit if | A checkable trigger: an active or conditional W- row (never a cut one; traceability-matrix §2.4), a Q-, JF- or RDR- row, a gate (G0–G7) or a date |
| Controller visibility | Where the controller sees it (G0 pack PU-13 and §8; the PI question sheet; the gate snapshot) |
| Confirmation needed from | The confirming roles (method §6), separated by ";": authorised representative / arkivansvarig / registrator / PI / issuer |
| Adopted by | — (until the owner's direction: "owner, progress.md YYYY-MM-DD") |
| Confirmed by | — (until confirmed: "name, role, document reference, YYYY-MM-DD", one per role, separated by ";") |
| Analysis | Where the deliberation is filed (evidence/…) |
| History | YYYY-MM-DD proposed under method v0.2 (…) |
```

## History

| Date | Version | Change |
|---|---|---|
| 2026-12-10 | 0.1 | Register created on the owner's direction of 2026-12-10 (document the design basis). Field list, basis and status values, index, template. No entry yet. |
| 2026-12-10 | 0.1 | Review before first use, still without entries. New fields: Change control and Confirmation needed from. The `relaxed` status is removed: a relaxation is a superseding entry. Entries are frozen after adoption, and confirmed entries are never withdrawn. The owner's adoption covers development and CI only, and confirmation by controller-side role is needed before production. The template asks for the route not taken and its cost, the evidence checker and date, and the point of no return. |
| 2026-12-10 | 0.2 | After fix verification: a delivery table filled from the registrator's receipt; "Adopts:" and "Withdraws:" clauses; supersession only once the replacement reaches the same status; IDs without gaps; completion exception to the freeze; template formats for Evidence (SHA-256, retrieval date, level and strength, checker and date), Cost (one-off and recurring), Change control (RDR-18 pt 11 row), Revisit if (a checkable trigger), Confirmation needed from and Confirmed by (one per role), and History (method version). |
| 2026-12-11 | 0.3 | KI re-base review: Binds-to corrected (method v0.4, matrix v0.12); no content change, still no entry. |
| 2026-12-11 | 0.4 | Design simplification cuts applied (owner direction 2026-12-11, decisions 1–4, "Approve all 77"). 27 entries drafted from the analysis are filed as proposed, with their index rows, for cuts 3, 8 (the consent-record renderer only), 9, 10, 14, 15, 17, 20, 26, 28, 29, 35, 46 (DBR-017, which reverses the cut), 54, 55, 62, 65, 68 and 75. None is adopted: each needs an "Adopts:" clause in an owner direction. Cut 5: the template's Revisit if names only an active or conditional W- row. Draft entries C2 (cut 7) and A19 (cut 60) are not filed and have no number, because their cuts are held for the archive check in `../changes/CHG-0001.md`. Binds-to updated (method v0.5, matrix v0.13). No adoption, confirmation or delivery field filled in. |
| 2026-12-11 | 0.5 | Binds-to updated (method v0.6, matrix v0.14) after the owner decisions (a)–(h) of the walk-through after the cut change set were applied (owner direction 2026-12-11, decisions (a)–(h)). No entry added, changed, adopted or confirmed, and no adoption, confirmation or delivery field filled in. |
| 2026-12-12 | 0.6 | Binds-to updated (method v0.7, matrix v0.15) after the owner decisions (i) and (j) were applied (owner direction 2026-12-12, decisions (i) and (j)). No entry added, changed, adopted or confirmed, and no adoption, confirmation or delivery field filled in. |
| 2026-12-12 | 0.7 | Binds-to updated (method v0.8) after the owner direction of 2026-12-12 was applied (owner direction 2026-12-12, Afa terms and development funding). No entry added, changed, adopted or confirmed, and no adoption, confirmation or delivery field filled in. |
