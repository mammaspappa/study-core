# Traceability matrix — Afa Dnr 20260248 study system

**Version:** 0.3 (DRAFT)
**Date:** 2026-12-10
**Owner:** platform operator (maintained by Claude Code sessions; approved by the PI)
**Binds to:** `implementation-plan.md` v0.4, `regulatory-decision-records.md` v0.4, `intended-purpose-statement.md` v0.2, `adr/2026-12-10-study-system-architecture.md` v1.1
**Status of this draft:** §2–§5 complete as drafts. Re-based on 2026-12-10 for the separate study system (ADR). Test paths refer to the study-system repository layout (plan §7.3). Review batches 1–2 applied 2026-12-10.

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

Rules 1–9, enforced in CI by `tests/docs/study-traceability.test.ts` (WP00, REQ-DOC-001):

1. Every `REQ-` row names at least one `SRC-`, `RC-`, `BL-` (do-not-repeat) or `Q-` (sponsor decision) reference, and exactly one primary WP. That WP, and no other, lists the REQ under **Traces:** Implements in implementation-plan §11; other WPs may list it under Contributes to.
2. A row may be set to `implemented` only when every `T:` file it names exists and contains a test whose title includes the REQ ID.
3. A row may be set to `verified` only when its `D:`/`I:` evidence is recorded in `progress.md` with a date and the name of the person who checked it.
4. Every `RDR-` ID cited exists in `regulatory-decision-records.md` with status `approved` before the REQ that depends on it is `implemented`.
5. IDs are never reused or renumbered. A withdrawn requirement keeps its row with status `withdrawn` and a reason.
6. Every SRC-APP-* and SRC-FLOW-* row is cited by at least one REQ row, RDR, implementation-plan §5 row or the ADR, or its Coverage cell starts with "out of scope:" followed by a reason and an owner. PEND sources are exempt until they exist.
7. A REQ in area ENR, CON, ELG, RND, SCH, INT, FBK, SAF, ASM, WDR, DAT, PRV or DEV may be `implemented` only while `docs/regulatory/rdr-01-status.json` says `preliminary-not-MDSW` or `final-not-MDSW` (RDR-01).
8. A row whose Verification has no T: entry may be `implemented` only if at least one of its I:/D: targets is an existing repository path.
9. In `regulatory-decision-records.md`, every SRC-LAW/SRC-GUIDE ID cited in an RDR is listed on that RDR's **Sources:** line; an RDR with an "(EXT" marker lists at least one; an approval row for RDR-11, -15, -18 or -21 has the controller-signatory column filled in.

Status values: `planned` → `in-progress` → `implemented` → `verified`; or `withdrawn`, `n/a`.

ID prefixes are unique to this study so that they cannot collide with other documents, such as journalsystem's `R1–R12` or the DPIA's `R1–R23`. The prefixes are: `SRC-`, `RC-`, `REQ-`, `RDR-`, `BL-`, `RSK-`, `WP`, `G`, `Q-`, and `F-` (function rows of intended-purpose-statement §3).

## 2. Source register (SRC)

Verification status codes: **VER** = checked against the primary text; **EXT** = taken from a secondary source or search-engine extract during planning (2026-12-09) — the primary text (riksdagen.se, lagen.nu, eur-lex.europa.eu, health.ec.europa.eu) was not reachable from the planning session and **must be checked before the source is cited in an ethics application, DPIA or contract** (task WP19-T01); **INT** = internal document in this repository or in `mammaspappa/journalsystem`; **PEND** = document does not exist yet.

### 2.1 Study sources

The application and the study-design figure are in `evidence/source-documents/`, with SHA-256 hashes in its README. Page numbers refer to the application's footer ("N av 12").

| ID | Source | Locator | Coverage | Status |
|---|---|---|---|---|
| SRC-APP-01 | Afa application Dnr 20260248 — "Samtliga delstudier i projektet kommer att genomgå etikprövning via Etikprövningsmyndigheten innan de påbörjas." | p.1, Etiska överväganden | REQ-GOV-001; plan §5 | INT |
| SRC-APP-02 | "Deltagande är helt frivilligt och baseras på informerat samtycke efter skriftlig och muntlig information. Deltagaren har när som helst rätt att avbryta sitt deltagande utan att ange skäl." | p.1 | REQ-CON-002, REQ-WDR-001; RDR-12, RDR-15 | INT |
| SRC-APP-03 | "Vi garanterar att inga individuella data eller svar kommuniceras till deltagarnas arbetsgivare eller fackliga företrädare, endast aggregerade resultat på gruppnivå samt avidentifierade citat …" | p.1 | REQ-DAT-010; RDR-18 | INT |
| SRC-APP-04 | "… kortfattade, validerade självskattningsformulär." | p.1 | REQ-ASM-001; RDR-08 | INT |
| SRC-APP-05 | "… stor vikt vid att interventionen är icke-stigmatiserande och motiverande." | p.1 | REQ-ACC-003; RDR-06 | INT |
| SRC-APP-06 | "En kliniker övervakar löpande deltagarnas data och det finns en fastställd rutin för att fånga upp och hänvisa deltagare som uppvisar tecken på allvarlig psykisk försämring till ordinarie vård eller företagshälsovård." | p.1 | REQ-SAF-001; RDR-10 | INT |
| SRC-APP-07 | "… unika, krypterade länkar (tokens) … tröskelfri användning ("no login") … GDPR och data lagras på säkra servrar inom EU." | p.1 | REQ-PRV-008; RDR-21; plan §5 | INT |
| SRC-APP-08 | "Har etikprövning genomförts? Kommer prövas" | p.2 | plan §5 | INT |
| SRC-APP-09 | Gender perspective: both men and women included; sex-specific analyses; results presented by sex. | p.2 | REQ-ASM-007, REQ-RND-009; plan §5 | INT |
| SRC-APP-10 | Aim: SMS-based intervention for young employees (16–25 år) in retail. | p.3 Syfte | REQ-CON-007; RDR-13 | INT |
| SRC-APP-11 | Pilot n=20 (technical testing, user experience); RCT n=160 randomised to a 4-week SMS intervention or wait-list; self-report at start, after intervention and follow-up up to 12 months; qualitative interviews. | p.3 Genomförande | REQ-RND-007, REQ-ENR-008 | INT |
| SRC-APP-12 | Research questions, incl. "Är en automatiserad SMS-intervention utan inloggningskrav önskvärd och användbar …?" and "Kvarstår eventuella positiva effekter på återhämtning och sömn vid uppföljning 3, 6 och 12 månader efter avslutad insats?" See also p.6 under SRC-APP-21. | p.4 | REQ-SCH-009; plan §5; Q-12 | INT |
| SRC-APP-13 | Hypothesis: high feasibility and adherence "(definierat som >70 % genomförda moduler/svar)". | p.4 | REQ-DAT-013; RDR-18 | INT |
| SRC-APP-14 | Three daily focus areas: 1. Återhämtning (short activities lowering activation); 2. Sömn ("kärnprinciper från KBT-I"); 3. Personligt mål ("Ett självvalt beteende utifrån en lista med rekommenderade aktiviteter"). | p.5 Metod | REQ-INT-004; RDR-16, RDR-17 | INT |
| SRC-APP-15 | "Deltagarna får dagliga SMS-påminnelser med unika länkar för registrering, och en kliniker ger personlig feedback via SMS två gånger i veckan … i övrigt är systemet automatiserat." | p.5 | REQ-SCH-001, REQ-FBK-001; RDR-03, RDR-05 | INT |
| SRC-APP-16 | "… innehåll, tonläge och tidsintervaller att samskapas med representanter från målgruppen." | p.5 | REQ-INT-011 | INT |
| SRC-APP-17 | Phase 1: focus group, then pilot ≈20 "för att verifiera den tekniska stabiliteten och utvärdera användarupplevelsen"; ongoing qualitative interviews. | p.5 Fas 1 | REQ-ENR-008; plan §5; ADR | INT |
| SRC-APP-18 | Phase 2: RCT, 160 participants randomised to the 4-week SMS intervention or wait-list; "Väntelistan … får tillgång till insatsen efter avslutad huvudmätning." | p.5 Fas 2 | REQ-SCH-008; RDR-03, RDR-14 | INT |
| SRC-APP-19 | Power: d=0.50, α=0.05, power 80 %; ~20 % margin for missing data. | p.5 | REQ-ASM-006; RDR-09 | INT |
| SRC-APP-20 | Recruitment via industry channels and social partners; Phase 2 adds targeted social-media advertising to 16–25-year-olds. | p.6 Rekrytering | REQ-ENR-001; RDR-12 | INT |
| SRC-APP-21 | Data collection at start, 4 weeks, 3, 6, 12 months. Primary: recovery behaviours "som registreras via SMS-plattformen" + ISI. Secondary: perceived stress, turnover intention, sickness absence. LMM, ITT. Post-RCT interviews. p.6 also: "vid studiestart, efter 4 veckor, samt vid uppföljningar efter 3, 6 och 12 månader". | p.6 Datainsamling | REQ-ASM-007; RDR-20 | INT |
| SRC-APP-22 | "Interna tester har verifierat stabiliteten i den valda SMS-interventionen utan krav på inloggning." | p.6 | REQ-GOV-010; RDR-22 | INT |
| SRC-APP-23 | System developed with the care provider Klara Psykiatri; "färdig och säker it-infrastruktur för att skicka SMS och hantera svar". | p.8 | REQ-GOV-010; RDR-22 | INT |
| SRC-APP-24 | After the project the platform is maintained with Klara Psykiatri; "Klara Psykiatri ansvarar för att SMS-systemet hålls uppdaterat och följer gällande krav på datasäkerhet." | p.8–9 | RDR-02, RDR-22; plan §5 | INT |
| SRC-APP-25 | Budget: three ethics applications; SMS traffic 5 000 / 15 000 / 5 000 kr (years 1–3). | p.9–10 | REQ-GOV-012; plan §5 (informational) | INT |
| SRC-APP-26 | Reference group of union and employer representatives reviews intervention content. | p.7 | REQ-DAT-010; plan §5 | INT |
| SRC-APP-27 | Intyg Klara Psykiatri ("Intyg Klara.pdf", an attachment listed in the application): Klara Psykiatri's written commitment. To be obtained from the PI and stored in `evidence/source-documents/` with its SHA-256 | p.12 (attachment list) | PEND | PEND |
| SRC-FLOW-01 | Studiedesign RCT.pdf: population → randomisation → daily checklist intervention / wait-list control → follow-up up to 12 months (sickness absence, sustained behaviour change). | 1 page | RDR-01, RDR-20; plan §5 | INT |
| SRC-ETH-01 | Ethics decision for sub-study 1 (scope per Q-01) | EPM Dnr TBD | PEND | PEND |
| SRC-ETH-02 | Ethics decision for sub-study 2 | EPM Dnr TBD | PEND | PEND |
| SRC-ETH-03 | Ethics decision for sub-study 3 | EPM Dnr TBD | PEND | PEND |
| SRC-PROT-01 | Approved study protocol / research plan (forskningsplan), with version | TBD | PEND | PEND |
| SRC-FPI-01 | Approved participant information and consent texts (forskningspersonsinformation), with version | TBD | PEND | PEND |
| SRC-REG-01 | Trial registration record (registry + ID) | TBD | PEND | PEND |

### 2.2 Legal and guidance sources

| ID | Source | Provisions relied on | Status |
|---|---|---|---|
| SRC-LAW-01 | Lag (2003:460) om etikprövning av forskning som avser människor; amended by SFS 2026:1229 (in force 2027-07-01) | 2 § (forskningshuvudman), 3–4 §§ (scope; 4 § p.2 psychological intervention), 6 § (approval), 16 § (information), 17 § (consent, documented), 18 § (15–17-year-olds), 19 § (withdrawal; earlier data may be used); new 6 a §; transitional provisions of SFS 2026:1229 (prop. 2025/26:260 ch. 12; which wording applies to which consents; to be verified by G2); prop. 2025/26:260 on continued use of data after withdrawal | EXT |
| SRC-LAW-02 | Regulation (EU) 2016/679 (GDPR) | Art. 4(7), 5, 6(1)(e), 6(3), 9(2)(j), 12–14, 15, 17(3)(b), 17(3)(d), 20, 21, 25, 26, 28, 30, 32–36, 38–39, 89 | EXT |
| SRC-LAW-03 | Dataskyddslagen (2018:218) | 1 kap. 7 § (TF and OSL take precedence); 3 kap. 6 § (archiving); no separate research paragraph | EXT |
| SRC-LAW-04 | Offentlighets- och sekretesslagen (2009:400) | 24 kap. 8 § (research secrecy) | EXT |
| SRC-LAW-05 | Arkivlagen (1990:782); Region Stockholm BG-plan Forskningsverksamhet v2.0 | No gallring without decision; forskningshuvudman responsible for archiving; KI dokumenthanteringsplan if KI is forskningshuvudman; no individual employee decides gallring (Regionarkivet guidance) | EXT |
| SRC-LAW-06 | Lag (2018:1937) om tillgänglighet till digital offentlig service | Scope, WCAG 2.1 AA via EN 301 549, accessibility statement | EXT |
| SRC-LAW-07 | Patientdatalagen (2008:355) | 3 kap. 1 § (journal "vid vård av patienter"), 3 kap. 3 §; prop. 2007/08:126 (PDL governs research integrated with care) | EXT |
| SRC-LAW-08 | Regulation (EU) 2017/745 (MDR) | Art. 2(1), 2(12), 2(45), 62, 82; Recital 19 | EXT |
| SRC-LAW-09 | Lag (2021:600) med kompletterande bestämmelser till EU:s förordning om medicintekniska produkter; HSLF-FS 2021:32 | Tillstånd for Art. 82 investigations (since 2024-05-26) | EXT |
| SRC-LAW-10 | Regulation (EU) 2024/1689 (AI Act) and the Digital Omnibus on AI | Art. 2(6), 4, 50 | EXT |
| SRC-LAW-11 | HSLF-FS 2016:40 | Access control, logging, logguppföljning (applies where journal data are processed) | INT (`docs/regulatory/regelverk.md`) |
| SRC-LAW-12 | Lag (2022:482) om elektronisk kommunikation | Traffic-data retention at 46elks; whether 46elks acts as an operator (independent controller) for named data categories (RDR-21 pt 2) | EXT (operator status, RDR-21 pt 2); INT for traffic-data retention (`docs/regulatory/dpia.md` R13) |
| SRC-LAW-13 | Cybersäkerhetslagen (2025:1506), implementing NIS2 (EU) 2022/2555 | Scope (in-scope entities), supply-chain security, incident notification; in force 2026-01-15 | EXT |
| SRC-LAW-14 | Regulation (EU) 2022/2065 (Digital Services Act) | Art. 26(3) (no ads based on profiling with special-category data), Art. 28(2) (no profiling ads to known minors); platform obligations that limit available targeting | EXT |
| SRC-LAW-15 | Lag (2016:1145) om offentlig upphandling (LOU) | Procurement route for processor and hosting; R&D service exemption | EXT |
| SRC-LAW-16 | Socialtjänstlagen (2025:400) | 19 kap. 1 § (orosanmälan, duty to report concern about a child) | EXT |
| SRC-LAW-17 | Offentlighets- och sekretesslagen (2009:400) | 10 kap. 2 a § (disclosure to a party that technically processes or stores data for the authority); 12 kap. 2 § (disclosure with the individual's consent) | EXT |
| SRC-LAW-18 | Lag (2020:914) om tystnadsplikt vid utkontraktering av teknisk bearbetning eller lagring av uppgifter | Confidentiality duty of the outsourcing provider | EXT |
| SRC-LAW-19 | Tryckfrihetsförordningen (1949:105) | 2 kap. (allmänna handlingar, right of access) | EXT |
| SRC-LAW-20 | Högskolelagen (1992:1434) | 1 kap. 2 § (research as a task of higher-education institutions); the candidate Art. 6(3) basis if KI is controller | EXT |
| SRC-LAW-21 | Hälso- och sjukvårdslagen (2017:30) | 18 kap. 2 § (the regions contribute to research); the candidate Art. 6(3) basis if the Region is controller (UNVERIFIED) | EXT |
| SRC-GUIDE-01 | MDCG 2019-11 rev.1 (June 2025) | Qualification steps 1–5: software; Annex XVI, accessory, or driving/influencing a device; action on data beyond storage, archival, communication, simple search or lossless compression; benefit of individual patients; medical purpose | EXT |
| SRC-GUIDE-02 | Läkemedelsverket reply to the platform's guidance request (Rikard Owenius) | "enbart samlar in och visar individuella svar … utan att på något sätt behandla denna data … avgörande omständighet"; #3 context can qualify a data-collection tool; #6 follow lifecycle/risk standards anyway | INT (`journalsystem/docs/läkemedelsverket-correspondance.md`; copy to egenvard in WP19) |
| SRC-GUIDE-03 | Etikprövningsmyndigheten FAQ and guidance | Electronic consent accepted if right person is confirmed; minors 15–17; ändringsansökan is the forskningshuvudman's assessment (no förhandsbesked) | EXT |
| SRC-GUIDE-04 | IMY list under Art. 35(4) | ≥2 of 9 criteria → DPIA; vulnerable = "barn, anställda, … patienter" | EXT |
| SRC-GUIDE-05 | CONSORT 2025 (BMJ 2025;389:e081123) | Items 2, 3, 10, 15 (harms), 17a, 17b, 18, 19, 24a; changes after commencement | EXT |
| SRC-GUIDE-06 | CONSORT-EHEALTH v1.6.1 | 5-iii (version of the application; changes), 6a-ii (how use was measured) | EXT |
| SRC-GUIDE-07 | SPIRIT 2025 | Items 2, 22, 26, 31 | EXT |
| SRC-GUIDE-08 | ICMJE trial registration policy; WHO TRDS v1.3.1 | Registration at or before first consent | EXT |
| SRC-GUIDE-09 | EDPB Guidelines 1/2026 on scientific research (consultation draft) | Controller allocation, research purpose | EXT |
| SRC-GUIDE-10 | MDCG 2023-1 (health institution exemption, Art. 5(5) MDR) | Conditions for in-house manufacture; transfer to another legal entity ends the exemption | EXT |
| SRC-GUIDE-11 | CJEU C-210/16 *Wirtschaftsakademie*, C-40/17 *Fashion ID* (joint controllership for page insights and pixels); C-184/20 and C-427/24 as cited in the review | Joint-controllership assessment before any ad-platform audience tool or pixel is used | EXT |
| SRC-GUIDE-12 | SOU 2023:76 | Secrecy boundary between care and research activities | EXT |
| SRC-GUIDE-13 | eSam guidance on outsourcing and secrecy (title and version to be verified) | Secondary guidance on disclosure to IT service providers; subordinate to OSL 10 kap. 2 a § | EXT |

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
| SRC-SC-01 | Study system `intended-purpose-statement.md` (draft v0.2; approved and signed before G2; re-confirmed against pilot-1.0 at G3) | INT (draft) |
| SRC-SC-02 | `adr/2026-12-10-study-system-architecture.md` (owner decision 2026-12-10) | INT |

## 3. Regulatory constraint register (RC)

Every requirement in §4 that touches one of these constraints names it. A change that would weaken a constraint needs an RDR first (see `regulatory-decision-records.md`, "How to use this document").

| ID | Constraint | Sources |
|---|---|---|
| RC-01 | The study system's intended purpose is delivery, storage and audit of study data (its own intended-purpose statement). No feature may give it a function of diagnosis, prevention, monitoring, prediction, prognosis, treatment or alleviation. Egenvård's boundary rules (RC-02 … RC-12) are adopted by reference. | SRC-SC-01; SRC-EGV-02 §Intended Purpose (adopted); SRC-LAW-08 Art. 2(1); SRC-GUIDE-01 |
| RC-02 | No participant-facing aggregation of the participant's own responses (sums, averages, trends, streaks, progress bars, "how you're doing"). Factual position text ("Dag 5 av 28", "Fråga 3 av 7") is allowed. | SRC-EGV-01; SRC-EGV-02 §Veckoöversikt 1, 3 |
| RC-03 | No automated alerts, reminders or recommendations based on participant interactions, response values or unanswered materials, except a non-clinical, content-free exception that an approved RDR scopes and that the study system's intended-purpose statement §2/§3 records (tier-A exceptions and tier-B actions). | SRC-SC-01; SRC-EGV-02 §Clinical Responsibility, §Unanswered Material Reporting |
| RC-04 | No computed scoring with clinical interpretation. Mechanical summation only; never shown to participants; study instruments are stored raw and analysed offline. | SRC-EGV-02 §Subscale Scoring; SRC-GUIDE-02 |
| RC-05 | No branching of any kind in the study system (RDR-02); content variants are chosen by day index only. | SRC-EGV-04 §3 (donor rule, made stricter); SRC-SC-01 |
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
| RC-17 | GDPR basis for a public-authority research controller is Art. 6(1)(e) + 9(2)(j) + 89(1), with the public task laid down in national law under Art. 6(3) and recorded per controller in `study.gdpr_task_basis`; research consent is an ethical requirement, not the GDPR basis. | SRC-LAW-02; SRC-LAW-20; SRC-LAW-21; SRC-GUIDE-04 |
| RC-18 | A study DPIA by the controller is required before the first participant; if it concludes that high residual risk remains, IMY is consulted before processing starts (Art. 36). | SRC-GUIDE-04; SRC-LAW-02 Art. 35 |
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

Test paths assume the architecture in `docs/adr/2026-12-10-study-system-architecture.md` and the repository layout in plan §7.3. If a WP lands code elsewhere, update the path in the same PR. New rows start as `planned`.

### 4.1 GOV — governance gates

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-GOV-001 | The system shall refuse to create a prospect, consent invitation, research consent, study participant or participant-directed SMS for a sub-study unless that sub-study is open for enrolment and has an ethics approval that is entered, PI-verified and covers the protocol version and information texts in use. | SRC-APP-01, SRC-LAW-01 / RC-14 | RDR-12 | WP07 | T:tests/study/gates.test.ts | planned |
| REQ-GOV-002 | The RCT sub-study shall not open for enrolment without a recorded trial-registry ID, and every RCT research consent shall store that ID. | SRC-GUIDE-08 / RC-23 | RDR-12 | WP07 | T:tests/study/gates.test.ts | planned |
| REQ-GOV-003 | An ethics approval record shall hold: EPM Dnr; decision date; kind (original/amendment); law version (the wording of EPL 16–19 §§ selected by the trigger in the verified SFS 2026:1229 transitional provisions; no trigger is assumed before they are verified at G2); covered protocol, text and release IDs; SHA-256 of the decision document; SHA-256 of the signed sponsor MDR memo; and the minors' consent rule. One study member enters it and the PI verifies it. | SRC-LAW-01 / RC-14, RC-16, RC-27 | RDR-01, RDR-13 | WP07 | T:tests/study/ethics-approval.test.ts | planned |
| REQ-GOV-004 | Opening a sub-study for enrolment shall require two distinct study members (PI and data manager). | RC-14 | RDR-12 | WP07 | T:tests/study/gates.test.ts | planned |
| REQ-GOV-005 | A content release or protocol version flagged "ändringsansökan krävs" shall not be activatable until an amendment approval that covers it is verified. | SRC-GUIDE-03 / RC-26 | — | WP07 | T:tests/study/gates.test.ts | planned |
| REQ-GOV-006 | Every change from G2 onwards that meets a Kritisk-Studie trigger shall carry a CHG record with the PI's written "ändringsansökan behövs? ja/nej + skäl", referenced in the PR. | SRC-GUIDE-03 / RC-26 | — | WP00 | I:docs/changes/CHG-template.md; I:.github/pull_request_template.md | implemented |
| REQ-GOV-007 | A preliminary sponsor MDR position (not MDSW, provisional) shall be signed by G1, and the final memo with its claims audit before G2. `docs/regulatory/rdr-01-status.json` records the state. CI fails when it says `MDSW`, or `none` after G1 is recorded in `docs/gates.json`, and refuses `implemented` on REQs in the areas RDR-01 lists unless it says `preliminary-not-MDSW` or `final-not-MDSW`. | SRC-LAW-08, SRC-LAW-09 / RC-13, RC-27 | RDR-01 | WP19 | T:tests/docs/rdr01-gate.test.ts; I:signed memo | in-progress |
| REQ-GOV-008 | Participant data shall exist only in production. Dev and staging hold synthetic data only, and a fake-clock offset shall be refused at startup in production. | RC-25 | RDR-02 | WP05 | T:tests/ops/env-guards.test.ts | planned |
| REQ-GOV-009 | The study system shall have its own intended-purpose statement, approved and signed by its issuer and the PI before G2 and re-confirmed against the frozen pilot-1.0 release at G3, with an MDCG 2019-11 rev.1 walk (steps 1–5) per function, an argument per MDR Art. 2(1) indent and the honest limit stated. | SRC-SC-01, SRC-GUIDE-01 / RC-01, RC-13 | RDR-02 | WP19 | I:intended-purpose-statement.md | planned |
| REQ-GOV-010 | Every system description submitted to the ethics review shall: state that the system is new and reuses journalsystem components; list each ported module, whether it came with donor tests, and the study-system test that now covers it (provenance table from plan §10.1, WP18-T07); state that journalsystem's production stability evidence does not transfer; and use accurate wording (no "krypterade länkar", no "anonym"). The PI decides on informing Afa. | SRC-APP-22, SRC-APP-23 / RC-14, RC-26 | RDR-22 | WP19 | I:system-description/v1.0.md | planned |
| REQ-GOV-011 | A function that hits a playbook §3 tripwire and is scoped only by a `proposed` RDR shall sit behind a default-off flag. The release-activation record and a startup check shall refuse to enable the flag while that RDR is not `approved`. | RC-12, RC-26 | RDR-02 | WP07 | T:tests/study/feature-flags.test.ts | planned |
| REQ-GOV-012 | A "Departures from the approved application" table (RDR-22 point 5) shall list each departure with the quoted application text and page, the plan decision, its RDR or Q, the scientific or budget consequence, and the PI's decision on informing Afa. The PI signs it before G2 and re-checks it at G4. | SRC-APP-15, SRC-APP-21, SRC-APP-25 / RC-26 | RDR-22 | WP19 | I:docs/regulatory-decision-records.md (RDR-22 point 5) | planned |

### 4.2 STU — study configuration and team

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-STU-001 | The system shall model Study, SubStudy (focus_group, pilot, rct), Arm and ProtocolVersion. The protocol version carries a typed, validated ProtocolConfig (schedule offsets, windows, send window, quiet hours, feedback calendar, re-send rules, token validity, checklist reference-day rule, per-timepoint anchors, default send time, `max_resends`, `max_crossover_postponement_days`, `max_t0_to_allocation_days`, stratum merge rule, optional shortened-T4 cut-off) that is frozen with the release. | SRC-APP-11, SRC-APP-18, Q-12 / RC-24 | RDR-03 | WP07 | T:tests/study/protocol-config.test.ts | planned |
| REQ-STU-002 | A StudyMember record shall hold role, validFrom/validTo, appointedBy and delegations (maturity assessment, eligibility, feedback.send with recorded legitimation). Membership shall end when the account is deactivated. | SRC-APP-06 / RC-22 | RDR-13 | WP06 | T:tests/study/membership.test.ts | planned |
| REQ-STU-003 | Every study route shall enforce the capability matrix server-side, for the study roles `pi`, `study_clinician`, `research_coordinator`, `data_manager`, `randomisation_custodian`, `randomisation_statistician` (unblinded; no analysis role), `trial_statistician` (blinded), `qualitative_researcher` (capability `interview.list` only), `monitor` and `operator`. | RC-20, RC-22 | RDR-02 | WP06 | T:tests/study/capabilities.test.ts (table-driven) | planned |
| REQ-STU-004 | The study system shall contain no function outside the study scope (no journal, meetings, branching, AI, progress displays, Patientregistret or integration APIs). | RC-01 … RC-11 | RDR-02 | WP06 | T:tests/study/route-inventory.test.ts; T:tests/study/boundary-invariants.test.ts (dependency deny-list) | planned |

### 4.3 ENR — recruitment and enrolment

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-ENR-001 | In the pilot, prospects shall be entered by staff only, after the prospect contacted the study (REQ-ENR-007). No public endpoint shall accept registrations, and employers, unions and the reference group never pass on names or numbers. | SRC-APP-20, SRC-LAW-02 Art. 14 / RC-20 | RDR-12 | WP08 | T:tests/study/enrolment.test.ts | planned |
| REQ-ENR-002 | The RCT interest page shall be static, carry no third-party scripts or non-essential cookies, show an Art. 13 notice stating 6(1)(e)+9(2)(j)+89(1), record a coarse channel code carried as a path segment from a fixed list (never a query parameter; unknown codes → `other`), send no SMS, and apply abuse controls (honeypot, minimum fill time, Postgres-backed rate limit, +46 7x only, phone-hash dedupe). | SRC-APP-20, SRC-LAW-02 / RC-17, RC-25 | RDR-12 | WP08 | T:tests/e2e/interest-page.spec.ts; T:tests/study/interest-abuse.test.ts | planned |
| REQ-ENR-003 | Before consent, the system shall store only first name, mobile number, encrypted date of birth, "works in retail", channel code and source. It shall store no health data, including no acute-risk field. A prospect who does not go further is recorded only as `not_proceeding`, with no reason. | SRC-LAW-02 Art. 5(1)(c) / RC-15 | RDR-12 | WP08 | T:tests/study/enrolment.test.ts | planned |
| REQ-ENR-004 | An oral-information record shall store who informed, when, which script and text versions were used, and that the Art. 13 notice was given. No acute-risk assessment shall be stored before consent; acute risk is an eligibility criterion decided after consent (REQ-ELG-001). | SRC-APP-02 / RC-15 | RDR-12, RDR-10 | WP08 | T:tests/study/enrolment.test.ts | planned |
| REQ-ENR-005 | Identifying data of prospects who do not enrol shall be removed only through a recorded retention decision. Coded CONSORT counts shall be kept. | SRC-LAW-05 / RC-19 | RDR-18 | WP08 | T:tests/study/retention-decision.test.ts | planned |
| REQ-ENR-006 | Pilot participants shall be kept out of the RCT as RDR-21 point 11 decides: a phone-hash lookup if both sub-studies share a controller and an instance; otherwise self-declaration in the RCT call or a one-bit query answered by the pilot instance, with no shared hash list. | SRC-APP-11 | RDR-14, RDR-21 | WP08 | T:tests/study/enrolment.test.ts | planned |
| REQ-ENR-007 | Every prospect shall be created with a `source` code and a staff attestation. Only `self_referral` shall be accepted unless an approved ethics decision and an Art. 14 notice cover another route. There shall be no bulk-import path. The Art. 13 notice given at first recording shall be logged. | SRC-APP-20, SRC-LAW-02 Art. 13, 14 / RC-15, RC-20 | RDR-12 | WP08 | T:tests/study/enrolment.test.ts | planned |
| REQ-ENR-008 | An audited interview-invitation list shall show study code, first name, phone number, sub-study and phase (and the self-reported kön item if collected) only for participants whose optional interview scope is granted and who have not withdrawn; it shows the arm only after the T1 lock. Only the `qualitative_researcher` role (capability `interview.list`) shall reach it. | SRC-APP-11, SRC-APP-17, SRC-APP-21 / RC-15, RC-22 | RDR-12, RDR-15 | WP08 | T:tests/study/interview-list.test.ts | planned |

### 4.4 CON — information and consent (incl. minors)

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-CON-001 | Information texts shall be immutable versions, each with SHA-256, linked to an ethics approval, with an adult and a youth variant, each as a layered summary plus full text. | SRC-LAW-01 16 § / RC-15 | RDR-12 | WP08 | T:tests/study/information-text.test.ts | planned |
| REQ-CON-002 | Research consent shall be append-only (trigger on `consent.research_consent`). Each scope is classified `required` or `optional` in the approved text configuration and has its own tick plus an affirmative act; ticks express agreement to research elements, never consent to processing. Refusals are recorded. The consent transaction shall refuse to create the participant, and so to let it take over the prospect's data key (REQ-CON-004), unless every required scope is granted; a refused required scope ends as "declined consent" with a CONSORT code. | SRC-APP-02, SRC-LAW-01 17 § / RC-15 | RDR-12 | WP08 | T:tests/integration/research-consent.test.ts | planned |
| REQ-CON-003 | The consent link shall be single-use, valid for 7 days, sent to the number that was called, and shall record the identity method. It shall be refused for a phone hash already held by a non-withdrawn participant (one number per participant). | SRC-GUIDE-03 / RC-15 | RDR-12 | WP08 | T:tests/study/consent-link.test.ts | planned |
| REQ-CON-004 | The `identity.participant` row shall be created in the consent transaction and take over the data key created when the prospect was recorded. No participant row shall exist without consent. | RC-15 | RDR-12 | WP08 | T:tests/integration/research-consent.test.ts | planned |
| REQ-CON-005 | After consenting, the participant shall have access to the exact information and consent texts they agreed to. | SRC-LAW-01 17 § / RC-15 | RDR-12 | WP08 | T:tests/e2e/consent.spec.ts | planned |
| REQ-CON-006 | Research consent shall not be modelled as the GDPR legal basis. `study.gdpr_basis` shall record 6(1)(e)+9(2)(j)+89(1), and `study.gdpr_task_basis` the Art. 6(3) national provision per controller (SRC-LAW-20 or SRC-LAW-21, EXT). | SRC-LAW-02, SRC-LAW-20, SRC-LAW-21 / RC-17 | RDR-12 | WP08 | T:tests/study/consent-model.test.ts; I:privacy notices | planned |
| REQ-CON-007 | Age shall be computed from date of birth at consent. A person under 16 or aged 26 or over shall be blocked. | SRC-APP-10 / RC-16 | RDR-13 | WP08 | T:tests/study/age.test.ts | planned |
| REQ-CON-008 | A 16–17-year-old's consent shall require a maturity assessment by a member holding that delegation. A person assessed as not mature shall be excluded, unless the approval's minors' rule is `guardian_path`. | SRC-LAW-01 18 § / RC-16 | RDR-13 | WP08 | T:tests/study/minors.test.ts | planned |
| REQ-CON-009 | Minor status shall be recomputed daily from date of birth. | RC-16 | RDR-13 | WP08 | T:tests/study/minors.test.ts | planned |

### 4.5 ELG — eligibility

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-ELG-001 | Eligibility, including the acute-risk criterion, shall be decided after consent, per protocol criterion by a delegated clinician or the PI, with a reason code. The system shall never compute a verdict. | RC-04 | RDR-08, RDR-12 | WP08 | T:tests/study/eligibility.test.ts | planned |
| REQ-ELG-002 | If the protocol has an instrument cut-off as an inclusion criterion and the PI decides a displayed sum is needed (Q-07), the eligibility reviewer alone shall see a bare mechanical sum from `sumOptionScores` (explicit option scores only; it throws on a missing, unknown or non-finite score; fail closed, showing no number), with no label and never next to the cut-off. The sum is never persisted or exported, and only the eligibility-view module may import the function (`packages/core/src/eligibility-sum.ts`, imported only under `apps/web-staff/src/eligibility/`). If the PI decides no sum is needed, this row is withdrawn. | SRC-GUIDE-02, Q-07 / RC-04 | RDR-08 | WP13 | T:tests/study/eligibility-sum.test.ts; T:tests/study/boundary-invariants.test.ts; T:db/tests/schema-scope.sql | planned |
| REQ-ELG-003 | Exclusions shall carry mandatory reason codes for the CONSORT flow. | SRC-GUIDE-05 / RC-24 | RDR-18 | WP08 | T:tests/study/eligibility.test.ts | planned |

### 4.6 RND — randomisation

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-RND-001 | An independently generated allocation list shall be imported with hash verification and a balance report. The hash shall be recorded. | SRC-GUIDE-05 17a/17b / RC-24 | RDR-14 | WP14 | T:tests/study/allocation-import.test.ts | planned |
| REQ-RND-002 | Arm codes shall be stored in `alloc.slot` (column `arm`), owned by the NOLOGIN `alloc_owner`. No app role shall hold SELECT on any `alloc.*` object, and the only path to an arm shall be `alloc.assign()` (SECURITY DEFINER, pinned `search_path`). There shall be no separate randomisation key. | SRC-GUIDE-05 18 / RC-24 | RDR-14 | WP14 | T:tests/db/allocation-grants.test.ts | planned |
| REQ-RND-003 | Allocation shall execute inside the eligibility-confirmation transaction. It takes the lowest unused slot in the stratum and writes an append-only allocation row (slot, arm, stratum, list hash, protocol version, app SHA). It shall fail closed if the stratum is exhausted. It is available only when consent is granted, T0 is complete, the sub-study is open and baseline is not older than `max_t0_to_allocation_days` (ProtocolConfig, default 14; otherwise baseline is repeated or the participant is excluded with a reason code). The stratum is the participant's `stratum_code` (REQ-RND-009). | SRC-GUIDE-05 18, 19 / RC-24 | RDR-14 | WP14 | T:tests/integration/allocation.test.ts | planned |
| REQ-RND-004 | No API or UI shall return unused slots or their arms. Used slots shall be immutable. There shall be no re-randomisation. | SRC-GUIDE-05 19 / RC-24 | RDR-14 | WP14 | T:tests/integration/allocation.test.ts | planned |
| REQ-RND-005 | Activating the list shall require two people, after a staging OQ with at least 10,000 simulated allocations, a concurrency test and a leakage test. | RC-24 | RDR-14 | WP14 | D:validation/oq-randomisation.md | planned |
| REQ-RND-006 | The system shall produce a slot-vs-allocation reconciliation report for the randomisation statistician (never the trial statistician), monthly and at each lock, from an `alloc_owner` function that returns used-slot comparisons and per-stratum counts of unused slots, never their arms. It includes the days from baseline_complete to allocation by arm. | RC-24 | RDR-14 | WP14 | T:tests/study/allocation-reconcile.test.ts | planned |
| REQ-RND-007 | The pilot sub-study shall have one arm and no allocation. | SRC-APP-11 | RDR-14 | WP07 | T:tests/study/protocol-config.test.ts | planned |
| REQ-RND-008 | Strata shall come only from non-health variables (self-reported gender; optionally an age band from the date of birth). `alloc.assign()` shall depend on no `resp.*` column; it reads only `identity.participant.stratum_code` (REQ-RND-009). | SRC-APP-09, SRC-GUIDE-05 17a / RC-01, RC-24 | RDR-14 | WP14 | T:tests/db/allocation-depend.test.ts | planned |
| REQ-RND-009 | At the `baseline_complete` transition, web-staff shall derive `identity.participant.stratum_code` from the participant's own T0 self-reported gender answer (and, if the randomisation plan uses it, the age band from the date of birth) with the merge rule frozen in ProtocolConfig, and write an audit row citing the source submission. `alloc.assign(participant_id)` shall read `stratum_code` itself and accept no stratum argument. A trigger shall block changes to `stratum_code` after allocation. | SRC-APP-09, SRC-GUIDE-05 17a / RC-24 | RDR-14 | WP14 | T:tests/integration/allocation-stratum.test.ts | planned |

### 4.7 SCH — scheduling and dispatch

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-SCH-001 | A participant's delivery plan shall be materialised in full at activation, in one transaction, with one audit row listing the schedule IDs. | SRC-APP-15 / RC-03 | RDR-03 | WP09 | T:tests/integration/plan-activation.test.ts | planned |
| REQ-SCH-002 | No code path shall create, cancel or change a schedule because of a response, a non-response or an interaction. | RC-03 | RDR-03 | WP09 | T:tests/study/boundary-invariants.test.ts; T:tests/integration/plan-activation.test.ts | planned |
| REQ-SCH-003 | Local send times shall be computed with IANA rules for Europe/Stockholm, and a DST test shall cover every transition date 2027–2029. | SRC-APP-15 | RDR-03 | WP09 | T:tests/study/schedule-time.test.ts | planned |
| REQ-SCH-004 | Due outbox rows shall be claimed atomically (SKIP LOCKED with a lease). Leader-only jobs hold the leader lock on a dedicated connection outside the pool (or take `pg_try_advisory_xact_lock` inside each job transaction), and correctness never depends on leadership. Every outbox row carries a NOT NULL `dedupe_key` under UNIQUE (I-06; plan §8.1 formats). | BL-12 | RDR-03 | WP03 | T:tests/integration/dispatch-claim.test.ts | planned |
| REQ-SCH-005 | Dispatch shall be at-most-once and follow the outbox state machine (plan §8.4). Step A commits `sending`; step B locks the row, re-checks withdrawal, pause, phase and status, and only then calls the provider. A timeout or 5xx, or an expired lease on a `sending` row, makes the row `uncertain` plus a deviation; it is never claimable again. There shall be no blind resend. | BL-12 | RDR-03 | WP03 | T:tests/integration/dispatch-claim.test.ts | planned |
| REQ-SCH-006 | The send window and quiet hours shall apply to every purpose, including retries, recovery and manual re-sends. A row not sent by its `valid_until` becomes `missed` with a deviation, and there is no catch-up. | SRC-APP-14 | RDR-03 | WP03 | T:tests/sms/quiet-hours.test.ts | planned |
| REQ-SCH-007 | Before every send, the dispatcher shall re-check phase, withdrawal, scope and sub-study status. | BL-15 / RC-15 | RDR-15 | WP03 | T:tests/integration/dispatch-claim.test.ts | planned |
| REQ-SCH-008 | Wait-list crossover shall start on a date fixed and stored at allocation. A clinician may hold or postpone it only with a coded reason linked to a SafetyContact row (no free text), which creates a deviation; the system never pre-selects, flags or suggests a hold. A 7-day pre-start worklist shall list every waiting participant whose crossover date falls in the next 7 days, ordered by date, showing study code, first name and date only; it is a `queue_owner` view inside the I-05 test. | SRC-APP-18 | RDR-03 | WP09 | T:tests/integration/crossover.test.ts | planned |
| REQ-SCH-009 | Timepoint windows shall come from ProtocolConfig, each with an explicit anchor (`allocation`, `own_programme_day1`, `own_programme_last_day` or `crossover_start`; pilot: enrolment). Programme day 1 is the first local day after the allocation notice (pilot: the enrolment confirmation; wait-list: the crossover date). Validation shall reject a T1 window opening before programme day 28 has ended, and overlapping windows, including after the maximum crossover postponement. | SRC-APP-12, SRC-APP-21, Q-12 | RDR-03 | WP09 | T:tests/study/timepoints.test.ts | planned |
| REQ-SCH-010 | When a participant changes their send time, pending rows shall be rewritten from the next local day, with an audit row. | SRC-APP-16 | RDR-03 | WP09 | T:tests/integration/plan-activation.test.ts | planned |
| REQ-SCH-011 | Link tokens shall be derived from what they open: the daily outbox row, the `sched.assessment_event` (the invite and every re-send carry the same link, valid for the window), the feedback message, or the consent invite. Only the SHA-256 shall be stored, with validity set per purpose. GET shall never consume a token. web-participant shall hold no token-derivation key. | BL-18, BL-21 | RDR-03 | WP03 | T:tests/sms/token-derivation.test.ts | planned |
| REQ-SCH-012 | A daily due/sent/delivered/missed metric and a dead-man alarm (due rows unclaimed for more than 10 minutes) shall exist. | BL-27 | — | WP05 | T:tests/ops/dispatch-metric.test.ts | planned |
| REQ-SCH-013 | Delivery-report callbacks shall authenticate by the 46elks IP allowlist (trusted last proxy hop) plus a per-dispatch HMAC carried in the `whendelivered` URL. Inbound-SMS callbacks shall authenticate by the IP allowlist plus a static path secret configured on the number. All secrets shall be compared in constant time, and neither Caddy nor the app shall log these paths. Terminal delivery states shall be guarded by a conditional update, and unknown ids shall be acknowledged with 200. Delivery status shall be mapped for every message kind. | BL-14 / RC-22 | — | WP03 | T:tests/sms/webhook.test.ts | planned |
| REQ-SCH-014 | SMS sending shall go through an adapter interface, with a fake for tests and a switchable second provider. | SRC-LAW-02 Art. 28 / RC-25 | RDR-21 | WP03 | T:tests/sms/adapter.test.ts | planned |
| REQ-SCH-015 | Before G5, a staging time-travel run of the full journey for at least 160 synthetic participants shall pass with no out-of-window send and every planned SMS sent exactly once. | RC-24 | RDR-03 | WP18 | D:validation/time-travel-run.md | planned |
| REQ-SCH-016 | Token-bearing and feedback SMS shall be sent with `dontlog=message`. | SRC-EGV-05 R13 / RC-10 | RDR-03, RDR-21 | WP03 | T:tests/sms/adapter.test.ts | planned |
| REQ-SCH-017 | Uncertain sends shall be reconciled in order: delivery report by dispatch id → provider history by recipient and window → operator queue. At most one resend inside the window, and only when non-acceptance is positively established. Attempts are rows in `sched.send_attempt` with UNIQUE (outbox, attempt) and CHECK (attempt ≤ 2); a two-leader test proves no duplicate provider call. | BL-12 | RDR-03 | WP03 | T:tests/integration/dispatch-reconcile.test.ts | planned |
| REQ-SCH-018 | A newly activated release or protocol version shall reach already-active participants only by migrating their pending (unsent) rows, applied uniformly to a cohort defined in advance (sub-study, phase and/or allocation-date range) and citing the CHG id. Each migrated row records `release_before` and `release_after`, and one audit row lists the row ids. Sent rows, consumed tokens, submissions and consents keep their original release. Migration never depends on responses. | SRC-GUIDE-06 5-iii, SRC-GUIDE-05 / RC-24, RC-26 | RDR-03 | WP09 | T:tests/integration/release-migration.test.ts | planned |

### 4.8 INT — intervention content

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-INT-001 | Content shall live as code under `content/afa-20260248/<release>/`. `studyctl content import` shall create immutable release rows with a SHA-256 per file and the git SHA. The PI approves releases in staff-web. | SRC-GUIDE-06 5-iii / RC-24 | RDR-06 | WP04 | T:tests/study/content-import.test.ts | planned |
| REQ-INT-002 | Every outbox row, token, submission and consent shall carry a NOT NULL content-release reference (I-09). Participant pages shall render only the frozen release. | BL-18 / RC-24 | — | WP04 | T:db/tests/release-not-null.sql; T:tests/integration/token-page.test.ts | planned |
| REQ-INT-003 | Content releases and their items shall be immutable (append-only triggers). There shall be no in-app content editor. | BL-18, BL-36 | — | WP04 | T:db/tests/append-only.sql | planned |
| REQ-INT-004 | The daily checklist shall have three sections with binary Ja/Nej items and stable item codes. An item left unanswered is stored as an explicit `not_answered` code, never as an absent row. There shall be no free text and no time or duration fields. | SRC-APP-14 / RC-01 | RDR-16 | WP10 | T:tests/study/checklist-schema.test.ts | planned |
| REQ-INT-005 | ProtocolConfig shall freeze the checklist's reference-day rule, the daily token validity (bounded by the reference-day rule plus a grace period) and the late-registration rule. Registrations shall be attributed by token, never by timestamp. | Q-14 | RDR-03 | WP09 | T:tests/study/checklist-attribution.test.ts | planned |
| REQ-INT-006 | The personal goal shall be chosen from a catalogue at the start of the participant's own programme and stored encrypted as an option code. It shall be echoed statically, changeable at most weekly with history kept, and never evaluated. | SRC-APP-14 / RC-02 | RDR-17 | WP10 | T:tests/study/personal-goal.test.ts | planned |
| REQ-INT-007 | Participant-facing dynamic text shall be factual only. There shall be no progress component, and no streaks, counts or praise conditioned on data. A template-context test proves that no count, percentage or score reaches a participant template. | RC-02 | RDR-06 | WP04 | T:tests/study/template-context.test.ts; T:tests/e2e/participant-pages.spec.ts | planned |
| REQ-INT-008 | A terminology and diacritics lint, with an exemption list, shall run in CI. | RC-08, RC-09 | RDR-06 | WP00 | T:tests/docs/terminology-lint.test.ts | in-progress |
| REQ-INT-009 | SMS templates shall be neutral and fit one GSM-7 segment, carry a STOPP footer, and choose variants by day index only. Production startup shall fail without a reply-capable numeric sender. | RC-10 | RDR-06 | WP10 | T:tests/sms/templates.test.ts | planned |
| REQ-INT-010 | The content importer shall accept only files under `content/afa-20260248/`, and the terminology lint shall run on import. No demo or seed content with claims can be loaded. Import shall reject any instrument option without a finite `option_score`. A release containing `[PLATSHÅLLARE]` is a placeholder release that can never be approved, frozen or activated (playbook placeholder rule). | BL-32 / RC-09, RC-26 | RDR-06 | WP10 | T:tests/study/content-import.test.ts; T:tests/docs/freeze-guard.test.ts (placeholder marker) | planned |
| REQ-INT-011 | Co-design decisions shall be logged with IDs and traced to content changes. | SRC-APP-16 | — | WP10 | I:`content/afa-20260248/CODESIGN-LOG.md` | planned |
| REQ-INT-012 | A versioned crisis-information block shall appear on every participant page. | SRC-APP-06 | RDR-10 | WP04 | T:tests/e2e/participant-pages.spec.ts | planned |

### 4.9 FBK — clinician feedback

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-FBK-001 | Feedback shall be sent only by an explicit click by a named member who holds feedback.send and has a recorded legitimation. One click shall send one message: the composer form carries a single-use `compose_key` (UNIQUE on `fb.feedback_message`), so a double-submitted or retried send yields one feedback message, one outbox row and one SMS. | SRC-APP-15 / RC-07 | RDR-05 | WP11 | T:tests/integration/feedback.test.ts | planned |
| REQ-FBK-002 | Feedback shall be delivered as a neutral SMS plus a message-only read token valid 14–30 days. The read page shows the message and the crisis block and records open events in `sched.token_open`. No feedback text shall appear in an SMS row or provider payload. The body lives only in `fb.feedback_body`. | RC-10 | RDR-05 | WP11 | T:tests/integration/feedback.test.ts | planned |
| REQ-FBK-003 | Consent, arm, phase and withdrawal shall be checked before the feedback row is created. `study_feedback` shall be refused (409 + audit) outside an active programme. `study_admin` requires a category and is allowed in all arms. | SRC-APP-18 | RDR-05 | WP11 | T:tests/integration/feedback.test.ts | planned |
| REQ-FBK-004 | The composer shall show one block per submission or inbound message since the last sent feedback, in received order, with item code, label and raw value only: no counts of submissions, answers, Ja-ticks or items; no per-item tallies; no day-by-item grids; no percentages or trends. A view-context test proves that no number derived from more than one answer reaches the composer template. A frozen phrase bank may be inserted by hand only. | RC-02, RC-04 | RDR-05 | WP11 | T:tests/study/feedback-composer.test.ts | planned |
| REQ-FBK-005 | The feedback worklist shall be derived only from the protocol feedback calendar and the clinicians' own sends. | RC-03 | RDR-05 | WP11 | T:tests/study/feedback-worklist.test.ts | planned |
| REQ-FBK-006 | No AI shall be used: no LLM SDK in the dependency tree, startup refusal if AI-provider variables are present, and no study data sent to any AI service. | RC-06, RC-28 | RDR-07 | WP06 | T:tests/study/ai-absent.test.ts | in-progress |
| REQ-FBK-007 | A fidelity record (sent, delivered and read times; length; SHA-256) shall be exportable without text. A restricted content export shall be available to designated raters. | SRC-GUIDE-05 24a / RC-24 | RDR-05, RDR-18 | WP16 | T:tests/study/export.test.ts | planned |

### 4.10 SAF — safety review support

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-SAF-001 | A review item shall be created transactionally for each of: every assessment submission, every inbound SMS (including every STOPP message, with its full text, and messages from unmatched numbers, which get an item with no participant), every withdrawal note, and each participant's course week of checklists. There shall be exactly one per source. A table-driven case proves that "STOPP" with trailing text gives one withdrawal, one confirmation and exactly one review item showing the full text. | SRC-APP-06 / RC-22 | RDR-10 | WP12 | T:tests/integration/review-queue.test.ts | planned |
| REQ-SAF-002 | The review queue shall be oldest-first, uncapped, paginated and team-wide, with a true total. It shall offer no content-based sort, filter, colour or label, and behave identically in all arms. | BL-23 / RC-03, RC-04 | RDR-10 | WP12 | T:tests/integration/review-queue.test.ts | planned |
| REQ-SAF-003 | Marking an item reviewed shall record the named reviewer and write an audit row with the participant ID. | RC-22 | RDR-10 | WP12 | T:tests/integration/review-queue.test.ts | planned |
| REQ-SAF-004 | The `safety_queue_sla` monitor shall notify with counts only. Checklist weeks shall be excluded from the SLA. | RC-03 | RDR-10 | WP12 | T:tests/ops/safety-sla.test.ts | planned |
| REQ-SAF-005 | Safety contact, referral and harm records shall be coded, with no clinical free text, and append-only (outcome changes are follow-up rows). They use the codes in RDR-10 point 5: referral destination `emergency`, `ordinary_care`, `1177`, `occupational_health`, `student_health` or `other`; disclosure ground `consent`, `statutory_report_sol`, `necessity_other` or `none_disclosed`; harm `ascertainment_source` `questionnaire`, `clinician_contact`, `inbound` or `other`. Any non-consent disclosure needs a legal-ground reference. `occupational_health` means advice only, with nothing sent. A referral never implies withdrawal. | SRC-APP-06, SRC-LAW-16, SRC-LAW-17, SRC-GUIDE-05 / RC-11, RC-20 | RDR-10, RDR-11 | WP12 | T:tests/study/safety-records.test.ts | planned |
| REQ-SAF-006 | Inbound SMS shall be stored encrypted (once per matched participant's data key; unmatched numbers per the key-custody ADR, `docs/adr/2027-02-key-custody.md`, WP02-T10), matched to every participant with that phone hash, audited, and deduplicated by `provider_message_id` (UNIQUE). A replayed callback creates no second row, review item, STOPP effect or outbound message. | BL-13 | RDR-04 | WP03 | T:tests/sms/webhook.test.ts | planned |
| REQ-SAF-007 | A static receipt SMS, independent of content, shall be sent at most once per participant per 24 h — and only once RDR-04 is approved. | SRC-APP-06 | RDR-04 | WP12 | T:tests/sms/inbound-receipt.test.ts | planned |
| REQ-SAF-008 | The platform shall collect no suicide or self-harm items. | RC-01 | RDR-10 | WP13 | I:instrument register; T:tests/study/instruments.test.ts | planned |
| REQ-SAF-009 | A sponsor safety SOP shall be signed before G3. It covers: the definition of deterioration; the SLA; a deputy rota; escalation; the emergency route; orosanmälan for under-18s (SoL 2025:400 19 kap. 1 §, SRC-LAW-16, EXT); acute risk arising in a pre-consent call (handled outside the platform); the disclosure rules (consent; företagshälsovård advice only; nothing to employers); pause and stop rules; and the DMC decision. | SRC-APP-06, SRC-LAW-16, SRC-LAW-17 | RDR-10 | WP19 | I:signed SOP | planned |

### 4.11 ASM — assessments and instruments

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-ASM-001 | Instruments shall be defined as captureOnly, with verbatim licensed Swedish wording, instrument code, version and licence reference, item and option codes, and explicit option scores (PSS-10 items 4, 5, 7 and 8 reversed). | SRC-APP-04, SRC-APP-21 / RC-04 | RDR-08 | WP13 | T:tests/study/instruments.test.ts | planned |
| REQ-ASM-002 | No total, subscale, label or range shall be shown for any study instrument, except under REQ-ELG-002. | SRC-GUIDE-02 / RC-04 | RDR-08 | WP13 | T:tests/study/boundary-invariants.test.ts | planned |
| REQ-ASM-003 | Submissions shall be validated server-side against the frozen version: one row per (token, instrument); UNIQUE (participant, timepoint, instrument) WHERE NOT invalidated for assessments and UNIQUE (participant, study_day) for checklists; no resubmission; server timestamps; empty-string rows refused; authorisation by raw-token hash. The assessment token is consumed when every instrument is submitted or the window closes. | BL-19 | — | WP04 | T:tests/integration/form-submission.test.ts | planned |
| REQ-ASM-004 | Corrections shall be made by invalidation rows; original responses shall be immutable. | RC-24 | RDR-18 | WP04 | T:tests/integration/form-submission.test.ts | planned |
| REQ-ASM-005 | A licence register (holder; scope including electronic administration and post-project maintenance; date) shall be complete before G2. | Q-06 | RDR-08 | WP13 | I:`content/afa-20260248/INSTRUMENTS.md` | planned |
| REQ-ASM-006 | Each timepoint shall get one invitation when its window opens. Non-responders shall appear on an arm-masked open-window list. Re-sends follow the protocol (at most `max_resends` per timepoint, carrying the invite's link), are human-confirmed, and create a ContactAttempt and an audit row. Before each follow-up window and at the T4 contact attempt, the coordinator confirms that the number is still the participant's. Phone follow-up is a reminder only unless the PI decides otherwise (Q-33); if outcomes may be collected by phone, a staff entry path records `mode='phone'` and `entered_by`, and the codebook exports mode. There shall be no automated reminder. | SRC-APP-19, Q-33 / RC-03 | RDR-09 | WP13 | T:tests/integration/assessment-resend.test.ts | planned |
| REQ-ASM-007 | The instrument battery shall include a recovery-behaviour questionnaire given to both arms, sickness-absence recall periods that tile the timepoints, concomitant care and help-seeking items, and demographics with no employer field. It shall include a PI-approved self-reported kön item, option-coded with frozen categories. If the PI adds an arm-neutral adverse-events item set at T1/T1b (Q-32), it is captured raw and contains no self-harm or suicidality items. | SRC-APP-21, SRC-APP-09, Q-32 / RC-24 | RDR-20 | WP13 | I:protocol; T:tests/study/instruments.test.ts | planned |
| REQ-ASM-008 | An optional wait-list post-programme timepoint (T1b) shall be configurable in ProtocolConfig. | Q-12 | RDR-20 | WP09 | T:tests/study/timepoints.test.ts | planned |
| REQ-ASM-009 | If the PI adopts it (Q-10), T2–T4 start pages shall ask the respondent to type their birth year and shall never display name, age or study details. A `pub_*` function compares the input with a per-participant salted hash written by web-staff when the prospect was recorded. After a few retries, a mismatch stores no answers, records an `identity_mismatch` deviation and puts the participant on the arm-masked open-window list for phone verification. | Q-10, SRC-APP-21 / RC-24 | RDR-09 | WP13 | T:tests/integration/identity-check.test.ts | planned |

### 4.12 WDR — withdrawal and rights

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-WDR-001 | A single withdrawal service shall, in one transaction: handle the scopes `leave_study`, `pause_program_sms` and `withdraw_optional:<scope>`; be idempotent; write a fail-closed audit row; move `scheduled` and `claimed` rows in scope to `cancelled` and flag `sending`, `uncertain` and `accepted` rows `withdrawn_during_send` (plan §8.4); revoke tokens; cancel plans and events; block feedback; and store the counts. It locks the participant's outbox rows FOR UPDATE, so it serialises with dispatch step B. | SRC-APP-02, SRC-LAW-01 19 § / RC-15 | RDR-15 | WP15 | T:tests/integration/withdrawal.test.ts | planned |
| REQ-WDR-002 | Every STOPP shall create a review item with its full encrypted text. STOPP is matched tolerantly (trim, case-fold, strip punctuation, first word "stopp"/"stop") and means `leave_study`. With one number per participant it normally matches one participant, who is withdrawn and gets one confirmation SMS. A multi-match follows REQ-WDR-009. An unmatched STOPP gets no confirmation. The keyword rules may change by the PI's decision on Q-30. | BL-14, Q-30 / RC-15 | RDR-15 | WP15 | T:tests/sms/stopp.test.ts | planned |
| REQ-WDR-003 | Every participant page shall offer a self-service withdrawal with no one-time code and no required reason. | SRC-APP-02 / RC-15 | RDR-15 | WP15 | T:tests/e2e/withdrawal.spec.ts | planned |
| REQ-WDR-004 | Staff shall be able to record a withdrawal with the time it took effect. | RC-15 | RDR-15 | WP15 | T:tests/integration/withdrawal.test.ts | planned |
| REQ-WDR-005 | Data-subject requests shall go to a register and be forwarded to the controller within 2 working days. The Art. 20 export shall be disabled. `studyctl erase` shall require both the DSR decision reference and a gallring basis reference (a gallringsbeslut or an archive-authority föreskrift covering the records). It shall record both in `wdr.dsr` and the tombstone, run `erasure.apply(decision_id)` on a two-person-approved decision, destroy the participant's data key, and append an entry (participant ID, decision ref, time) to the off-host erasure register. | SRC-LAW-02 Art. 15, 17(3)(b), 17(3)(d), 20, 21(6), SRC-LAW-03, SRC-LAW-05 / RC-17, RC-19 | RDR-15 | WP15 | T:tests/study/dsr.test.ts | planned |
| REQ-WDR-006 | A phone-number change shall be verified by a staff call. Tokens sent to the old number shall be revoked, and a deviation recorded if a message reached a reassigned number. | RC-22 | RDR-15 | WP15 | T:tests/integration/phone-change.test.ts | planned |
| REQ-WDR-007 | Controller-ordered erasure shall run only through `studyctl erase` → `erasure.apply(decision_id)` (owned by `retention_owner`), on a two-person-approved decision row that holds both the DSR decision reference and a gallring basis reference. It destroys the participant's data key (crypto-shredding), keeps the ledger rows and the hash chain, leaves a tombstone and an audit row, and appends an entry (participant ID, decision ref, time) to the off-host erasure register. What survives erasure is listed in RDR-15's erasure-footprint table (controller decision, Q-36). | SRC-LAW-02 Art. 17(3)(b), 17(3)(d), SRC-LAW-05, Q-36 / RC-19 | RDR-15 | WP15 | T:tests/integration/erasure.test.ts | planned |
| REQ-WDR-008 | A participant shall be able to withdraw a single optional consent scope (`withdraw_optional:<scope>`, for example the qualitative interview) through the same withdrawal service, leaving participation otherwise unchanged. | SRC-LAW-01 19 § / RC-15 | RDR-15 | WP15 | T:tests/integration/withdrawal.test.ts | planned |
| REQ-WDR-009 | When a STOPP matches more than one participant, all sends to every matched participant shall be paused at once and the case listed for staff with phone-hash metadata only. `leave_study` is recorded only for participants a staff call confirms. | BL-14 / RC-15 | RDR-15 | WP15 | T:tests/sms/stopp.test.ts | planned |
| REQ-WDR-010 | A withdrawal that was never the participant's own act shall be undone only by the audited action `reinstate_erroneous_withdrawal`, separate from re-joining. It needs a staff reason and a deviation record and restores only schedules that have not yet passed. Cancelled sends are not replayed. | RC-15, RC-24 | RDR-15 | WP15 | T:tests/integration/withdrawal.test.ts | planned |

### 4.13 DAT — research data and lifecycle

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-DAT-001 | Exports shall be requested in web-staff by a data manager after MFA re-authentication; unblinded and key-file runs need a second member's approval through the WP06-T04 two-person primitive. Only `studyctl export --run <id>` shall execute an approved run, under `app_export`, operated by a named operator on the controller's instruction: it excludes tombstoned participants by query before any decryption, records the SHA-256, row counts, codebook version, release codes and app SHA in `export.export_run` with an audit row, and encrypts the output to the controller's recipient key for the controller's storage. Exports shall never run as worker jobs, and there shall be no web download. `app_worker` shall hold no SELECT, table- or column-level, on any table or column the exporter's answer and free-text queries read. | RC-22 | RDR-18 | WP16 | T:tests/integration/export.test.ts; T:tests/db/export-grants.test.ts | planned |
| REQ-DAT-002 | Datasets shall be long format, keyed by study code, with day offsets instead of calendar dates (plus year-month), and a codebook generated from the frozen definitions, plus each participant's release-exposure history. | SRC-APP-21, SRC-LAW-02 Art. 89 | RDR-18 | WP16 | T:tests/study/export.test.ts (golden files) | planned |
| REQ-DAT-003 | The key file shall be a separate export, approved by two people, delivered to the controller only. | RC-17 | RDR-18 | WP16 | T:tests/integration/export.test.ts | planned |
| REQ-DAT-004 | The blinded outcomes package shall contain only the variables allowlisted in RDR-18 point 4: study code; masked arm (A/B); stratum; T0, T1 and T2–T4 answers (item and option codes, raw values) with the timepoint and the day offset from allocation; mode of administration, if phone collection is allowed (Q-33); demographics. Everything else stays in the process or unblinded package until unblinding (Q-34). A golden-file test on a synthetic study with known arms fails if any blinded-package variable is present for only one arm, or if its presence or timing alone separates the arms. | Q-34 / RC-24 | RDR-18 | WP16 | T:tests/study/export.test.ts | planned |
| REQ-DAT-005 | CONSORT counts shall come from one pure module covered by characterisation tests. They distinguish "discontinued intervention" (pause) from "withdrew from study" (leave_study) by channel, and record declined consent. | SRC-GUIDE-05 / RC-24 | RDR-18 | WP16 | T:tests/study/consort.test.ts | planned |
| REQ-DAT-006 | The T1 lock and the final lock shall each produce a lock export (with deviation counts by kind and arm) and a hashed dump. The dumps are processor-side integrity evidence only and are not archived. | RC-24 | RDR-18 | WP16 | D:validation/data-lock.md | planned |
| REQ-DAT-007 | No purge or cleanup job shall exist, and no app role shall hold DELETE. Deletion and key destruction shall happen only through `retention.apply()` and `erasure.apply()` (owned by `retention_owner`), under a recorded decision with a non-null gallring reference, dry-run first. A catalogue test proves that only these functions, as owner, can change `dek_wrapped`. | BL-16, BL-17 / RC-19 | RDR-18 | WP16 | T:db/tests/privileges.sql; T:tests/study/retention-decision.test.ts | planned |
| REQ-DAT-008 | The archive package shall follow the agreed format with a checksum manifest, the controller's receipt and a destruction record. | SRC-LAW-05 / RC-19 | RDR-18 | WP20 | D:validation/archive-handover.md | planned |
| REQ-DAT-009 | A decryption failure on a row of a participant without an erasure tombstone shall abort the export; no placeholders. The exporter excludes tombstoned participants by query before any decryption and reports their count. | BL-25 | RDR-18 | WP16 | T:tests/study/export.test.ts | planned |
| REQ-DAT-010 | There shall be no role, view or export for an employer, union, reference group or funder. Group-level outputs shall be produced offline with small-cell suppression (n<5). | SRC-APP-03, SRC-APP-26 / RC-20 | RDR-18 | WP06 | T:tests/study/capabilities.test.ts; I:DMP | planned |
| REQ-DAT-011 | A per-participant extract shall be available for access and OSL requests that the controller handles. | SRC-LAW-04 / RC-19 | RDR-18 | WP16 | T:tests/study/export.test.ts | planned |
| REQ-DAT-012 | The archive package shall be delivered decrypted, in open formats with a checksum manifest, and be readable without any processor-held key, proven by a test that opens every file in the manifest; no field-encrypted dump is included. | SRC-LAW-05 / RC-19 | RDR-18 | WP16 | T:tests/study/archive-readable.test.ts | planned |
| REQ-DAT-013 | The process package shall carry, per planned day and per feedback message: planned; sent, or missed with `system_caused`; delivered; each open event with UA class and kind; submitted, with the lag relative to the reference day; items answered versus presented (including `not_answered`). It shall also carry each participant's release-exposure history and the days from `baseline_complete` to allocation. | SRC-APP-13, SRC-GUIDE-06 6a-ii / RC-24 | RDR-18 | WP16 | T:tests/study/export.test.ts | planned |

### 4.14 PRV — privacy by design

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-PRV-001 | Domains and sender names shall be neutral, and SMS bodies shall contain no health or employer words. | RC-10 | RDR-21 | WP05 | T:tests/sms/templates.test.ts; I:DNS record | planned |
| REQ-PRV-002 | Participant pages shall load no third-party scripts, trackers, analytics or CDN, enforced by CSP. | RC-25 | RDR-12 | WP04 | T:tests/e2e/participant-pages.spec.ts (network assertions) | planned |
| REQ-PRV-003 | Token pages shall be noindex, with Referrer-Policy no-referrer. Token paths shall be redacted from Caddy and app logs. A GET records an open event in `sched.token_open` and never consumes a token. Consumption is per purpose: a checklist or consent token is consumed by its first valid POST; an assessment token only when every instrument is submitted or the window closes (REQ-ASM-003). | BL-21 | — | WP04 | T:tests/integration/token-page.test.ts | planned |
| REQ-PRV-004 | Only delivery, open (`sched.token_open`: time, UA class, kind) and submit events shall be recorded. The schema shall have no scroll-depth, time-on-page or similar tracking. | SRC-LAW-02 Art. 5(1)(c) | RDR-02 | WP04 | T:db/tests/schema-scope.sql | planned |
| REQ-PRV-005 | No employer or workplace identifiers shall be collected. | SRC-APP-03 / RC-20 | RDR-18 | WP13 | T:tests/study/instruments.test.ts | planned |
| REQ-PRV-006 | Query strings (e.g. fbclid, gclid) shall be stripped before logging and storage and never logged. Neither Caddy nor the app (a Fastify request serializer) logs token paths, webhook secrets or the `whendelivered` HMAC. A test captures logger output during token GET/POST and webhook calls and asserts that none appears. | RC-25 | RDR-12 | WP04 | T:tests/integration/token-page.test.ts; I:Caddyfile | planned |
| REQ-PRV-007 | Participant pages shall offer to save the study sender as a contact (vCard), against unknown-sender filtering. | SRC-APP-15 | RDR-06 | WP04 | T:tests/e2e/participant-pages.spec.ts | planned |
| REQ-PRV-008 | Participant domains shall have DNSSEC and CAA records. SMS links shall point only to the study's own hosts (no URL shorteners). The information texts and the call script shall state the exact domain and sender number verbatim. | SRC-APP-07 / RC-10, RC-25 | RDR-21 | WP05 | I:DNS records; T:tests/sms/templates.test.ts | planned |

### 4.15 SEC — security

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-SEC-001 | Each process shall connect as its own LOGIN role; the owner role exists only in migrate. `app_public` shall have no table privileges. A compose/env test shall prove that no app container holds owner or superuser credentials. | BL-04, BL-05 | RDR-19 | WP02 | T:db/tests/privileges.sql; T:tests/ops/compose.test.ts | planned |
| REQ-SEC-002 | Append-only tables shall have INSERT/SELECT grants only, plus triggers. | RC-22 | RDR-19 | WP02 | T:tests/integration/db-roles.test.ts | planned |
| REQ-SEC-003 | No app or database port shall be published on any host interface; only the Caddy service publishes 80/443, and apps listen only on the internal Compose network. TLS and secure cookies as REQ-SEC-011 sets out. A compose test asserts that no service except caddy has `ports:`. | BL-06, BL-10 | — | WP02 | T:tests/ops/compose.test.ts | planned |
| REQ-SEC-004 | MFA shall be mandatory for all staff before any participant-data route. | BL-10 / RC-22 | — | WP02 | T:tests/integration/mfa-gate.test.ts | planned |
| REQ-SEC-005 | No mock authentication provider shall exist outside test builds. Staging shall not be publicly reachable without authentication. | BL-10 | — | WP02 | T:tests/auth/no-mock.test.ts; I:host check | planned |
| REQ-SEC-006 | The trusted client IP (last proxy hop) shall be used for audit and rate limiting, with a Postgres-backed limiter on public routes. | BL-09, BL-34 | — | WP02 | T:tests/security/request-ip.test.ts | planned |
| REQ-SEC-007 | No secrets shall be in the repository or image. Each service shall get only its own secret set (one env file or Compose `secrets:` per service: web-participant, web-staff, worker, migrate; studyctl per command), equal to its column of the plan §7.2 key-custody table (decided by `docs/adr/2027-02-key-custody.md`, WP02-T10), proven by a compose test. Env parity is checked per service between `.env.example` and every production template. The key report stays outside the repository. | BL-07, BL-08 | — | WP02 | T:tests/ops/env-parity.test.ts | planned |
| REQ-SEC-008 | There shall be no critical or high advisories at G1, G3 or G5. The audit step blocks CI; Renovate runs with a minimum release age. A transitive package-count ceiling holds, and any PR that changes `pnpm-lock.yaml` carries a lockfile-diff review. Emergency exceptions follow the plan §13 emergency security path, with an expiry date enforced by a test. | BL-02 | — | WP01 | T:CI audit job | planned |
| REQ-SEC-009 | An external pen test of the public surfaces shall be done before G5, with high findings closed. | RC-25 | — | WP18 | I:pen-test report | planned |
| REQ-SEC-010 | A threat model and an OWASP ZAP baseline shall be done before G3. | RC-25 | — | WP18 | I:threat model; D:ZAP report | planned |
| REQ-SEC-011 | Staff web sessions shall use a `__Host-` cookie with Secure, HttpOnly and SameSite=Strict, rotated at login and at MFA completion. Every non-GET staff route checks Origin/Sec-Fetch-Site. Both hosts send CSP `default-src 'none'; style-src 'self'; img-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'` (a separate policy for the ALTCHA page). Passwords are hashed with scrypt. The last accepted TOTP step is stored to block replay. Postgres-backed attempt limits apply per account and IP. TOTP secrets are encrypted under the KEK. MFA reset is an audited two-person action. | BL-10 / RC-22 | — | WP02 | T:tests/e2e/staff-security.spec.ts; T:tests/integration/staff-auth.test.ts | planned |
| REQ-SEC-012 | `packages/crypto` shall reject any KEK, HMAC key or token-derivation key that does not decode to exactly 32 bytes, including non-hex input. No decrypt path shall return ciphertext, an empty string or null in place of a value; decryption failure throws. | BL-41 / RC-22 | — | WP02 | T:tests/crypto/keys.test.ts | planned |
| REQ-SEC-013 | Every `pub_*` function shall be owned by the NOLOGIN `pub_owner`, and no SECURITY DEFINER function by `owner_migrate` or a superuser. Default privileges revoke EXECUTE from PUBLIC, and each function's EXECUTE ACL is exactly as intended. Every definer's `search_path` is a fixed list ending in `pg_temp`. TEMPORARY on the database is revoked from PUBLIC, and app roles have no CREATE on any schema. Every `pub_*` function is `LANGUAGE sql` with a body (`prosqlbody IS NOT NULL`) or PL/pgSQL without `EXECUTE`. | BL-04, BL-05 / RC-22 | RDR-19 | WP02 | T:db/tests/definer-hardening.sql | planned |
| REQ-SEC-014 | Ledger triggers shall allow an UPDATE or DELETE only when `current_user = 'retention_owner'` (inside `retention.apply()` or `erasure.apply()`), never because of a session setting. Negative tests prove that every app role, after `SET` of any custom GUC, still cannot change a ledger. | BL-16, BL-17 / RC-19, RC-22 | RDR-19 | WP02 | T:db/tests/append-only.sql; T:tests/study/boundary-invariants.test.ts (trigger-bypass lint) | planned |

### 4.16 OPS — operations

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-OPS-001 | A dedicated worker service shall exist, and web replicas shall not start pg-boss. | BL-12 | RDR-03 | WP05 | T:tests/ops/compose.test.ts | planned |
| REQ-OPS-002 | The PITR chain (encrypted base backup + WAL to EU Object Lock storage) shall be drilled on staging and prod before G3, and again before G5. RPO/RTO shall be documented only after a drill. The drill runs on the PostgreSQL 18 compose and shows that a participant erased after the restore point stays unreadable (REQ-OPS-011). | BL-26 / RC-25 | RDR-21 | WP05 | D:validation/restore-drill-*.md | planned |
| REQ-OPS-003 | Health (DB plus worker heartbeat), `/api/version`, an external EU uptime monitor, and alerting with heartbeat shall be in place. | BL-27 | — | WP05 | T:tests/ops/health.test.ts | planned |
| REQ-OPS-004 | Runtimes shall be Node 26 LTS until G4, then Node 27 LTS, and PostgreSQL 18 throughout. The only runtime major-upgrade window shall be the pilot→RCT boundary (G4), with re-validation and a CHG record. There shall be no major upgrade after G5, except through the emergency security path (plan §13). If Node 27 LTS plus validation cannot complete before the rct-1.0 freeze (2027-12-15), the system shall stay on Node 26 and a CHG shall plan for Node 26 EOL (2029-04-30). | BL-03 | — | WP01 | I:docs/runtime-register.md | planned |
| REQ-OPS-005 | Deploys shall be from tags only, with rollback by image tag, the deploy-script self-update guard and a deploy log. | BL-35 | — | WP05 | T:tests/ops/deploy-script.test.ts | planned |
| REQ-OPS-006 | Dev, staging and prod shall be separated. Staging uses the same image and configuration as prod. | RC-25 | RDR-02 | WP05 | I:environment register | planned |
| REQ-OPS-007 | A load test (160 sends/min, webhook burst, 80 concurrent pages) shall pass before G5. | RC-24 | — | WP18 | D:validation/load-test.md | planned |
| REQ-OPS-008 | Runbooks shall exist before G3 for: daily dispatch check; SMS outage; incident/breach (processor → controller within the deadline set in the DPA annex from the controller's NIS2 incident procedure, Q-27; until set, without undue delay and at most 24 h); restore and PITR (re-applying the erasure register); key rotation; release. | SRC-LAW-13, Q-27 / RC-22, RC-25 | — | WP05 | I:`docs/runbooks/` | planned |
| REQ-OPS-009 | A named reviewer shall do logguppföljning quarterly. | RC-22 | — | WP20 | I:review records | planned |
| REQ-OPS-010 | The development environment (CI and Claude Code sessions) shall run PostgreSQL 18 and Node 26, so that catalogue and privilege tests never pass against an older server. | BL-31 | — | WP00 | T:db/tests/server-version.sql | in-progress |
| REQ-OPS-011 | Every restore and PITR shall re-apply every erasure in the off-host erasure register (Object Lock bucket) before the instance reopens. A drill shows that a participant erased after the restore point stays unreadable. | BL-26 / RC-19 | RDR-15, RDR-21 | WP05 | T:tests/ops/erasure-register.test.ts; D:validation/restore-drill-*.md | planned |
| REQ-OPS-012 | During conduct, each of the following shall have a runbook and a dated evidence record: the daily dispatch check; the weekly deviation review; the monthly allocation reconciliation; the monthly recruitment-rate check against 22 per month, with the decision rule pre-specified at G4; and STOPP and pause rates by phase and arm. | SRC-APP-19 / RC-24 | — | WP20 | I:`docs/runbooks/` | planned |

### 4.17 ACC — accessibility

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-ACC-001 | Participant pages shall meet WCAG 2.1 AA, with axe in Playwright CI plus manual assistive-technology and real-device checks. | SRC-LAW-06 / RC-21 | — | WP17 | T:tests/e2e/a11y.spec.ts; D:validation/a11y-manual.md | planned |
| REQ-ACC-002 | An accessibility statement shall be drafted for the controller to publish. | SRC-LAW-06 / RC-21 | — | WP17 | I:statement | planned |
| REQ-ACC-003 | Copy shall be plain-language Swedish suited to young people, following the participant language policy (Q-15). | SRC-APP-05 | RDR-06 | WP10 | I:content review | planned |

### 4.18 MDR — boundary invariants

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-MDR-001 | Boundary invariants shall hold: participant templates import no scoring code; the transitive `pg_depend` closure of worker-path and review-queue objects (views via pg_rewrite, functions, triggers on tables they write) reaches no answer-value or free-text table, has no table-level dependency on `resp.answer`, `inbound.inbound_body` or `fb.feedback_body`, and contains no function outside pg_catalog without a SQL body (I-05); scheduling and dispatch code read no response values; no AI, analytics, Next.js or Prisma package is in the dependency tree. The `pg_depend` proof covers database objects only; TypeScript consumers are covered by route, sort-parameter and template-context tests. | RC-01 … RC-06, RC-11 | RDR-02, RDR-03, RDR-07, RDR-19 | WP00 | T:tests/study/boundary-invariants.test.ts; T:db/tests/value-opacity.sql | in-progress |
| REQ-MDR-002 | A tripwire word list, with an allowlist, shall be checked in participant, queue and scheduler code. | RC-02 … RC-05 | RDR-06 | WP00 | T:tests/study/boundary-invariants.test.ts | in-progress |
| REQ-MDR-003 | Every HTTP route shall be listed in the route inventory with its capability. An unlisted route shall fail CI. | RC-12 | RDR-02 | WP06 | T:tests/study/route-inventory.test.ts | planned |
| REQ-MDR-004 | Every route-inventory entry (REQ-MDR-003), every outbox purpose and every staff notification shall carry an `ips_function` ID matching a row (F-nn) of intended-purpose-statement §3, and the plan §9 tables shall map each purpose and notification to a tier, an F-nn row and an RDR; CI fails otherwise. A function is enabled only once its row exists. | RC-12 | RDR-02 | WP19 | T:tests/docs/ips-functions.test.ts; T:tests/study/route-inventory.test.ts | in-progress |
| REQ-MDR-005 | The lint shall check that repo-authored content and docs contain no therapeutic or efficacy claims. | RC-09 | RDR-06 | WP00 | T:tests/docs/terminology-lint.test.ts | in-progress |

### 4.19 AUD — audit

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-AUD-001 | The audit log shall be hash-chained and written in the same transaction as the action it records, so it fails closed. It shall record participant, sub-study and actor role. `studyctl audit verify` shall verify the chain. | BL-09 / RC-22 | RDR-19 | WP02 | T:tests/integration/audit-chain.test.ts | planned |
| REQ-AUD-002 | Per-participant audit rows shall be written for list views and exports; token-page opens write one audit row per token per day. | BL-09 / RC-22 | — | WP02 | T:tests/integration/audit-strict.test.ts | planned |
| REQ-AUD-003 | The audit log shall be immutable (triggers) and retained until archive handover. | RC-19, RC-22 | RDR-18 | WP02 | T:tests/integration/audit-immutability.test.ts | planned |
| REQ-AUD-004 | Logguppföljning tooling shall cover study actions, and per-participant log extracts shall be possible. | SRC-LAW-11 / RC-22 | — | WP20 | T:tests/audit/classify.test.ts | planned |
| REQ-AUD-005 | A daily job shall write the audit chain's head hash and row count to the Object Lock bucket and into each lock export. `studyctl audit verify --anchors` shall check the chain against them. | BL-09 / RC-22 | RDR-19 | WP05 | T:tests/integration/audit-anchor.test.ts | planned |
| REQ-AUD-006 | `audit.event.metadata` shall hold only IDs and codes, enforced by a CHECK or trigger. A test proves that no `_enc` plaintext, phone number, name or date of birth can enter it. | BL-09 / RC-19, RC-22 | RDR-15, RDR-19 | WP02 | T:tests/integration/audit-chain.test.ts | planned |

### 4.20 DOC — documentation and traceability

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-DOC-001 | A traceability guard test shall enforce matrix rules 1–9 (§1). | RC-12, RC-26 | — | WP00 | T:tests/docs/study-traceability.test.ts | implemented |
| REQ-DOC-002 | A test shall check that compliance docs carry a version header and a history row, and that internal links resolve. | RC-12 | — | WP00 | T:tests/docs/regulatory-docs.test.ts | implemented |
| REQ-DOC-003 | A freeze guard shall block changes to `content/` and participant routes during a freeze unless a CHG is present. | RC-26 | — | WP00 | T:tests/docs/freeze-guard.test.ts | implemented |
| REQ-DOC-004 | A system description shall exist per ethics application, versioned and tagged, with its hash recorded on the approval. | RC-14, RC-26 | RDR-01 | WP19 | I:`system-description/` | planned |
| REQ-DOC-005 | Each gate shall have a review snapshot and a human-review checklist. A gate shall not pass while it relies on EXT sources. | RC-12 | — | WP19 | I:`reviews/` | planned |
| REQ-DOC-006 | The documents listed in implementation-plan §14 shall be published by their gates, each with a version header and history row. | RC-12 | RDR-02 | WP19 | I:each doc's history row | planned |
| REQ-DOC-007 | The CHANGELOG and release notes shall include CONSORT-EHEALTH change notes derived from CHG records. | SRC-GUIDE-06 5-iii / RC-24 | — | WP18 | I:release notes | planned |
| REQ-DOC-008 | The validation plan shall have a "Development method and review evidence" section. It states that the code was implemented by Claude Code sessions under the owner's supervision, and where human review of Kritisk and Kritisk-Studie changes is evidenced (PR reviews, CHG records, gate snapshots, `/code-review` and `/security-review` outputs). | RC-12 | — | WP18 | I:docs/validation/validation-plan.md | planned |

### 4.21 DEV — protocol deviations

| ID | Requirement | Sources / RC | RDR | WP | Verification | Status |
|---|---|---|---|---|---|---|
| REQ-DEV-001 | Protocol deviations shall be recorded in `ops.deviation` with a coded `kind` from the fixed taxonomy (plan §8.1), `detected_by` (system/staff), the related entity id and the participant, and no free text. | SRC-GUIDE-05 / RC-24 | RDR-03, RDR-14 | WP12 | T:tests/study/deviations.test.ts | planned |
| REQ-DEV-002 | Staff shall record a deviation only through an audited "record deviation" function behind its own capability, covered by the role × route test. | SRC-GUIDE-05 / RC-22, RC-24 | RDR-03 | WP12 | T:tests/integration/deviations.test.ts | planned |
| REQ-DEV-003 | `ops.deviation` shall be append-only. The PI's classification (major/minor) shall be appended as an `ops.deviation_assessment` row, also append-only. | SRC-GUIDE-05 / RC-24 | RDR-19 | WP12 | T:tests/integration/deviations.test.ts; T:db/tests/append-only.sql | planned |
| REQ-DEV-004 | Each month the data manager shall check the exported raw T0 answers against the protocol cut-offs outside the system (the system never compares them, RDR-08) and record any finding as a deviation. | SRC-GUIDE-05 / RC-04, RC-24 | RDR-08 | WP20 | I:docs/runbooks/eligibility-audit.md | planned |

## 5. Donor-code defect register (BL) — a do-not-repeat specification

On 2026-12-09, Egenvård was read at commit `3c53f49` (2026-04-16). Nothing was executed: `node_modules` was absent, and all 22 GitHub Actions runs between 2026-04-14 and 2026-04-16 had failed.

The owner decided on 2026-12-10 that the study runs on a separate system (ADR), so these defects are **not work items for the study**. They are the failure modes the study system must not reproduce. Each one maps to the requirement(s) that prevent it, and the regression tests of those requirements carry the BL ID in their titles. Fixing Egenvård itself is outside this plan. One item is still recommended to the owner now: take `egenvarddev.terapistod.se` off the public internet (BL-10).

The register has 41 entries (BL-41 added 2026-12-10).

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
| BL-04 | high | RLS does nothing in production. The app connects as the Postgres superuser: `APP_DATABASE_URL` is never set, and `app_user` is created without LOGIN. | `src/lib/db/client.ts`, `docker/docker-compose.prod.yml`, `scripts/provision-org.sh`, `scripts/rls-policies.sql` | REQ-SEC-001, REQ-SEC-013 | do-not-repeat |
| BL-05 | high | Login-free routes query FORCE-RLS tables through the RLS-bound client with no context: token page, form submit, interactions, bundle completion, intake, SMS webhook. Turning RLS on would silently break them, including STOPP. | `src/lib/tokens/generate.ts`, `src/app/api/form-responses/route.ts`, `src/app/api/interactions/route.ts`, `src/app/api/bundle-completion/route.ts`, `src/app/api/intake/route.ts`, `src/app/api/sms/webhook/route.ts` | REQ-SEC-001, REQ-SEC-002, REQ-SEC-013 | do-not-repeat |
| BL-06 | high | The production compose publishes `4500:4500` on all interfaces. Docker bypasses ufw, so plain HTTP is reachable around Caddy. | `docker/docker-compose.prod.yml` | REQ-SEC-003 | do-not-repeat |
| BL-07 | medium | Provisioning writes a plaintext key report into the git working tree. The report is neither git- nor docker-ignored, so `COPY . .` can bake it into images. | `scripts/provision-org.sh`, `.gitignore`, `.dockerignore` | REQ-SEC-007 | do-not-repeat |
| BL-08 | medium | Production env templates (`.env.prod.template`, `deploy/template/.env.prod.template`) lack `APP_DATABASE_URL`, `ELKS_SENDER_NUMBER` and `ALERT_PHONE`, which `.env.example` has. No template has `JOURNAL_SIGN_KEY` (used by `src/lib/journal/signing.ts`). Stale `FORTNOX_*` entries remain in all three. There is no example↔prod-template parity check. | `.env.example`, `.env.prod.template`, `deploy/template/.env.prod.template` | REQ-SEC-007 (its env-parity test asserts example ↔ every prod template parity, per service) | do-not-repeat |
| BL-09 | high | Audit trail weaknesses. `createAuditEntry` fails open (errors swallowed). `AuditLog` has no participant column. The client IP is taken from the spoofable first X-Forwarded-For hop. Token page opens are not audited. List endpoints write one aggregate row with no participant IDs. `classifyAuditAction` labels several reads as "other". | `src/lib/db/audit.ts`, `src/lib/db/audit-actions.ts`, `src/proxy.ts`, `src/app/api/patients/unread-responses/route.ts` | REQ-AUD-001, REQ-AUD-002, REQ-AUD-005, REQ-AUD-006, REQ-SEC-006 | do-not-repeat |
| BL-10 | medium | MFA is optional, although the ToS §5.3 claims BankID is required. The BankID provider is mock/OAuth with no id_token verification. Mock routes and `/api/patients/[id]/dev-links` are not gated by environment. Auth cookies use `secure:false`. | `src/lib/auth/auth-options.ts`, `src/lib/auth/bankid-provider.ts` | REQ-SEC-004, REQ-SEC-005, REQ-SEC-011 | do-not-repeat; Egenvård dev host: owner action |
| BL-11 | high | No team access. `PatientClinician` grants nothing; access is `Patient.therapistId` or `role=admin` (which sees everything). | `src/app/api/patients/[id]/route.ts`, `scripts/rls-policies.sql` | REQ-STU-002, REQ-STU-003 | do-not-repeat |
| BL-12 | high | SMS dispatch is not safe. There is no atomic claim or idempotency key, and the worker starts in every Next.js process (`src/instrumentation.ts`). Cron runs in UTC, with no quiet hours, including for retries. `fetch` has no timeout. Links fall back silently to `http://localhost:4500`. | `src/lib/sms/scheduler.ts`, `src/lib/sms/client.ts`, `src/jobs/sms-worker.ts` | REQ-SCH-004, REQ-SCH-005, REQ-SCH-006, REQ-SCH-017, REQ-OPS-001 | do-not-repeat |
| BL-13 | high | Inbound SMS other than STOPP/STOP is acknowledged and discarded. Participant replies, including distress, are lost. | `src/app/api/sms/webhook/route.ts` | REQ-SAF-006 | do-not-repeat |
| BL-14 | medium | STOPP only matches exactly "STOPP"/"STOP". `findFirst` on a non-unique `phoneHash` withdraws only one record. STOPP fails under RLS. The footer promises STOPP even when the sender is alphanumeric and cannot receive replies. | `src/app/api/sms/webhook/route.ts`, `src/lib/sms/client.ts` | REQ-WDR-002, REQ-WDR-009, REQ-SCH-013, REQ-INT-009 | do-not-repeat |
| BL-15 | high | Withdrawal and status changes do not stop delivery. The scheduler ignores `Patient.status`; discharge neither cancels schedules nor revokes tokens; `withdrawConsent` cancels only `pending`. | `src/lib/sms/scheduler.ts`, `src/lib/consent/state-machine.ts` | REQ-WDR-001, REQ-SCH-007 | do-not-repeat |
| BL-16 | high | `cleanup-expired-tokens` hard-deletes expired tokens. That destroys the evidence of unopened links (the adherence denominator). Once any token has children it fails every night on FK RESTRICT. A naive cascade fix would delete outcome data. | `src/jobs/sms-worker.ts` | REQ-DAT-007, REQ-SEC-014 | do-not-repeat |
| BL-17 | high | `enforce-retention` runs daily, not monthly as documented. It deletes `audit_log` rows older than 5 years, which collides with the immutability trigger. It purges journal entries per entry (contactAt + 10 years) rather than from the latest note. No rule exists for research data, which is kept identifiable indefinitely. | `src/jobs/sms-worker.ts`, `scripts/audit-triggers.sql` | REQ-DAT-007, REQ-AUD-003, REQ-SEC-014 | do-not-repeat |
| BL-18 | high | Delivered content cannot be reconstructed. `Material.version` is cosmetic and never recorded at delivery; the patient page renders live content. The editor's PUT deletes and recreates every form field on each save, which nulls `FormResponse.formFieldId` and cascade-deletes branch rules. | `src/app/api/materials/[id]/route.ts`, `src/app/[locale]/(patient)/material/[token]/page.tsx` | REQ-INT-001, REQ-INT-002, REQ-INT-003 | do-not-repeat |
| BL-19 | high | Form submission is weak. There is no server-side value validation, no idempotency (duplicates allowed) and no `maxAccesses` enforcement. Submission is authorised by the AccessToken UUID exposed to the browser, and empty strings are stored for unanswered fields. | `src/app/api/form-responses/route.ts` | REQ-ASM-003 | do-not-repeat |
| BL-20 | medium | Scoring is duplicated in two places. It matches only Swedish option text (English answers get a silently wrong total), cannot reverse-score, and highlights severity labels. | `src/components/admin/patient-responses-tab.tsx`, `src/app/api/integration/education/responses/route.ts` | REQ-ASM-001, REQ-ASM-002, REQ-ELG-002 | do-not-repeat |
| BL-21 | medium | Interaction timestamps are client-supplied. `validateToken` increments `accessCount` on every render, so link previews consume accesses. The participant-side `ConsentBanner` POSTs to a session-only route (401), so the consent is never stored. | `src/app/api/interactions/route.ts`, `src/lib/tokens/generate.ts`, `src/components/patient/consent-banner.tsx` | REQ-SCH-011, REQ-ASM-003, REQ-PRV-003 | do-not-repeat |
| BL-22 | medium | Participants see a completion percentage (`GroupProgressBar`) and bundle "X av Y" with a percentage, but no regulatory document assesses these. | `src/components/patient/group-progress-bar.tsx`, `src/lib/materials/group-progress.ts` | REQ-INT-007 | do-not-repeat |
| BL-23 | high | The unread-responses queue is capped at `take: 50` and reports the capped count as the total; it covers only the owning therapist. With daily submissions, unreviewed items silently drop out. | `src/app/api/patients/unread-responses/route.ts` | REQ-SAF-002 | do-not-repeat |
| BL-24 | medium | Veckoöversikt: a `pending` row is written before the consent check; delivery status is never updated; history is never readable; AI opt-out defaults to `true`; the PII scrubber does not mask names. | `src/app/api/patients/[id]/weekly-review/route.ts`, `src/lib/ai/pii-scrub.ts`, `prisma/schema.prisma` | REQ-FBK-002, REQ-FBK-003, REQ-FBK-006 | do-not-repeat |
| BL-25 | medium | Export is the identifying per-patient Art. 20 JSON. It crashes for patients with bundle schedules and omits weekly reviews. | `src/app/api/export/route.ts` | REQ-DAT-001, REQ-DAT-009 | do-not-repeat |
| BL-26 | high | Backups: there is no base backup and no working PITR (`restore.sh --pitr` is a stub). WAL is copied plaintext to a local volume. `backup-wal.sh` cleans the wrong path and is not in cron. `backup-verify.sh` queries the dropped `invoices` table. awscli is not installed. The documented RPO of 1 h is not met. | `scripts/*backup*`, `scripts/restore.sh`, `docker/pg-config/postgresql.conf` | REQ-OPS-002, REQ-OPS-011 | do-not-repeat |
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
| BL-41 | medium | Field crypto: `src/lib/db/encryption.ts` accepts an `HMAC_KEY` of any length or format, with no 32-byte check (`Buffer.from(hex)` silently truncates non-hex input, giving a short or empty blind-index key). `decryptFields` returns the ciphertext, or a blank, on a decryption failure instead of throwing. journalsystem's copy has fixed both. | `src/lib/db/encryption.ts` | REQ-SEC-012 | do-not-repeat |

## 6. History

| Date | Version | Change |
|---|---|---|
| 2026-12-09 | 0.1 | Source register, regulatory constraints RC-01…RC-28, baseline defect register BL-01…BL-40, requirements (148) |
| 2026-12-10 | 0.2 | Re-based on the separate study system; 157 requirements; BL register turned into a do-not-repeat specification; rule 1 accepts BL-/Q- references as sources |
| 2026-12-10 | 0.3 | Review batches 1–2: rules 6–9; Coverage column; SRC-LAW-13…19, SRC-GUIDE-10/11 and REQ-RND-008 (added earlier the same day); SRC-APP-27, SRC-LAW-20/21, SRC-GUIDE-12/13 and amended SRC rows; RC-03/-05/-17/-18; 25 new REQs (GOV-011/012, ENR-007/008, RND-009, SCH-018, ASM-009, DAT-013, DEV-001…004, WDR-008…010, PRV-008, SEC-011…014, AUD-005/006, OPS-011/012, DOC-008), 183 in total; REQ-OPS-008 moved to WP05; BL-08 reworded; BL-41. Finisher pass: REQ-CON-002 (participant takes over the prospect's key), REQ-PRV-003 (per-purpose consumption), REQ-FBK-001 (`compose_key`), REQ-DAT-001 (export-grants catalogue test); SRC-LAW-12 scope and status (operator status EXT) |
