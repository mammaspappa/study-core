# Source verification checklist — Afa Dnr 20260248 study system

**Version:** 0.5 (DRAFT — prepared by Claude Code; not verified by any human)
**Date:** 2026-12-11
**Owner:** the named human verifier(s) that the forskningshuvudman appoints (WP19-T01; G0 FH-09). None is appointed yet.
**Binds to:** `traceability-matrix.md` v0.10 §2 (source register, status codes VER, PRIM, EXT, INT, PEND)

## 1. What this checklist is

Claude Code prepared this checklist from the primary texts on file in `docs/evidence/primary-sources/`. For every SRC-LAW and SRC-GUIDE row of the source register it located each citation of that source in the plan set and the Swedish G0 drafts, found the passage in the primary text, quoted it verbatim (Swedish stays Swedish; "[…]" and "…" mark omissions; "/" separates passages that are separate in the source) and recorded a check result. A second review pass checked each finding against the texts before any correction was applied. The confirmed corrections are applied in traceability-matrix v0.5, regulatory-decision-records v0.6, implementation-plan v0.6, intended-purpose-statement v0.4, the ADR v1.3 and the Swedish G0 drafts (history rows of 2026-12-10). Version 0.2 rewrites the SRC-GUIDE-06 section against the CONSORT-EHEALTH article and V1.6.1 checklist that the owner supplied on 2026-12-10 (commit bb23376); its confirmed corrections are applied in traceability-matrix v0.6, regulatory-decision-records v0.7, implementation-plan v0.7 and the Swedish drafts samrådsunderlag and informationsredovisning v0.4.

**Only a named human can mark a source VER** (traceability-matrix §1 and the §2 legend; WP19-T01). Claude Code never sets VER and has filled in no sign-off field below. A completed sign-off here is a precondition for VER in the matrix, and CI rejects a VER Status cell that does not name a human, a role and a date, or whose sign-off below is not completed with the result VER (`tests/docs/study-traceability.test.ts`, REQ-DOC-005).

Check results distinguish what a text says from interpretation. A legal reading in the plan is never treated as contradicted by a text that is merely silent; such readings are marked "the plan's reading" or "interpretation" and are left to the human verifier or the legal opinions (JF-…, J-…).

**How a human verifies a section.** (1) Open each primary file listed (paths are relative to `docs/evidence/primary-sources/`; the SHA-256 is the one in the manifest; quote from the source file, the `.txt` beside it is a search copy). (2) For each row, find the pinpoint, compare the quote and decide whether the plan's statement, as corrected, is right. (3) Fill in the sign-off line of the section with your name, role, date and result. (4) If the result is VER, set the matrix Status cell to `VER (verified by <name>, <role>, <YYYY-MM-DD>)`; if corrections are needed, record them and leave the status as it is.

**Status codes after this round.** PRIM = the primary text is on file and every citation of the row has been located and quoted here; not yet checked by a named human. PRIM counts as unverified for every gate, like EXT. EXT = something the row relies on is not on file or a citation is unresolved; the matrix Status cell names it.

**Check-result vocabulary.** *supports*: the text says what the plan says. *partially — corrected*: the plan's statement was incomplete, imprecise or overstated and has been corrected in the named places. *contradicts — corrected*: the text says otherwise and the statement has been corrected. *not found — corrected*: no such statement exists in the cited text; the sentence was replaced. *no primary text*: the item cannot be checked from the files on file; the row stays EXT.

**Locations** refer to the documents as they stood at commit 74f7b69, before the round-4 corrections (line numbers may have moved); in the SRC-GUIDE-06 section they refer to commit bb23376. Abbreviations: M = `traceability-matrix.md`; RDR = `regulatory-decision-records.md`; P = `implementation-plan.md`; IPS = `intended-purpose-statement.md`; ADR = `adr/2026-12-10-study-system-architecture.md`; PB = `claude-code-playbook.md`; CL = `CLAUDE.md`; CHG = `changes/CHG-template.md`; FR = `governance/frågor-till-juridisk-bedömning.md`; RO = `governance/roller-och-dataflöden.md`; G0 = `governance/g0-beslutsunderlag.md`; GA = `governance/gallringsframställan.md`; IR = `governance/informationsredovisning-underlag.md`; SA = `governance/samrådsunderlag-regionarkivet.md`; SP = `regulatory/sponsor-mdr-kvalificering-mall.md`; SD = `system-description/v1.0-utkast.md`; BR = `correspondence/utkast-2026-12-10.md`.

## 2. Primary-text folders

| Folder | Contents | Manifest |
|---|---|---|
| `manual/` | Texts supplied by the owner or retrieved directly, 2026-12-10 | `manual/README.md` (file, source, SRC IDs, SHA-256) |
| `auto-2026-12-10/` | 132 source files and their `.txt` extractions, fetched 2026-12-10 | `MANIFEST.md`, `manifest.json` |
| `auto-2026-12-10b/` | 65 source files and their `.txt` extractions fetched in the citation check (round 4), 2026-12-10, copied unchanged from the session scratchpad; SHA-256 rechecked after the copy (130 of 130 match) | `MANIFEST.md`, `manifest.json` |

Three further texts were fetched in the verification but are **not** in the evidence set; a human adds them before the rows that need them can leave EXT: the Commission MDCG guidance page (SHA-256 `1e395d50c81f406503517671a11080bf62873796aee4a016ae2379377489fde6`; SRC-GUIDE-01, W-29), Dir. 2026:99 (data.riksdagen.se HEB199, SHA-256 `06b7d2928d3a0e59839d32dc23616b0e4c4070b046d62ca03719f4fc7fc4b837`; SRC-GUIDE-12, W-20) and a Riksdagen search record for bills citing SOU 2023:76 (SHA-256 `5f6ffdab3077464c667e9372ff4c037a2cddc82bdcd42fa837ed5d58c91f7796`; SRC-GUIDE-12, W-20).

## 3. Status summary

| SRC | Status (matrix v0.6) | Open item |
|---|---|---|
| SRC-LAW-01 | PRIM | — |
| SRC-LAW-02 | EXT | W-02 (Digital Omnibus legislative status) and W-16 (C-703/25 P status) have no primary text |
| SRC-LAW-03 | PRIM | — |
| SRC-LAW-04 | PRIM | — |
| SRC-LAW-05 | PRIM | — |
| SRC-LAW-06 | EXT | EN 301 549 V3.2.1 and V4.1.1 not on file (etsi.org not reachable); W-11 |
| SRC-LAW-07 | PRIM | — |
| SRC-LAW-08 | PRIM | — |
| SRC-LAW-09 | EXT | SFSR check and the later legislative steps of COM(2025) 1023 (W-01) have no primary text |
| SRC-LAW-10 | PRIM | — |
| SRC-LAW-11 | PRIM | — |
| SRC-LAW-12 | EXT | 46elks operator status (search extract only); W-22 and W-23 have no primary text |
| SRC-LAW-13 | EXT | MCFFS 2026:8, 2026:11 and 2026:12 (W-13) and bilaga 1 to förordning (2022:524) not on file |
| SRC-LAW-14 | PRIM | — |
| SRC-LAW-15 | EXT | W-21 (COM(2026) 590) has no primary text |
| SRC-LAW-16 | PRIM | — |
| SRC-LAW-17 | PRIM | — |
| SRC-LAW-18 | PRIM | — |
| SRC-LAW-19 | EXT | HFD 2024 not. 6 and Dir. 2026:116 not on file (W-19) |
| SRC-LAW-20 | PRIM | — |
| SRC-LAW-21 | PRIM | — |
| SRC-LAW-22 | PRIM | — |
| SRC-LAW-23 | PRIM | — |
| SRC-LAW-24 | PRIM | — |
| SRC-LAW-25 | EXT | KI's dokumenthanteringsplan not on file (ki.se not reachable) |
| SRC-LAW-26 | PRIM | — |
| SRC-LAW-27 | PRIM | — |
| SRC-LAW-28 | PEND | the reglemente is not identified (P-40) |
| SRC-GUIDE-01 | EXT | the Commission MDCG page snapshot behind the currency statement is not in the evidence set (W-29) |
| SRC-GUIDE-02 | INT | internal document outside the evidence set |
| SRC-GUIDE-03 | PRIM | — |
| SRC-GUIDE-04 | PRIM | — |
| SRC-GUIDE-05 | PRIM | — |
| SRC-GUIDE-06 | PRIM | — |
| SRC-GUIDE-07 | PRIM | — |
| SRC-GUIDE-08 | PRIM | — |
| SRC-GUIDE-09 | PRIM | — |
| SRC-GUIDE-10 | PRIM | — |
| SRC-GUIDE-11 | PRIM | — |
| SRC-GUIDE-12 | EXT | Dir. 2026:99 and the Riksdagen search record behind W-20 are not in the evidence set |
| SRC-GUIDE-13 | PRIM | — |
| SRC-GUIDE-14 | PRIM | — |
| SRC-GUIDE-15 | EXT | TREND statement and checklist not on file (stacks.cdc.gov not reachable) |
| SRC-GUIDE-16 | PRIM | — |
| SRC-GUIDE-17 | PRIM | — |
| SRC-GUIDE-18 | PRIM | — |
| SRC-GUIDE-19 | PRIM | — |
| SRC-GUIDE-20 | PRIM | — |
| SRC-GUIDE-21 | PRIM | — |
| SRC-GUIDE-22 | PRIM | — |
| SRC-GUIDE-23 | PRIM | — |

## 4. Sources

### SRC-LAW-01 — Lag

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `manual/sfs-2026-1229-andring-etikprovningslagen.pdf` — SHA-256 `edf05510588772612d705e3d1e80829cb803c7b199b76708aafcbbb1cd640e3d`
- `manual/sfs-2003-460-konsoliderad-riksdagen-2026-12-10.txt` — SHA-256 `d0ee7592b432816f5ae4ee6b87b25615309d85c7232c11e02e9fbb96c1d38949`
- `auto-2026-12-10/se-statutes/SFS-2003-460_Etikprovningslagen_konsoliderad.html` — SHA-256 `e66f731a5b76b809c4a31d2155fdceb68f493a462b2515592c3e66da51e5d5c6`
- `auto-2026-12-10/se-preparatory-works/prop-2025-26-260_Etikprovning_proposition.pdf` — SHA-256 `e69310eee6ff4c58c0ae3d24cb43bf97969940f5a215d93d3edfc5a7f536d38a`
- `auto-2026-12-10/se-preparatory-works/bet-2025-26-UbU31_Etikprovning_betankande.pdf` — SHA-256 `7db84fe3d50fec57d522ea3dd684c5d1e5c802958dd781bd6fe87dd373b7735f`
- `auto-2026-12-10/guidance/etikprovningsmyndigheten/EPM-Vagledning-om-etikprovning.pdf` — SHA-256 `46169ffa6d594335cb451242b915dffd332c7e7b07b95c56d6f9741f53420164`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.90 (title); W-08 | SFS 2026:1229 utfärdad 2026-06-18, publicerad 2026-06-24; prop./bet./rskr.; in force 2027-07-01 | SFS 2026:1229 p. 1 (header, fn 1); p. 5 (övergångsbestämmelser p. 1) | SFS 2026:1229 Publicerad den 24 juni 2026 … Utfärdad den 18 juni 2026 … 1 Prop. 2025/26:260, bet. 2025/26:UbU31, rskr. 2025/26:429. … 1. Denna lag träder i kraft den 1 juli 2027. | supports |
| RO l.57, l.462; FR JF-15 a (l.616), l.635, l.1073; M l.90 | Forskningshuvudman "den myndighet eller fysiska eller juridiska person …" (headline: "en juridisk person"); "enligt uppgift" | EPL 2 §, definition | forskningshuvudman: en statlig myndighet eller en fysisk eller juridisk person i vars verksamhet forskningen utförs, | partially — corrected: definition quoted with "statlig"; headline widened; "enligt uppgift" dropped; who is huvudman for SLSO left to J-01/Q-02 (RO §3.1, FR JF-15 a, M register) |
| P l.57; M W-09; FR JF-05 g; SD l.235; P WP19-T08; M l.90 | 4 § research (psychological influence), minors included, so the 6 a § exemption is not available | EPL 4 § 2; 6 a § första stycket 1 (I:2027-07-01); prop. 2025/26:260 pp. 49–50 | 4 § Utöver vad som följer av 3 § ska lagen tillämpas på forskning som … 2. utförs enligt en metod som syftar till att påverka forskningspersonen fysiskt eller psykiskt … 6 a § Forskning som avses i 3 § får utföras utan att den har genomgått en etikprövning om de uppgifter som behandlas i forskningen 1. avser en forskningsperson som har fyllt 18 år | supports |
| M RC-27; RDR-01 option (a); SP l.24–25, V-08; FR l.51; M l.90 | An MDR investigation is excluded from the ordinary route by 4 a § p. 2; 4 a § is Lag 2024:232 wording | EPL 4 a § första stycket 2 and andra stycket; SFS 2026:1229 introductory clause | 4 a § Lagen ska inte tillämpas på … 2. kliniska prövningar som kräver en ansökan eller en anmälan enligt 2 kap. 6 § lagen (2021:600) … Bestämmelser om etisk granskning av sådana prövningar och studier som avses i första stycket finns i lagen (2021:603) med kompletterande bestämmelser om etisk granskning till EU:s förordningar om medicintekniska produkter. Lag (2024:232). | supports |
| M RC-14, REQ-GOV-001; RDR-12 pt 7 | No participant before the approval is in force; it covers the protocol and texts | EPL 6 § första stycket; 30 § | Forskning som avses i 3-5 §§ får utföras bara om den har godkänts vid en etikprövning. Ett godkännande får förenas med villkor. Ett godkännande ska avse ett visst projekt eller en del av ett projekt eller en på något liknande sätt bestämd forskning. | supports |
| RDR-12 pt 7; P l.118; FR JF-05 (l.274, h, k); M REQ-GOV-003, l.90 | Huvudman duty in 6 § (second/third paragraph), 38 § penalty (Lag 2019:1144), two-year lapse; SFS 2026:1229 changes wording only | EPL 6 § andra och tredje stycket; prop. 2025/26:260 p. 109, p. 126, p. 141 | En forskningshuvudman ska vidta åtgärder för att förebygga att forskning i den egna verksamheten utförs i strid med första stycket … Då infördes även en bestämmelse om att forskningshuvudmannen är skyldig att vidta åtgärder … (6 § andra stycket). Straffansvaret omfattar denna skyldighet. [p. 109] Tredje–femte styckena motsvarar hittillsvarande andra–fjärde styckena. Ändringarna i styckena är språkliga. [p. 126] | supports |
| RDR-12 pt 4 (l.572), pt 7 (l.578); P l.118, WP19-T07 (l.1085); SD l.86; FR JF-05 (l.274) | Information texts give special attention to workplace-recruited employees and 16–17-year-olds under 14 § second paragraph | EPL 14 § andra stycket; prop. 2025/26:260 p. 134; EPM FAQ "Vad ska informationen …", Vägledning p. 29 | Om en forskningsperson står i ett beroendeförhållande till forskningshuvudmannen eller en forskare eller om forskningspersonen kan antas ha särskilda svårigheter att ta till vara sin rätt, skall frågor om information och samtycke ägnas särskild uppmärksamhet vid etikprövningen. | partially — corrected: qualifiers "till forskningshuvudmannen eller en forskare" and "vid etikprövningen" restored; workplace application attributed to EPM guidance (SRC-GUIDE-03); limb question to JF-05 j (RDR-12, plan, SD, FR) |
| RDR-06 pt 5, RDR-22; SP §1.2 pt 2, V-09; M REQ-CON-001; FR JF-13 | 16 §: purpose, methods, consequences and risks; texts describe them truthfully | EPL 16 § första stycket | Forskningspersonen skall informeras om - den övergripande planen för forskningen, - syftet med forskningen, - de metoder som kommer att användas, - de följder och risker som forskningen kan medföra, - vem som är forskningshuvudman, - att deltagande i forskningen är frivilligt, och - forskningspersonens rätt att när som helst avbryta sin medverkan. | supports |
| M RC-15, REQ-CON-002, l.90 | Consent informed (16 §), voluntary, explicit, specific, documented (17 §) | EPL 17 § första stycket; prop. 2025/26:260 p. 135 | Forskning får utföras bara om forskningspersonen har samtyckt till den forskning som avser henne eller honom. Ett samtycke gäller bara om forskningspersonen dessförinnan har fått information om forskningen enligt 16 §. Samtycket skall vara frivilligt, uttryckligt och preciserat till viss forskning. Samtycket skall dokumenteras. | supports |
| M REQ-CON-005 | Participant access to the agreed texts, traced to 17 § | EPL 17 §; EPM Vägledning printed p. 38 (PDF p. 40) | Samtycket skall vara frivilligt, uttryckligt och preciserat till viss forskning. Samtycket skall dokumenteras. [EPL] … Blanketter för information och samtycke ska upprättas i två exemplar, och forskningspersonen ska alltid kunna behålla ett exemplar av bägge [Vägledning] | partially — corrected: REQ-CON-005 sources now cite SRC-GUIDE-03 (Vägledning p. 38; stödmall) for the access requirement |
| M RC-15 | Withdrawal at any time, immediate effect, without reasons; earlier data may be used (19 §) | EPL 19 § (unchanged) | Ett samtycke får när som helst tas tillbaka med omedelbar verkan. De data som har hämtats in dessförinnan får dock användas i forskningen. | supports (19 § is silent on reasons; "without reasons" rests on SRC-APP-02, already in RC-15; no change) |
| M RC-16, REQ-CON-008; RDR-13 pts 2–3; FR JF-05 | 15–17-year-old who understands consents alone; otherwise guardians | EPL 18 § första och andra stycket | Om forskningspersonen har fyllt 15 år men inte 18 år och inser vad forskningen innebär för hans eller hennes del, skall han eller hon själv informeras om och samtycka till forskningen på det sätt som anges i 16 och 17 §§. I andra fall när forskningspersonen inte har fyllt 18 år, skall vårdnadshavarna informeras om och samtycka till forskningen | supports |
| M l.90; RDR-13 pt 7; FR JF-05 a; P G3 | SFS 2026:1229 changes 14–17 §§ in language only, leaves 19 § unchanged, removes only the married-minor paragraph of 18 § | prop. 2025/26:260 pp. 134–135; SFS 2026:1229 fn 3 | Ändringen är endast språklig. [17 §] … Ändringarna i första och andra styckena är endast språkliga. Ändringen innebär även att tredje stycket, som anger vad som gäller i fråga om en forskningsperson som är under 18 år och gift, tas bort och upphör därmed att gälla. [18 §] | supports |
| M l.90 (transitional rule), W-08, REQ-GOV-003; RDR-13 pt 7; FR JF-05 b, J-27; RO l.463; SD l.235; P G2, G4 | Transitional rule keyed to submission and approval dates; pilot under older provisions; RCT under the new law | SFS 2026:1229 övergångsbestämmelser p. 2–3; prop. 2025/26:260 pp. 118–119, 141–142 | 2. Äldre bestämmelser gäller fortfarande för forskning som har godkänts vid etikprövning före ikraftträdandet. Dock ska i sådana fall 27 och 35 §§ i deras nya lydelser samt nya 35 a § tillämpas på forskningen. 3. Äldre bestämmelser gäller även för forskning där ansökan om etikprövning har lämnats in till Etikprövningsmyndigheten före ikraftträdandet. Dock ska i sådana fall 18, 27 och 35 §§ … | supports; the sentence on ändringsansökan is marked in the register as an interpretation for J-27 (the text is silent on it) |
| M REQ-WDR-001, -008; RDR-15 pt 2, pt 4; P Q-30; FR JF-06 | Withdrawal takes immediate effect; no further collection; earlier data kept | EPL 19 §; prop. 2025/26:260 p. 129 | Ett samtycke får när som helst tas tillbaka med omedelbar verkan. De data som har hämtats in dessförinnan får dock användas i forskningen. [19 §] Någon ny data om forskningspersonen får däremot inte hämtas in efter att ett samtycke har återtagits och någon uppdatering av tidigare insamlade data kan inte göras. [prop. p. 129] | supports |
| RDR-15 pt 4 (l.685); M l.90; FR JF-06 (l.312), f; SD l.192, l.249 | Prop. p. 129: continued use still needs a GDPR assessment ("enligt uppgift") | prop. 2025/26:260 p. 129 (författningskommentar to new 6 a § andra stycket) | Enligt andra stycket ska 19 § tillämpas vid återtagande av sådant samtycke som avses i första stycket 1. … Vid ett fortsatt användande av data som innehåller personuppgifter efter ett återtagande av samtycke behöver bestämmelserna i EU:s dataskyddsförordning beaktas inklusive den rätt till radering den registrerade har enligt artikel 17 i förordningen. | partially — corrected: passage labelled as the 6 a § commentary, Art. 17 named, application to this study marked as a reading (J-27); "enligt uppgift" removed (RDR-15, register, FR, SD) |
| RDR-15 erasure footprint (l.700); P Q-36 (a) | Coded answers survive erasure under Art. 17(3)(d) and EPL 19 § | EPL 19 §; prop. 2025/26:260 p. 129 | De data som har hämtats in dessförinnan får dock användas i forskningen. [EPL 19 §] … Vid ett fortsatt användande av data som innehåller personuppgifter efter ett återtagande av samtycke behöver bestämmelserna i EU:s dataskyddsförordning beaktas inklusive den rätt till radering den registrerade har enligt artikel 17 i förordningen. [prop. p. 129] | partially — corrected: 19 § is a permissive rule ("får"), not an Art. 17(3) exception; footprint and Q-36 (a) reworded |
| RDR-22 reasoning, Sources | From 2027-07-01 ÖNEP may issue granskningsbeslut, also for ongoing research | EPL 35 a § (I:2027-07-01); övergångsbestämmelser p. 2–3 | Överklagandenämnden för etikprövning får inom ramen för sin tillsyn meddela granskningsbeslut. I sådana beslut får nämnden uttala sig om huruvida forskning hos en forskningshuvudman har utförts i strid med denna lag, föreskrifter som har meddelats med stöd av lagen eller villkor som har meddelats i samband med godkännande vid etikprövning | supports |
| P G3 (l.165); M l.90 | EPL 34–35 a §§ from 2027-07-01 (supervision and injunctions) | EPL 34 § and 35 § (wording in force today); övergångsbestämmelser p. 2–3 | 34 § … Överklagandenämnden för etikprövning har tillsyn över att denna lag, föreskrifter som har meddelats med stöd av lagen och villkor som har meddelats i samband med godkännande vid etikprövning följs. … 35 § … har rätt att på begäran få de upplysningar och handlingar som behövs för tillsynen … Nämnden får meddela de förelägganden och förbud som behövs | partially — corrected: supervision and injunctions are in force today; from 2027-07-01 35 § extends to approval conditions and makes the åtalsanmälan discretionary, 35 a § is new; new 34 § not in the transitional list (G3, register) |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-02 — Regulation

**Status after round 4:** EXT.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/eu/GDPR_2016-679_consolidated-with-corrigendum_02016R0679-20160504_EN.xhtml` — SHA-256 `a681ff22f32f125749af6e96947224369efc132edb8a95b12637e357df1056de`
- `auto-2026-12-10/eu/GDPR_2016-679_OJ-L119-2016_32016R0679_EN.xhtml` — SHA-256 `962539af03738bf552319ff4ce42d69e5f95a576307c4dfed7bf87e81b646b9d`
- `auto-2026-12-10/eu/DigitalOmnibus_proposal_COM-2025-837_52025PC0837_act_EN.html` — SHA-256 `032eff959c7139371964a1c105edb8e37f755a553a298e5ff408176ba4cb275c`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.91 (version) | GDPR unamended; one consolidation with corrigendum | Consolidated header | 02016R0679 — EN — 04.05.2016 — 000.002 … (OJ L 119 4.5.2016, p. 1) Corrected by: ►C1 Corrigendum, OJ L 127, 23.5.2018, p. 2 ((EU) 2016/679) | supports |
| design-basis-method.md §2; M REQ-DOC-010 | The controller is responsible for, and must be able to demonstrate, compliance with the principles; the register is one way to show it for the design | Art. 5(2) | The controller shall be responsible for, and be able to demonstrate compliance with, paragraph 1 (‘accountability’). | supports |
| design-basis-method.md §2 | The controller implements appropriate measures, weighing the state of the art, cost, nature, scope, context, purposes and risks | Art. 25(1) | Taking into account the state of the art, the cost of implementation and the nature, scope, context and purposes of processing as well as the risks of varying likelihood and severity for rights and freedoms of natural persons posed by the processing, the controller shall, both at the time of the determination of the means for processing and at the time of the processing itself, implement appropriate technical and organisational measures, such as pseudonymisation, which are designed to implement data-protection principles, such as data minimisation, in an effective manner and to integrate the necessary safeguards into the processing in order to meet the requirements of this Regulation and protect the rights of data subjects. | supports |
| design-basis-method.md §4 (worked example) | Longer storage is allowed for archiving in the public interest under Art. 89(1) | Art. 5(1)(e) | (e) kept in a form which permits identification of data subjects for no longer than is necessary for the purposes for which the personal data are processed; personal data may be stored for longer periods insofar as the personal data will be processed solely for archiving purposes in the public interest, scientific or historical research purposes or statistical purposes in accordance with Article 89(1) subject to implementation of the appropriate technical and organisational measures required by this Regulation in order to safeguard the rights and freedoms of the data subject (‘storage limitation’); | supports |
| design-basis-method.md §4 (worked example) | The right to erasure gives way to a legal obligation | Art. 17(3)(b) | (b) for compliance with a legal obligation which requires processing by Union or Member State law to which the controller is subject or for the performance of a task carried out in the public interest or in the exercise of official authority vested in the controller; | supports |
| design-basis-method.md §4 (worked example) | Archiving in the public interest is subject to appropriate safeguards | Art. 89(1) | 1. Processing for archiving purposes in the public interest, scientific or historical research purposes or statistical purposes, shall be subject to appropriate safeguards, in accordance with this Regulation, for the rights and freedoms of the data subject. | supports |
| M l.91; RDR-15 pt 5 (l.687–688); M REQ-WDR-005; P WP15-T05 | 17(3)(d): archiving in the public interest; research only where erasure would render it impossible … | Art. 17(3)(d) | (d) for archiving purposes in the public interest, scientific or historical research purposes or statistical purposes in accordance with Article 89(1) in so far as the right referred to in paragraph 1 is likely to render impossible or seriously impair the achievement of the objectives of that processing; or | partially — corrected: the condition applies to all four purposes, and the text says "is likely to render"; the per-request reason is required only where 17(3)(d) is relied on |
| M l.91; RDR-15; SD l.195; FR l.340; M REQ-WDR-005, -007 | 17(3)(b): legal obligation to preserve, or the public task | Art. 17(3)(b) | (b) for compliance with a legal obligation which requires processing by Union or Member State law to which the controller is subject or for the performance of a task carried out in the public interest or in the exercise of official authority vested in the controller; | supports |
| M l.91 (recital 159); FR l.227, l.971, l.1074 | Measures in the participant's interest need their own basis | Recital 159, last sentence | If the result of scientific research in particular in the health context gives reason for further measures in the interest of the data subject, the general rules of this Regulation should apply in view of those measures. | partially — corrected in the register only: the recital says the general rules apply; "own basis" is the plan's reading (FR lines list the recital without a gloss; no change) |
| RDR-15 pt 5; M REQ-WDR-005; P l.986; FR l.312, l.334 | Art. 20 does not cover 6(1)(e) processing | Art. 20(1)(a), 20(3) | where: (a) the processing is based on consent pursuant to point (a) of Article 6(1) or point (a) of Article 9(2) or on a contract pursuant to point (b) of Article 6(1) … That right shall not apply to processing necessary for the performance of a task carried out in the public interest | supports |
| RDR-15 pt 5; M REQ-WDR-005; FR l.312, l.319, l.334 | Objection limited by Art. 21(6) | Art. 21(6) | Where personal data are processed for scientific or historical research purposes … pursuant to Article 89(1), the data subject … shall have the right to object to processing of personal data concerning him or her, unless the processing is necessary for the performance of a task carried out for reasons of public interest. | supports |
| M RC-17, REQ-ENR-002, REQ-CON-006; P l.119; RDR-12; RO l.61; SD l.141, l.192, l.237; FR l.340 | Basis 6(1)(e) + 9(2)(j) + 89(1), task in national law (6(3)); research consent is not the GDPR basis | Art. 6(1)(e), 6(3), 9(2)(j) | The basis for the processing referred to in point (c) and (e) of paragraph 1 shall be laid down by: (a) Union law; or (b) Member State law to which the controller is subject. … (j) processing is necessary for … scientific or historical research purposes … in accordance with Article 89(1) based on Union or Member State law | supports |
| RDR-12 pt 3; M REQ-ENR-007; P G3, l.447, l.821, l.827; FR l.837, l.863; SD l.262 | Art. 13 notice at first recording, with legal basis and storage period | Art. 13(1)(c), 13(2)(a) | the controller shall, at the time when personal data are obtained, provide the data subject with all of the following information: … (c) the purposes of the processing … as well as the legal basis for the processing; … (a) the period for which the personal data will be stored, or if that is not possible, the criteria used to determine that period; | supports |
| RDR-12 pt 1; M REQ-ENR-001, -007 | A third-party referral would need an Art. 14 notice with the source | Art. 14(2)(f) | (f) from which source the personal data originate, and if applicable, whether it came from publicly accessible sources; | supports |
| M REQ-ENR-003, REQ-PRV-004; RDR-12 | Data minimisation | Art. 5(1)(c) | (c) adequate, relevant and limited to what is necessary in relation to the purposes for which they are processed (‘data minimisation’); | supports |
| RDR-18; FR l.373, l.397, l.605, l.863; GA l.47 | Storage limitation with longer storage for research and archiving | Art. 5(1)(e) | (e) kept in a form which permits identification of data subjects for no longer than is necessary for the purposes … personal data may be stored for longer periods insofar as the personal data will be processed solely for archiving purposes in the public interest, scientific or historical research purposes … in accordance with Article 89(1) | supports |
| M REQ-DAT-002; P l.1086, l.1162 | Art. 89 safeguards (pseudonymised long-format datasets) | Art. 89(1) | Those safeguards shall ensure that technical and organisational measures are in place in particular in order to ensure respect for the principle of data minimisation. Those measures may include pseudonymisation provided that those purposes can be fulfilled in that manner. | supports |
| RDR-21 pt 2; P G3, l.347, l.717, l.724, Q-04, RSK-10; PB l.124; RO; BR; FR; M BL-39 | Art. 28(3) contract mandatory; 28(4) flow-down; prior authorisation (28(2)) | Art. 28(2), 28(3)(a), (g), 28(4) | The processor shall not engage another processor without prior specific or general written authorisation of the controller. … Processing by a processor shall be governed by a contract or other legal act … (a) processes the personal data only on documented instructions from the controller … the same data protection obligations … shall be imposed on that other processor | supports |
| RO l.85, l.164; P l.92–93, l.1085; RDR-21 | Controller and processor records (Art. 30) | Art. 30(1), 30(2) | Each controller … shall maintain a record of processing activities under its responsibility. … Each processor and, where applicable, the processor's representative shall maintain a record of all categories of processing activities carried out on behalf of a controller | supports |
| RO; FR JF-09; M REQ-OPS-008, W-02; P l.760, l.1083 | Processor notifies the controller without undue delay; separate Art. 33 track | Art. 33(1), 33(2) | the controller shall without undue delay and, where feasible, not later than 72 hours after having become aware of it, notify the personal data breach to the supervisory authority … 2. The processor shall notify the controller without undue delay after becoming aware of a personal data breach. | supports |
| M RC-18; G0 PU-06 (l.508) | DPIA required before the first participant | Art. 35(1) | Where a type of processing … is likely to result in a high risk to the rights and freedoms of natural persons, the controller shall, prior to the processing, carry out an assessment of the impact of the envisaged processing operations on the protection of personal data. | partially — corrected: "before the processing starts, that is before the first prospect or interest-page record" (RC-18, G0) |
| M RC-18; P G2, G3, RSK-15; G0 l.508, l.741; BR l.52; RO l.464 | IMY prior consultation if high residual risk; 8 + 6 weeks | Art. 36(1), 36(2); recital 84 | The controller shall consult the supervisory authority prior to processing where a data protection impact assessment under Article 35 indicates that the processing would result in a high risk in the absence of measures taken by the controller to mitigate the risk. … within period of up to eight weeks … may be extended by six weeks | supports (residual-risk reading from recital 84, now named in the register) |
| RDR-15, RDR-21; P l.87; FR l.612, l.636; G0 l.468, l.741; RO l.94, l.464; design-basis-method.md §6 | The DPO is consulted and never decides (Art. 38(6), 39) | Art. 38(1), 38(6), 39(1)(a), (c); 35(2) | The controller and the processor shall ensure that the data protection officer is involved, properly and in a timely manner, in all issues which relate to the protection of personal data. … The data protection officer may fulfil other tasks and duties. The controller or processor shall ensure that any such tasks and duties do not result in a conflict of interests. | supports as a reading (no change; Art. 38(1) and 35(2) added to the register) |
| RO l.60; P l.86, l.1085, Q-02; M REQ-CON-006, W-17; G0 l.116; FR JF-10, JF-15; SP MK-01 | Controller (4(7)); joint controllers and the essence of the arrangement (26) | Art. 4(7); 26(1), 26(2) | ‘controller’ means the natural or legal person, public authority … which, alone or jointly with others, determines the purposes and means of the processing … Where two or more controllers jointly determine the purposes and means of processing, they shall be joint controllers. … The essence of the arrangement shall be made available to the data subject. | supports |
| FR l.283, l.307, l.1074 | Art. 8 does not apply (basis is 6(1)(e)); Art. 12 for texts to 16–17-year-olds | Art. 8(1), 12(1) | Where point (a) of Article 6(1) applies, in relation to the offer of information society services directly to a child … The controller shall take appropriate measures to provide any information … in a concise, transparent, intelligible and easily accessible form, using clear and plain language, in particular for any information addressed specifically to a child. | supports |
| M RC-25, REQ-SCH-014 | EU-only processing by named sub-processors under Art. 28 | Art. 28(2), 28(4); Art. 44 | The processor shall not engage another processor without prior specific or general written authorisation of the controller. … Any transfer of personal data … to a third country or to an international organisation shall take place only if … the conditions laid down in this Chapter are complied with | supports (EU location comes from SRC-APP-07; no change) |
| M l.91 (Art. 95); BR letter A, l.118, l.121; M BL-29 | Art. 95 governs the relationship to Directive 2002/58/EC | Art. 95 | Article 95 Relationship with Directive 2002/58/EC This Regulation shall not impose additional obligations on natural or legal persons in relation to processing in connection with the provision of publicly available electronic communications services in public communication networks in the Union in relation to matters for which they are subject to specific obligations with the same objective set out in Directive 2002/58/EC. | supports |
| RDR-18 pt 9; SD l.171; P l.86, Q-39 | Art. 15 requests via the registrator; processor supplies extracts | Art. 15; 28(3)(e) | (e) taking into account the nature of the processing, assists the controller by appropriate technical and organisational measures, insofar as this is possible, for the fulfilment of the controller's obligation to respond to requests for exercising the data subject's rights laid down in Chapter III; | supports |
| M W-02; P l.1083 | Digital Omnibus COM(2025) 837 contents | Proposal Art. 1 points 1(a), 5–6, 8 | Information shall not be personal for a given entity where that entity cannot identify the natural person to whom the information relates … In the case of a personal data breach that is likely to result in a high risk … not later than 96 hours after having become aware of it | supports |
| M W-02 (status) | Council mandate (Coreper 2026-10-21); no EP position | — | (no primary text on file) | no primary text — status labelled "reported"; row stays EXT |
| M W-16 (status) | C-703/25 P pending; no hearing or AG opinion | — | (no primary text on file; the CURIA page returned only an application shell) | no primary text — status labelled "reported"; row stays EXT |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-03 — Dataskyddslagen

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/se-statutes/SFS-2018-218_Dataskyddslagen_konsoliderad.html` — SHA-256 `25adc283a1bc34a0202dbe7e6dcd5f9c285b91c7162f40e4b0c24016fc425ad3`
- `auto-2026-12-10b/se-preparatory-works/prop-2017-18-298_Behandling-av-personuppgifter-for-forskningsandamal.pdf` — SHA-256 `1d17b5b23c16148a9da799088794101f8ff05e0ac65b513be58a5cda896da1eb`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.92; P Q-41; FR JF-04 h, JF-23 c, l.262, l.968; G0 l.688 | A deviating rule in another lag or förordning prevails over dataskyddslagen | DSL 1 kap. 6 § | Om en annan lag eller en förordning innehåller någon bestämmelse som avviker från denna lag, tillämpas den bestämmelsen. | supports |
| M l.92; RDR-15 pt 5; FR l.312, JF-06 b, e | The GDPR and the act yield to TF and YGL; OSL not named | DSL 1 kap. 7 § första stycket | EU:s dataskyddsförordning och denna lag ska inte tillämpas i den utsträckning det skulle strida mot tryckfrihetsförordningen eller yttrandefrihetsgrundlagen. | supports |
| SD l.195, l.237; FR l.312 | Erasure consistent with the archive rules (art. 17.3 b, d; DSL 1 kap. 7 §) | DSL 1 kap. 7 § första stycket | EU:s dataskyddsförordning och denna lag ska inte tillämpas i den utsträckning det skulle strida mot tryckfrihetsförordningen eller yttrandefrihetsgrundlagen. | partially — corrected: 1 kap. 7 § names TF and YGL only; archive rules come through art. 17.3 b/d with arkivlagen (SD l.195, FR JF-06 Bakgrund) |
| FR JF-06 b (l.317), l.341; M l.92 | 3 kap. has no research basis paragraph; ethics review as the 9(2)(j) safeguard (prop. avsnitt 10.3) | prop. 2017/18:298 avsnitt 10.3, p. 84 | Regeringens bedömning: Etikprövning enligt etikprövningslagen är en sådan lämplig och särskild åtgärd, fastställd i svensk rätt, som krävs för behandling av känsliga personuppgifter för andra forskningsändamål än klinisk läkemedelsprövning enligt EU:s dataskyddsförordning. | supports |
| RDR-05 pt 9, RDR-10, RDR-11, RDR-15; P Q-41, RSK-09; M REQ-SAF-009, l.92; G0; RO; FR JF-23; SD l.209, l.291 | Data processed solely for research used for measures only for synnerliga skäl; binds authorities; not data also processed for another declared purpose | DSL 4 kap. 3 § (Lag 2018:2002); prop. 2017/18:298 p. 195, p. 66 | Personuppgifter som behandlas enbart för forskningsändamål får användas för att vidta åtgärder i fråga om den registrerade endast om det finns synnerliga skäl med hänsyn till den registrerades vitala intressen. Lag (2018:2002). [DSL] Till skillnad från vad som tidigare gällde enligt PUL … innebär bestämmelsen en begränsning även av myndigheters möjligheter att använda personuppgifter i allmänna handlingar [prop. p. 195] | supports |
| FR JF-23 Bakgrund (l.945) | A measure planned into a project is a new purpose | prop. 2017/18:298 avsnitt 9.3, p. 67; p. 195 | Att behandla personuppgifter som insamlats för forskningsändamål för att vidta åtgärder beträffande de registrerade är som huvudregel att behandla personuppgifterna för ett nytt ändamål. … Ett sådant projekt har dock enbart bedömts vara tillåtet om de registrerade har samtyckt till det | partially — corrected: "as a main rule"; PUL consent route not carried into 4 kap. 3 § (pp. 67, 69, 195); planned-in measures an interpretation question (JF-23) |
| M l.92 (register pinpoints) | Prop. avsnitt 9.3, s. 194 f., avsnitt 10.3 support 4 kap. 3 § | prop. 2017/18:298 avsnitt 9.3 (pp. 65–70); pp. 194–195; avsnitt 10.3 (pp. 84–91) | 9.3 Uppgifter ska inte få användas för att vidta åtgärder i fråga om den registrerade … Något undantag för myndigheters användning av personuppgifter i allmänna handlingar ska inte gälla. … 10.3 Etikprövning ska vara en skyddsåtgärd vid behandling av känsliga personuppgifter för forskningsändamål | partially — corrected: 9.3 pinned to pp. 65–70 (esp. 66, 69–70) and pp. 194–195; 10.3 moved to the note on 3 kap. |
| M l.92; FR l.341, l.396, l.864, l.1075 | 3 kap. 6 § archives | DSL 3 kap. 6 § första stycket | Känsliga personuppgifter får behandlas för arkivändamål av allmänt intresse med stöd av artikel 9.2 j i EU:s dataskyddsförordning, om behandlingen är nödvändig för att den personuppgiftsansvarige ska kunna följa föreskrifter om arkiv. | supports |
| M l.92 | 2 kap. 2 § 1 basis for 6(1)(e); 5 kap. 1 § disapplies Art. 13–15 for data that may not be disclosed | DSL 2 kap. 2 § 1; 5 kap. 1 § | Personuppgifter får behandlas med stöd av artikel 6.1 e i EU:s dataskyddsförordning, om behandlingen är nödvändig 1. för att utföra en uppgift av allmänt intresse som följer av lag eller annan författning … [2 kap. 2 §] Artiklarna 13-15 … gäller inte sådana uppgifter som den personuppgiftsansvarige inte får lämna ut till den registrerade enligt lag eller annan författning [5 kap. 1 §] | supports |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-04 — Offentlighets- och sekretesslagen

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/se-statutes/SFS-2009-400_Offentlighets-och-sekretesslagen_OSL_konsoliderad.html` — SHA-256 `4c0cdedb2a4087adc0f7b02c77275dc3e1fb1328e18d4cd76e88fb087b8b56eb`
- `auto-2026-12-10/se-statutes/SFS-2009-641_Offentlighets-och-sekretessforordningen_OSF_konsoliderad.html` — SHA-256 `ba425a1e71069d04a9629166dbe53e93c5e13b8bfec7302ce8bfe8eb24ccbd84`
- `auto-2026-12-10/se-preparatory-works/SOU-2023-76_Vidareanvandning-av-halsodata-del-1.pdf` — SHA-256 `47cf7a249aadfdd36df4115ade3619dd74f16d203bf9d871fedcd8c2f74f725f`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.93; FR l.939, l.1076; RO l.466 | Research secrecy under 24 kap. 8 § andra stycket with OSF 7 § "and its annex" | OSL 24 kap. 8 § andra stycket andra meningen; OSF 7 § table; OSF 9 §; SOU 2023:76 s. 275–276, 779–780 | Detsamma gäller annan jämförbar undersökning som utförs av någon annan myndighet i den utsträckning regeringen meddelar föreskrifter om det. [OSL] … sjukvårdsinrättningar, utbildningsanstalter och forskningsinrättningar … miljömedicinska, socialmedicinska, psykiatriska eller andra medicinska studier … sekretessen gäller endast uppgifter om enskildas personliga förhållanden [OSF 7 §] … 9 § Sekretess gäller, i den utsträckning som anges i bilagan till denna förordning, i statliga myndigheters verksamhet, som består i utredning, planering, prisreglering, tillståndsgivning, tillsyn eller stödverksamhet | partially — corrected in the register: "and its annex" deleted (the bilaga belongs to OSF 9 §); route and open points stated. A first-pass checker reading ("contradicts") rested on a truncated quote and was rejected by the reviewer |
| FR JF-02 (l.154, l.156, …); RO l.87, l.91; M RC-19; SD l.238; RDR-18 pt 9, RDR-21 pt 3; P l.1086, l.1162 | Participants' data covered by research secrecy under 24 kap. 8 § | OSL 24 kap. 8 § första och andra stycket; SOU 2023:76 s. 275 | Statistik 8 § Sekretess gäller i sådan särskild verksamhet hos en myndighet som avser framställning av statistik för uppgift som avser en enskilds personliga eller ekonomiska förhållanden och som kan hänföras till den enskilde. Motsvarande sekretess gäller i annan jämförbar undersökning som utförs av Riksrevisionen, av riksdagsförvaltningen, av Statskontoret eller inom det statliga kommittéväsendet. | supports via andra stycket andra meningen with OSF 7 § (reviewer); most locations already hedge and JF-02 asks counsel; no change |
| M l.93 | 24 kap. 1 § may also apply | OSL 24 kap. 1 § | 1 § Sekretess gäller för uppgift som hänför sig till psykologisk undersökning som utförs för forskningsändamål, om det inte står klart att uppgiften kan röjas utan att den som uppgiften rör eller någon närstående till denne lider men. För uppgift i en allmän handling gäller sekretessen i högst sjuttio år. | supports |
| FR JF-02 a (l.165), l.194 | At most 70 years (attributed to prop. 2024/25:19) | OSL 24 kap. 8 § fjärde stycket | För uppgift i en allmän handling gäller sekretessen i högst sjuttio år, om uppgiften avser en enskilds personliga förhållanden, och annars i högst tjugo år. Lag (2024:1147). | supports (the bill itself is not on file; the statute is) |
| M REQ-DAT-011 | Per-participant extract for access and OSL requests grounded in SRC-LAW-04 | OSL 12 kap. 1 §; TF 2 kap. 1, 15 §§; GDPR Art. 15 | 1 § Sekretess till skydd för en enskild gäller inte i förhållande till den enskilde själv, om inte annat anges i denna lag. | partially — corrected: REQ-DAT-011 sources now SRC-LAW-02 (Art. 15), SRC-LAW-19, SRC-LAW-17 (12 kap. 1 §), SRC-LAW-04 |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-05 — Arkivlagen

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `manual/region-stockholm-bg-plan-forskningsverksamhet-3.0.pdf` — SHA-256 `2789c37f7c1d6454376c800360a8e23b2c57c869b3fb195538a9b2b7f9497741`
- `auto-2026-12-10/se-statutes/SFS-1990-782_Arkivlagen_konsoliderad.html` — SHA-256 `c67f61aa7ce7c6da1d729bd476066a064ee7d8a125a45192026768c755a0817a`
- `auto-2026-12-10/se-statutes/SFS-1991-446_Arkivforordningen_konsoliderad.html` — SHA-256 `60f9b4d2c2f869266ab71a9592a2058535fe4c0fd0aa8e6ecdfbfb1e19db0a02`
- `manual/region-stockholm-rs-2019-0549-riktlinje-informationshantering-arkiv.pdf` — SHA-256 `9217215805b8e32a65b76cc7adc95d482c201f9de55a05a3daab597a9c8cf7e2`
- `manual/region-stockholm-ark-2026-112-regler-it-system-arkivering.pdf` — SHA-256 `fd293091aadc3cdcde07eaa413beb2874a64ba96c5b0283184d0c9aa3b195d93`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.94, RC-19; SD l.176, l.240; FR l.343, l.393, l.606, l.822, l.1077; RO l.470; G0 l.565, l.743 | Under arkivlagen allmänna handlingar may be gallrade only with a basis in law or a decision | Arkivlagen 10 §; 6 § 5; arkivförordningen 14 § | 10 § Allmänna handlingar får gallras. Vid gallring skall dock alltid beaktas att arkiven utgör en del av kulturarvet och att det arkivmaterial som återstår skall kunna tillgodose de ändamål som anges i 3 § tredje stycket. [Arkivförordningen 14 §:] Statliga myndigheter får gallra allmänna handlingar endast i enlighet med föreskrifter eller beslut av Riksarkivet, om inte särskilda gallringsföreskrifter finns i lag eller förordning. | partially — corrected: the "only with a basis" rule is taken from arkivförordningen 14 § (state), BG-plan 3.0 §1 and RS §2.7 (Region), with arkivlagen 6 § 5 and 10 § as the frame (register, SD, source tables) |
| M l.94, REQ-ENR-005, REQ-WDR-005, -007, REQ-DAT-007; FR l.356, JF-07 b; RO l.59; SD l.176; RDR-18 pt 11; G0 l.564 | BG-plan §1: gallring only under a plan, a tillstyrkt beslut or a statute; own plan first | BG-plan 3.0 avsnitt 1, s. 3 | Huvudregeln är att allmänna handlingar ska bevaras. Gallring får endast ske med stöd av denna eller annan bevarande- och gallringsplan, genom ett gallringsbeslut av myndigheten som har tillstyrkts efter samråd med Regionarkivet eller när gallring följer av lag eller förordning. […] Om myndigheten har en egen bevarande- och gallringsplan, som beslutats efter samråd med Regionarkivet, ska den tillämpas i första hand. | supports |
| M l.94 (register) | A type no plan covers "is bevaras" | BG-plan 3.0 avsnitt 1, s. 3; avsnitt 2, s. 4 | Saknas en handlingstyp helt måste en gallringsframställan samrådas med Regionarkivet. Ett gallringsbeslut som tillstyrkts av Regionarkivet måste alltid finnas innan man kan gallra allmänna handlingar. [s. 4:] Bevaras / Information ska bevaras för all framtid och får inte gallras. | partially — corrected: kept under the main rule until a tillstyrkt beslut exists ("Bevaras" is a defined term) |
| FR JF-07 Bakgrund (l.356) | According to Regionarkivet no individual employee may decide on gallring | BG-plan 3.0 avsnitt 1–6; RS §2.7; ARK 2026/112 regel 6 | (no such statement in BG-plan 3.0, ARK 2026/112, ARK 2026/92 or RS 2019-0549) | not found — corrected: replaced by BG-plan §1, RS §2.7 and ARK 2026/112 regel 6 (FR JF-07) |
| M l.94 (§2); FR JF-19 | Frist from year end; gallras = destroyed for ever; projektavslut not defined | BG-plan 3.0 avsnitt 2, s. 4 | Gallras / Information förstörs för alltid och kan inte återskapas eller återsökas. Gallringsfrist / Den tid efter vilken information tidigast får gallras. Om inget annat anges räknas fristen från utgången av det år som informationen tillkom eller ärendet avslutades. | supports |
| M l.94 (§5); P l.88; RO l.59; G0 l.97, l.531, l.533; SA l.20 | The huvudman named in the ethics application holds archive responsibility; agreement before start | BG-plan 3.0 avsnitt 5, s. 5–6 | I etikprövningsansökan ska en forskningshuvudman för forskningsprojektet utses och det är i regel den parten som har arkivansvaret. […] Arkivansvaret ska regleras i avtal innan forskningsprojektet startar för att undvika osäkerhet kring handlingarnas proveniens. | supports |
| M l.94, REQ-DAT-015, REQ-AUD-003; RDR-18 pt 6, pt 11; P Q-17 (a), Q-40; G0 l.300; FR l.796 … | BG-plan rows: Samtycken 10 år; raw data; Begäran om utplåning; Excerpter; Dokumentation …; page numbers | BG-plan 3.0 s. 8, 9, 12 | Rådatamaterial som är unikt eller har värde för framtida forskning bevaras. Motivering ska finnas. […] Begäran om utplåning av uppgifter / Bevaras […] Excerpter / Vid inaktualitet / Avser även andra typer av avskrifter/kopior. […] Samtycken Medgivanden / 10 år efter projektavslut […] Dokumentation av bevarande och gallring av forskningsregister / Bevaras | supports (the PDF numbers both Planering and Genomförande as 6.1; cite those rows by page — noted in the register) |
| RDR-15 pt 5 | Arkivlagen imposes a legal obligation to preserve | Arkivlagen 3 § tredje stycket | Myndigheternas arkiv ska bevaras, hållas ordnade och vårdas så att de tillgodoser 1. rätten att ta del av allmänna handlingar, 2. behovet av information för rättskipningen och förvaltningen, och 3. forskningens behov. Lag (2018:1912). | supports |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-06 — Lag

**Status after round 4:** EXT.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/se-statutes/SFS-2018-1937_DOS-lagen_konsoliderad.html` — SHA-256 `aa38f242aa9873ba6f490ba5e876184f71d1d67e1df25252a461bc4385ede9ae`
- `auto-2026-12-10/se-statutes/SFS-2018-1938_DOS-forordningen_konsoliderad.html` — SHA-256 `3f1227beff4ae8556b2df734bfea989120bede1e1537d6e537a5f295b3d60b98`
- `auto-2026-12-10b/se-foreskrifter/digg/MDFFS-2019-2_grundforfattning.pdf` — SHA-256 `13dde6d36bc08a28e4aac4c6cf1a591a80d8cbed13d5e806fe871946839de11d`
- `auto-2026-12-10b/se-foreskrifter/digg/MDFFS-2021-2_andring-MDFFS-2019-2.pdf` — SHA-256 `5d12d39680e54faaa5e78b53e859570d407c3c5e5ef7d37e3698ddc16d906a3b`
- `auto-2026-12-10b/se-foreskrifter/digg/MDFFS-2019-2_Digg-tillganglighet-digital-offentlig-service_konsoliderad-version-page.html` — SHA-256 `136930bd4f424ed488438778cdce61e40d6c3aa14f9203043117e884c0ea6cea`
- `auto-2026-12-10b/se-statutes/SFS-2026-1769_forordning-instruktion-Digitaliseringsmyndigheten.html` — SHA-256 `d5e55c680439ea8fd367c99fe9609da36b1d58c4e1f7aa03365d345828c88c9b`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.95 (register) | Level the föreskrifter require: MDFFS 2019:2 via EN 301 549, WCAG 2.1 AA; statement names Digitaliseringsmyndigheten from 2027-01-01 | Förordning (2018:1938) 6 § (2026:2079); MDFFS 2019:2 5 § (MDFFS 2021:2) | 6 § Digitaliseringsmyndigheten ska utöva den tillsyn som avses i 16 och 17 §§ lagen (2018:1937) om tillgänglighet till digital offentlig service. / MDFFS 5 §: Digital offentlig service som överensstämmer med de krav som anges i Annex A (bilaga A) i den europeiska standarden EN 301 549 V3.2.1 (2021-03) uppfyller kraven i 4 §. | partially — corrected: 4 § is the requirement, 5 § (MDFFS 2021:2) a presumption; MDFFS names no WCAG version; EN 301 549 not on file |
| M RC-21, REQ-ACC-001; P G3, WP17; SD l.79, l.242; G0 l.746 | Pages meet the föreskrifter level; the plan builds to WCAG 2.2 AA | Lag 10 §; MDFFS 2019:2 4 § | 10 § Digital service som tillhandahålls av en offentlig aktör genom en teknisk lösning som står under aktörens kontroll ska följa tillgänglighetskraven enligt föreskrifter som har meddelats med stöd av denna lag. / MDFFS 4 §: Digital offentlig service ska vara möjlig att uppfatta, vara hanterbar, begriplig och robust. | supports |
| M REQ-ACC-002, RC-21; SD l.79, l.242; G0 l.746; P G3 | Accessibility statement naming the supervisory authority | Lag 13 §; MDFFS 2019:2 6 § p. 6; förordning 6 § | 13 § En offentlig aktör ska för sådan digital service som avses i 10 § tillhandahålla en tillgänglighetsredogörelse. / MDFFS 6 § 6: information om att upplevd brist avseende tillgänglighet till digital offentlig service kan anmälas till Myndigheten för digital förvaltning och en länk till det förfarande för anmälningar som myndigheten tillhandahåller. | supports |
| M W-10 | Digitaliseringsmyndigheten replaces Digg and PTS from 2027-01-01 | Förordning (2026:1769) övergångsbestämmelser p. 1–2 | 1. Denna förordning träder i kraft den 1 januari 2027. 2. Genom förordningen upphävs a) förordningen (2007:951) med instruktion för Post- och telestyrelsen, och b) förordningen (2018:1486) med instruktion för Myndigheten för digital förvaltning. | supports |
| FR JF-12 Bakgrund (l.525) | DOS-lagen "enligt uppgift" covers regions; presumption via EN 301 549; third-party solutions; feedback function ("paragraph numbers not verified") | Lag 4 §, 9 § första stycket 3, 11 §, 13 § andra stycket; MDFFS 5 § | 11 § Digital service som tillhandahålls av en offentlig aktör genom en teknisk lösning som står under tredje parts kontroll ska, så långt det är möjligt, följa tillgänglighetskraven ... 13 § ... Redogörelsen ska innehålla en funktion som gör det möjligt för en enskild person att meddela aktören att dess digitala service inte uppfyller tillgänglighetskraven | partially — corrected: provisions pinned (1, 4, 9, 11, 13 §§; presumption in MDFFS 5 §); EXT hedge kept (FR JF-12) |
| M W-11; M l.95 | EN 301 549 V4.1.1 published, not yet cited in the OJ | — | (no primary text on file; etsi.org not reachable) | no primary text — row stays EXT |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-07 — Patientdatalagen

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/se-statutes/SFS-2008-355_Patientdatalagen_konsoliderad.html` — SHA-256 `ba191e27ab7e7cd2ce3fd6705c9489dba418563e16ffb2a137727d040a004c18`
- `auto-2026-12-10/se-preparatory-works/prop-2007-08-126_Patientdatalag.pdf` — SHA-256 `326dad2e0c562d977d1e02f6e471f5d4b52040da716ab28edccc68f8826c9fe3`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.96; RDR-11 Context (l.529) | Prop. 2007/08:126 p. 203: PDL governs research integrated with care | prop. 2007/08:126 s. 203 and s. 51 | I de fall forskningen bedrivs integrerat med vården av patienter kommer patientdatalagen att vara tillämplig beträffande den personuppgiftsbehandling som rör vården, t.ex. i fråga om journalföringen. (s. 51: Den särskilda personuppgiftsbehandling som föranleds av forskningen i den patientnära forskningen ska inte regleras av patientdatalagen.) | partially — corrected: PDL covers the care-related processing, not documentation made solely for research (register, RDR-11, FR JF-01) |
| FR JF-01 Bakgrund (l.115), l.143 | PDL governs journal-keeping where research is integrated with care | prop. 2007/08:126 s. 51 och 203 | Till den del den patientnära forskningen innefattar patientjournalföring eller annan dokumentation som hör till vården, ska den informationshanteringen dock regleras av patientdatalagen. | supports |
| M l.96; RDR-11; RO l.247, l.477; G0 l.747; SD l.243; FR l.115, l.142, l.1083 | Journal "vid vård av patienter" | PDL 3 kap. 1 § | 1 § Vid vård av patienter ska det föras patientjournal. En patientjournal ska föras för varje patient och får inte vara gemensam för flera patienter. | supports |
| M l.96; FR l.142, l.1083 | 3 kap. 3 § (who keeps a journal) | PDL 3 kap. 3 § 1 | 3 § Skyldig att föra en patientjournal är 1. den som enligt 4 kap. patientsäkerhetslagen (2010:659) har legitimation eller särskilt förordnande att utöva ett visst yrke, | supports |
| FR JF-01 g (l.125), l.1083 | Ten-year retention (3 kap. 17 §) | PDL 3 kap. 17 § | 17 § En journalhandling ska bevaras minst tio år efter det att den sista uppgiften fördes in i handlingen. | supports (now in the register row) |
| FR JF-01 h (l.126), l.149, l.1083 | 2 kap. 6 § personuppgiftsansvar in care | PDL 2 kap. 6 § | 6 § En vårdgivare är personuppgiftsansvarig för den behandling av personuppgifter som vårdgivaren utför. I en region och en kommun är varje myndighet som bedriver hälso- och sjukvård personuppgiftsansvarig för den behandling av personuppgifter som myndigheten utför. | supports (now in the register row) |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-08 — Regulation

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/eu/MDR_2017-745_consolidated_02017R0745-20261109_EN.xhtml` — SHA-256 `bd269e0a44078ef7a03c81d4770c92958978b77b068801ca86a8b3d027441e24`
- `auto-2026-12-10/eu/MDR_2017-745_OJ-L117-2017_original-with-recitals_32017R0745_EN.xhtml` — SHA-256 `81790aaa50163ca27e3794c82cfa8cee875cae2dace3ad3ab9e72d9f890e94f5`
- `auto-2026-12-10/eu/MDR-IVDR-revision_proposal_COM-2025-1023_52025PC1023_act_EN.xhtml` — SHA-256 `457104347e61a3eed278e6a93bb48044eac08ebdc50b8ff91b805999774c9cf3`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.97, W-01; RDR-01; SP l.623, l.657, V-15 | COM(2025) 1023 replaces Art. 2(1) second subparagraph, deletes Art. 82, widens Art. 62, adds Art. 4a; nothing in force | Proposal Art. 1 points (2)(a), (3)–(4), (53), (64) | (2)Article 2 is amended as follows: (a)in point (1), the second subparagraph is replaced by the following: … (4)the following Article 4a is inserted: … (53)in Article 62, the introductory wording is replaced by the following: … (64)Article 82 is deleted; | supports |
| RDR-01 Context; M RC-01; IPS l.8, l.127 | Art. 2(1) lists prevention, monitoring, treatment, alleviation | Art. 2(1) first subparagraph | ‘medical device’ means any instrument, apparatus, appliance, software, implant, reagent, material or other article intended by the manufacturer to be used, alone or in combination, for human beings for one or more of the following specific medical purposes: — diagnosis, prevention, monitoring, prediction, prognosis, treatment or alleviation of disease, | supports |
| IPS §3a; RDR-02; P l.103 | §3a argues each Art. 2(1) indent | Art. 2(1) second subparagraph | The following products shall also be deemed to be medical devices: — devices for the control or support of conception; — products specifically intended for the cleaning, disinfection or sterilisation of devices as referred to in Article 1(4) and of those referred to in the first paragraph of this point. | partially — corrected: IPS §3a gains the cleaning/disinfection indent; decision support labelled as an MDCG step, not an indent |
| RDR-01 Context | Intended purpose from label, instructions, promotional material | Art. 2(12) | ‘intended purpose’ means the use for which a device is intended according to the data supplied by the manufacturer on the label, in the instructions for use or in promotional or sales materials or statements and as specified by the manufacturer in the clinical evaluation; | supports |
| RDR-01 option (b) (l.94) | Art. 2(12) makes the sponsor the one who sets the intended purpose | Art. 2(12) | ‘intended purpose’ means the use for which a device is intended according to the data supplied by the manufacturer … | partially — corrected: sponsor-as-manufacturer marked as the plan's assumption; memo names the manufacturer if MDSW |
| IPS l.8; RDR-01 item 3; SP V-04 | Recital 19 as an interpretive source | Recital 19 (OJ L 117, 5.5.2017) | software in its own right, when specifically intended by the manufacturer to be used for one or more of the medical purposes set out in the definition of a medical device, qualifies as a medical device, while software for general purposes, even when used in a healthcare setting, or software intended for life-style and well-being purposes is not a medical device. | supports |
| SP §5 (l.519, l.521) | Recital 19: "life-style and well-being applications"; first limb not in the extract | Recital 19, first sentence | It is necessary to clarify that software in its own right, when specifically intended by the manufacturer to be used for one or more of the medical purposes set out in the definition of a medical device, qualifies as a medical device, while software for general purposes, even when used in a healthcare setting, or software intended for life-style and well-being purposes is not a medical device. | contradicts — corrected: the word is "purposes"; the first limb is in the primary text (SP §5, V-04) |
| SP l.623; M l.97 | Art. 2(45) definition of clinical investigation | Art. 2(45) | ‘clinical investigation’ means any systematic investigation involving one or more human subjects, undertaken to assess the safety or performance of a device; | supports |
| SP l.623–624; G0 l.748; SD l.247 | Investigations not for Art. 62(1) purposes fall under Art. 82 | Art. 82(1) | Clinical investigations, not performed pursuant to any of the purposes listed in Article 62(1), shall comply with the provisions of Article 62 (2) and (3), points (b), (c), (d), (f), (h), and (l) of Article 62(4) and Article 62(6). | supports |
| SP l.625 | Member States "may" set additional requirements | Art. 82(2) | In order to protect the rights, safety, dignity and well-being of subjects and the scientific and ethical integrity of clinical investigations not performed for any of the purposes listed in Article 62(1), each Member State shall define any additional requirements for such investigations, as appropriate for each Member State concerned. | partially — corrected: "ska fastställa" (shall define) (SP) |
| M RC-27; RDR-01 (a); G0 l.165, l.616; SP l.25, l.626; SD l.39 | Under COM(2025) 1023 the route is "Art. 62 and 70 as amended" | Proposal Art. 1 points (53), (64); no point amends Art. 70 | (53)in Article 62, the introductory wording is replaced by the following: ‘Clinical investigations shall be designed, authorised, conducted, recorded and reported in accordance with the provisions of this Article, of Articles 63 to 73 and of Articles 75 to 80 … where they are carried out to assess an investigational device that has not been placed on the market or put into service | partially — corrected: Art. 62 with new introductory wording, Art. 70 unchanged, Art. 82 deleted (all six locations) |
| SP l.639, V-12 | Art. 65 applies today through lag (2021:600) 2 kap. 6 § | Art. 82(1), 62(4)(d), 65 | (d) vulnerable populations and subjects are appropriately protected in accordance with Articles 64 to 68; … A clinical investigation on minors may be conducted only where, in addition to the conditions set out in Article 62(4), all of the following conditions are met: (a) the informed consent of their legally designated representative has been obtained; | supports (reviewer: 2 kap. 6 § applies all MDR investigation rules; Art. 82(1) is a parallel route; no change) |
| SP l.628 | Art. 70(7)(a) route for some classes, otherwise 70(7)(b) | Art. 70(7)(a)–(b) | (a) in the case of investigational class I devices or in the case of non-invasive class IIa and class IIb devices, unless otherwise stated by national law, immediately after the validation date … (b) in the case of investigational devices, other than those referred to in point (a), as soon as the Member State concerned has notified the sponsor of its authorisation | supports |
| RDR-01 (l.135); SP l.637, V-10 | No in-house exemption because another legal entity maintains the system; no-transfer condition known from a secondary source | Art. 5(5) first subparagraph and point (a) | the requirements of this Regulation shall not apply to devices, manufactured and used only within health institutions established in the Union, provided that all of the following conditions are met: (a) the devices are not transferred to another legal entity, | partially — corrected: condition quoted from Art. 5(5)(a); "maintained by" marked as the plan's application (RDR-01, SP) |
| M SRC-GUIDE-10 row | COM(2025) 1023 amends Art. 5(5) "with no effect" on the reasoning | Proposal Art. 1 point (5)(a)(i)(1) | ‘(a)the devices are not transferred to another legal entity, except to another health institution in the duly justified interest of public health, patient safety or patient health, or to prepare or respond to a public health emergency;’ | partially — corrected: "no effect" marked as interpretation, re-check under W-01 including Klara Psykiatri AB as a possible health institution |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-09 — Lag

**Status after round 4:** EXT.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/se-statutes/SFS-2021-600_lag-med-kompletterande-bestammelser-EU-MDR_konsoliderad.html` — SHA-256 `2da18103862f8dec8fe513dda5d37dc5b4fee1afa398b989a3038eb8e17b6194`
- `auto-2026-12-10/se-statutes/SFS-2021-603_lag-etisk-granskning-EU-MD-forordningar_konsoliderad.html` — SHA-256 `1ccf43ad1ab18f62543c37c32d8ebf4c9201e5fb4ab8e0d767e08d28ec317a20`
- `auto-2026-12-10/se-statutes/SFS-2021-631_forordning-kompletterande-bestammelser-EU-MD-forordningar_konsoliderad.html` — SHA-256 `0a309335ff101de0b0c4930d489c01d748eb8007d034b92dd36a28ed55a1ac7f`
- `auto-2026-12-10/se-foreskrifter/HSLF-FS-2021-32_Lakemedelsverket_kompletterande-bestammelser-EU-MD-forordningar_konsoliderad.pdf` — SHA-256 `c1c6f0f2626ae218f71fa6ac76d439170d5699bb62ad54e5106b1c06cd8afeb7`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.98 (title); SD l.248; FR l.1110 | Title "… till EU:s förordning om medicintekniska produkter" | Rubrik (ändrad t.o.m. SFS 2026:499) | Lag (2021:600) med kompletterande bestämmelser till EU:s förordningar om medicintekniska produkter | partially — corrected: plural "förordningar" (register, SD, FR) |
| M RC-27; RDR-01 (a), RDR-13 pt 9; SP V-12 | 16–17-year-olds need guardian consent as well as their own on the MDR route | 2 kap. 2 § (Lag 2021:602) | 2 § För en försöksperson som är underårig är vårdnadshavarna de lagligen utsedda ställföreträdare som får ge informerat samtycke till en klinisk prövning eller en prestandastudie på försökspersonens vägnar. En underårig försöksperson som har fyllt 15 år ska också själv ge sitt informerade samtycke ... under förutsättning att den underårige inser vad prövningen eller studien innebär för honom eller henne. | supports |
| M RC-27; RDR-01 (a); SD l.39; SP l.25, l.626; G0 l.748 | If MDSW: Art. 82 with tillstånd under 2 kap. 6 §, ethical review under lag (2021:603) | Lag 2 kap. 6 § första och andra stycket; HSLF-FS 2021:32 6 kap. 1 och 3 §§ | 6 § Bestämmelserna om kliniska prövningar i förordning (EU) 2017/745, denna lag och föreskrifter som har meddelats i anslutning till lagen ska även gälla för en klinisk prövning som inte genomförs i något av de syften som anges i artikel 62.1 ... För dessa prövningar krävs tillstånd i enlighet med artikel 70.7 b i förordningen. Regeringen eller den myndighet som regeringen bestämmer får meddela föreskrifter om undantag | partially — corrected: main rule tillstånd (70.7 b) with the HSLF-FS 2021:32 6 kap. exceptions (70.7 a route; notification) (all locations) |
| M l.98 (HSLF-FS 2021:32); SP V-07 | 6 kap. 1 §: 70.7 a route; EPM decides within 40 days; 3 § notification | HSLF-FS 2021:32 6 kap. 1 § (2021:60), 3 §; lag (2021:603) 5 § | får sponsorn ... påbörja prövningen i enlighet med artikel 70.7 a ... − omedelbart efter valideringsdatum om Etikprövningsmyndigheten har avgett ett positivt yttrande ... eller annars − 40 dagar efter valideringsdatum, under förutsättning att Etikprövningsmyndigheten inte har avgett ett negativt yttrande. / Lag 2021:603 5 §: Beslutet ska meddelas senast 40 dagar efter utgången av det valideringsdatum | partially — corrected in the register: start rule and EPM decision deadline separated; 6 kap. 1 § b and the 3 § conditions added (V-07 unchanged) |
| M l.98; SP V-07 | 2 kap. 6 § original wording since 2021-07-15; 2024 package changed lag (2021:603) 4–5 §§ | Lag (2021:600) övergångsbestämmelser p. 1; lag (2021:603) 4 och 5 §§ | 1. Denna lag träder i kraft den 15 juli 2021. / (2021:603 4 § and 5 § each end) Lag (2024:235). | supports |
| FR l.51 | MDSW leads to MDR investigation rules and stops the plan | Lag 2 kap. 6 § första stycket | Bestämmelserna om kliniska prövningar i förordning (EU) 2017/745, denna lag och föreskrifter som har meddelats i anslutning till lagen ska även gälla för en klinisk prövning som inte genomförs i något av de syften som anges i artikel 62.1 i förordning (EU) 2017/745. | supports |
| M W-01 | Legislative status of COM(2025) 1023 and Swedish consequential changes (SFSR check) unverified | — | (no primary text on file) | no primary text — row stays EXT |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-10 — Regulation

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/eu/AIAct_2024-1689_consolidated_02024R1689-20260727_EN.xhtml` — SHA-256 `5e7719f77e8a606b257dc25958ee3222c4383300a5a34270a5b850a2ce8b8715`
- `auto-2026-12-10/eu/AIOmnibus_Regulation_2026-1744_OJ-L-2026-1744_32026R1744_EN.xhtml` — SHA-256 `9d754652b867722807e4219c85912ce354233e58a1b4eb8c7752b4d1922993db`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.99, W-28 | AI Act as amended by 2026/1744 (OJ 24.7.2026; in force 2026-07-27): Art. 2(6) unchanged, Art. 4 new, Art. 50 | Reg. 2026/1744 Art. 1 points (2), (5), (20); final article | (2) Article 2 is amended as follows: (a) paragraph 2 is replaced … (b) paragraph 7 is replaced … (5) Article 4 is replaced by the following: ‘Article 4 AI literacy … This Regulation shall enter into force on the third day following that of its publication in the Official Journal of the European Union. | supports |
| M RC-28; RDR-07; PB T6 | If AI were used: Art. 50; Art. 2(6) research exemption assumed not to apply | Art. 2(6); Art. 50(1)–(2) | This Regulation does not apply to AI systems or AI models, including their output, specifically developed and put into service for the sole purpose of scientific research and development. … Providers … generating synthetic audio, image, video or text content, shall ensure that the outputs of the AI system are marked in a machine-readable format and detectable as artificially generated | supports |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-11 — HSLF-FS 2016:40 as amended by HSLF-FS 2025:57

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/se-foreskrifter/HSLF-FS-2016-40_Socialstyrelsen_journalforing-och-personuppgifter_konsoliderad.html` — SHA-256 `af44c0f977bb9c42ac9591b19197e35ab2fa26bfd177a510b2773a7507840abb`
- `auto-2026-12-10b/se-foreskrifter/socialstyrelsen/HSLF-FS-2016-40_grundforfattning_tryckt.pdf` — SHA-256 `a5e7857c21e38a8453e8ed813b43ca50ce0814c5a3893495811d18c692475400`
- `auto-2026-12-10b/se-foreskrifter/socialstyrelsen/HSLF-FS-2017-3_andring-HSLF-FS-2016-40_tryckt.pdf` — SHA-256 `51a028ade6d0ef865a962868da71a93eb720d5051b0a6eb6e5e6c1608067925b`
- `auto-2026-12-10b/se-foreskrifter/socialstyrelsen/HSLF-FS-2018-22_andring-HSLF-FS-2016-40_tryckt.pdf` — SHA-256 `8f1a0948f90b116055b40ffa2b08306ebe18abfa96bbc8a09856c5778f5a2f61`
- `auto-2026-12-10b/se-foreskrifter/socialstyrelsen/HSLF-FS-2020-56_andring-HSLF-FS-2016-40_tryckt.pdf` — SHA-256 `264d11a8a1711fab2e039c3ef551cac7018ca853762a1ac7799c0145b1af565b`
- `auto-2026-12-10b/se-foreskrifter/socialstyrelsen/HSLF-FS-2025-57_andring-HSLF-FS-2016-40_tryckt.pdf` — SHA-256 `531d2f09d4f1501de5f11e47430e9b77eb975d3b00f58a63f1e5420ce416aa69`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.100; FR l.148, l.1084 | Applies when a vårdgivare processes patients' data in care, not only journal data | 1 kap. 1 § | 1 § Dessa föreskrifter ska tillämpas då vårdgivare behandlar patienters personuppgifter i verksamhet som omfattas av 1 kap. 1 § patientdatalagen (2008:355). | supports |
| M l.100 (3 kap. 15–17 §§ gloss); FR JF-01 h | MFA for direct access incl. patient access; exemption for reminders and kallelser | 3 kap. 15 § 1–2 (2025:57), 16 §, 17 §; 4 kap. 11 § | 15 § Vid elektronisk överföring av personuppgifter ska vårdgivaren ansvara för att 1. obehöriga inte kan ta del av uppgifterna, och 2. tillgång till uppgifterna genom elektronisk åtkomst, direktåtkomst eller annat elektroniskt utlämnande ges efter flerfaktorsautentisering. 16 § Vårdgivaren får efter att ha gjort en behovs- och riskanalys besluta om undantag från kraven i 15 § 1 vid överföring av påminnelser och kallelser | partially — corrected: the 16 § exemption covers 15 § 1 only, not MFA; 17 § conditions; patient access is 4 kap. 11 § (register, FR JF-01 h) |
| RDR-05 pt 8, RDR-11 Revisit; P Q-08 | If care: MFA for the read page (3 kap. 15 § 2, 4 kap. 11 §) | 4 kap. 11 § (2025:57) | 11 § Vårdgivaren ska ansvara för att en enskilds tillgång, genom direktåtkomst eller annat elektroniskt utlämnande, till uppgifter om sig själv och till dokumentation om åtkomst endast tillåts efter att den enskildes identitet har säkerställts genom flerfaktorsautentisering. | supports |
| FR JF-01 h, l.18, l.75, l.134, l.138, l.1027; RO l.264, P-20; G0 l.67, l.142, l.145, l.153, Q-08; SD SB-27 | "Stark autentisering" required for the read link if care | 2 kap. 1 § (definition), 3 kap. 15 § 2, 4 kap. 11 § (2025:57) | flerfaktorsautentisering   kontroll av uppgiven identitet på flera av varandra oberoende sätt | partially — corrected: "flerfaktorsautentisering" in every Swedish location ("stark autentisering" was the 2016 term) |
| M l.100, RC-22, REQ-OPS-009, REQ-AUD-004; RDR-11; RO l.264 | If care: behovs- och riskanalys, logs, log checks, logs kept five years | 4 kap. 2 a, 9, 9 b §§ (2025:57) | 9 § Vårdgivaren ska ansvara för att varje användares åtkomst till uppgifter om en patient dokumenteras (loggas). ... 9 b § Vårdgivaren ska ansvara för att 1. systematiska och återkommande stickprovskontroller görs av den åtkomst som har förekommit, 2. kontroller görs vid misstanke om obehörig åtkomst, 3. kontroller av loggar dokumenteras, och 4. loggar sparas minst fem år. | supports |
| M REQ-AUD-003; RO l.264 | If care, audit entries kept at least five years from each entry | 4 kap. 9 b § 4 | 4. loggar sparas minst fem år. | supports (the plain reading; no change) |
| M l.100; RDR-11 | Aktivt val and nödöppning are narrower (4 kap. 5, 7, 8 §§) | 4 kap. 5, 7 och 8 §§ | 8 § En vårdgivare som är ansluten till systemet med sammanhållen vård- och omsorgsdokumentation ska säkerställa att behöriga användare får tillgång till de uppgifter om en patient som kan antas ha betydelse för den vård patienten oundgängligen behöver när det föreligger fara för hans eller hennes liv eller allvarlig risk för hans eller hennes hälsa. | supports |
| M l.100; FR l.148, l.1084; P l.522 | As amended by HSLF-FS 2025:57, applies from 2026-02-01 | HSLF-FS 2025:57 ikraftträdande | Denna författning träder i kraft den 1 februari 2026. | supports |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-12 — Lag

**Status after round 4:** EXT.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/se-statutes/SFS-2022-482_Lag-om-elektronisk-kommunikation_LEK_konsoliderad.html` — SHA-256 `dcf424133cb827655957f368c7dbd9436f9ea805bb20d7d2de8048ae074953d9`
- `auto-2026-12-10b/se-statutes/SFS-2022-511_Forordning-om-elektronisk-kommunikation_FEK_konsoliderad.html` — SHA-256 `5d3765d4bda6a6844c2fde892a90c8725f31ff8c2c611c490882508922f0a484`
- `auto-2026-12-10/guidance/pts/Prop-2025-26-233_Nya-regler-mot-bedragerier-elektroniska-kommunikationer.pdf` — SHA-256 `eda3daf8e3e662039cfc0adbb32dcfcae55a2c232cfc0b78fb4470fa17d21571`
- `auto-2026-12-10/guidance/pts/PTS-ER-2024-31_motverka-bedragerier-via-elektroniska-kommunikationstjanster_slutrapport.pdf` — SHA-256 `44e2de2549dc952f89f1a5916e2e39465efbedb176873bb2cca19ebe52a90cf3`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.101; P l.347, l.521; RDR-05, RDR-21 pt 8; FR JF-16; RO l.217, l.483; SD l.161; BR l.118 | Traffic data six months, location two months; no content; contract and dontlog cannot shorten it | LEK 9 kap. 19 §, 22 § första stycket; FEK 9 kap. 7 § | 22 § Uppgifter som avses i 19 § ska lagras enligt följande: - Uppgifter som genereras eller behandlas vid telefonitjänst och meddelandehantering via mobil nätanslutningspunkt ska lagras i sex månader. Lokaliseringsuppgifter ska dock lagras i endast två månader. | supports |
| M l.101, REQ-SCH-013; SD l.210; P l.710, RSK-17; RDR-03, RDR-21 pt 8; FR JF-16 g | From 2026-08-01 "operators" may not transmit messages that traffic data suggest are fraud | LEK 4 kap. 12 § (Lag 2026:1302); 9 kap. 6 a §; prop. 2025/26:233 p. 1, p. 31 | 12 § En tillhandahållare av en allmänt tillgänglig nummerbaserad interpersonell kommunikationstjänst ska avstå från att överföra ett elektroniskt meddelande, om trafikuppgifter ger anledning att anta att meddelandet överförs som ett led i ett bedrägeri. Detsamma gäller om trafikuppgifter ger anledning att anta att meddelandet överförs i syfte att på något annat sätt vilseleda en vidare krets av mottagare. | partially — corrected: duty-holder named, "ska avstå" (a duty), misleading limb added (matrix, RDR-21, plan WP03-T10 and RSK-17, SD, FR) |
| M l.101 (27 §); RDR-21 pt 2; FR JF-16 f | Stored inbound bodies are processing for the customer (9 kap. 27 §) | LEK 9 kap. 27 § första och andra stycket | 27 § Utöver vad som anges i 1-3, 6 a och 31 §§ får inte någon annan än berörda användare ta del av eller på något annat sätt behandla uppgifter i ett elektroniskt meddelande ... om inte någon av användarna har samtyckt till behandlingen. Detta hindrar inte 1. lagring som är automatisk, mellanliggande och tillfällig, om den är nödvändig för överföring | partially — corrected: the provision stated; "processing for the customer" marked as the analyst's reading; no storage duty for content (9 kap. 19 §) |
| M l.101; P G0; FR l.160, l.190; G0 l.86, l.750; RDR-21 | 46elks confidentiality under 9 kap. 31 § | LEK 9 kap. 31 § första stycket | 31 § Den som tillhandahåller ett elektroniskt kommunikationsnät eller en elektronisk kommunikationstjänst som inte är en nummeroberoende interpersonell kommunikationstjänst, får inte obehörigen föra vidare eller utnyttja det som han eller hon i samband med tillhandahållandet har fått del av eller tillgång till i form av 1. en uppgift om abonnemang, 2. innehållet i ett elektroniskt meddelande, eller 3. en annan uppgift | supports |
| M l.101 (FEK) | FEK 4 kap. 7–12 §§, 9 kap. 2 a § and 4–9 §§: voluntary register of alphanumeric sender names; föreskrift powers | FEK 4 kap. 7 § (2026:1303); 9 kap. 4, 6, 7 §§ | 7 § Post- och telestyrelsen får med hjälp av automatiserad behandling föra ett register över uppgifter om anmälda avsändarnamn för sms-meddelanden. ... (9 kap.) 7 § När det gäller telefonitjänst och meddelandehantering via mobil nätanslutningspunkt ska följande lagras: 1. uppringande och uppringt nummer, avsändares och mottagares nummer eller annan meddelandeadress, | partially — corrected: 9 kap. 4–9 §§ are the retention duty; "frivillig" attributed to the promemoria (Bilaga 2 p. 221); FEK was not on file before (now auto-2026-12-10b) |
| P WP03 (l.723) | The register covers alphanumeric names; with a numeric sender it does not apply | prop. 2025/26:233 s. 13, s. 221; FEK 4 kap. 7 § | Det kan exempelvis vara i situationer där avsändarnamn för sms används i stället för nummer vid kommunikation med nummer i en nationell eller internationell nummerplan. ... (s. 221) Att registrera avsändarnamn i registret ska vara frivilligt. | supports |
| BR l.119 | Registret (från 2026-08-01) gäller alfanumeriska avsändarnamn; berör inte studien | FEK 4 kap. 7 §; prop. 2025/26:233 s. 13, 221 | 7 § Post- och telestyrelsen får med hjälp av automatiserad behandling föra ett register över uppgifter om anmälda avsändarnamn för sms-meddelanden. Förordning (2026:1303). | partially — corrected: start date removed as unsupported; frivillighet attributed to the promemoria; conclusion marked as the analyst's reading (BR) |
| M W-12 | Föreskrift powers (FEK 4 kap. 12 § p. 4–7, 9 kap. 2 a §) | FEK 4 kap. 12 § 4–7; 9 kap. 2 a § | 4. föreskrifter om vilka åtgärder som ska vidtas för att fullgöra skyldigheten att avstå från att överföra ett elektroniskt meddelande enligt 4 kap. 12 § första stycket i samma lag, 5. föreskrifter om vilka uppgifter som ska ingå i det register över anmälda avsändarnamn för sms-meddelanden som avses i 7 §, | supports |
| M W-22, W-23 | ProtectEU data-retention follow-up; Digital Networks Act Art. 103 | — | (no primary text on file) | no primary text — row stays EXT |
| M l.101; RDR-21 pt 2 | 46elks's operator status for named data categories | — | (search extract only; no primary text) | no primary text — row stays EXT (letter A asks 46elks) |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-13 — Cybersäkerhetslag

**Status after round 4:** EXT.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/se-statutes/SFS-2025-1506_Cybersakerhetslagen_konsoliderad.html` — SHA-256 `941d6bb4b145020ed98be11743c449b9123a5cb2eb4f86bf4a5fa44138bf8638`
- `auto-2026-12-10/se-statutes/SFS-2025-1507_Cybersakerhetsforordningen_konsoliderad.html` — SHA-256 `927063d032eca89cac841298911bcc5e501092427344bc72247d76da0979170f`
- `auto-2026-12-10/eu/NIS2_Directive_2022-2555_OJ-L333-2022_32022L2555_EN.xhtml` — SHA-256 `6ee66d5c419d9a056fb98d94083cacf9b818803bd6b416435718e0d4919cb589`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.102; FR JF-09; RDR-21 pt 9 | In force since 2026-01-15 | Övergångsbestämmelser p. 1 | 1. Denna lag träder i kraft den 15 januari 2026. | supports |
| M l.102; FR JF-09; RDR-21 pt 9; RO l.89; G0 l.484 | Region Stockholm in scope as väsentlig | Lag 1 kap. 3 § 2; 9 § första stycket 2 a | 3 § Lagen gäller för en verksamhetsutövare som är ... 2. en region, en kommun eller ett kommunalförbund. ... 9 § Som väsentlig verksamhetsutövare räknas ... 2. en verksamhetsutövare som är större än ett medelstort företag och som a) är en kommun eller en region, | supports |
| FR JF-09 (l.435); M l.102; RDR-21 pt 9 | KI is not designated in the cybersäkerhetsförordning; confirms its own position | Förordning 4 §; lag 1 kap. 3 § 1 och 8 §; NIS2 Art. 6(41) | 4 § De myndigheter som omfattas av bilaga 1 till förordningen (2022:524) om statliga myndigheters beredskap ska, om de inte är undantagna med stöd av 1 kap. 12 § cybersäkerhetslagen (2025:1506), omfattas av cybersäkerhetslagen. | partially — corrected: designation is by reference to bilaga 1 to förordning (2022:524), not on file; KI not named (FR, M, RDR-21) |
| FR JF-09; RDR-21; RO l.89; G0 l.455 | Klara Psykiatri AB may be in scope as a vårdgivare if at least medium-sized | Lag 1 kap. 4 §; NIS2 Annex I | 4 § Lagen gäller också för en verksamhetsutövare som 1. omfattas av bilaga 1 eller 2 till NIS 2-direktivet i den ursprungliga lydelsen ... 2. är etablerad i Sverige, och 3. storleksmässigt motsvarar eller är större än ett medelstort företag. / NIS2 Annex I: Healthcare providers as defined in Article 3, point (g), of Directive 2011/24/EU | supports |
| M l.102 (pinpoints) | Scope pinpoints 1 kap. 3, 9 and 14 §§ | 1 kap. 4 § and 14 § | 14 § Denna lag gäller inte för regeringen, Regeringskansliet, utlandsmyndigheter, kommittéväsendet, myndigheter under riksdagen, domstolar och inte heller för nämnder som utövar rättskipning. Lagen gäller inte heller för förbundsfullmäktige eller förbundsdirektion i ett kommunalförbund, kommunfullmäktige och regionfullmäktige. | partially — corrected: per-entity pinpoints (3 § 2 with 9 § 2 a; 3 § 1/8 § with förordning 4 §; 4 § with NIS2 Annex I; 14 §) in the register and JF-09 källor |
| M l.102; P l.160, Q-27 (a); FR JF-09; RO; G0 | Supply-chain security a statutory duty (2 kap. 3 § p. 4) | Lag 2 kap. 3 § andra stycket 4; NIS2 Art. 21(2)(d) | Säkerhetsåtgärderna ska åtminstone avse 1. strategier för riskanalys och för nätverks- och informationssystemens säkerhet, 2. incidenthantering, 3. kontinuitetshantering och krishantering, 4. säkerhet i leveranskedjan, / NIS2: (d) supply chain security, including security-related aspects concerning the relationships between each entity and its direct suppliers or service providers; | supports |
| M l.102, REQ-OPS-008; P l.760; FR JF-09; RDR-21 pt 9; RO; G0 | Incidents to the FRA CSIRT: 24 h, 72 h, final report within one month | Lag 2 kap. 5, 6, 8 §§; förordning 6 §, 31 §; NIS2 Art. 23(4) | 5 § Verksamhetsutövare ska upplysa den myndighet som regeringen bestämmer om en betydande incident så snart det kan ske, dock senast 24 timmar efter det att verksamhetsutövaren har fått kännedom om incidenten. / Förordning 6 § Incidentrapportering enligt 2 kap. 5-8 §§ cybersäkerhetslagen (2025:1506) ska göras till CSIRT-enheten enligt 31 §. / NIS2 (d): a final report not later than one month after the submission of the incident notification under point (b) | supports; register (and RDR-21 pt 9, FR JF-09) now anchor the final report to the incidentanmälan (8 §) |
| P WP19-T05 (l.1083); FR JF-09 c | The annex supports the controller's NIS2 audit and scanning duties | Lag 3 kap. 3, 5–7 §§; 2 kap. 3 § andra stycket 4 och 6 | 5 § En tillsynsmyndighet får utföra regelbundna säkerhetsrevisioner av väsentliga verksamhetsutövare eller låta ett oberoende organ utföra sådana säkerhetsrevisioner. ... 7 § En tillsynsmyndighet får genomföra säkerhetsskanningar hos den som står under tillsyn. En säkerhetsskanning ska ske i samarbete med verksamhetsutövaren. | partially — corrected: audits and scans are the supervisor's powers; the controller's own duties are 2 kap. 3 § p. 4 and 6 and cooperation (plan, FR) |
| M l.102 (NIS2); FR; RDR-21; P | Cybersäkerhetslagen implements NIS2 | NIS2 Art. 41(1)–(2) | 1. By 17 October 2024, Member States shall adopt and publish the measures necessary to comply with this Directive. … They shall apply those measures from 18 October 2024. 2. When Member States adopt the measures referred to in paragraph 1, they shall contain a reference to this Directive | supports |
| M W-13; FR l.458 | MCFFS 2026:8, 2026:11 and 2026:12 reportedly in force; not read | — | (no primary text on file; mcf.se not reachable) | no primary text — row stays EXT |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-14 — Regulation

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/eu/DSA_2022-2065_OJ-L277-2022_32022R2065_EN.xhtml` — SHA-256 `11b119a7d45f3a10cd41714061f9d907839ef5d1634e41774490f00b95856bbf`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.103; RDR-12 pt 9; P Q-16; G0 l.320, l.752; SP K-15, V-14; FR JF-10 | Art. 26(3) and 28(2) are platform obligations that limit targeting | Art. 26(3); Art. 28(2) | 3. Providers of online platforms shall not present advertisements to recipients of the service based on profiling … using special categories of personal data referred to in Article 9(1) of Regulation (EU) 2016/679. … 2. Providers of online platform shall not present advertisements on their interface based on profiling … when they are aware with reasonable certainty that the recipient of the service is a minor. | supports |
| RDR-22 departure table ("Ad targeting age") | Art. 28(2) is the source for 18–25-only paid ads | Art. 28(2)–(3) | 2. Providers of online platform shall not present advertisements on their interface based on profiling … using personal data of the recipient of the service when they are aware with reasonable certainty that the recipient of the service is a minor. 3. Compliance with the obligations set out in this Article shall not oblige providers of online platforms to process additional personal data | supports (reviewer: a compressed cross-reference to RDR-12 pt 9, which already states that these are platform obligations; no change) |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-15 — Lag

**Status after round 4:** EXT.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/se-statutes/SFS-2016-1145_Lag-om-offentlig-upphandling_LOU_konsoliderad.html` — SHA-256 `113604269426b5b730547dade81649672af211199206ab805269af674cad3620`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.104; FR JF-08, l.428, l.1088; RO l.88, l.480; G0 l.493, l.753; RDR-21 pt 5 | R&D services under the CPV codes fall outside LOU unless both conditions; not operations or hosting | LOU 1 kap. 5 § | 5 § Denna lag gäller för upphandling av forsknings- och utvecklingstjänster som omfattas av CPV-koderna 73000000-2 till 73120000-9, 73300000-5, 73420000-2 eller 73430000-5, om 1. resultaten uteslutande tillkommer den upphandlande myndigheten i den egna verksamheten, och 2. den tillhandahållna tjänsten betalas helt av den upphandlande myndigheten. | supports |
| FR JF-08 Bakgrund (l.404) | Whether Region Stockholm and KI are upphandlande myndigheter is not verified | LOU 1 kap. 22 § | 22 § Med upphandlande myndighet avses en statlig eller kommunal myndighet. Vid tillämpning av denna lag ska med myndighet jämställas 1. beslutande församling i en kommun eller en region, | partially — corrected: definition quoted; conditional on RC-19 (FR JF-08) |
| M W-21 | EU Public Procurement regulation COM(2026) 590 (reported) | — | (no primary text on file) | no primary text — row stays EXT |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-16 — Socialtjänstlagen

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/se-statutes/SFS-2025-400_Socialtjanstlagen_konsoliderad.html` — SHA-256 `1fc7a8ce59bbf437f20a501f8ce68319f37aec9446fc4e13578fcca82cc9a391`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.105, REQ-SAF-005, -009; SD l.166, l.244; P WP19-T06; FR JF-04; RO l.258, l.260, l.482; G0 l.239, l.754; RDR-10 | Orosanmälan for a child under 18 under SoL 19 kap. 1 § (Lag 2025:1501), in force 2026-01-15 | 19 kap. 1 § första stycket (Lag 2025:1501); 3 kap. 1 § andra stycket; övergångsbestämmelser 2025:1501 p. 1 | 1 § Följande myndigheter och anställda hos sådana myndigheter samt följande andra yrkesverksamma personer är skyldiga att genast anmäla till socialnämnden om de i sin verksamhet får kännedom om eller misstänker att ett barn far illa: 1. myndigheter inom hälso- och sjukvården ... / Med barn avses en person under 18 år. / 1. Denna lag träder i kraft den 15 januari 2026. | supports (the barn definition is 3 kap. 1 § andra stycket, corrected in the register) |
| M l.105; FR JF-04 b (l.239) | Universities are not listed; the duty does not apply to all authorities | 19 kap. 1 § första stycket 1, 21 och 22 | 21. andra myndigheter om myndighetens verksamhet berör barn och unga, och 22. de som är verksamma inom yrkesmässigt bedriven enskild verksamhet och fullgör uppgifter som berör barn och unga eller inom annan sådan verksamhet inom hälso- och sjukvården eller tandvården, | partially — corrected: p. 21 and p. 22 added (register, FR JF-04 b) |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-17 — Offentlighets- och sekretesslagen

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/se-statutes/SFS-2009-400_Offentlighets-och-sekretesslagen_OSL_konsoliderad.html` — SHA-256 `4c0cdedb2a4087adc0f7b02c77275dc3e1fb1328e18d4cd76e88fb087b8b56eb`
- `auto-2026-12-10/se-statutes/SFS-2009-641_Offentlighets-och-sekretessforordningen_OSF_konsoliderad.html` — SHA-256 `ba425a1e71069d04a9629166dbe53e93c5e13b8bfec7302ce8bfe8eb24ccbd84`
- `auto-2026-12-10/se-preparatory-works/prop-2022-23-97_Sekretessgenombrott-teknisk-bearbetning-lagring_OSL-10-2a.pdf` — SHA-256 `3244eba74a828c0ae87b15ca7faae6f167df587b630d11ce55a4dcd754b80168`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.106; FR l.154, l.188, l.672, l.732, l.1090; RO l.87, l.467; G0 l.755; SD l.238; RDR-21 pt 3 | 10 kap. 2 a § (lag 2023:335, in force 2023-07-01): disclosure to a party that only technically processes or stores | OSL 10 kap. 2 a §; prop. 2022/23:97 s. 18 | 2 a § Sekretess hindrar inte att en uppgift lämnas till en enskild eller till en annan myndighet som för den utlämnande myndighetens räkning har i uppdrag att endast tekniskt bearbeta eller tekniskt lagra uppgiften, om det med hänsyn till omständigheterna inte är olämpligt att uppgiften lämnas ut. Lag (2023:335). [prop. 2022/23:97 s. 18:] Denna lag träder i kraft den 1 juli 2023. | supports (the olämplighet limb now kept in every description; see SRC-LAW-18) |
| M l.106; P G0 iv, l.249; RDR-21 pt 3; FR JF-02 c; RO l.87; G0 l.86 | Staff seeing readable data does not take the assignment outside 10 kap. 2 a § | prop. 2022/23:97 s. 17 | Att det ska vara fråga om endast teknisk bearbetning eller teknisk lagring hindrar inte att personal hos uppdragstagaren tar del av de uppgifter som hanteras för den uppdragsgivande myndighetens räkning. […] Det kan dock också röra sig om andra uppgifter i läsbar form (jfr prop. 1975/76:160 s. 87). | supports |
| M l.106; FR l.154, l.188, l.238, l.261, JF-15 d; RDR-10, RDR-21 pt 11 b | 10 kap. 15 a § and 27 § do not apply to 24 kap. 8 § data | OSL 10 kap. 15 a § tredje stycket (2025:934); 27 § andra stycket (2021:644) | [15 a §] Första stycket gäller inte i fråga om sekretess enligt 24 kap. 2 a och 8 §§, 25 kap. 1-5 och 8 §§ […] Lag (2025:934). [27 §] Första stycket gäller inte i fråga om sekretess enligt 24 kap. 2 a och 8 §§, 25 kap. 1-8 §§ | supports |
| M l.106, REQ-SAF-005, -009; FR l.238, l.261; RO l.260, l.467; G0 l.755; RDR-10 | The secrecy-breaking ground for an orosanmälan is 10 kap. 28 § | OSL 10 kap. 28 § första stycket | 28 § Sekretess hindrar inte att en uppgift lämnas till en annan myndighet, om uppgiftsskyldighet följer av lag eller förordning. | supports |
| M l.106; P WP19-T06; FR l.199, l.223, JF-15; RO l.258, l.467; RDR-10, RDR-21 | Disclosure with consent rests on 12 kap. 2 § | OSL 12 kap. 2 § | 2 § En enskild kan helt eller delvis häva sekretess som gäller till skydd för honom eller henne, om inte annat anges i denna lag. | supports |
| M l.106, l.129; FR l.147, l.205, l.226, l.1090, l.1101; RO l.258, l.467; RDR-11 | 8 kap. 2 § is the primary rule for the outer boundary between branches | OSL 8 kap. 2 § | 2 § Vad som föreskrivs om sekretess mot andra myndigheter i 1 § och vad som föreskrivs i andra bestämmelser i denna lag om uppgiftslämnande till andra myndigheter och överföring av sekretess mellan myndigheter, gäller också mellan olika verksamhetsgrenar inom en myndighet när de är att betrakta som självständiga i förhållande till varandra. | supports |
| M l.106; FR JF-04 a (l.238), l.261, l.1090; RDR-10 (l.509), RDR-18 pt 9 | Information about an orosanmälan is secret (40 kap. 7 g §) | OSL 40 kap. 7 g § (Lag 2025:1495) | 7 g § Sekretess gäller hos myndigheter och i verksamheter som avses i 19 kap. 1 § första stycket socialtjänstlagen (2025:400) för uppgift om en enskilds personliga förhållanden, om det inte står klart att uppgiften kan röjas utan att den enskilde eller någon närstående till denne lider men och uppgiften hänför sig till 1. en anmälan om oro för ett barn | partially — corrected: institutional limit, reverse damage test and 70 years stated; applicability at the huvudman open (M, RDR-10, FR) |
| M l.106, REQ-DAT-014; P G0, Q-38; IPS F-31; G0; FR JF-18; RO l.121, l.467 | Registration under OSL 5 kap. | OSL 5 kap. 1 §, 2 § | 1 § Allmänna handlingar ska registreras så snart de har kommit in till eller upprättats hos en myndighet […] Handlingar som inte omfattas av sekretess behöver inte registreras om de hålls ordnade […] 2 § […] 1. datum då handlingen kom in eller upprättades, 2. diarienummer eller annan beteckning […] 3. i förekommande fall uppgifter om handlingens avsändare eller mottagare, och 4. i korthet vad handlingen rör. | supports |
| FR JF-18 e (l.766), l.784 | Exemptions for large volumes by föreskrift ("enligt uppgift"; not in the register) | OSL 5 kap. 3 §; OSF 2 § | 3 § Om det finns särskilda skäl får regeringen meddela föreskrifter om att handlingar av ett visst slag som finns i betydande omfattning hos en myndighet inte behöver registreras enligt 1 §. [OSF 2 §:] Följande myndigheter är i den utsträckning som framgår nedan undantagna från registreringsskyldigheten enligt 5 kap. 1 § offentlighets- och sekretesslagen (2009:400). | partially — corrected: 5 kap. 3 § and OSF 2 § cited; no row for research data (FR JF-18 e); 5 kap. 1–3 §§ in the register |
| FR JF-02 h (l.167), l.192 | OSL 2 kap. 1 § (uppdrag hos myndigheten) "ej i källregistret" | OSL 2 kap. 1 § | Ett sådant förbud gäller också för en person som fått kännedom om uppgiften genom att för det allmännas räkning delta i en myndighets verksamhet 1. på grund av anställning eller uppdrag hos myndigheten, 2. på grund av tjänsteplikt, eller 3. på annan liknande grund. | supports — 2 kap. 1 § added to the register; FR now cites SRC-LAW-17 |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-18 — Lag

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/se-statutes/SFS-2020-914_Lag-om-tystnadsplikt-vid-utkontraktering_konsoliderad.html` — SHA-256 `8f894a21465493a66689d872bd3178140c816e4f11bf269ba0cc20caa69aee74`
- `auto-2026-12-10/se-preparatory-works/prop-2019-20-201_Tystnadsplikt-vid-utkontraktering_lag-2020-914.pdf` — SHA-256 `b218c8c777688a643272f3cef6be2827d451d9615d9316db81b7ab32a57c500d`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| P l.249; RDR-21 pt 3; FR JF-02 c; RO l.87 | An assignment with anything beyond technical steps falls outside; plaintext access only as strictly necessary | prop. 2019/20:201 s. 22, s. 18 | Att lagen är tillämplig när en tjänsteleverantörs uppdrag är att endast tekniskt bearbeta eller tekniskt lagra uppgifter innebär att ett uppdrag som innehåller annat än enbart sådana tekniska moment faller utanför tillämpningsområdet. [s. 18:] är avsikten att tjänsteleverantörens personal inte ska ta del av själva informationsinnehållet i större utsträckning än vad som kan anses vara absolut nödvändigt för att tillhandahålla tjänsterna i fråga. | supports |
| P l.249 (§7); RDR-21 pt 3 (l.893); FR l.154; RO l.87 | 10 kap. 2 a § and lag (2020:914) together "govern disclosure"; the test is only the technical limb | Lag (2020:914) 1 § and 4 §; OSL 10 kap. 2 a § | 1 § Denna lag tillämpas när en myndighet uppdrar åt ett företag eller en annan enskild (tjänsteleverantör) att endast tekniskt bearbeta eller tekniskt lagra uppgifter. […] 4 § Den som på grund av anställning eller på något annat sätt deltar i eller har deltagit i en tjänsteleverantörs verksamhet att på uppdrag av en myndighet endast tekniskt bearbeta eller tekniskt lagra uppgifter får inte obehörigen röja eller utnyttja dessa uppgifter. | partially — corrected: OSL 10 kap. 2 a § governs disclosure (with the olämplighet limb); lag (2020:914) 4 § is a duty of confidentiality (plan §7, RDR-21, FR, RO) |
| M l.107; FR l.189, l.1091; RO l.468; SD l.238 | Confidentiality duty of the outsourcing provider; in force 2021-01-01 | Lag (2020:914) 3 och 4 §§; prop. 2019/20:201 s. 4 | 3 § Vid tillämpningen av denna lag ska med en tjänsteleverantör jämställas en underleverantör som medverkar till att fullgöra tjänsteleverantörens uppdrag. 4 § Den som på grund av anställning eller på något annat sätt deltar i eller har deltagit i en tjänsteleverantörs verksamhet […] får inte obehörigen röja eller utnyttja dessa uppgifter. [prop. s. 4:] Denna lag träder i kraft den 1 januari 2021. | partially — corrected: the duty binds persons taking part in the provider's or a subcontractor's activity (register and Swedish tables) |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-19 — Tryckfrihetsförordningen

**Status after round 4:** EXT.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/se-statutes/SFS-1949-105_Tryckfrihetsforordningen_TF_konsoliderad.html` — SHA-256 `42ba5798016c1c4c6905d889aa72344a6aed478217a75b3e79882214955efb59`
- `auto-2026-12-10/se-statutes/SFS-2009-400_Offentlighets-och-sekretesslagen_OSL_konsoliderad.html` — SHA-256 `4c0cdedb2a4087adc0f7b02c77275dc3e1fb1328e18d4cd76e88fb087b8b56eb`
- `manual/region-stockholm-rs-2019-0549-riktlinje-informationshantering-arkiv.pdf` — SHA-256 `9217215805b8e32a65b76cc7adc95d482c201f9de55a05a3daab597a9c8cf7e2`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.108; SD l.239, l.306; FR JF-02 b, l.191, l.343, l.395, l.607, l.1092; RO l.91, l.469; RDR-18 pt 9; P l.1086 | TF 2 kap. governs allmänna handlingar and the right of access | TF 2 kap. 1 § and 4 § | 1 § Till främjande av ett fritt meningsutbyte, en fri och allsidig upplysning och ett fritt konstnärligt skapande ska var och en ha rätt att ta del av allmänna handlingar. […] 4 § En handling är allmän, om den förvaras hos en myndighet och enligt 9 eller 10 § är att anse som inkommen till eller upprättad hos en myndighet. | supports |
| FR JF-18 b (l.763), l.783 | TF 2 kap. decides when a document is inkommen or upprättad | TF 2 kap. 9 § första och tredje stycket; 10 § | 9 § En handling anses ha kommit in till en myndighet, när den har anlänt till myndigheten eller kommit behörig befattningshavare till handa. I fråga om en upptagning som avses i 3 § gäller i stället att den anses ha kommit in till myndigheten när någon annan har gjort den tillgänglig för myndigheten på det sätt som anges i 6 §. […] 10 § En handling anses ha upprättats hos en myndighet, när den har expedierats. | supports |
| FR JF-17 (l.684), l.730 | RS 2019-0549 fn 10 cites TF 2 kap. 21 § | TF 2 kap. 21 §; RS fn 10 (s. 7) | 21 § Om en myndighets verksamhet ska övertas av ett enskilt organ, får det i lag föreskrivas att regeringen eller en beslutande kommunal församling får besluta att allmänna handlingar som hänför sig till den verksamheten och som organet behöver för verksamheten får överlämnas dit utan att handlingarna därigenom upphör att vara allmänna. [RS fotnot 10:] Tryckfrihetsförordningen 2 kap 21 § | supports (21 § does not itself define utlån; JF-17 asks the question) |
| BR K-02 (l.375) | Whether answers are diarieförda follows from TF 2 kap. | OSL 5 kap. 1 §; TF 2 kap. 4, 9–10 §§ | 1 § Allmänna handlingar ska registreras så snart de har kommit in till eller upprättats hos en myndighet, om inte annat följer av andra-fjärde styckena. | partially — corrected: TF 2 kap. 4 och 9 §§ for allmän handling; OSL 5 kap. 1–2 §§ for registration (BR K-02) |
| M l.108, W-19; FR l.352, JF-07 a, l.1092 | HFD 2024 not. 6 and Dir. 2026:116 as context for processor-only records | TF 2 kap. 13 § andra stycket (on file); HFD and Dir. not on file | Som allmän handling anses inte en handling som en myndighet förvarar endast i syfte att kunna återskapa information som har gått förlorad i en myndighets ordinarie system för automatiserad behandling av information (säkerhetskopia). | no primary text for HFD 2024 not. 6 and Dir. 2026:116 — row stays EXT; TF 2 kap. 13 § cited alongside (register, W-19, FR) |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-20 — Högskolelagen

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10b/se-statutes/SFS-1992-1434_Hogskolelagen_konsoliderad.html` — SHA-256 `1cf748f0b96b5450263ba92a03abc40f75de2e49f08520cb539d353ec85fc5c0`
- `auto-2026-12-10b/se-preparatory-works/prop-2017-18-298_Behandling-av-personuppgifter-for-forskningsandamal.pdf` — SHA-256 `1d17b5b23c16148a9da799088794101f8ff05e0ac65b513be58a5cda896da1eb`
- `auto-2026-12-10/guidance/edpb/EDPB-Guidelines-1-2026-scientific-research_v1-consultation_2026-04-16.pdf` — SHA-256 `60155e9ef9d6a7af4b9ac98ea29c058c42ea8a390cd3d7a7fc43c74caf824f88`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.109; RO l.63, l.475; P Q-02; G0 l.649; FR JF-06 a, l.312, l.346, l.1093 | For KI the Art. 6(3) basis is HL 1 kap. 2 § första stycket 2; EDPB fn 84 names it | HL 1 kap. 2 § (Lag 2021:317); prop. 2017/18:298 p. 48; EDPB 1/2026 fn 84 | 2 § Staten ska som huvudman anordna högskolor för … 2. forskning och konstnärlig forskning samt utvecklingsarbete. [HL] Regeringens bedömning är därför att för universitet och högskolor med staten som huvudman är forskningsuppgiften fastställd i svensk lag [prop. p. 48] … 1 Chapter 2 § 2 p. Swedish law (SFS 1992:1434) on higher education. [EDPB fn 84] | supports |
| P Q-02; G0 l.649; RO l.63; FR JF-06 b (l.317) | The ethics approval is a supporting decision only (prop. p. 54) | prop. 2017/18:298 pp. 54–55 (avsnitt 7.2.2) | … anser därför regeringen att ett beslut enligt etikprövningslagen och eventuellt andra tillämpliga författningar ger en sådan grund för behandlingen som är fastställd i enlighet med nationell rätt enligt artikel 6.3 i dataskyddsförordningen. … Detta gäller på motsvarande sätt även för offentliga forskningsutförare, men som redovisats ovan har dessa i regel möjlighet att åberopa den rättsliga grunden uppgift av allmänt intresse | partially — corrected: p. 54 treats the approval as a basis; JF-06 b rewritten; Q-02, G0 and roles memo say "recorded alongside the task basis (pp. 54–55)" |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-21 — Hälso- och sjukvårdslagen

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10b/se-statutes/SFS-2017-30_Halso-och-sjukvardslagen_HSL_konsoliderad.html` — SHA-256 `50a8eaf38472b82307a9c77969b5371669c30a6a37a8807b57f51cff39018477`
- `auto-2026-12-10b/se-preparatory-works/prop-2017-18-298_Behandling-av-personuppgifter-for-forskningsandamal.pdf` — SHA-256 `1d17b5b23c16148a9da799088794101f8ff05e0ac65b513be58a5cda896da1eb`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| P Q-02, l.119, WP19-T08; G0 l.649, l.742; RO l.63, l.465, l.475; FR JF-06 a, l.334, l.344, l.1094; M RC-17, REQ-CON-006; RDR-12 pt 1 | For the Region the basis is HSL 18 kap. 2 § (folkhälsovetenskapligt forskningsarbete) with DSL 2 kap. 2 § 1; prop. pp. 43, 49 | HSL 18 kap. 2 § (Lag 2019:973); prop. 2017/18:298 p. 49 | Regioner och kommuner ska medverka vid finansiering, planering och genomförande av dels kliniskt forskningsarbete på hälso- och sjukvårdens område, dels folkhälsovetenskapligt forskningsarbete. [HSL] På hälso- och sjukvårdsområdet och folkhälsoområdet bedömer regeringen … att ovan nämnda bestämmelser i hälso- och sjukvårdslagen uppfyller dataskyddsförordningens krav på att en reglering ska vara tydlig, precis och förutsägbar [prop. p. 49] | supports |
| M l.110 (register) | 18 kap. 2 § read as folkhälsovetenskapligt per prop. pp. 34–35, 43, 49; wording to be quoted by the verifying human | HSL 18 kap. 2 § (ändrad t.o.m. SFS 2026:1990); prop. 2017/18:298 pp. 47, 49 | 2 § Regioner och kommuner ska medverka vid finansiering, planering och genomförande av dels kliniskt forskningsarbete på hälso- och sjukvårdens område, dels folkhälsovetenskapligt forskningsarbete. Regioner och kommuner ska i dessa frågor, i den omfattning som behövs, samverka med varandra och med berörda universitet och högskolor. Lag (2019:973). | partially — corrected: statutory wording quoted (it is the statute's own phrase); p. 49 with Datainspektionen p. 47; pp. 34–35, 43 general; classification open (JF-06 a) |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-22 — Region Stockholm, Regionarkivet: Regler för informationshantering och arkivering i IT-system/applikationer

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `manual/region-stockholm-ark-2026-112-regler-it-system-arkivering.pdf` — SHA-256 `fd293091aadc3cdcde07eaa413beb2874a64ba96c5b0283184d0c9aa3b195d93`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.111; P G3, l.172, Q-37; RDR-18 pt 12; RO l.120, l.471; SD l.179; ADR l.90; BR l.333; SA l.45 | §1: samråd before a system with allmänna handlingar is taken into use; rules into procurement and development | ARK 2026/112 avsnitt 1, s. 3 | Följande regler gäller vid upphandling, avrop, utveckling eller avveckling av ett system eller en applikation. Systemägaren ska säkerställa att kraven finns med i upphandling eller utveckling. Innan systemet/applikationen tas i bruk ska samråd ha skett med arkivmyndigheten. Vid samrådet görs en bedömning av i vilken utsträckning kraven är relevanta och om de är uppfyllda. | supports |
| P WP19-T05; RDR-21 pt 13; IR l.133; FR JF-17 a, l.733; SA rule 1 | Rule 1: the owner owns all data, metadata, files, logs and timestamps; owner label | Regel 1 med NOT, s. 3 | 1. Det ska framgå i avtal att informationsägaren är ägare till all metadata, data och samtliga dokumentfiler som hanteras i systemet och har teknisk möjlighet att exportera dessa. NOT: detta innefattar också systemspecifik data av betydelse för att kunna säkerställa kontext, autenticitet och säkerhet. Exempel är loggfiler och datumstämplar. All information ska vara tydligt uppmärkt med ansvarig informationsägare. | supports |
| GA l.51 | The audit log shows authenticity and context (rule 1 NOT) | Regel 1, NOT, s. 3 | NOT: detta innefattar också systemspecifik data av betydelse för att kunna säkerställa kontext, autenticitet och säkerhet. Exempel är loggfiler och datumstämplar. | supports |
| P WP16-T07; M REQ-DAT-012; RDR-18 pt 8; SA l.156–157 | Rules 2–3: export throughout the life cycle, unique IDs, codes in clear text, column descriptions | Regel 2 med NOT, s. 3; regel 3 med NOT, s. 4 | NOT: Leverantören ska redan i upphandlingsskedet bevisa att export och arkivering är möjlig ... Vid egenutveckling ska motsvarande funktionalitet säkerställas. ... De måste få unika filnamn eller objekt-id. ... koder skall alltid exporteras i klartext i sitt sammanhang | supports |
| M REQ-DOC-009; P WP18-T10; SA l.158 | Rule 4: documentation readable without supplier tools, e.g. PDF | Regel 4 med NOT, s. 4 | En informationsmodell ska beskriva den information som behandlas. Informationen ska vara beskriven, dokumenterad och tolkningsbar utan krav på speciellt systemstöd från leverantörer. Dokumentationen ska också vara i ett format som inte kräver speciellt systemstöd från leverantören, till exempel PDF. | supports |
| M REQ-DAT-015; SA l.159 | Rule 5: retention marking per information type with a frist | Regel 5, s. 4 | 5. Systemet ska ha stöd för att märka upp bevarande och gallring av informationstyp/handlingstyp samt kunna verkställa gallring enligt den märkningen. Till gallringsmärkningen ska också kunna kopplas en gallringsfrist, det vill säga en uppgift om när gallringen ska verkställas. | supports |
| M REQ-DAT-007; RDR-18 pt 7; GA l.68; G0 l.567, l.664; P Q-17 e; SA l.160 | Rule 6: permanent gallring on the owner's decision; "bör" without the supplier | Regel 6 med NOT, s. 4 | Beslutad gallring innebär att metadata, data och dokumentfiler raderas permanent ur systemet efter beslut av informationsägaren och bara på dennes initiativ. NOT: Detta bör kunna genomföras av verksamheten utan inblandning av leverantören. | supports |
| P G5, WP20-T07; SA l.161 | Rule 7: periodic avställning | Regel 7, s. 4 | 7. Systemet ska ge stöd för periodvisa avställningar av information som uppfyller vissa valda kriterier. | supports |
| SA §4 (l.151) | Footnote 1: some rules less relevant if everything is gallringsbar with a short frist | Fotnot 1, s. 3 | Vissa regler kan vara mindre relevanta om all information är gallringsbar och har en kortare gallringsfrist. | supports |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-23 — Region Stockholm, Regionarkivet: Framställning och överlämnande av elektroniska handlingar till Regionarkivet

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `manual/region-stockholm-ark-2026-92-framstallning-overlamnande-elektroniska-handlingar.pdf` — SHA-256 `aab18a58c1815e968621e150630afeba5338a0e48b13b373580d128240b6a797`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| CL l.37; M l.112, REQ-DAT-012; SD l.182; P l.459, WP04-T09, WP16-T07, Q-17 c; FR JF-07 d; RO F6; G0 l.565; IPS F-23; PB l.168; RDR-18 pt 8 | Only ARK 2026/92 formats: XML 1.0 with an approved schema, RFC 4180 CSV with "\|", PDF/A, text, WARC/WACZ; no encryption; no JSON or Markdown | ARK 2026/92 avsnitt 4 (s. 16), 6.1–6.4 (s. 26–28), 7.1 (s. 32), 11 (s. 43) | Vid överlämnande av elektroniska allmänna handlingar till Regionarkivet ska informationen vara i något av de arkivbeständiga format som listas nedan, i avsnitt 5 till 10. […] Filer som ska bevaras får inte vara krypterade och/eller lösenordskyddade. […] Vid överlämnande av XML-filer till Regionarkivet ska de scheman som finns beskrivna i Regionarkivets leveransspecifikationer användas. […] Lodstreck (\|) ska användas som separationstecken. | supports ("no JSON or Markdown" is a reading of the lists, which do not name them; "only approved formats" is stricter than §11 allows; noted in the register) |
| M l.112 (§6) | §6 approves CSV in UTF-8 and UTF-8 text | Avsnitt 6.1 (tabell), s. 26; 6.3, s. 28 | [6.3 TEXT:] Teckenkodning enligt Latin-1 (ISO/IEC 8859–1:1998) eller UTF-8/UTF-16 används för att tolka filens bytes som text. [6.1, CSV-raden:] Teckenkodning UTF-8 eller UTF-16 Unicode | partially — corrected in the register: UTF-8 is the project's choice; rows and columns documented; OOXML/XLSX Strict; XML 1.1 not allowed |
| PB l.68; P WP18-T02, §13; CHG l.15; FR JF-19; GA l.57; SA l.186 | Migration or hosting move: readability check and risk assessment (§2.2) | Avsnitt 2.2, s. 12; 1.3 (Migrering), s. 9 | Vid konvertering eller migrering av elektroniska handlingar ska det säkerställas att läsbarheten och tillgängligheten är bibehållen. En riskbedömning ska göras ifall informationens ursprungliga skick kommer påverkas av exempelvis konvertering till ett arkivformat eller migrering till ett annat IT-stöd. [1.3:] Migrering / Överföring av digital information (data) från en teknisk miljö, ett system eller en plattform till en annan, med bibehållet informationsinnehåll. | supports |
| M l.112 (§1.3); P WP10-T04, WP07-T04; RDR-18; SA l.209; FR JF-21 | Archive copy made when the record is created; ownership passes at handover | Avsnitt 1.3, s. 7 and s. 9 | Arkivexemplar / Det exemplar som ska bevaras och lagras för framtiden med bibehållen kvalitet. Arkivexemplaret ska upprättas enligt Regionarkivets formatspecifikation, och bör upprättas omedelbart i samband med att handlingen upprättas. […] I samband med överlämnandet övergår ägarskapet av informationen till Regionarkivet. | supports ("bör", noted in the register) |
| M REQ-DAT-016; G0 Q-17 d | Consent record rendered at each export unless Q-17(d) decides otherwise | Avsnitt 1.3, s. 7; 5.5.2, s. 22 | Arkivexemplaret ska upprättas enligt Regionarkivets formatspecifikation, och bör upprättas omedelbart i samband med att handlingen upprättas. | supports (reviewer: the tension with "bör upprättas omedelbart" is already put to the samråd in JF-21 c; no change) |
| RDR-12 pt 6; ADR l.37; FR JF-21; M l.112 (§3.1–3.2); SA | If BankID signing: PDF/A-2 before signing, PAdES, validated, never converted | Avsnitt 3.2, s. 14–15; 5.7, s. 23 | För att kunna validera en handling med avancerad elektronisk underskrift behöver handlingen bevaras i sitt ursprungliga skick. Handlingen får därför inte ändras efter att underskriften har påförts. Detta innebär att inte heller konvertering till ett annat filformat får ske. […] Myndigheten behöver därför säkerställa att elektroniskt underskrivna handlingar valideras innan de överlämnas till Regionarkivet. [5.7:] Användning av elektroniska underskrifter enligt PAdES standard | supports |
| M REQ-DAT-016; G0 l.566 | Approved texts as separate PDF/A files linked by name and metadata | Avsnitt 5.5.2, s. 22 | Observera: Både PDF/A-2 och PDF/A-3 tillåter teknisk inbäddning av bilagor enligt PDF/A-standarden, men ska undvikas vid arkivering. Detta eftersom de inbäddade bilagorna kan vara svåra att upptäcka, verifiera och hantera i efterhand. Därför ska i stället varje bilaga sparas som egna PDF/A-filer vilka kopplas samman genom tydlig namngivning och metadata. | supports |
| M REQ-OPS-013, l.112 (§7); P WP20-T06; RDR-18; SA | Public pages as WARC 1.1 or WACZ 1.1.x; other material through the export | Avsnitt 7, s. 31; 7.1, s. 32 | Myndigheten behöver därför identifiera material som inte kan bevaras fullständigt genom webbarkivering och bedöma hur det ska bevaras separat. Det kan exempelvis innebära att videofiler bevaras som egna filer eller att uppgifter från ett register bevaras genom e-arkivering från det system där uppgifterna hanteras. [7.1:] WACZ 1.1.0, 1.1.1 ✓ […] WARC 1.1 ✓ Arkivformat för webbplatser. | supports |
| P WP19-T12; M l.112 (§2) | Preservation strategy | Avsnitt 2, s. 10 | En strategi för långsiktigt bevarande bör innehålla följande: - Val av format: Beslut om vilka filformat som ska användas i verksamheten. - Konvertering: […] - Migrering och avställning: Fastställda rutin för hur migrering mellan system och avställning av information ska utföras. - Validering: […] - Kontroll och uppföljning: | supports |
| SA l.188, l.242, l.245; GA l.49, l.55; RDR-18 pt 8 | No encryption; delivery per leveransspecifikation with metadata | Avsnitt 4, Observera, s. 16 | Observera: Inga filer får överlämnas till Regionarkivet avskilda från sin kontext. Samtliga filer måste ingå i en leverans med metadata enligt den leveransspecifikation som gäller för informationstypen. Filer som ska bevaras får inte vara krypterade och/eller lösenordskyddade. | supports |
| P WP04-T09; RDR-18 pt 8 c; M REQ-DAT-012; SA l.193–208 | PDF/A level declared, ICC profile, no embedded attachments, validated | Avsnitt 5.3, 5.3.1, 5.4, 5.5.2, 5.9.4 | Observera: En PDF/A-fil ska ha filändelsen .pdf och vara deklarerad som en PDF/A-fil. ... ICC-färgprofil är obligatoriskt i PDF/A ... Därför ska i stället varje bilaga sparas som egna PDF/A-filer vilka kopplas samman genom tydlig namngivning och metadata. ... PDF/A-filer ska vara validerade innan de kan överlämnas till Regionarkivet. | supports |
| SA SQ-03, SQ-16, SQ-20 | §6.4 names both "\|" and ¤; §5.9.1 vs PDF/A-2 transparency; PDF/UA-1 allows encryption | Avsnitt 6.4, 5.1, 5.9.1 | • Lodstreck (\|) ska användas som separationstecken. ... • Eftersom separationstecken är ¤ får inte detta användas i fältens innehåll i själva filen. / PDF/UA-1 ... OBS! Tillåter kryptering. | supports |
| M l.94 (records to Regionarkivet); RDR-18 pt 8; P Q-39; M REQ-DAT-008; SA l.170 | Bevaras records go to Regionarkivet when no longer needed | Avsnitt 1.3, s. 9 | Informations som ska bevaras ska överlämnas till Regionarkivet när informationen inte längre behövs hos verksamheten, eller vid överenskommelse med Regionarkivet. I samband med överlämnandet övergår ägarskapet av informationen till Regionarkivet. | supports |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-24 — Region Stockholm: Riktlinje informationshantering och arkiv

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `manual/region-stockholm-rs-2019-0549-riktlinje-informationshantering-arkiv.pdf` — SHA-256 `9217215805b8e32a65b76cc7adc95d482c201f9de55a05a3daab597a9c8cf7e2`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.113 (§2.1); P l.172, §13, Q-37; RDR-18 pt 12; RO l.120; PB l.68; SD l.179; ADR l.90; FR JF-17, JF-22; BR l.333; SA | §2.1 samråd triggers | RS 2019-0549 avsnitt 2.1, s. 5–6 | Ett samråd är ett av myndigheten fattat beslut som kan tillämpas efter att arkivmyndigheten tillstyrkt beslutet. ... Samråd ska alltid ske när en myndighet planerar att: • förändra administrativa rutiner avseende informationshantering och arkiv […] • föra över hela eller delar av verksamheten till annan huvudman eller ändra verksamhetens driftsform • fatta myndighetsspecifika beslut om gallring av allmänna handlingar • upphandla, införa, byta eller avveckla informationssystem • låna ut eller överlämna handlingar/information till andra myndigheter […] • förändra/byta lagringssätt | supports (that a hosting, backup or SMS provider change or a database major-version migration is "förändra/byta lagringssätt" is the plan's reading, confirmed in the samråd, Q-37) |
| P G0, RSK-24; RDR-21 pt 12; SD l.212; G0 l.99, l.617; FR JF-17 | §2.8: utlån to a private actor needs a regionfullmäktige decision (fn 11: lag 2015:602 16 §) | RS 2019-0549 avsnitt 2.8, s. 7; fotnot 10–11 | Utlån innebär att en myndighet överlåter hanteringen av handlingar/information till en annan myndighet eller till en privat aktör, enligt avtal, under en viss tid. 10 […] Vid utlån till en privat aktör krävs ett beslut av regionfullmäktige. 11 Utlån får endast ske om det inte föreligger risk att handlingarna/informationen skadas eller förkommer. | supports (lag 2015:602 itself not on file; whether processor operation is utlån stays JF-17) |
| M l.113 (§2.8–2.9), REQ-DAT-008; RDR-18 pt 8, pt 13, RDR-21 pt 13; P WP19-T05; FR | Lending, avhändande, delivery to Regionarkivet; private actor only as a time-limited loan | Avsnitt 2.8, s. 7; 2.9, s. 7–8 | Utlån av allmänna handlingar […] till annan offentlig myndighet får endast ske efter samråd och tillstyrkan från arkivmyndigheten. […] Region Stockholm kan även lämna över allmänna handlingar/information och arkiv till en myndighet utanför regionen. Det sker genom ett så kallat avhändande och beslutas av regionfullmäktige […] Allmänna handlingar får aldrig lämnas till en privat aktör annat än som ett tidsbegränsat lån (se 2 kap 8 §). | supports |
| M l.113 (§2.6), REQ-DAT-014; P Q-38; RO l.121; FR JF-18; SA; IR | §2.6: register on receipt; keeping in order only for non-secret documents | Avsnitt 2.6, s. 7; fotnot 9 | Allmänna handlingar ska registreras så snart de kommit in till eller upprättats hos myndigheten. 9 Ett undantag gäller för handlingar/information som inte omfattas av sekretess om de hålls ordnade så att det utan svårighet kan fastställas om de har kommit in till, eller upprättats, hos myndigheten. [fotnot 9:] Offentlighets- och sekretesslagen kap. 5 | supports |
| M l.113 (§2.2); P WP19-T16; G0 l.568; IR l.16 | §2.2 informationsredovisning | Avsnitt 2.2, s. 6 | Varje myndighet ska organisera och redovisa sina handlingar/sin information och sitt arkiv i en informationsredovisning 6 enligt regionarkivets anvisningar. Informationsredovisningen ska hållas uppdaterad. | supports |
| M l.113 (§1.4); G0 l.531; RO l.473; SA; IR | §1.4 own archive costs; arkivansvarig and arkivredogörare | Avsnitt 1.4, s. 5 | Varje myndighet ansvarar för vården av sitt/sina arkiv och sina handlingar/sin information. Ansvaret innefattar även alla kostnader för hanteringen av handlingar/information och arkivering. För att kunna leva upp till arkivansvaret ska myndigheterna ha en arkivorganisation som minst ska bestå av en arkivansvarig och en arkivredogörare. | supports |
| P Q-22 (l.1193) | §1.4 is the basis for Regionarkivet's charges | Avsnitt 1.1, s. 4; 1.4, s. 5 | Regionarkivet får ta ut ersättning för kostnader från regionens myndigheter. | partially — corrected: Q-22 cites §1.1 and §1.4; §1.1 added to the register |
| M l.113 (§2.3–2.4); RDR-18 pt 8; P Q-39; SA; IR | Records readable, searchable and protected until gallring; gallring at the latest at handover | Avsnitt 2.3, 2.4 (s. 6), 2.7 (s. 7) | Även gallringsbara handlingar/information ska vara läsbara och sökbara fram till tidpunkten för gallring. […] Handlingar/information, oavsett lagringsmedium, ska förvaras och lagras så att de är skyddade mot fysisk skada så som fukt, brand och annan förstörelse samt obehörig åtkomst. … Gallringen får ske tidigast när gallringsfristen löpt ut, men ska vara utförd senast vid överlämnande till regionarkivet för slutarkivering. | supports |
| M REQ-ENR-005, REQ-DAT-008 | Removal only under a tillstyrkt gallringsbeslut | Avsnitt 2.7, s. 7 | Arkivlagens huvudregel är att allmänna handlingar ska bevaras. Varje myndighet kan dock i samråd med arkivmyndigheten besluta om gallring av handlingar/information och arkiv i sin verksamhet, om inget annat följer av lag eller förordning. | supports |
| IR l.141 (§2.5); FR JF-18 (§3), JF-17 (s. 3) | Non-official material kept apart; samråd questions; scope incl. controlled companies | Tillämpning s. 3; avsnitt 2.5 (s. 6), 3 (s. 8) | De gälla för regionfullmäktige och alla myndigheter inom Region Stockholm. ... Riktlinjerna ska därför även tillämpas av Region Stockholms aktiebolag, ekonomiska föreningar och stiftelser. / §2.5: Handlingar/information som inte är allmänna och som inte tillhör arkivet, ska avskiljas från arkivhandlingarna/arkivinformationen. / §3: tillstyrkan eller avslag av begäran/framställan vid samråd gällande informationshanteringen, registreringen av allmänna handlingar och arkivvården | supports |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-25 — Riksarkivets föreskrifter RA-FS 1999:1

**Status after round 4:** EXT.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10b/se-foreskrifter/riksarkivet/RA-FS-1999-1_gallring-forskningsverksamhet_grundforfattning.pdf` — SHA-256 `32affe181ea6543a97a1b8ae68a7b016287183054014bdf73a79b930b697d02b`
- `auto-2026-12-10b/se-foreskrifter/riksarkivet/RA-FS-2002-1_andring-RA-FS-1999-1.pdf` — SHA-256 `88172cac20f19e3007cba5951f2b82b7c7c3b85a9f4c978575c496fa8ddc12a4`
- `auto-2026-12-10b/se-foreskrifter/riksarkivet/RA-FS-2009-1_elektroniska-handlingar_konsoliderad.pdf` — SHA-256 `85af5b32d9f2aba72a013d7e39341f60fe79ad1044fcd6e54d06d87e903dd0a9`
- `auto-2026-12-10b/se-foreskrifter/riksarkivet/RA-FS-2009-2_tekniska-krav-elektroniska-handlingar_grundforfattning.pdf` — SHA-256 `eb2c506679ce49b62dc313c0a859ed503693c2548d32b47449533386bfc91227`
- `auto-2026-12-10b/se-foreskrifter/riksarkivet/RA-FS-2026-2_upphavande-RA-FS-2009-2.pdf` — SHA-256 `446097b45fc2ac5953f62ac93f0e225a109e12dabb06eab499a9ddf4a508d051`
- `auto-2026-12-10b/se-foreskrifter/riksarkivet/RA-FS-2026-2_PM-om-upphavande-RA-FS-2009-2.pdf` — SHA-256 `e9516d08fcdd9f8766da819328e24a2f883283eb48c2a382b2c838195a38aea5`
- `auto-2026-12-10b/se-foreskrifter/riksarkivet/RA-FS-2026-3_andring-RA-FS-2009-1.pdf` — SHA-256 `cd882a568c30086ef6c3ad7de15137a75ff7468e1e073d9fc2b275bdbbf0a871`
- `auto-2026-12-10b/se-foreskrifter/riksarkivet/RA-FS-2026-3_PM-om-andring-RA-FS-2009-1.pdf` — SHA-256 `29d330491c0eb8844449a79f23a921b8688fab9417b4afad79e1b829f9c4155f`
- `auto-2026-12-10b/se-foreskrifter/riksarkivet/register-records/RA-FS-1999-1_foreskrifter-riksarkivet-api-record_id75.json` — SHA-256 `5aa13298c1374be213241dcf9a94483418d35846915c8e010dc887e690da36d4`
- `auto-2026-12-10b/se-foreskrifter/riksarkivet/register-records/RA-FS-2009-2_foreskrifter-riksarkivet-api-record_id106.json` — SHA-256 `60b473997847e824e33b950881eee57a3fc39cee602c86e672b8dbcca0d84a2e`
- `auto-2026-12-10/se-statutes/SFS-1991-446_Arkivforordningen_konsoliderad.html` — SHA-256 `60f9b4d2c2f869266ab71a9592a2058535fe4c0fd0aa8e6ecdfbfb1e19db0a02`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.94, l.114, RC-19; P l.124, l.172; RDR-18; SD l.178, l.241; FR; RO; G0; SA l.20; GA l.23; IR l.20; BR l.322 | If KI is huvudman, Riksarkivet's föreskrifter and KI's decisions apply instead | RA-FS 1999:1 1 § (RA-FS 2002:1), 2 §, 8 §; arkivförordningen 14 § | 1 § Följande föreskrifter gäller för - statliga myndigheter med undantag för riksdagens myndigheter, regeringen, Regeringskansliet och utrikesrepresentationen […] [RA-FS 1999:1 2 §:] forskningsverksamhet: grundforskning, tillämpas forskning och utvecklingsarbete som bedrivs såväl vid universitet och högskolor […] [8 §:] Myndighetens skall besluta om tillämpningen av gallringsföreskriften i 5 §. | supports (RA-FS 1999:1 and 2002:1 are image scans; this quote is Riksarkivet's transcription; quote from the image before VER) |
| M l.114 (register) | RA-FS 2009:2 repeal planned 2027-02; texts not on file | RA-FS 2026:2; RA-FS 2026:3 | Riksarkivet föreskriver med stöd av 2 och 11 §§ arkivförordningen (1991:446) att Riksarkivets föreskrifter och allmänna råd (RA-FS 2009:2) om tekniska krav för elektroniska handlingar (upptagningar för automatiserad behandling) ska upphöra att gälla den 1 februari 2027. [RA-FS 2026:3:] Dessa föreskrifter träder i kraft den 1 februari 2027. | partially — corrected: repeal decided 2026-11-09 (utkom 2026-11-18); texts now on file (register, FR, RO, G0) |
| M W-14 (l.179) | Decision planned 2026-11 (not seen); RA-FS 1999:1 also being revised | RA-FS 2026:3; RA-FS 2026:2; register record id 75 | Föreskrifter om ändring av Riksarkivets föreskrifter och allmänna råd (RA-FS 2009:1) om elektroniska handlingar (upptagningar för automatiserad behandling); beslutade den 9 november 2026. […] dels att 1 kap. 7 § och 4 kap. 2 § ska upphöra att gälla, […] dels att 3 kap. 3 § ska ha följande lydelse. | contradicts — corrected: W-14 states the decided state; RA-FS 1999:1 kept under watch (the register shows no amendment, which does not prove no revision is planned) |
| FR l.356, l.399, l.1081; RO l.474; G0 l.745 | KI's dokumenthanteringsplan (older version): consents kept ten years | — | (no primary text on file; ki.se not reachable). Cited alongside: RA-FS 1999:1 6 § "Från gallring skall alltid undantas handlingar som innehåller grundläggande uppgifter om syfte, metod och resultat i resp. forskningsprojekt" | no primary text for KI's plan — row stays EXT; RA-FS 1999:1 6 and 8 §§ added in FR, RO and G0 |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-26 — Regulation

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10b/eu/TTPA_2024-900_OJ-L-2024-900_32024R0900_EN.xhtml` — SHA-256 `ae0a5e8fca438c320dcd9838c114b5abb8ea70292e3608d4f0e0e1eb83993302`
- `auto-2026-12-10b/se-statutes/SFS-2025-1408_lag-kompletterande-bestammelser-EU-politisk-reklam.html` — SHA-256 `f92cf3d0a01d41807357ddd9390504f906903a790c5d8d8c669eab834e4c3335`
- `auto-2026-12-10b/se-statutes/SFS-2025-1410_forordning-kompletterande-bestammelser-EU-politisk-reklam_konsoliderad.html` — SHA-256 `0da1225ca2825e70a077fdadfa203acfc327eaa2ff5543ace89125709ed00e57`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.115; RDR-12 pt 9; FR JF-10 f, l.490 | TTPA scope (Art. 3(2), 3(4)); a factual recruitment ad very likely not political advertising | Art. 3(2)(a)–(b) and (ii); Art. 3(4) | ‘political advertising’ means the preparation, placement, promotion, publication, delivery or dissemination, by any means, of a message ...: (a) by, for or on behalf of a political actor ...; or (b) which is liable and designed to influence the outcome of an election or referendum, voting behaviour or a legislative or regulatory process | supports |
| M l.115; FR l.490 | Art. 18(2) bars targeting under the voting age | Art. 18(2) | 2. In the context of political advertising, targeting techniques or ad-delivery techniques that involve the processing of the personal data of a data subject that is known by the controller with reasonable certainty to be at least one year under the voting age established by national rules are prohibited. | partially — corrected in the register: "at least one year under the voting age" (under 17 in Sweden) |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-27 — Regulation

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/eu/EHDS_2025-327_OJ-L-2025-327_32025R0327_EN.xhtml` — SHA-256 `bf331ac48264118fb0461f793123a2726da88195a11d4bccb2075fd6326909da`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.116, W-15; RDR-18 pt 10; P l.1086 | General application 2027-03-26; Chapter IV 2029-03-26; Art. 51(1)(b), (p) 2031-03-26; (b) and (p) may cover archived data | Art. 105; Art. 51(1)(b), (p) | This Regulation shall apply from 26 March 2027. ... Chapter IV shall apply from 26 March 2029. However, ... Article 51(1), points (b), (f), (g), (m) and (p), shall apply from 26 March 2031 / (p) data from research cohorts, questionnaires and surveys related to health, after the first publication of the related results; | supports |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-LAW-28 — Reglemente of the Region Stockholm nämnd or styrelse that is personuppgiftsansvarig for the study

**Status after round 4:** PEND.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10b/se-preparatory-works/prop-2017-18-298_Behandling-av-personuppgifter-for-forskningsandamal.pdf` — SHA-256 `1d17b5b23c16148a9da799088794101f8ff05e0ac65b513be58a5cda896da1eb`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.117, RC-17, REQ-CON-006; P Q-02; G0 l.649, l.757; RO l.64, l.476, P-40; FR l.316, l.345, l.616, l.641, l.1096 | The reglemente of the controlling nämnd defines its research mandate and supports the Art. 6(3) basis | Reglemente not identified (PEND); context: prop. 2017/18:298 p. 35, p. 49, p. 51 | Även sådana frivilliga åtaganden som en kommun gör inom ramen för sin allmänna befogenhet ska framgå av gällande rätt, nämligen av det reglemente som fullmäktige utfärdar för den ansvariga nämnden. [p. 35] … Forskning hör i övrigt till området där landsting och kommuner kan göra frivilliga åtaganden inom ramen för sin befogenhet. [p. 49] | no primary text (the reglemente is not identified, P-40) — row stays PEND; context added to the register; the plan's "supports" fits pp. 35, 49, 51 |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-01 — MDCG 2019-11 rev.1, Guidance on Qualification and Classification of Software in Regulation

**Status after round 4:** EXT.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/guidance/mdcg-ec/MDCG-2019-11-rev1_qualification-classification-software_2025-06.pdf` — SHA-256 `ed60b2084a91648bf483eb6c33641e0635e51bfb9712f889124c279b1885f38d`
- `auto-2026-12-10/guidance/mdcg-ec/MDCG-2025-4_MDSW-apps-online-platforms_2025-06.pdf` — SHA-256 `42bd3a669985c19985e073645ec17adf8cba7a44d9341c5066dc20152df67938`
- `auto-2026-12-10b/guidance/mdcg-ec/MDCG-2021-24-rev1_classification-medical-devices.pdf` — SHA-256 `6bd1d1f4f6733ba38d5e9e904fe0cc2d1be60b6a30a1c1750a28e555e7fa2541`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.118, RC-01, REQ-GOV-009; P l.103; IPS l.8, §3; RDR-01, RDR-02; ADR l.70; SD l.247; SP V-05 | Each function walked through decision steps 1–5 | §3.3 decision steps (Figure 1), pp. 12–13 | Decision step 3: if the software does perform an action on data, or performs an action beyond storage, archival, communication[25], simple search, lossless compression (…) then it may be a MDSW (…) proceed to step 4. Decision step 4: is the action for the benefit of individual patients? (…) Decision step 5: Is the software medical device software (MDSW) according to the definition of this guidance? | supports |
| RDR-16 Sources and Reasoning | Personalised sleep-parameter calculation would be a step-3 action with a medical purpose (the plan's own analysis) | §3.1, printed p. 8; §3.3 step 3 | However, software which is intended to process, analyse, interpret, calculate, create or modify medical information may be qualified as a MDSW if the creation or modification of that information is governed by a medical intended purpose. | supports (the checker's "p. 7" is printed p. 8) |
| M l.118 (currency), W-29 | rev.1 still current on 2026-12-10; MDCG 2025-4 the only new app document; MDCG 2021-24 rev.1 April 2026 | Cover pages; Commission MDCG guidance page (fetched 2026-12-10) | MDCG 2019-11 Rev.1 … October 2019 June 2025 rev.1 / MDCG 2025-4 … June 2025 / MDCG 2021-24 Rev.1 Guidance on classification of medical devices April 2026 [Commission page:] MDCG 2019-11 rev.1 Qualification and classification of software - Regulation (EU) 2017/745 and Regulation (EU) 2017/746 June 2025 | supports — but the Commission page snapshot (SHA-256 1e395d50c81f406503517671a11080bf62873796aee4a016ae2379377489fde6) is not in the evidence set; row stays EXT until a human adds it |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-02 — Läkemedelsverket

**Status after round 4:** INT.

**Primary text:** `journalsystem/docs/läkemedelsverket-correspondance.md` in the sibling repository `mammaspappa/journalsystem` (internal, INT; not in the evidence set, so no SHA-256 is recorded here).

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.119; P l.103; RDR-02 pt 3, RDR-08 Context; SP S3 | Showing answers "utan att på något sätt behandla denna data" can be decisive | REPLY, first general comment | Om den programvara du beskriver enbart samlar in och visar individuella svar med hälsodata för terapeuten, utan att på något sätt behandla denna data, så kan det vara en avgörande omständighet för om programvaran är en medicinteknisk produkt eller inte. | supports |
| M l.119; P l.104; RDR-02 pt 4; ADR l.71; IPS l.153, l.155; SP l.233, l.497 | Context can qualify a data-collection tool as a device (#3) | REPLY, answer #3 | #3: Ja, den omgivande kontexten kan medföra att ett annars generellt datainsamlingsverktyg bedöms som medicinteknisk produkt. Det är tillverkarens avsedda ändamål med produkten som ska ligga till grund för programvarans kvalificering och klassificering. | supports |
| IPS l.21; RDR-01 pt 1; SP l.205 | Intended-purpose questions (#3) | REPLY, answer #3 | Avsett ändamål bör ge svar på frågor som: För vad…?, På vem…?, Av vem…?, Hur…? och I vilka situationer ska produkten användas?, samt Vilka avgränsningar finns? | supports |
| M l.119; RDR-01; SP l.613 | Lifecycle and risk standards anyway (#6) | REPLY, answer #6 | #6: Även om en produkt inte skulle kvalificera som en medicinteknisk produkt är det Läkemedelsverkets rekommendation att tillverkaren utvecklar produkten i enlighet med tillämpliga standarder för kvalitetsledningssystem/livscykelhantering, riskhantering, mm | supports |
| IPS §3a; SP l.284, l.58 | Qualify step by step via Figure 1; argument per indent; file the reasoning | REPLY, paragraphs 3–4 | En kvalificering av programvara görs lämpligen steg för steg utifrån flödesschemat i Figur 1 i vägledningsdokumentet MDCG 2019-11 rev.1 (…) är det lämpligt att nedteckna argument för varje strecksats i definitionen (…) Tillverkarens motiverade resonemang ska dokumenteras och sparas som en del i den regulatoriska produktdokumentationen (produktens tekniska fil). | supports |
| RDR-08 Context; SP l.286 | Processing and presenting data for a clinician's decision "räcker ofta" | REPLY, fourth general comment | Att en programvara själv bedömer, fattar beslut eller lämnar rekommendationer är inte avgörande. Den räcker ofta att den t.ex. samlar in och behandlar data och presenterar dessa på ett sådant sätt att ansvarig läkare får nödvändigt stöd i sitt beslutsfattande utifrån informationen, förutsatt att programvaran kvalificerar som medicinteknisk produkt enligt MDCG 2019-11. | supports |
| SP l.428, l.666, l.29 | Tests interpreting scores must be CE-marked; no förhandsbesked; manufacturer's responsibility | REPLY, opening paragraph; paragraph 5; third general comment | Läkemedelsverket kan tyvärr inte lämna utlåtanden (förhandsbesked) i sakfrågor om det inte sker inom ramen för ett tillsynsärende (…) Det är tillverkarens ansvar att kvalificera och därefter klassificera sin programvara (…) Psykosometriska digitala tester (…) genom att testet bl.a. gör tolkning utifrån erhållen poäng och sannolikhet, ska CE-märkas. | supports |
| G0 l.763 | "Sponsorns ansvar att kvalificera" | REPLY, paragraph 5 | Det är tillverkarens ansvar att kvalificera och därefter klassificera sin programvara utifrån den medicintekniska lagstiftningen (MDR) och de vägledningar som finns | partially — corrected: "tillverkarens ansvar"; sponsor as the one who sets the purpose is the plan's reading (G0) |
| IPS F-15 step 3 (l.99) | Display of individual raw answers is simple search (Läkemedelsverket) | REPLY, paragraph 5; MDCG 2019-11 rev.1 §3.1 | Emellertid kan jag inte besvara en del av dina specifika frågor (#1-2, 4 och 5) av de skäl som jag inledde med. / MDCG: “Simple search”, which refers to the retrieval of records by matching record metadata against record search criteria or to the retrieval of information does not qualify as MDSW | partially — corrected: step 3 rests on MDCG §3.1 (p. 8); Läkemedelsverket declined question #2 (IPS) |
| M RC-04, REQ-ELG-002 | Source for "mechanical summation only" and the bare eligibility sum | File header note (2026-04-02); REPLY, first and third general comments | IMPORTANT NOTE (2026-04-02): This correspondence was written when the platform (Terapistod/Materialsystem) did NOT calculate scores. / (…) utan att på något sätt behandla denna data, så kan det vara en avgörande omständighet (…) / (…) gör tolkning utifrån erhållen poäng och sannolikhet, ska CE-märkas. | partially — corrected: SRC-GUIDE-02 cited for the prohibition only; summation allowance rests on SRC-EGV-02 and RDR-08 (RC-04, REQ-ELG-002) |
| M REQ-ASM-002 | No total, subscale, label or range shown | REPLY, first general comment | Om den programvara du beskriver enbart samlar in och visar individuella svar med hälsodata för terapeuten, utan att på något sätt behandla denna data, så kan det vara en avgörande omständighet | supports |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-03 — Etikprövningsmyndigheten FAQ and guidance

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/guidance/etikprovningsmyndigheten/EPM-FAQ-kan-vi-anvanda-elektroniskt-samtycke.html` — SHA-256 `d0a78ae0ab30e0aeef22c7d8af4e49deed6685c9de0cd9c0120c6ac52f8ec840`
- `auto-2026-12-10/guidance/etikprovningsmyndigheten/EPM-FAQ-vem-ska-lamna-samtycke-barn-och-unga.html` — SHA-256 `41716b190c3f24526693873d0466f6961866f3e88d77775fb3282732bb0c3b12`
- `auto-2026-12-10/guidance/etikprovningsmyndigheten/EPM-FAQ-barn-och-unga-inkluderas-i-forskning.html` — SHA-256 `94e49d475492e7418df410df6a9ef63caf612cf0e8d21b61be3a5b486f3424a7`
- `auto-2026-12-10/guidance/etikprovningsmyndigheten/EPM-FAQ-behover-jag-ansoka-om-andring.html` — SHA-256 `4f77642d0e2b6e2143dcb4f751eca31da1add73689396bff4c217bb877eaa56d`
- `auto-2026-12-10/guidance/etikprovningsmyndigheten/EPM-vanliga-fragor_all-FAQ.html` — SHA-256 `1c2041ce267b06b8631e5e5cfde272f8574caef4a0076ffd14fdd659ac8f446a`
- `auto-2026-12-10/guidance/etikprovningsmyndigheten/EPM-FAQ-rattslig-grund-personuppgifter-forskning.html` — SHA-256 `2c8d43be4c445821a58300913eeb71c26d57eb22018477204d493d138b3adc4c`
- `auto-2026-12-10/guidance/etikprovningsmyndigheten/EPM-FAQ-vad-ska-informationen-innehalla.html` — SHA-256 `434f4ffc890276cd56ce2e2b4d01c229fcf3c6d5e35a3aa89a00705d90630ede`
- `auto-2026-12-10/guidance/etikprovningsmyndigheten/EPM-FAQ-vad-ar-otillborlig-paverkan.html` — SHA-256 `340905662a4fe8c2efa36b65d2514fcddf5e8f3c94198afe3d39db0e2d9a01c6`
- `auto-2026-12-10/guidance/etikprovningsmyndigheten/EPM-Vagledning-om-etikprovning.pdf` — SHA-256 `46169ffa6d594335cb451242b915dffd332c7e7b07b95c56d6f9741f53420164`
- `auto-2026-12-10/guidance/etikprovningsmyndigheten/EPM-Stodmall-forskningspersonsinformation_2026-07.pdf` — SHA-256 `2c6ff6e461e065223d4ffa18fa08f7b9e44a68941d6e5659ac68fb4429c86879`
- `auto-2026-12-10/guidance/etikprovningsmyndigheten/EPM-Stodmall-samtyckesblankett_2026-07.pdf` — SHA-256 `bfc7c79130dca82005fe02857bca136cc537c90ac95cdfb858703abdeca9bb97`
- `auto-2026-12-10/guidance/etikprovningsmyndigheten/EPM-nyhet-2026-09-11-uppdrag-vagledning-nya-undantag.html` — SHA-256 `662461141b69f6677db8315a98bb707bad55a49876778e6596cc42177aba4e26`
- `auto-2026-12-10/guidance/etikprovningsmyndigheten/EPM-nyhet-2026-11-27-vagledning-undantag-ringa-risk.html` — SHA-256 `033ff41a878dc95af0e612ed7c882fd326f2abc820e1d176c09f5d2d9cbd0ba3`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.120; G0 l.248, l.758; SD l.236 | Electronic consent accepted if the right person is confirmed | FAQ "Kan vi använda elektroniskt samtycke?" | Det finns inget krav på visst format eller ens på skriftlighet. Den valda lösningen måste dock kunna säkerställa att det är rätt personer som samtycker samt att dessa har fått relevant information före samtycket. Information och samtycke måste dokumenteras. | partially — corrected: requirement stated in full (register, G0 l.248) |
| RDR-12 pt 6 (l.575); M REQ-CON-003 | The call plus an SMS link confirms the right person consented | FAQ "Kan vi använda elektroniskt samtycke?" | Den valda lösningen måste dock kunna säkerställa att det är rätt personer som samtycker samt att dessa har fått relevant information före samtycket. Information och samtycke måste dokumenteras. | partially — corrected: EPM states the requirement; the method is the plan's assessment (RDR-12 pt 6; REQ-CON-003 unchanged) |
| M l.120, RC-16; RDR-13; RO l.282; FR l.264, l.306 | 15–17-year-old who understands consents alone; maturity assessed by the researcher | FAQ "Vem ska lämna samtycke …"; Vägledning printed p. 39 (PDF p. 41) | Forskningspersoner som har fyllt 15 år men inte 18 år ska själva informeras om och samtycka till forskningen om de inser vad forskningen innebär för deras del. (…) Enbart när ungdomar i åldern 15-17 år inte har uppnått en sådan mognad (…) blir det aktuellt att vända sig till vårdnadshavarna. Det är forskarens ansvar att avgöra om en person mellan 15 och 17 år har förmåga att inse vad forskningen innebär | supports |
| RDR-13 pt 4 (l.619); FR JF-05 Bakgrund (l.272) | "Some studies should not inform guardians" / "enligt uppgift … bör inte informeras" | FAQ "Vem ska lämna samtycke …"; Vägledning p. 39 | För att säkerställa ungdomens rätt att fatta ett eget självständigt beslut om sitt deltagande ska vårdnadshavarna inte informeras om den planerade forskningen i dessa fall. / Vägledning: I sådana fall finns det inget stöd för att även ge information till eller be om samtycke från vårdnadshavare. | partially — corrected: condition (maturity) and "ska … inte" stated (RDR-13 pt 4, FR JF-05) |
| RDR-13 pt 4 (last sentence); M l.120 | The FAQ does not support not informing guardians; check the Vägledning | Vägledning p. 39; FAQ "Vem ska lämna samtycke …" | Ungdomar mellan 15 och 17 år som inser vad forskningen innebär för deras del ska själva informeras och besluta om sitt eget deltagande. I sådana fall finns det inget stöd för att även ge information till eller be om samtycke från vårdnadshavare. | contradicts — corrected: caveat deleted in RDR-13 and the register |
| M l.120, RC-26, REQ-GOV-005; RO l.83, l.484; SD l.236; FR l.1097 | Ändringsansökan is the forskningshuvudman's assessment; no förhandsbesked | General FAQ; individual FAQ (modified 2026-11-09) | Etikprövningsmyndigheten lämnar inga förhandsbesked om ändringsansökan ska insändas eller inte. / Forskningshuvudmannen ansvarar för att bedöma om en ändringsansökan behöver göras. / (…) kan det bli nödvändigt med en helt ny etikansökan eller en ändringsansökan innan du får göra förändringarna. | supports |
| M REQ-GOV-006 | CHG carries the PI's written assessment | Individual FAQ | Forskningshuvudmannen ansvarar för att bedöma om en ändringsansökan behöver göras. (…) Både ansvarig forskare och behörig företrädare för forskningshuvudmannen kan ansöka om ändringen. | partially — corrected: the forskningshuvudman's assessment, made by the PI under a recorded delegation (REQ-GOV-006, plan §5 and §13, playbook, IPS, SD, G0, CHG and PR templates) |
| M l.120, W-09 | EPM guidance on 6 a § and ringa risk due 2027-03-31; the forskningshuvudman decides | EPM news 2026-11-27 | Det är forskningshuvudmannen som ansvarar för att bedöma om ett undantag är tillämpligt i det enskilda forskningsprojektet och att bedömningen dokumenteras. (…) Vägledningen ska vara klar senast den 31 mars 2027 och kan börja användas när de nya lagbestämmelserna träder i kraft den 1 juli 2027. | supports |
| P Q-19; M W-27 | Written insurance confirmation; SPS; LÖF for non-patients | FAQ "Behöver jag ha en försäkring …" (2026-11-16) | I de nya villkoren (SPS 2025) förtydligas att forskningspersoner, som benämns försökspersoner i försäkringsvillkoren, måste anges som en särskild personkategori i försäkringsavtalet med Kammarkollegiet för att omfattas av samlingsförsäkringen. / Försäkringen omfattar även skador som kan uppstå i samband med forskning på personer som är patienter inom hälso- och sjukvården. | supports |
| FR JF-11 Källor (l.520) | "Källregistret anger inte att den behandlar försäkring" | Vägledning printed p. 50 ("Försäkringar"); FAQ (2026-11-16) | När de risker som forskningspersonerna kan komma att utsättas för inte är försumbara bör forskningshuvudmannen och forskarna överväga om en särskild försäkring är befogad. För forskning som endast behandlar personuppgifter behövs sällan ett försäkringsskydd. | partially — corrected: both EPM texts cited for insurance (FR JF-11, register) |
| M REQ-CON-005 (new source) | Participant keeps a copy of the information and consent forms | Vägledning printed p. 38; stödmall samtyckesblankett | Blanketter för information och samtycke ska upprättas i två exemplar, och forskningspersonen ska alltid kunna behålla ett exemplar av bägge / Jag får behålla den skriftliga informationen | supports (added in this round) |
| RDR-12 pt 4; P WP19-T07; SD l.86 (new source) | EPM applies the dependency principle to employer–employee relationships | FAQ "Vad ska informationen …"; Vägledning p. 29; FAQ "Vad är otillbörlig påverkan?" | Samma princip gäller i situationer mellan arbetsgivare och anställd / mellan chefer och anställda / ska försäkras om att deras situation i … anställning inte påverkas | supports (added in this round) |
| M RC-17; FR JF-06 (new source) | Public research bodies rely on the public-interest basis; GDPR consent differs from research consent | FAQ "Vad kan den rättsliga grunden vara …" | För lärosäten och universitet och andra offentliga institutioner som har forskning som en av sina uppgifter är det nästan utan undantag den rättsliga grunden allmänt intresse som är aktuell / den rättsliga grunden samtycke i GDPR är något annat än det informerade samtycke till att delta i forskning som krävs enligt etikprövningslagen | supports (added in this round) |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-04 — Datainspektionen

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/guidance/imy/IMY-forteckning-art-35-4-konsekvensbedomning.pdf` — SHA-256 `f9eac6da99e12e9dd440337634d5cc4998a0ea0aff32934e47c135ed5e34f7d9`
- `auto-2026-12-10/guidance/imy/IMY-beslut-om-forteckning-art-35-4.pdf` — SHA-256 `c4f080cd88711d741f102eeacc37eade9c5658cdee229cb3669d707cc75e4111`
- `auto-2026-12-10/guidance/imy/IMY-behandling-av-personuppgifter-for-forskare.html` — SHA-256 `39896e8acb9f51d84e1e94fbc02822ad91f501b861558aec2dd3f0f6f37e92c7`
- `auto-2026-12-10b/guidance/imy/IMY-Vagledning-konsekvensbedomning_en-praktisk-guide.pdf` — SHA-256 `1879f199fc463aeb7500ccb33891f7455a323b1b6bcf22d1f6c5ee70caffc9cc`
- `auto-2026-12-10b/guidance/imy/IMY-Vagledning-konsekvensbedomning_rattsligt-tolkningsstod.pdf` — SHA-256 `9eb427c89f1591dd62f5103b4b64e73925e203e57347219b5cd99dbc38110c21`
- `auto-2026-12-10b/guidance/imy/IMY-mall-for-konsekvensbedomning-enligt-dataskyddsforordningen_2025-05-26.pdf` — SHA-256 `32b28b734a96c0a4ac0fedfed9aaa61cd2d7a1722f7e1c1750fb28ac4f543a9d`
- `auto-2026-12-10b/guidance/imy/IMY-mall-bedomning-av-behovet-av-konsekvensbedomning.pdf` — SHA-256 `f7243abe899dceb9af3b1ccdd3267eee6a5e6ff1a3a61ed69b44ed263e99434f`
- `auto-2026-12-10/guidance/edpb/EDPB-DPIA-template-explainer_v1-consultation_2026-04.pdf` — SHA-256 `647995b52467dba59f239ef6d50c9522871ff82c36863d27b7acfca9b1473f07`
- `auto-2026-12-10/guidance/edpb/EDPB-DPIA-template_v1-consultation_2026-04.docx` — SHA-256 `dd63eb8ef24db25639961a50e320e6c5fe674114d1478efce8f84be0ea269720`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.121; P WP19-T06; FR l.347, l.1098 | DPIA where ≥2 of 9 criteria; vulnerable = "barn, anställda, … patienter"; research example (criteria 4 and 7) | Förteckning 2019-01-16, pp. 2–5 | En konsekvensbedömning ska göras om minst två av de nedanstående punkterna finns med i den planerade behandlingen. (…) till exempel barn, anställda, asylsökande, äldre och patienter (…) Behandling, innefattande lagring i arkiveringssyfte, av pseudonymiserade känsliga personuppgifter som rör registrerade från forskningsprojekt eller kliniska prövningar. (kriterium 4 och 7). | supports |
| M RC-18 | DPIA before processing; IMY consulted if residual high risk | Förteckning, p. 1 | Konsekvensbedömningen ska som huvudregel utföras innan en behandling påbörjas. (…) skyldigheten att begära förhandssamråd hos Datainspektionen endast gäller om konsekvensbedömningen visar att behandlingen skulle leda till en hög risk och denna risk inte kan avhjälpas genom att den personuppgiftsansvarige vidtar lämpliga åtgärder för att minska risken. | supports |
| M RC-17 (source column) | Research basis 6(1)(e) + 9(2)(j) + 89(1); research consent not the basis (SRC-GUIDE-04) | Whole list; IMY practical guide §4.2, pp. 25–26 | (the list and the IMY researcher page are silent on the research basis and research consent; the practical guide §4.2 lists the six Art. 6 bases and says that for 6(1)(e) "måste den vara fastställd i enlighet med unionsrätten eller en medlemsstats nationella rätt") | not found (partly) — corrected: RC-17 now cites SRC-GUIDE-03 (EPM FAQ) and SRC-GUIDE-09 paras 54, 56–57; SRC-GUIDE-04 kept only for §4.2 |
| FR l.348 | "RC-17 hänvisar till SRC-GUIDE-04, som bara omfattar förteckningen" | Register row SRC-GUIDE-04 (title) | IMY list under Art. 35(4) (2019-01-16, unchanged); IMY, Vägledning vid konsekvensbedömning – En praktisk guide (February 2025), legal annex and templates (DPIA template 2025-05-26) | partially — corrected (FR l.348): the row covers the guide too, which treats Art. 6 generally but not research consent |
| M W-05, W-02 | EDPB DPIA template and explainer 2026 (consultation, 2026-03-10) under SRC-GUIDE-04 | Explainer cover and version history | Template [2026] for Data Protection Impact Assessment (‘DPIA’) Explainer Version 1.0 Adopted on 10 March 2026 (…) version 1.0 10 March 2026 adoption of the guidelines for public consultation | partially — corrected: the EDPB template added to the SRC-GUIDE-04 row (W-05); W-02 cites the national list, which is in the row |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-05 — CONSORT 2025

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `manual/consort-2025-bmj-2024-081123.pdf` — SHA-256 `728c133de05ffed6fa42974d204be5d0461dcbbbddd237c3aa4c5200933fb07f`
- `auto-2026-12-10/trial-reporting-registration/consort-2025_expanded-checklist.pdf` — SHA-256 `2989ad489eba838dc116cec52b8cf53341a99598835ff9707fb1a814070130b8`
- `auto-2026-12-10/trial-reporting-registration/consort-2025_checklist.docx` — SHA-256 `b2cd676aa96bdf4e7e4bfeace5265587ea6c834da71abe9954abab591b1d1fb0`
- `auto-2026-12-10/trial-reporting-registration/consort-spi-2018_checklist.docx` — SHA-256 `353443d74ee56df88387340b40df7da97c88c1ca4f423627e85dc10dfa5ad5a1`
- `auto-2026-12-10/trial-reporting-registration/consort-spirit-dct_under-development_equator-page.html` — SHA-256 `0b85b5a3d6f772308e537bb93e8411a248a8292dd22309bdc7ea68d54f2ced0e`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.122 (title) | BMJ 2025;389:e081123; the owner-supplied PDF settles volume 389 | p. 1, citation block and footer | Cite this as: BMJ 2025;389:e081123 … Accepted: 21 January 2025 … the bmj \| BMJ 2025;389:e081123 \| doi: 10.1136/bmj-2024-081123 | supports (EQUATOR files print "388"; the article governs, noted in the register) |
| M l.122 (items) | Items 2, 3, 4, 10, 13, 14, 15, 17a, 17b, 18, 19, 24a with the topics the plan gives | Table 1, p. 4 | Data sharing 4 Where and how the individual de-identified participant data (including data dictionary), statistical code and any other materials can be accessed … Changes to trial protocol 10 Important changes to the trial after it commenced including any outcomes or analyses that were not prespecified, with reason … Harms 15 How harms were defined and assessed | supports |
| M l.122 (crosswalk), l.123; P l.1163 | EHEALTH 5-iii and 6a-ii keyed to 2010 items 5 and 6a, now 2025 items 13 and 14 | Box 1, p. 3; 2010 items 5 and 6a (CONSORT-SPI 2018 docx) | Item 24: added item on intervention delivery, including how the intervention and comparator were actually administered (item 24a) and details of concomitant care received during the trial (item 24b). … For a detailed comparison of the changes made in the CONSORT 2025 checklist from CONSORT 2010, see appendix 1. | partially — corrected: 5-iii → 13, 24a and 10; 6a-ii → 14, 13 and 24a; marked as inferred (web appendix 1 not on file) (register, plan phase C) |
| P GC row (l.168) | CONSORT item-10 change log | Table 1, item 10 | Changes to trial protocol 10 Important changes to the trial after it commenced including any outcomes or analyses that were not prespecified, with reason | supports (unversioned reference to the current statement; no change) |
| RDR-03 pt 2; M REQ-SCH-018 | CONSORT 2025 requires reporting of changes after commencement | Expanded checklist item 10, p. 3 | Any changes to the original protocol after the trial commenced with timing and reasons, e.g., in randomisation ratio, eligibility criteria, interventions, outcomes (method of assessment, timepoint, changes of outcomes), target sample size, number of trial groups, duration of follow-up, analysis methods, trial conduct | supports |
| M RC-24, REQ-FBK-007 | Item 24a: intervention as actually administered, incl. fidelity | Table 1, item 24a | Intervention and comparator delivery 24a Intervention and comparator as they were actually administered (eg, where appropriate, who delivered the intervention/comparator, how participants adhered, whether they were delivered as intended (fidelity)) | supports |
| RDR-10 pt 5; M REQ-SAF-005 | Item 15: systematic and non-systematic harms reported separately | Table 1 item 15; expanded item 27 | 15 How harms were defined and assessed (e.g., systematically, non-systematically) … [27] For the systematically assessed harms, non-systematically assessed harms, and serious harms in each group preferably in a table with the number of participants at risk | supports |
| RDR-14 Sources; M REQ-RND-001…004 | Sequence generation, restriction, concealment, implementation | Table 1, items 17a–19 | 17a Who generated the random allocation sequence and the method used; 17b Type of randomisation and details of any restriction (eg, stratification, blocking and block size); 18 Mechanism used to implement the random allocation sequence … describing any steps to conceal the sequence until interventions were assigned; 19 Whether the personnel who enrolled and those who assigned participants … had access to the random allocation sequence | supports |
| M REQ-RND-008, REQ-RND-009 | Strata cited to item 17a | Table 1, items 17a and 17b; expanded 17b | Sequence generation 17a Who generated the random allocation sequence and the method used 17b Type of randomisation and details of any restriction (eg, stratification, blocking and block size) | contradicts — corrected: 17b |
| ADR l.34; BR D.3 (l.248) | In-system allocation "meets CONSORT"; the service meets the same requirements | p. 6, "Implication and limitations" | It is important to note that CONSORT 2025 and SPIRIT 2025 do not include recommendations for designing, conducting, or analysing trials, but nevertheless the recommendations contained here can help researchers in the design, conduct, and analysis of their trial by highlighting key issues to consider. | partially — corrected: items 17a–19 are reporting items (ADR, BR D.3) |
| RDR-09 Reasoning (l.461) | Arm-masking from CONSORT (and CONSORT-C) | Item 20a; expanded 22b; p. 6 | 20a Who was blinded after assignment to interventions (e.g., participants, care providers, outcome assessors, data analysts) Who was blinded to trial group assignments: … Data collectors (those collecting data on the trial outcomes) | partially — corrected: a design choice; CONSORT 20a/22b and SPIRIT 24a/25b cited; CONSORT-C reference removed (RDR-09) |
| P Q-18; G0 l.308 | Data-sharing statement and PPI (items 4 and 8) | Table 1, items 4 and 8 | Data sharing 4 Where and how the individual de-identified participant data (including data dictionary), statistical code and any other materials can be accessed … Patient and public involvement 8 Details of patient or public involvement in the design, conduct and reporting of the trial | supports |
| RDR-20 Context | Outcomes prespecified as in the protocol | Expanded item 14, p. 4 | 14 Pre-specified primary and secondary outcomes … ● Which outcomes are primary and secondary as prespecified in the protocol | supports |
| P phase C; RDR-18 pt 4 | RCT reports follow CONSORT 2025 | p. 5, "Scope of CONSORT 2025" | The CONSORT 2025 statement supersedes the CONSORT 2010 statement, which should no longer be used. Journal editors and publishers should update their instructions to authors to refer to CONSORT 2025. | supports |
| RDR-18 pt 4; P Q-34; M REQ-DAT-004 | The report states who was blinded, including analysts | Table 1, item 20a | Blinding 20a Who was blinded after assignment to interventions (eg, participants, care providers, outcome assessors, data analysts) | supports |
| M REQ-ELG-003, REQ-DAT-005; IPS F-22 | Flow diagram: exclusions with reasons, declined, discontinued vs lost | Fig 1, p. 5; items 22a, 22b | Excluded … Not meeting inclusion criteria … Declined to participate … Other reasons … Discontinued intervention (give reasons) … Lost to follow-up for primary outcome (give reasons) | supports |
| M REQ-DEV-001…004 | CONSORT 2025 is the source for a coded deviation record | Expanded item 22b, p. 10 | 22b For each group, losses and exclusions after randomisation, together with reasons … The wording “protocol deviation” is not sufficiently explicit and exact reasons should be reported | partially — corrected: sources pinned to items 10, 22b, 24a (and SPIRIT 29 for REQ-DEV-004) |
| M W-30 | Decentralised-trials extension under development | EQUATOR "under development" record | The CONSORT-DCT and SPIRIT-DCT guidelines are being developed to address these critical gaps. … Registered: 01 April 2026 Last updated: | supports |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-06 — CONSORT-EHEALTH

**Status after the CONSORT-EHEALTH check (2026-12-10; article and checklist supplied by the owner, commit bb23376):** PRIM (EXT after round 4). Locations in this section refer to the documents at commit bb23376; REQ-OPS-014, added by this check in matrix v0.6, is named by ID.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `manual/consort-ehealth-v1-6-1-checklist-2011-08-30.pdf` — SHA-256 `e892a048b03968da5a598ce9aa74ac531a0b2bad5ffbeaee39a7fbabff898d0c` (13 pages; PDF page N carries the footer "CONSORT EHEALTH 2011 checklist Page N")
- `manual/consort-ehealth-eysenbach-jmir-2011-13-4-e126-pmc3278112.pdf` — SHA-256 `b517831a4e75451068904939a7871f75d932e9e80b10692c8b3cf089a0906249` (26-page PMC print; page numbers are PDF pages; page 1 carries a PMC/NIH site banner that is not part of the article)
- `auto-2026-12-10/trial-reporting-registration/consort-ehealth_equator-guideline-page.html` — SHA-256 `121c806a7a0f29e4a9d8516b053d2476481a13bc1c1b8e9d9798ba67ad88c84d`
- `manual/consort-2025-bmj-2024-081123.pdf` — SHA-256 `728c133de05ffed6fa42974d204be5d0461dcbbbddd237c3aa4c5200933fb07f`

The checklist file's PDF title reads "CONSORT-EHEALTH-v1-6.1 Aug 30 2011" (`manual/README.md`). It is not presented as the version published on the JMIR website on 25 August 2011 or as the article's Multimedia Appendix 4 file; the files have not been compared.

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.123 (title) | Eysenbach G; CONSORT-EHEALTH Group. J Med Internet Res 2011;13(4):e126; PMID 22209829 | Article p. 1 | J Med Internet Res. 2011 Dec 31;13(4):e126. doi: 10.2196/jmir.1923 / CONSORT-EHEALTH: Improving and Standardizing Evaluation Reports of Web-based and Mobile Health Interventions / Gunther Eysenbach 1,2,3,4,✉; CONSORT-EHEALTH Group4 / PMCID: PMC3278112 PMID: 22209829 | supports; doi, PMCID and publication date added (register) |
| M l.123 (version) | v1.6.1 "as cited"; the EQUATOR record states no version | Checklist p. 1; article p. 10, p. 22 | CONSORT‐EHEALTH checklist (V.1.6.1): Information to include when reporting ehealth/mhealth trials / The resulting current iteration of CONSORT-EHEALTH V1.6.1 (which is currently in use at JMIR) has 17 subitems that are deemed “essential”, and 35 subitems that are deemed “highly recommended” (Multimedia Appendix 4). The checklist (V1.6.1) was published on the JMIR website on August 25, 2011 / Current CONSORT-EHEALTH V1.6.1 checklist. | partially — corrected: version confirmed from both texts; "as cited" removed (register). The file on hand rates 17 subitems Essential and 35 Highly Recommended, as the article states; it also keeps 4b-ii, rated Recommended and marked "Not a required item" (checklist p. 4) |
| M l.122 (crosswalk), l.123; P l.1163 | The EHEALTH subitems are keyed to CONSORT 2010 | Checklist p. 12 (footnote), p. 13 (reference 10); article p. 9 | * CONSORT = Consolidated Standards of Reporting Trials [10] / 10. Schulz KF, Altman DG, Moher D, for the CONSORT Group (2010) CONSORT 2010 Statement: Updated Guidelines for Reporting Parallel Group Randomised Trials. PLoS Med 7(3): e1000251 / EHEALTH-specific subitems were indicated with Roman numerals (eg, CONSORT item 2a had two additional subitems numbered 2a-i and 2a-ii) | supports; "item texts not on file" removed (register, SRC-GUIDE-05 crosswalk) |
| RDR-09 pt 5; M l.123 | A mid-trial switch to arm-identical automated reminders is a change to methods, recorded with a dated change note | Checklist pp. 3–4 (item 3b, subitem i, Highly Recommended) | 3b Important changes to methods after trial commencement (such as eligibility criteria), with reasons … i) Bug fixes, Downtimes, Content Changes: ehealth systems are often dynamic systems. A description of changes to methods therefore also includes important changes made on the intervention or comparator during the trial (e.g., major bug fixes or changes in the functionality or content) (5-iii) and other “unexpected events” that may have influenced study design such as staff changes, system failures/downtimes, etc. [2]. | partially — corrected: 5-iii → 3b-i (the reminders change follow-up methods, not the intervention evaluated); the dating rests on CONSORT 2025 expanded item 10 (“with timing and reasons”) |
| M REQ-DOC-007, REQ-OPS-014 (new in matrix v0.6), l.123 | Change notes derived from CHG records record the important changes made during the trial; the operator's dated incident and outage log records downtimes, provider outages, rollbacks and other unexpected events; both feed the report of changes to methods | Checklist pp. 3–4 (item 3b, subitem i, Highly Recommended) | i) Bug fixes, Downtimes, Content Changes: ehealth systems are often dynamic systems. A description of changes to methods therefore also includes important changes made on the intervention or comparator during the trial (e.g., major bug fixes or changes in the functionality or content) (5-iii) and other “unexpected events” that may have influenced study design such as staff changes, system failures/downtimes, etc. [2]. | partially — corrected: 3b-i added to the register, to REQ-DOC-007 (with 5-iii) and to the new REQ-OPS-014; a reporting subitem for the trial report, not a duty on the system; the log is an operator record kept outside the system |
| M REQ-ENR-004 (l.276), REQ-CON-001 (l.286) | Item 4a-iii asks how participants were briefed for recruitment and in the consent procedures; the immutable text versions and the per-prospect script/text-version record make that reportable | Checklist p. 4 (item 4a, subitem iii, Highly Recommended) | iii) Information given during recruitment. Specify how participants were briefed for recruitment and in the informed consent procedures (e.g., publish the informed consent documentation as appendix, see also item X26), as this information may have an effect on user self-selection, user expectation and may also bias results. | supports |
| M REQ-ASM-006 (l.393) | Item 4b-i asks the report to say whether outcomes were self-assessed through online questionnaires or otherwise; the conditional phone entry path records `mode='phone'` and `entered_by`, and mode is exported (REQ-DAT-004) | Checklist p. 4 (item 4b, subitem i, Essential) | 4b Settings and locations where the data were collected … i) Clearly report if outcomes were (self-)assessed through online questionnaires (as common in web-based trials) or otherwise. | supports |
| M REQ-INT-011 (l.355) | Item 5-ii asks for the development history and previous formative evaluations; the co-design log is the system-side record of content decisions | Checklist p. 5 (item 5, subitem ii, Highly Recommended); article Table 2, p. 11 | ii) Describe the history/development process of the application and previous formative evaluations (e.g., focus groups, usability testing), as these will have an impact on adoption/use rates and help with interpreting results. | supports. The log records co-design decisions only; focus-group and usability findings come from research held outside the platform (plan l.39, Q-31) |
| RDR-03 pt 2; M l.123, REQ-SCH-018, REQ-INT-001, REQ-DOC-007, REQ-DAT-013; P l.359, l.1153–1154; PB l.70; BR B.3 | Subitem 5-iii asks for the application version and for changes | Checklist p. 5 (item 5, subitem iii, Highly Recommended); article Table 2, p. 11 | iii) Revisions and updating. Clearly mention the date and/or version number of the application/intervention (and comparator, if applicable) evaluated, or describe whether the intervention underwent major changes during the evaluation process, or whether the development and/or content was “frozen” during the trial. Describe dynamic components such as news feeds or changing content which may have an impact on the replicability of the intervention (for unexpected events see item 3b). | partially — corrected: 5-iii asks for the date or version evaluated, whether the intervention underwent major changes or was frozen, and for dynamic components; 3b-i (rows above) points changes made on the intervention during the trial back to 5-iii, so these citations stand as written; REQ-DAT-013 now also cites 5-iii for the release-exposure history (it cited only 6a-ii); RDR-09 pt 5 moved from 5-iii to 3b-i; REQ-DOC-007 now cites 3b-i with 5-iii; P l.359 names the deploy log (REQ-OPS-005); REQ-INT-001 (versioned, immutable releases) stays on 5-iii |
| M REQ-OPS-013 (l.482) | Item 5-v: replicability; the per-release capture of the participant pages on staging with synthetic tokens | Checklist p. 5 (item 5, subitem v, Highly Recommended); article Table 2, pp. 11–12, and p. 14 | v) Ensure replicability by publishing the source code, and/or providing screenshots/screen-capture video, and/or providing flowcharts of the algorithms used. Replicability (i.e., other researchers should in principle be able to replicate the study) is a hallmark of scientific reporting. / Two of these subitems (5-v and 5-vi) speak to the problem of digital preservation of the intervention … or at a minimum by providing screenshots or archiving the interfaces in a webarchive (such as the Internet Archive or WebCitation.org). | supports (the captures hold the pages; publishing source code (Q-21) or screenshots alongside the article is the PI's reporting step) |
| M REQ-OPS-013 (l.482) | Item 5-vi: archive the intervention, including pages behind login | Checklist p. 5 (item 5, subitem vi, Highly Recommended); article Table 2, p. 12, and p. 14 | vi) Digital preservation: Provide the URL of the application, but as the intervention is likely to change or disappear over the course of the years; also make sure the intervention is archived (Internet Archive, webcitation.org, and/or publishing the source code or screenshots/videos alongside the article). As pages behind login screens cannot be archived, consider creating demo pages which are accessible without login. | partially — REQ-OPS-013 archives the public pages and each release's token pages (staging, synthetic tokens) as WARC 1.1 or WACZ 1.1.x in the archive package; it does not deposit them in a public web archive or publish them; the URL (domain kept ≥ 5 years, Q-24 default) and any screenshots alongside the article are the PI's reporting step; demo pages not adopted (a login-free demo would be a new function without an IPS §3 row) |
| M REQ-SCH-001 (l.322) | Item 5-xi asks which prompts/reminders were used, what triggered them and how often | Checklist p. 6 (item 5, subitem xi, Essential); article Table 2, p. 13 | xi) Report any prompts/reminders used: Clarify if there were prompts (letters, emails, phone calls, SMS) to use the application, what triggered them, frequency, etc. [1]. | supports |
| M l.123, REQ-DAT-013; P WP16-T02 (codebook) | Subitem 6a-ii asks how use was measured | Checklist p. 7 (item 6a, subitem ii, Highly Recommended); article p. 15 | ii) Describe whether and how “use” (including intensity of use/dosage) was defined/measured/monitored (logins, logfile analysis, etc.). Use/adoption metrics are important process outcomes that should be reported in any ehealth trial. / In subitem 6a-ii (an expansion of CONSORT item 6 “outcomes”) we suggest that researchers explain how use and engagement was measured and defined, in addition to describing how the primary health outcomes were measured | supports (the system exports raw events; use metrics are computed offline, RDR-18 pt 5); the WP16-T02 codebook now describes each process variable as recorded (REQ-DAT-013) |
| M REQ-DAT-004 (l.420), l.123 | Item 11a-i asks the report to state who was blinded and who was not; the masked-arm blinded outcomes package lets the data analysts stay blinded | Checklist p. 8 (item 11a, subitem i, Essential) | i) Specify who was blinded, and who wasn’t. Usually, in web-based trials it is not possible to blind the participants [1, 3] (this should be clearly acknowledged), but it may be possible to blind outcome assessors, those doing data analysis or those administering co-interventions (if any). | supports (paired with CONSORT 2025 item 20a, SRC-GUIDE-05) |
| M REQ-DAT-013 (l.429) | Item 13b-i asks for an attrition diagram or other figures or tables of use over time per group; drawn offline from the process package (RDR-18 pt 5) | Checklist p. 10 (item 13b, subitem i, Highly Recommended); article p. 15 | i) Strongly recommended: An attrition diagram (e.g., proportion of participants still logging in or using the intervention/comparator in each group plotted over time, similar to a survival curve) [5] or other figures or tables demonstrating usage/dose/engagement. / In addition to the traditional CONSORT flow diagram we also highly encourage the provision of an attrition diagram (CONSORT-EHEALTH item 13b-i) in the results sections, illustrating the login behavior of participants in all groups over time as a survival curve | supports |
| M REQ-OPS-014 (new in matrix v0.6) | Item 14a-i asks the report to say whether critical secular events fell into the study period; the incident and outage log records external delivery changes and outages with dates | Checklist p. 10 (item 14a, subitem i, Highly Recommended) | i) Indicate if critical “secular events” [1] fell into the study period, e.g., significant changes in Internet resources available or “changes in computer hardware or Internet delivery resources” [1]. | supports (the log is an operator record; describing secular events is the PI's reporting step) |
| M REQ-DAT-004 (l.420) | Item 15-i asks for demographics associated with digital divide issues, such as age; the blinded outcomes package carries the age in whole years at the first research consent (never the date of birth) | Checklist p. 10 (item 15, subitem i, Essential) | 15 A table showing baseline demographic and clinical characteristics for each group … i) In ehealth trials it is particularly important to report demographics associated with digital divide issues, such as age, education, gender, social-economic status, computer/Internet/ehealth literacy of the participants, if known. | supports (age; other digital-divide items are the PI's instrument choice) |
| M REQ-DAT-013 (l.429) | Item 16-i (Essential) asks for N's across participation and use thresholds and a definition of "use"; the process package carries the per-planned-day planned/sent/delivered/open/submitted events they are counted from offline (RDR-18 pt 5) | Checklist p. 10 (item 16, subitem i, Essential) | i) Report multiple “denominators” and provide definitions: Report N’s (and effect sizes) “across a range of study participation [and use] thresholds” [1], e.g., N exposed, N consented, N used more than x times, N used more than y weeks, N participants “used” the intervention/comparator at specific pre-defined time points of interest (in absolute and relative numbers per group). Always clearly define “use” of the intervention. | supports |
| M REQ-DAT-013 (l.429); P WP16-T02 (codebook) | Item 17a-i asks for process outcomes (metrics and intensity of use) with their operational definitions, and a technical description of how a metric such as a session is defined, reported under 6a | Checklist pp. 10–11 (item 17a, subitem i, Highly Recommended); article p. 15 | the presentation of process outcomes such as metrics of use and intensity of use (dose, exposure) and their operational definitions is critical. … These must be accompanied by a technical description how a metric like a “session” is defined (e.g., timeout after idle time) [1] (report under item 6a). / additional information such as the timeout policy should be provided (eg, automatic logout after 15 minutes of inactivity) in order to enable accurate interpretation and across-trial comparisons | supports (token pages have no login, session or time-on-page measure, REQ-PRV-004; the codebook says so) |
| M REQ-DEV-001 (l.531), REQ-OPS-014 (new in matrix v0.6) | Item 19-i asks that harms reporting include privacy breaches and technical problems. The coded deviations (`missed_send`, `uncertain_send`, `sent_during_withdrawal`, `reassigned_number`, `text_version_mismatch`, `identity_mismatch`) are the participant-level record of these; the incident and outage log is the system-level record | Checklist p. 11 (item 19, subitem i, Highly Recommended) | i) Include privacy breaches, technical problems. This does not only include physical “harm” to participants, but also incidents such as perceived or real privacy breaches [1], technical problems, and other unexpected/unintended incidents. | supports (no CONSORT 2025 item 27 anchor added: item 27 does not classify deviations as harms) |
| M REQ-INT-012 (l.356), REQ-SAF-009 (l.382), l.123 | X26-iii asks the report to describe safety and security procedures and the steps taken to reduce the likelihood or detection of harm (e.g. a hotline); the crisis block and the safety SOP are those steps | Checklist p. 9 (item X26, subitem iii, Highly Recommended) | iii) Safety and security procedures, incl. privacy considerations, and “any steps taken to reduce the likelihood or detection of harm (e.g., education and training, availability of a hotline)” [1]. | supports |
| M l.122, l.123; P l.1163 | Crosswalk to CONSORT 2025: 5-iii → 13, 24a, 10; 6a-ii → 14, 13, 24a; changes after commencement (2010 item 3b) → 10 | Checklist pp. 3, 4–5, 7 (CONSORT column); CONSORT 2025 Box 1, p. 3 | 3b Important changes to methods after trial commencement (such as eligibility criteria), with reasons / 5 The interventions for each group with sufficient details to allow replication, including how and when they were actually administered / 6a Completely defined pre-specified primary and secondary outcome measures, including how and when they were assessed / Item 10: revised item to include reporting of important changes to the trial after it commenced, including any outcomes or analyses that were not prespecified. | partially — corrected: the mappings stand and stay inferred (web appendix 1 not on file); in the SRC-GUIDE-05 crosswalk (M l.122) "the EHEALTH item texts are not on file" removed, the checklist pages pinned and "(2010 item 3b)" added to item 10; 3b-i itself is not mapped |
| M l.123, W-24 | No CONSORT-2025-aligned EHEALTH version; the 2010-keyed V1.6.1 is used | Article p. 10; EQUATOR record; CONSORT 2025 p. 5 | We expect the next iteration of CONSORT-EHEALTH (V2.0) to be published early 2013 / Eysenbach G; CONSORT-EHEALTH Group. CONSORT-EHEALTH: improving and standardizing evaluation reports of Web-based and mobile health interventions. J Med Internet Res. 2011;13(4):e126. / In the meantime, we recommend that readers use the existing version of the relevant CONSORT extension(s). | partially — corrected: the announced V2.0 is recorded; the texts on file do not show whether it appeared, and the EQUATOR record cites only the 2011 article; W-24 rechecks before G4. CONSORT 2025 p. 5 does not name CONSORT-EHEALTH; applying the sentence to it is the plan's reading |
| RDR-03 pt 2; P l.1163 (pilot under TREND) | The CONSORT-EHEALTH subitems are named for the RCT report; the non-randomised pilot reports with TREND (SRC-GUIDE-15) | Article p. 3; pp. 16–17 | Subitems describing how the intervention should be reported can also be used for non-RCT evaluation reports. / While completing the checklist is only mandatory for authors of randomized controlled trials (RCTs), the checklist may also be useful for researchers employing other evaluation methods. / Many elements of the guideline (particularly the section describing subitems of the intervention) are applicable not only to randomized trials, but any kind of evaluation report. | supports (permissive: the text does not require CONSORT-EHEALTH for non-randomised reports, so the TREND choice for the pilot stands; using its intervention subitems in the pilot report is the PI's choice; no change) |
| PB l.64; CHG l.18; P l.1054; M RC-24 (l.226); BR l.9, C.3; RDR-03, RDR-09 and RDR-18 Sources | A dated CONSORT-EHEALTH change note (date, what changed, why) per CHG and release; record of content versions | Checklist pp. 3, 5 | 3b Important changes to methods after trial commencement (such as eligibility criteria), with reasons / Clearly mention the date and/or version number of the application/intervention | supports (no subitem pinned; "change note" is the plan's term) |

Proposed in this check but not applied, because the plan's text stands as written (listed so that the verifier does not look for them): 3b-i next to 5-iii in RDR-03 pt 2, REQ-SCH-018, P l.359, l.1153–1154, PB l.70 and letter B Fråga 4, and 3b-i in RDR-18 pt 2; a 3b-i mapping in the crosswalk; a non-RCT sentence in RDR-03 pt 2 and P l.1163; and pinpoints for 5-iv, 5-viii, 5-ix, 5-x, 5-xii, 6a-i, 11a-ii, 12a-i, X26-i and X26-ii, for 5-xi on REQ-STU-001, for 15-i on REQ-ASM-007 and for 14a-i on REQ-DOC-007 (the PI can report them from records the plan already keeps).

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-07 — SPIRIT 2025

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `manual/spirit-2025-bmj-2024-081477.pdf` — SHA-256 `7479d8b8a266771380a65dde84d0142f7ee7032b2913bda59cb13dba7acf2c40`
- `auto-2026-12-10/trial-reporting-registration/spirit-2025_expanded-checklist.pdf` — SHA-256 `f5e8e1eec078d6c9d5d5598b1372fa22b65454bd9f5e8f177e6f7dc3bab86fc6`
- `auto-2026-12-10/trial-reporting-registration/spirit-2025_checklist.docx` — SHA-256 `9159179d53b65f2615135c554e661d40259eedb2d61318c890617f4a49bd1f2d`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| RDR-14 Sources and pt 1; M l.124; BR D.2 | Protocol anchor is item 22; default block sizes printed in RDR-14 | Table 1, items 21a, 21b, 22, 23 | 21b Type of randomisation (simple or restricted) and details of any factors for stratification. To reduce predictability of a random sequence, other details of any planned restriction (eg, blocking) should be provided in a separate document that is unavailable to those who enrol participants or assign interventions | partially — corrected: items 21a, 21b, 22, 23; block sizes moved to the randomisation plan (RDR-14, plan Q-11, G0 Q-11) |
| P Q-18; G0 l.308; M W-25, l.124 | Items 6, 8, 11 and 32b | Table 1 (items 6, 8, 11), item 32b | Dissemination policy 8 Plans to communicate trial results to participants, healthcare professionals, the public, and other relevant groups (eg, reporting in trial registry, plain language summary, publication) … 32b Additional consent provisions for collection and use of participant data and biological specimens in ancillary studies, if applicable | supports |
| RDR-20 Context | Consistency of protocol, related documents and registry | p. 6, "Implementation" | Trial investigators and sponsors should address all SPIRIT 2025 checklist items in the protocol before REC/IRB submission. … We encourage investigators to ensure consistency of information in the protocol, related documents (eg, full statistical analysis plan), and trial registry record. | supports |
| P phase C; RDR-18 pt 4 | The RCT protocol follows SPIRIT 2025 | p. 6 | The SPIRIT 2025 statement supersedes the SPIRIT 2013 statement, which should no longer be used or cited. | supports |
| RDR-18 pt 4; P Q-34 | Who is blinded; unblinding procedure | Table 1, items 24a and 24c | 24a Who will be blinded after assignment to interventions (eg, participants, care providers, outcome assessors, data analysts) … 24c If blinded, circumstances under which unblinding is permissible, and procedure for revealing a participant’s allocated intervention during the trial | supports |
| M l.124 (title, items) | BMJ 2025;389:e081477; items 2, 4, 6, 8, 11, 22, 26, 31, 32b | p. 1; Table 1 pp. 3–4 | Cite this as: BMJ 2025;389:e081477 … Protocol version 2 Version date and identifier … Trial registration 4 Name of trial registry, identifying number (with URL), and date of registration … Protocol amendments 31 Plans for communicating important protocol modifications to relevant parties | supports |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-08 — ICMJE Recommendations

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/trial-reporting-registration/icmje-recommendations_2026-01.pdf` — SHA-256 `a391991a912e8de08851b7254b5fcf88b3515d580cf76299ad59f85fb8087d90`
- `auto-2026-12-10/trial-reporting-registration/icmje-faq_clinical-trials-registration.html` — SHA-256 `69cfe895f0a8383d97f58b33b0dfa03b63a04bcc20d91dbac3e7daf66148f16b`
- `auto-2026-12-10b/trial-reporting-registration/WHO-TRDS_v1.3.1_who-data-set-page.html` — SHA-256 `7a2511e21161cb816efccfe26818aa291139289a366483cb83ca334a1725ec77`
- `auto-2026-12-10b/trial-reporting-registration/WHO-TRDS_archived-versions-page.html` — SHA-256 `c601b9d586fed0d08660f7708401e7c9ffbf0b5f19a2ed578e8bd899cd03b349`
- `auto-2026-12-10b/trial-reporting-registration/WHO-ICTRP_primary-registries-page.html` — SHA-256 `d53585fe6b43c3ba5cd2cfbef43209bc46f0d8af5f32df9670eccbdabc7f9462`
- `auto-2026-12-10b/trial-reporting-registration/WHO-ICTRP_registry-criteria-page.html` — SHA-256 `bffb610381b2abbef472091ecd68077df978122a106b4519b8dafecccc0eb309`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.125, RC-23, REQ-GOV-002; G0 l.759; P Q-18 | Registration at or before first consent; the date of first submission counts | §III.L.1, p. 13 | the ICMJE recommends that all medical journal editors require, registration of clinical trials in a public trials registry at or before the time of first patient consent for enrollment as a condition of consideration for publication. ICMJE uses the date trial registration materials were first submitted to a registry as the date of registration. | supports |
| M l.125; P Q-18; G0 l.308 | The definition covers single-arm behavioural trials | §III.L.1, p. 13 | The ICMJE defines a clinical trial as any research project that prospectively assigns people or a group of people to an intervention, with or without concurrent comparison or control groups, to study the relationship between a health-related intervention and a health outcome. … examples include drugs, surgical procedures, devices, behavioral treatments, educational programs | supports |
| M l.125 | All 24 TRDS fields informative | §III.L.1, p. 14 | The ICMJE considers inadequate trial registrations missing any of the 24 data fields, those that have fields that contain uninformative information, or registrations that are not made publicly accessible | supports |
| M l.125; P Q-18 | A data-sharing plan in the registration | §III.L.3 point 2, p. 15 | 2. Clinical trials that begin enrolling participants on or after 1 January 2019 must include a data sharing plan in the trial’s registration. | supports |
| M l.125, W-24; SP V-13, K-14 | TRDS v1.3.1 currency unverified; the health-condition field | WHO data-set page (retrieved 2026-12-10); archive page | WHO Trial Registration Data Set (Version 1.3.1) … There are currently 24 items in the WHO Trial Registration Data Set. … Health Condition(s) or Problem(s) Studied … If the study is conducted in healthy human volunteers belonging to the target population of the intervention (e.g. preventive or screening interventions), enter the particular health condition(s) or problem(s) being prevented. | partially — corrected: v1.3.1 current on 2026-12-10 (register, W-24, V-13); TRDS instruction noted at K-14 and V-13 for reconciliation with §3.6 before G4 |
| RDR-20 Context, Sources | The registry entry names the primary outcome | TRDS v1.3.1, "Primary Outcome(s)" | The Primary Outcome should be the outcome used in sample size calculations, or the main outcome(s) used to determine the effects of the intervention(s). Most trials should have only one primary outcome. | supports |
| M l.125 (title) | ICMJE Recommendations January 2026, §III.L.1 and §III.L.3 | Cover; §III.L headings, pp. 13–15 | Recommendations for the Conduct, Reporting, Editing, and Publication of Scholarly Work in Medical Journals Updated January 2026 … L. Clinical Trials 1. Registration … 2. Authors’ Access to Data 3. Data Sharing | supports |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-09 — EDPB Guidelines 1/2026 on processing of personal data for scientific research purposes, v1

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/guidance/edpb/EDPB-Guidelines-1-2026-scientific-research_v1-consultation_2026-04-16.pdf` — SHA-256 `60155e9ef9d6a7af4b9ac98ea29c058c42ea8a390cd3d7a7fc43c74caf824f88`
- `auto-2026-12-10/guidance/edpb/EDPB-Guidelines-1-2026-scientific-research_at-a-glance_2026-11.pdf` — SHA-256 `8257b627a069addd57c1e3852601b6aae7b6b55de83687d3b87c60c40662bcee`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| RDR-12 (l.553); M l.126 | Recruitment contact data are research processing under the same basis (paras 14–15) | §2.3, paras 14–15, pp. 13–14 | Ancillary processing operations can be processing operations in the preparatory step of research, for example processing contact details of individuals in order to identify potential research subjects (…) Ancillary processing operations should have a clear scientific research objective, which must be assessed on a case-to-case basis | partially — corrected: the basis is the plan's assessment (RDR-12, register) |
| RDR-12 (l.554) | Contact point by phone and e-mail or post | Paras 78, 81, pp. 33–34 | (…) controllers should consider setting up a contact point, either digital or analogue – but preferably both – through which data subjects can pose questions, get information or exercise their data protection rights. | supports |
| P l.119; M REQ-CON-006, l.126; FR l.316, l.349 | Each controller's task in national law; HL in fn 84; joint controllers may use different bases; research consent not the basis | Paras 54, 56 (fn 84), 57, 143 | consent to participate in scientific research, which stems from ethical or legal requirements, should be distinguished from consent to the processing of personal data as a legal basis (…) must be based on a legal basis laid down by Union or MS law to which a controller is subjected / fn 84: 1 Chapter 2 § 2 p. Swedish law (SFS 1992:1434) on higher education. / different joint controllers rely on different legal bases | supports |
| RDR-15 (l.688); M REQ-WDR-005, l.126; FR l.320 | Per-request decision; two-step test; refusals assessed case by case | Paras 113, 119–121, fn 175, pp. 46–48 | the controller should first establish whether any of grounds for erasure listed in Article 17(1) GDPR apply and, subsequently, whether an exception (…) applies (…) it is only when erasure is likely to render impossible or seriously impair the achievement of the scientific research purposes that it is possible for a controller to reject a request (…) the controller should inform data subjects when fulfilling its transparency obligations | supports |
| RDR-18 pt 10; P Q-02; FR l.616 | Afa's funding does not make it a controller (para 134) | Para 134, pp. 51–52 | the EDPB highlights that the fact that an organisation provides research funding or is consulted in the process of drafting a research protocol (e.g. as an independent consultant, expert, ethical committee etc.) is not in itself sufficient to attribute the role of a controller (or joint controller | supports |
| RO l.65, l.485 | "Afa … är inte personuppgiftsansvarig" (SRC-GUIDE-09) | Para 134 | active participation in the determination and the definition of a scientific research protocol (…) would normally qualify an entity as a controller (…) the fact that an organisation provides research funding (…) is not in itself sufficient to attribute the role of a controller | partially — corrected: EDPB supports the premise; the conclusion is the plan's assessment (RO) |
| FR l.373 | A fixed period or milestone criterion in the information texts | Para 27, pp. 17–18 | a controller collecting personal data for scientific research purposes must determine for how long the personal data will be processed or, if that is not possible, the criteria used to determine that period. (…) The storage period must be determined by the controller before the personal data are processed | supports |
| FR JF-23 (l.973); M W-03 | The guarantee safeguard does not fit medical research (fn 249) | Para 170 and fn 249, p. 65 | Providing guarantees to data subjects, e.g. contractually or by unilateral commitments, that the research results will not be used to directly or indirectly influence or affect the research participants / fn 249: This safeguard is without prejudice to research in the medical field, where the research results may influence the healthcare of data subjects. | supports |
| RO l.60; FR l.229, l.637, l.1099; M W-03 | Allocation of controllership; consultation draft adopted 2026-04-15 | Cover; §7.3, paras 140–144 | Guidelines 1/2026 on processing of personal data for scientific research purposes Adopted on 15 April 2026 (…) Adopted - version for public consultation (…) 140. Joint controllership occurs when two or more entities participate jointly in the determination of the purposes and essential elements of the means of processing. | supports |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-10 — MDCG 2023-1, Guidance on the health institution exemption under Article 5(5) of Regulation

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/guidance/mdcg-ec/MDCG-2023-1_health-institution-exemption_2023-01.pdf` — SHA-256 `2c5bbd80c5b916e2e267b0c66463e1cfe4ecfe644e248a9ca556af19f0c2f68b`
- `auto-2026-12-10/eu/MDR-IVDR-revision_proposal_COM-2025-1023_52025PC1023_act_EN.xhtml` — SHA-256 `457104347e61a3eed278e6a93bb48044eac08ebdc50b8ff91b805999774c9cf3`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| RDR-01 (l.135) | No in-house exemption because another legal entity maintains the system (MDCG 2023-1) | §3.2, §3.2.2, §3.4 | A device must be manufactured and used only within the same health institution in order for Article 5(5) to apply. (…) If, during the lifecycle of the device, the device is used outside the health institution’s legal entity, it cannot be in-house. (…) In-house devices shall not be transferred to another legal entity. | partially — corrected (merged with the SRC-LAW-08 finding): the test is manufacture, use and transfer; maintenance by an external party is not addressed; the plan's application stated (RDR-01) |
| M l.127, W-01; SP l.637, V-10 | Transfer ends the exemption; COM(2025) 1023 would amend Art. 5(5) | §3.4; proposal point (5)(a) | In-house devices shall not be transferred to another legal entity. / COM(2025) 1023: ‘(a)the devices are not transferred to another legal entity, except to another health institution in the duly justified interest of public health, patient safety or patient health, or to prepare or respond to a public health emergency;’ | supports (the "no effect" clause is marked as interpretation; see SRC-LAW-08) |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-11 — CJEU C-210/16 Wirtschaftsakademie Schleswig-Holstein

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/eu/CJEU_C-210-16_Wirtschaftsakademie_judgment_2018-06-05_62016CJ0210_EN.xhtml` — SHA-256 `1874c5b63b55aa8ef287c14876b7dae5ece58c1baedd30208c07ec79a41066aa`
- `auto-2026-12-10/eu/CJEU_C-40-17_Fashion-ID_judgment_2019-07-29_62017CJ0040_EN.xhtml` — SHA-256 `44a5c2ddc055eb66b303d3662554ffdd981c52d6d2efc8b54d79503a613dcf1b`
- `auto-2026-12-10b/eu/CJEU_C-287-26_request-preliminary-ruling_62026CN0287_EN.xhtml` — SHA-256 `bbfeb63ad172dc8b2a0e58c42f5ce15ce20f5e55b632fcc1cf20c970e662ef60`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.128 | C-210/16 and C-40/17: joint controllership for page insights and pixels | C-40/17 operative point 2, paras 74–76; C-210/16 para 39, operative point 1 | The operator of a website … that embeds on that website a social plugin causing the browser of a visitor to that website to request content from the provider of that plugin and … to transmit to that provider personal data of the visitor can be considered to be a controller … That liability is, however, limited to … the collection and disclosure by transmission of the data at issue. | partially — corrected: pixels by analogy; both judgments interpret Directive 95/46/EC (register) |
| RDR-12 pt 9; P Q-16; FR l.462 | Joint-controllership assessment before any audience tool or page insights | C-210/16 para 39 (and paras 36, 38) | In those circumstances, the administrator of a fan page hosted on Facebook … must be regarded as taking part, by its definition of parameters depending in particular on its target audience and the objectives of managing and promoting its activities, in the determination of the purposes and means of processing the personal data of the visitors to its fan page. | supports |
| M l.128, W-17; FR l.469 | C-287/26 pending: must the essence of an Art. 26 arrangement be published? | OJ C/2026/3825, 27.7.2026, question referred | Where both the platform operator and the website owner are jointly responsible for the processing of data when a website is accessed via a platform, are the controllers then required to make the essence of their arrangement within the meaning of Article 26(1) of Regulation (EU) 2016/679 available on that website | supports |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-12 — SOU 2023:76 Vidareanvändning av hälsodata för vård och klinisk forskning

**Status after round 4:** EXT.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/se-preparatory-works/SOU-2023-76_Vidareanvandning-av-halsodata-del-1.pdf` — SHA-256 `47cf7a249aadfdd36df4115ade3619dd74f16d203bf9d871fedcd8c2f74f725f`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.129; FR l.147, l.205, l.226, l.1101; RO l.258, l.479; RDR-11 | Outer secrecy boundary where research is a separate branch (8.3.1, 15.6; OSL 8 kap. 2 §) | SOU 2023:76 avsnitt 8.3.1, s. 263; 15.6.2, s. 627 | Annan forskning betraktas dock i regel som en självständig verksamhetsgren, vilket innebär att sekretess gäller inom myndigheten mellan sådan forskningsverksamhet och hälso- och sjukvårdsverksamheten. [15.6.2, s. 627:] Utgångspunkten är alltså att sekretess gäller mellan olika verksamhetsgrenar inom en myndighet när de är att betrakta som självständiga i förhållande till varandra (8 kap. 2 § OSL). | supports |
| M l.129 (register) | Avsnitt 15.7 deals with the outer boundary | Innehållsförteckning, chapter 15; cross-reference s. 624 | 15.6.3 Praktiska exempel ................................................. 634 / 16 En ny lag om viss vidareanvändning av personuppgifter för klinisk forskning ...................... 639 [s. 624:] Dessutom finns en yttre sekretessgräns mellan hälso- och sjukvårdsverksamheten och forskningsverksamheten, se avsnitt 15.7. | contradicts — corrected: no avsnitt 15.7; cite 8.3.1 (s. 263–265), 8.3.4 (s. 274) and 15.6–15.6.2 (s. 626–634) |
| M l.129, W-20 | Its proposals have produced no bill; Dir. 2026:99 cites the SOU | — | (not on file. Fetched in the verification 2026-12-10 but not in the evidence set: Dir. 2026:99, data.riksdagen.se HEB199, SHA-256 06b7d2928d3a0e59839d32dc23616b0e4c4070b046d62ca03719f4fc7fc4b837: "(Vidareanvändning av hälsodata för vård och klinisk forskning, SOU 2023:76 s. 954)" … "Uppdraget ska redovisas senast den 30 november 2028"; Riksdagen search record, SHA-256 5f6ffdab3077464c667e9372ff4c037a2cddc82bdcd42fa837ed5d58c91f7796) | supported by texts outside the evidence set — row stays EXT until a human adds them |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-13 — eSam ES2023-06 Utkontraktering – sekretess och dataskydd

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/guidance/esam/eSam-ES2023-06-Vagledning-utkontraktering-sekretess-och-dataskydd.pdf` — SHA-256 `ed342de7fd874e664f6a00c09d0896061a1c7fb37d56241ffb389d64bc0451b9`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.130; FR JF-02 (l.154, l.193, l.1102); RDR-21 pt 3 | Secondary guidance; technical-only test; mixed flows kept apart | Avsnitt 3.2.2, s. 18–19 | (…) ska en tjänsteleverantörs förhållningssätt och befattning med informationsmängden i en utkontraktering alltså vara av teknisk natur och uteslutande för den utkontrakterande myndighetens räkning. (…) Om samma uppgifter hanteras i ett annat informationsflöde behöver dessa flöden enligt eSams uppfattning hållas åtskilda, annars riskerar hela utkontrakteringen att inte anses vara teknisk bearbetning eller teknisk lagring | supports (pinpoint s. 18–19; "enligt eSams uppfattning" noted in the register) |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-14 — Baba A, Smith M, Potter BK, et al. CONSORT-Children and Adolescents

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/trial-reporting-registration/consort-c-2026_checklist.pdf` — SHA-256 `69240c7b03ff723539d437d3c006e91e561dadeefedb4081f1c936d503df2811`
- `auto-2026-12-10/trial-reporting-registration/spirit-c-2026_checklist.pdf` — SHA-256 `bb4da565268bfff8ac8089f23a5dd37514ffb3b074cc149c4ced4c93404fbd33`
- `auto-2026-12-10/trial-reporting-registration/consort-c-2026_equator-guideline-page.html` — SHA-256 `9a8167a3180840058ec81a54220e816766254612ae6fa96fe9b188e01a081cb3`
- `auto-2026-12-10/trial-reporting-registration/spirit-c-2026_equator-guideline-page.html` — SHA-256 `05e7bc909cb5d8501eda7532c58721a05980b2375c44f39b9f0592a5379abbcb`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| RDR-10 pt 5 (l.502) | HarmRecord with ascertainment_source also covers CONSORT-C harms reporting | CONSORT-C item 15.1 (*†); SPIRIT-C 17.1 | 15.1*† Describe whether trial interventions and/or procedures induced fear, pain, distress, or were invasive, and what measures were taken to mitigate this | partially — corrected: 15.1 and 17.1 are additional; handled by a protocol statement or coded category (RDR-10) |
| M l.131; P Q-18; G0 l.308 | SPIRIT-C item 6.1 (data sharing and confidentiality for children) | SPIRIT-C checklist item 6.1 | 6.1 Describe whether individual participant data will be shared with others not directly involved in the trial, and how the child/adolescent’s and/or family’s confidentiality will be respected within the study | supports |
| M l.131; P phase C; RDR-03, -09, -13 pt 10, -14 pt 6, -18 pt 4, -20; G0 l.239, l.760; SP l.114, l.268, V-17 | Apply because 16–17-year-olds are included; reporting for the "adolescent subgroup" | EQUATOR "Provided for"; CONSORT-C items 25.1, 28.1 | Reporting of paediatric randomised controlled trials that involve participants aged 0-19 years … [CONSORT-C 25.1†] Report number of children/adolescents in the trial by prespecified age group(s) … [28.1†] For each primary and secondary outcome, report results for each prespecified age group studied | partially — corrected: scope 0–19 (16–19 here); the whole RCT protocol and report (all locations) |
| RDR-13 Scope direction; P Q-09; SP l.114; G0 l.30; RO l.261; progress l.106 | Option A would have removed the CONSORT-C and SPIRIT-C items | SPIRIT-C EQUATOR "Provided for" | Reporting of paediatric randomised controlled trial protocols involving participants aged 0-19 years. | partially — corrected: they might still have applied to 18–19-year-olds (shared wording updated; progress keeps the dated entry and adds a restated one) |
| M l.131; SP l.84, l.268; G0 l.239 | BMJ 2026;392:e085061 and e085062; checklists on file | CONSORT-C checklist header (SPIRIT-C header e085062) | From: Baba A, Smith M, Potter BK, et al. CONSORT-Children and Adolescents (CONSORT-C) 2026 Extension Statement: Enhancing the Reporting and Impact of Paediatric Randomised Trials. BMJ 2026;392:e085061 | supports (statement articles not saved) |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-15 — TREND statement for non-randomised evaluations of behavioural and public health interventions

**Status after round 4:** EXT.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10b/trial-reporting-registration/trend-2004_equator-guideline-page.html` — SHA-256 `93b45475fa6c7f53c181edf6d6bbd8d59a6fcef6a474894bff05613b77a250df`
- `manual/consort-2025-bmj-2024-081123.pdf` — SHA-256 `728c133de05ffed6fa42974d204be5d0461dcbbbddd237c3aa4c5200933fb07f`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.132, RC-24; P phase C; RDR-18 pt 4 | TREND is the guideline for the non-randomised pilot | EQUATOR record (retrieved 2026-12-10) | TREND Provided for Reporting of intervention evaluation studies using nonrandomized designs … Des Jarlais DC, Lyles C, Crepaz N, Trend Group. Improving the reporting quality of nonrandomized evaluations of behavioral and public health interventions: the TREND statement. Am J Public Health. 2004;94(3):361-366. | supports |
| M l.132; P phase C; RDR-18 pt 4 | The CONSORT pilot extension covers randomised pilots only | CONSORT 2025 ref 42, p. 8 | Eldridge SM, Chan CL, Campbell MJ, et al, PAFS consensus group. CONSORT 2010 statement: extension to randomised pilot and feasibility trials. BMJ 2016;355:i5239. | partially — corrected in the register: supported by the title only; article not on file |
| RDR-03 pt 2 | TREND asks for reporting of intervention changes | EQUATOR record only | Applies to the whole report or to individual sections of the report? Whole report | no primary text for the item — row stays EXT; RDR-03 notes the checklist is not on file |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-16 — CJEU case law on the MDR qualification of products and software: C-329/16 Snitem and Philips France

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/eu/CJEU_C-427-24_Diagramm-Halbach_judgment_2026-07-02_62024CJ0427_EN.xhtml` — SHA-256 `406b66e75b90cad302c2f57938f3cfcab419537eff61ce0a033db3754b3f11b1`
- `auto-2026-12-10b/eu/CJEU_C-329-16_Snitem-Philips_judgment_2017-12-07_62016CJ0329_EN.xhtml` — SHA-256 `229c141476696e5b2d8ea62485524dabeffb6ac4624abfb1c49411849d1a2adc`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| RDR-01; IPS l.8, l.127; SP l.230, l.497, l.521, l.656, V-06; M l.133 | Intended purpose important but not the only element (22); objective functions (28) | Paras 22 and 28 | the intended purpose of a device, as formulated by its manufacturer, constitutes an important element of the definition of the concept of a ‘medical device’, even if it is not the only element … account must be taken not only of the data supplied by the manufacturer of the product, but also of whether or not that product objectively performs functions listed under Article 2(1) | supports |
| RDR-01; IPS l.127; SP l.230; M l.133 | Use in a medical context is not enough (44) | Para 44 (restating C-329/16 para 24) | The Court therefore held that the EU legislature made unequivocally clear that, in order for software to fall within the scope of Directive 93/42, it is not sufficient that it be used in a medical context; it is also necessary that the intended purpose, defined by the manufacturer, is specifically medical | supports |
| RDR-02; IPS l.8, l.127; SP l.230, l.521; M l.133 | Software solely archiving, collecting and transmitting data is not a device (45, restating Snitem) | Paras 45–46; C-329/16 para 26 | the concept of a medical device cannot be regarded as including software that, while intended for use in a medical context, has the sole purpose of archiving, collecting and transmitting data, like patient medical data storage software … (judgment of 7 December 2017, Snitem and Philips France, C‑329/16, EU:C:2017:947, paragraph 26). | supports (C-329/16 interprets Directive 93/42/EEC; ECLI of C-427/24 not in the saved text, marked as reported) |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-17 — CJEU case law on special-category data revealed indirectly: C-184/20 OT

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/eu/CJEU_C-184-20_OT_judgment_2022-08-01_62020CJ0184_EN.xhtml` — SHA-256 `06d96ee0f13fa8e578fc8543ab4b00e37af2c3c4490e86a9bc3f78776f1afbbc`
- `auto-2026-12-10b/eu/CJEU_C-21-23_Lindenapotheke_judgment_2024-10-04_62023CJ0021_EN.xhtml` — SHA-256 `ceaa80f6522272de3f18118dabcb42c43ad818f55aac32104f46d706e7b53bfc`
- `auto-2026-12-10b/eu/CJEU_C-474-24_NADA-Austria_judgment_2026-07-14_62024CJ0474_EN.html` — SHA-256 `a68d5f60b9e3714e9529afa714c4ae11ed98c1fdd3182ca4d55ec1465fadd791`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.134 | Health data by collation or deduction (C-474/24 paras 59–60; C-184/20 operative point 2); bare fact not covered | C-474/24 paras 60, 73 (provisional text); C-184/20 paras 123–127 | in order for personal data to be classified as ‘data concerning health’ … it is sufficient that they are capable of revealing information about the health status of the data subject by means of an intellectual operation involving collation or deduction … [para 73] is not covered, in principle, by the concept of ‘data concerning health’ | partially — corrected: C-184/20 operative point 2 concerns sexual orientation; health reasoning paras 123–127; bare-fact rule pinned to para 73 and operative point 2 (register) |
| RDR-12 pt 2; FR l.66, l.318, l.351, l.1103; RO l.340, l.486; SD l.145, l.246; GA l.47; G0 l.761; P WP19-T06 | Prospect data may indirectly reveal health; treated as possible Art. 9 data | C-21/23 para 83; C-474/24 para 60; C-184/20 para 127 | Therefore, in order for personal data to be classified as data concerning health, within the meaning of Article 8(1) of Directive 95/46 and Article 9(1) of the GDPR, it is sufficient that they are capable of revealing information about the health status of the data subject by means of an intellectual operation involving collation or deduction | supports |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-18 — CJEU C-413/23 P EDPS v SRB

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/eu/CJEU_C-413-23P_EDPS-v-SRB_judgment_2025-09-04_62023CJ0413_EN.xhtml` — SHA-256 `fb8d9f9a37060553f244bd00bf8e5a6bc59a436a4beeefb068960ca451a2642f`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.135 | Not personal for a recipient unable to re-identify; personal for the key holder; recipients judged at collection; remand pending | Paras 76, 84–86, 111; operative points 1–2 | pseudonymised data must not be regarded as constituting, in all cases and for every person, personal data for the purposes of the application of Regulation 2018/1725 … [para 111] the identifiable nature of the data subject must be assessed at the time of collection of the data and from the point of view of the controller. | partially — corrected: the judgment interprets Regulation 2018/1725 (analogy to the GDPR); key-holder point pinned to para 76 (not 84) (register) |
| RDR-12, RDR-18 pt 6; SD l.170, l.246; P WP19-T07 | Exports stay personal data for the controller; notices name recipients | Paras 76, 84, 111 | as is usually the case for controllers who have pseudonymised data, the SRB does … have additional information enabling the comments transmitted to Deloitte to be attributed to the data subject … those data are personal data both for those persons and, indirectly, for the controller. | supports |
| M W-18, l.135 | Referred back to the General Court (T-557/20) | Operative points 1–2 | 1. Sets aside the judgment of the General Court of the European Union of 26 April 2023, SRB v EDPS (T‑557/20, EU:T:2023:219); 2. Refers Case T‑557/20 back to the General Court of the European Union; | supports |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-19 — EDPB Guidelines 01/2025 on pseudonymisation

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/guidance/edpb/EDPB-Guidelines-01-2025-pseudonymisation_v1-consultation_2025-01-16.pdf` — SHA-256 `db1b9931b3403fab8bab846cb5868df776c415589ad925477117bc6b062bd085`
- `auto-2026-12-10/guidance/edpb/EDPB-Guidelines-02-2026-anonymisation_v1-consultation_2026-07.pdf` — SHA-256 `75c68c5551e5acd8bc4702076602da7d63e7170bb3e7916e232c40529ea955b1`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| RDR-15 (l.709); P RSK-19 | Ciphertext stays personal data until the last copy of the wrapped key expires | 01/2025 para 22; 02/2026 para 91 | Even if all additional information retained by the pseudonymising controller has been erased, the pseudonymised data becomes anonymous only if the conditions for anonymity are met. / 02/2026: encryption is, by its very nature, intended to be reversible and differs from anonymisation. It is, therefore, important to assess if entities with access to the data could still decrypt it with means reasonably likely to be used, even if they do not currently have the decryption key | partially — corrected: "at least while any copy exists", anonymous afterwards only if the conditions are met (RDR-15, RSK-19) |
| RDR-18; FR l.320, l.350, l.586, l.608, l.1104; P WP19-T06 | Encryption is not anonymisation | 02/2026 paras 20, 91 | An individual is “indirectly” identifiable from a particular entity’s perspective if, through means reasonably likely to be used, that entity could identify the individual by: (…) applying methods (such as decryption of encrypted parts of the data) that are controlled by other parties (…) / 91: encryption is, by its very nature, intended to be reversible and differs from anonymisation. | supports |
| RDR-22 pt 2; M W-04 | Never "anonymous" without the EDPB criteria; n<5 suppression alone is not the test | 02/2026 §3.4, para 52; cover | This sub-section sets out the three criteria: No Record Isolation, No Linkage and No Inference (…) If all three of the criteria are met, the information may be regarded as anonymous. | supports |
| M l.136 | Paras 10, 20 and 91: reversible encryption; three criteria; anonymity may differ between entities | 02/2026 paras 6–7, 10, 46, 52, 91 | 7: anonymisation can be done in a way that the data is anonymous for everyone, or in a way that is only anonymous for particular entities / 10: these guidelines refer to the concept of “anonymisation” broadly, as any processing which successfully produces anonymous data under the GDPR, whether or not the original data is deleted / 46: three broad criteria: No Record Isolation, No Linkage and No Inference | partially — corrected: paras 6–7, 20, 46, 52, 91 (para 10 is about the broad notion) (register) |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-20 — Communication from the Commission – Guidelines on measures to ensure a high level of privacy, safety and se…

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10b/guidance/ec/EC-Guidelines-DSA-Art28-4-protection-of-minors_C-2025-5519_52025XC05519_EN.xhtml` — SHA-256 `447cc28fd6dfe4572eab9636e1b2be00292b37f8522d4cbe69e9ba36854febe6`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.137; RDR-12 (l.583); FR JF-10 (l.463, l.492, l.1105) | Para 69: platforms keep minors away from "health-linked marketing" | C/2025/5519, para 69(b) and (g) | (b) Ensure that minors are not exposed to harmful, unethical and unlawful advertising. This may entail, for example considering the appropriateness of advertising campaigns for different age groups (…) (g) Ensure that minors are not exposed to marketing and communication of products or services that can have an adverse impact on their privacy, safety and security, (…) including those associated with negative impacts on their physical and mental health | partially — corrected: 69(b) and (g) stated as non-binding measures; "C(2025) 6826" replaced by C/2025/5519 (not in the OJ text) (register, RDR-12, FR) |
| G0 l.762 | Ad sources support "minderåriga utanför betald annonsering" | Para 69 (chapeau) | the Commission considers that providers of online platforms accessible to minors should adopt the following measures to ensure a high level of privacy, safety, and security of minors, on their service for the purposes Article 28(1) of Regulation (EU) 2022/2065 | partially — corrected: keeping minors out of paid ads is the plan's own choice (RDR-12 pt 1) (G0) |
| P Q-16; M W-07 | Art. 26(3), 28(2) and the Commission guidance bound ad buying | Para 69 (chapeau) | In line with, and without prejudice to, the existing horizontal legal framework (…) and the more specific rules in Regulation (EU) 2022/2065 on advertising (Articles 26, 28(2) and 39) and dark patterns (Article 25), the Commission considers that providers of online platforms accessible to minors should adopt the following measures | supports |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-21 — EDPB Guidelines 3/2025 on the interplay between the DSA and the GDPR

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/guidance/edpb/EDPB-Guidelines-3-2025-interplay-DSA-GDPR_v2-final_2026-09-17.pdf` — SHA-256 `a9ec7227f142742a5baa2b7328326373516e5bc19b06f8d40b94ce727eca8022`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| RDR-12 (l.583); FR JF-10; P Q-16 | Art. 26(3) covers inferred data and profiling by anyone, even with a basis and a derogation (paras 77–78) | Paras 74, 77 (Example 2), 78; v2.0 adopted 2026-09-17 | the DSA prohibits the presentation of any advertising based on profiling using such special categories of personal data by providers of online platforms to recipients of the service, regardless of whether this profiling is carried out by providers of online platforms or by others. (…) prohibited by the DSA even in situations where (…) an appropriate legal basis under Article 6(1) GDPR and an appropriate derogation under Article 9(2) GDPR | supports |
| M l.138 | Paras 77–78 cover inferred data; the advertiser needs its own GDPR analysis | Para 74, para 78 | In particular, it may include data derived or inferred from profiling activity[99] or indirect disclosure of such data. (…) 78 These special rules laid down by the DSA complement the rules laid down in Article 9(2) GDPR and Article 22(4) GDPR when they apply. | partially — corrected: inferred data at para 74 and Example 2; the advertiser point marked as the plan's inference (register) |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-22 — European Commission Guidelines on the TTPA, C/2025/5514

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10b/guidance/ec/EC-Guidelines-TTPA_C-2025-5514_52025XC05514_EN.xhtml` — SHA-256 `f3d06e537a421b184cb284b5e9c0e13338d2b0e3000e92783ee236eb0c6618e2`
- `auto-2026-12-10b/guidance/imy/IMY-Vagledning-om-riktad-politisk-onlinereklam_2026-03-16.pdf` — SHA-256 `f0db98928b543a32937884fca90958f76ebe4983c747fbf9638c976de84b83b1`
- `auto-2026-12-10b/guidance/imy/IMY-publikation-vagledning-om-riktad-politisk-onlinereklam-page.html` — SHA-256 `94f959bc281b769114c869d4dd0cb9fcc0c1ea4180e3b5937f4b0b95e80fb0db`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| RDR-12 (l.589); M l.139; P Q-16; FR l.472, l.491, l.1107 | A factual research-recruitment ad very likely not political advertising (examples 20–24, 44, 46) | §2.1 examples 20–24; §2.2 examples 44, 46 | 44. A public information campaign to support prevention in health is unlikely to be liable and designed to influence an electoral or regulatory processes, and would not constitute political advertising. (…) 46. A campaign launched by a charity organisation to raise funds for cancer research is unlikely to be liable and designed to influence the outcome of an electoral, legislative or regulatory process | supports (reasoning by analogy; noted in the register) |
| M l.139 | Mediemyndigheten competent; IMY handles Art. 18–19 | IMY publication page; vägledning dnr IMY-2026-2792, §3.4 | IMY är behörig tillsynsmyndighet för förordningens bestämmelser om riktad politisk onlinereklam (artikel 18–19). (…) För övriga delar i EU-förordningen har Mediemyndigheten huvudansvaret. | supports |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-23 — Manual on borderline and classification for medical devices under Regulation

**Status after round 4:** PRIM.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `auto-2026-12-10/guidance/mdcg-ec/EC-Manual-borderline-classification-MDR-IVDR_v5_2026-04.pdf` — SHA-256 `bbd84361e46646bd49cfb1692d2dda8d09190de9f1186902bbec401ef0a907ef`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M l.140; RDR-08 (l.419); SP §4.6 (l.463) | A score calculator is an action on data beyond simple search "and so MDSW" | §1.1.9.2 Outcome, pp. 16–17 | Calculation of a score according to a specific formula or an complex algorithm as mentioned in both examples is an action on data beyond the use of simple search as referenced in qualification decision step 3 of MDCG 2019-11 (…). Also, the calculation is for the benefit of individual patients (…) The presented device meets the definition of a medical device as it is intended by the manufacturer to be used for medical purposes | partially — corrected: the device conclusion rests on steps 3 and 4 and the medical purpose (RDR-08, SP, register) |
| IPS F-16; SP l.84, V-16; progress l.108 | The manual on file is v5 (April 2026); calculator counter-case | Cover; §1.1.9.2 Outcome | Manual on borderline and classification for medical devices under Regulation (EU) 2017/745 on medical devices and Regulation (EU) 2017/746 on in vitro diagnostic medical devices Version 5 – April 2026 / Calculation of a score according to a specific formula (…) is an action on data beyond the use of simple search as referenced in qualification decision step 3 of MDCG 2019-11 | supports |
| M l.140; SP l.463, V-16 | An information-exchange app is communication | §1.1.9.1 Outcome, pp. 15–16 | The application transmits and exchanges data and information between partners. On this basis alone, the software would not perform an action on data other than communication, as per in MDCG 2019-11. | supports |
| M l.140 (title); IPS l.8, l.100; RDR-08; SP l.84, l.463, l.776 | "European Commission" manual / "Kommissionens manual" | Cover, preliminary note | The views expressed in this document represent the agreements reached by the competent authorities of the Member State members of the Borderline and Classification Working Group, a subgroup of the Medical Device Coordination Group. (…) The Manual is not a European Commission document, and it cannot be regarded as reflecting the official position of the European Commission. | partially — corrected: attributed to the MDCG working group in every location; SP history row l.796 left as recorded, with a new row |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-24 — KI Guidelines for research documentation and data management (1-20/2021)

**Status:** EXT. The English translation is on file, but the Swedish version, which prevails, is not. KI's document management plan and list of approved systems, which the guidelines point to, are not on file. No plan document cites the row yet; the KI re-base (owner direction 2026-12-11) will.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `manual/ki-riktlinjer-forskningsdokumentation-datahantering-dnr-1-20-2021-en.pdf` — SHA-256 `16bd3db98879a9814c5af2f95b0795ba7273dd2319653f9f45df536d72ec8224`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M SRC-GUIDE-24 | KI is responsible for research data even when funding is external | §3, p. 3 | KI is responsible for the processing of the research data that researchers at KI collect, the data that is generated and all associated documentation within a research project, even if the project funding is external. | Located (English translation) |
| M SRC-GUIDE-24 | The head of department has the ultimate responsibility | §3, p. 3 | At each department, the head of department has the ultimate responsibility for ensuring that the research, which includes documentation, data management, data storage, publication and archiving, takes place in accordance with current regulations. | Located (English translation) |
| M SRC-GUIDE-24 | Processing of personal data is notified to KI's DPO | §4.1, p. 4 | Research projects that collect and process personal data must comply with the requirements of the General Data Protection Regulation (GDPR) and be notified to KI's data protection officer via a web form (registeranmalan.ki.se). | Located (English translation) |
| M SRC-GUIDE-24 | Data stored only in approved systems | §6.2, p. 6 | It is important to use approved systems to store data. A current list of approved systems can be found on the employee portal. | Located; the list itself is not on file |
| M SRC-GUIDE-24 | Original data kept at least ten years; what is kept follows KI's document management plan | §6.2, p. 7 | Original data from the implementation of the research project must be saved for at least ten years or longer after publication or completion of the project. | Located; the document management plan is not on file |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-25 — SND Checklist for Data Management Plans, version 13

**Status:** EXT. The checklist is on file, but no plan document cites it yet. Whether KI's web-based DMP system follows it is not on file.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `manual/snd-checklist-data-management-plans-v13-2026-05-13.pdf` — SHA-256 `08c790fa4aabb0aff2e4c075c03e0fbfb86e129639198ce262ea0effaf2ed877`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M SRC-GUIDE-25 | Version 13, 2026-05-13, CC BY 4.0 | p. 3 | Date: 2026-05-13 Version: 13 Creative Commons Attribution 4.0 International (CC-BY 4.0) | Located |
| M SRC-GUIDE-25 | Section 1.4 names the research principal | §1.4, p. 6 | Who or what organization is responsible for the research, and for making sure that an application for ethical review is submitted. | Located |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

### SRC-GUIDE-26 — KI Data protection policy (Staff Portal page)

**Status:** EXT. A web print of the English page is on file. The Swedish page and the KI instructions it links to (impact assessments, information to the data subject, registration form) are not on file, and no plan document cites the row yet.

**Primary texts** (relative to `docs/evidence/primary-sources/`):

- `manual/ki-staff-portal-gdpr-data-protection-policy-page-updated-2026-09-04.pdf` — SHA-256 `6e783fb656024ec0a9c1cd11d8b074b0a5367be379fd90bd356c58e2e1e3eb33`

| Location | What the plan says | Pinpoint | Verbatim quote | Check result |
|---|---|---|---|---|
| M SRC-GUIDE-26 | KI is controller for processing within its business, research participants included | p. 1, introduction and "Why we process your personal data" | Karolinska Institutet, 202100-2973, (KI) is the controller for the processing of personal data that takes place within Karolinska Institute business. | Located (web print) |
| M SRC-GUIDE-26 | Research personal data are kept after completion under the Archive Act | p. 1, "How long do we keep your personal data at Karolinska Institutet?" | Within research projects at Karolinska Institutet, personal data are saved after the completion of research projects in order to comply with the Archive Act and ensure the quality of research. | Located (web print) |
| M SRC-GUIDE-26 | Data-subject requests go to KI's registrar | p. 2, "Your rights as data subject" | please contact KI through e-mail to registrator@ki.se or a letter to KI's Registrar, Karolinska Institutet, 171 77 Stockholm. | Located (web print) |

Verified by (name, role): ______ Date: ______ Result: VER / corrections needed

## 5. History

| Date | Version | Change |
|---|---|---|
| 2026-12-10 | 0.1 | First version, prepared by Claude Code in citation check round 4 from the primary texts in `docs/evidence/primary-sources/` (`manual/`, `auto-2026-12-10/` and `auto-2026-12-10b/`): one section per SRC-LAW and SRC-GUIDE row, with files, SHA-256, located citations, verbatim quotes and check results; blank sign-off fields. No source verified by a human |
| 2026-12-10 | 0.2 | SRC-GUIDE-06 section rewritten against the CONSORT-EHEALTH article (PMC print, 26 pages) and the V1.6.1 checklist (13 pages) that the owner supplied on 2026-12-10 (`manual/`, commit bb23376; SHA-256 rechecked): one row per cited claim with its locations, PDF page, verbatim quote and result; §3 status EXT → PRIM; the SRC-GUIDE-05 item 20a row also names REQ-DAT-004. Sign-off fields left blank; no source verified by a human |
| 2026-12-10 | 0.3 | GDPR section: rows for Art. 5(2), 25(1), 5(1)(e), 17(3)(b) and 89(1), cited by the design basis method v0.2, quoted from the on-file text; Art. 38(6) row also cites the method. No status changed. Binds to matrix v0.8. |
| 2026-12-11 | 0.4 | Sections for SRC-GUIDE-24 (KI guidelines for research documentation and data management, 1-20/2021, English translation) and SRC-GUIDE-25 (SND checklist for data management plans, v13), supplied by the owner on 2026-12-11; both EXT. Binds to matrix v0.9. |
| 2026-12-11 | 0.5 | Section for SRC-GUIDE-26 (KI data protection policy, staff portal page), supplied by the owner on 2026-12-11; EXT. Binds to matrix v0.10. |
