# Traceability matrix — Afa Dnr 20260248 study system

**Version:** 0.2 (DRAFT — planning in progress)
**Date:** 2026-12-09
**Owner:** platform operator (maintained by Claude Code sessions; approved by the PI)
**Binds to:** `implementation-plan.md` v0.3, `regulatory-decision-records.md` v0.2, `intended-purpose-statement.md` v0.1, `adr/2026-12-10-study-system-architecture.md`
**Status of this draft:** §2–§5 complete as drafts. Re-based on 2026-12-10 for the separate study system (ADR). Test paths refer to the study-system repository layout (plan §7.3).

---

## 1. How to read and maintain this matrix

The chain runs **source → constraint → requirement → decision → work package → verification**:

```
SRC-…  (what the application, ethics decision, law or guidance says)
  └─ RC-…   (the regulatory constraint it imposes on the system)
       └─ REQ-<AREA>-nnn  (what the system shall do)
            ├─ RDR-nn     (the recorded regulatory decision, where judgement was needed)
            ├─ WPnn       (the work package that implements it)
            └─ Verification: T:<test file> | I:<inspected doc> | D:<UAT script> | A:<analysis>
BL-nn  (defect in the donor code) ── prevented by REQ-…; that REQ's regression test carries the BL ID
```

Rules, enforced in CI by `tests/docs/study-traceability.test.ts` (WP00):

1. Every `REQ-` row names at least one `SRC-`, `RC-`, `BL-` (do-not-repeat) or `Q-` (sponsor decision) reference, and exactly one primary WP. That WP lists the REQ under **Traces:** in implementation-plan §11.
2. A row may be set to `implemented` only when every `T:` file it names exists and contains a test whose title includes the REQ ID.
3. A row may be set to `verified` only when its `D:`/`I:` evidence is recorded in `progress.md` with a date and the name of the person who checked it.
4. Every `RDR-` ID cited exists in `regulatory-decision-records.md` with status `approved` before the REQ that depends on it is `implemented`.
5. IDs are never reused or renumbered. A withdrawn requirement keeps its row with status `withdrawn` and a reason.

Status values: `planned` → `in-progress` → `implemented` → `verified`; or `withdrawn`, `n/a`.

ID prefixes are unique to this study so that they cannot collide with other documents, such as journalsystem's `R1–R12` or the DPIA's `R1–R23`. The prefixes are: `SRC-`, `RC-`, `REQ-`, `RDR-`, `BL-`, `RSK-`, `WP`, `G`, `Q-`.

## 2. Source register (SRC)

Verification status codes: **VER** = checked against the primary text; **EXT** = taken from a secondary source or search-engine extract during planning (2026-12-09) — the primary text (riksdagen.se, lagen.nu, eur-lex.europa.eu, health.ec.europa.eu) was not reachable from the planning session and **must be checked before the source is cited in an ethics application, DPIA or contract** (task WP19-T01); **INT** = internal document in this repository or in `mammaspappa/journalsystem`; **PEND** = document does not exist yet.

### 2.1 Study sources

The application and the study-design figure are in `evidence/source-documents/`, with SHA-256 hashes in its README. Page numbers refer to the application's footer ("N av 12").

| ID | Source | Locator | Status |
|---|---|---|---|
| SRC-APP-01 | Afa application Dnr 20260248 — "Samtliga delstudier i projektet kommer att genomgå etikprövning via Etikprövningsmyndigheten innan de påbörjas." | p.1, Etiska överväganden | INT |
| SRC-APP-02 | "Deltagande är helt frivilligt och baseras på informerat samtycke efter skriftlig och muntlig information. Deltagaren har när som helst rätt att avbryta sitt deltagande utan att ange skäl." | p.1 | INT |
| SRC-APP-03 | "Vi garanterar att inga individuella data eller svar kommuniceras till deltagarnas arbetsgivare eller fackliga företrädare, endast aggregerade resultat på gruppnivå samt avidentifierade citat …" | p.1 | INT |
| SRC-APP-04 | "… kortfattade, validerade självskattningsformulär." | p.1 | INT |
| SRC-APP-05 | "… stor vikt vid att interventionen är icke-stigmatiserande och motiverande." | p.1 | INT |
| SRC-APP-06 | "En kliniker övervakar löpande deltagarnas data och det finns en fastställd rutin för att fånga upp och hänvisa deltagare som uppvisar tecken på allvarlig psykisk försämring till ordinarie vård eller företagshälsovård." | p.1 | INT |
| SRC-APP-07 | "… unika, krypterade länkar (tokens) … tröskelfri användning ("no login") … GDPR och data lagras på säkra servrar inom EU." | p.1 | INT |
| SRC-APP-08 | "Har etikprövning genomförts? Kommer prövas" | p.2 | INT |
| SRC-APP-09 | Gender perspective: both men and women included; sex-specific analyses; results presented by sex. | p.2 | INT |
| SRC-APP-10 | Aim: SMS-based intervention for young employees (16–25 år) in retail. | p.3 Syfte | INT |
| SRC-APP-11 | Pilot n=20 (technical testing, user experience); RCT n=160 randomised to a 4-week SMS intervention or wait-list; self-report at start, after intervention and follow-up up to 12 months; qualitative interviews. | p.3 Genomförande | INT |
| SRC-APP-12 | Research questions incl. desirability/usability of login-free automated SMS; persistence at 3, 6, 12 months. | p.4 | INT |
| SRC-APP-13 | Hypothesis: high feasibility and adherence "(definierat som >70 % genomförda moduler/svar)". | p.4 | INT |
| SRC-APP-14 | Three daily focus areas: 1. Återhämtning (short activities lowering activation); 2. Sömn ("kärnprinciper från KBT-I"); 3. Personligt mål ("Ett självvalt beteende utifrån en lista med rekommenderade aktiviteter"). | p.5 Metod | INT |
| SRC-APP-15 | "Deltagarna får dagliga SMS-påminnelser med unika länkar för registrering, och en kliniker ger personlig feedback via SMS två gånger i veckan … i övrigt är systemet automatiserat." | p.5 | INT |
| SRC-APP-16 | "… innehåll, tonläge och tidsintervaller att samskapas med representanter från målgruppen." | p.5 | INT |
| SRC-APP-17 | Phase 1: focus group, then pilot ≈20 "för att verifiera den tekniska stabiliteten och utvärdera användarupplevelsen"; ongoing qualitative interviews. | p.5 Fas 1 | INT |
| SRC-APP-18 | Phase 2: RCT, 160 participants randomised to the 4-week SMS intervention or wait-list; "Väntelistan … får tillgång till insatsen efter avslutad huvudmätning." | p.5 Fas 2 | INT |
| SRC-APP-19 | Power: d=0.50, α=0.05, power 80 %; ~20 % margin for missing data. | p.5 | INT |
| SRC-APP-20 | Recruitment via industry channels and social partners; Phase 2 adds targeted social-media advertising to 16–25-year-olds. | p.6 Rekrytering | INT |
| SRC-APP-21 | Data collection at start, 4 weeks, 3, 6, 12 months. Primary: recovery behaviours "som registreras via SMS-plattformen" + ISI. Secondary: perceived stress, turnover intention, sickness absence. LMM, ITT. Post-RCT interviews. | p.6 Datainsamling | INT |
| SRC-APP-22 | "Interna tester har verifierat stabiliteten i den valda SMS-interventionen utan krav på inloggning." | p.6 | INT |
| SRC-APP-23 | System developed with the care provider Klara Psykiatri; "färdig och säker it-infrastruktur för att skicka SMS och hantera svar". | p.8 | INT |
| SRC-APP-24 | After the project the platform is maintained with Klara Psykiatri; "Klara Psykiatri ansvarar för att SMS-systemet hålls uppdaterat och följer gällande krav på datasäkerhet." | p.8–9 | INT |
| SRC-APP-25 | Budget: three ethics applications; SMS traffic 5 000 / 15 000 / 5 000 kr (years 1–3). | p.9–10 | INT |
| SRC-APP-26 | Reference group of union and employer representatives reviews intervention content. | p.7 | INT |
| SRC-FLOW-01 | Studiedesign RCT.pdf: population → randomisation → daily checklist intervention / wait-list control → follow-up up to 12 months (sickness absence, sustained behaviour change). | 1 page | INT |
| SRC-ETH-01 | Ethics decision for sub-study 1 (scope per Q-01) | EPM Dnr TBD | PEND |
| SRC-ETH-02 | Ethics decision for sub-study 2 | EPM Dnr TBD | PEND |
| SRC-ETH-03 | Ethics decision for sub-study 3 | EPM Dnr TBD | PEND |
| SRC-PROT-01 | Approved study protocol / research plan (forskningsplan), with version | TBD | PEND |
| SRC-FPI-01 | Approved participant information and consent texts (forskningspersonsinformation), with version | TBD | PEND |
| SRC-REG-01 | Trial registration record (registry + ID) | TBD | PEND |

### 2.2 Legal and guidance sources

| ID | Source | Provisions relied on | Status |
|---|---|---|---|
| SRC-LAW-01 | Lag (2003:460) om etikprövning av forskning som avser människor; amended by SFS 2026:1229 (in force 2027-07-01) | 3–4 §§ (scope; 4 § p.2 psychological intervention), 6 § (approval), 16 § (information), 17 § (consent, documented), 18 § (15–17-year-olds), 19 § (withdrawal; earlier data may be used); new 6 a §; transitional provisions of SFS 2026:1229 (which wording applies to which consents; to be verified by G2) | EXT |
| SRC-LAW-02 | Regulation (EU) 2016/679 (GDPR) | Art. 5, 6(1)(e), 6(3), 9(2)(j), 12–14, 15, 17(3)(b), 17(3)(d), 20, 21, 25, 26, 28, 30, 32–36, 38–39, 89 | EXT |
| SRC-LAW-03 | Dataskyddslagen (2018:218) | 1 kap. 7 § (TF and OSL take precedence); 3 kap. 6 § (archiving); no separate research paragraph | EXT |
| SRC-LAW-04 | Offentlighets- och sekretesslagen (2009:400) | 24 kap. 8 § (research secrecy) | EXT |
| SRC-LAW-05 | Arkivlagen (1990:782); Region Stockholm BG-plan Forskningsverksamhet v2.0 | No gallring without decision; forskningshuvudman responsible for archiving | EXT |
| SRC-LAW-06 | Lag (2018:1937) om tillgänglighet till digital offentlig service | Scope, WCAG 2.1 AA via EN 301 549, accessibility statement | EXT |
| SRC-LAW-07 | Patientdatalagen (2008:355) | 3 kap. 1 § (journal "vid vård av patienter"), 3 kap. 3 § | EXT |
| SRC-LAW-08 | Regulation (EU) 2017/745 (MDR) | Art. 2(1), 2(12), 2(45), 62, 82; Recital 19 | EXT |
| SRC-LAW-09 | Lag (2021:600) med kompletterande bestämmelser till EU:s förordning om medicintekniska produkter; HSLF-FS 2021:32 | Tillstånd for Art. 82 investigations (since 2024-05-26) | EXT |
| SRC-LAW-10 | Regulation (EU) 2024/1689 (AI Act) and the Digital Omnibus on AI | Art. 2(6), 4, 50 | EXT |
| SRC-LAW-11 | HSLF-FS 2016:40 | Access control, logging, logguppföljning (applies where journal data are processed) | INT (`docs/regulatory/regelverk.md`) |
| SRC-LAW-12 | Lag (2022:482) om elektronisk kommunikation | Traffic-data retention at 46elks | INT (`docs/regulatory/dpia.md` R13) |
| SRC-LAW-13 | Cybersäkerhetslagen (2025:1506), implementing NIS2 (EU) 2022/2555 | Scope (in-scope entities), supply-chain security, incident notification; in force 2026-01-15 | EXT |
| SRC-LAW-14 | Regulation (EU) 2022/2065 (Digital Services Act) | Art. 26(3) (no ads based on profiling with special-category data), Art. 28(2) (no profiling ads to known minors); platform obligations that limit available targeting | EXT |
| SRC-LAW-15 | Lag (2016:1145) om offentlig upphandling (LOU) | Procurement route for processor and hosting; R&D service exemption | EXT |
| SRC-LAW-16 | Socialtjänstlagen (2025:400) | 19 kap. 1 § (orosanmälan, duty to report concern about a child) | EXT |
| SRC-LAW-17 | Offentlighets- och sekretesslagen (2009:400) | 10 kap. 2 a § (disclosure to a party that technically processes or stores data for the authority); 12 kap. 2 § (disclosure with the individual's consent) | EXT |
| SRC-LAW-18 | Lag (2020:914) om tystnadsplikt vid utkontraktering av teknisk bearbetning eller lagring av uppgifter | Confidentiality duty of the outsourcing provider | EXT |
| SRC-LAW-19 | Tryckfrihetsförordningen (1949:105) | 2 kap. (allmänna handlingar, right of access) | EXT |
| SRC-GUIDE-01 | MDCG 2019-11 rev.1 (June 2025) | Qualification decision steps ("action on data different from storage, archival, communication or simple search") | EXT |
| SRC-GUIDE-02 | Läkemedelsverket reply to the platform's guidance request (Rikard Owenius) | "enbart samlar in och visar individuella svar … utan att på något sätt behandla denna data … avgörande omständighet"; #3 context can qualify a data-collection tool; #6 follow lifecycle/risk standards anyway | INT (`journalsystem/docs/läkemedelsverket-correspondance.md`; copy to egenvard in WP19) |
| SRC-GUIDE-03 | Etikprövningsmyndigheten FAQ and guidance | Electronic consent accepted if right person is confirmed; minors 15–17; ändringsansökan is the forskningshuvudman's assessment (no förhandsbesked) | EXT |
| SRC-GUIDE-04 | IMY list under Art. 35(4) | ≥2 of 9 criteria → DPIA; vulnerable = "barn, anställda, … patienter" | EXT |
| SRC-GUIDE-05 | CONSORT 2025 (BMJ 2025;389:e081123) | Items 2, 3, 10, 17a, 17b, 18, 19, 24a | EXT |
| SRC-GUIDE-06 | CONSORT-EHEALTH v1.6.1 | 5-iii (version of the application; changes), 6a-ii (how use was measured) | EXT |
| SRC-GUIDE-07 | SPIRIT 2025 | Items 2, 22, 26, 31 | EXT |
| SRC-GUIDE-08 | ICMJE trial registration policy; WHO TRDS v1.3.1 | Registration at or before first consent | EXT |
| SRC-GUIDE-09 | EDPB Guidelines 1/2026 on scientific research (consultation draft) | Controller allocation, research purpose | EXT |
| SRC-GUIDE-10 | MDCG 2023-1 (health institution exemption, Art. 5(5) MDR) | Conditions for in-house manufacture; transfer to another legal entity ends the exemption | EXT |
| SRC-GUIDE-11 | CJEU C-210/16 *Wirtschaftsakademie*, C-40/17 *Fashion ID* (joint controllership for page insights and pixels); C-184/20 and C-427/24 as cited in the review | Joint-controllership assessment before any ad-platform audience tool or pixel is used | EXT |

### 2.3 Internal regulatory baseline

The SRC-EGV sources are Egenvård's and journalsystem's documents. The study system adopts them as its donor baseline. They are cited for the principles they establish, not because the study runs on those systems.

| ID | Source | Status |
|---|---|---|
| SRC-EGV-01 | `CLAUDE.md` — "The load-bearing constraint" and "Things that look like ordinary feature requests but threaten the MDR position" | INT |
| SRC-EGV-02 | `docs/regulatory/intended-use-declaration.md` v2.2 (sections cited by name) | INT |
| SRC-EGV-03 | `docs/regulatory/ai-suggestion-feature-mdr-analysis.md` v1.1 | INT |
| SRC-EGV-04 | `docs/regulatory/materialguide-sv.md` v1.1, `materialguide-ai.md` v1.0 | INT |
| SRC-EGV-05 | `docs/regulatory/dpia.md` v2.4 | INT |
| SRC-EGV-06 | `docs/regulatory/article-30-records.md` v2.1 | INT |
| SRC-EGV-07 | `docs/regulatory/data-processing-agreement.md` v1.2 | INT |
| SRC-EGV-08 | `docs/regulatory/terms-of-service.md` v2.1 | INT |
| SRC-EGV-09 | `journalsystem/docs/andringsstyrning.md`, `software-lifecycle.md`, `risk-form-scoring.md` (process precedents) | INT |
| SRC-SC-01 | Study system `intended-purpose-statement.md` (draft v0.1; approved before G2) | INT (draft) |
| SRC-SC-02 | `adr/2026-12-10-study-system-architecture.md` (owner decision 2026-12-10) | INT |

## 3. Regulatory constraint register (RC)

Every requirement in §4 that touches one of these constraints names it. A change that would weaken a constraint needs an RDR first (see `regulatory-decision-records.md`, "How to add an RDR").

| ID | Constraint | Sources |
|---|---|---|
| RC-01 | The study system's intended purpose is delivery, storage and audit of study data (its own intended-purpose statement). No feature may give it a function of diagnosis, prevention, monitoring, prediction, prognosis, treatment or alleviation. Egenvård's boundary rules (RC-02 … RC-12) are adopted by reference. | SRC-SC-01; SRC-EGV-02 §Intended Purpose (adopted); SRC-LAW-08 Art. 2(1); SRC-GUIDE-01 |
| RC-02 | No participant-facing aggregation of the participant's own responses (sums, averages, trends, streaks, progress bars, "how you're doing"). Factual position text ("Dag 5 av 28", "Fråga 3 av 7") is allowed. | SRC-EGV-01; SRC-EGV-02 §Veckoöversikt 1, 3 |
| RC-03 | No automated alerts, reminders or recommendations based on participant interactions, response values or unanswered materials — except where an approved RDR scopes a non-clinical, content-free exception and IUD v2.3 records it. | SRC-EGV-02 §Clinical Responsibility, §Unanswered Material Reporting |
| RC-04 | No computed scoring with clinical interpretation. Mechanical summation only; never shown to participants; study instruments are stored raw and analysed offline. | SRC-EGV-02 §Subscale Scoring; SRC-GUIDE-02 |
| RC-05 | Branching only on pedagogical or preference fields, never on symptom, score or risk answers. | SRC-EGV-04 §3 |
| RC-06 | AI drafting only within the scoped Veckoöversikt pattern; never over journal content. For this study: disabled (RDR-07). | SRC-EGV-01; SRC-EGV-02 §AI-assisted drafting; SRC-EGV-03 |
| RC-07 | Every clinician-authored message is a deliberate click-to-send by a named clinician; never scheduled, batched or rule-triggered. | SRC-EGV-02 §Veckoöversikt 4 |
| RC-08 | Participant-facing terminology: "utbildningsmaterial"/"egenvårdsmaterial"/study-neutral words; never "behandling", "terapi", "diagnos". | SRC-EGV-02 Commitment #1; SRC-EGV-08 §3.4; SRC-EGV-04 §1 |
| RC-09 | No therapeutic or efficacy claims in participant copy, SMS, UI, code comments, commits, PRs, changelog or marketing. | SRC-EGV-01 |
| RC-10 | SMS bodies carry neutral text and a link only; sender name and link host must not reveal health, therapy, employer or sector context. | SRC-EGV-08 §10.2; SRC-EGV-07 §4.2.4; SRC-EGV-05 R3, R13 |
| RC-11 | Journal content is opaque: never parsed, scored, summarised, exported to analysis or fed to AI. | SRC-EGV-01; SRC-EGV-02 Commitment #14 |
| RC-12 | Every new feature gets a documented MDR qualification assessment (an MDCG walk in the intended-purpose statement) before it is enabled. | SRC-SC-01; SRC-EGV-02 Commitment #12 (adopted); SRC-EGV-08 §3.5 |
| RC-13 | The intervention's intended purpose and MDR qualification are the sponsor's; the platform takes no position and must not inherit it. | SRC-EGV-02 §Research Instrument Framing |
| RC-14 | No participant is onboarded for a sub-study before its ethics approval is in force. | SRC-APP-01; SRC-LAW-01 6 §; SRC-EGV-07 §3.11 |
| RC-15 | Research consent is informed (16 §), voluntary, explicit, specific and documented (17 §); it can be withdrawn at any time with immediate effect without reasons; data collected before withdrawal may be used (19 §). | SRC-LAW-01; SRC-APP-02 |
| RC-16 | A 15–17-year-old who understands what the research means consents alone; otherwise the guardians are informed and consent. The approved ethics decision governs. | SRC-LAW-01 18 §; SRC-GUIDE-03 |
| RC-17 | GDPR basis for a public-authority research controller is Art. 6(1)(e) + 9(2)(j) + 89(1); research consent is an ethical requirement, not the GDPR basis. | SRC-LAW-02; SRC-GUIDE-04 |
| RC-18 | A study DPIA by the controller is required before the first participant. | SRC-GUIDE-04; SRC-LAW-02 Art. 35 |
| RC-19 | Study records are the controller's allmänna handlingar: no gallring without a decision; archive handover to the forskningshuvudman; OSL 24:8 applies. | SRC-LAW-04; SRC-LAW-05 |
| RC-20 | No individual-level data to employers or union representatives; group-level results only, produced offline by researchers. | SRC-APP-03 |
| RC-21 | Participant-facing pages meet WCAG 2.1 AA (EN 301 549) and the controller publishes an accessibility statement. | SRC-LAW-06 |
| RC-22 | Every access to participant data is audit-logged per participant; logs are immutable, reviewed and retained per the controller's rules. | SRC-EGV-01; SRC-LAW-11; SRC-EGV-05 |
| RC-23 | The RCT is registered in a public registry before the first RCT consent. | SRC-GUIDE-08 |
| RC-24 | Allocation concealment, record of what each participant received (content versions), and a dated change log are kept for CONSORT/SPIRIT reporting. | SRC-GUIDE-05, -06, -07 |
| RC-25 | Data are processed in the EU by named sub-processors under Art. 28 agreements. | SRC-APP-07; SRC-LAW-02 Art. 28; SRC-EGV-07 §7 |
| RC-26 | Every change to participant-facing content, timing, measures, eligibility or data flow after approval gets a recorded "ändringsansökan needed?" assessment by the forskningshuvudman. | SRC-GUIDE-03 |
| RC-27 | If the sponsor qualifies the intervention as MDSW, the study is a clinical investigation (MDR Art. 82; lag 2021:600 tillstånd) — **stop condition** for this plan (see RDR-01). | SRC-LAW-08; SRC-LAW-09 |
| RC-28 | If any AI is used with study data: AI Act Art. 50 transparency and provenance; the Art. 2(6) research exemption is assumed not to apply. | SRC-LAW-10 |

## 4. Requirements (REQ)

Each requirement uses "shall". **Verification** names the planned evidence:

- `T:` an automated test. Its title must contain the REQ ID.
- `I:` inspection of a named document.
- `D:` a UAT or demonstration script in `validation/`.
- `A:` an analysis document.

Test paths assume the architecture in `docs/adr/2026-12-09-afa-study-architecture.md`. If a WP lands code elsewhere, update the path in the same PR. All rows start as `planned`.

### 4.1 GOV — governance gates

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-GOV-001 | The system shall refuse to create a prospect, consent invitation, research consent, study participant or participant-directed SMS for a sub-study unless that sub-study is open for enrolment and has an ethics approval that is entered, PI-verified and covers the protocol version and information texts in use. | SRC-APP-01, SRC-LAW-01 / RC-14 | RDR-12 | WP07 | T:tests/study/gates.test.ts | planned |
| REQ-GOV-002 | The RCT sub-study shall not open for enrolment without a recorded trial-registry ID, and every RCT research consent shall store that ID. | SRC-GUIDE-08 / RC-23 | RDR-12 | WP07 | T:tests/study/gates.test.ts | planned |
| REQ-GOV-003 | An ethics approval record shall hold: EPM Dnr; decision date; kind (original/amendment); law version (before/after SFS 2026:1229); covered protocol, text and release IDs; SHA-256 of the decision document; SHA-256 of the signed sponsor MDR memo; and the minors' consent rule. One study member enters it and the PI verifies it. | SRC-LAW-01 / RC-14, RC-16, RC-27 | RDR-01, RDR-13 | WP07 | T:tests/study/ethics-approval.test.ts | planned |
| REQ-GOV-004 | Opening a sub-study for enrolment shall require two distinct study members (PI and data manager). | RC-14 | RDR-12 | WP07 | T:tests/study/gates.test.ts | planned |
| REQ-GOV-005 | A content release or protocol version flagged "ändringsansökan krävs" shall not be activatable until an amendment approval that covers it is verified. | SRC-GUIDE-03 / RC-26 | — | WP07 | T:tests/study/gates.test.ts | planned |
| REQ-GOV-006 | Every change from G2 onwards that meets a Kritisk-Studie trigger shall carry a CHG record with the PI's written "ändringsansökan behövs? ja/nej + skäl", referenced in the PR. | SRC-GUIDE-03 / RC-26 | — | WP00 | I:docs/changes/CHG-template.md; I:.github/pull_request_template.md | implemented |
| REQ-GOV-007 | The sponsor's MDR qualification memo shall be signed before G2. A "MDSW" conclusion shall stop study-feature merges until re-baselined. | SRC-LAW-08, SRC-LAW-09 / RC-13, RC-27 | RDR-01 | WP19 | I:signed memo; T:tests/docs/study-traceability.test.ts | planned |
| REQ-GOV-008 | Participant data shall exist only in production. Dev and staging hold synthetic data only, and a fake-clock offset shall be refused at startup in production. | RC-25 | RDR-02 | WP05 | T:tests/ops/env-guards.test.ts | planned |
| REQ-GOV-009 | The study system shall have its own intended-purpose statement, approved before G2, with an MDCG walk per function and the honest limit stated. | SRC-SC-01 / RC-01, RC-13 | RDR-02 | WP19 | I:intended-purpose-statement.md | planned |
| REQ-GOV-010 | Every system description submitted to the ethics review shall state that the system is new and reuses journalsystem components, and use accurate wording (no "krypterade länkar", no "anonym"). The PI decides on informing Afa. | SRC-APP-22, SRC-APP-23 / RC-14, RC-26 | RDR-22 | WP19 | I:system-description/v1.0.md | planned |

### 4.2 STU — study configuration and team

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-STU-001 | The system shall model Study, SubStudy (focus_group, pilot, rct), Arm and ProtocolVersion. The protocol version carries a typed, validated ProtocolConfig (schedule offsets, windows, send window, quiet hours, feedback calendar, re-send rules, token validity, checklist reference-day rule) that is frozen with the release. | SRC-APP-11, SRC-APP-18 / RC-24 | RDR-03 | WP07 | T:tests/study/protocol-config.test.ts | planned |
| REQ-STU-002 | A StudyMember record shall hold role, validFrom/validTo, appointedBy and delegations (maturity assessment, eligibility, feedback.send with recorded legitimation). Membership shall end when the account is deactivated. | SRC-APP-06 / RC-22 | RDR-13 | WP06 | T:tests/study/membership.test.ts | planned |
| REQ-STU-003 | Every study route shall enforce the capability matrix server-side, for the roles pi, study_clinician, research_coordinator, data_manager, randomisation_custodian, statistician, monitor and operator. | RC-20, RC-22 | RDR-02 | WP06 | T:tests/study/capabilities.test.ts (table-driven) | planned |
| REQ-STU-004 | The study system shall contain no function outside the study scope (no journal, meetings, branching, AI, progress displays, Patientregistret or integration APIs). | RC-01 … RC-11 | RDR-02 | WP06 | T:tests/study/route-inventory.test.ts; T:tests/study/boundary-invariants.test.ts (dependency deny-list) | planned |

### 4.3 ENR — recruitment and enrolment

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-ENR-001 | In the pilot, prospects shall be entered by staff only; no public endpoint shall accept registrations. | SRC-APP-20 | RDR-12 | WP08 | T:tests/study/enrolment.test.ts | planned |
| REQ-ENR-002 | The RCT interest page shall be static, carry no third-party scripts or non-essential cookies, show an Art. 13 notice stating 6(1)(e)+9(2)(j)+89(1), record a coarse channel code, send no SMS, and apply abuse controls (honeypot, minimum fill time, Postgres-backed rate limit, +46 7x only, phone-hash dedupe). | SRC-APP-20, SRC-LAW-02 / RC-17, RC-25 | RDR-12 | WP08 | T:tests/e2e/interest-page.spec.ts; T:tests/study/interest-abuse.test.ts | planned |
| REQ-ENR-003 | Before consent, the system shall store only first name, mobile number, encrypted date of birth, "works in retail" and channel code. It shall store no health data. | SRC-LAW-02 Art. 5(1)(c) / RC-15 | RDR-12 | WP08 | T:tests/study/enrolment.test.ts | planned |
| REQ-ENR-004 | An oral-information record shall store who informed, when, and which script and text versions were used. The acute-risk exclusion shall be stored only as include/exclude. | SRC-APP-02 / RC-15 | RDR-12, RDR-10 | WP08 | T:tests/study/enrolment.test.ts | planned |
| REQ-ENR-005 | Identifying data of prospects who do not enrol shall be removed only through a recorded retention decision. Coded CONSORT counts shall be kept. | SRC-LAW-05 / RC-19 | RDR-18 | WP08 | T:tests/study/retention-decision.test.ts | planned |
| REQ-ENR-006 | A pilot participant's phone hash shall block an RCT consent invitation. | SRC-APP-11 | RDR-14 | WP08 | T:tests/study/enrolment.test.ts | planned |

### 4.4 CON — information and consent (incl. minors)

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-CON-001 | Information texts shall be immutable versions, each with SHA-256, linked to an ethics approval, with an adult and a youth variant, each as a layered summary plus full text. | SRC-LAW-01 16 § / RC-15 | RDR-12 | WP08 | T:tests/study/information-text.test.ts | planned |
| REQ-CON-002 | Research consent shall be append-only, enforced by a database trigger. It shall be captured with an explicit tick per scope plus an affirmative act. Refusals shall be recorded too. | SRC-LAW-01 17 § / RC-15 | RDR-12 | WP08 | T:tests/integration/research-consent.test.ts | planned |
| REQ-CON-003 | The consent link shall be single-use, valid for 7 days, sent to the number that was called, and shall record the identity method. | SRC-GUIDE-03 / RC-15 | RDR-12 | WP08 | T:tests/study/consent-link.test.ts | planned |
| REQ-CON-004 | The recipient (Patient) and StudyParticipant rows shall be created in the consent transaction. No participant row shall exist without consent. | RC-15 | RDR-12 | WP08 | T:tests/integration/research-consent.test.ts | planned |
| REQ-CON-005 | After consenting, the participant shall have access to the exact information and consent texts they agreed to. | SRC-LAW-01 17 § / RC-15 | RDR-12 | WP08 | T:tests/e2e/consent.spec.ts | planned |
| REQ-CON-006 | Research consent shall not be modelled as the GDPR legal basis. Study.gdprBasis shall record 6(1)(e)+9(2)(j)+89(1). | SRC-LAW-02 / RC-17 | RDR-12 | WP08 | T:tests/study/consent-model.test.ts; I:privacy notices | planned |
| REQ-CON-007 | Age shall be computed from date of birth at consent. A person under 16 or aged 26 or over shall be blocked. | SRC-APP-10 / RC-16 | RDR-13 | WP08 | T:tests/study/age.test.ts | planned |
| REQ-CON-008 | A 16–17-year-old's consent shall require a maturity assessment by a member holding that delegation. A person assessed as not mature shall be excluded, unless the approval's minors' rule is `guardian_path`. | SRC-LAW-01 18 § / RC-16 | RDR-13 | WP08 | T:tests/study/minors.test.ts | planned |
| REQ-CON-009 | Minor status shall be recomputed daily from date of birth. | RC-16 | RDR-13 | WP08 | T:tests/study/minors.test.ts | planned |

### 4.5 ELG — eligibility

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-ELG-001 | Eligibility shall be decided per protocol criterion by a delegated clinician or the PI, with a reason code. The system shall never compute a verdict. | RC-04 | RDR-08, RDR-12 | WP08 | T:tests/study/eligibility.test.ts | planned |
| REQ-ELG-002 | If the protocol has an instrument cut-off as an inclusion criterion, the eligibility reviewer alone shall see a bare mechanical sum from the single scoring module, with no label and no comparison to the cut-off. | SRC-GUIDE-02 / RC-04 | RDR-08 | WP13 | T:tests/study/eligibility-sum.test.ts | planned |
| REQ-ELG-003 | Exclusions shall carry mandatory reason codes for the CONSORT flow. | SRC-GUIDE-05 / RC-24 | RDR-18 | WP08 | T:tests/study/eligibility.test.ts | planned |

### 4.6 RND — randomisation

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-RND-001 | An independently generated allocation list shall be imported with hash verification and a balance report. The hash shall be recorded. | SRC-GUIDE-05 17a/17b / RC-24 | RDR-14 | WP14 | T:tests/study/allocation-import.test.ts | planned |
| REQ-RND-002 | Arm codes shall be stored in `alloc.slot`, owned by the NOLOGIN `alloc_owner`. No app role shall hold SELECT on it; the only path to an arm shall be `alloc.assign()`. There shall be no separate randomisation key. | SRC-GUIDE-05 18 / RC-24 | RDR-14 | WP14 | T:tests/db/allocation-grants.test.ts | planned |
| REQ-RND-003 | Allocation shall execute inside the eligibility-confirmation transaction. It takes the lowest unused slot in the stratum and writes an append-only allocation row (slot, arm, stratum, list hash, protocol version, app SHA). It shall fail closed if the stratum is exhausted. | SRC-GUIDE-05 18, 19 / RC-24 | RDR-14 | WP14 | T:tests/integration/allocation.test.ts | planned |
| REQ-RND-004 | No API or UI shall return unused slots or their arms. Used slots shall be immutable. There shall be no re-randomisation. | SRC-GUIDE-05 19 / RC-24 | RDR-14 | WP14 | T:tests/integration/allocation.test.ts | planned |
| REQ-RND-005 | Activating the list shall require two people, after a staging OQ with at least 10,000 simulated allocations, a concurrency test and a leakage test. | RC-24 | RDR-14 | WP14 | D:validation/oq-randomisation.md | planned |
| REQ-RND-006 | The system shall produce a slot-vs-allocation reconciliation report for the statistician, monthly and at each lock. | RC-24 | RDR-14 | WP14 | T:tests/study/allocation-reconcile.test.ts | planned |
| REQ-RND-007 | The pilot sub-study shall have one arm and no allocation. | SRC-APP-11 | RDR-14 | WP07 | T:tests/study/protocol-config.test.ts | planned |
| REQ-RND-008 | Strata shall come only from non-health variables (self-reported gender; optionally an age band from the date of birth). `alloc.assign()` shall depend on no answer column except the demographics form's gender item. | SRC-GUIDE-05 17a / RC-01, RC-24 | RDR-14 | WP14 | T:tests/db/allocation-depend.test.ts | planned |

### 4.7 SCH — scheduling and dispatch

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-SCH-001 | A participant's delivery plan shall be materialised in full at activation, in one transaction, with one audit row listing the schedule IDs. | SRC-APP-15 / RC-03 | RDR-03 | WP09 | T:tests/integration/plan-activation.test.ts | planned |
| REQ-SCH-002 | No code path shall create, cancel or change a schedule because of a response, a non-response or an interaction. | RC-03 | RDR-03 | WP09 | T:tests/study/boundary-invariants.test.ts; T:tests/integration/plan-activation.test.ts | planned |
| REQ-SCH-003 | Local send times shall be computed with IANA rules for Europe/Stockholm, and a DST test shall cover every transition date 2027–2029. | SRC-APP-15 | RDR-03 | WP09 | T:tests/study/schedule-time.test.ts | planned |
| REQ-SCH-004 | Due outbox rows shall be claimed atomically (SKIP LOCKED with a lease) by a single leader holding an advisory lock, with UNIQUE (participant, purpose, study_day/timepoint) (I-06). | BL-12 | RDR-03 | WP03 | T:tests/integration/dispatch-claim.test.ts | planned |
| REQ-SCH-005 | Dispatch shall be at-most-once. A row left in `sending` without a provider ID becomes `failed_unknown` plus a deviation. A row with a provider ID is reconciled against the provider. There shall be no blind resend. | BL-12 | RDR-03 | WP03 | T:tests/integration/dispatch-claim.test.ts | planned |
| REQ-SCH-006 | The send window and quiet hours shall apply to every purpose, including retries, recovery and manual re-sends. A row past its `notAfter` becomes `missed_window` with a deviation, and there is no catch-up. | SRC-APP-14 | RDR-03 | WP03 | T:tests/sms/quiet-hours.test.ts | planned |
| REQ-SCH-007 | Before every send, the dispatcher shall re-check phase, withdrawal, scope and sub-study status. | BL-15 / RC-15 | RDR-15 | WP03 | T:tests/integration/dispatch-claim.test.ts | planned |
| REQ-SCH-008 | Wait-list crossover shall start on a date fixed and stored at allocation. A clinician may hold or postpone it only with a reason, which creates a deviation. A 7-day pre-start worklist shall exist. | SRC-APP-18 | RDR-03 | WP09 | T:tests/integration/crossover.test.ts | planned |
| REQ-SCH-009 | Timepoint windows shall come from ProtocolConfig, anchored on the allocation date (pilot: the enrolment date). | SRC-APP-21 | RDR-03 | WP09 | T:tests/study/timepoints.test.ts | planned |
| REQ-SCH-010 | When a participant changes their send time, pending rows shall be rewritten from the next local day, with an audit row. | SRC-APP-16 | RDR-03 | WP09 | T:tests/integration/plan-activation.test.ts | planned |
| REQ-SCH-011 | Link tokens shall be derived from the outbox row (HMAC), so a resend carries the same link. Only the SHA-256 shall be stored, with validity set per purpose. GET shall never consume a token. | BL-18, BL-21 | RDR-03 | WP03 | T:tests/sms/token-derivation.test.ts | planned |
| REQ-SCH-012 | A daily due/sent/delivered/expired metric and a dead-man alarm (due rows unclaimed for more than 10 minutes) shall exist. | BL-27 | — | WP05 | T:tests/ops/dispatch-metric.test.ts | planned |
| REQ-SCH-013 | The 46elks delivery webhook shall authenticate by IP allowlist plus a secret not carried in the URL. It shall guard terminal states and map delivery status for every message kind. | BL-14 / RC-22 | — | WP03 | T:tests/sms/webhook.test.ts | planned |
| REQ-SCH-014 | SMS sending shall go through an adapter interface, with a fake for tests and a switchable second provider. | SRC-LAW-02 Art. 28 / RC-25 | RDR-21 | WP03 | T:tests/sms/adapter.test.ts | planned |
| REQ-SCH-015 | Before G5, a staging time-travel run of the full journey for at least 160 synthetic participants shall pass with no out-of-window send and every planned SMS sent exactly once. | RC-24 | RDR-03 | WP18 | D:validation/time-travel-run.md | planned |
| REQ-SCH-016 | Token-bearing and feedback SMS shall be sent with `dontlog=message`. | SRC-EGV-05 R13 / RC-10 | RDR-03, RDR-21 | WP03 | T:tests/sms/adapter.test.ts | planned |
| REQ-SCH-017 | Uncertain sends shall be reconciled in order: delivery report by dispatch id → provider history by recipient and window → operator queue. At most one resend inside the window, and only when non-acceptance is positively established. | BL-12 | RDR-03 | WP03 | T:tests/integration/dispatch-reconcile.test.ts | planned |

### 4.8 INT — intervention content

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-INT-001 | Content shall live as code under `content/afa-20260248/<release>/`. `studyctl content import` shall create immutable release rows with a SHA-256 per file and the git SHA. The PI approves releases in staff-web. | SRC-GUIDE-06 5-iii / RC-24 | RDR-06 | WP04 | T:tests/study/content-import.test.ts | planned |
| REQ-INT-002 | Every outbox row, token, submission and consent shall carry a NOT NULL content-release reference (I-09). Participant pages shall render only the frozen release. | BL-18 / RC-24 | — | WP04 | T:db/tests/release-not-null.sql; T:tests/integration/token-page.test.ts | planned |
| REQ-INT-003 | Content releases and their items shall be immutable (append-only triggers). There shall be no in-app content editor. | BL-18, BL-36 | — | WP04 | T:db/tests/append-only.sql | planned |
| REQ-INT-004 | The daily checklist shall have three sections with optional binary items and stable item codes. It shall have no free text and no time or duration fields. | SRC-APP-14 / RC-01 | RDR-16 | WP10 | T:tests/study/checklist-schema.test.ts | planned |
| REQ-INT-005 | ProtocolConfig shall freeze the checklist's reference-day rule, token validity and late-registration rule. Registrations shall be attributed by token, never by timestamp. | Q-14 | RDR-03 | WP09 | T:tests/study/checklist-attribution.test.ts | planned |
| REQ-INT-006 | The personal goal shall be chosen from a catalogue at the start of the participant's own programme and stored encrypted as an option code. It shall be echoed statically, changeable at most weekly with history kept, and never evaluated. | SRC-APP-14 / RC-02 | RDR-17 | WP10 | T:tests/study/personal-goal.test.ts | planned |
| REQ-INT-007 | Participant-facing dynamic text shall be factual only. There shall be no progress component, and no streaks, counts or praise conditioned on data. A template-context test proves that no count, percentage or score reaches a participant template. | RC-02 | RDR-06 | WP04 | T:tests/study/template-context.test.ts; T:tests/e2e/participant-pages.spec.ts | planned |
| REQ-INT-008 | A terminology and diacritics lint, with an exemption list, shall run in CI. | RC-08, RC-09 | RDR-06 | WP00 | T:tests/docs/terminology-lint.test.ts | in-progress |
| REQ-INT-009 | SMS templates shall be neutral and fit one GSM-7 segment, carry a STOPP footer, and choose variants by day index only. Production startup shall fail without a reply-capable numeric sender. | RC-10 | RDR-06 | WP10 | T:tests/sms/templates.test.ts | planned |
| REQ-INT-010 | The content importer shall accept only files under `content/afa-20260248/`, and the terminology lint shall run on import. No demo or seed content with claims can be loaded. | BL-32 / RC-09 | RDR-06 | WP10 | T:tests/study/content-import.test.ts | planned |
| REQ-INT-011 | Co-design decisions shall be logged with IDs and traced to content changes. | SRC-APP-16 | — | WP10 | I:`content/afa-20260248/CODESIGN-LOG.md` | planned |
| REQ-INT-012 | A versioned crisis-information block shall appear on every participant page. | SRC-APP-06 | RDR-10 | WP04 | T:tests/e2e/participant-pages.spec.ts | planned |

### 4.9 FBK — clinician feedback

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-FBK-001 | Feedback shall be sent only by an explicit click by a named member who holds feedback.send and has a recorded legitimation. | SRC-APP-15 / RC-07 | RDR-05 | WP11 | T:tests/integration/feedback.test.ts | planned |
| REQ-FBK-002 | Feedback shall be delivered as a neutral SMS plus a message-only read token valid 14–30 days. The read page shows the message and the crisis block and records first open. No feedback text shall appear in an SMS row or provider payload. | RC-10 | RDR-05 | WP11 | T:tests/integration/feedback.test.ts | planned |
| REQ-FBK-003 | Consent, arm, phase and withdrawal shall be checked before the feedback row is created. `study_feedback` shall be refused (409 + audit) outside an active programme. `study_admin` requires a category and is allowed in all arms. | SRC-APP-18 | RDR-05 | WP11 | T:tests/integration/feedback.test.ts | planned |
| REQ-FBK-004 | The composer shall show raw data since the last feedback, with no totals or trends. A frozen phrase bank may be inserted by hand only. | RC-02, RC-04 | RDR-05 | WP11 | T:tests/study/feedback-composer.test.ts | planned |
| REQ-FBK-005 | The feedback worklist shall be derived only from the protocol feedback calendar and the clinicians' own sends. | RC-03 | RDR-05 | WP11 | T:tests/study/feedback-worklist.test.ts | planned |
| REQ-FBK-006 | No AI shall be used: no LLM SDK in the dependency tree, startup refusal if AI-provider variables are present, and no study data sent to any AI service. | RC-06, RC-28 | RDR-07 | WP06 | T:tests/study/ai-absent.test.ts | in-progress |
| REQ-FBK-007 | A fidelity record (sent, delivered and read times; length; SHA-256) shall be exportable without text. A restricted content export shall be available to designated raters. | SRC-GUIDE-05 24a / RC-24 | RDR-05, RDR-18 | WP16 | T:tests/study/export.test.ts | planned |

### 4.10 SAF — safety review support

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-SAF-001 | A review item shall be created transactionally for each of: every assessment submission, every inbound SMS, every withdrawal note, and each participant's course week of checklists. There shall be exactly one per source. | SRC-APP-06 / RC-22 | RDR-10 | WP12 | T:tests/integration/review-queue.test.ts | planned |
| REQ-SAF-002 | The review queue shall be oldest-first, uncapped, paginated and team-wide, with a true total. It shall offer no content-based sort, filter, colour or label, and behave identically in all arms. | BL-23 / RC-03, RC-04 | RDR-10 | WP12 | T:tests/integration/review-queue.test.ts | planned |
| REQ-SAF-003 | Marking an item reviewed shall record the named reviewer and write an audit row with the participant ID. | RC-22 | RDR-10 | WP12 | T:tests/integration/review-queue.test.ts | planned |
| REQ-SAF-004 | The `safety_queue_sla` monitor shall notify with counts only. Checklist weeks shall be excluded from the SLA. | RC-03 | RDR-10 | WP12 | T:tests/ops/safety-sla.test.ts | planned |
| REQ-SAF-005 | Safety contact, referral and harm records shall be coded, with no clinical free text. A referral shall never imply withdrawal. | SRC-APP-06 / RC-11 | RDR-10, RDR-11 | WP12 | T:tests/study/safety-records.test.ts | planned |
| REQ-SAF-006 | Inbound SMS shall be stored encrypted, matched to all participants sharing the phone hash, and audited. | BL-13 | RDR-04 | WP03 | T:tests/sms/webhook.test.ts | planned |
| REQ-SAF-007 | A static receipt SMS, independent of content, shall be sent at most once per participant per 24 h — and only once RDR-04 is approved. | SRC-APP-06 | RDR-04 | WP12 | T:tests/sms/inbound-receipt.test.ts | planned |
| REQ-SAF-008 | The platform shall collect no suicide or self-harm items. | RC-01 | RDR-10 | WP13 | I:instrument register; T:tests/study/instruments.test.ts | planned |
| REQ-SAF-009 | A sponsor safety SOP shall be signed before G3. It covers the definition of deterioration, the SLA, a deputy rota, the emergency route, orosanmälan for under-18s, pause and stop rules, and the DMC decision. | SRC-APP-06 | RDR-10 | WP19 | I:signed SOP | planned |

### 4.11 ASM — assessments and instruments

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-ASM-001 | Instruments shall be defined as captureOnly, with verbatim licensed Swedish wording, instrument code, version and licence reference, item and option codes, and explicit option scores (PSS-10 items 4, 5, 7 and 8 reversed). | SRC-APP-04, SRC-APP-21 / RC-04 | RDR-08 | WP13 | T:tests/study/instruments.test.ts | planned |
| REQ-ASM-002 | No total, subscale, label or range shall be shown for any study instrument, except under REQ-ELG-002. | SRC-GUIDE-02 / RC-04 | RDR-08 | WP13 | T:tests/study/boundary-invariants.test.ts | planned |
| REQ-ASM-003 | Submissions shall be validated server-side against the frozen version. The pair (token, item) shall be unique, with no resubmission. Timestamps shall be server-set, empty-string rows refused, and authorisation done by raw-token hash. | BL-19 | — | WP04 | T:tests/integration/form-submission.test.ts | planned |
| REQ-ASM-004 | Corrections shall be made by invalidation rows; original responses shall be immutable. | RC-24 | RDR-18 | WP04 | T:tests/integration/form-submission.test.ts | planned |
| REQ-ASM-005 | A licence register (holder; scope including electronic administration and post-project maintenance; date) shall be complete before G2. | Q-06 | RDR-08 | WP13 | I:`content/afa-20260248/INSTRUMENTS.md` | planned |
| REQ-ASM-006 | Each timepoint shall get one invitation when its window opens. Non-responders shall appear on an arm-masked open-window list. Re-sends shall follow the protocol, be human-confirmed, and create a ContactAttempt and an audit row. There shall be no automated reminder. | SRC-APP-19 / RC-03 | RDR-09 | WP13 | T:tests/integration/assessment-resend.test.ts | planned |
| REQ-ASM-007 | The instrument battery shall include a recovery-behaviour questionnaire given to both arms, sickness-absence recall periods that tile the timepoints, concomitant care and help-seeking items, and demographics with no employer field. | SRC-APP-21 / RC-24 | RDR-20 | WP13 | I:protocol; T:tests/study/instruments.test.ts | planned |
| REQ-ASM-008 | An optional wait-list post-programme timepoint (T1b) shall be configurable in ProtocolConfig. | Q-12 | RDR-20 | WP09 | T:tests/study/timepoints.test.ts | planned |

### 4.12 WDR — withdrawal and rights

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-WDR-001 | A single withdrawal service shall, in one transaction: handle scopes; be idempotent; write a fail-closed audit row; cancel pending and sending rows; revoke tokens; cancel plans and events; block feedback; and store the counts. | SRC-APP-02, SRC-LAW-01 19 § / RC-15 | RDR-15 | WP15 | T:tests/integration/withdrawal.test.ts | planned |
| REQ-WDR-002 | STOPP shall be matched tolerantly and apply to every participant with that phone hash. It means leave_study, triggers one confirmation SMS, and multi-match cases go to staff review. | BL-14 / RC-15 | RDR-15 | WP15 | T:tests/sms/stopp.test.ts | planned |
| REQ-WDR-003 | Every participant page shall offer a self-service withdrawal with no one-time code and no required reason. | SRC-APP-02 / RC-15 | RDR-15 | WP15 | T:tests/e2e/withdrawal.spec.ts | planned |
| REQ-WDR-004 | Staff shall be able to record a withdrawal with the time it took effect. | RC-15 | RDR-15 | WP15 | T:tests/integration/withdrawal.test.ts | planned |
| REQ-WDR-005 | Data-subject requests shall go to a register and be forwarded to the controller within 2 working days. The Art. 20 export shall be disabled. Erasure shall run only through the controller-decision script, which leaves a tombstone. | SRC-LAW-02 / RC-17, RC-19 | RDR-15 | WP15 | T:tests/study/dsr.test.ts | planned |
| REQ-WDR-006 | A phone-number change shall be verified by a staff call. Tokens sent to the old number shall be revoked, and a deviation recorded if a message reached a reassigned number. | RC-22 | RDR-15 | WP15 | T:tests/integration/phone-change.test.ts | planned |
| REQ-WDR-007 | Controller-ordered erasure shall destroy the participant's data key (crypto-shredding), keep the ledger rows and the hash chain, and leave a tombstone and an audit row. It shall run only through `studyctl erase` with a decision reference. | SRC-LAW-02 Art. 17(3)(d), SRC-LAW-05 / RC-19 | RDR-15 | WP15 | T:tests/integration/erasure.test.ts | planned |

### 4.13 DAT — research data and lifecycle

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-DAT-001 | Each export shall run as a job with an ExportRun record (hash, counts, codebook version, release codes, app SHA) and an audit row. The file shall be delivered encrypted to the controller's storage and downloaded only with MFA. | RC-22 | RDR-18 | WP16 | T:tests/integration/export.test.ts | planned |
| REQ-DAT-002 | Datasets shall be long format, keyed by study code, with day offsets instead of calendar dates (plus year-month), and a codebook generated from the frozen definitions. | SRC-APP-21, SRC-LAW-02 Art. 89 | RDR-18 | WP16 | T:tests/study/export.test.ts (golden files) | planned |
| REQ-DAT-003 | The key file shall be a separate export, approved by two people, delivered to the controller only. | RC-17 | RDR-18 | WP16 | T:tests/integration/export.test.ts | planned |
| REQ-DAT-004 | The blinded export shall mask arm and exclude arm-revealing datasets until the recorded SAP-lock CHG. | RC-24 | RDR-18 | WP16 | T:tests/study/export.test.ts | planned |
| REQ-DAT-005 | CONSORT counts shall come from one pure module covered by characterisation tests. | SRC-GUIDE-05 / RC-24 | RDR-18 | WP16 | T:tests/study/consort.test.ts | planned |
| REQ-DAT-006 | The T1 lock and the final lock shall each produce a lock export and an encrypted, hashed dump. | RC-24 | RDR-18 | WP16 | D:validation/data-lock.md | planned |
| REQ-DAT-007 | No purge or cleanup job shall exist, and no app role shall hold DELETE. Deletion shall happen only through `studyctl retention apply` under a recorded gallringsbeslut (dry-run first). | BL-16, BL-17 / RC-19 | RDR-18 | WP16 | T:db/tests/privileges.sql; T:tests/study/retention-decision.test.ts | planned |
| REQ-DAT-008 | The archive package shall follow the agreed format with a checksum manifest, the controller's receipt and a destruction record. | SRC-LAW-05 / RC-19 | RDR-18 | WP20 | D:validation/archive-handover.md | planned |
| REQ-DAT-009 | A decryption failure shall abort the export; no placeholders. | BL-25 | RDR-18 | WP16 | T:tests/study/export.test.ts | planned |
| REQ-DAT-010 | There shall be no role, view or export for an employer, union, reference group or funder. Group-level outputs shall be produced offline with small-cell suppression (n<5). | SRC-APP-03 / RC-20 | RDR-18 | WP06 | T:tests/study/capabilities.test.ts; I:DMP | planned |
| REQ-DAT-011 | A per-participant extract shall be available for access and OSL requests that the controller handles. | SRC-LAW-04 / RC-19 | RDR-18 | WP16 | T:tests/study/export.test.ts | planned |
| REQ-DAT-012 | The archive package shall be delivered decrypted, in open formats with a checksum manifest, and be readable without any processor-held key. | SRC-LAW-05 / RC-19 | RDR-18 | WP16 | T:tests/study/archive-readable.test.ts | planned |

### 4.14 PRV — privacy by design

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-PRV-001 | Domains and sender names shall be neutral, and SMS bodies shall contain no health or employer words. | RC-10 | RDR-21 | WP05 | T:tests/sms/templates.test.ts; I:DNS record | planned |
| REQ-PRV-002 | Participant pages shall load no third-party scripts, trackers, analytics or CDN, enforced by CSP. | RC-25 | RDR-12 | WP04 | T:tests/e2e/participant-pages.spec.ts (network assertions) | planned |
| REQ-PRV-003 | Token pages shall be noindex with Referrer-Policy no-referrer. Token paths shall be redacted from logs. Access shall be counted on first interaction, not on GET. | BL-21 | — | WP04 | T:tests/integration/token-page.test.ts | planned |
| REQ-PRV-004 | Only delivery, open and submit events shall be recorded. The schema shall have no scroll-depth, time-on-page or similar tracking. | SRC-LAW-02 Art. 5(1)(c) | RDR-02 | WP04 | T:db/tests/schema-scope.sql | planned |
| REQ-PRV-005 | No employer or workplace identifiers shall be collected. | SRC-APP-03 / RC-20 | RDR-18 | WP13 | T:tests/study/instruments.test.ts | planned |
| REQ-PRV-006 | Query strings (e.g. fbclid, gclid) shall be stripped and never logged. Caddy shall log neither token paths nor query strings. | RC-25 | RDR-12 | WP04 | T:tests/integration/token-page.test.ts; I:Caddyfile | planned |
| REQ-PRV-007 | Participant pages shall offer to save the study sender as a contact (vCard), against unknown-sender filtering. | SRC-APP-15 | RDR-06 | WP04 | T:tests/e2e/participant-pages.spec.ts | planned |

### 4.15 SEC — security

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-SEC-001 | Each process shall connect as its own LOGIN role; the owner role exists only in migrate. `app_public` shall have no table privileges. A compose/env test shall prove that no app container holds owner or superuser credentials. | BL-04, BL-05 | RDR-19 | WP02 | T:db/tests/privileges.sql; T:tests/ops/compose.test.ts | planned |
| REQ-SEC-002 | Append-only tables shall have INSERT/SELECT grants only, plus triggers. | RC-22 | RDR-19 | WP02 | T:tests/integration/db-roles.test.ts | planned |
| REQ-SEC-003 | The app shall bind to 127.0.0.1 behind Caddy with TLS and secure cookies. | BL-06, BL-10 | — | WP02 | T:tests/ops/compose.test.ts | planned |
| REQ-SEC-004 | MFA shall be mandatory for all staff before any participant-data route. | BL-10 / RC-22 | — | WP02 | T:tests/integration/mfa-gate.test.ts | planned |
| REQ-SEC-005 | No mock authentication provider shall exist outside test builds. Staging shall not be publicly reachable without authentication. | BL-10 | — | WP02 | T:tests/auth/no-mock.test.ts; I:host check | planned |
| REQ-SEC-006 | The trusted client IP (last proxy hop) shall be used for audit and rate limiting, with a Postgres-backed limiter on public routes. | BL-09, BL-34 | — | WP02 | T:tests/security/request-ip.test.ts | planned |
| REQ-SEC-007 | No secrets shall be in the repo or image: key report outside the repo, ignore files in place, env-parity test and env sync. | BL-07, BL-08 | — | WP02 | T:tests/ops/env-parity.test.ts | planned |
| REQ-SEC-008 | There shall be no critical or high advisories at G1, G3 or G5. The audit step blocks CI; Renovate runs with a minimum release age. | BL-02 | — | WP01 | T:CI audit job | planned |
| REQ-SEC-009 | An external pen test of the public surfaces shall be done before G5, with high findings closed. | RC-25 | — | WP18 | I:pen-test report | planned |
| REQ-SEC-010 | A threat model and an OWASP ZAP baseline shall be done before G3. | RC-25 | — | WP18 | I:threat model; D:ZAP report | planned |

### 4.16 OPS — operations

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-OPS-001 | A dedicated worker service shall exist, and web replicas shall not start pg-boss. | BL-12 | RDR-03 | WP05 | T:tests/ops/compose.test.ts | planned |
| REQ-OPS-002 | The PITR chain (encrypted base backup + WAL to EU Object Lock storage) shall be drilled on staging and prod before G3, and again before G5. RPO/RTO shall be documented only after a drill. | BL-26 / RC-25 | RDR-21 | WP05 | D:validation/restore-drill-*.md | planned |
| REQ-OPS-003 | Health (DB plus worker heartbeat), `/api/version`, an external EU uptime monitor, and alerting with heartbeat shall be in place. | BL-27 | — | WP05 | T:tests/ops/health.test.ts | planned |
| REQ-OPS-004 | Runtimes shall be Node 26 LTS until G4, then Node 27 LTS, and PostgreSQL 18 throughout. Major upgrades happen only at the pilot→RCT boundary, never after G5, with re-validation and a CHG record. | BL-03 | — | WP01 | I:docs/runtime-register.md | planned |
| REQ-OPS-005 | Deploys shall be from tags only, with rollback by image tag, the deploy-script self-update guard and a deploy log. | BL-35 | — | WP05 | T:tests/ops/deploy-script.test.ts | planned |
| REQ-OPS-006 | Dev, staging and prod shall be separated. Staging uses the same image and configuration as prod. | RC-25 | RDR-02 | WP05 | I:environment register | planned |
| REQ-OPS-007 | A load test (160 sends/min, webhook burst, 80 concurrent pages) shall pass before G5. | RC-24 | — | WP18 | D:validation/load-test.md | planned |
| REQ-OPS-008 | Runbooks shall exist for: daily dispatch check, SMS outage, incident/breach (processor → controller within 24 h), restore, key rotation and release. | RC-22, RC-25 | — | WP20 | I:`docs/runbooks/` | planned |
| REQ-OPS-009 | A named reviewer shall do logguppföljning quarterly. | RC-22 | — | WP20 | I:review records | planned |
| REQ-OPS-010 | The development environment (CI and Claude Code sessions) shall run PostgreSQL 18 and Node 26, so that catalogue and privilege tests never pass against an older server. | BL-31 | — | WP00 | T:db/tests/server-version.sql | in-progress |

### 4.17 ACC — accessibility

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-ACC-001 | Participant pages shall meet WCAG 2.1 AA, with axe in Playwright CI plus manual assistive-technology and real-device checks. | SRC-LAW-06 / RC-21 | — | WP17 | T:tests/e2e/a11y.spec.ts; D:validation/a11y-manual.md | planned |
| REQ-ACC-002 | An accessibility statement shall be drafted for the controller to publish. | SRC-LAW-06 / RC-21 | — | WP17 | I:statement | planned |
| REQ-ACC-003 | Copy shall be plain-language Swedish suited to young people, following the participant language policy (Q-15). | SRC-APP-05 | RDR-06 | WP10 | I:content review | planned |

### 4.18 MDR — boundary invariants

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-MDR-001 | Boundary invariants shall hold: participant templates import no scoring code; worker-path and review-queue objects depend on no answer-value or free-text column (`pg_depend`, I-05); scheduling and dispatch code read no response values; no AI, analytics, Next.js or Prisma package is in the dependency tree. | RC-01 … RC-06, RC-11 | RDR-02, RDR-03, RDR-07, RDR-19 | WP00 | T:tests/study/boundary-invariants.test.ts; T:db/tests/value-opacity.sql | in-progress |
| REQ-MDR-002 | A tripwire word list, with an allowlist, shall be checked in participant, queue and scheduler code. | RC-02 … RC-05 | RDR-06 | WP00 | T:tests/study/boundary-invariants.test.ts | in-progress |
| REQ-MDR-003 | Every HTTP route shall be listed in the route inventory with its capability. An unlisted route shall fail CI. | RC-12 | RDR-02 | WP06 | T:tests/study/route-inventory.test.ts | planned |
| REQ-MDR-004 | Before a function is enabled, the study system's intended-purpose statement shall contain an MDCG 2019-11 rev.1 walk for it. | RC-12 | RDR-02 | WP19 | I:intended-purpose-statement.md | planned |
| REQ-MDR-005 | The lint shall check that repo-authored content and docs contain no therapeutic or efficacy claims. | RC-09 | RDR-06 | WP00 | T:tests/docs/terminology-lint.test.ts | in-progress |

### 4.19 AUD — audit

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-AUD-001 | The audit log shall be hash-chained and written in the same transaction as the action it records, so it fails closed. It shall record participant, sub-study and actor role. `studyctl audit verify` shall verify the chain. | BL-09 / RC-22 | RDR-19 | WP02 | T:tests/integration/audit-chain.test.ts | planned |
| REQ-AUD-002 | Per-participant audit rows shall be written for list views, token page opens and exports. | BL-09 / RC-22 | — | WP02 | T:tests/integration/audit-strict.test.ts | planned |
| REQ-AUD-003 | The audit log shall be immutable (triggers) and retained until archive handover. | RC-19, RC-22 | RDR-18 | WP02 | T:tests/integration/audit-immutability.test.ts | planned |
| REQ-AUD-004 | Logguppföljning tooling shall cover study actions, and per-participant log extracts shall be possible. | SRC-LAW-11 / RC-22 | — | WP20 | T:tests/audit/classify.test.ts | planned |

### 4.20 DOC — documentation and traceability

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-DOC-001 | A traceability guard test shall enforce matrix rules 1–5. | RC-12, RC-26 | — | WP00 | T:tests/docs/study-traceability.test.ts | implemented |
| REQ-DOC-002 | A test shall check that compliance docs carry a version header and a history row, and that internal links resolve. | RC-12 | — | WP00 | T:tests/docs/regulatory-docs.test.ts | implemented |
| REQ-DOC-003 | A freeze guard shall block changes to `content/` and participant routes during a freeze unless a CHG is present. | RC-26 | — | WP00 | T:tests/docs/freeze-guard.test.ts | implemented |
| REQ-DOC-004 | A system description shall exist per ethics application, versioned and tagged, with its hash recorded on the approval. | RC-14, RC-26 | RDR-01 | WP19 | I:`system-description/` | planned |
| REQ-DOC-005 | Each gate shall have a review snapshot and a human-review checklist. A gate shall not pass while it relies on EXT sources. | RC-12 | — | WP19 | I:`reviews/` | planned |
| REQ-DOC-006 | The documents listed in implementation-plan §14 shall be published by their gates, each with a version header and history row. | RC-12 | RDR-02 | WP19 | I:each doc's history row | planned |
| REQ-DOC-007 | The CHANGELOG and release notes shall include CONSORT-EHEALTH change notes derived from CHG records. | SRC-GUIDE-06 5-iii / RC-24 | — | WP18 | I:release notes | planned |

## 5. Donor-code defect register (BL) — a do-not-repeat specification

On 2026-12-09, Egenvård was read at commit `3c53f49` (2026-04-16). Nothing was executed: `node_modules` was absent, and all 22 GitHub Actions runs between 2026-04-14 and 2026-04-16 had failed.

The owner decided on 2026-12-10 that the study runs on a separate system (ADR), so these defects are **not work items for the study**. They are the failure modes the study system must not reproduce. Each one maps to the requirement(s) that prevent it, and the regression tests of those requirements carry the BL ID in their titles. Fixing Egenvård itself is outside this plan. One item is still recommended to the owner now: take `egenvarddev.terapistod.se` off the public internet (BL-10).

**Relevance values:**

- *do-not-repeat* — design rule for the study system;
- *donor code* — this module is ported, so the fix is part of the port;
- *still open* — needs a human action for the study;
- *n/a* — the module is not in the study system.

| ID | Severity | Defect (in Egenvård) | Where | Prevented in the study system by | Relevance |
|---|---|---|---|---|---|
| BL-01 | high | Build cannot run. `package-lock.json` is stale (missing pino, pino-pretty, @playwright/test and four @radix-ui packages). Two divergent lockfiles exist. CI calls `npx next lint`, which Next 16 removed. Audit failures are ignored (`|| true`). There is no `typecheck` script and no pre-commit hook. | `package-lock.json`, `pnpm-lock.yaml`, `.github/workflows/ci.yml`, `docker/Dockerfile`, `package.json` | REQ-SEC-008, REQ-OPS-010 | do-not-repeat |
| BL-02 | high | Critical/high advisories in locked dependencies: Next.js (incl. RCE and middleware-bypass advisories; latest 16.5.1), next-auth (critical, fixed in 4.24.15), prisma ≤7.10.0, nodemailer, zod <4.6.6, @tiptap/core, next-intl. npm audit: 3 critical, 25 high; pnpm audit: 7 critical, 50 high. | lockfiles | REQ-SEC-008 | do-not-repeat |
| BL-03 | medium | Runtime end-of-life inside the study window (dates to be verified): Node 22 (`node:22-alpine`) ends 2027-04-30; Node 24 about 2028-04; PostgreSQL 16 about 2028-11, PostgreSQL 17 about 2029-11. CI pins Node 20 and deprecated actions. | `docker/Dockerfile`, `docker/docker-compose.prod.yml`, `.github/workflows/ci.yml` | REQ-OPS-004 | do-not-repeat |
| BL-04 | high | RLS does nothing in production. The app connects as the Postgres superuser: `APP_DATABASE_URL` is never set, and `app_user` is created without LOGIN. | `src/lib/db/client.ts`, `docker/docker-compose.prod.yml`, `scripts/provision-org.sh`, `scripts/rls-policies.sql` | REQ-SEC-001 | do-not-repeat |
| BL-05 | high | Login-free routes query FORCE-RLS tables through the RLS-bound client with no context: token page, form submit, interactions, bundle completion, intake, SMS webhook. Turning RLS on would silently break them, including STOPP. | `src/lib/tokens/generate.ts`, `src/app/api/form-responses/route.ts`, `src/app/api/interactions/route.ts`, `src/app/api/bundle-completion/route.ts`, `src/app/api/intake/route.ts`, `src/app/api/sms/webhook/route.ts` | REQ-SEC-001, REQ-SEC-002 | do-not-repeat |
| BL-06 | high | The production compose publishes `4500:4500` on all interfaces. Docker bypasses ufw, so plain HTTP is reachable around Caddy. | `docker/docker-compose.prod.yml` | REQ-SEC-003 | do-not-repeat |
| BL-07 | medium | Provisioning writes a plaintext key report into the git working tree. The report is neither git- nor docker-ignored, so `COPY . .` can bake it into images. | `scripts/provision-org.sh`, `.gitignore`, `.dockerignore` | REQ-SEC-007 | do-not-repeat |
| BL-08 | medium | Env templates lack `JOURNAL_SIGN_KEY`, `APP_DATABASE_URL`, `ELKS_SENDER_NUMBER` and `ALERT_PHONE`. Stale `FORTNOX_*` entries remain. There is no env parity check. | `.env.example`, `.env.prod.template`, `deploy/template/.env.prod.template` | REQ-SEC-007 | do-not-repeat |
| BL-09 | high | Audit trail weaknesses. `createAuditEntry` fails open (errors swallowed). `AuditLog` has no participant column. The client IP is taken from the spoofable first X-Forwarded-For hop. Token page opens are not audited. List endpoints write one aggregate row with no participant IDs. `classifyAuditAction` labels several reads as "other". | `src/lib/db/audit.ts`, `src/lib/db/audit-actions.ts`, `src/proxy.ts`, `src/app/api/patients/unread-responses/route.ts` | REQ-AUD-001, REQ-AUD-002, REQ-SEC-006 | do-not-repeat |
| BL-10 | medium | MFA is optional, although the ToS §5.3 claims BankID is required. The BankID provider is mock/OAuth with no id_token verification. Mock routes and `/api/patients/[id]/dev-links` are not gated by environment. Auth cookies use `secure:false`. | `src/lib/auth/auth-options.ts`, `src/lib/auth/bankid-provider.ts` | REQ-SEC-004, REQ-SEC-005 | do-not-repeat; Egenvård dev host: owner action |
| BL-11 | high | No team access. `PatientClinician` grants nothing; access is `Patient.therapistId` or `role=admin` (which sees everything). | `src/app/api/patients/[id]/route.ts`, `scripts/rls-policies.sql` | REQ-STU-002, REQ-STU-003 | do-not-repeat |
| BL-12 | high | SMS dispatch is not safe. There is no atomic claim or idempotency key, and the worker starts in every Next.js process (`src/instrumentation.ts`). Cron runs in UTC, with no quiet hours, including for retries. `fetch` has no timeout. Links fall back silently to `http://localhost:4500`. | `src/lib/sms/scheduler.ts`, `src/lib/sms/client.ts`, `src/jobs/sms-worker.ts` | REQ-SCH-004, REQ-SCH-005, REQ-SCH-006, REQ-SCH-017, REQ-OPS-001 | do-not-repeat |
| BL-13 | high | Inbound SMS other than STOPP/STOP is acknowledged and discarded. Participant replies, including distress, are lost. | `src/app/api/sms/webhook/route.ts` | REQ-SAF-006 | do-not-repeat |
| BL-14 | medium | STOPP only matches exactly "STOPP"/"STOP". `findFirst` on a non-unique `phoneHash` withdraws only one record. STOPP fails under RLS. The footer promises STOPP even when the sender is alphanumeric and cannot receive replies. | `src/app/api/sms/webhook/route.ts`, `src/lib/sms/client.ts` | REQ-WDR-002, REQ-SCH-013, REQ-INT-009 | do-not-repeat |
| BL-15 | high | Withdrawal and status changes do not stop delivery. The scheduler ignores `Patient.status`; discharge neither cancels schedules nor revokes tokens; `withdrawConsent` cancels only `pending`. | `src/lib/sms/scheduler.ts`, `src/lib/consent/state-machine.ts` | REQ-WDR-001, REQ-SCH-007 | do-not-repeat |
| BL-16 | high | `cleanup-expired-tokens` hard-deletes expired tokens. That destroys the evidence of unopened links (the adherence denominator). Once any token has children it fails every night on FK RESTRICT. A naive cascade fix would delete outcome data. | `src/jobs/sms-worker.ts` | REQ-DAT-007 | do-not-repeat |
| BL-17 | high | `enforce-retention` runs daily, not monthly as documented. It deletes `audit_log` rows older than 5 years, which collides with the immutability trigger. It purges journal entries per entry (contactAt + 10 years) rather than from the latest note. No rule exists for research data, which is kept identifiable indefinitely. | `src/jobs/sms-worker.ts`, `scripts/audit-triggers.sql` | REQ-DAT-007, REQ-AUD-003 | do-not-repeat |
| BL-18 | high | Delivered content cannot be reconstructed. `Material.version` is cosmetic and never recorded at delivery; the patient page renders live content. The editor's PUT deletes and recreates every form field on each save, which nulls `FormResponse.formFieldId` and cascade-deletes branch rules. | `src/app/api/materials/[id]/route.ts`, `src/app/[locale]/(patient)/material/[token]/page.tsx` | REQ-INT-001, REQ-INT-002, REQ-INT-003 | do-not-repeat |
| BL-19 | high | Form submission is weak. There is no server-side value validation, no idempotency (duplicates allowed) and no `maxAccesses` enforcement. Submission is authorised by the AccessToken UUID exposed to the browser, and empty strings are stored for unanswered fields. | `src/app/api/form-responses/route.ts` | REQ-ASM-003 | do-not-repeat |
| BL-20 | medium | Scoring is duplicated in two places. It matches only Swedish option text (English answers get a silently wrong total), cannot reverse-score, and highlights severity labels. | `src/components/admin/patient-responses-tab.tsx`, `src/app/api/integration/education/responses/route.ts` | REQ-ASM-001, REQ-ASM-002, REQ-ELG-002 | do-not-repeat |
| BL-21 | medium | Interaction timestamps are client-supplied. `validateToken` increments `accessCount` on every render, so link previews consume accesses. The participant-side `ConsentBanner` POSTs to a session-only route (401), so the consent is never stored. | `src/app/api/interactions/route.ts`, `src/lib/tokens/generate.ts`, `src/components/patient/consent-banner.tsx` | REQ-SCH-011, REQ-ASM-003, REQ-PRV-003 | do-not-repeat |
| BL-22 | medium | Participants see a completion percentage (`GroupProgressBar`) and bundle "X av Y" with a percentage, but no regulatory document assesses these. | `src/components/patient/group-progress-bar.tsx`, `src/lib/materials/group-progress.ts` | REQ-INT-007 | do-not-repeat |
| BL-23 | high | The unread-responses queue is capped at `take: 50` and reports the capped count as the total; it covers only the owning therapist. With daily submissions, unreviewed items silently drop out. | `src/app/api/patients/unread-responses/route.ts` | REQ-SAF-002 | do-not-repeat |
| BL-24 | medium | Veckoöversikt: a `pending` row is written before the consent check; delivery status is never updated; history is never readable; AI opt-out defaults to `true`; the PII scrubber does not mask names. | `src/app/api/patients/[id]/weekly-review/route.ts`, `src/lib/ai/pii-scrub.ts`, `prisma/schema.prisma` | REQ-FBK-002, REQ-FBK-003, REQ-FBK-006 | do-not-repeat |
| BL-25 | medium | Export is the identifying per-patient Art. 20 JSON. It crashes for patients with bundle schedules and omits weekly reviews. | `src/app/api/export/route.ts` | REQ-DAT-001, REQ-DAT-009 | do-not-repeat |
| BL-26 | high | Backups: there is no base backup and no working PITR (`restore.sh --pitr` is a stub). WAL is copied plaintext to a local volume. `backup-wal.sh` cleans the wrong path and is not in cron. `backup-verify.sh` queries the dropped `invoices` table. awscli is not installed. The documented RPO of 1 h is not met. | `scripts/*backup*`, `scripts/restore.sh`, `docker/pg-config/postgresql.conf` | REQ-OPS-002 | do-not-repeat |
| BL-27 | medium | Monitoring: `/api/health` is static. There is no `/api/version`, worker heartbeat, cron watchdog, external uptime check or "today's sends delivered" signal. | `src/app/api/health/route.ts`, `src/lib/logging/logger.ts` | REQ-OPS-003, REQ-SCH-012 | do-not-repeat |
| BL-28 | medium | Break-glass sessions unlock nothing, and `break_glass.read` is never written. Aktivt val has routes but no UI and no server check. | `src/lib/journal/break-glass.ts`, `src/lib/journal/aktivt-val.ts` | — (no journal in the study system; RDR-11) | n/a |
| BL-29 | medium | Documentation drift and wrong citations: Art. 30 claims controls that do not exist (maxAccesses, cleanup, webhook rate limit). IUD lists ISI/OCI-R, which are not in code. The material guides ban instruments that the IUD permits. The ToS contradicts itself (journal, invoicing, eligibility). Sub-processor lists conflict (Anthropic and Backblaze B2 vs. "US providers off-limits"). Audit retention is given as 5 vs. 10 years. Miscitations include "Etikprövningslagen §3" (should be 4 §), HSLF-FS 2021:52 (→ 2021:32), AI Act Annex III 5(c), and "2002/58/EG artikel 95". The DPA names only a psychotherapist as controller. | `docs/regulatory/*`, `docs/correspondence/*` | REQ-DOC-002, REQ-DOC-005 (corrected citations in RDRs and the study system's own documents) | do-not-repeat |
| BL-30 | high | Consent texts are hard-coded, branded Terapistöd and framed as care. The minor rule ("under 16") conflicts with the code (`isMinor = age < 18`), and `requiresGuardianConsent()` is never called. There is no research consent type. | `src/lib/consent/versions.ts`, `src/lib/consent/state-machine.ts`, `src/app/api/intake/route.ts` | REQ-CON-001, REQ-CON-006, REQ-CON-007, REQ-CON-008 | do-not-repeat |
| BL-31 | medium | Integration tests insert into the dropped `invoices` table. Integration and e2e tests do not run in CI. There are no tests for the scheduler, webhook, worker, audit, retention or any route handler. | `tests/integration/cross-module.test.ts`, `.github/workflows/ci.yml` | REQ-DOC-001, REQ-OPS-010 | do-not-repeat |
| BL-32 | medium | Seed material carries an efficacy claim ("KBT-i har lika bra eller bättre effekt än sömnmedicin") and a research attribution. It must never reach a study instance. | `scripts/seed/materials.ts` | REQ-INT-010 | do-not-repeat |
| BL-33 | low | `rls-policies.sql` still alters the dropped `invoices` table, and psql runs without `ON_ERROR_STOP`, so policy failures are silent. | `scripts/rls-policies.sql`, `scripts/deploy-update.sh` | REQ-SEC-001 (migrations with ON_ERROR_STOP) | do-not-repeat |
| BL-34 | medium | The rate limiter is an in-memory, per-process Map keyed on the spoofable first XFF hop. The token page is not rate-limited, and `RATE_LIMITS.webhook` is unused. | `src/lib/security/rate-limiter.ts`, `src/proxy.ts` | REQ-SEC-006 | do-not-repeat |
| BL-35 | medium | Deploy: no rollback and no self-update guard. `deploy.yml` has never run; there are no tags or releases. | `scripts/deploy-update.sh`, `.github/workflows/deploy.yml` | REQ-OPS-005 | do-not-repeat |
| BL-36 | medium | `materials` and `material_form_fields` have RLS `USING (true)`, and GET/PUT check only by id, so any authenticated user can edit study instruments. | `scripts/rls-policies.sql`, `src/app/api/materials/[id]/route.ts` | REQ-INT-003 | do-not-repeat |
| BL-37 | low | Heritage naming ("terapistod") throughout ops paths, DB names and banners. | `docker/*`, `scripts/*` | — | n/a |
| BL-38 | low | Participant copy is framed as care ("skickats till din behandlare"). | `src/messages/sv.json` (`alreadySubmittedDescription`) | REQ-INT-008 | do-not-repeat |
| BL-39 | medium | No 46elks Art. 28 DPA on record (request dated 2026-03-09, no reply). | `docs/correspondence/46elks-dpa-request.md` | RDR-21; Q-04 | still open (G3) |
| BL-40 | medium | The hosting provider is not named anywhere ("to be specified"). | `docs/regulatory/data-processing-agreement.md` §7.1 | RDR-21; Q-04 | still open (G0) |

## 6. History

| Date | Version | Change |
|---|---|---|
| 2026-12-09 | 0.1 | Source register, regulatory constraints RC-01…RC-28, baseline defect register BL-01…BL-40, requirements (148) |
| 2026-12-10 | 0.2 | Re-based on the separate study system; 157 requirements; BL register turned into a do-not-repeat specification; rule 1 accepts BL-/Q- references as sources |
