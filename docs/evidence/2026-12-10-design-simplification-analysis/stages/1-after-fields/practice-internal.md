# Internal existing-practice dossier — Afa Dnr 20260248 study system

**Date:** 2026-12-10 · **Type:** analysis only (read-only; no repository file changed) · **Scope:** what is *already committed* (approved application, study flow) or *already in place* (the owner's systems journalsystem and Egenvård, the huvudman's own archive rules on file, the PI group's earlier trials), so that plan questions can be closed by "what is being done already" instead of legal analysis.

**Sources read:** `study-core/docs/evidence/source-documents/afa-ansokan-dnr-20260248.pdf` (12 pp., page = footer "N av 12") and `studiedesign-rct.pdf`; `traceability-matrix.md` §2.1/§2.3; `implementation-plan.md` §2–§4, §7, §10, §11 (WP05, WP19, WP20), §15, §16; RDR-11, RDR-21; `governance/*`; `correspondence/utkast-2026-12-10.md`; `evidence/2026-12-09-codebase-mapping/*`; `evidence/2026-12-10-region-archive-mapping/*`; Egenvård `docs/regulatory/*`, `docs/operations/*`, `docs/correspondence/*`, `docs/studies/afa-20260248/README.md`; journalsystem `CLAUDE.md`, `docs/*` (ISMS, registerförteckning, personuppgiftsbiträden, DPIA, incident, DR, drills, deployment, operations calendar, change control, lifecycle, 2FA ADR, BankID notes, Läkemedelsverket reply, plans).

**Web (2026-12-10):** one standard search found the PI group's 2025 factorial trial (cited in the application, p.6) registered as ClinicalTrials.gov NCT05826002. The record itself (clinicaltrials.gov) and the article (www.ncbi.nlm.nih.gov, PMC12238518) could not be fetched: both hosts are outside this session's allowed network and would have to be allowed in the session's network settings. The sponsor attribution below therefore rests on a search-result summary only (weak).

**Two corrections to the task premise.**
1. Only **journalsystem** is in production use (Klara Psykiatri org runs evidenced 2026-04-18 and 2026-04-22). **Egenvård is dormant** ("dormant since 2026-04-16 and its CI has never been green", plan §2) and processes no study data; its regulatory documents are **templates or unsigned self-assessments** (DPA "Status: TEMPLATE"; DPIA "pending v2.4 legal review"). They are reusable as *text*, not as *executed contracts*.
2. No executed contract with any sub-processor is evidenced in either repository. journalsystem's ISMS says "DPA med alla biträden" (A.5.19), but its infosec policy lists 46elks DPA status as "[Status per organisation]", and its registerförteckning and DPIA are per-organisation templates ("[Fylls i per organisation]"). What Klara Psykiatri has actually signed must be confirmed (one email to Klara/owner).

---

## 1. The twelve biggest levers (summary)

| # | Lever | Closes / shrinks | Proposal |
|---|---|---|---|
| L1 | Application names **Region Stockholm, Centrum för psykiatriforskning** as medelsförvaltare (p.3) | Q-02, JF-15, JF-22, all "only if Region" branches | assume-default Region Stockholm; confirm-fact with PI (huvudman named in the EPM application) |
| L2 | Approved budget has **no line** for system build, hosting, pen tests, accessibility audit, legal opinions, archive charges or insurance; only SMS 25 000 kr (p.10–11) | Q-22 and every legal-opinion item | confirm-fact (PI/Klara: who pays); treat each paid legal opinion as needing an explicit justification |
| L3 | Application commits Klara Psykiatri to the SMS infrastructure and post-project maintenance at cost (p.8); its written **Intyg Klara Psykiatri** is an attachment (p.12) | Q-03, Q-21, Q-23, RSK-16 | confirm-fact: obtain the Intyg (SRC-APP-27) |
| L4 | **Klara already runs journalsystem** (TypeScript/Next.js + PostgreSQL + Docker Compose, backups, WAL, PITR, cron watchdog) in production | RSK-16, ADR A3 Django fallback, Q-23, Q-26 | simplify: drop the Django fallback work; confirm-fact |
| L5 | Huvudman's own **BG-plan Forskningsverksamhet 3.0** already sets retention for most record types (e.g. Samtycken 10 år efter projektavslut); only 12 types NOT COVERED | Q-17, Q-40, JF-07, JF-19, JF-20, JF-21 | assume-default BG-plan rows; samråd/gallringsframställan only for NOT COVERED |
| L6 | journalsystem **DPIA practice**: keys in 0600 env on the host + vault held by ≥2 persons; concluded no IMY prior consultation | Q-26 (KMS/HSM sub-question), RDR-21 pt 7 | assume-default: no KMS/HSM |
| L7 | Owner already asked **46elks** for an Art. 28 DPA (2026-03-09), no reply; Egenvård DPIA R10 rule: if refused, document and accept residual risk; journalsystem points to 46elks's published terms | Q-04, JF-16, RSK-10, BL-39 | confirm-fact (send letter A; read 46elks's published DPA); huvudman-decision only if refused |
| L8 | Egenvård **46elks control set** (neutral sender, minimised traffic history, one named credential holder, manual access log, quarterly checks) | RDR-21 pt 8, REQ-PRV-001 | keep — reuse as is |
| L9 | Application commits to **"no login"** and **written + oral information** | Q-10, REQ-ASM-009, participant BankID | assume-default oral call + SMS link; defer the birth-year check to G4 |
| L10 | Application: clinician **monitors and refers** ("hänvisa ... till ordinarie vård eller företagshälsovård"); MFA is mandatory for all staff anyway (REQ-SEC-004) | JF-01, Q-08, RDR-11, RDR-05 MFA fallback | robust-design: no journal module + referral by advice + MFA for all; confirm-fact on clinicians' employer |
| L11 | journalsystem's actual MFA is **email-OTP**; BankID/Idura is optional and Idura "has billing conflicts and needs to be replaced" | REQ-SEC-011 BankID, Idura sub-processor, Q-24 | simplify: TOTP-only staff MFA; defer BankID/Idura |
| L12 | journalsystem runs production **with no pen test** (ISMS A.8.29 "Delvis"); plan has an internal inconsistency (REQ-SEC-009 one test before G5 vs WP18-T03/Q-22 two) | Q-22, REQ-SEC-009/010 | simplify: threat model + ZAP before G3, one external test before G5 |

---

## 2. What the approved application already commits (SRC-APP)

Page numbers are the footer "N av 12". Quotes are verbatim from the PDF text layer.

| ID | Topic | What is committed | Quote (page) | Bears on | Proposal |
|---|---|---|---|---|---|
| A01 | Forskningshuvudman / controller | Grant administrator is Region Stockholm, Centrum för psykiatriforskning. Medelsförvaltare is not automatically huvudman (roles memo), but it is the strongest documentary signal | "Medelsförvaltare … REGION STOCKHOLM … Centrum för psykiatriforskning" (p.3) | Q-02, JF-15, JF-22, RDR-21 pt 11–13 | assume-default Region Stockholm; confirm-fact with PI which huvudman the EPM application names |
| A02 | Ethics approval per sub-study | Every sub-study goes to EPM before it starts; three ethics applications budgeted | "Samtliga delstudier i projektet kommer att genomgå etikprövning via Etikprövningsmyndigheten innan de påbörjas." (p.1); "Etikansökningar, tre stycken 10 000 5 000 0" (p.10) | Q-01, REQ-GOV-001, RC-14 | keep (Q-01 default = three applications) |
| A03 | Ethics status | Not yet reviewed | "Har etikprövning genomförts? Kommer prövas" (p.2) | G2, SRC-APP-08 | keep |
| A04 | Consent procedure | Informed consent after written **and oral** information | "baseras på informerat samtycke efter skriftlig och muntlig information" (p.1) | RDR-12, REQ-ENR-004, REQ-CON-002, Q-10 | keep; assume-default oral call + written text + SMS consent link |
| A05 | Withdrawal | Any time, no reason | "Deltagaren har när som helst rätt att avbryta sitt deltagande utan att ange skäl." (p.1) | RDR-15, REQ-WDR-001/003, Q-30 | keep |
| A06 | No individual data to employer/union | Promise in the application; group-level results and de-identified quotes only | "Vi garanterar att inga individuella data eller svar kommuniceras till deltagarnas arbetsgivare eller fackliga företrädare" (p.1) | REQ-DAT-010, REQ-PRV-005, Q-20 | keep (already the plan default) |
| A07 | Safety routine | One clinician monitors continuously and refers on serious deterioration to ordinary care or företagshälsovård | "En kliniker övervakar löpande deltagarnas data och det finns en fastställd rutin för att fånga upp och hänvisa deltagare …" (p.1) | RDR-10, RDR-11, REQ-SAF-001/009, Q-08, JF-01, JF-03 | keep the routine; robust-design for the journal question (see B30) |
| A08 | Login-free tokens; "krypterade länkar"; "anonymitet" | Participant access is login-free by design | "unika, krypterade länkar (tokens). Detta möjliggör en tröskelfri användning ("no login")" (p.1) | Q-10, RDR-12, RDR-22 pt 2, REQ-ASM-009 | keep no-login; BankID for participants would depart from the application; wording correction already in RDR-22 |
| A09 | Hosting location | EU servers, nothing stricter | "data lagras på säkra servrar inom EU" (p.1) | RDR-21 pt 1, Q-04 | huvudman-decision: the plan's "Swedish-owned, Swedish DC, no US-headquartered provider" goes beyond the application (see B08) |
| A10 | Age range | 16–25 | "unga anställda (16–25 år) i detaljhandeln" (p.3) | Q-09, RDR-13, REQ-CON-007 | keep (owner direction; PI confirms at G0) |
| A11 | Pilot purpose | Technical testing and user experience, n=20 | "Först görs en pilotstudie (n=20) för teknisk testning och utvärdering av användarupplevelse." (p.3) | REQ-RND-007, Q-31, Q-12 (pilot timepoints) | keep; Q-31 assume-default interviews only (no UX item in the system) |
| A12 | Follow-up anchor | Internally ambiguous: p.4 "efter avslutad insats" vs p.6 "efter 3, 6 och 12 månader" | "vid uppföljning 3, 6 och 12 månader efter avslutad insats?" (p.4) | Q-12, REQ-SCH-009 | huvudman-decision (PI); default R anchor; record in departures table |
| A13 | Feasibility metric | >70 % completed modules/answers | "(definierat som >70 % genomförda moduler/svar)" (p.4) | REQ-DAT-013, RDR-18 | keep (computed offline from the export) |
| A14 | Content | Recovery, sleep (KBT-I principles), personal goal from a recommended list | "Ett självvalt beteende utifrån en lista med rekommenderade aktiviteter" (p.5) | RDR-16, RDR-17, Q-29, REQ-INT-006 | keep |
| A15 | Delivery model | Daily SMS reminders with unique links; clinician feedback by SMS twice a week; otherwise automated; "very low time" | "Deltagarna får dagliga SMS-påminnelser med unika länkar för registrering, och en kliniker ger personlig feedback via SMS två gånger i veckan." (p.5) | RDR-03, RDR-05, Q-13 | keep; Q-13 assume-default calendar; keep SLA/rota minimal ("till mycket låg tidsåtgång") |
| A16 | Co-design | Content, tone and timing co-created with the target group | "innehåll, tonläge och tidsintervaller att samskapas med representanter från målgruppen" (p.5) | Q-14, REQ-INT-011, REQ-SCH-010 | defer Q-14 details to G3 (co-design output) |
| A17 | Wait-list | Gets the intervention after the main measurement | "får tillgång till insatsen efter avslutad huvudmätning" (p.5) | REQ-SCH-008 | keep |
| A18 | Recruitment and ads | Industry channels and social partners at workplaces; phase 2 adds targeted social-media ads at **16–25** | "riktad annonsering i sociala medier som frekventeras av målgruppen 16-25 år" (p.6) | Q-16, JF-10, RDR-12 pt 1 | the plan default (ads 18–25 only) is a departure from p.6 → departures table (REQ-GOV-012) |
| A19 | Ad budget | "annonsering" is named in the budget motivation (p.9) but has **no amount** in the cost tables (p.10) | "Övriga kostnader: tre etikansökningar, SMS-trafikavgifter, annonsering, fokusgruppsersättning, referensgruppsmöten samt internationell konferens." (p.9) | Q-16, JF-10, RSK-22 | confirm-fact (PI: will paid ads run at all?); if not, defer JF-10 to G4 or cut |
| A20 | Outcomes and collection mode | Digital self-report at T0, 4 w, 3, 6, 12 m; primary = recovery behaviours "registreras via SMS-plattformen" + ISI; secondary stress, turnover intention, sickness absence; LMM, ITT | "Kvantitativa data samlas in via självskattningsformulär digitalt …" (p.6) | RDR-20, Q-05, Q-06, Q-33 | Q-05 huvudman-decision (RDR-20 departure); Q-06 assume-default: no register linkage, no personnummer; Q-33 assume-default reminder only |
| A21 | Statistics staffing | One co-applicant brings "statistisk kompetens" at 10 %; no second statistician budgeted | "… samt statistisk kompetens." (p.6) | Q-11, RDR-14 | confirm-fact (PI: who is the unblinded randomisation statistician) |
| A22 | "Interna tester" | Existing stability evidence is journalsystem's (owner, 2026-12-10) | "Interna tester har verifierat stabiliteten i den valda SMS-interventionen utan krav på inloggning." (p.6) | RDR-22, REQ-GOV-010 | keep (disclosure already planned) |
| A23 | Reference group | Unions and employer side, set up at project start; reviews content; helps recruitment | "En referensgrupp med representanter från fackförbund och arbetsgivarparten etableras vid projektstart." (p.7) | REQ-DAT-010, REQ-ENR-001, Q-18 (PPI) | keep; use as PPI evidence (Q-18) |
| A24 | Klara Psykiatri as tech partner | System "developed with" Klara; "färdig och säker it-infrastruktur" | "Det tekniska systemet har utvecklats tillsammans med vårdgivaren Klara Psykiatri." (p.8) | Q-03, RDR-22 | assume-default Klara as processor/operator |
| A25 | Post-project maintenance | Klara keeps the SMS system updated and secure, at cost | "Klara Psykiatri ansvarar för att SMS-systemet hålls uppdaterat och följer gällande krav på datasäkerhet." (p.8) | Q-03, Q-21, RDR-02 | confirm-fact (Intyg, A30) |
| A26 | Budget for IT | SMS traffic only: 5 000/15 000/5 000 kr; no system, hosting, test, audit, legal, archive or insurance lines; total 4 106 626 kr | "SMS Trafikavgifter 5 000 15 000 5 000" (p.10) | Q-22, REQ-SEC-009, REQ-ACC-001, JF-01…23 | confirm-fact (PI/Klara: funding); weigh every paid opinion against this |
| A27 | Participant incentives | Only focus-group compensation | "Ersättning fokusgrupp 5 000 0 0" (p.10) | Q-16 (incentives) | assume-default: no pilot/RCT incentives |
| A28 | Doctoral student partly clinical | Remaining doktorand time financed "externally/clinically" | "Resterande tid för doktorand finansieras externt/kliniskt." (p.9) | Q-08, Q-13, Q-23 | confirm-fact (PI: clinicians' employer and capacity) |
| A29 | Gender | Men and women; sex-specific analyses | "Genom att inkludera både män och kvinnor i studierna och genomföra könsspecifika analyser" (p.2) | REQ-ASM-007, REQ-RND-008/009, Q-11 | keep (self-reported kön item and stratum) |
| A30 | Klara's written commitment | Attached to the application, not on file | "Intyg Klara Psykiatri - Intyg Klara.pdf" (p.12) | SRC-APP-27, Q-03, Q-21, Q-23 | confirm-fact: PI sends the file (one email) |
| A31 | Eligibility signal | Population "elevated levels of stress and sleep problems"; follow-up "sickness absence and sustained behavior change" | "Young people in retail with elevated levels of stress and sleep problems" (study flow) | Q-07, RDR-08, REQ-ELG-002 | huvudman-decision (cut-offs) |
| A32 | Publication | Three OA articles via library agreement | "Open Access sker via biblioteksavtal." (p.9) | Q-18 | keep |
| A33 | Prior SMS practice of the group | The group's own trials with automated SMS in digital self-help | "Vi har också visat att automatiserade meddelanden via SMS kan ha en viktig betydelse för att bibehålla engagemang" (p.6) | Q-02, Q-18, Q-19, JF-11 | confirm-fact (see D01) |
| A34 | What the application is silent on | No mention of insurance for participants, archive/retention, guardians, secrecy, journal, controller/processor, DPO or the SMS provider (term search over the 12 pages: "arkiv", "gallr", "vårdnadshavar", "sekretess", "personuppgiftsansvar", "biträd", "46elks" = 0 hits; "försäkr" only as "Afa Försäkring"/"försäkringssystem") | — | Q-04, Q-09, Q-17, Q-19, JF-02, RDR-11 | these are free choices not constrained by the application; choose cheapest compliant default |

---

## 3. What the owner's systems already have (reusable controls, contracts, templates, routines)

Status legend: **as is** = reuse without change; **adapt** = reuse the text/script with edits; **not reusable**.

### 3.1 Production evidence and operator capability

| ID | Finding | Source | Quote | Bears on | Proposal |
|---|---|---|---|---|---|
| B01 | journalsystem is in production at Klara Psykiatri: a cron-watchdog run on the klarapsykiatri host showed daily backup, weekly base backup and WAL archiving OK (2026-04-18); per-org migration baseline done on klarapsykologi-platform (2026-04-22) | journalsystem `docs/journalsystem-recommendations.md` §1b; `docs/plans/pitr-followups-plan.md` | "Observed output during a run on klarapsykiatri (2026-04-18)" | Q-03, Q-23, RSK-16 | confirm-fact (who operates it day to day); evidence Klara already runs this class of stack |
| B02 | That stack is TypeScript (Next.js) + PostgreSQL 17 + Docker Compose + Caddy, operated via platform-admin | journalsystem `CLAUDE.md` Stack; `docs/deployment.md` §1 | "PostgreSQL 17 (med WAL-arkivering för PITR)" | RSK-16, ADR A3, Q-26 | simplify: the Django variant (ADR A3) and its pre-approval need not be prepared; keep only the 2027-01-31 written confirmation |
| B03 | Fleet tooling: one instance per organisation with its own DB, keys, domain, backups | Egenvård `docs/operations/multi-org.md`; journalsystem `CLAUDE.md` Multi-Org | "Each organisation gets its own database, encryption keys, domain, and backups — providing complete data isolation by design." | RDR-21 pt 11, plan §7.7 | assume-default: one instance per controller is standing practice |
| B04 | Egenvård is dormant and holds no study data; study moved out | Egenvård `docs/studies/afa-20260248/README.md`; plan §2 | "No study data are processed here, and no study feature is added to Egenvård." | RDR-02 | keep |

### 3.2 Hosting, backup, DR

| ID | Finding | Source | Quote | Bears on | Proposal |
|---|---|---|---|---|---|
| B05 | Hosting rule in practice: Swedish data centre; recommended GleSYS, Binero, City Network, Bahnhof (same list as RDR-21 minus Safespring); VPS DPA "Krävs — per organisation" | journalsystem `docs/deployment.md` §1; `docs/personuppgiftsbitraden.md` | "Rekommenderade leverantörer: GleSYS, Binero, City Network, Bahnhof." | Q-04, RDR-21 pt 1, BL-40 | confirm-fact: which VPS provider hosts Klara's journalsystem and whether a DPA is signed; assume-default the same provider for the study |
| B06 | Backup chain in production: daily pg_dump + weekly base backup + WAL every 5 min, AES-256-CBC client-side, S3 with Object Lock COMPLIANCE, write-only key; local 90 days | journalsystem `docs/katastrofaterhamtning.md` §2 | "Backblaze B2 (extern) \| Krypterade filer + checksummor \| Konfigurerbar (Object Lock) \| Write-only nyckel, COMPLIANCE-lås" | REQ-OPS-002, WP05-T02, plan §10.1 | keep (port as planned) |
| B07 | RPO/RTO already documented | same | "RPO … < 5 minuter med WAL-arkivering + veckovis basebackup" | REQ-OPS-002, WP05 acceptance | keep |
| B08 | Backup provider in practice is **Backblaze B2 EU (Frankfurt)**, a US-headquartered company, holding client-side-encrypted backups; RDR-21 pt 1 removes it ("No US-headquartered provider in any data path"). The scripts already take "Backblaze B2, Hetzner, or any S3-compatible provider" | journalsystem `docs/registerforteckning.md` §2.9; `scripts/backup.sh` l.19 | "Mottagare \| Backblaze B2 (extern lagring)" | RDR-21 pt 1, Q-04, plan §7.8 | robust-design (S3-compatible endpoint is configuration); huvudman-decision whether the Region accepts a US-HQ provider for ciphertext only; default: the Region's choice, otherwise a Swedish S3 with Object Lock |
| B09 | PITR drill is standing practice and has caught real bugs | journalsystem `docs/plans/backup-and-wal-hardening.md` | "The three-pass drill caught three real bugs in `pitr-restore.sh` that had been latent since the PITR support was first added" | REQ-OPS-002, REQ-OPS-011 | keep |
| B10 | Ops guards exist: cron-watchdog every 6 h with alert heartbeat, env-parity test, deploy-update `{}` guard and re-exec, `.env.prod` 0600 healing | journalsystem `CLAUDE.md` Backup & Recovery, Scripts | "Cron watchdog (`scripts/cron-watchdog.sh`) — runs every 6h" | REQ-OPS-003, REQ-OPS-005, REQ-SEC-007 | keep (port as planned) |
| B11 | OS patching practice: unattended-upgrades, no auto-reboot, manual kernel reboot runbook | journalsystem `docs/kernel-updates.md` | "Servern är provisionerad med `unattended-upgrades` och flaggan **`Automatic-Reboot "false"`**" | WP05-T07, plan §7.9 (patches outside the send window) | keep (as is) |

### 3.3 Sub-processors and 46elks

| ID | Finding | Source | Quote | Bears on | Proposal |
|---|---|---|---|---|---|
| B12 | Sub-processor register format exists, with [VERIFIERA] markers for unverified vendor facts | journalsystem `docs/personuppgiftsbitraden.md` v1.2 | "46elks (valfritt) \| SMS-leverans av formulär och intag \| Telefonnummer + formulärlänk (inga kliniska uppgifter) \| Sverige \| [46elks DPA](https://46elks.se/privacy)" | WP19-T05, Q-04 | adapt (study list: VPS, S3, 46elks, uptime monitor, SMTP relay) |
| B13 | Klara already sends patient SMS via 46elks relying on 46elks's published terms; whether a signed DPA exists is not recorded | journalsystem `docs/informationssakerhetspolicy.md` sub-processor table | "46elks (valfritt) \| SMS-leverans \| [Status per organisation]" | Q-04, JF-16, BL-39 | confirm-fact (Klara: what 46elks agreement is in place) |
| B14 | The owner asked 46elks for an Art. 28 DPA on 2026-03-09; no reply recorded; follow-up letter A is drafted | Egenvård `docs/correspondence/46elks-dpa-request.md`; study-core `correspondence/utkast-2026-12-10.md` §A | "**Datum**: 2026-03-09" | JF-16, RDR-21 pt 2, RSK-10 | confirm-fact: send letter A now (no analysis needed first) |
| B15 | Existing decision rule if 46elks refuses: document their position and accept residual risk | Egenvård `docs/regulatory/dpia.md` R10 | "if refused, document their position here and treat as accepted residual risk" | RDR-21 pt 2 | huvudman-decision only if 46elks refuses; default: accept 46elks's standard DPA if it has the Art. 28(3) clauses |
| B16 | 46elks dashboard control set (mandatory at deployment) plus quarterly checks | Egenvård DPIA R13 and §9.2 | "(2) Use a neutral SMS sender name (e.g., "Info") that does not reveal a therapy relationship; (3) Treat 46elks API credentials with the same sensitivity as `FIELD_ENCRYPTION_KEY`" | RDR-21 pt 8, REQ-PRV-001 | keep (as is; drop its "60-day LEK" figure per plan §10.3) |
| B17 | Webhook secret travels in the URL query; control = redact query strings, rotate yearly | Egenvård DPIA R14 | "Server access logs must be configured to redact query strings." | plan §7.6, REQ-PRV-003 | keep (already in plan) |
| B18 | Delivery-receipt webhook pattern in production: IP-allowlisted, `whendelivered` wired | journalsystem `CLAUDE.md` Integrations | "Delivery callbacks land at `POST /api/webhooks/46elks/delivery` (IP-allowlisted, no signature)." | REQ-SCH-013, plan §10.2 | keep (port as concept) |
| B19 | A separate 46elks number per system is standing practice | journalsystem `docs/deployment.md` §2 | "Använd ett ANNAT 46elks-nummer än Terapistod/Materialsystemet om båda systemen driftsätts." | Q-24, RDR-21 pt 10 | assume-default: dedicated study account and number |
| B20 | 46elks is Swedish; no third-country transfer argued in practice | Egenvård DPIA §5.1; DPA §13.2 | "Sub-processor 46elks AB is based in Stockholm." | RC-25, Q-04 | keep |

### 3.4 Contracts and records templates

| ID | Finding | Source | Quote | Bears on | Proposal |
|---|---|---|---|---|---|
| B21 | Complete Art. 28(3)(a)–(h) DPA template in English: instructions, confidentiality, Art. 32 annex, sub-processors (30-day notice), DSR assistance, breach (24 h), return/deletion, audit, Swedish law, Stockholms tingsrätt. Never executed; controller row names a psychotherapist | Egenvård `docs/regulatory/data-processing-agreement.md` v1.2 | "**Status**: TEMPLATE — Must be executed between each Customer (Controller / vårdgivare) and the Operator of Egenvård (Processor) before processing begins." | WP19-T05, RDR-21 pt 13, Q-27 | simplify: first confirm-fact whether the Region requires its own standard PUB-avtal; if yes, use it and write only a study annex; if no, adapt this template |
| B22 | Breach notice to controller in practice: 24 h (template); the plan default is ≤ 8 h | Egenvård DPA §9.1; plan Q-27 | "in any event **within 24 hours**" | Q-27, WP05-T09, REQ-OPS-008 | confirm-fact: take the deadline from the controller's standard PUB-avtal / NIS2 procedure |
| B23 | Art. 30 record for a research-institution controller with Art. 9(2)(j) and ethics pre-condition | Egenvård `docs/regulatory/article-30-records.md` Segment 2 | "**Art. 9(2)(j)** — scientific research processing with appropriate Art. 89(1) safeguards, contingent on prior Etikprövning approval" | WP19-T07, Q-02 | adapt as Art. 30 input (the controller keeps its own register) |
| B24 | Art. 30 field layout per activity; a per-organisation template | journalsystem `docs/registerforteckning.md` v1.1 | "\| Organisation \| [Fylls i per organisation] \|" | WP19-T07 | adapt |
| B25 | DPIA template with IMY criteria, D-risks, measures, residual risk, Art. 36 conclusion; it concluded no prior consultation for psychiatric journal data with personnummer | journalsystem `docs/dpia.md` §1.1, §7.1 | "Förhandssamråd med IMY bedöms **inte** nödvändigt" | WP19-T06, RSK-15, Q-26 | adapt as the DPIA input skeleton; assume-default that keys-on-host does not by itself force Art. 36 |
| B26 | Key custody in practice: `.env.prod` 0600 on the server + encrypted platform-admin vault; ≥2 persons hold the vault password | journalsystem `docs/katastrofaterhamtning.md` §key table; DPIA §5.2 | "**Minst två personer i organisationen ska ha tillgång till vault-lösenordet.**" | RDR-21 pt 7, Q-26, plan §7.6 | assume-default: no KMS/HSM; keep the off-host backup key |
| B27 | Key rotation runbook exists | Egenvård `docs/regulatory/key-rotation-procedure.md` v1.1 | "# Nyckelrotation — FIELD_ENCRYPTION_KEY, HMAC_KEY och JOURNAL_SIGN_KEY" | WP05-T09, plan §7.6 | adapt (drop JOURNAL_SIGN_KEY) |
| B28 | Platform/sponsor split already written: sponsor owns the study's MDR qualification, ethics, consent | Egenvård IUD v2.2 §Research Instrument Framing; ToS §3.3 | "\| A study's MDR qualification (if the study sponsor's intended use makes therapeutic claims) \| The study sponsor — Egenvård takes no position \|" | RDR-01, RDR-02, REQ-GOV-009 | keep (wording source for the IPS) |
| B29 | Research privacy-notice paragraph exists; the youth notice is therapy-framed with 10-year PDL retention | Egenvård `privacy-policy-sv.md` §1; `privacy-policy-child-sv.md` | "Denna integritetspolicy är skriven så att du som är ung och går i terapi ska förstå" | WP19-T07, RDR-13 | adapt the adult paragraph; youth notice not reusable |

### 3.5 Clinical-boundary practice

| ID | Finding | Source | Quote | Bears on | Proposal |
|---|---|---|---|---|---|
| B30 | Journal duty is solved in practice by separation: the study system has no journal module; the vårdgivare documents in its own journal (Klara has journalsystem, a PDL journal; a Region unit has its own). MFA is mandatory for all staff anyway (REQ-SEC-004; journalsystem ISMS A.6.7) | RDR-11; journalsystem `docs/isms-scope.md` A.6.7 | "MFA krävs vid åtkomst över öppna nät (HSLF-FS 2025:57)" | JF-01, Q-08, RDR-11, RDR-05, RSK-09 | robust-design: the system design is the same whatever JF-01 says; the RDR-05 MFA fallback is already satisfied; confirm-fact which vårdgivare employs the clinicians |
| B31 | Läkemedelsverket reply already obtained: no förhandsbesked; showing raw answers "utan att på något sätt behandla denna data" can be decisive; walk MDCG 2019-11 rev.1 Figure 1 per Art. 2(1) indent; context can qualify a tool (#3); follow QMS/risk standards even if not a device (#6) | journalsystem `docs/läkemedelsverket-correspondance.md` | "Läkemedelsverket kan tyvärr inte lämna utlåtanden (förhandsbesked) i sakfrågor om det inte sker inom ramen för ett tillsynsärende" | RDR-01, RDR-02, SRC-GUIDE-02, WP19-T11 | keep (done; no new LMV inquiry needed) |
| B32 | IEC 62304-aligned lifecycle doc (Klass B) and ISO 14971 risk file exist as formats, following LMV #6 | journalsystem `docs/software-lifecycle.md`; `docs/risk-form-scoring.md` | "**Klassificering: Klass B**" | WP19-T09, RDR-01 | simplify: reuse the formats at the depth journalsystem uses |
| B33 | Click-to-send clinician message pattern and factual non-response list | Egenvård IUD §Veckoöversikt; §Unanswered Material Reporting | "The list displays only factual delivery status and does not perform clinical inference, scoring, prioritisation, or automated follow-up." | RDR-05, RDR-09, REQ-ASM-006 | keep (concept) |
| B34 | Per-item MDR boundary test pattern for content | Egenvård `adhd-parent-material-design.md`, `materialguide-ai.md` §9 | (pattern; see mapping eg-regulatory-docs REUSE) | WP10, REQ-INT-011, RDR-16/17 | adapt |

### 3.6 Security, access, incidents, change control

| ID | Finding | Source | Quote | Bears on | Proposal |
|---|---|---|---|---|---|
| B35 | MFA in practice is **email-OTP**; TOTP enrolment UI retired; BankID via Idura optional for clinicians | journalsystem `docs/adr/2026-08-06-2fa-method-strategy.md`; `CLAUDE.md` Auth | "**(b) — retire the TOTP advertisement, for now.**" | REQ-SEC-004, REQ-SEC-011 | simplify: TOTP as the one staff factor (already the plan's base) |
| B36 | Idura is flagged for replacement in the owner's own notes | journalsystem `docs/research-signicat-bankid.md` | "Idura has billing conflicts and needs to be replaced." | plan §7.8 (Idura), Q-24, REQ-SEC-011 | defer BankID/Idura (G4 or later; trigger: controller requires eID for staff) — removes one sub-processor |
| B37 | No pen test, no external audit in production practice | journalsystem `docs/isms-scope.md` A.8.29, §5 | "Ingen formell penetrationstest" | REQ-SEC-009, REQ-SEC-010, WP18-T03, Q-22 | simplify: threat model + ZAP baseline before G3 (REQ-SEC-010), one external pen test before G5 (REQ-SEC-009); fix the WP18-T03/Q-22 "two tests" inconsistency |
| B38 | Incident routine (classification, 6 steps, IMY 72 h) | journalsystem `docs/incidenthantering.md` v1.0 | "Uppfylla GDPR:s krav på anmälan till IMY inom 72 timmar" | WP05-T09, WP19-T10, REQ-OPS-008 | adapt (add processor → controller step and the NIS2 upplysning) |
| B39 | Swedish IMY and data-subject notice templates | Egenvård `docs/regulatory/breach-notification-procedure.md` | "#### Mall: Anmälan till IMY" | WP19-T10 | adapt (controller placeholder) |
| B40 | ISO 27001 SoA with 93 Annex A controls mapped | journalsystem `docs/isms-scope.md` v1.5 | "Tabellen nedan mappar ISO 27001:2022 Annex A-kontroller till implementering i systemet." | DPIA input, Q-27 (supply-chain assessment) | adapt as evidence for the controller's supply-chain assessment instead of a new analysis |
| B41 | Change classes Standard/Normal/Kritisk with approvers | journalsystem `docs/andringsstyrning.md` v1.0 | "\| **Kritisk** \| Hög risk, påverkar kryptering/behörighet/datamodell \| Verksamhetsansvarig + riskbedömning \|" | plan §13, playbook change classes | keep (already adopted) |
| B42 | Quarterly logguppföljning and an operations calendar (audit-log review, restore-drill confirmation, SMS delivery check) | journalsystem `docs/logguppfoljning.md` v1.4; `docs/operations-calendar.md` | "\| Jan, Apr, Jul, Oct \| **Kontrollera SMS-leverans** \|" | REQ-OPS-009, REQ-OPS-012, WP20-T01 | adapt (as is for cadence) |
| B43 | Leaver accounts are deactivated, never deleted | journalsystem `docs/operations-calendar.md` As Needed | "Employee leaves \| **Deactivate user** \| … Do NOT delete — audit trail must be preserved" | REQ-STU-002 | keep |
| B44 | Vulnerability-disclosure policy (security.txt) | journalsystem `docs/vulnerability-disclosure.md` | "RFC 9116 … (security.txt)" | WP05 | keep (as is) |
| B45 | CI, pre-commit, doc-consistency and env-parity guards already ported to study-core (WP00 done) | study-core `progress.md` WP00 | "T03 \| `tests/docs/study-traceability.test.ts` … \| ✅ done" | REQ-DOC-001…003 | keep (done) |
| B46 | No accessibility-statement practice in either system | journalsystem `docs/` (only UX audits) | — | Q-15, JF-12, REQ-ACC-002 | confirm-fact (the Region's web team publishes statements for its services); build to WCAG 2.2 AA regardless (robust-design) |

---

## 4. The huvudman's own rules already on file (only if a Region Stockholm authority is huvudman)

| ID | Finding | Source | Quote | Bears on | Proposal |
|---|---|---|---|---|---|
| C01 | BG-plan Forskningsverksamhet 3.0 already decides most retention: consents, primary data/databases 10 år efter projektavslut; approvals and protocols bevaras; empty questionnaire templates bevaras | `evidence/2026-12-10-region-archive-mapping/retention-format-map.md` rows 2, 3, 7, 8 | "Samtycken, Medgivanden → **10 år efter projektavslut** (s. 12)" | Q-17(a), Q-40, JF-07, JF-20 | assume-default: adopt the BG rows; state "10 år efter projektavslut, or bevaras if the controller so decides" in notices |
| C02 | Only 12 information types are NOT COVERED and need a gallringsframställan | `gap-analysis.md` ARC-07 | "Twelve information types not covered by BG-plan 3.0, so bevaras by default" | Q-17(b), WP19-T15 | keep (file the drafted framställan with the samråd) |
| C03 | Archive responsibility follows the huvudman named in the ethics application, settled by agreement | `gap-analysis.md` condition note | "the huvudman named in the ethics application "i regel" holds it" | Q-37, ARC-02 | assume-default |
| C04 | Archive formats are fixed by ARK 2026/92 (pipe-CSV or XML, PDF/A, WARC/WACZ) | `retention-format-map.md` "Archive format" | "RFC 4180 CSV in UTF-8, with "\|" as separator, one file per table" | Q-17(c), REQ-DAT-016, JF-21 | assume-default pipe-CSV + PDF/A; confirm-fact leveransspecifikation with Regionarkivet |
| C05 | Utlån (JF-17), registration (JF-18) and decommissioning deletion (JF-19) are questions Regionarkivet and the registrator answer in the samråd that the archive rules require anyway | plan Q-37, Q-38; non-negotiable "Archive rules" | — | JF-17, JF-18, JF-19, JF-22, RSK-24 | confirm-fact via the samråd and the registrator, not legal-opinion |

---

## 5. The PI group's own earlier practice

| ID | Finding | Source | Quote | Bears on | Proposal |
|---|---|---|---|---|---|
| D01 | The group's 2025 factorial RCT of digital self-help for insomnia (with automated reminders/prompts as a factor) is registered as ClinicalTrials.gov NCT05826002; the search summary lists it as run by Karolinska Institutet. Record not fetchable here | WebSearch 2026-12-10; https://clinicaltrials.gov/study/NCT05826002 | "Optimization of a Digital Self-guided Psychological Intervention for Insomnia: A Randomized Factorial Experiment" | Q-02, Q-18, Q-19, Q-10, JF-11, JF-15 | confirm-fact (PI, one meeting): which huvudman, registry, insurance, identity check, data platform and archive routine that trial used, and whether they carry over. Note: the KI attribution would pull against A01 |

---

## 6. Departures where the plan is stricter than the application or the owner's practice

| ID | Plan position | Application / practice | Bears on | Proposal |
|---|---|---|---|---|
| X01 | Ads only to 18–25 (Q-16 default) | Ads to 16–25 (p.6), and no ad money in the tables | Q-16, JF-10, REQ-GOV-012 | confirm-fact first (A19); if ads run, departures-table row |
| X02 | Swedish-owned IaaS in a Swedish DC; no US-HQ provider in any path (RDR-21 pt 1) | "inom EU" (p.1); practice: Swedish DC + Backblaze EU | Q-04, RDR-21 | huvudman-decision (B08) |
| X03 | Two external pen tests (WP18-T03, Q-22) | No pen test in practice; REQ-SEC-009 says one before G5 | REQ-SEC-009/010 | simplify (B37) |
| X04 | BankID via Idura for staff (REQ-SEC-011), Idura as sub-processor | Practice: email-OTP; Idura to be replaced | REQ-SEC-011, plan §7.8 | defer (B36) |
| X05 | Typed birth-year check on T2–T4 (REQ-ASM-009, if adopted) | "no login" (p.1); pilot has T0/T1 only (Q-12 default) | Q-10, RSK-18 | defer to G4 (RCT only) |
| X06 | Primary outcome as a questionnaire in both arms (RDR-20) | Primary outcome "registreras via SMS-plattformen" (p.6) | Q-05, RDR-20 | keep as a huvudman-decision (trial validity); departures-table row |
| X07 | Django fallback pre-approved (ADR A3, RSK-16) | Klara already runs a TypeScript/PostgreSQL stack (B01–B02) | RSK-16 | simplify (B02) |

---

## 7. What existing practice cannot answer (remaining genuine questions)

- **Q-05 / RDR-20** primary outcome in both arms: a trial-validity decision for the PI (huvudman-decision).
- **Q-07** eligibility cut-offs: protocol (huvudman-decision).
- **Q-12** follow-up anchor: the application is internally ambiguous (A12) (huvudman-decision).
- **Q-09 / JF-05** consent route for 16–17 and turning 18: decided by EPM through the application; the system is robust (age recompute, maturity record, guardian path off unless required).
- **JF-04 orosanmälan**: statutory duty; the Region and every vårdgivare already has a routine (inference, not in repo) → confirm-fact: adopt the clinicians' employer's existing orosanmälan routine in the safety SOP.
- **JF-02 OSL outsourcing**: the plan's own default (Klara staff hold no study role, plaintext access only where necessary) makes the assignment purely technical by the plan's reasoning (RDR-21 pt 3); the Region is likely to have a standard outsourcing assessment (inference) → robust-design + confirm-fact with the Region's DPO/information security, before any paid opinion.
- **JF-08 LOU**: the approved budget pays Klara nothing (A26) → confirm-fact with the Region's procurement function whether any contract with economic terms arises.
- **JF-11 insurance**, **JF-13 Afa terms**: confirm-fact (Region research office; Afa grant terms, which are not on file).
- **JF-23** (dataskyddslagen 4 kap. 3 §): the plan's default (delivery and safety declared as purposes separate from research) works whatever the answer; ask the controller's DPO first.

## 8. Limits

- Every legal statement above is the documents' own; nothing here is a legal conclusion or VER.
- Egenvård and journalsystem regulatory documents are self-authored templates; reuse means reusing their text and controls, not relying on them as approved by any controller.
- D01 rests on a search summary; clinicaltrials.gov and www.ncbi.nlm.nih.gov were not reachable from this session.
