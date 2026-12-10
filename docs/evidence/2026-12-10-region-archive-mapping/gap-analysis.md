# Gap analysis: Region Stockholm archive rules vs the study-system plan

**Status:** working draft, 2026-12-10. No repository file was changed. Plan state read: `docs/implementation-plan.md` v0.4 (commit 1b05725), `regulatory-decision-records.md` (RDR-18, RDR-21), `traceability-matrix.md`, and the governance drafts.

**Condition.** Every obligation below binds the study only if a Region Stockholm authority (for example SLSO) is forskningshuvudman. That authority is then, as a rule, archive-responsible (BG-plan 3.0 §5, s. 5: the huvudman named in the ethics application "i regel" holds it); archive responsibility is to be settled by agreement before project start (same page; ARC-02). If KI is huvudman (Q-02), KI's own rules apply instead, and this analysis must be redone against KI's dokumenthanteringsplan.

[inf] By inference, the rules reach Klara Psykiatri AB only through the controller's instructions and the agreements. RS s. 3 lists the bodies it binds (the Region's authorities, and its companies, economic associations and foundations where the Region has controlling influence), and ARK 2026/112 §1, s. 3, says only that "Systemägaren ska säkerställa att kraven finns med i upphandling eller utveckling". To be confirmed in JF-17 g.

**Sources.**

| Short form | Document |
|---|---|
| ARK 92 | ARK 2026/92 v1.0 (2026-11-09) |
| ARK 112 | ARK 2026/112 ("Regler för informationshantering och arkivering i IT-system/applikationer") |
| RS | RS 2019-0549 (Riktlinje informationshantering och arkiv) |
| BG | BG-plan Forskningsverksamhet 3.0 (ARK 2026/179, KN 2026/854, decided 2026-09-30) |

Page numbers are the documents' printed numbers. The Swedish statutes these documents cite (TF 2 kap., OSL 5 kap., lag 2015:602, arkivlagen) are EXT. **[inf]** marks my own legal or design inference.

**Related outputs (same folder).**

- `retention-format-map.md`: one row per information type.
- `samradsunderlag-regionarkivet-utkast.md`
- `gallringsframstallan-utkast.md`
- `informationsredovisning-underlag-utkast.md`
- `nya-juridiska-fragor-utkast.md` (JF-17 to JF-22, preliminary IDs)

New REQ, Q and gate texts below are wording proposals with placeholder IDs ("[new Q]"). No final IDs are allocated.

## Summary

| ID | Sev. | Gap | Needed by |
|---|---|---|---|
| ARC-01 | major | No samråd with Regionarkivet anywhere in the lifecycle | G0 (request), G3 (tillstyrkan) |
| ARC-02 | major | Archive responsibility not settled in an agreement before project start; no archive organisation named | before 2027-01-01 / G0 |
| ARC-03 | major | Private-processor operation may be "utlån", which needs a regionfullmäktige decision; not analysed | G0 (opinion), G3 |
| ARC-04 | major | No registration of secret incoming or dispatched records; ledger-as-register not assessed | G3 |
| ARC-05 | major | Archive formats: JSON and Markdown not allowed; no XML schema, pipe CSV, PDF/A level, clear-text codes or validation | G2 (obtain specs), G4 |
| ARC-06 | major | "Controller's archive" conflates the authority's own archive with Regionarkivet; no custody 2030–≈2040 | G4 |
| ARC-07 | major | Twelve information types not covered by BG-plan 3.0, so bevaras by default; only prospects have a planned gallring basis | G3 / G4 / G7 |
| ARC-08 | major | No retention marking per information type (ARK 112 rule 5); plan still cites BG-plan v2.0 | G1–G3 |
| ARC-09 | major | Gallring mechanism vs ARK 112 rule 6 and BG's definition of "Gallras" | G3 |
| ARC-10 | major | Archive export only at G7; no proof before go-live, no periodic avställning, no early arkivexemplar | G3 / G5 |
| ARC-11 | major | Retention wording in the information texts must match BG-plan 3.0; projektavslut and "unique data" undecided | G2 |
| ARC-12 | major | No archive form for electronic consents; signature level and validation unaddressed | G3 (design), G4 |
| ARC-13 | major | Project website is "Bevaras" but the plan has no web archiving | G3 (first capture), G7 |
| ARC-14 | major | DPA lacks the ARK 112 archive clauses (ownership, export, owner label, gallring, time-limited custody) | G0 (terms), G3 (signed) |
| ARC-15 | minor | No input to the controller's informationsredovisning | G3 |
| ARC-16 | minor | No full schema and information-model documentation in PDF (ARK 112 rule 4) | G3, each release |
| ARC-17 | minor | No preservation strategy; no readability or risk record for migrations | G3 (draft), G4 |
| ARC-18 | minor | Controller records, developer repository and operator material not kept apart (RS §2.5) | G0 |
| ARC-19 | minor | Transfers to KI or another authority (loan, copy, avhändande) not addressed | G2 / G4 |
| ARC-20 | minor | Source register and citations out of date; source-document defects not logged | now |
| ARC-21 | minor | No basis for deleting copies at sub-processors, lock dumps and backups | G3 / G7 |
| ARC-22 | minor | Audit log has no retention rule after handover | G4 |
| ARC-23 | minor | Regionarkivet charges and 2030–2040 storage not budgeted | G0 |
| ARC-24 | minor | PDF/A tooling and veraPDF validation not in the toolchain | WP01 / WP16 |
| ARC-25 | minor | Controller delegation does not name archive decisions | G0 |
| ARC-26 | minor | Archive extract must keep original timestamps, not research day offsets | G4 |
| ARC-27 | minor | Scanned paper records (conditional on any paper path) | if a paper route is added |

---

## Major gaps

### ARC-01 — Samråd with Regionarkivet across the lifecycle

- **Obligation.** A samråd is a decision of the authority that it may apply only after the archive authority has tillstyrkt it. Samråd is always required when the authority plans to:
  - procure, introduce, replace or decommission an information system;
  - change how records are stored;
  - make authority-specific gallring decisions;
  - lend or hand records to other authorities;
  - change records routines;
  - move activity to another huvudman or change its driftsform.

  Before a system that handles allmänna handlingar is taken into use, samråd must have taken place. At that samråd, Regionarkivet judges which of rules 1–7 are relevant and whether they are met.
- **Source.** ARK 112 §1, s. 3; RS §2.1, s. 5–6; RS §3, s. 8 (tillstyrkan may be delegated to the head of Regionarkivet).
- **Plan now.** No gate, Q, RDR, WP task, REQ or governance draft mentions samråd. §13 makes "retention or archiving" and "sub-processors" Kritisk-Studie triggers, but has no archive-authority step.
- **Gap.** Neither samråd is planned. Pilot go-live (G3, 2027-08-16) without samråd is forbidden ("Innan systemet/applikationen tas i bruk ska samråd ha skett", ARK 112 §1, s. 3). Signing the operator agreement (G0) triggers a samråd duty when procurement is planned ("upphandla, införa, byta eller avveckla informationssystem", RS §2.1, s. 6); RS does not say the samråd must come before signature, so requesting samråd before signature is a recommendation [inf]. Later triggers also need samråd:
  - a hosting, backup or SMS provider change (RDR-21 pt 2);
  - a PostgreSQL migration at the G4 window [inf];
  - decommissioning at G7;
  - a change of huvudman (Q-02).
- **Proposed change.**
  - `implementation-plan.md` §6 **G0**, add: "If a Region Stockholm authority is forskningshuvudman: samråd with Regionarkivet on procuring the operator service and introducing the study system has been requested before the operator agreement is signed (RS 2019-0549 §2.1; ARK 2026/112 §1), and Regionarkivet's reference is recorded in the roles memo." The timing before signature is a recommendation [inf]; the hard limit is G3.
  - §6 **G3**, add: "The archive authority's tillstyrkan of the samråd on introducing the study system is recorded, with the samråd assessment of ARK 2026/112 rules 1–7. The production instance holds no study record before that date."
  - §6 **G4**, add: "Archive plan (preservation strategy, delivery and decommissioning) submitted for samråd."
  - §6 **G7**, add: "Samråd on decommissioning the study system tillstyrkt before any deletion at the processor."
  - §13, new layer: "Archive check. Some changes need the controller's arkivansvarig to record 'samråd needed: yes/no' in the CHG: storage method (hosting, backup or SMS provider, database major-version migration, archive export format), records-handling routines, retention, the huvudman or the operating arrangement. If the answer is yes, the change is not applied before tillstyrkan." Add the field to `.github/pull_request_template.md`.
  - §15, new row: "[new Q] Samråd with Regionarkivet: contact, lead time, and which decisions are bundled. Default: one samråd for introduction (requested G0, tillstyrkt by G3), with the gallringsframställan alongside; a second for decommissioning, with the archive plan at G4. Needed by G0."
  - WP19, new task: "Samrådsunderlag for Regionarkivet" (draft: `samradsunderlag-regionarkivet-utkast.md`).
- **Human decision.** The controller decides to request samråd and signs it, through its arkivansvarig under its delegation order. Two points also need a decision:
  - whether setting up the production instance (staff accounts, release approval) already counts as "tas i bruk";
  - whether a single samråd can cover pilot and RCT.

### ARC-02 — Archive responsibility before project start; archive organisation

- **Obligation.** Archive responsibility must be settled in an agreement **before the research project starts**. Without an agreement, it falls on the huvudman that administers the research funds. The authority must have an arkivansvarig and an arkivredogörare.
- **Source.** BG §5, s. 5–6; RS §1.4, s. 5.
- **Plan now.** The roles memo, signed at G0 (2027-01-31), names the forskningshuvudman and "vem som tar emot arkivpaketet", citing BG-plan v2.0. The project starts on 2027-01-01. The funds administrator is Region Stockholm, Centrum för psykiatriforskning (ansökan s. 3). No arkivansvarig or arkivredogörare is named.
- **Gap.** G0 is a month after project start. If nothing is signed, the default places archive responsibility with the funds administrator, whatever Q-02 later decides [inf].
- **Proposed change.**
  - Roles memo, "Arkivansvar" paragraph, and the research collaboration agreement: "[Myndighet] är arkivansvarig för studiens handlingar, även de som biträdet behandlar för dess räkning. Arkivansvarig: [namn]. Arkivredogörare: [namn]. Arkivmyndighet: [Regionarkivet / KI]. Gällande plan: BG-plan Forskningsverksamhet 3.0 (ARK 2026/179)."
  - §6 **G0**, add: "Archive responsibility settled in a signed agreement (BG-plan 3.0 §5). If it is signed after 2027-01-01, the roles memo records that no study record existed before signature."
  - Replace "BG-plan v2.0" with "BG-plan 3.0 (ARK 2026/179)" in the roles memo.
- **Human decision.**
  - Region and KI: who is archive-responsible.
  - Whether "innan forskningsprojektet startar" means 2027-01-01 or the first data collection.
  - Names of the arkivansvarig and arkivredogörare.

### ARC-03 — Could private-processor operation be "utlån"?

- **Obligation.**
  - Utlån means an authority hands the handling of records to another authority or a private actor, by agreement, for a limited time.
  - Utlån to a private actor needs a **regionfullmäktige decision**.
  - Utlån is allowed only if there is no risk of damage or loss.
  - Allmänna handlingar may never be given to a private actor except as a time-limited loan.
  - Changing the activity's driftsform triggers samråd.
- **Source.** RS §2.8, s. 7 (citing TF 2 kap. 21 § and lag 2015:602 16 §, EXT); RS §2.9, s. 8; RS §2.1, s. 6.
- **Plan now.** Klara Psykiatri AB operates the system and stores all records (RDR-21; Q-03). JF-02 asks whether letting the processor see the data is röjande under OSL 10:2a. It does not ask about archival custody.
- **Gap.** This is a legal question, and no conclusion is drawn here.
  - If a lawyer finds the arrangement is utlån, a regionfullmäktige decision becomes a hard precondition before any record is placed with Klara. That is a long-lead item that is not in the timeline.
  - If it is only technical storage on the authority's behalf, the records stay in the authority's custody, and samråd plus the DPA would suffice [inf].
- **What decides it (factors for the lawyer, not a conclusion):**
  - whether the authority keeps the handling (access, disclosure, gallring, export decisions) or transfers it;
  - whether the processor acts only on documented instructions;
  - whether the authority can export everything at any time (ARK 112 rule 1);
  - whether processor staff read clear text (RDR-21 pts 3 and 7);
  - the term, return and deletion conditions;
  - whether the records are still in the authority's förvar in the TF sense (EXT);
  - the sub-processor chain (host, backups, 46elks);
  - the owner as sub-processor or deputy (Q-23).
- **Proposed change.**
  - New legal question JF-17 (preliminary; drafted in `nya-juridiska-fragor-utkast.md`).
  - §6 **G0**, add to the commissioned opinions: "whether processor operation and storage is utlån under RS 2019-0549 §2.8 (TF 2 kap. 21 §; lag 2015:602 16 §; EXT)".
  - §6 **G3**, add: "Utlån opinion received. If utlån: regionfullmäktige decision recorded before any study record is placed with the processor. If not: the reasoning is filed with the samråd."
  - §16, new risk: "[new RSK] A regionfullmäktige decision is needed and cannot be obtained before G3. Mitigation: opinion at G0; fallback hosting by the authority itself (JF-02 f; J-24)."
  - WP19-T05: clause on time-limited custody (see ARC-14).
- **Human decision.** The controller's lawyer answers. The controller decides. If the answer is utlån, regionfullmäktige decides.

### ARC-04 — Registration of incoming and dispatched secret records; can the ledgers be the register?

- **Obligation.** Allmänna handlingar must be registered as soon as they arrive or are drawn up. Records may instead be "kept in order" only if they are **not** covered by secrecy.
- **Source.** RS §2.6, s. 7 (citing OSL 5 kap., EXT).
- **Plan now.** There is no registration concept. RDR-18 pt 9 sends disclosure requests to the controller's registrator. K-02 (correspondence draft) asks whether letter replies are diarieförda. The plan treats study records as OSL 24:8 records (RC-19). By my inference, the "kept in order" exception therefore does not apply.
- **Gap.** The study generates thousands of secret records:
  - received: about 5,000 checklist submissions, about 900 questionnaire submissions, inbound SMS, consents, withdrawals and interest registrations;
  - dispatched: programme SMS and clinician feedback (about 1,400 messages).

  None of these is linked to a register, and there is no way to show the non-secret part of a register.
- **Ledger-as-register assessment [inf].** The append-only ledgers already hold most of what a register needs:
  - timestamp (`received_at`, `sent_at`);
  - unique ID;
  - record type (instrument, timepoint, purpose);
  - sub-study;
  - sender or recipient (study code, or phone HMAC);
  - immutability, through the audit chain.

  They lack four things:
  1. a link to an ärende in the controller's diarium;
  2. a way to produce the register's non-secret part (registers are public except for secret details; EXT);
  3. a defined moment of "inkommen" for SMS (at 46elks, or at the study system?);
  4. a short clear-text description of each record type.

  Items 1, 2 and 4 are small additions. Item 3 is legal.
- **Proposed change.**
  - §15, new row: "[new Q] Registration of study-system records (RS 2019-0549 §2.6; OSL 5 kap., EXT). Is the research project registered as one ärende in the controller's diarium? Do the system's append-only ledgers serve as the register for the record types in the retention map: received (submissions, inbound SMS, consents, withdrawals, interest registrations) and dispatched (programme SMS, clinician feedback)? Default: yes, if the registrator agrees, with the register extract below. Needed by G3."
  - New REQ (WP06 or WP16): "[new REQ] A member with the registrator capability can produce, for a sub-study and a period, a register extract. For each received or dispatched record it lists the unique record ID, the record type in clear text, the direction, the sub-study, and the date and time. It contains no message content and no identity, unless the registrator decides otherwise for a specific request. Each extract is audited."
  - RDR-18 pt 9, add: "Registration follows [new Q]. The system's ledgers are the register for the types the registrator accepts."
  - New legal question JF-18 (preliminary).
- **Human decision.** The controller's registrator, together with Regionarkivet (registration is within the samråd scope, RS §3, s. 8). The lawyer answers the "inkommen" timing.

### ARC-05 — Archive package formats

- **Obligation.**
  - Delivery files must be in approved formats (ARK 92 §4, s. 16; §5–10). Accepted formats are allowed only by a leveransöverenskommelse (§4, s. 16; §11, s. 43).
  - No file may be detached from its context. Metadata follows the leveransspecifikation (§4, s. 16).
  - No encryption or password (§4, s. 16). Compression should be avoided (§2.1, s. 11).
  - **Documents:** PDF/A (§5, s. 17). Level a "bör" be used for documents whose logical structure the authority controls (§5.3.1, s. 20). The level must be declared (§5.3, s. 19), with an ICC profile and RGB colour (§5.4, s. 22). No portfolios, and attachments as separate files (§5.5, s. 22). Validated before handover (§5.9.4, s. 26).
  - **XML:** version 1.0 only, using a Regionarkivet schema; any other schema after samråd (§6.2, s. 27).
  - **CSV:** RFC 4180, UTF-8, separator "|", one file per table, columns documented, no "|" in the data (§6.1, s. 26; §6.4, s. 28).
  - **ARK 112 rule 2 NOT:** unique file names or object IDs, independent of folders; codes **in clear text in context**, readable without code lists (s. 3).
  - **ARK 112 rule 3:** table extracts describe their columns and the relations between rows (s. 4).
- **Plan now.** "CSV/JSON" appears in five places:
  - RDR-18 pt 8 (`regulatory-decision-records.md` line 750: "open formats (CSV/JSON, PDF/A)", "content JSON");
  - WP16-T07 (`implementation-plan.md` line 988: "CSV/JSON plus PDF/A");
  - roles memo flow F6 (`governance/roller-och-dataflöden.md` line 340: "CSV/JSON, PDF/A" and "innehåll (JSON)");
  - JF-07 bakgrund (`governance/frågor-till-juridisk-bedömning.md` line 313);
  - system description v1.0-utkast (`system-description/v1.0-utkast.md` line 175).

  REQ-DAT-012 (`traceability-matrix.md` line 374) says only "open formats with a checksum manifest", plus a readability test. The regulatory documents are Markdown files in the repository.
- **Gap.**
  - JSON and Markdown are neither approved nor accepted.
  - There is no CSV separator rule, no XML schema, no PDF/A level and no PDF/A validation.
  - Item and option codes with a separate codebook may not meet "klartext i sitt sammanhang".
  - The leveransspecifikationer are not in the evidence set.
- **Proposed change.**
  - RDR-18 pt 8, replace "in open formats (CSV/JSON, PDF/A)" with: "in formats under ARK 2026/92 and ARK 2026/112 rules 2–3, as settled in the samråd:
    - (a) Structured data as XML 1.0 (Fifth Edition), valid against a schema from Regionarkivet's leveransspecifikationer or a schema approved in samråd. If agreed instead: RFC 4180 CSV in UTF-8, with '|' as separator, one file per table, a column-description file per table, and no '|', '¤', CR or LF inside any field. Free text (inbound SMS bodies, clinician messages) goes in separate UTF-8 .txt files named by unique object ID and referenced with their SHA-256.
    - (b) Every code is accompanied, in the same row, by its clear-text meaning from the frozen release (item text, option text, purpose, status).
    - (c) Documents are PDF/A-1a or PDF/A-2a when generated (level a is the project's own design choice, in line with the "bör" in ARK 2026/92 §5.3.1), and PDF/A-2b or -2u when received (also the project's choice). Each declares its level, embeds an sRGB ICC profile, and has no encryption, transparency, embedded attachments or portfolio. Each has page numbers and is validated with veraPDF.
    - (d) No JSON, Markdown, YAML or other unlisted format.
    - (e) No compression and no container unless the leveransspecifikation requires one.
    - (f) File names or object IDs are unique and do not depend on folders.
    - (g) Delivery metadata and the SHA-256 manifest are in the form the leveransspecifikation requires.
    - (h) Original timestamps and creation metadata are kept (see ARC-26)."
  - REQ-DAT-012, reword: "The archive package shall be delivered decrypted, in formats approved under ARK 2026/92 (no JSON or Markdown), with a checksum manifest. Every PDF/A shall pass veraPDF, every XML file its schema, and every CSV file the separator and column-description checks. It shall be readable without any processor-held key, proven by a test that opens every file in the manifest. No field-encrypted dump is included."
  - WP16-T07: same wording, with a format test (`tests/study/archive-formats.test.ts`).
  - Roles memo flow F6, JF-07 bakgrund and system description v1.0-utkast line 175: drop "JSON".
  - Q-17(c): "e-archive format under ARK 2026/92 and Regionarkivet's leveransspecifikationer (XML schema or pipe CSV); the leveransspecifikationer obtained by G2".
- **Human decision.**
  - Regionarkivet approves the schema or CSV route and any accepted formats in the leveransöverenskommelse.
  - The controller chooses between XML and CSV.

### ARC-06 — Destination and custody: the authority's own archive vs Regionarkivet, 2030–≈2040

- **Obligation.**
  - Gallring may happen at the earliest when the frist expires, and must be done at the latest at handover to Regionarkivet (RS §2.7, s. 7).
  - Information to be preserved is handed to Regionarkivet when it is no longer needed. Ownership passes at handover (ARK 92 §1.3, s. 9). Handover requires an agreement (RS §2.9, s. 8).
  - Records that will later be gallrade must stay readable and searchable until gallring (RS §2.3, s. 6), protected against unauthorised access (RS §2.4, s. 6).
  - The authority bears all archive costs (RS §1.4, s. 5).
- **Plan now.** At G7 the package goes to "the forskningshuvudman's/controller's archive" (RDR-18 pt 8; §9.14). Q-17 assumes "Region archive" by default. The processor then deletes. Nothing covers 2030–2040.
- **Gap [inf].**
  - Study data with a 10-year frist can only be delivered to Regionarkivet if they are gallrade first. So the full package stays with the authority until about 2040.
  - Nobody is named to keep, search, protect and finally gallra it.
  - OSL and Art. 15 requests in that period must be answered from files, without `studyctl`.
  - Bevaras items need their own later delivery to Regionarkivet.
- **Proposed change.**
  - RDR-18 pt 8, add: "Two steps.
    1. At G7 the full package goes to the forskningshuvudman authority's own archive storage.
    2. Records classed Bevaras in the retention map go to Regionarkivet under a leveransöverenskommelse, when the authority no longer needs them or as agreed (ARK 2026/92 §1.3; RS 2019-0549 §2.9).

    Records with a frist stay with the authority until gallring at the frist. They are kept readable and searchable (RS §2.3) and protected (RS §2.4). Documentation of gallring, where it exists, is Bevaras (row 'Dokumentation av bevarande och gallring av forskningsregister', BG-plan 3.0 §6.2, s. 12); documenting each gallring is proposed [inf]."
  - Apply the same change to §9.14 and the G7 row.
  - §15, new row: "[new Q] Custody of the archive package 2030–≈2040: system and location, access and protection, a search procedure for OSL and Art. 15 requests, who carries out and documents gallring, and the cost. Needed by G4."
  - WP19-T12: the archive plan covers this.
- **Human decision.** The controller.

### ARC-07 — Types not covered by BG-plan 3.0 are bevaras by default

- **Obligation.** Gallring is allowed only under a BG-plan, a tillstyrkt gallringsbeslut or a statute. If the authority has its own BG-plan, decided after samråd with Regionarkivet, it "ska … tillämpas i första hand". A type missing from this plan may be in another plan, for example the plans for administrative records or personalhandlingar. If a record type is missing from the plans altogether, a gallringsframställan must go through samråd. A tillstyrkt decision must exist before any gallring. Authority-specific plans may not set shorter frister than the general plans; the framställan applies the same limit to itself [inf].
- **Source.** BG §1, s. 3; RS §2.1, s. 6; RS §2.7, s. 7.
- **Plan now.**
  - Q-17(b) covers only prospects who never join.
  - RDR-18 pt 6 says lock dumps are "gallrade under the archive decision", but no such decision exists.
  - At G7 the processor deletes "on written instruction" (a GDPR instruction, not a gallring basis).
  - Nothing covers technical logs, credentials and sessions, token hashes, telemetry, backups, unmatched inbound SMS, the audit log after handover, or the key file.
  - Nobody has checked the huvudman authority's own BG-plan (if any) or the Region's plan for personalhandlingar, which may cover staff accounts and delegation records.
- **Gap.** Twelve types are NOT COVERED by BG-plan 3.0 (see the map), subject to the checks below. Two deletions planned for G7 have no gallring basis [inf]:
  - the processor's live database after the archive copy exists (a migration question: JF-19);
  - the fields the archive extract leaves out (hashes, wrapped keys).
- **Proposed change.**
  - §15 Q-17(b), reword: "(b) A gallringsframställan to Regionarkivet for the information types the retention map marks NOT COVERED (draft: `gallringsframstallan-utkast.md`), including identifying data of prospects who never join. Tillstyrkan for prospects by G3, or the notices say the data are kept until gallring is decided. The rest by G4."
  - §6 **G7**, replace "Gallring and deletion only by recorded decision" with: "Deletion at the processor after handover only under a tillstyrkt gallringsbeslut. It must cover the live database, lock dumps, backups and the technical fields left out of the extract, or Regionarkivet must confirm in writing that no decision is needed."
  - RDR-18 pts 6–7: cite the decision.
  - Before the framställan is filed, check (a) the huvudman authority's own BG-plan, if any, which takes precedence (BG §1, s. 3), and (b) Region Stockholm's plans for administrative records and for personalhandlingar (BG §1, s. 3), for staff accounts, delegation records, logs and DSRs (framställan G-13 and G-04).
- **Human decision.** The controller decides the framställan. Regionarkivet tillstyrker.

### ARC-08 — Retention marking per information type

- **Obligation.** The system must support marking each information or record type as bevaras or gallras, with a gallringsfrist, and must carry out gallring according to that marking (ARK 112 rule 5, s. 4). All information must be clearly marked with its responsible information owner (ARK 112 rule 1 NOT, s. 3).
- **Plan now.** The data model has no retention classification. §8.1 names no table for sessions, rate limits, two-person approval requests or the Art. 13 notice log. Q-17(a), SRC-LAW-05 and JF-07 still cite BG-plan v2.0.
- **Gap.** No machine-readable map from tables to retention rules. Some tables can't be mapped because they are not named.
- **Proposed change.**
  - New REQ (WP02 catalogue, WP16-T06): "[new REQ] Every table, and every column group with a different rule, maps to one information type in a versioned retention map. The map lives in the repository and goes with every archive package. For each type it gives: the BG-plan 3.0 row or gallringsbeslut reference; Bevaras or the frist; the event the frist runs from (year end, projektavslut, or results reported); and the information owner. A catalogue test fails if any table lacks a mapping. `retention.apply()` refuses a scope whose mapping has no decision reference."
  - §8.1: name the tables for sessions, rate limits, two-person approval requests and the Art. 13 notice log.
  - Q-17(a): replace "BG-plan Forskningsverksamhet v2.0 classes" with "BG-plan Forskningsverksamhet 3.0 (ARK 2026/179) rows per the retention map".
- **Human decision.** The controller approves the map, confirmed in samråd.

### ARC-09 — How gallring is carried out

- **Obligation.**
  - Decided gallring means metadata, data and files are deleted **permanently**, after the information owner's decision and only on its initiative (ARK 112 rule 6, s. 4).
  - It "bör" be possible for the business to do this without the supplier (rule 6 NOT, s. 4).
  - "Gallras" means destroyed forever, not recoverable or searchable (BG §2, s. 4).
  - The row "Dokumentation av bevarande och gallring av forskningsregister" is Bevaras (BG §6.2, s. 12). It classes such documentation where it exists; it does not itself require documenting each gallring.
- **Plan now.**
  - `retention.apply` and `erasure.apply` run through `studyctl`, operated by the processor's operator.
  - Erasure is crypto-shredding. The coded rows, HMACs, tombstones and the audit chain remain (RDR-15).
  - Backups keep data until their lock expires.
  - The destruction record is "filed", but not classed.
- **Gap [inf].**
  - DEK destruction fits erasure under a DSR. It is not necessarily gallring of an information type, because coded rows and hashes survive.
  - Operator-only execution departs from the "bör".
  - Gallring documentation is not classed as Bevaras.
  - The off-host erasure register sits in a bucket whose locks expire.
- **Proposed change.** RDR-18 pt 7, add:
  - "Gallring of an information type under a decision removes or overwrites every field of the type in scope, including hashes, HMACs and codes, unless the decision says which coded fields remain. DEK destruction alone is erasure (RDR-15), not gallring.
  - The controller's members create and two-person-approve the decision in web-staff. The operator executes it with `studyctl retention apply` within [n] working days, and the result is shown to the controller in web-staff. Rule 6 NOT is therefore met only in part, and the departure is recorded in the samråd.
  - Decisions, dry-run reports, execution records, tombstones, the erasure register and the destruction record are classed Bevaras (BG-plan 3.0 §6.2, s. 12, row 'Dokumentation av bevarande och gallring av forskningsregister'; its application to these study-system records is [inf]) and go into the archive package."

  Alternative: controller staff hold the destructive CLI role (as in the RDR-21 pt 3 fallback). The invariants are unchanged: only `retention_owner` may delete (I-03, I-04).
- **Human decision.**
  - The controller chooses who executes.
  - Regionarkivet accepts or rejects the partial departure.
  - The controller decides what a type-level gallring leaves behind.

### ARC-10 — Export across the lifecycle, proof before go-live, periodic avställning

- **Obligation.**
  - The system must be able to export and package information for archiving **throughout its life** (ARK 112 rule 2, s. 3).
  - A supplier must prove export works at procurement. For in-house development, "motsvarande funktionalitet säkerställas" (rule 2 NOT, s. 3).
  - The system must support periodic avställning (rule 7, s. 4).
  - The archive copy "bör" be made when the record is created (ARK 92 §1.3, s. 7), and conversion done as early as possible (§2.2, s. 12).
- **Plan now.**
  - The archive package exists only at G7 (WP16-T07, which depends on WP08–WP15).
  - G5 validates the *research* export on pilot data.
  - The content reviewer export is HTML/PDF.
- **Gap.** There is no proof for the samråd before go-live, no pilot avställning, and no PDF/A made at release approval.
- **Proposed change.**
  - WP16-T07, add: "The archive export runs at any time, on an approved export run, for one sub-study or for all. Before G3, a minimal version passes the format and readability tests on synthetic data covering every record type of the pilot release. Its output is attached to the samråd as proof (ARK 2026/112 rule 2 NOT)."
  - §6 **G5**, add: "Pilot archive package (avställning of the closed pilot, ARK 2026/112 rule 7) delivered and receipted."
  - WP10: "Each approved content release is rendered to PDF/A at approval (ARK 2026/92 §1.3)."
- **Human decision.**
  - The controller and the PI decide when the pilot is set aside.
  - They also decide whether pilot data are then removed from the live instance. That would need a gallring basis (see ARC-07, JF-19).

### ARC-11 — Retention wording, projektavslut, unique data, grant terms

- **Obligation.**
  - If consents were collected with the data, the database frist must match the consent wording (BG s. 9).
  - The Samtycken row's remark reads: "Samtyckena är kopplade till insamlandet av registerdata och prover, gallringsfristerna ska överensstämma" (BG s. 12). It is written for registry data and samples; applying it to questionnaire and SMS data is [inf].
  - Raw data that are unique or of value to future research **bevaras**, with a written reason: "Rådatamaterial som är unikt eller har värde för framtida forskning bevaras. Motivering ska finnas." (BG s. 9). This is a "ska".
  - A database of great value to future research "kan … förvaras längre tid vid institutionen", with a reason for the longer frist (BG s. 9). This is optional, and it is a longer retention at the institution, not "bevaras".
  - The frist for unique, hard-to-recreate material "kan förlängas efter kontakt med Regionarkivet" (BG §5.1, s. 6).
  - No gallring may happen earlier than the project's rules, agreements or decisions allow (BG §1, s. 3), including the Afa terms and the ethics decision.
  - Frister run from the end of the year unless a row says "efter projektavslut" (BG §2, s. 4). BG does not define projektavslut.
- **Plan now.**
  - The notices state "the storage period or the criteria" at G3 (WP19-T07); drafts are due at G2.
  - Q-17(a) cites v2.0.
  - There is no definition of projektavslut and no decision on uniqueness.
  - The Afa terms are not on file (J-12).
- **Gap.** The texts go to EPM at G2. Two outcomes are possible:
  - [inf] if they say "10 år", a later decision to keep the data may conflict with the consent wording (BG s. 9); whether the wording binds is JF-20 b. The stronger rule points the other way: unique raw data "bevaras" (s. 9);
  - if they are vague, the frist is set by unclear wording.
- **Proposed change.**
  - §15, new row: "[new Q] (a) Definition of projektavslut for frist purposes: 2030-01-01, the final lock, or Afa's approval of the slutrapport. (b) Whether the RCT dataset is unique or of value to future research, so that it bevaras (BG-plan 3.0, s. 9), or is a database of great value to be kept longer at the institution (s. 9; frist extended after contact with Regionarkivet, §5.1, s. 6). Asked in samråd as SQ-18; see also JF-20. (c) Any retention terms in the Afa grant and the ethics decision. Default: (a) 2030-01-01; (b) undecided, so the texts keep preservation open. Needed by G2."
  - WP19-T07 information text, draft wording for the PI and the lawyer [inf; must also satisfy GDPR Art. 13(2)(a), EXT]: "[PLATSHÅLLARE] Dina uppgifter sparas i minst tio år efter att projektet har avslutats. Därefter gallras de enligt [myndighetens] regler för bevarande och gallring. Om uppgifterna bedöms ha särskilt värde för framtida forskning kan de i stället bevaras i [myndighetens] arkiv och senare lämnas över till Regionarkivet."
  - New legal question JF-20 (preliminary).
- **Human decision.** The PI and the controller decide (a)–(c). The ethics review approves the text.

### ARC-12 — Electronic consents in archival form

- **Obligation.**
  - A document with an advanced electronic signature must be kept in its original state to be validated, so it may not be changed or converted after signing (ARK 92 §3.2, s. 14).
  - "Elektroniskt underskrivna handlingar som ska bevaras" must be in an approved or accepted PDF/A format (§3.2, s. 15). This sentence is not limited to advanced signatures.
  - Signed documents must be validated before handover, because Regionarkivet takes no certificates (s. 15). Building the conversion into the signing service is recommended ("rekommenderas", s. 15).
  - If no outer limit can be set on how long the signature must be validated, it "bör" remain verifiable until handover (§3.1, s. 14).
  - The definition treats a signature as part of the document's structure (§1.3, s. 8).
  - Attachments are separate PDF/A files (§5.5.2, s. 22).
  - The Samtycken row's remark ties the consents' frist to the data ("gallringsfristerna ska överensstämma", BG s. 12). It is written for registry data and samples, so applying it here is [inf].
- **Plan now.**
  - Consent is ledger rows plus text hashes. Identity is established by a phone call plus an SMS token. There is no signature.
  - The fallback is BankID *identification* via Idura (RDR-12).
  - The archive package lists "consents with texts", with no form specified.
- **Gap [inf].**
  - The tick-and-click is at most a simple electronic signature (§3.1, s. 13–14). The validation and no-conversion rule in §3.2 is tied to advanced signatures (s. 14), so it does not fit directly. If the click counts as a (simple) e-signature and the record is to be kept, the PDF/A rule on s. 15 may still apply; ask Regionarkivet (samrådsunderlaget §5.4, SQ-05; JF-21 b).
  - The plan has no archival rendering that shows a future reader, from one file, what the participant agreed to.
  - If the dataset is preserved, the consents are preserved too.
- **Proposed change.**
  - New REQ (WP08/WP16): "[new REQ] For each participant, the archive export renders a consent record as PDF/A (level a). It shows each scope with its grant or refusal, the time, the identity method, the age at consent, the maturity reference, the text IDs and SHA-256, the ethics approval, protocol version and registry ID, the ledger row IDs, and the audit-chain anchor covering them. The exact approved texts are separate PDF/A files from the release rendering, linked by name and metadata."
  - The rendering can be made at one of two times:
    - (A) at consent time. This is closer to ARK 92 §1.3 ("omedelbart") but puts a PDF library in the participant path.
    - (B) at each archive export, from the immutable ledger. The archive plan then states that the ledger row is the original and the PDF/A is its rendering.
  - RDR-12, add: "If BankID *signing* is ever introduced, the document is a final PDF/A-2 before signing, signed under PAdES, validated before handover, and never converted afterwards (ARK 2026/92 §3.2, §5.7)."
  - Samråd question and JF-21 (preliminary).
- **Human decision.**
  - The controller and the PI choose A or B.
  - Regionarkivet accepts the ledger-plus-rendering form.

### ARC-13 — Web archiving of the project website

- **Obligation.**
  - "Webbsida för forskningsprojektet" is Bevaras and "ska arkiveras om Region Stockholm är huvudman" (BG s. 12).
  - An archived site "ska så långt som möjligt återge hur webbplatsen såg ut och fungerade" (ARK 92 §7, s. 31).
  - The authority "behöver" identify material that web archiving cannot capture and decide how to preserve it separately; e-arkivering from the source system is one example the text gives (s. 31).
  - Approved web formats are WARC 1.1 and WACZ 1.1.x (§7.1, s. 32).
  - Published documents are kept in order outside the site (§7.2, s. 32).
  - HTML in a zip, or PDF/A screenshots, are only exceptions (§11.3, s. 47).
- **Plan now.** There is no web archiving. Q-24 keeps the domains at least 5 years after close and then redirects them to a static notice.
- **Gap.** A Bevaras record type has no capture, and the redirect would erase it.
- **Proposed change.**
  - New WP20 task: "Capture the public study pages (interest page, information pages, accessibility statement, post-close notice) as WARC 1.1 or WACZ 1.1.x at each published change and before the post-close redirect. Capture each release's participant pages on staging with synthetic tokens. Material the capture cannot hold, such as the data behind the token pages, is identified and preserved separately, here through the archive export. Published documents are kept in order outside the site (ARK 2026/92 §7–7.2)."
  - Q-24: "redirect only after the final capture is in the archive package".
  - G7: "web captures in the package".
- **Human decision.**
  - Regionarkivet: whether the token pages are the project's "webbsida".
  - The controller: who captures.

### ARC-14 — Archive clauses in the DPA and operator agreement

- **Obligation.**
  - The agreement must state that the information owner owns all metadata, data and files, including logs and timestamps, and can export them. Every record must be labelled with its owner (ARK 112 rule 1, s. 3).
  - Export ability must be shown (rule 2 NOT, s. 3).
  - Gallring happens only on the owner's decision (rule 6, s. 4).
  - Records may never go to a private actor except as a time-limited loan (RS §2.9, s. 8).
  - The system owner puts the requirements into procurement and development (ARK 112 §1, s. 3).
- **Plan now.** WP19-T05 lists "DPA … Object Lock and erasure clause". Q-21 covers code ownership. Data ownership, the export right and the owner label are not stated.
- **Proposed change.** WP19-T05, add archive clauses (ARK 2026/112 rules 1, 2, 5–7; RS 2019-0549 §2.9):
  - the controller owns all data, metadata, document files, logs and timestamps;
  - the processor provides a complete export in the agreed archive format at any time on request, and at contract end;
  - every record and export is labelled with the controller as information owner;
  - gallring and avställning happen only on the controller's documented decision;
  - custody is limited to the contract term and ends with export, deletion under a gallringsbeslut, and a destruction record;
  - sub-processor copies (backups, 46elks) are covered.

  Export manifests carry `study.study.controller`.
- **Human decision.** The controller signs and Klara accepts.

---

## Minor gaps

### ARC-15 — Informationsredovisning

- **Obligation.** Each authority organises and describes its records in an informationsredovisning and keeps it up to date (RS §2.2, s. 6).
- **Plan now.** None.
- **Proposed change.**
  - WP19, new task: "Input to the controller's informationsredovisning (draft: `informationsredovisning-underlag-utkast.md`), updated by every Kritisk-Studie change touching data categories or retention."
  - §6 **G3**, add: "Study system entered in the controller's informationsredovisning."
- **Human decision.** The controller's arkivredogörare, using Regionarkivet's template (not in the evidence set).

### ARC-16 — Architecture documentation

- **Obligation.** Up-to-date documentation of the technical and information architecture: a full table structure and relations, plus an information model. It must be interpretable without supplier tools, for example as PDF (ARK 112 rule 4, s. 4).
- **Plan now.** System description v1.0 (a draft, `docs/system-description/v1.0-utkast.md`; v2.0 is planned for G4, WP19-T12), the §8.1 sketch and one architecture ADR (`docs/adr/2026-12-10-study-system-architecture.md`). The SQL migrations, still planned, will be the only full schema.
- **Proposed change.** New REQ (WP02/WP19): "At each release tag, a schema document is generated from the live catalogue: every table, column, type, constraint, relation and comment, an information-model diagram, and the retention map. It is rendered to PDF/A and included in the system-description annex and the archive package. A catalogue test fails if a table or column has no comment."

### ARC-17 — Preservation strategy, migrations, readability until gallring

- **Obligation.**
  - A long-term preservation strategy "bör" exist, covering formats, conversion timing, migration and avställning, validation, and control (ARK 92 §2, s. 10–11).
  - If data stay in their original format, there "ska" be a strategy that keeps them readable until handover.
  - Any conversion or migration must preserve readability, with a risk assessment (§2.2, s. 12).
  - Records that will be gallrade must stay readable and searchable until then (RS §2.3, s. 6).
- **Plan now.** §7.9 and WP20-T02 cover runtime upgrades with re-validation. The archive plan is due at G4.
- **Proposed change.**
  - WP19-T12: reframe the archive plan as a "strategi för långsiktigt bevarande" with the five elements. Draft by G3 (for samråd), final at G4.
  - WP20-T02 and §13: "A database major-version migration or a hosting move records a readability check and a risk assessment of its effect on the records' original state (ARK 2026/92 §2.2)."

### ARC-18 — Separation of archives and of non-official material

- **Obligation.** Material that is not allmän handling is kept apart from archive records, and different archives are kept apart (RS §2.5, s. 6).
- **Plan now.** The repository holds both the developer's working material and the controller's records (signed RDRs, DPIA input, evidence). Klara's own operational material is not addressed.
- **Proposed change.** Roles memo and WP19: "The repository is the developer's working copy. Each signed or final controller document is delivered to the controller as PDF/A at its gate and registered there. The archive package draws on the controller's copies. Klara's internal operations material is not part of the study archive. One instance per controller (RDR-21 pt 11) keeps the controllers' archives apart."

### ARC-19 — Transfers to KI or another authority

- **Obligation.**
  - Lending to another authority needs samråd and tillstyrkan (RS §2.8, s. 7).
  - Handing records to an authority outside the Region is avhändande, decided by regionfullmäktige (RS §2.9, s. 8).
  - Moving activity to another huvudman triggers samråd (RS §2.1, s. 6).
  - DTAs are Bevaras (BG s. 8).
- **Plan now.** Exports go to the controller. The statisticians' employer is unnamed. Q-02 leaves KI open.
- **Proposed change.** RDR-18, new point: "A delivery of study records to another authority (for example a statistician employed by KI) is either a disclosure of a copy after secrecy review, or a loan that needs samråd and tillstyrkan. Which one applies is asked in JF-22 (preliminary). Every such transfer has a DTA, classed Bevaras. A change of huvudman after data exist needs samråd. A permanent transfer outside the Region needs a regionfullmäktige decision."

### ARC-20 — Source register, citations and source-document defects

- **Plan now.**
  - SRC-LAW-05 (`traceability-matrix.md` line 94), Q-17(a) (`implementation-plan.md` line 1157), JF-07 (`governance/frågor-till-juridisk-bedömning.md` lines 313, 318, 344, 682), the roles memo (`governance/roller-och-dataflöden.md` lines 56, 443) and system description v1.0-utkast (`system-description/v1.0-utkast.md` line 227) cite BG-plan v2.0.
  - ARK 112, ARK 92 and RS are not cited in the plan, RDRs, matrix or governance drafts. They are only listed, and mapped to SRC-LAW-05, in `evidence/primary-sources/manual/README.md`.
- **Proposed change.**
  - Update SRC-LAW-05 to BG-plan 3.0 (ARK 2026/179).
  - Add ARK 2026/112, ARK 2026/92 and RS 2019-0549 as primary-text sources, with VER by a named human.
  - Log the following defects to raise with Regionarkivet:

    | Document | Defect |
    |---|---|
    | ARK 92 | §6.4 (s. 28) names "¤" as the separator, against "|" everywhere else. |
    | ARK 92 | §5.9.1 (s. 24–25) forbids transparency, but §5.1 and §5.7 list it as a PDF/A-2 feature. |
    | ARK 92 | PDF/UA-1 is approved yet "tillåter kryptering" (s. 19). |
    | ARK 92 | PDF/A-1b is approved for office documents (§5.1, s. 17) and accepted for images (§11.4.4, s. 50), with an unclear heading "överensstämmelsenivå 2". |
    | ARK 112 | The cover says v1.0, the headers say v0.3. |
    | RS | The cover lists RS 2019-0549 twice; pages 3–8 list RS 2019-0549 and RS 2019-0829 (plus KN 2018/1243). |
    | RS | Fn. 1 gives OSL as "(2009:105)"; the plan uses 2009:400 (EXT). |
    | BG | §3 still cites LA 2018-0122. |
    | BG | The two "Planering"/"Genomförande" sections are both numbered 6.1. |
    | BG | The research-plan rows conflict (s. 7 vs s. 8). |
    | BG | The Läkemedelsstudier row cites a §5.2.2 that does not exist. |

### ARC-21 — Copies at sub-processors, lock dumps, backups

- **Obligation.** Gallring needs a basis (BG §1, s. 3). The "Excerpter" row covers "andra typer av avskrifter/kopior" → **vid inaktualitet** (BG s. 9).
- **Plan now.**
  - RDR-18 pt 6 has lock dumps "gallrade under the archive decision".
  - JF-14 covers backups and JF-16 covers 46elks.
- **Proposed change.** Ask in samråd whether the Excerpter row covers these copies. If not, use framställan rows H–J. Cite the basis in RDR-18 pt 6 and RDR-21 pts 4 and 8.

### ARC-22 — Audit log after handover

- **Plan now.** REQ-AUD-003 keeps the log "until archive handover". JF-07 b(v) asks the question.
- **Proposed change.** REQ-AUD-003: "… immutable and kept in the system until archive handover. It goes into the archive package, and its retention afterwards follows the gallringsbeslut for the audit log (retention map row 23; entries documenting gallring are Bevaras [inf])."

### ARC-23 — Costs

- **Obligation.** Regionarkivet may charge the authorities (RS §1.1, s. 4). The authority bears its archive costs (RS §1.4, s. 5).
- **Proposed change.** Q-22 or a budget note: Regionarkivet's charges, the authority's storage 2030–2040, PDF/A tooling and web capture.

### ARC-24 — PDF/A tooling and validation

- **Obligation.**
  - Every PDF/A declares its level (ARK 92 §5.3, s. 19) and carries an ICC profile (§5.4, s. 22).
  - Every PDF/A is validated (§5.9.4, s. 26).
  - Tools tend to write PDF/A-3 by default, so routines and tools that create the correct format are needed (§11, s. 43).
- **Proposed change.** WP01/WP16: "The PDF library is chosen for PDF/A-1a or PDF/A-2a output, with tagged structure, declared language 'sv', embedded fonts and an sRGB output intent. veraPDF runs in CI on golden archive files, as a development-only tool, never a runtime dependency."

### ARC-25 — Delegation for archive decisions

- **Plan now.** JF-15 c and J-26 cover the controller's delegation for RDR-11, -15, -18 and -21.
- **Proposed change.** J-26 and the roles memo: the delegation reference also covers samråd requests, gallringsframställan, gallringsbeslut and the leveransöverenskommelse.

### ARC-26 — Original metadata in the archive extract

- **Obligation.** The stated goal is that a record is preserved unchanged, with the content and metadata it had when created (ARK 92 §2.2, s. 12).
- **Plan now.** Research datasets use day offsets (RDR-18 pt 2). The archive extract's timestamps are unspecified.
- **Proposed change.** RDR-18 pt 8: "The archive extract keeps original timestamps (ISO 8601 with UTC offset) and creation metadata. The day-offset rule applies only to research datasets."

### ARC-27 — Scanned paper (conditional)

- **Obligation.**
  - Scan to PDF/A level b ("ska", ARK 92 §5.3.2, s. 21) at 300 PPI, in colour, sRGB for text documents, with lossless compression (scanning settings, §5.9, s. 25–26).
  - OCR "bör" always be implemented for scanned typewritten documents meant to be read on screen (§5.3.2, s. 21). This is a recommendation, not a requirement.
  - Paper originals may be gallrade only if the system follows ARK 112 and the scan is complete (BG §3, s. 5).
- **Plan now.** No paper route. The guardian path would be new work.
- **Proposed change.** If any paper record enters (for example guardian forms), add a scanning SOP that meets these rules.

---

## Documents to obtain before the archive design is final

All are cited by the four documents but are not in the evidence set.

1. Regionarkivet's **leveransspecifikationer** (ARK 92 fn. 10, 15). Needed for ARC-05.
2. Regionarkivet's pages **"Förstudie"** and **"Leverera digital information"** (ARK 92 §12, s. 56–57).
3. **RS 2022-0863-21**, guidance on electronic signatures (ARK 92 fn. 7). Needed for ARC-12.
4. Regionarkivet's **informationsredovisning template** (RS §2.2, s. 6). Needed for ARC-15.
5. The huvudman authority's **own BG-plan**, if any (for example SLSO's), decided after samråd with Regionarkivet. It "ska … tillämpas i första hand" (BG §1, s. 3). Needed before the map's NOT COVERED rows and the framställan are final (framställan G-13).
6. Region Stockholm's **BG-plans for administrative records and for personalhandlingar** (BG §1, s. 3). Needed for the framställan rows on staff accounts, delegation records, credentials, logs and DSRs (framställan G-04).
7. The current **delegation order** of the archive authority (RS §3, s. 8), and that of the huvudman authority.
8. **KI's dokumenthanteringsplan** (current version), if Q-02 lands on KI.

---

## Verifiering (2026-12-10)

A review found 37 problems in this folder's drafts. Each was checked again against the source text (BG-plan 3.0, ARK 2026/92, ARK 2026/112, RS 2019-0549) and against the repository at commit 1b05725. All 37 are corrected. No repository file was changed.

- **Unique data (BG s. 9; §5.1, s. 6).** The drafts had merged two rules into one optional rule. They now say: raw data that are unique or of value to future research **bevaras**, with a reason (a "ska"); a database of great value **may** be kept longer at the institution, with a reason. BG §5.1 (frist extended after contact with Regionarkivet) is added. Whether the RCT dataset is unique is new samråd question SQ-18 (ARC-11, JF-20). Changed in: map rows 8 and 14, intro and summary; ARC-11; informationsredovisning §4 and §6.
- **People who never join.** Chosen approach: (a), marked [inf]/[bedömning]. Oral-information records, maturity assessments and unused links of people who never join are pre-consent recruitment records, not "Samtycken". Regionarkivet is asked to confirm (SQ-19). The coded "nej" record is kept for the Samtycken frist. Row A no longer promises reasons, since RDR-12 pt 2 stores none.
- **Row M** is limited to the separately exported key file. Gallring of identity data in a dataset kept as unique is no longer offered; it stays open (JF-20 e, SQ-18).
- **Conditions in the source that the drafts dropped** are restored, and the inferences built on them are now marked:
  - the Protokoll row (s. 11), now in SQ-08 and map row 1;
  - the Samtycken remark (s. 12);
  - "Dokumentation av bevarande och gallring av forskningsregister" (s. 12);
  - the BG §1 limit on shorter frister, which BG states only for authority-specific plans;
  - archive responsibility "i regel" (BG §5);
  - ARK 92's "bör" and recommendations: level a, sRGB, URLs, OCR, page numbers, form documentation;
  - the conditional "bör" on signature validation (§3.1);
  - the web-archiving duty (§7, s. 31);
  - the split between §3.2 s. 14 (advanced signatures: no change or conversion) and s. 15 (signed records to keep: PDF/A). Question SQ-20 is added.
- **Facts and claims now marked or rewritten:**
  - how Klara is bound (now [inf]; JF-17 g);
  - G0 samråd timing (now a recommendation; G3 is the hard limit);
  - registration of EPM decisions, DSRs, retention decisions and the allocation list (now [inf], with RS §2.6 conditions);
  - "10 år" in the consent texts as binding (now [inf]; JF-20 b);
  - unknown-sender SMS (may be Korrespondens; SQ-06);
  - samråd §8 (the legal opinion is not yet commissioned);
  - samråd §5.6 (no file-level encryption, but storage protected under RS §2.4).
- **Missing plans.** Added to "Documents to obtain" and to framställan G-13/G-04: the huvudman authority's own BG-plan and the personalhandlingar plan.
- **Repository facts:**
  - where "CSV/JSON" appears (REQ-DAT-012 says only "open formats");
  - BG v2.0 is cited by the system description, not by the G0 pack;
  - the three Region documents are only listed in the evidence README;
  - the source-defect rows for the RS dnr and PDF/A-1b;
  - system description v1.0 is a draft and v2.0 is planned; there is one ADR;
  - the plan v0.4 is commit 1b05725.
- **Terminology and form:**
  - "inklusion" replaces "behörighet";
  - "registerutdrag enligt art. 15" is now distinct from "utdrag ur registret över allmänna handlingar";
  - the anglicisms in row C are replaced;
  - draft participant text now carries [PLATSHÅLLARE];
  - items.json: gov-bg-36 is now "får", and gov-bg-42, -46 and -52 now read their remarks as conditions or inferences.

The Swedish drafts are now version 0.2.
