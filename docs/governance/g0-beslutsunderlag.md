# G0-beslutsunderlag — roller och regulatorisk start (mål 2027-01-31)

**Titel:** G0-beslutsunderlag — roller och regulatorisk start (mål 2027-01-31)
**Version:** 0.11 (UTKAST)
**Datum:** 2026-12-12
**Status:** utkast — ej godkänt
**Ägare/undertecknare:** Underlaget hålls aktuellt av ägaren, dvs. studiesystemets utvecklare, med Claude Code som skrivhjälp. Det undertecknas inte i sig. Besluten fattas vid G0-mötet [ATT FYLLA I: GB-01] av forskningshuvudmannen, Karolinska Institutet (KI; ägarens inriktning 2026-12-11, som KI bekräftar skriftligt vid G0), genom behörig företrädare [ATT FYLLA I: GB-03, GB-05], PI Martin Kraepelien och Klara Psykiatri AB (antaget, Q-03) [ATT FYLLA I: GB-08]. Dataskyddsombudet konsulteras [ATT FYLLA I: GB-06]. Varje beslut förs in i det dokument som anges vid punkten.
**Hör till:** Afa Dnr 20260248
**Spårbarhet:** RDR-01, RDR-02, RDR-08, RDR-10, RDR-11, RDR-12, RDR-13, RDR-14, RDR-15, RDR-16, RDR-17, RDR-18, RDR-19, RDR-20, RDR-21, RDR-22 · REQ-GOV-001, REQ-GOV-002, REQ-GOV-003, REQ-GOV-007, REQ-GOV-009, REQ-GOV-010, REQ-GOV-012, REQ-DOC-004, REQ-DOC-005, REQ-OPS-010, REQ-SEC-005, REQ-SEC-008, REQ-SAF-009, REQ-ACC-002, REQ-ELG-002, REQ-RND-008, REQ-STU-002, REQ-STU-003, REQ-DAT-010, REQ-DAT-014, REQ-DAT-015, REQ-DAT-016, REQ-DOC-009, REQ-OPS-013 · Q-01 … Q-41 (samtliga) · JF-01 … JF-23 · SRC-APP-01, SRC-APP-07, SRC-APP-08, SRC-APP-11, SRC-APP-16, SRC-APP-17, SRC-APP-21, SRC-APP-22, SRC-APP-23, SRC-APP-24, SRC-APP-25, SRC-APP-27, SRC-LAW-01, SRC-LAW-02, SRC-LAW-05, SRC-LAW-06, SRC-LAW-07, SRC-LAW-08, SRC-LAW-13, SRC-LAW-14, SRC-LAW-15, SRC-LAW-16, SRC-LAW-17, SRC-LAW-03, SRC-LAW-11, SRC-LAW-12, SRC-LAW-20, SRC-LAW-22, SRC-LAW-23, SRC-LAW-24, SRC-LAW-25, SRC-LAW-26, SRC-LAW-28, SRC-LAW-29, SRC-LAW-31, SRC-LAW-32, SRC-GUIDE-02, SRC-GUIDE-03, SRC-GUIDE-05, SRC-GUIDE-07, SRC-GUIDE-08, SRC-GUIDE-14, SRC-GUIDE-17, SRC-GUIDE-20, SRC-GUIDE-21, SRC-GUIDE-22, SRC-GUIDE-24, SRC-GUIDE-26, SRC-GUIDE-27, SRC-GUIDE-28, SRC-GUIDE-29, SRC-GUIDE-30, SRC-GUIDE-31 · RC-13, RC-14, RC-18, RC-19, RC-23, RC-25, RC-26, RC-27 · RSK-01, RSK-02, RSK-08, RSK-09, RSK-10, RSK-15, RSK-16, RSK-17, RSK-20 · W-01, W-07, W-08, W-09, W-13, W-14 · BL-10, BL-39, BL-40 · genomförandeplanen §3, §6 (inkl. M-DPIA), §9, §11, §14 fas A, §15 · `claude-code-playbook.md` §8 · `adr/2026-12-10-study-system-architecture.md` (kill-kriterier)

> **Läsanvisning.** Ett samlat underlag för de personer som måste agera före G0. Punkterna är grupperade efter vem som svarar. Varje punkt anger *vad*, *vem*, planens *standardantagande*, *vad som händer om det dröjer* och *varför det kräver en människa*. Rutorna bockas av vid G0-mötet; checklistan i §8 är den korta versionen. Fält `[ATT FYLLA I: GB-nn]` listas i sista avsnittet. Påståenden om lag markerade "(EXT — verifieras mot primärkälla)" bygger på sekundärkällor från planeringen 2026-12-09. Påståenden markerade "primärtext finns i evidence; EXT tills en namngiven person verifierat" bygger på primärtexter som sparades 2026-12-10 men som ingen namngiven person ännu har kontrollerat.

---

## 1. Läget 2026-12-12

- **Grindar.** Ingen grind är passerad (`docs/gates.json`: `"passed": []`). G0:s mål är 2027-01-31.
- **MDR-status.** `docs/regulatory/rdr-01-status.json` har värdet `none`. Sponsorn har inte tagit ställning.
- **RDR.** RDR-01 … RDR-22 har alla status `proposed`. Ingen är godkänd, och godkännandetabellen är tom.
- **Källor.** Ingen rättslig källa är verifierad av en namngiven person (traceability-matrix §2). Primärtexter och konsoliderade texter sparades 2026-12-10 och 2026-12-11 i `evidence/primary-sources/`, bland annat SFS 2026:1229, Riksarkivets föreskrifter (SRC-LAW-25) och KI:s styrdokument (nedan). Region Stockholms arkivregler (BG-plan Forskningsverksamhet 3.0, ARK 2026/112, ARK 2026/92 och RS 2019-0549) finns kvar i evidence men gäller inte, eftersom KI är forskningshuvudman. Enligt REQ-DOC-005 kan ingen grind passeras medan den vilar på en bärande källa som ingen namngiven person har kontrollerat: en källa som grindens undertecknade eller inlämnade dokument, en deltagartext eller en spärr i koden vilar på, eller som en post i registret för designunderlag som grinden vilar på citerar. Övriga källor är planeringsläsningar och hindrar ingen grind (planen §6; förenkling 2).
- **Forskningshuvudman.** Ägarens inriktning 2026-12-11 är "Karolinska Institutet is forskningshuvudman". Den är planens grund från och med nu och ersätter arbetsantagandet Region Stockholm/SLSO i Q-02. KI besvarar Q-02 och bekräftar inriktningen skriftligt vid G0, genom sin behöriga företrädare, i roll-PM:et (P-01, P-02). Region Stockholm, Centrum för psykiatriforskning, är fortfarande medelsförvaltare enligt ansökan (s. 3). Öppna frågor för KI:s behöriga företrädare och PI är vem som betalar och avtalar med Klara Psykiatri och driften, vem som undertecknar biträdesavtalet och avtalet med 46elks, om KI:s intyg om ansvarsfördelning eller ett annat avtal med regionen behövs, och om Afa ska informeras (Q-03, Q-22, Q-25; JF-13, JF-15). Underlaget avgör inte dessa frågor. Rekommenderad standard (JF-15): KI undertecknar biträdesavtalet som PUA, PI ordnar betalningen genom medelsförvaltaren tillsammans med regionen, och biträdet tecknar avtalet med 46elks (vid ett biträdesavtal med vidareförda villkor enligt art. 28.4 och KI:s skriftliga förhandsgodkännande), om inte KI:s behöriga företrädare väljer att teckna det själv; KI:s behöriga företrädare och PI avgör. När KI har tagit emot studiehandlingar får KI avhända sig dem bara i de fall som arkivlagen 12 § anger (SRC-LAW-05). KI:s skriftliga bekräftelse behövs därför innan den första studiehandlingen finns, även fokusgruppens material. Handlingar som först uppkommer hos en myndighet inom Region Stockholm skulle kunna lämnas till KI bara med stöd av lag eller ett särskilt beslut av regionfullmäktige (arkivlagen 15 §).
- **KI:s källor i underlaget** (inlagda 2026-12-11; status EXT tills en namngiven person verifierat):
  - KI:s dokumenthanteringsplan v1.11 (Dnr 1-1132/2024; forskning är process 4.4) med blanketten "Bevarande eller gallring av forskningsdata" och KI:s sidor om arkivering och diarieföring av forskningshandlingar (SRC-LAW-29);
  - KI:s riktlinjer för forskningsdokumentation och datahantering, Dnr 1-20/2021, nu även i den svenska originalversionen (SRC-GUIDE-24);
  - KI:s dataskyddspolicy och anvisningar om konsekvensbedömning avseende dataskydd (Dnr 1-282/2022), information till den registrerade och registeranmälan (SRC-GUIDE-26, SRC-GUIDE-27);
  - KI:s informationssäkerhetspolicy (Dnr 1-227/2021), anvisningar om informationssäkerhet (Dnr 1-143/2025), sidan "Lagra och dela filer" om KI:s vanligaste lagringsformer och sidan "Servrar och lagring", IT-avdelningens tjänstekatalog för servrar och lagring, som PU-02 hänvisar till (SRC-GUIDE-28);
  - 46elks publika villkor och dokumentation (SRC-GUIDE-29). Bolaget anger att det som teleoperatör är personuppgiftsansvarigt; det publicerar inget biträdesavtal, men ett undertecknat biträdesavtal kan lämnas på begäran, om kunden är rättsligt skyldig att ha ett. Rollen avgörs av KI:s behöriga företrädare (PU-03; RDR-21 p. 2);
  - Kammarkollegiets villkor för Särskilt personskadeskydd 2025 (SRC-GUIDE-30) och Afas sidor för anslagsmottagare (SRC-GUIDE-31).

  KI:s bevarandestrategi och Riksarkivets instruktion vid överlämnande finns inte i underlaget.
- **Afas avtal och villkor samt Klaras intyg** (inlagda 2026-12-11; INT): avtalet med Afa och Afas generella villkor (SRC-APP-28, SRC-APP-29) och Klaras intyg om samarbete (SRC-APP-27), i `evidence/source-documents/`. Ett eventuellt separat beslutsbrev finns inte i underlaget (J-12).
- **G0-utkast som finns:**
  - `governance/roller-och-dataflöden.md` v0.10 (roll- och dataflödes-PM; fält P-nn);
  - `governance/frågor-till-juridisk-bedömning.md` v0.9 (frågor JF-01 … JF-23; fält J-nn);
  - `regulatory/sponsor-mdr-kvalificering-mall.md` v0.6 (disposition på cirka 4–6 sidor; fält MK-nn, beslut D-nn);
  - `system-description/v1.0-utkast.md` v0.7 (utkast till systembeskrivning för pilotansökan; fält SB-nn);
  - `correspondence/utkast-2026-12-10.md` v0.7 (brevutkast A–F; fält K-nn);
  - `governance/frågor-till-KI-arkivansvarig.md` v0.3 (frågelistan till KI:s arkivansvarig; WP19-T15; PU-08);
  - `governance/samrådsunderlag-regionarkivet.md`, `governance/gallringsframställan.md` och `governance/informationsredovisning-underlag.md` (arkivutkast för en forskningshuvudman inom Region Stockholm; ej tillämpliga eftersom KI är forskningshuvudman, och behålls som arkivexemplar; raderna A–N i gallringsframställan används bara som förslag till KI:s beslut);
  - `intended-purpose-statement.md` v0.7 (studiesystemets avsiktsförklaring);
  - `regulatory/design-basis-method.md` v0.8 och `regulatory/design-basis-register.md` v0.7 (metoden och registret för designunderlag; registret har 27 föreslagna poster, och ingen är bekräftad; PU-13).
- **Arkitektur.** Ägaren beslutade 2026-12-10 att studien körs i ett nytt, separat studiesystem som återanvänder komponenter från journalsystem. Journalsystem och Egenvård ingår inte i studiens dataflöden. PI:s kvittens väntar (ADR, status; RDR-22).
- **Åldersspann.** Åldersspann (ägarens inriktning 2026-12-10): planen utgår från det godkända spannet 16–25 år, med 16–17-åringar (alternativ C). Detta är ägarens inriktning och ska bekräftas av PI för forskningshuvudmannens räkning vid G0; det är inte ett godkännande från PI eller sponsorn. Alternativ som övervägdes: A, 18–25 år i både piloten och RCT:n; B, 18–25 år i piloten och beslut vid G4; C, 16–25 år enligt den godkända ansökan. Alternativ A hade tagit bort mognadsbedömningen, ungdomstexterna, en eventuell väg via vårdnadshavare och skyldigheten att göra orosanmälan för deltagare under 18 år; CONSORT-C och SPIRIT-C (tillämpningsområde 0–19 år) hade fortfarande kunnat gälla för 18–19-åringar, vilket PI avgör utifrån artiklarna (SRC-GUIDE-14, EXT); men det hade avvikit från den godkända ansökan (SRC-APP-10) och smalnat av målgruppen.
- **Omvärldsbevakning.** Omvärldsbevakningen 2026-12-10 ledde till rättelser i planen och i G0-utkasten, bland annat om OSL 10 kap. 2 a §, dataskyddslagen 4 kap. 3 §, cybersäkerhetslagen och HSLF-FS 2016:40 i lydelse enligt HSLF-FS 2025:57. Bevakningslistan finns i `traceability-matrix.md` §2.4 (W-01 … W-31). Efter förenkling 5 omprövas bara de aktiva raderna (W-01 tillsammans med W-29, W-03, W-08, W-12 tillsammans med W-23, W-14, W-22 och W-31) och, så länge deras villkor gäller, de villkorade (W-07 och W-17 om betalda annonser används, Q-16; W-16 bara om RDR-21 p. 1 mildras). Övriga rader är strukna men behåller sina ID:n.
- **Byggläge.** WP00 (styrning och spårbarhet) är i stort sett klar. Ingen studiefunktion är byggd, och inga deltagardata finns.

## 2. Kritisk väg

**Roller → MDR-PM → systembeskrivning → pilotansökan senast 2027-03-31.**

Rollerna kommer först. Forskningshuvudmannen, KI enligt ägarens inriktning 2026-12-11, ansöker hos Etikprövningsmyndigheten, undertecknar MDR-PM:et som sponsor och beställer rättsutlåtandena. Som personuppgiftsansvarig (PUA) väljer KI också biträde och driftleverantör och godkänner studiesystemet som lagring för forskningsdata (FH-01, FH-02, PU-01, PU-02, KP-01). Därefter kommer MDR-PM:et. Dispositionen godtas och utkastet fylls i vid G0. Sponsorns preliminära ståndpunkt ska vara undertecknad senast G1, 2027-02-15 (planen §4 p. 2 och §6; RDR-01; REQ-GOV-007; GB-18). Det slutliga PM:et med påståendekontroll ska vara undertecknat före G2. Slutsatsen MDSW är ett stoppvillkor (RC-27). Systembeskrivning v1.0 kan godkännas och taggas först när tre saker finns: PM:ets slutsats, PI:s G2-beslut (Q-05, Q-06, Q-07, Q-09, Q-10, Q-12, Q-15, Q-18, Q-19, Q-25, Q-29, Q-40) och verifierade källor. Den bifogas pilotens etikansökan, som lämnas in senast 2027-03-31 (G2).

En teknisk kedja löper parallellt och når samma datum. Driftleverantören ska vara vald vid G0, så att staging kan vara uppe 2027-03-15 (WP05). Klaras besked 2027-01-31 avgör programspråket innan WP02 startar. Spiken ska vara grön 2027-02-19, och den gyllene vägen (M1) ska vara grön 2027-03-31: de 28 utskicken över ett sommartidsbyte i CI-simuleringen och resten av vägen i staging (ÄG-06). Mellan G0 och G2 ligger två månader. En försening i rollerna förskjuter därför MDR-PM:et, systembeskrivningen och pilotansökan i samma takt. Etikprövningsmyndighetens handläggningstid är inte verifierad (planen §6). Pilotstarten i fönstret 2027-08-16 – 2027-09-01 (G3, inte juli) förutsätter alltså att G2 hålls.

| Datum | Vad | Källa | Punkt |
|---|---|---|---|
| 2027-01-01 | Projektstart | Ansökan s. 1 | — |
| 2027-01-15 | WP00 klart (styrning, spårbarhet) | Planen §11 | ÄG-04 |
| 2027-01-31 | **G0.** KI:s skriftliga bekräftelse som forskningshuvudman och PUA i roll-PM:et, med KI:s godkännande av studiesystemet som lagring för forskningsdata. Klaras besked om förvaltare, ersättare och TypeScript (kill-kriterium). WP01 klart. Frågelistan skickad till KI:s arkivansvarig. PI bekräftar åldersspannet. | Planen §6, §11; ADR | §3, FH-01, PU-02, KP-02, PU-08, FH-14 |
| 2027-02-15 | **G1** teknisk grund. Sponsorns preliminära MDR-ståndpunkt undertecknad och statusfilen satt av en människa (G1-kriterium). | Planen §6; RDR-01; REQ-GOV-007 | ÄG-04, FH-06 |
| 2027-02-19 | Spiken för databas och utskick (kill-kriterium) | ADR; WP02, WP03 | ÄG-05 |
| 2027-03-15 | Staging i drift | Planen WP05 | PU-03, KP-03, KP-04 |
| 2027-03-31 | **G2** pilotens etikansökan. **M1** gyllene vägen grön i CI-simuleringen och i staging (kill-kriterium). | Planen §6, §11; ADR | FH-11 … FH-22, PU-07, PU-12, ÄG-06 |
| 2027-05-10 | **M-DPIA.** KI:s DPIA, gjord enligt KI:s anvisningar för konsekvensbedömning (Dnr 1-282/2022; SRC-GUIDE-27), har en slutsats om huruvida hög kvarstående risk finns, 14 veckor före tidigaste G3 | Planen §6 | PU-06 |
| 2027-08-16 … 09-01 | **G3** pilotstart. Innan den första handlingen finns i produktion har KI:s arkivansvarig angett formaten för pilotens handlingstyper, eller registrerat de strikta standardformaten som KI:s tillfälliga val (RA-FS 2009:1 3 kap. 2 §; arkivförordningen 19 a §); arkivexporten har visats på syntetiska data (WP16-T07); KI:s beslut om prospekt som aldrig deltar, eller ett kriterium kopplat till en milstolpe i informationstexterna, finns innan det första prospektet registreras (Q-17 b); registreringen är beslutad; PI har gjort KI:s registeranmälan för piloten; 46elks roll är beslutad och avtalet undertecknat | Planen §6 | PU-03, PU-08, PU-10, §4.1 tabell |

**Vad G2 kräver** (planen §6):

- sponsorns MDR-PM undertecknat, med påståendekontroll i sju punkter (MDSW betyder STOPP), och rutinen för påståendekontroll av övriga skriftliga texter som projektet ger ut;
- avsiktsförklaringen v1.0 godkänd och undertecknad av utfärdaren och PI (REQ-GOV-009; FH-01, FH-20);
- systembeskrivning v1.0 godkänd av PI och taggad, utan källtabell och med de bärande källor den vilar på verifierade (REQ-DOC-005);
- primärt utfallsmått fastställt (RDR-20);
- utkast till informationstexten (en text för alla åldrar, skriven för 15–17-åringar, med ett avsnitt för 16–17-åringar) och integritetsinformationen, med reglerna för uppgiftslämnande i RDR-10 p. 5 och lagringstiden enligt Q-40 (WP19-T07);
- bekräftade licenser för formulären;
- övergångsbestämmelserna till SFS 2026:1229 verifierade (VER) av en namngiven person. Primärtexten finns nu i evidence (EXT tills den verifierats): det avgörande är när etikansökan lämnas in och, för godkänd forskning, när den godkänns. Pilotens ansökan prövas därför enligt äldre bestämmelser, med nya 18 § om godkännandet kommer 2027-07-01 eller senare, och RCT:ns ansökan helt enligt den nya lagen. Planen tillämpar 2027 års lydelse av 18 § på alla samtycken (strängare tolkning, DBR-019), så ingen lagversion registreras och ingen kontroll om gifta underåriga behövs vid G3; vid G4 kontrolleras SFSR och lydelsen i 19 § (W-08);
- Q-17 a beslutad: låsperiod för Object Lock, och kriterierna för lagringstid angivna i informationstexterna och biträdesavtalet (PU-07);
- Q-29 beslutad: individuell sömnrestriktion i återkopplingen (RDR-16; FH-13);
- tabellen över avvikelser från ansökan undertecknad av PI (REQ-GOV-012; RDR-22 p. 5) (FH-19);
- alla RDR vars indexrad anger G2 godkända (FH-20);
- JF-01 besvarad, inklusive frågan om flerfaktorsautentisering för läslänken (Q-08; FH-04, FH-05);
- principen för dataskyddslagen 4 kap. 3 § fastställd (Q-41; PU-12);
- Q-40 beslutad, och utkasten till informationstexter anger lagringstiden därefter (FH-21);
- Q-18 beslutad för piloten: register, eller ett dokumenterat beslut att pilotens resultat inte rapporteras som prövningsresultat; uttalande om datadelning; spridning av resultat till deltagarna (FH-22);
- försäkring bekräftad skriftligt av KI för deltagare som inte är patienter, även 16–17-åringar och deltagande på distans, med villkorens begränsningar (hemmet, personnummer, endast olycksfall eller smitta; JF-11 e–f) (Q-19; FH-18; SRC-GUIDE-30).

Rekommenderat vid G2, krav vid G3: en operationell definition av följsamhet och genomförbarhet i pilotprotokollet.

Från G2 gäller ändringsstyrning i klassen Kritisk-Studie (planen §13).

## 3. G0:s ingångskriterier

Kriterierna 1–6, 11–14 och 16–20 står i planen §6; kriterium 15 utgår. Kriterierna 7–8 gäller varje grind (planen §6; REQ-DOC-005). Kriterierna 9–10 har samma datum och kommer från RDR-21 respektive ADR:en. Numreringen är underlagets egen. Kolumnen Lag anger om kriteriet vilar på en lagstadgad skyldighet, ett godkännande, ett avtal, en rollfördelning eller ett ovillkorligt krav i `CLAUDE.md` (ja) eller inte (nej). Bara ett kriterium märkt nej får föras vidare till en senare grind; ett kriterium som inte är märkt nej räknas som ja och förs aldrig vidare (planen §6; DBR-011; ägarens beslut OD-10). Licensen till koden i Q-21 hör till G3, före biträdesavtalet (förenkling 17).

| # | Kriterium | Uppfyllt när | Punkter | Läge 2026-12-11 | Lag |
|---|---|---|---|---|---|
| 1 | Roll-PM undertecknat: KI som forskningshuvudman och PUA (ägarens inriktning 2026-12-11; KI bekräftar skriftligt, Q-02), Region Stockholm (Centrum för psykiatriforskning) som medelsförvaltare, KI:s arkivansvarig och registrator, ett enda biträde, underbiträden, driftleverantör vald. Roll-PM:et anger också KI:s delegationsreferens (som täcker underskrift av biträdesavtalet och frågor om bevarande och gallring), vem som utfärdar avsiktsförklaringen (Q-02) och KI:s skriftliga godkännande av studiesystemet som lagring för forskningsdata (SRC-GUIDE-24 §6.2; SRC-GUIDE-28). KI:s bekräftelse kommer före den första studiehandlingen, även fokusgruppens material. När KI har handlingarna får KI avhända sig dem bara enligt arkivlagen 12 §. Handlingar som först uppkommer hos en myndighet inom Region Stockholm skulle kunna lämnas till KI bara med stöd av lag eller ett särskilt beslut av regionfullmäktige (arkivlagen 15 §; SRC-LAW-05) | `governance/roller-och-dataflöden.md` undertecknat enligt dess §14 | FH-01, FH-02, FH-08, KP-01, PU-01, PU-02, PU-03, PU-04, PU-09, PU-10, ÄG-01 | Utkast v0.10; KI är forskningshuvudman enligt ägarens inriktning, KI:s bekräftelse saknas; fält för utfärdaren av avsiktsförklaringen finns (P-39) | ja (rollfördelning) |
| 2 | Etikansökningarnas uppdelning och datum överenskomna (Q-01) | Beslut med datum per ansökan | FH-03 | Öppen | nej |
| 3 | Rättsutlåtanden beställda: journalföringsplikt, inklusive vad som sker om akut risk kommer upp i samtalet före samtycke (RDR-10 p. 4); sekretess vid utkontraktering, frågat separat för (i) driftleverantören, (ii) backupleverantören, (iii) 46elks (meddelandeinnehåll och lagrade inkommande SMS), inklusive LEK 9 kap. 31 § (SRC-LAW-12, EXT), och (iv) om driftuppdraget, inklusive biträdets personal och ägaren med produktionsåtkomst och dekrypterande kommandon, endast är teknisk bearbetning eller lagring för myndighetens räkning (prop. 2022/23:97; SRC-LAW-17, EXT), och vad som ändras om personal hos Klara Psykiatri har roller i studien eller i vården; uppgiftslämnande vid hänvisning; orosanmälan; radering av allmänna handlingar i studiesystemet (även RDR-15 p. 5) | Beställning med datum i svarsregistret (`frågor-till-juridisk-bedömning.md` §5), utom JF-delfrågor som en bekräftad post i registret för designunderlag stänger; för var och en anger svarsregistret "stängd genom DBR-nnn, bekräftad <datum>" (`../regulatory/design-basis-method.md` §3) | FH-04 | Frågelista v0.9; inget beställt. Frågan om biträdets lagring är teknisk lagring för KI:s räkning, som tidigare låg i JF-17, ingår i (iv). Förenkling 1 i designanalysens rapport (färre JF-delfrågor i beställningen) kräver att KI godtar en ändring av kriterierna 3 och 16; den är flaggad, inte tillämpad | ja (KI:s beslut om rättsutlåtanden) |
| 4 | Sponsorns MDR-PM utkastat | Dispositionen ifylld av sponsorn och godtagen, eller ersatt av forskningshuvudmannens eget format (D-01) | FH-06 | Disposition v0.6; inte ifylld; status `none` | ja (MDR-ställningstagandet, RDR-01) |
| 5 | Arkitektur-ADR godkänd | PI:s kvittens daterad | FH-07 | Godtagen av ägaren 2026-12-10; PI:s kvittens väntar | ja (PI:s godkännande) |
| 6 | Dev-värden borta från internet | `egenvarddev.terapistod.se` (mock-BankID aktiv) nås inte publikt | ÄG-03 | Planen §10.4 rekommenderar åtgärden; inget i planen visar att den är gjord | nej |
| 7 | Daterad granskningsögonblicksbild och checklista för mänsklig granskning | `reviews/gate-G0-ÅÅÅÅ-MM-DD.md` finns och anger planens baslinjetagg `plan-baseline-g0` och dess commit (planen §13); detta underlag är checklistan | §8 | Ögonblicksbilden saknas | ja (grindens egen ögonblicksbild) |
| 8 | Ingen overifierad bärande källa (status EXT eller PRIM) som grinden vilar på | De källor som roll-PM:et (§13) och de poster i registret för designunderlag som G0 vilar på citerar har status VER med namn och datum; ögonblicksbilden listar dem. Detta underlag undertecknas inte, så dess egna källor (§9) är inte bärande | FH-09 | Ingen källa är VER | ja (grindregeln, REQ-DOC-005) |
| 9 | Driftleverantören namnges i underbiträdeslistan och registerförteckningen innan G0 stängs (RDR-21 p. 1; BL-40) | Namn i biträdesavtalets utkast och i underlaget till registerförteckningen | PU-03 | Ej vald | ja (art. 28 och 30) |
| 10 | Klaras besked om förvaltare, ersättare och teknik (ADR, 2027-01-31) | Skriftligt besked | KP-02 | Saknas | nej |
| 11 | Q-21 besvarad skriftligt för G0: avtalskedjan registrerad (vem som undertecknar biträdesavtalet, och vem som betalar och avtalar med Klara Psykiatri och driften, Q-22; om ägarens bolag är underbiträde); jävsdeklarationer från ägaren och Klara Psykiatri, och från varje sökande med koppling till Klara, arkiverade (förvaltningslagen 16 §, SRC-LAW-31). Licensen till koden, med klausulen om användning efter projektet (RDR-02), hör till G3 och ska vara undertecknad innan biträdesavtalet undertecknas (förenkling 17) | Registrerad avtalskedja och arkiverade deklarationer | ÄG-01 | Öppen | ja (avtal och jäv) |
| 12 | Upphandlingsvägen enligt Q-03 registrerad | Beslut av den part som avtalar (KI eller Region Stockholm som medelsförvaltare; Q-22) | PU-04 | Öppen | ja (LOU) |
| 13 a | Neutrala domäner registrerade av PUA eller biträdet (Q-24) | Registrering bekräftad, med innehavare | KP-05 | Öppen | nej (får föras vidare till G2, där systembeskrivningen och texterna namnger domänen) |
| 13 b | 46elks-numret beställt av PUA eller biträdet (Q-24) | Beställning bekräftad, med innehavare | KP-05 | Öppen | ja (avtal) |
| 14 | Roll-PM:et namnger KI:s arkivansvarig och anger att studiehandlingarna ingår i KI:s arkiv (arkivlagen 3–4 §§; SRC-LAW-05, EXT). Det anger också om KI:s intyg om ansvarsfördelning eller ett annat avtal med Region Stockholm som medelsförvaltare behövs (SRC-GUIDE-24 §3; KI:s dokumenthanteringsplan v1.11, process 4.4, SRC-LAW-29). Om roll-PM:et undertecknas efter 2027-01-01 anger det att ingen studiehandling fanns före undertecknandet | KI:s arkivansvarig namngiven och beskedet om intyg eller avtal infört i roll-PM:et §3.1 (P-36, P-43) | PU-09 | Öppen | ja (arkivlagen; roll) |
| 15 | Utgår (ägarens inriktning 2026-12-11; OD-2, OD-3 strukna; brev F skickas inte). Samrådet med Regionarkivet gällde bara en forskningshuvudman inom Region Stockholm. Numret behålls så att hänvisningarna till kriterierna 16–19 står sig | — | — | Utgår | ja (utgår) |
| 16 | Rättsutlåtanden också beställda om registrering enligt OSL 5 kap. (JF-18; Q-38; SRC-LAW-17, EXT) och dataskyddslagen 4 kap. 3 § för återkoppling, säkerhetskontakter, hänvisningar och råd (JF-23; Q-41; SRC-LAW-03, EXT). Frågan om utlån till privat aktör (JF-17) byggde på Region Stockholms regler och utgår; om biträdets lagring är teknisk lagring för KI:s räkning ingår i kriterium 3 (iv) | Beställning med datum i svarsregistret, med samma undantag som kriterium 3 för delfrågor som en bekräftad post i registret för designunderlag stänger | FH-04, PU-10, PU-12 | Frågorna finns i frågelistan v0.9; inget beställt. Förenkling 1 är flaggad (kriterium 3) | ja (som 3) |
| 17 | Delen om leverantörskedjan i Q-27 (cybersäkerhetslagen 2 kap. 3 § p. 4; SRC-LAW-13, EXT) bedömd innan biträde, drift, backup och 46elks väljs, och Klara Psykiatri har angett om bolaget är en verksamhetsutövare som omfattas av lagen | Dokumenterad bedömning; Klaras skriftliga besked | PU-03, KP-07 | Öppen | ja (cybersäkerhetslagen) |
| 18 | Delegationsreferensen omfattar också de särskilda gallringsbeslut som KI:s rutin lägger hos PUA, svaren i arkivkontrollen (planen §13) och bekräftelse av poster i registret för designunderlag (PU-13; GB-41). PI:s blankett om bevarande eller gallring följer KI:s dokumenthanteringsplan (SRC-LAW-29) | Delegationsreferensen i roll-PM:et §3.3 p. 12 | PU-01 | Öppen | ja (delegation) |
| 19 | PI bekräftar för forskningshuvudmannens räkning ägarens inriktning att behålla det godkända spannet 16–25 år med 16–17-åringar (Q-09) | PI:s daterade bekräftelse (GB-35) | FH-14 | Ägarens inriktning 2026-12-10; PI:s bekräftelse saknas | ja (PI:s bekräftelse av målgruppen) |
| 20 | De fem samlade e-postutskicken skickade, med svarsdatum och märkning per fråga (§8 a; DBR-012) | Utskicken skickade och daterade (GB-42) | §8 a | Inte skickade | nej |

När kriterierna är uppfyllda registrerar en namngiven person G0 i `docs/gates.json` med datum och hänvisning till ögonblicksbilden [ATT FYLLA I: GB-02]. Claude Code registrerar aldrig en passerad grind. Ett kriterium märkt nej som inte är uppfyllt kan föras vidare: personen anger i `docs/gates.json`, under G0, kriteriet (till exempel G0-13a), den senare grind det flyttas till, PI:s skäl och datum. En kontroll i CI vägrar att föra vidare ett kriterium som inte är märkt nej. Ändringen av formatet i `docs/gates.json` görs av en människa (OD-10).

## 4. Beslut och åtgärder per ansvarig

Punkter som behövs vid G0 eller före G2 har full form. Punkter för senare grindar står i tabeller; där gäller planens standardantagande tills frågan är besvarad.

### 4.1 PI och forskningshuvudman

#### Behövs vid G0

- [ ] **FH-01 · Forskningshuvudman och PUA per delstudie (Q-02)** · *senast G0*
  - **Vad:**
    - Bekräfta skriftligt ägarens inriktning 2026-12-11 att KI är forskningshuvudman och PUA för fokusgruppen, piloten och RCT:n, och ange KI:s behöriga företrädare och delegationsreferens. Enligt KI:s dataskyddspolicy är KI personuppgiftsansvarigt för forskningspersoner (SRC-GUIDE-26). Grunden enligt art. 6.3 är enligt standardantagandet högskolelagen 1 kap. 2 § första stycket 2, med etikgodkännandet registrerat vid sidan av uppgiften (SRC-LAW-20; prop. 2017/18:298 s. 48 och 54–55); dataskyddsombudet konsulteras.
    - Ange om Region Stockholm som medelsförvaltare har någon roll som PUA, gemensamt PUA eller biträde. Ett arrangemang enligt GDPR art. 26 behövs bara om KI utser ytterligare en PUA (roll-PM:et §3.4). Med en enda PUA körs piloten och RCT:n i en instans (RDR-21 p. 11; JF-15 d; SB-42).
    - Bestäm vilken juridisk person som utfärdar studiesystemets avsiktsförklaring. Beslutet fattas vid G0 tillsammans med Q-02, Q-03 och Q-21 och förs in i roll-PM:et (planen §3 och §6) [ATT FYLLA I: GB-33].
  - **Vem:** KI genom behörig företrädare; PI förbereder [ATT FYLLA I: GB-03].
  - **Standardantagande:** KI för varje delstudie (ägarens inriktning 2026-12-11), en instans och inget arrangemang enligt art. 26. Region Stockholm, Centrum för psykiatriforskning, förvaltar medlen, har ingen roll i behandlingen och får inga deltagardata. Afas finansiering gör inte Afa till PUA. Utfärdare av avsiktsförklaringen: KI (planen §3).
  - **Om det dröjer:** G0 kan inte passeras. Ingen kan underteckna MDR-PM:et, beställa rättsutlåtandena, välja biträde och drift eller stå som forskningshuvudman i pilotansökan. KI:s skriftliga bekräftelse behövs innan den första studiehandlingen finns, även fokusgruppens material, eftersom handlingar som KI har tagit emot i praktiken inte kan flyttas till en annan huvudman (arkivlagen 12 §; SRC-LAW-05).
  - *Varför människa: rollfördelningen är en rättslig ställning som bara organisationerna själva kan ta. Claude Code fyller aldrig i roll- eller godkännandefält.*
  - Underlag: P-01–P-03, JF-15, SB-01, MK-01.

- [ ] **FH-02 · PI:s delegation från forskningshuvudmannen** · *senast G0*
  - **Vad:** Ange PI:s anställning och huvudman, och ge PI en registrerad delegation att underteckna RDR, MDR-PM och ändringsbedömningar för forskningshuvudmannens räkning. Enligt Afas villkor ska projektledaren vara anställd hos medelsförvaltaren, om inte Afa och medelsförvaltaren kommer överens om annat (punkt 6; SRC-APP-29); avtalet undertecknades för Region Stockholm av prefekt och projektledare (SRC-APP-28). Om PI är anställd vid KI: finns en sådan överenskommelse, eller ska medelsförvaltaren begära den hos Afa?
  - **Vem:** Forskningshuvudmannen genom behörig företrädare [ATT FYLLA I: GB-04].
  - **Standardantagande:** PI undertecknar RDR för forskningshuvudmannen under registrerad delegation (planen §3; RDR, godkännanderoller).
  - **Om det dröjer:** PI:s underskrifter saknar grund. Ingen RDR kan godkännas, och inget krav som vilar på en RDR får status `implemented` (traceability-regel 4).
  - *Varför människa: delegation beslutas enligt organisationens egen delegationsordning.*
  - Underlag: P-04.

- [ ] **FH-03 · Etikansökningarnas uppdelning och datum (Q-01)** · *senast G0*
  - **Vad:** Bestäm vilka delstudier var och en av de tre budgeterade etikansökningarna omfattar (ansökan s. 10; SRC-APP-25) och när de lämnas in.
  - **Vem:** PI för forskningshuvudmannen [ATT FYLLA I: GB-07].
  - **Standardantagande:** (1) fokusgrupp, (2) pilot, (3) RCT plus intervjuer efter RCT:n.
  - **Om det dröjer:** Omfattningen av systembeskrivningen och MDR-PM:et kan inte låsas (SB-03, MK-02). Fokusgruppens godkännande (G2b) och pilotansökan (G2) kan inte planeras. Vilka regler i etikprövningslagen som gäller för en ansökan avgörs av när den lämnas in och, för godkänd forskning, när den godkänns (övergångsregeln i SFS 2026:1229; primärtext finns i evidence; EXT tills en namngiven person verifierat). Pilotens ansökan före 2027-07-01 prövas enligt äldre bestämmelser, och RCT:ns ansökan helt enligt den nya lagen. Övergångsregeln verifieras senast G2 (RDR-13 p. 7).
  - *Varför människa: ansökningarna är forskningshuvudmannens, och indelningen följer forskningsplanen.*
  - Underlag: SB-03, MK-02, MK-22.

- [ ] **FH-04 · Beställ rättsutlåtandena** · *senast G0 (G0-kriterium 3)*
  - **Vad:** Beställ utlåtanden om JF-01 (journalföringsplikt, inklusive vad som sker om akut risk kommer upp i samtalet före samtycke, en klinikers bedömning av akut risk vid behörighetsbedömningen och frågan om flerfaktorsautentisering; RDR-11), JF-02 (sekretess vid utkontraktering, uppdelat på de fyra mottagarna i–iv i G0-kriterium 3, och h om personal hos Klara Psykiatri med roller i studien eller vården), JF-03 (uppgiftslämnande vid hänvisning), JF-04 (orosanmälan), JF-06 e (radering av allmänna handlingar), JF-18 (registrering) och JF-23 (dataskyddslagen 4 kap. 3 §) (G0-kriterium 16). JF-08 (upphandling) och JF-15 (PUA och delegation) behöver svar redan vid G0, JF-02 ett preliminärt svar innan driftleverantören väljs, och JF-09 a–c (leverantörskedjan) en bedömning före valet av leverantörer. JF-17 (utlån till en privat aktör) byggde på Region Stockholms regler och utgår; frågan om biträdets lagring är teknisk lagring för KI:s räkning ingår i JF-02 (iv).
  - **Vem:** Beställare är forskningshuvudmannen genom behörig företrädare. PI är frågeställare. Jurist och dataskyddsombud tar emot [ATT FYLLA I: GB-17].
  - **Standardantagande:** Planen bygger på standardbesluten i RDR-10, RDR-11, RDR-15 och RDR-21 tills svaren finns.
  - **Om det dröjer:** G0-kriterium 3 uppfylls inte. Svaren om journalföringsplikt och sekretess vid utkontraktering krävs vid G3, så sena svar förskjuter pilotstarten (RSK-09). JF-01, inklusive frågan om flerfaktorsautentisering, krävs före G2 (planen §6), eftersom systembeskrivningen anger var bedömningar dokumenteras.
  - *Varför människa: att beställa juridisk rådgivning och ta ställning till svaren är forskningshuvudmannens ansvar. Claude Code formulerar frågor men tolkar inte lag med verkan för studien.*
  - Underlag: `frågor-till-juridisk-bedömning.md` §3, §6; J-01–J-03.

- [ ] **FH-05 · Klinikernas egenskap och var bedömningar journalförs (Q-08)** · *underlag vid G0; utlåtandet senast G2; fastställt senast G3*
  - **Vad:** Ange studieklinikernas arbetsgivare och i vilken egenskap de arbetar: forskningspersonal hos forskningshuvudmannen eller vårdpersonal hos en vårdgivare. Egenskapen avgör inte ensam journalplikten: den följer av att en yrkesutövare som anges i patientdatalagen 3 kap. 3 § ger vård av patienter, och forskningshuvudmannen kan själv vara vårdgivare för den vården (1 kap. 3 §; JF-01 e). Ange också i vilken vårdgivares verksamhet kliniska bedömningar och remisser i så fall ges. Vilket journalsystem skulle klinikerna skriva i, och kan det ta emot ett utkast till journalanteckning via ett gränssnitt eller öppnas på rätt person via en länk (kopplingsalternativen i RDR-11; JF-01 i)? Uppgifterna behövs som underlag för JF-01.
  - **Vem:** Forskningshuvudmannen och PI [ATT FYLLA I: GB-28].
  - **Standardantagande:** Rutinmässig protokollverksamhet är forskningsdokumentation. Remisser journalförs av klinikern i journalen hos den vårdgivare i vars verksamhet vården ges (Q-08; RDR-11). Journalplikten gäller "vid vård av patienter" (PDL 3 kap. 1 §; primärtext finns i evidence; EXT tills en namngiven person verifierat).
  - **Om det dröjer:** JF-01 kan inte besvaras konkret före G2, och RDR-11 förblir blockerad. G3 kräver att RDR-11 är godkänd. Om återkopplingen eller säkerhetskontakterna är vård kräver läslänken troligen flerfaktorsautentisering (HSLF-FS 2016:40 2 kap. 1 §, 3 kap. 15 § 2 och 4 kap. 11 § i lydelse enligt HSLF-FS 2025:57; SRC-LAW-11, EXT). Ingen lösning för flerfaktorsautentisering utformas i förväg; om svaret är vård tas den fram i en ny RDR och omfattar varje sida utan inloggning där deltagaren ser sina egna uppgifter (RDR-05 p. 8). Om klinikerna anställs av Klara Psykiatri får biträdet en andra roll (KP-01).
  - *Varför människa: anställning och professionellt ansvar avgörs av arbetsgivare och huvudman.*
  - Underlag: P-19, P-20, J-04, J-05, SB-27.

- [ ] **FH-06 · Sponsorns MDR-kvalificering: disposition, utkast och preliminär ståndpunkt (RDR-01)** · *utkast G0; preliminär ståndpunkt G1; undertecknat PM G2*
  - **Vad:**
    - (a) Godta eller ändra dispositionen på cirka 4–6 sidor, eller använd forskningshuvudmannens eget format (D-01).
    - (b) Fyll i utkastet. Det är G0-kriterium 4.
    - (c) Planera den preliminära ståndpunkten (MK-25). Planen (§4 p. 2 och §6 G1), RDR-01 och REQ-GOV-007 kräver att PI för forskningshuvudmannens räkning undertecknar en preliminär, provisorisk ståndpunkt senast G1 (2027-02-15), och att en människa då sätter statusen i `regulatory/rdr-01-status.json`. G1-kriteriet är formulerat som "inte MDSW, provisoriskt". Kommer sponsorn i stället fram till MDSW gäller stoppvillkoret. Bestäm vem som undertecknar, när, och vad som görs om sponsorn inte kan ta ställning till G1 [ATT FYLLA I: GB-18].
  - **Vem:** Sponsorn, dvs. PI och KI som forskningshuvudman. Operatören har bara tagit fram mallen och tar inte ställning.
  - **Standardantagande:** Ingen slutsats är förvald i mallen. Planen förutsätter en undertecknad preliminär ståndpunkt vid G1 och ett undertecknat PM med påståendekontroll före pilotansökan, och en rutin för påståendekontroll av övriga skriftliga texter som projektet ger ut (DBR-025).
  - **Om det dröjer:** Utan preliminär ståndpunkt passeras inte G1, och CI fallerar när statusen är `none` efter G1. Inget krav i områdena ENR, CON, ELG, RND, SCH, INT, FBK, SAF, ASM, WDR, DAT, PRV eller DEV får då status `implemented` (RDR-01). Dessutom fallerar CI om ett test utanför vakternas egna testfiler bär id:t för ett sådant krav, så inga studiefunktioner i de områdena kan föras in (matrisregel 7 b; OD-1). Utan undertecknat PM passeras inte G2 (REQ-GOV-007). Slutsatsen MDSW stoppar planen: RCT:n, och möjligen piloten, blir en klinisk prövning enligt MDR kapitel VI med ansökan via Läkemedelsverket. Prövningsvägen, samtycke för underåriga, tillverkarrollen och tidsplanen utreds först vid omplaneringen (RC-27). Tidsförlusten uppskattas i RDR-01 till 3–6 månader (overifierat). De flesta studiefunktionerna byggs mellan G1 och G2, så ju senare ställningstagandet kommer, desto mer byggs på ett obekräftat antagande (RSK-01).
  - *Varför människa: avsett ändamål bestäms av den som definierar och presenterar insatsen, alltså sponsorn (RDR-01). Operatören och Claude Code får inte kvalificera insatsen, och bara en människa ändrar `rdr-01-status.json`.*
  - Underlag: `regulatory/sponsor-mdr-kvalificering-mall.md` (D-01, D-05, MK-01–MK-26; D-04, MK-18 och MK-21 utgår).

- [ ] **FH-07 · Kvittera arkitekturbeslutet** · *senast G0 (G0-kriterium 5)*
  - **Vad:** PI kvitterar ADR 2026-12-10. Beslutet innebär ett nytt, separat studiesystem som återanvänder komponenter från journalsystem. Journalsystem och Egenvård är enbart kod- och dokumentgivare.
  - **Vem:** PI.
  - **Standardantagande:** ADR:en är godtagen av ägaren. PI:s kvittens väntar (ADR, status).
  - **Om det dröjer:** G0-kriterium 5 uppfylls inte. Systembeskrivningen och MDR-PM:et beskriver då ett system som PI inte har godtagit.
  - *Varför människa: systemvalet påverkar vad etikansökan beskriver, och det beslutar PI för forskningshuvudmannen.*

- [ ] **FH-08 · Underteckna roll- och dataflödes-PM:et** · *senast G0 (G0-kriterium 1)*
  - **Vad:** Gå igenom och underteckna `governance/roller-och-dataflöden.md` när FH-01, FH-02, KP-01, PU-01, PU-03, PU-04 och ÄG-01 är beslutade.
  - **Vem:** De parter som anges i roll-PM:ets §14: KI som forskningshuvudman och PUA, PI, Klara Psykiatri AB och ägaren. Dataskyddsombudet konsulteras.
  - **Standardantagande:** Utkastet bygger på standardantagandena i Q-02, Q-03, Q-04, Q-08, Q-21 och Q-23.
  - **Om det dröjer:** G0 kan inte passeras.
  - *Varför människa: underskrifter.*
  - **GCP och monitor (P-22):** Innan PM:et undertecknas svarar PI med en rad på om KI:s rutiner kräver att GCP (ICH E6(R3)) tillämpas eller att en studiemonitor (granskning av studiens genomförande) utses för denna beteendestudie utan läkemedel. Standardantagande, som gäller tills PI svarat: nej; då tillämpas varken GCP eller monitorering, ingen monitor utses och ingen roll `monitor` byggs, och valideringsplanen är riskbaserad och högst fem sidor (WP18-T01). Ett ja ger en monitoreringsplan och, genom en CHG före G3, en rad i behörighetsmatrisen och en testrad (REQ-STU-003).
  - Underlag: P-01–P-35.

- [ ] **FH-09 · Namngiven granskare för bärande källor (REQ-DOC-005; WP19-T01)** · *senast G0 för G0:s bärande källor; senast G2 för G2:s*
  - **Vad:** Utse en person som kontrollerar källorna mot primärtext och sätter status VER, med namn och datum, i `traceability-matrix.md` §2. Vid varje grind granskas bara de bärande källorna: vid G0 de som roll-PM:et (§13) och de poster i registret för designunderlag som G0 vilar på citerar; vid G2 de som systembeskrivningen, MDR-PM:et (V-01, V-02, V-04, V-05 och V-06), avsiktsförklaringen och informationstexterna vilar på. Övriga källor är planeringsläsningar och hindrar ingen grind. Övergångsbestämmelserna till SFS 2026:1229 ska ha status VER senast G2 (planen §6; RDR-13 p. 7; J-27).
  - **Vem:** Forskningshuvudmannen utser, förslagsvis jurist eller dataskyddsombud [ATT FYLLA I: GB-19].
  - **Standardantagande:** Ingen källa är VER. Planeringssessionen kunde först inte nå primärkällorna (planen §4 p. 7); primärtexter sparades 2026-12-10 i `evidence/primary-sources/`. Varje hänvisning är nu lokaliserad och citerad i `../verification/source-verification-checklist.md`, med ett tomt fält per källa där granskaren skriver namn, roll, datum och resultat; källor där allt är lokaliserat har status PRIM, som räknas som overifierad precis som EXT.
  - **Om det dröjer:** Ingen grind kan passeras medan den vilar på en overifierad bärande källa med status EXT eller PRIM (planen §6; REQ-DOC-005). Det gäller redan G0, för roll-PM:ets källor och för de källor som citeras av de poster i registret för designunderlag som G0 vilar på.
  - *Varför människa: verifiering mot primärtext är en uppgift för en namngiven person. Claude Code sätter aldrig VER.*
  - Underlag: J-21, J-27, SB-43, V-01, V-02, V-04, V-05, V-06, V-09 och V-16 (verifieringslistan i MDR-dispositionen; V-03, V-07, V-08, V-10–V-15 och V-17 utgår; V-16 behövs bara om en visad summa byggs, Q-07).

- [ ] **FH-10 · Underlag om anslaget, och ansökan i kodförrådet** · *senast G0*
  - **Vad:**
    - Avtalet med Afa (SRC-APP-28), Afas generella villkor (SRC-APP-29) och Klaras intyg om samarbete (SRC-APP-27) finns sedan 2026-12-11 i `evidence/source-documents/` med SHA-256. Kvar: bekräfta om ett separat beslutsbrev finns, till exempel i Afas FoU-portal, och lägg i så fall in det på samma sätt. Beslutsbrevet går före villkoren och anger projekttiden, en eventuell annan dispositionstid och delrapporternas tidpunkter (punkt 1, 8, 9 och 12.2); låg prioritet, eftersom ansökan anger projekttid och budget (J-12) [ATT FYLLA I: GB-23].
    - Bestäm om ansökan, med projektgruppens namn och budget, får ligga i kodförrådet och behandlas i utvecklingsmiljön [ATT FYLLA I: GB-27].
  - **Vem:** PI; ägaren deltar i beslutet om kodförrådet.
  - **Standardantagande:** Planen anger inget. Ansökan ligger i kodförrådet i dag.
  - **Om det dröjer:** Projekttiden, dispositionstiden och delrapporternas tidpunkter vilar på ansökan och villkorens huvudregler (punkt 9 och 12.2).
  - *Varför människa: handlingarna och beslutet om deras spridning ägs av PI och forskningshuvudmannen.*
  - Underlag: J-12, J-13, P-33.

#### Behövs före pilotansökan (G2, 2027-03-31)

- [ ] **FH-11 · Primärt utfallsmått som kan mätas i båda armarna (Q-05, RDR-20)** · *senast G2*
  - **Vad:** Bestäm vilket frågeformulär om återhämtningsbeteenden som ges i båda armarna, och vilken roll de dagliga registreringarna har. Ansökan anger "återhämtningsbeteenden, som registreras via SMS-plattformen" som primärt mått (s. 6). Väntelistan har dock ingen daglig registrering under vecka 1–4.
  - **Vem:** PI; statistikern ger råd (ST-03).
  - **Standardantagande:** Ett frågeformulär ges i båda armarna. Dagliga registreringar är process- och följsamhetsmått.
  - **Om det dröjer:** G2-kriteriet "primärt utfallsmått fastställt" uppfylls inte (RSK-08). Det valda formuläret måste finnas i formulärbiblioteket före frysningen av pilot-1.0 (2027-06-15).
  - *Varför människa: forskningsdesign.*
  - Underlag: MK-07, SB-12.

- [ ] **FH-12 · Formulär, svenska versioner och licenser (Q-06)** · *senast G2*
  - **Vad:** Ange exakta svenska versioner av ISI, PSS-10 samt formulären för avsikt att lämna yrket, sjukfrånvaro och återhämtning. Ange också licenser, som ska täcka elektronisk administration och förvaltning efter projektet (WP13-T02), återkallelseperioder och om registerlänkning med personnummer planeras.
  - **Vem:** PI.
  - **Standardantagande:** Licensierade versioner med ordagrann lydelse; inget personnummer.
  - **Om det dröjer:** G2-kriteriet "bekräftade licenser" uppfylls inte. WP13 bygger med platshållartext.
  - *Varför människa: licensavtal och val av mätinstrument.*
  - Underlag: SB-12, SB-32, MK-06.

- [ ] **FH-13 · Inklusions- och exklusionskriterier, gränsvärden och sömnrestriktion (Q-07, Q-29)** · *senast G2*
  - **Vad:**
    - Bestäm kriterierna och eventuella gränsvärden på instrument.
    - Bestäm om behörighetsgranskaren behöver se en ren summa (RDR-08; D-02, SB-04). Om inte, dras REQ-ELG-002 tillbaka, och utfärdaren ändrar tillsammans med PI raden F-16 i avsiktsförklaringen. Rekommenderat: gäller gränsvärdena bara ISI visas ingen summa; granskaren summerar för hand och en andra delegerad person summerar självständigt från samma rådata i systemet innan beslutet registreras, och bara beslutet per kriterium med orsakskod registreras. Gäller ett gränsvärde PSS-10 väljer PI mellan detta och en visad summa.
    - Akut risk är ett behörighetskriterium som bedöms efter samtycket av en delegerad kliniker eller PI, och bedöms eller lagras inte före samtycke (Q-07; planen §9.2 och §9.5; RDR-12 p. 3 och 5; RDR-10 p. 4). Planen och RDR:erna är nu samstämmiga (GB-30).
    - Q-29 (RDR-16; beslut D-07 i MDR-mallen): får klinikernas återkoppling innehålla individuell sömnrestriktion? RDR-16 rekommenderar alternativ 1, ett förbud.
  - **Vem:** PI.
  - **Standardantagande:** Gränsvärden enligt protokollet; med gränsvärden bara på ISI ingen visad summa, utan handsummering med en oberoende andra summering. Akut risk bedöms efter samtycket. RDR-16 alternativ 1 för sömnrestriktion (Q-29).
  - **Om det dröjer:** Systembeskrivningen, MDR-PM:ets funktionslista och informationstexterna kan inte färdigställas. Ett ja till sömnrestriktion påverkar MDR-bedömningen och kräver en ny RDR om insamling av sovtider.
  - *Varför människa: kliniska inklusionsbeslut och insatsens innehåll ägs av sponsorn.*
  - Underlag: MK-04, SB-13, SB-28.

- [ ] **FH-14 · Åldersspann, samtycke för 16–17-åringar och orosanmälan (Q-09)** · *åldersspannet senast G0 (G0-kriterium 19); övrigt senast G2*
  - **Vad:**
    - Bekräfta åldersspannet för forskningshuvudmannens räkning. Tre alternativ övervägdes: A, 18–25 år i både piloten och RCT:n; B, 18–25 år i piloten och beslut vid G4; C, 16–25 år enligt den godkända ansökan. Ägaren valde 2026-12-10 alternativ C som inriktning (se §1). PI bekräftar eller ändrar inriktningen vid G0 [ATT FYLLA I: GB-35].
    - Bestäm vägen för samtycke för 16–17-åringar. Förslag: eget samtycke efter mognadsbedömning och ingen väg via vårdnadshavare (DBR-018). Utse ägare av rutinen för orosanmälan.
    - Deltagare som fyller 18 under uppföljningen: om en deltagare som inkluderats vid 16–17 år behöver lämna nytt samtycke vid 18 år, och vad som ändras för information till eller samtycke från vårdnadshavare, avgörs av etikbeslutet. Standard: ingen automatisk åtgärd. Personalen ser en markering "under 18" som räknas fram när sidan visas (RDR-13 p. 6); ingen händelse i arbetslistan byggs, och en läggs till bara om etikbeslutet kräver en åtgärd.
  - **Vem:** PI för forskningshuvudmannen; etikbeslutet styr.
  - **Standardantagande:** Alternativ C, 16–25 år med 16–17-åringar (ägarens inriktning; inte ett godkännande från PI eller sponsorn). Eget samtycke. Den som inte bedöms mogen utesluts. Säkerhets-SOP:n täcker orosanmälan. Betalda annonser riktas bara till 18–25 år (Q-16).
  - **Om det dröjer:** Utan PI:s bekräftelse uppfylls inte G0-kriterium 19. Informationstextens avsnitt för 16–17-åringar (ett G2-kriterium) kan inte skrivas, och RDR-13 kan inte godkännas. JF-04 och JF-05 behövs som underlag. Lagrummen är etikprövningslagen 14 § andra stycket och 18 § och socialtjänstlagen 19 kap. 1 § (primärtext finns i evidence; EXT tills en namngiven person verifierat). PI väljer i protokollarbetet om RCT-protokollet följer SPIRIT-C och RCT-rapporten CONSORT-C; planen rekommenderar det, eftersom deltagare i åldern 16–19 år ingår (riktlinjernas tillämpningsområde är 0–19 år; SRC-GUIDE-14, EXT; planen §14 fas C).
  - *Varför människa: åldersspannet, den etiska bedömningen och ansvaret för minderåriga ligger hos forskningshuvudmannen och PI. Ägarens inriktning är inte ett godkännande.*
  - Underlag: J-18, SB-09, JF-05 i–k.

- [ ] **FH-15 · Identifiering vid samtycke (Q-10)** · *senast G2*
  - **Vad:** Avgör om samtal plus SMS-länk till samma nummer räcker, eller om BankID krävs.
  - **Vem:** PI; etikbeslutet styr.
  - **Standardantagande:** Samtal plus SMS-länk. BankID via Idura är reservväg; den kostar 4–6 veckors arbete och kräver att Idura registreras som underbiträde (RDR-12 p. 6).
  - **Om det dröjer:** Systembeskrivningen kan inte ange metoden. Ett sent krav på BankID förskjuter byggplanen.
  - *Varför människa: Etikprövningsmyndigheten ställer inget krav på format, men lösningen måste kunna säkerställa att det är rätt person som samtycker och att personen fått relevant information före samtycket, och information och samtycke ska dokumenteras (SRC-GUIDE-03; primärtext finns i evidence; EXT tills en namngiven person verifierat). Om metoden räcker är en etisk bedömning som etikbeslutet styr.*
  - Underlag: SB-11.

- [ ] **FH-16 · Mättillfällen och regel för nya utskick (Q-12, pilotdelen)** · *pilotdelen senast G2; T1b och skattningsmål senast G4 (ST-03)*
  - **Vad:** Fastställ fönster per mättillfälle och regeln för protokollfasta nya utskick i piloten, samt pilotens uppföljningstid.
  - **Vem:** PI.
  - **Standardantagande:** T1 R+28 (fönster 7–10 dagar); T2 R+91 ±14; T3 R+182 ±21; T4 R+365 ±30; högst två nya utskick.
  - **Om det dröjer:** ProtocolConfig och systembeskrivningen kan inte låsas.
  - *Varför människa: protokollbeslut.*
  - Underlag: SB-10, SB-22, SB-23.

- [ ] **FH-17 · Språk (Q-15)** · *senast G2*
  - **Vad:** Bestäm om studien endast är på svenska, och hur det motiveras. Vem som publicerar tillgänglighetsredogörelserna för deltagarsidorna och personalwebben (DBR-003) beslutas av PUA (§4.4).
  - **Vem:** PI.
  - **Standardantagande:** Endast svenska, som ett uttryckligt inklusionskriterium.
  - **Om det dröjer:** Inklusionskriterierna och informationstexterna kan inte låsas. Tillämpligheten av DOS-lagen utreds i JF-12 (SRC-LAW-06; EXT — verifieras mot primärkälla).
  - *Varför människa: urval och likabehandling.*
  - Underlag: J-25.

- [ ] **FH-18 · Försäkring för forskningspersoner (Q-19)** · *senast G2*
  - **Vad:** Bekräfta skriftligt vilket försäkringsskydd hos Kammarkollegiet som gäller för deltagarna 2027–2030. De är varken anställda vid KI eller patienter. Bekräftelsen ska omfatta 16–17-åringar och deltagande på distans. Enligt villkoren för Särskilt personskadeskydd 2025 omfattas försökspersoner av en samlingsförsäkring bara om avtalet uttryckligen anger den personkategorin. En samlingsförsäkring är opersonlig och gäller grupper eller kategorier av personer, och Kammarkollegiet ger som exempel "en samlingsförsäkring för deltagare i en studie under studiens genomförande"; en enskild försäkring tecknas för namngivna personer under en tydligt avgränsad tid och skulle göra Kammarkollegiet till mottagare av deltagarnas identitet (sidan "Teckna personförsäkringar"). SPS ersätter bara personskada genom olycksfall (en kroppsskada orsakad av en plötslig och ofrivillig händelse med yttre våld mot kroppen) eller sjukdom genom smitta, under den försäkrade verksamheten och aldrig i den försäkrades hem, på nivån i skadeståndslagen 5 kap. 1, 2 och 5 §§, och bara i den mån skadan inte kan ersättas av annan försäkring, förordning eller lag (villkoren 2025 punkt 1.2, 2.1, 2.3 och 4.1). En skada som inte orsakats av olycksfall eller smitta, till exempel oro eller försämrad psykisk hälsa av deltagandet, omfattas inte. Försäkringen gäller bara personer som är varaktigt bosatta i Sverige och har svenskt personnummer (SRC-GUIDE-30). Patientskadelagen jämställer den som frivilligt deltar som försöksperson i medicinsk forskning med patient, och försäkringsplikten ligger på vårdgivare (2 och 12 §§), men lagen gäller bara skador som uppkommit i samband med hälso- och sjukvård i Sverige (3 §); den blir aktuell bara om JF-01 visar att någon del är hälso- och sjukvård (JF-11; SRC-LAW-32).
  - **Vem:** KI genom behörig företrädare; PI driver frågan.
  - **Standardantagande:** KI:s behöriga företrädare väljer. Rekommenderad standard: en samlingsförsäkring inom SPS som anger studiens försökspersoner som personkategori för piloten och RCT:n 2027–2030 (villkoren 2025 punkt 1.1.1), bekräftad skriftligt före G2. Väljs en enskild försäkring förs utlämnandet av deltagarnas identitet till Kammarkollegiet in i DPIA:n, informationstexterna och RDR-12. KI anger skriftligt vilket skydd som gäller för deltagande hemifrån och för deltagare utan svenskt personnummer, och avgör med PI om skyddet räcker för studiens riskprofil eller om KI själv bär kvarvarande risker (en statlig myndighet får inte försäkra sig på den öppna marknaden; SRC-GUIDE-30). Informationstexterna beskriver skyddet och dess begränsningar så som villkoren anger dem och KI bekräftar dem, och lovar inget utöver det.
  - **Om det dröjer:** Informationstexterna och pilotansökan kan inte beskriva försäkringsskyddet. Frågan utreds i JF-11.
  - *Varför människa: avtal och kostnad.*
  - Underlag: J-16.

- [ ] **FH-19 · Afa och korrekt beskrivning av systemet (Q-25, RDR-22)** · *senast G2*
  - **Vad:** Avgör om anslagsvillkoren kräver att Afa Försäkring informeras om att studien körs i ett nytt system som återanvänder komponenter från journalsystem. Enligt Afas generella villkor (SRC-APP-29) ska medelsförvaltaren omgående underrätta Afa om projektet inte kan genomföras enligt projektplanen och avvikelsen kan påverka projektresultatet, och medelsförvaltaren och projektledaren ska då samråda med Afa (punkt 16.1). Underlåtenhet att rapportera nya omständigheter och avvikelse från den godkända projektplanen ger Afa rätt att avsluta engagemanget, och medelsförvaltaren ska då återbetala anslagen (punkt 16.4 c, d och sista stycket). Ett eventuellt separat beslutsbrev finns inte i underlaget (J-12). Säkerställ att etikansökan, registerpost och eventuellt meddelande till Afa använder korrekta formuleringar:
    - Ansökan skriver "unika, krypterade länkar (tokens)" och "anonymiteten" (s. 1). Korrekt är att varje länk bär ett 256-bitars värde som härleds med HMAC från ett slumpmässigt värde per rad; systemet lagrar bara dess hashvärde, och att länken skickas över TLS. Deltagarna är pseudonyma för analytiker men identifierbara för forskargruppen.
    - De "interna tester" som ansökan hänvisar till (s. 6) gäller journalsystem och överförs inte till studiesystemet. Studiesystemets valideringsunderlag är dess egen operationella kvalificering och pilot (WP18; RDR-22).
    - Underteckna tabellen över avvikelser från ansökan före G2: citerad ansökningstext med sida, planens beslut, RDR eller Q, konsekvens för vetenskap eller budget, och PI:s beslut om att informera Afa (REQ-GOV-012; RDR-22 p. 5). Tabellen tar bland annat upp att betalda annonser bara riktas till 18–25 år.
    - Avgör om Afa ska informeras om att KI är forskningshuvudman medan Region Stockholm är kvar som medelsförvaltare (JF-13). Afas sidor för anslagsmottagare anger att varje delrapport beskriver om projektet fortlöper enligt plan och om frågeställningarna har ändrats (SRC-GUIDE-31).
  - **Vem:** PI, tillsammans med medelsförvaltaren (punkt 16.1).
  - **Standardantagande:** PI informerar Afa, tillsammans med medelsförvaltaren när det gäller en underrättelse enligt punkt 16.1, och brev E anger KI-arrangemanget (K-30; rekommenderat). Systembeskrivningarna redovisar ursprunget öppet.
  - **Om det dröjer:** Systembeskrivning v1.0 (REQ-GOV-010) och påståendekontrollen i MDR-PM:et (MK-15) kan inte slutföras. Eventuell information till Afa ska vara saklig och utan påståenden om effekt.
  - *Varför människa: relationen till finansiären och tolkningen av anslagsvillkoren.*
  - Underlag: P-32, SB-06, JF-13.

- [ ] **FH-20 · RDR-godkännanden, avsiktsförklaring och systembeskrivning v1.0** · *senast G2*
  - **Vad:**
    - Granska och godkänn de RDR som behövs vid G2: RDR-01, -02, -08, -12, -13, -16, -17, -20 och -22.
    - Godkänn och underteckna avsiktsförklaringen v1.0. Den undertecknas av utfärdaren (FH-01) och PI (REQ-GOV-009; planen §6).
    - Godkänn och tagga systembeskrivning v1.0 med verifierade källor (REQ-DOC-004).
    - Ta fram utkast till informationstexten, med dess avsnitt för 16–17-åringar, och integritetsinformationen.
    - Besluta Q-29 (se FH-13).
  - **Vem:** PI och operatören för RDR:erna; utfärdaren och PI för avsiktsförklaringen. Dataskyddsombudet konsulteras där personuppgiftsbehandlingen ändras. RDR-21 och RDR-11, -15 och -18 kräver dessutom PUA:s behöriga företrädare (PU-05).
  - **Standardantagande:** Alla RDR är `proposed`.
  - **Om det dröjer:** G2 kan inte passeras. Krav som vilar på en RDR får inte status `implemented` (traceability-regel 4); för WP02 gäller det RDR-19 och RDR-21 (planen WP02). Från G2 kräver varje ändring av deltagarinnehåll, tider, mått eller dataflöden forskningshuvudmannens skriftliga bedömning av om en ändringsansökan behövs, gjord av PI enligt en dokumenterad delegering från forskningshuvudmannens behöriga företrädare (planen §13; REQ-GOV-006).
  - *Varför människa: Claude Code får föreslå RDR men aldrig fylla i godkännandetabellen (RDR, regel 3).*
  - Underlag: `system-description/v1.0-utkast.md` (SB-01–SB-45), `intended-purpose-statement.md`.

- [ ] **FH-21 · Lagringstid i informationstexterna och projektavslut (Q-40; JF-20)** · *senast G2*
  - **Vad:** Bestäm (a) vad projektslut betyder när gallringsfristerna räknas: 2030-01-01, den slutliga datalåsningen eller Afas godkännande av slutrapporten; (b) om RCT:ns data är unika eller har bestående värde, så att rådata bevaras. Enligt KI:s dokumenthanteringsplan v1.11, process 4.4, är gallringsfristen för primärdata och rådata tio år efter att forskningsresultaten har redovisats, och rådata som är unika eller har ett värde för framtiden ska bevaras; PI beslutar senast när projektet är avslutat, på KI:s blankett "Bevarande eller gallring av forskningsdata" (SRC-LAW-29). RA-FS 1999:1 7 § undantar från gallring handlingar som bedöms ha ett fortsatt inomvetenskapligt värde eller värde för annat forskningsområde, stort vetenskapshistoriskt, kulturhistoriskt eller personhistoriskt värde eller stort allmänt intresse, och bilaga 1 B ger exempel (SRC-LAW-25); (c) om anslagsvillkoren eller etikbeslutet ställer krav på lagringen (W-25). Formuleringen i informationstexterna följer beslutet (WP19-T07).
  - **Vem:** PI och KI:s arkivansvarig; KI:s behöriga företrädare för informationstexterna.
  - **Standardantagande:** (a) 2030-01-01; (b) inte beslutat, så informationstexterna håller möjligheten att bevara öppen, och PI undertecknar KI:s blankett senast vid projektets slut; (c) Afas generella villkor (SRC-APP-29) anger ingen lagringstid, men Afa får följa och granska projektet även efter projekttiden (punkt 3) och begära tillgång till det fullständiga projektmaterialet (punkt 5 j), vilket KI:s dokumenthanteringsplan täcker, och slutrapporten ska lämnas inom 90 dagar efter projekttiden (punkt 12.3), vilket vägs in i (a); ett eventuellt separat beslutsbrev, som anger projekttiden, är inte kontrollerat (J-12) (Q-40).
  - **Om det dröjer:** G2 passeras inte (planen §6). Efter godkännandet styr formuleringen fristen för både samtycken och databas.
  - *Varför människa: bevarande beslutas av KI, enligt KI:s rutin av PI på KI:s blankett, och vetenskapligt värde bedöms av PI.*
  - Underlag: JF-20, J-30, RDR-18 p. 11.

- [ ] **FH-22 · Registrering av piloten, datadelning och spridning (Q-18)** · *pilotdelen senast G2; RCT senast G4*
  - **Vad:** Bestäm register, och om piloten registreras före första samtycket (ICMJE:s definition omfattar enarmade beteendestudier) eller om det dokumenteras att pilotens resultat inte rapporteras som prövningsresultat. Bestäm också uttalandet om datadelning och tillgång till individdata, underlaget för patient- och allmänhetsmedverkan och hur resultaten sprids till deltagarna (CONSORT 2025 punkt 4 och 8; SPIRIT 2025 punkt 6, 8, 11 och 32b; SRC-GUIDE-05, SRC-GUIDE-07, SRC-GUIDE-08, SRC-GUIDE-14, EXT).
  - **Vem:** PI och PUA.
  - **Standardantagande:** Båda delstudierna registreras, piloten före första samtycket. Inga öppna individdata: tillgång bara på begäran efter sekretessprövning enligt OSL 24 kap. 8 §, nytt etikgodkännande och avtal om dataöverföring. Kodbok, protokoll och analysplan kan delas. Underlaget för patient- och allmänhetsmedverkan hämtas från referensgruppens och samskapandets dokumentation, skilt från fokusgruppens forskningsdata. Registertexten innehåller uttalandet om datadelning.
  - **Om det dröjer:** G2 passeras inte (planen §6), och protokollet kan inte ange registret.
  - *Varför människa: registrering och publicering görs av PI, och datadelning är PUA:s beslut.*

#### Senare grindar — standardantagandet gäller tills vidare

| Punkt | Vad | Standardantagande | Senast | Om det dröjer | Varför människa |
|---|---|---|---|---|---|
| Q-13 | Återkopplingskalender, bemanning och ersättare, tidsgräns för granskning, paus- och stoppregler, behov av DMC | Dag 4, 7, 11, 14, 18, 21, 25, 28; tidsgräns 1 arbetsdag för inkommande SMS och 2 för formulär (RDR-10 p. 3); ingen DMC, skadehändelser granskas av PI | G3 | Säkerhets-SOP:n (REQ-SAF-009) kan inte undertecknas, och G3 passeras inte | Kliniskt ansvar och bemanning |
| Q-14 | Vilken dag checklistan avser ("idag"/"igår"), sändfönster, länkarnas giltighet, sen registrering | Bestäms i samskapandet och fryses i pilot-1.0 | G3 (frysning 2027-06-15) | pilot-1.0 kan inte frysas | Samskapande med målgruppen (SRC-APP-16) |
| Q-16 | Rekryteringskanaler, regler för annonser i sociala medier, kanalkoder, ersättning (utanför systemet), TTPA och reservkanaler. DSA art. 26.3 och 28.2 riktar sig enligt uppgift till plattformarna och begränsar vilken målgruppsstyrning studien kan använda (SRC-LAW-14, SRC-LAW-26; EXT — verifieras mot primärkälla) | Betalda annonser i sociala medier riktas bara till 18–25-åringar, efter ålder och ort; de använder inga intresse- eller beteendesegment som kan avslöja hälsa och inga egna eller liknande målgrupper byggda på listor över prospekt, deltagare eller andra listor som kan avslöja hälsa. 16–17-åringar nås bara genom kanaler på arbetsplatser och via fackliga organisationer, genom att de själva hör av sig (RDR-12 p. 1). PUA:s eget konto är annonsör; granskning utan budget före G4 (W-07). Ett intresseformulär för RCT:n byggs bara om betalda annonser används (beslut före RCT-ansökan 2027-11-01; DBR-027) | G4 | RCT-ansökan saknar annonsmaterial och styrparametrar (RDR-12 p. 9) | Etisk prövning av annonsmaterial |
| Q-20 | Format för rapportering till finansiären | Endast aggregat; celler med n < 5 undertrycks; en begäran från Afa enligt villkoren punkt 3 och 5 j (SRC-APP-29) går till KI:s registrator för sekretessprövning, aldrig till systemet (RDR-18 p. 9–10) | G4 | — | Relationen till finansiären |
| Roller | Personer i rollerna datahanterare, forskningskoordinator, kvalitativ forskare och studiekliniker, och en studiemonitor bara om PI:s svar vid G0 kräver en (FH-08; P-22) | Utses av PI (planen §3). Tills PI har svarat, och om svaret är nej, utses ingen monitor och byggs ingen roll `monitor` (REQ-STU-003) | G3 | Behörighetsmatrisen och delegationerna kan inte registreras | Utnämning (P-22, SB-24) |
| Studiesida | Kan KI:s kommunikationsfunktion publicera pilotens informationssida om studien som en vanlig sida för forskningsrekrytering på KI:s webbplats, och vilka tredjepartsskript finns på sidan (underlag till konsekvensbedömningen)? | KI publicerar sidan; texten (kort information, kontaktvägar, länkar till integritetsinformationen och tillgänglighetsredogörelsen) ingår i pilotansökan (WP19-T07). Studiens rekryteringsdomän registreras vid G0 och byggs för RCT:n vid G4 oavsett vad Q-16 ger, med en statisk informationssida om studien (RDR-21 p. 6; ägarens inriktning 2026-12-11, beslut (c)); ett intresseformulär läggs till bara om PI väljer betalda annonser (Q-16; DBR-027) | G1 | En statisk sida utan formulär byggs på rekryteringsdomänen (1–2 persondagar), med texten i pilotansökan | KI:s webbplats och kommunikation |
| Innehåll | Godkänna allt deltagarinnehåll och alla SMS-mallar; verifiera krisnumren | PI och kliniker efter samskapandet | Frysning pilot-1.0, 2027-06-15 | G3 passeras inte | Playbook §8 |
| Etikbeslut | Föra in och verifiera etikgodkännanden i systemet (två personer); skicka en kopia av varje godkännande till Afa inom två månader från beslutet (villkoren punkt 5 f; SRC-APP-29) | PI verifierar | G3 | Koden spärrar all rekrytering (REQ-GOV-001) | WP07, mänsklig åtgärd |
| Registeranmälan | Anmäla studiens behandling av personuppgifter i KI:s registeranmälan (registeranmalan.ki.se). Enligt KI:s instruktioner ansvarar forskargruppsledaren för anmälan, som kan delegeras inom forskargruppen; etikansökan och etikbeslutet med informations- och samtyckestexterna samt biträdesavtalet behövs som underlag (SRC-GUIDE-24 §4.1; SRC-GUIDE-27) | En anmälan per delstudie före dess första behandling av personuppgifter; planens underlag till registerförteckningen ger svaren | Före varje delstudies första behandling; piloten senast G3 | KI:s register över behandlingar saknar studien, och G3 passeras inte (planen §6) | KI:s instruktioner lägger anmälan hos forskargruppsledaren |
| Påståendekontroll | Påståendekontrollen i sju punkter (RDR-01 p. 4; DBR-025): vid G3, om Q-18 registrerar piloten, på registertexten före registreringen; vid G4 på RCT:ns forskningsplan, informationstexten med avsnittet för 16–17-åringar, texten i Ethix-formuläret, registertexten, annonstexterna och systembeskrivning v2.0 (ägarens inriktning 2026-12-11, beslut (g)) | PI gör kontrollen; resultatet förs in i MDR-PM:et (MK-15) | G3 (före registreringen) och G4 | G3 (om piloten registreras) och G4 passeras inte (planen §6) | Sponsorns ansvar för påståenden om avsett ändamål (playbook §8) |

### 4.2 Ägaren (utvecklaren)

- [ ] **ÄG-01 · Kod, licens, avtalskedja och jäv (Q-21)** · *avtalskedja och jävsdeklarationer senast G0; licens senast G3, innan biträdesavtalet undertecknas*
  - **Vad:**
    - Bestäm äganderätt och licens till koden gentemot Klara Psykiatri och forskningshuvudmannen.
    - Redovisa ägarens rättsliga förhållande till Klara Psykiatri AB.
    - Bestäm avtalskedjan: vem som undertecknar biträdesavtalet, vem som betalar och avtalar med Klara Psykiatri och driften, KI eller Region Stockholm som medelsförvaltare (Q-22), och om ägarens bolag blir underbiträde.
    - Lämna jävsdeklarationer: ägaren, Klara Psykiatri och varje sökande med koppling till Klara. Hos KI gäller förvaltningslagen 16 § om jäv för den som för myndighetens räkning tar del i handläggningen av ett ärende; kommunallagen 6 kap. 28 § gäller inte KI (SRC-LAW-31).
  - **Vem:** Ägaren, Klara Psykiatri och forskningshuvudmannen [ATT FYLLA I: GB-15].
  - **Standardantagande:** Ägaren behåller koden. Klara och forskningshuvudmannen får en evig licens med tillgång till källkoden, eventuellt en öppen licens som EUPL-1.2. Licensen ger Klara Psykiatri rätt att förvalta systemet efter projektet, som ansökan anger (s. 8, SRC-APP-24), och KI tillgång till källkoden. Planen läser Afas villkor om öppen publicering och immateriella rättigheter som bindande för projektresultatet (interventions- och metodmaterialet, publikationerna och övrigt projektresultat), inte för studiesystemets kod: villkoren kräver öppen publicering av projektresultatet (punkt 14), ger Afa fri rätt att använda resultatet (punkt 15) och förbjuder avtal som hindrar publicering (punkt 5 i), men nämner inte programvara (SRC-APP-29), och ansökan baserar interventionen på en "redan existerande infrastruktur" (s. 8, SRC-APP-24). Afas sida "Söka FoU-finansiering" anger att verktyg och metoder som utvecklas i FoU-projekt "ska alltid vara fritt tillgängliga" (SRC-GUIDE-31), och planen läser även den meningen som att den gäller projektresultatet. Om Afa läser villkoren på samma sätt är en fråga för PI (Q-25) och avgörs inte här. Jäv deklareras. Licensen ska också ange att användning av koden eller en instans utanför en godkänd delstudie är ett nytt avsett ändamål som kräver egen MDR-kvalificering av den som tar den i bruk (RDR-02).
  - **Om det dröjer:** G0-kriterium 11 (avtalskedjan och jävsdeklarationerna) uppfylls inte, och utan undertecknad licens kan biträdesavtalet inte undertecknas vid G3. Biträdesavtalet saknar avtalspart, och Klaras förvaltningsåtagande (SRC-APP-24) saknar avtalsgrund. Odeklarerat jäv kan ifrågasättas vid publicering.
  - *Varför människa: kommersiella och avtalsrättsliga beslut.*
  - Underlag: P-09, P-10, P-11, J-19.

- [ ] **ÄG-02 · Kapacitet och finansiering av driften (Q-22)** · *senast G0*
  - **Vad:** Bekräfta ägarens kapacitet januari–juli 2027. Bestäm också hur ett externt penetrationstest före G3, de månatliga automatiska säkerhetstesterna under genomförandet (omkring 3 timmar om året) och driften finansieras. Bestäm med KI:s behöriga företrädare vem som betalar och avtalar med Klara Psykiatri och driften när Region Stockholm är medelsförvaltare (JF-15), och vad lagringen av arkivpaketet hos KI kostar 2030 till omkring 2040 (KI:s centrala lagring kostar 800 kr per TB och år från 2027-01-01; SRC-GUIDE-28; Q-39). Ansökans budget (s. 9–11) har ingen post för drift eller penetrationstester. De projektspecifika posterna är SMS-trafik, resor, fokusgrupp, referensgrupp och etikansökningar (SRC-APP-25). Enligt Afas villkor är beloppen definitiva (punkt 10), medlen får, om inte beslutsbrevet anger annat, användas till 90 dagar efter projekttiden (punkt 9), medelsförvaltaren svarar för resurser och indirekta kostnader (punkt 4 c och h), och finansiering från någon annan för samma ändamål anmäls till Afa (punkt 7) (SRC-APP-29).
  - **Vem:** Ägaren och PI; KI:s behöriga företrädare för avtalen [ATT FYLLA I: GB-16].
  - **Standardantagande:** Cirka 0,8 heltid. Kostnaderna för penetrationstestet, säkerhetstesterna, driften och Klara Psykiatri som operatör tas i projektbudgeten, med en eventuell omfördelning begärd skriftligt hos Afa (punkt 9), eller bärs av Klara och anmäls till Afa enligt punkt 7 om PI och KI:s behöriga företrädare bedömer att det är finansiering; lagringen hos KI efter dispositionstiden betalas med KI:s egna medel (rekommenderat; KI:s behöriga företrädare och PI avgör). Avtalen: rekommenderad standard enligt §1 (JF-15). ADR:en räknar med cirka 25 veckor under ägarens tillsyn till pilotberedskap.
  - **Om det dröjer:** M1 och G3 riskerar att glida (RSK-02, RSK-15). En dokumenterad egen tillgänglighetsgranskning (DBR-004) och publicerade tillgänglighetsredogörelser är G3-kriterier, och ett externt penetrationstest ska göras före G3; före G5 räcker en intern granskning av RCT:ns tillägg (WP18-T03; förenkling 15 i designanalysens rapport).
  - *Varför människa: finansiering av driften och personlig kapacitet.*
  - Underlag: P-12.

- [ ] **ÄG-03 · Ta bort Egenvårds dev-värd från internet (BL-10)** · *senast G0 (G0-kriterium 6)*
  - **Vad:** Stäng den publika åtkomsten till `egenvarddev.terapistod.se`, där mock-BankID är aktivt, via DNS eller den omvända proxyn. Bekräfta skriftligt.
  - **Vem:** Ägaren [ATT FYLLA I: GB-20].
  - **Standardantagande:** Planen rekommenderar åtgärden nu (§10.4).
  - **Om det dröjer:** G0-kriterium 6 uppfylls inte, och en publik värd med mock-inloggning ligger kvar.
  - *Varför människa: DNS och servrar ligger utanför kodförrådet och tillhör ägarens infrastruktur.*

- [ ] **ÄG-04 · Kodförrådets inställningar inför G1** · *senast G1 (2027-02-15)*
  - **Vad:** Slå på grenskydd för `main` med obligatoriska kontroller och `enforce_admins` (WP00, WP01; G1-kriterium). Godkänn att installationsskriptet för molnmiljön sparas (WP00-T09; REQ-OPS-010).
  - **Vem:** Ägaren, som äger `mammaspappa/study-core`. Playbook §8 anger plattformsoperatören för grenskydd och hemligheter.
  - **Standardantagande:** Grenskydd med `enforce_admins`. Skriptet `scripts/setup-dev-env.sh` är verifierat i planeringssessionen men ännu inte sparat som miljöns installationsskript.
  - **Om det dröjer:** G1 passeras inte. Erfarenheten från journalsystem är att ägarens token går förbi grenskyddet när `enforce_admins` är avslaget, så att ett push kan hamna direkt på `main`.
  - *Varför människa: inställningen tar bort ägarens egen nödväg, och miljöändringar kräver ägarens godkännande.*

- [ ] **ÄG-05 · Beslut vid spiken 2027-02-19 (kill-kriterium)** · *2027-02-19*
  - **Vad:** Avgör om spiken för databas och utskick är grön:
    - två workers samtidigt;
    - krasch efter att leverantören tagit emot meddelandet;
    - sommartidsegenskaperna 2027-03-28 och 2027-10-31;
    - katalogtesterna för behörigheter.
  - **Om inte:** skär ned databaslagret till databasvillkor (constraints), liggare och behörigheter, och planera om utskicket. RDR-19 ersätts då av en ny RDR.
  - **Vem:** Förslag: ägaren, eftersom ADR:en inte anger vem som avgör. PI och Klaras förvaltare informeras [ATT FYLLA I: GB-29].
  - **Standardantagande:** Spiken är grön.
  - **Om det dröjer:** WP03 och senare paket byggs på ett obekräftat databaslager.
  - *Varför människa: avvägning mellan omfattning och tid enligt ADR:en.*

- [ ] **ÄG-06 · Beslut vid M1 2027-03-31 (kill-kriterium)** · *2027-03-31*
  - **Vad:** Avgör om den gyllene vägen är grön i CI-simuleringen och i staging (ägarens inriktning 2026-12-11, beslut (a)). Vägen består av:
    - prospekt som personalen registrerar, informationssamtal och samtyckeslänk;
    - samtycke, screening och T0, och ett mänskligt behörighetsbeslut;
    - 28 utskick till den fejkade SMS-leverantören över ett sommartidsbyte, i CI-simuleringen av den byggda releasen med injicerad klocka (REQ-SCH-015);
    - inskickad checklista som visas i skrivvyn, återkoppling och STOPP som avbryter alla utskick och hamnar i granskningskön.

    Staging kör resten av vägen i realtid på bakåtdaterade syntetiska data (`studyctl seed`) och dessutom en kort körning i realtid över sommartidsbytet 2027-03-28. M1 är grön när båda delarna är gröna. Ingen byggd version av systemet innehåller någon klockförskjutning (förenkling 33).

    Om vägen inte är grön skärs omfattningen ned till pilotminimum, till exempel finputs av export. M1 och G2 har samma datum. En nedskärning som berör deltagarflödet ska stämmas av mot systembeskrivning v1.0 innan den taggas.
  - **Vem:** Förslag: ägaren i samråd med PI, eftersom ADR:en inte anger vem som avgör [ATT FYLLA I: GB-29].
  - **Standardantagande:** M1 är grön.
  - **Om det dröjer:** Systembeskrivningen kan beskriva funktioner som inte blir klara till G3.
  - *Varför människa: omfattningsbeslut som kan påverka vad etikansökan beskriver.*

- [ ] **ÄG-07 · Frågor med optionsvärde (Q-28)** · *PI avgör; senast G4*
  - **Vad:** Formulera frågorna. (a) Får en extern server använda KI:s eller Karolinskas REDCap-API (DET eller polling, versionslåsning)? REDCap-frågorna (brev B och C) skickas inte som standard (ägarens beslut 2026-12-11, förenkling 71 i designanalysens rapport); PI avgör, och de blir aktuella främst om KI vid G0 kräver drift hos KI eller anvisar en plattform (PU-02). (b) KTA-frågan ingår nu i Q-11 (ST-01): Karolinska Trial Alliance tillfrågas bara om PI inte hittar en oberoende listframtagare i forskargruppen, och då bara om en färdig listfil och dess pris (brev D).
  - **Vem:** Ägaren formulerar. PI skickar, eftersom tjänsterna är institutionella. PI bedömer svaret om randomisering [ATT FYLLA I: GB-21].
  - **Standardantagande:** REDCap-breven skickas inte, om inte PI beslutar annat. KTA tillfrågas bara enligt ST-01, när ingen oberoende listframtagare finns i forskargruppen. Svaren blockerar inget.
  - **Om det dröjer:** Inget blockeras. Optionsvärdet minskar inför RCT:n.
  - *Varför människa: kontakter med institutionella tjänster.*

### 4.3 Klara Psykiatri

- [ ] **KP-01 · Biträdesrollen (Q-03)** · *senast G0*
  - **Vad:**
    - Bekräfta att Klara Psykiatri AB blir enda personuppgiftsbiträde och operatör från första dagen, och ange juridiskt namn, organisationsnummer och firmatecknare.
    - Bekräfta att Klaras personal inte har någon studieroll, och att rollen som operatör hålls avtalsmässigt och organisatoriskt skild från roller i studien och vården, med åtkomst till klartext bara i nödvändig utsträckning (OSL 10 kap. 2 a §; JF-02 h; KP-07).
    - Om studieklinikerna anställs av Klara, eller om remisser journalförs hos Klara som vårdgivare, behövs ett beslut om hur rollerna hålls isär [ATT FYLLA I: GB-26].
    - Klaras intyg om samarbete (2026-05-18; SRC-APP-27) anger att bolaget avser bidra med "relevant klinisk och/eller organisatorisk kompetens" "efter närmare överenskommelse". Det är en avsiktsförklaring och inget biträdes- eller tjänsteavtal. Får Klaras personal studieroller, till exempel som studiekliniker (Q-08), gäller GB-26.
    - Upphandlingsvägen bedöms av den part som avtalar (PU-04).
  - **Vem:** Klara Psykiatri AB och PUA [ATT FYLLA I: GB-08].
  - **Standardantagande:** Klara Psykiatri AB är enda biträde; personalen har ingen studieroll.
  - **Om det dröjer:** Biträdesavtalet saknar part, driften kan inte avtalas, och roll-PM:et kan inte undertecknas. Staging 2027-03-15 och M1 hamnar då i fara.
  - *Varför människa: åtagandet är bolagets.*
  - Underlag: P-05, P-08, J-06, SB-33.

- [ ] **KP-02 · Förvaltare och teknik, skriftligt besked senast 2027-01-31 (kill-kriterium; RSK-16)** · *2027-01-31*
  - **Vad:** Klara namnger en förvaltare och en ersättare, varav minst en inte är ägaren, som skriftligen godtar TypeScript och PostgreSQL, inklusive databasmodellen i RDR-19, eller anger vad förvaltaren inte kan förvalta.
  - **Vem:** Klara Psykiatri AB [ATT FYLLA I: GB-09].
  - **Standardantagande:** TypeScript godtas. Någon färdig Python/Django-variant hålls inte längre (förenkling 58 i designanalysens rapport, ägarens inriktning 2026-12-11): avböjer förvaltaren skriftligen planerar ägaren om tekniken innan WP02 startar (ADR). Namnger Klara ingen annan än ägaren kvarstår risken med en enda förvaltare, och den anges här. Om modellen i RDR-19 inte kan förvaltas skärs databaslagret ned.
  - **Om det dröjer:** Kill-kriteriet kan inte prövas. WP02 och WP03 ska ha en grön spike 2027-02-19, så ett sent byte kostar omarbete. Vad som gäller om beskedet uteblir är inte beslutat [ATT FYLLA I: GB-10].
  - *Varför människa: åtagande om förvaltning efter projektet (SRC-APP-24).*
  - Underlag: P-07.

- [ ] **KP-03 · Egen VM (Q-26)** · *senast G0*
  - **Vad:** Bekräfta att Klaras förvaltare kan driva en egen svensk IaaS-VM med driftkedjan som portas från journalsystem. Utvärderingen av en hanterad EU-tjänst för plattform eller databas utgår (förenkling 58 i designanalysens rapport, ägarens inriktning 2026-12-11). Frågan om nycklar utanför värden (KMS eller HSM) avgörs av KI:s behöriga företrädare i konsekvensbedömningen senast 2027-05-10 (Q-26). PUA väljer driftleverantören (PU-03).
  - **Vem:** Klara Psykiatri och ägaren; PUA beslutar.
  - **Standardantagande:** Egen VM med driftkedjan som portas från journalsystem.
  - **Om det dröjer:** Provisioneringen (WP05) kan inte börja, och staging 2027-03-15 hamnar i fara.
  - *Varför människa: driftform och förvaltningsförmåga.*
  - Underlag: SB-29.

- [ ] **KP-04 · Produktionsoperatörer och ersättare (Q-23)** · *principer G0; namn G3*
  - **Vad:**
    - Namnge operatörer och ersättare för 2027–2029, inklusive somrar, för en morgonkontroll på högst 5 minuter före första utskicket varje dag med schemalagda utskick, även helger och helgdagar, och de två telefoner som tar emot larmen. Det finns ingen kvällsjour: sändfönstret (preliminärt 07:00–21:45) bevakas av larm, inte av personal, och ett missat utskick blir en kodad avvikelse som aldrig tas igen (RDR-03; förenkling 3 i designanalysens rapport). PI tar ställning till om risken för avvikelser utan kvällsjour godtas; planens standard är ja.
    - Ange vem som har produktionsåtkomst, vem som godkänner återläsningsövningar och vem som gör logguppföljning.
  - **Vem:** Klara Psykiatri; PUA godkänner [ATT FYLLA I: GB-13].
  - **Standardantagande:** Namngiven personal hos Klara, med ägaren som ersättare. Då blir ägaren underbiträde och behöver ett eget avtal.
  - **Om det dröjer:** Ingen kan provisionera staging eller produktion. Ägaren kan inte få produktionsåtkomst utan underbiträdesavtal.
  - *Varför människa: bemanning och behörighet till produktion. Claude Code rör aldrig produktion.*
  - Underlag: P-23, SB-38.

- [ ] **KP-05 · Domäner, SMS-nummer och konton (Q-24)** · *senast G0*
  - **Vad:**
    - Bestäm vem som registrerar och innehar de neutrala domänerna och 46elks-numret, och hur länge efter 2030.
    - Registrera domänerna och beställ 46elks-numret före G0. Det är G0-kriterierna 13 a och 13 b (planen §6); kriterium 13 a får föras vidare till G2 (§3). Domännamnen får inte innehålla "terapistod", "egenvård", "psykiatri" eller "klara" (RDR-21 p. 6).
    - Avgör om journalsystems 46elks-konto kan återanvändas, och Idura-kontot bara om BankID-inloggningen, som inte portas nu, ändå införs (förenkling 31 i designanalysens rapport).
  - **Vem:** PUA eller Klara Psykiatri [ATT FYLLA I: GB-14].
  - **Standardantagande:** Domäner och nummer registreras av PUA eller Klara, aldrig av en privatperson. De behålls minst fem år efter studiens slut och pekar sedan på en statisk informationssida (RDR-21 p. 10).
  - **Om det dröjer:** G0-kriterierna 13 a och 13 b uppfylls inte. Staging saknar värdnamn. Systembeskrivningen kan inte ange värdarna, och risken att gamla länkar kapas kvarstår (RSK-20).
  - *Varför människa: avtal och ägarskap.*
  - Underlag: P-16, P-29, SB-31, SB-35.

- [ ] **KP-06 · Ersättning och kontraktsvärde** · *senast G0*
  - **Vad:** Ange ersättningsmodellen för Klara (självkostnad, annan ersättning eller ingen) och ett uppskattat kontraktsvärde för drift och biträde under projekttiden. Uppgifterna är underlag för upphandlingsbedömningen (PU-04).
  - **Vem:** Klara Psykiatri och PUA [ATT FYLLA I: GB-25].
  - **Standardantagande:** Planen anger inget. Ansökan säger att driftkostnaderna efter projektet avses täcka "faktiska kostnader för underhåll" (s. 8).
  - **Om det dröjer:** Upphandlingsfrågan (JF-08) kan inte besvaras.
  - *Varför människa: kommersiella villkor.*
  - Underlag: J-14, J-15.

- [ ] **KP-07 · Cybersäkerhetslagen och åtskilda roller (Q-27 a; Q-03)** · *senast G0 (G0-kriterium 17)*
  - **Vad:**
    - Ange skriftligt om Klara Psykiatri AB är en verksamhetsutövare som omfattas av cybersäkerhetslagen (2025:1506), till exempel som vårdgivare (SRC-LAW-13, EXT).
    - Beskriv hur rollen som operatör hålls avtalsmässigt och organisatoriskt skild från varje roll i studien eller i vården: vilka personer som har produktionsåtkomst, och att ingen av dem ger återkoppling, granskar, håller informationssamtal eller beslutar om export. Prövningen enligt OSL 10 kap. 2 a § och lag (2020:914) gäller om driftuppdraget endast avser teknisk bearbetning eller teknisk lagring för myndighetens räkning. Att biträdets personal tar del av uppgifter i läsbar form som en del av det arbetet gör inte att uppdraget faller utanför bestämmelsen (prop. 2022/23:97); ett uppdrag som innehåller något utöver tekniska moment gör det (prop. 2019/20:201), och åtkomst till klartext bör bara ges i den utsträckning som är absolut nödvändig. Den verkliga risken är personal hos Klara Psykiatri som också har en roll i studien eller i vården.
  - **Vem:** Klara Psykiatri AB; PUA dokumenterar sin olämplighetsprövning, som standard i ett avsnitt i utkastet till konsekvensbedömning, preliminärt vid G0 (RDR-21 p. 3) [ATT FYLLA I: GB-36].
  - **Standardantagande:** Klaras personal har ingen studieroll (Q-03). Leverantörskedjan bedöms innan leverantörerna väljs (Q-27 a).
  - **Om det dröjer:** G0-kriterium 17 uppfylls inte. Om Klaras personal också har roller i studien eller vården kan driftuppdraget falla utanför OSL 10 kap. 2 a § (JF-02 h).
  - *Varför människa: bolagets egen ställning och bemanning.*
  - Underlag: J-06, JF-02, JF-09.

### 4.4 Personuppgiftsansvarig och dataskyddsombud

- [ ] **PU-01 · Behörig företrädare och dataskyddsombud** · *senast G0*
  - **Vad:** Utse PUA:s behöriga företrädare enligt delegationsordningen, med referens till delegationen. Företrädaren fyller i kolumnen "Controller signatory" för RDR-11, -15, -18 och -21 och beställer rättsutlåtandena. Namnge dataskyddsombudet och datum för konsultation. Delegationen ska också omfatta de särskilda gallringsbeslut som KI:s rutin lägger hos PUA, svaren i arkivkontrollen (planen §13) och bekräftelse av poster i registret för designunderlag (G0-kriterium 18).
  - **Vem:** KI som PUA [ATT FYLLA I: GB-05, GB-06].
  - **Standardantagande:** PI:s delegation som forskningsledare täcker normalt inte dessa beslut (RDR, godkännandetabellen). Dataskyddsombudet ger råd men beslutar inte (GDPR art. 38.6 och 39; EXT — verifieras mot primärkälla).
  - **Om det dröjer:** RDR-11, -15, -18 och -21 kan inte godkännas, och FH-04 saknar beställare.
  - *Varför människa: organisationens delegationsordning.*
  - Underlag: J-26, P-27, SB-02.

- [ ] **PU-02 · Godkänner KI studiesystemet som lagring för forskningsdata, eller kräver KI egen drift?** · *senast G0 (ADR-utlösare)*
  - **Vad:** KI:s regler kräver att personuppgifter och känslig information lagras i system som KI har godkänt (SRC-GUIDE-27; SRC-GUIDE-28, Anvisningar 2.2; jfr SRC-GUIDE-24 §5 och §6.2). KI beskriver sina vanligaste lagringsformer på sidan "Lagra och dela filer" (SRC-GUIDE-28); vilken lista över godkända system som SRC-GUIDE-24 §6.2 avser frågas KI (Q-04). Sidan "Servrar och lagring" (uppdaterad 2026-12-08; SRC-GUIDE-28) finns nu i underlaget, men den är ITA:s tjänstekatalog över servrar och lagring och inte en lista över godkända system, så frågan kvarstår. För alternativet drift hos KI anger sidan att en virtuell server (PaaS) säkerhetskopieras med en ögonblicksbild per dygn som sparas i 30 dagar, att ITA inte sköter installation, drift eller support av applikationer, som beställaren i stället ansvarar för, och att servern bara får administreras från KI:s nätverk eller via VPN; externa parter behöver ett supportkonsultkonto. Ange om det biträdesdrivna studiesystemet kan godkännas för denna studie och vem hos KI som godkänner, eller om KI i stället kräver drift i den egna infrastrukturen eller anvisar en plattform. KI:s godkännande avgör också om biträdets tjänst räknas som upphandlad, inköpt eller tillhandahållen av KI (Anvisningar om informationssäkerhet 1-143/2025 avsnitt 2.1; Q-22). Gäller avsnitt 2.3 i anvisningarna (KI:s centrala lösningar används i första hand, annan lagring bara i undantagsfall) studiesystemet? Om ja: godtar KI det biträdesdrivna systemet som ett undantag, eftersom KI:s centrala lösningar, även ITA:s serverlösningar som PaaS-servrar, inte är möjliga för studien, och vem hos KI dokumenterar skälet? Godtar KI lösenord och TOTP som personalens flerfaktorsautentisering (MCFFS 2026:11 4 kap. 17 §; SRC-LAW-13, EXT), eller kräver KI:s anvisningar e-legitimation för personalen? Planens standard är lösenord och TOTP; BankID via Idura portas bara om KI kräver e-legitimation eller om JF-01 finner att återkopplingen är vård (planen §7.4; förenkling 31 i designanalysens rapport).
  - **Vem:** KI:s behöriga företrädare tillsammans med PI [ATT FYLLA I: GB-24].
  - **Standardantagande:** KI godkänner studiesystemet skriftligt för denna studie vid G0, och godkännandet förs in i roll-PM:et; inget krav på drift hos KI. Svensk IaaS via biträdet. Om KI kräver egen drift eller en anvisad plattform planeras driften om, och REDCap används i så fall endast på personalsidan (ADR). Upphandlingsfrågan för biträdet kan då falla bort. Gäller avsnitt 2.3 dokumenterar KI skälet för undantaget; godtar KI det inte planeras driften om (ADR-utlösare).
  - **Om det dröjer:** PU-03, KP-03 och staging står still. Godkänner KI inte ett biträdesdrivet system planeras driften om vid G0 (ADR-utlösare).
  - *Varför människa: KI:s regler för lagring av forskningsdata och organisationens it-styrning.*
  - Underlag: J-24, P-13.

- [ ] **PU-03 · Driftleverantör och underbiträden (Q-04; RDR-21 p. 1)** · *drift G0; backup och 46elks G3*
  - **Vad:**
    - Välj driftleverantör: ett svenskägt bolag med svenskt datacenter, ISO 27001 och avtal enligt GDPR art. 28 (EXT — verifieras mot primärkälla). Kandidater är GleSYS, Binero, City Network, Bahnhof och Safespring. Leverantören namnges i underbiträdeslistan och registerförteckningen innan G0 stängs (BL-40) [ATT FYLLA I: GB-11].
    - Bedöm leverantörskedjan enligt cybersäkerhetslagen 2 kap. 3 § p. 4 innan biträde, drift, backup och 46elks väljs (Q-27 a; SRC-LAW-13, EXT; G0-kriterium 17). Underlag: checklistan i bilagan till biträdesavtalet (alla krav och allmänna råd i MCFFS 2026:11 4 kap. 1–4 §§, vidareförda till underbiträden, med en granskningsklausul) och tabellen över leverantörskedjan (varje leverantör och programvarukälla med roll, uppgifter, plats, certifiering, underleverantörer, reservväg och incidentkontakt), som DBR-002 föreslår; KI undertecknar sin egen bedömning. KI bekräftar sin egen ställning enligt lagen (Q-27). Region Stockholms ställning har betydelse bara om regionen avtalar.
    - Senast G3 behövs backupleverantör med Object Lock, ett beslut om 46elks roll med ett undertecknat avtal och KI:s beslut om planens standard att ingen andra SMS-leverantör granskas eller avtalas i förväg, utan att ett byte förbereds först vid en utlösare (RDR-21 p. 2) [ATT FYLLA I: GB-32]. 46elks anger offentligt att bolaget som registrerad teleoperatör är personuppgiftsansvarigt, att dess allmänna villkor tillsammans med LEK och PTS regler ersätter ett separat avtal, och att bolaget ska anges som personuppgiftsansvarigt. Det publicerar inget biträdesavtal, men enligt bolagets llms.txt kan ett undertecknat biträdesavtal lämnas på begäran, om kunden är rättsligt skyldig att ha ett undertecknat biträdesavtal (SRC-GUIDE-29). KI:s behöriga företrädare väljer, med dataskyddsombudet konsulterat:
      - (a) 46elks som självständigt personuppgiftsansvarig i operatörsrollen, med en analys som uttryckligen omfattar kontohistoriken och lagrade inkommande SMS; eller
      - (b) ett biträdesavtal som begärs från 46elks, så att ett avtal enligt art. 28.3 täcker lagringen utöver själva överföringen. Tecknar biträdet avtalet krävs vidareförda villkor enligt art. 28.4 och PUA:s skriftliga förhandsgodkännande (RDR-21 p. 2; JF-16).

      Vem som undertecknar avtalet med 46elks avgör KI:s behöriga företrädare (Q-22); rekommenderad standard: biträdet, om inte KI tecknar själv. Oavsett roll gäller planens skydd: ett eget studiekonto, `dontlog=message`, kontohistoriken avslagen eller inställd på kortast möjliga tid, och kopior hos 46elks raderade när studiesystemet har lagrat dem, i den mån tjänsten tillåter det (RDR-21 p. 8). Om donatorsystemets förfrågan till 46elks daterad 2026-03-09 skickades, och om den besvarades, är inte verifierat (K-04, K-05; BL-39).
    - Den externa driftsövervakaren får två telefonnummer till personalen för larmen och blir därmed troligen underbiträde för personaluppgifter. Den namnges med underbiträdena innan den får numren, senast vid G3, och bedömningen dokumenteras (planen §7.8; roll-PM:et §7 och P-17; förenkling 3).
  - **Vem:** KI som PUA, med biträdet.
  - **Standardantagande:** Svensk IaaS plus Object Lock hos en andra svensk eller EU-baserad leverantör, godkänd av KI (PU-02). 46elks roll beslutad och avtalet undertecknat senast G3 (Q-04; RDR-21 p. 2), med ett eget studiekonto (Q-24) och skydden ovan. Ingen leverantör med huvudkontor i USA i något dataflöde.
  - **Om det dröjer:** G0-kriterium 1 och 9 uppfylls inte, staging 2027-03-15 och M1 hamnar i fara, och utan beslut om 46elks roll och avtal passeras inte G3 (RSK-10).
  - *Varför människa: val av leverantörer och 46elks roll är PUA:s beslut.*
  - Underlag: P-13, P-14, P-15, J-07, J-09, SB-29, SB-30, SB-34.

- [ ] **PU-04 · Upphandlingsväg för biträde och drift (Q-03, del; JF-08)** · *senast G0*
  - **Vad:** Bestäm upphandlingsvägen enligt LOU för biträdet och driften. Undantaget för forsknings- och utvecklingstjänster i LOU 1 kap. 5 § gäller bara FoU-tjänster, inte drift, hosting eller biträdesavtal (SRC-LAW-15; EXT — verifieras mot primärkälla).
  - **Vem:** Den part som avtalar, med juristens svar på JF-08 [ATT FYLLA I: GB-12].
  - **Standardantagande:** Planen anger ingen väg. Vem som är upphandlande myndighet beror på vem som betalar och avtalar med Klara Psykiatri och driften, KI eller Region Stockholm som medelsförvaltare (Q-22; JF-15), och den parten bedömer vägen (RDR-21 p. 5).
  - **Om det dröjer:** G0-kriterium 12 uppfylls inte. Inget avtal kan tecknas, och roll-PM:et kan inte undertecknas.
  - *Varför människa: rättslig bedömning och inköpsbeslut.*
  - Underlag: P-06.

- [ ] **PU-05 · RDR som kräver PUA:s underskrift** · *RDR-21 G0/G3; RDR-11, -15, -18 G3*
  - **Vad:** Ta ställning till RDR-21: hosting, underbiträden, sekretess vid utkontraktering, backup mot radering, en instans per PUA. Delen om driften behövs vid G0. Ta sedan ställning till RDR-11, -15 och -18 före G3, när rättsutlåtandena har kommit.
  - **Vem:** PUA:s behöriga företrädare, PI och operatören; dataskyddsombudet konsulteras.
  - **Standardantagande:** Alla är `proposed`. RDR-11 är blockerad i väntan på JF-01.
  - **Om det dröjer:** G3 passeras inte. Krav i WP02, WP03, WP05, WP15 och WP16 får inte status `implemented`.
  - *Varför människa: beslut om registerföring, rättigheter, gallring och underbiträden fattas enligt PUA:s delegationsordning.*
  - **Föreslaget, vilande (förenkling 48):** en underskriftssida per grind för de RDR som grinden kräver, undertecknad av PI, operatören och, för RDR-11, -15, -18 och -21, KI:s behöriga företrädare, med en karta från varje operativ punkt i de fyra RDR:erna till klausulen i det undertecknade biträdesavtalet, DPIA:n, gallringsbeslutet eller säkerhetsrutinen, och med de samlade bekräftelserna av poster i registret för designunderlag. KI registrerar sidan, och kodförrådet behåller dess referens och SHA-256. Förslaget ändrar en rutin för informationshantering och vilar tills KI:s arkivansvarig har svarat i ändringsposten `../changes/CHG-0001.md` (arkivkontrollen, planen §13); om formen godtas avgör PI och KI:s behöriga företrädare. Till dess godkänns RDR:erna i godkännandetabellen som den står.

- [ ] **PU-06 · DPIA, registerförteckning och integritetsinformation: ansvar och tidplan** · *plan G0; slutsats om kvarstående risk senast 2027-05-10 (M-DPIA); undertecknat G3*
  - **Vad:** Utse ansvarig och sätt en tidplan för studiens konsekvensbedömning (DPIA), KI:s registeranmälan och integritetsinformationen (en sida för alla åldrar). Konsekvensbedömningen görs enligt KI:s anvisningar för konsekvensbedömning avseende dataskydd (Dnr 1-282/2022): den som ansvarar för projektet svarar för att den görs, dokumentationen sparas i projektet, och KI:s dataskyddsombud kan bistå med råd. Integritetsinformationen följer KI:s anvisningar om information till den registrerade, och underlaget till registerförteckningen blir svaren i KI:s registeranmälan (SRC-GUIDE-27). Konsekvensbedömningen krävs innan behandlingen påbörjas, dvs. före den första prospektposten (RC-18; GDPR art. 35.1; EXT — verifieras mot primärkälla). Planen kräver att DPIA:n senast 2027-05-10 har en slutsats om huruvida hög kvarstående risk finns. Det ger enligt planen tid för ett förhandssamråd med IMY före G3, som kan ta upp till 8 + 6 veckor (GDPR art. 36.2; EXT — verifieras mot primärkälla; planen §6, M-DPIA; RSK-15).
  - **Vem:** KI som PUA genom behörig företrädare; PI svarar enligt KI:s anvisningar för att konsekvensbedömningen görs och för registeranmälan; dataskyddsombudet ger råd. Vem som undertecknar DPIA:n, och när dataskyddsombudets råd inhämtas (art. 35.2), bestäms [ATT FYLLA I: GB-31].
  - **Standardantagande:** KI äger konsekvensbedömningen. Operatören levererar ett underlagspaket (WP19-T06), som ordnas efter avsnitten i KI:s mall. Biträdesavtalet skrivs som en studiebilaga till KI:s egen mall för personuppgiftsbiträdesavtal om KI kräver en sådan, annars som det anpassade Egenvård-avtalet; arkivklausulerna följer med ordagrant som en fast arkivbilaga (WP19-T05). Incidentrutinen följer KI:s rutin och blankett om sådana finns (WP19-T10). Vilka mallar som gäller frågas i det samlade utskicket till KI (§8 a).
  - **Om det dröjer:** Om M-DPIA missas och förhandssamråd krävs kan pilotstarten (G3) inte hållas. Utan undertecknad DPIA passeras inte G3.
  - *Varför människa: konsekvensbedömningen och informationen är PUA:s egna dokument.*

- [ ] **PU-07 · Låsperiod för Object Lock och kriterier för lagringstid (Q-17 a)** · *senast G2*
  - **Vad:** Bestäm låsperioden för säkerhetskopiorna och de kriterier för lagringstid som ska anges i informationstexterna och biträdesavtalet. Ange också att en radering får verkan först när säkerhetskopian löper ut (RDR-21 p. 4). Kriterierna följer raderna i KI:s dokumenthanteringsplan v1.11 enligt tabellen i RDR-18 p. 11 (SRC-LAW-29); tills KI:s arkivansvarig har bekräftat kartläggningen används kriteriebaserade formuleringar.
  - **Vem:** PUA, med biträdet [ATT FYLLA I: GB-32].
  - **Standardantagande:** Planen anger ingen period. G2 kräver beslutet (planen §6, §7.8).
  - **Om det dröjer:** G2 passeras inte, och informationstexterna i pilotansökan kan inte ange lagringstid eller kriterierna för den.
  - *Varför människa: bevarande och gallring beslutas av PUA.*
  - Underlag: P-14, J-08, JF-14, SB-30.

- [ ] **PU-08 · Skicka frågelistan till KI:s arkivansvarig (WP19-T15)** · *senast G0; svar per fråga enligt listan*
  - **Vad:** Skicka frågelistan (`frågor-till-KI-arkivansvarig.md`, KA-01…KA-14) till KI:s arkivansvarig. Svaren förs in i listans svarsregister (§4) och, för KA-rader som besvarar en Q-rad (Q-17, Q-39, Q-40), även i §7 nedan. Listan ber KI bekräfta kartläggningen av studiens handlingstyper mot KI:s dokumenthanteringsplan v1.11 (RDR-18 p. 11; SRC-LAW-29), besluta om de typer som ingen rad täcker, ange formaten i KI:s bevarandestrategi, svara i arkivkontrollen vid ändringar och ange var arkivpaketet förvaras (Q-17, Q-39). Samrådet med Regionarkivet och brev F utgår (ägarens inriktning 2026-12-11; OD-2, OD-3).
  - **Vem:** PI skickar; KI:s arkivansvarig svarar.
  - **Standardantagande:** Tills KI har svarat gäller de strikta standardantagandena: ingen handling gallras utan ett registrerat KI-beslut, och arkivexporter innehåller ingen JSON eller Markdown. Innan KI upphandlar eller tar systemet i drift ser KI till att systemet medger att handlingar kan överföras till andra system och gallras (arkivförordningen 19 a §; SRC-LAW-05), och KI:s bevarandestrategi anger formaten före drift (RA-FS 2009:1 3 kap. 2 §; SRC-LAW-25).
  - **Om det dröjer:** Kartläggningen och formaten kan inte bekräftas till G3 för pilotens handlingstyper och till G4 för övriga. Ett obesvarat ärende i arkivkontrollen stoppar ändringar av lagringen.
  - *Varför människa: arkivfrågorna besvaras av KI:s arkivansvarig.*
  - Underlag: P-25, P-26, P-36, `frågor-till-KI-arkivansvarig.md`.

- [ ] **PU-09 · KI:s arkivansvarig; intyg om ansvarsfördelning med medelsförvaltaren** · *senast G0 (G0-kriterium 14)*
  - **Vad:** Namnge KI:s arkivansvarig (roll). Studiehandlingarna ingår enligt lag i KI:s arkiv (arkivlagen 3 och 4 §§; SRC-LAW-05). Ange om KI kräver sitt intyg om ansvarsfördelning, eller ett annat skriftligt avtal om ansvaret för forskningsdata, med Region Stockholm som medelsförvaltare. Enligt KI:s riktlinjer är det viktigt att avtal som reglerar samverkan och ansvar för forskningsdata upprättas när forskningen bedrivs i samarbete med andra lärosäten eller aktörer (SRC-GUIDE-24 §3). KI:s dokumenthanteringsplan har raden "Intyg om ansvarsfördelning" i process 4.4, och KI:s sida om diarieföring anger att ett sådant intyg ska upprättas mellan KI och Karolinska Universitetssjukhuset vid forskningsstudier som kräver etikansökan (SRC-LAW-29); om det gäller även med Region Stockholm som medelsförvaltare är frågan. Om roll-PM:et undertecknas efter 2027-01-01 anger det att ingen studiehandling fanns före undertecknandet.
  - **Vem:** KI:s behöriga företrädare; KI:s arkivansvarig konsulteras [ATT FYLLA I: GB-38].
  - **Standardantagande:** Roll-PM:et anger KI:s arkivansvar, och KI:s intyg används om KI:s rutin kräver det. En arkivredogörare anges bara om KI har en motsvarande roll.
  - **Om det dröjer:** G0-kriterium 14 uppfylls inte, och frågelistan (PU-08) saknar mottagare.
  - *Varför människa: arkivansvaret och avtal med andra parter är KI:s.*
  - Underlag: P-36, P-37, P-43.

- [ ] **PU-10 · Registrering av studiesystemets handlingar (Q-38; JF-18)** · *utlåtande beställt G0; beslut senast G3*
  - **Vad:** Låt KI:s registrator bedöma om systemets liggare kan vara register för de handlingstyper som finns i kartan över bevarande: inkomna (formulärsvar, inkommande SMS, samtycken, avbrott, intresseanmälningar) och upprättade (programmets SMS, klinikernas meddelanden). Projektet diarieförs, och KI:s dokumenthanteringsplan markerar bland annat Tillbakadragande av samtycke och begäranden om radering och registerutdrag för diarieföring (SRC-LAW-29). Enligt KI:s sida om diarieföring av forskningshandlingar ligger huvudansvaret för att lämna handlingarna till registratorn på forskaren. Bestäm när ett SMS anses ha kommit in (JF-18 b).
  - **Vem:** KI:s registrator [ATT FYLLA I: GB-39].
  - **Standardantagande:** Ett ärende per delstudie, kopplat till etikansökan. Liggarna är register om registratorn godtar det, med ett utdrag ur registret utan innehåll och identitet (REQ-DAT-014; IPS-rad F-31); annars diarieförs de handlingar som planen markerar en och en. Godtar registratorn inte liggarna dras REQ-DAT-014 tillbaka.
  - **Om det dröjer:** G3 passeras inte (planen §6).
  - *Varför människa: registrering är myndighetens skyldighet.*

- [ ] **PU-11 · Förvaring av arkivpaketet 2030 till omkring 2040 (Q-39)** · *senast G4*
  - **Vad:** KI anger att KI i dag inte har något elektroniskt system för arkivering av digitala forskningsdata (SRC-LAW-29). Bestäm vilken lagring hos KI som tar emot paketet vid G7, åtkomst och skydd, hur sökningar enligt OSL och art. 15 görs utan `studyctl`, vem som gallrar och dokumenterar vid varje frist, och vad det kostar (Q-22).
  - **Vem:** KI:s arkivansvarig; kostnaden med PI [ATT FYLLA I: GB-40].
  - **Standardantagande:** Ett steg (RDR-18 p. 8): vid G7 går hela paketet till den lagring hos KI som KI:s arkivansvarig anvisar, med KI:s kvittens. KI:s arkivarie för in det i KI:s arkivredovisning. Handlingar med frist stannar hos KI tills de gallras enligt KI:s beslut. En eventuell senare leverans till Riksarkivet är KI:s sak (arkivförordningen 16 a och 17 §§; SRC-LAW-05).
  - **Om det dröjer:** Arkivplanen kan inte bli slutlig vid G4, och G7 saknar mottagare.
  - *Varför människa: förvaring och kostnad är KI:s beslut.*

- [ ] **PU-12 · Ändamål för åtgärder som rör deltagaren (Q-41; JF-23)** · *utlåtande beställt G0; princip senast G2; säkerhetsrutinen senast G3*
  - **Vad:** Ange vilket ändamål och vilken grund enligt art. 6 och 9 som bär varje åtgärd som studien vidtar i fråga om en deltagare: protokollstyrd återkoppling (RDR-05), säkerhetskontakter och hänvisningar (RDR-10), rådet att själv kontakta företagshälsovård och orosanmälan enligt socialtjänstlagen 19 kap. 1 §. Uppgifter som behandlas enbart för forskning får bara användas för sådana åtgärder om det finns synnerliga skäl med hänsyn till vitala intressen (dataskyddslagen 4 kap. 3 §; SRC-LAW-03, EXT).
  - **Vem:** PUA; dataskyddsombudet ger råd.
  - **Standardantagande:** Tills utlåtandet kommer anges genomförande av insatsen och säkerhet som egna ändamål vid sidan av forskningen i registerförteckningen, DPIA-underlaget och informationstexterna (Q-41).
  - **Om det dröjer:** G2 passeras inte (planen §6). Om återkopplingen bara kan grundas på forskningsändamålet kan den inte ges som planerat (RDR-05).
  - *Varför människa: ändamål och rättslig grund är PUA:s beslut.*
  - Underlag: JF-03 g, JF-04 h, JF-23.

- [ ] **PU-13 · Metoden och registret för designunderlag (`../regulatory/design-basis-method.md`, `../regulatory/design-basis-register.md`)** · *genomgång och leverans G0; bekräftelse av poster innan de används utanför utveckling och CI (senast G3 och G5, eller före en punkt där ändringen inte längre kan tas bort)*
  - **Vad:** Gå igenom metoden och registret och ta emot dem, tillsammans med ägarens inriktningar ur `../progress.md`, som PDF/A för registrering. Metoden beskriver hur utvecklaren föreslår att en regelfråga avgörs i utformningen utan rättsutlåtande. Det sker på något av fyra sätt:
    - genom praxis som är minst lika sträng som de andra rimliga tolkningarna;
    - genom den strängare tolkningen när ändringen är liten;
    - genom en robust utformning;
    - genom att en mildare praxis läggs fram för PUA:s beslut.

    Varje förslag förs in i registret med fråga, tolkningar, underlag, kostnad, omprövningsvillkor och vem som ska bekräfta. Ange vem som bekräftar poster för PUA:s eller forskningshuvudmannens räkning, med delegationsreferens:
    - den behöriga företrädaren för dataskydd, sekretess och utlämnande, och för poster som vilar på mildare praxis;
    - arkivansvarig för arkiv;
    - registrator för registrering enligt OSL 5 kap.;
    - PI enligt delegation för etikgodkännandets omfattning;
    - för en fråga i planens §15: den som svarar enligt §7 nedan;
    - för avsett ändamål enligt MDR: utfärdaren av avsiktsförklaringen tillsammans med PI.

    Bekräftelsen kan ges för en registerversion i taget, i ett daterat dokument som anger version, commit och PDF/A-filens SHA-256.

    Registret v0.7 har 27 poster, alla med status `proposed`. Efter grund: praxis DBR-004, DBR-006, DBR-018, DBR-020 och DBR-022; strängare tolkning DBR-001, DBR-005, DBR-011, DBR-012, DBR-013, DBR-017, DBR-019, DBR-021, DBR-023 och DBR-024; robust utformning DBR-002, DBR-003, DBR-007, DBR-008, DBR-009, DBR-010, DBR-014, DBR-015, DBR-016, DBR-025, DBR-026 och DBR-027, av vilka ägaren valde DBR-003, DBR-015, DBR-016 och DBR-025 (OD-12). Ingen post vilar på mildare praxis.
  - **Vem:** PUA:s behöriga företrädare, arkivansvarig och registrator; PI för etikfrågorna. Dataskyddsombudet ger råd men bekräftar inte. Vem som bekräftar för vilket regelverk, med delegationsreferens: [ATT FYLLA I: GB-41].
  - **Standardantagande:** Ägaren beslutar bara att ett förslag byggs i utveckling och CI. Ingen funktion som en obekräftad post styr tas i bruk utanför utveckling och CI (inte i staging eller produktion). Tystnad räknas inte som bekräftelse.
  - **Om det dröjer:** Poster kan inte bekräftas, och funktioner som vilar på dem kan inte slås på vid G3 och G5 (planen §6).
  - *Varför människa: hur personuppgifter och allmänna handlingar hanteras beslutas av PUA, inte av utvecklaren.*
  - Underlag: REQ-DOC-010; ägarens inriktningar 2026-12-10 (`../progress.md`); roll-PM:et §3.3 p. 12 (P-42).

**Senare grindar — standardantagandet gäller tills vidare**

| Punkt | Vad | Standardantagande | Senast | Om det dröjer | Varför människa |
|---|---|---|---|---|---|
| Q-17 b | KI:s beslut för typer som ingen rad i KI:s dokumenthanteringsplan täcker (särskilt gallringsbeslut; RA-FS 1999:1 5 och 8 §§), bland annat uppgifter om prospekt som aldrig deltar; PI:s KI-blankett "Bevarande eller gallring av forskningsdata" vid projektets slut (process 4.4) | Ett KI-beslut per typ, med de tidigare raderna A–N som förslag: för prospekt som aldrig deltar tre månader (RDR-12 p. 8; JF-07); övriga typer bevaras tills KI har beslutat | G3 för prospekt: ett registrerat KI-beslut innan det första prospektet registreras, eller ett kriterium kopplat till en milstolpe i informationstexterna; bara i sista hand att uppgifterna sparas tills KI har beslutat (planen §6). Kopior hos SMS-leverantören (RDR-18 p. 11 rad 12): G3, före det första SMS:et till en deltagare. Övrigt G4; lottningslistans importfil (rad 10) i alla fall före importen | Uppgifterna samlas från pilotstarten utan beslut om gallring | Arkivrättsligt beslut av KI; PI för blanketten (SRC-LAW-25, SRC-LAW-29; EXT) |
| Q-17 c | Format som KI anger i sin bevarandestrategi före drift (RA-FS 2009:1 3 kap. 1–2 §§), och eventuella leveransinstruktioner från KI | Den strikta listan i `CLAUDE.md` och RDR-18 p. 8: XML med schema eller CSV med lodstreck som avgränsare, PDF/A, UTF-8-text och WARC 1.1 för webbsidor (WACZ först när KI:s arkivansvarig har godtagit formatet, eftersom ett WACZ-paket innehåller indexfiler i JSON; DBR-017); inte JSON eller Markdown. Frågan ställs i frågelistan vid G0 (PU-08) | G3 för pilotens typer; slutligt G4 | Arkivpaketet saknar format (RDR-18 p. 8) | KI:s arkivansvar (SRC-LAW-05, SRC-LAW-25; EXT) |
| Q-17 d | Arkivform för elektroniska samtycken: PDF/A vid samtycket, eller vid arkivexporten ur den oföränderliga liggaren | En PDF/A-återgivning per deltagare vid varje arkivexport (REQ-DAT-016; JF-21). Återgivaren byggs (OD-12) med utlösaren vid samtycket avslagen, om inte KI:s arkiv kräver den | G3 (före första samtycket) | Samtyckeshandlingen saknar arkivform | Arkivrättslig bedömning av KI (SRC-LAW-25; EXT) |
| Q-17 e | Vem som verkställer gallring av en informationstyp, och vilka kodade fält som finns kvar | Operatören inom den tid som bilagan till biträdesavtalet anger, på KI:s registrerade beslut; resultatet visas för KI i personalwebben; ansvaret för innehållet stannar hos KI (RA-FS 2009:1 1 kap. 10 §) | G4 | Gallringsbeslut kan inte verkställas | KI:s beslut (SRC-LAW-25; EXT) |
| Q-27 b | Incidentfrist enligt cybersäkerhetslagen (2025:1506) för biträdets underrättelse; delen om leverantörskedjan (a) är en G0-punkt (PU-03) | Godtas i bilagan till biträdesavtalet; utan onödigt dröjsmål och högst 8 timmar tills KI:s incidentrutin finns, så att KI, om lagen omfattar KI, hinner lämna sin upplysning till FRA:s CSIRT inom 24 timmar; KI anger sin ställning enligt lagen. Biträdets sida föreslås i DBR-013 (första underrättelse inom 1 timme från att en namngiven operatör misstänker en incident, skriftlig inom 8 timmar eller bilagans kortare frist, avbrott över 1 timme räknas) och DBR-014 (bilagans och operatörsavtalets klausuler); KI:s egen frist beslutar KI | G3 | Bilagan kan inte undertecknas (SRC-LAW-13; EXT — verifieras mot primärkälla) | PUA:s egna förpliktelser |
| Q-15 (del) | Vem som publicerar tillgänglighetsredogörelserna för deltagarsidorna och för personalwebben (DBR-003); om KI:s policy godtar egen granskning som utvärderingsmetod (DBR-004); adressen till KI:s befintliga meddelandefunktion och myndighetens exakta namn | PUA publicerar redogörelserna, rekryteringsdomänens från G4 (ägarens inriktning 2026-12-11, beslut (c)); egen granskning godtas; KI:s befintliga meddelandefunktion används, och ingen egen funktion byggs på studiens domäner | G2 för policyn, adressen och namnet; G3 för publiceringen | Redogörelserna är ett G3-kriterium (REQ-ACC-002). Godtar KI inte egen granskning köps en extern granskning, en kostnad under Q-22 | Publicering i PUA:s namn; KI:s egen policy |
| Export | Lagringsplats och mottagarnyckel för exporter; säker kanal för arkivpaketet | Hos KI, i lagring som KI har godkänt (PU-02), aldrig via e-post (RDR-18) | G3 | Ingen export kan levereras | Lagring och nyckelinnehav hos PUA beslutas av PUA (P-25, SB-40) |

### 4.5 Statistiker och listframtagare

- [ ] **ST-01 · Utse listframtagaren och studiens statistiker och bekräfta listframtagarens oberoende (Q-11)** · *rekommenderas före G2; senast G4*
  - **Vad:** Planen §3 har två skilda roller:
    - **Listframtagaren** (oblindad) tar fram tilldelningslistan utanför systemet med dokumenterat skript och slumpfrö, skriver randomiseringsplanen, lägger listans SHA-256 i studiepärmen och tar emot avstämningsrapporten. Listframtagaren behöver inte vara statistiker: det kan vara en person i forskargruppen utan roll i rekrytering, behörighetsbedömning, återkoppling, uppföljning eller analys, eller Karolinska Trial Alliance om KTA bara levererar en listfil (pris anges; brev D skickas bara om ingen oberoende person finns). Om KTA levererar listan får KTA ingen avstämningsrapport; PI utser då en person i forskargruppen som tar emot den (planen §3; RDR-14).
    - **Studiens statistiker** (blindad) analyserar det blindade utfallspaketet och får aldrig tilldelningslistan, avstämningsrapporten eller nyckelfilen.

    Ansökan anger att en medsökande bidrar med statistisk kompetens (s. 6). Om den personen blir studiens statistiker kan hen inte också vara listframtagare. Någon andra statistiker behövs inte.
  - **Vem:** PI utser; listframtagaren och studiens statistiker bekräftar [ATT FYLLA I: GB-22]. PI anger också deras arbetsgivare (J-31, JF-22 a).
  - **Standardantagande:** En person i forskargruppen utan de nämnda rollerna är listframtagare; KTA tillfrågas bara om ingen sådan finns. Båda utses av PI (planen §3); senast G4 (P-22).
  - **Om det dröjer:** Ingen kan ge råd om RDR-20 före G2 (ST-03), och randomiseringsplanen till G4 dröjer.
  - *Varför människa: utnämning och jävsbedömning.*

- [ ] **ST-02 · Randomiseringsplan: strata och blockstorlekar (Q-11)** · *senast G4*
  - **Vad:** Bestäm strata och blockstorlekar, med högst fyra strata och endast variabler som inte gäller hälsa (RDR-14; REQ-RND-008). Ta fram minst dubbelt så många platser per stratum som förväntat.
  - **Vem:** Listframtagaren; PI godkänner.
  - **Standardantagande:** Självrapporterat kön, där små kategorier slås ihop, och eventuellt en åldersgrupp (16–19 / 20–25 år); slumpmässigt varierande blockstorlekar som listframtagaren anger i randomiseringsplanen, aldrig storlek 2 (RDR-14 p. 1).
  - **Om det dröjer:** Randomiseringsplanen saknas vid G4, och WP14:s operationella kvalificering kan inte göras.
  - *Varför människa: metodbeslut som ska vara oberoende av systemet.*

- [ ] **ST-03 · Primärt utfall och skattningsmål efter crossover (Q-12, del; RDR-20)** · *råd före G2; skattningsmål senast G4*
  - **Vad:**
    - Ge PI råd om det primära utfallsmåttet före G2 (FH-11).
    - Definiera skattningsmålen i analysplanen (SAP). Det primära tidsfönstret är T1. Efter crossover är T2–T4 inte randomiserade kontraster.
    - Bestäm om en mätpunkt T1b för väntelistan behövs, och hur sena T4-svar hanteras.
  - **Vem:** Studiens (blindade) statistiker; PI beslutar.
  - **Standardantagande:** RDR-20 med primärt utfall vid T1. T1b stöds om protokollet vill.
  - **Om det dröjer:** G2-kriteriet om primärt utfall riskerar att missas, och G4 saknar skattningsmål.
  - *Varför människa: statistisk analysplan.*

**Senare:** Listframtagaren tar fram randomiseringslistan utanför systemet, med dokumenterat skript och slumpfrö, och lämnar den förseglad. Listans SHA-256 läggs i studiepärmen (TMF) före uppladdning. Detta sker senast G5 (playbook §8; RDR-14). Listframtagaren, eller den person i forskargruppen som PI utser om KTA levererar listan (ST-01), stämmer av använda platser mot tilldelningar vid fasta tillfällen: efter de första cirka 20 tilldelningarna i RCT:n, efter varje driftsättning eller ändring under rekryteringen som rör tilldelning, behörighet eller strata, vid cirka 80 tilldelningar och vid båda låsningarna (RDR-14 p. 6).

## 5. Kill-kriterier och stoppvillkor före 2027-03-31

ADR:en anger inte vem som avgör de daterade kriterierna. Kolumnen "Vem avgör" är därför ett förslag som bekräftas vid G0-mötet (GB-29).

| Datum | Utlösare (ADR) | Åtgärd enligt ADR | Vem avgör | Punkt |
|---|---|---|---|---|
| 2027-01-31 | Klaras förvaltare avböjer TypeScript skriftligen | Ägaren planerar om innan WP02 startar; ingen färdig Python/Django-variant hålls (förenkling 58) | Förslag: ägaren, på grundval av Klaras besked. Uteblivet besked är inte reglerat (GB-10). | KP-02 |
| 2027-02-15 (G1) | Ingen undertecknad preliminär MDR-ståndpunkt; statusen i `rdr-01-status.json` är fortfarande `none` (RDR-01, inte ADR:en) | CI fallerar; G1 passeras inte; inga krav i områdena ENR … DEV får status `implemented`, och inga studiefunktionstester i de områdena kan föras in (matrisregel 7 b) | Sponsorn | FH-06 |
| 2027-02-19 | Spiken för databas och utskick är inte grön | Skär ned databaslagret till databasvillkor (constraints), liggare och behörigheter; planera om utskicket | Förslag: ägaren | ÄG-05 |
| 2027-03-31 | Den gyllene vägen är inte grön (de 28 utskicken över ett sommartidsbyte i CI-simuleringen, resten i staging; ägarens inriktning 2026-12-11, beslut (a)) | Skär ned till pilotminimum (t.ex. finputs av export) | Förslag: ägaren i samråd med PI | ÄG-06 |
| G0 | KI godkänner inte studiesystemet som lagring för forskningsdata, eller kräver drift i KI:s infrastruktur eller en anvisad plattform | Planera om driften; REDCap endast på personalsidan om det anvisas | KI:s behöriga företrädare | PU-02 |
| När som helst | Sponsorns PM landar i MDSW (RC-27) | STOPP; omplanering: RCT:n, och möjligen piloten, blir en klinisk prövning enligt MDR kapitel VI med ansökan via Läkemedelsverket; vägen utreds vid omplaneringen (RC-27) | Sponsorn | FH-06 |

ADR:ens övriga utlösare har inget datum före 2027-03-31: 2027-07-30 (inte produktionsklart) och en incident i leverantörskedjan för npm.

## 6. Människoåtgärder enligt playbook §8

Claude Code förbereder; en namngiven person utför.

| Åtgärd | Ansvarig enligt playbook | När | Punkt här |
|---|---|---|---|
| Besluta de öppna frågorna i planen §15 | PI / forskningshuvudman | Per fråga, G0–G5 | §7 |
| Skriva och underteckna sponsorns MDR-PM (RDR-01) | Sponsorn (PI + KI) | Utkast G0; eventuellt preliminärt G1; undertecknat G2 | FH-06 |
| Lämna in etikansökningar och ändringsansökningar; registrera besluten | PI | Pilot senast 2027-03-31; övriga enligt Q-01 | FH-03, FH-20 |
| Underteckna biträdesavtal och studiebilaga; namnge driftleverantören; besluta 46elks roll och skaffa avtal med 46elks | KI som PUA + operatören; vem som undertecknar är öppet (Q-22) | Drift namngiven G0; avtal och 46elks G3 | PU-03, PU-04, KP-01 |
| Godkänna studiesystemet som lagring för forskningsdata | KI:s behöriga företrädare med PI | G0 | PU-02 |
| Göra och godkänna studiens DPIA enligt KI:s anvisningar (Dnr 1-282/2022) | KI som PUA; PI svarar för att den görs; dataskyddsombudet ger råd | Slutsats M-DPIA; undertecknad G3 | PU-06 |
| Registrera studien (registreringsnummer) | PI | Pilot före första samtycket (beslut G2); RCT enligt Q-18 (G4) | FH-22 |
| Anmäla behandlingen i KI:s registeranmälan | PI (forskargruppsledaren; kan delegeras inom forskargruppen) | Före varje delstudies första behandling av personuppgifter; piloten senast G3 | §4.1 tabell |
| Skicka KI-frågelistan; arkivbeslut, svar i arkivkontrollen och registrering | KI:s arkivansvarig och registrator; PI för KI:s blankett om bevarande eller gallring | Frågelistan G0; format och kartläggning G3 (pilotens typer) och G4; avveckling enligt KI:s väg (dokumenthanteringsplanen 2.6 och 2.7.1) G7 | PU-08 … PU-11 |
| Ta fram randomiseringslistan och lämna den förseglad | Listframtagaren (oberoende person i forskargruppen eller KTA; Q-11) | G5 | §4.5 |
| Godkänna allt deltagarinnehåll och alla SMS-mallar (frysning) | PI + kliniker | pilot-1.0 2027-06-15 | §4.1, "Innehåll" |
| Godkänna RDR | PI + operatören, och PUA:s behöriga företrädare för RDR-11, -15, -18, -21 | Per RDR | FH-20, PU-05 |
| Anta en post i registret för designunderlag för utveckling och CI | Ägaren, genom en daterad inriktning i `progress.md` med satsen "Adopts: DBR-nnn", efter att ägaren har antagit metoden | Per post | PU-13 |
| Bekräfta en post innan den används utanför utveckling och CI | Den roll hos PUA eller forskningshuvudmannen som svarar för regelverket: behörig företrädare, arkivansvarig, registrator, PI (etikfrågor) eller utfärdaren av avsiktsförklaringen (MDR). Inte dataskyddsombudet. | Före G3 och G5, och före en punkt där ändringen inte längre kan tas bort | PU-13, GB-41 |
| Slå på grenskydd, sätta hemligheter, provisionera servrar | Plattformsoperatören | Grenskydd G1; staging 2027-03-15; produktion 2027-07-31 | ÄG-04, KP-03, KP-04 |
| Driftsättningar i produktion, återläsningsövningar, logguppföljning och månatliga säkerhetskontroller av produktionsvärden (REQ-SEC-010) | Plattformsoperatören | Från G3 | KP-04 |
| Säkerhetsgranskning, återkoppling, hänvisningar | Studiekliniker | Från G3 | FH-05, §4.1 (Q-13) |

## 7. Register över Q-01 … Q-41

Standardantagandet gäller tills frågan är besvarad skriftligt (planen §15 v0.5). Raderna är översatta och förkortade; planen gäller vid skillnad.

| Q | Fråga i korthet | Standardantagande | Senast | Svarar | Punkt |
|---|---|---|---|---|---|
| Q-01 | Etikansökningarnas omfattning och tidpunkt | (1) fokusgrupp, (2) pilot, (3) RCT + intervjuer | G0 | PI | FH-03 |
| Q-02 | Forskningshuvudman och PUA per ansökan (i vars verksamhet forskningen utförs, etikprövningslagen 2 §); PI:s anställning (Afas villkor punkt 6); har Region Stockholm som medelsförvaltare någon roll som PUA eller biträde; grund enligt art. 6.3; KI:s behöriga företrädare; utfärdare av avsiktsförklaringen | KI (ägarens inriktning 2026-12-11), bekräftat skriftligt vid G0, för varje delstudie; grund högskolelagen 1 kap. 2 § första stycket 2 (SRC-LAW-20), med etikgodkännandet registrerat vid sidan av uppgiften (prop. 2017/18:298 s. 48 och 54–55); en instans och inget arrangemang enligt art. 26; Region Stockholm har ingen roll i behandlingen; Afas finansiering gör inte Afa till PUA; utfärdare: KI. Anställning: PI och studiepersonalen utför studien i anställning hos KI eller med uppdrag från KI, vilket förs in i roll-PM:et (P-04); PI anger anställningen vid G0, och om den inte är hos regionen begär medelsförvaltaren Afas överenskommelse enligt villkoren punkt 6 (SRC-APP-29), som registreras; Region Stockholm är kvar som medelsförvaltare. Utförs studien i regionens tjänst besvarar JF-15 a om regionen också är forskningshuvudman eller PUA, och KI:s behöriga företrädare tar upp resultatet med regionen och PI (Q-25 för Afa) | G0 | KI:s behöriga företrädare (PUA) | FH-01 |
| Q-03 | Biträde och operatör; personalens roll; LOU | Klara Psykiatri AB som enda biträde; personalen utan studieroll; operatörsrollen avtalsmässigt och organisatoriskt skild från roller i studien och vården, åtkomst till klartext bara i nödvändig utsträckning, PUA:s olämplighetsprövning dokumenterad | G0 | Klara; den part som avtalar (LOU) | KP-01, PU-04 |
| Q-04 | Drift- och backupleverantör; KI:s godkännande som lagring för forskningsdata (Anvisningar 1-143/2025 avsnitt 2.1 och 2.3); 46elks roll och avtal, och vem som undertecknar; ingen andra SMS-leverantör i beredskap (byte bara vid en utlösare, RDR-21 p. 2); jämförelsen av SMS-leverantörer 2026-12-11 (`evidence/2026-12-11-sms-provider-comparison/README.md`; analys, inget beslut): stanna hos 46elks om bolaget före G0 undertecknar ett avtal enligt art. 28.3 för studiekontot, annars fråga KI om KI:s avtal med SMS Teknik (kundnummer 8337) som reserv; analysens villkor ligger före planens standard (avtalet senast G3), vilket KI:s behöriga företrädare avgör | Svensk IaaS + Object Lock i Sverige/EU, godkänd av KI skriftligt vid G0, med KI:s dokumenterade skäl om avsnitt 2.3 gäller, annars drift hos KI (ADR-utlösare); 46elks roll (personuppgiftsansvarig som operatör, som bolaget själv anger, eller biträde under ett biträdesavtal som begärs från 46elks) beslutad av KI:s behöriga företrädare och avtalet undertecknat senast G3; oavsett roll eget studiekonto, `dontlog=message`, historiken avslagen eller kortast möjliga och radering hos 46elks efter lagring (RDR-21 p. 2 och 8; SRC-GUIDE-29) | G0 / G3 | KI:s behöriga företrädare (PUA), biträdet | PU-02, PU-03 |
| Q-05 | Frågeformulär om återhämtning i båda armarna; de dagliga registreringarnas roll | Formulär i båda armarna; dagliga = process och följsamhet | G2 | PI | FH-11 |
| Q-06 | Svenska versioner och licenser; återkallelseperioder; registerlänkning | Licensierade ordagranna versioner; inget personnummer | G2 | PI | FH-12 |
| Q-07 | Inklusionskriterier och gränsvärden; exklusioner (bland annat akut risk och språk) | Gränsvärden enligt protokollet; akut risk är ett behörighetskriterium som bedöms efter samtycket (RDR-12 p. 5); en visad summa bara om PI beslutar det, annars dras REQ-ELG-002 tillbaka; rekommenderat vid gränsvärden bara på ISI: ingen visad summa, handsummering med en oberoende andra summering | G2 | PI | FH-13 |
| Q-08 | Är återkoppling och remiss hälso- och sjukvård? Vilken journal? Klinikernas egenskap; krävs flerfaktorsautentisering för läslänken om det är vård? Vilket journalsystem, och kan det ta emot en envägskopia eller en länk (RDR-11)? | Forskningsdokumentation; remisser journalförs av klinikern hos den vårdgivare i vars verksamhet vården ges; ingen koppling till en journal byggs innan JF-01 är besvarad (RDR-11); akut risk i ett samtal före samtycke hanteras utanför systemet | G2 (utlåtande) / G3 (underlag G0) | Forskningshuvudman, PI | FH-05 |
| Q-09 | Åldersspannet; samtycke för 16–17-åringar; ägare av orosanmälan; deltagare som fyller 18 under uppföljningen | Alternativ C, 16–25 år med 16–17-åringar (ägarens inriktning 2026-12-10; PI bekräftar vid G0); eget samtycke och ingen väg via vårdnadshavare (förslag, DBR-018); ej mogna utesluts; SOP täcker orosanmälan; ingen automatisk åtgärd vid 18 år, om inte etikbeslutet kräver det (förslag, DBR-020) | G0 (åldersspannet) / G2 | PI | FH-14 |
| Q-10 | Identifiering vid samtycke | Samtal + SMS-länk | G2 | PI | FH-15 |
| Q-11 | Strata, blockstorlekar, vem är den oberoende listframtagaren (KTA-delen av Q-28 ingår här) | Kön (små kategorier sammanslagna); blockstorlekarna bestäms av listframtagaren i randomiseringsplanen, som inte är tillgänglig för dem som rekryterar eller bekräftar behörighet (SPIRIT 2025 punkt 21b, SRC-GUIDE-07, EXT); storlek 2 används inte | G4 | Listframtagaren; PI utser | ST-01, ST-02 |
| Q-12 | Fönster; regel för nya utskick; T1b; skattningsmål efter crossover | T1 R+28 (7–10 d); T2 R+91 ±14; T3 R+182 ±21; T4 R+365 ±30; 2 nya utskick | G2 / G4 | PI; statistiker | FH-16, ST-03 |
| Q-13 | Återkopplingskalender; bemanning; tidsgräns; paus och stopp; DMC | Dag 4, 7, 11, 14, 18, 21, 25, 28; 1/2 arbetsdagar; ingen DMC | G3 | PI | §4.1 tabell |
| Q-14 | Checklistans referensdag; sändfönster; länkgiltighet; sen registrering | Samskapas och fryses i pilot-1.0 | G3 | PI | §4.1 tabell |
| Q-15 | Språk; vem publicerar tillgänglighetsredogörelserna för deltagarsidorna och personalwebben (DBR-003); godtar KI:s policy egen granskning som utvärderingsmetod (DBR-004) | Endast svenska som inklusionskriterium; PUA publicerar dem, rekryteringsdomänens från G4; varje redogörelse anger Digitaliseringsmyndigheten (från 2027-01-01); egen granskning godtas; om KI:s policy kräver en extern granskning köps en sådan (en kostnad under Q-22) | G2 | PI; PUA | FH-17, §4.4 tabell |
| Q-16 | Rekryteringskanaler; annonsregler; kanalkoder; ersättning; TTPA; når betalda kanaler alls en annons om hälsoforskning; reservkanaler | Betalda annonser bara till 18–25 år efter ålder och ort, utan hälsoavslöjande segment eller egna och liknande målgrupper; 16–17-åringar via arbetsplatser och fackliga organisationer; PUA:s eget konto är annonsör; granskning utan budget före G4 (W-07); grova kanalkoder; intresseformulär för RCT:n bara om betalda annonser används (beslut före RCT-ansökan 2027-11-01; DBR-027) | G4 | PI | §4.1 tabell |
| Q-17 | (a) låsperiod och lagringskriterier (raderna i KI:s dokumenthanteringsplan v1.11 enligt tabellen i RDR-18 p. 11; SRC-LAW-29); (b) KI:s beslut för typer som ingen rad täcker (särskilt gallringsbeslut; RA-FS 1999:1 5 och 8 §§), bland annat prospekt som aldrig deltar, och PI:s KI-blankett vid projektets slut; (c) format som KI anger i sin bevarandestrategi före drift; (d) arkivform för elektroniska samtycken; (e) vem som verkställer gallring av en informationstyp | KI:s arkiv. (a) G2, med kriteriebaserade formuleringar tills KI:s arkivansvarig har bekräftat kartläggningen; (b) för prospekt ett registrerat KI-beslut innan det första prospektet registreras, eller ett kriterium kopplat till en milstolpe, G3; för kopior hos SMS-leverantören (RDR-18 p. 11 rad 12) G3, före det första SMS:et till en deltagare; övrigt G4, lottningslistans importfil (rad 10) i alla fall före importen; (c) frågas i frågelistan G0, pilotens typer G3, slutligt G4, den strikta listan i `CLAUDE.md` tills dess; (d) vid varje arkivexport, med återgivarens utlösare vid samtycket avslagen om inte KI:s arkiv kräver den; (e) operatören inom avtalad tid på KI:s registrerade beslut (RA-FS 2009:1 1 kap. 10 §) | G0 (format frågas) / G2 / G3 / G4 | KI:s arkivansvarig; PUA för (a) | PU-07, PU-08, §4.4 tabell |
| Q-18 | Register; registreras piloten före första samtycket?; datadelning och individdata; patient- och allmänhetsmedverkan; spridning till deltagarna | Båda registreras, piloten före första samtycket; inga öppna individdata; kodbok, protokoll och analysplan kan delas | G2 (pilot) / G4 (RCT) | PI och PUA | FH-22 |
| Q-19 | Försäkring för forskningspersoner under KI:s skydd hos Kammarkollegiet | Före G2 bekräftar KI skriftligt vilket skydd som gäller 2027–2030, även 16–17-åringar och deltagande på distans. KI:s behöriga företrädare väljer; rekommenderad standard: en samlingsförsäkring inom SPS som anger studiens försökspersoner som personkategori (villkoren 2025 punkt 1.1.1); en enskild försäkring namnger varje person och skulle göra Kammarkollegiet till mottagare av deltagarnas identitet (SRC-GUIDE-30). SPS ersätter bara skada genom olycksfall eller smitta (punkt 2.1). Villkoren gäller bara den som är varaktigt bosatt i Sverige och har svenskt personnummer, och aldrig i den försäkrades hem (punkt 1.2); KI anger skriftligt vilket skydd som då gäller för deltagande hemifrån, och om KI själv bär kvarvarande risker. Informationstexterna anger skyddet och dess begränsningar så som KI bekräftar dem | G2 | KI:s behöriga företrädare | FH-18 |
| Q-20 | Rapportformat och tidsfrist för slutrapporten till finansiären; eventuella krav på resultatpublicering (W-25); slutrapporten senast 90 dagar efter projekttiden (villkoren punkt 12.3; SRC-APP-29) | Endast aggregat; n < 5 undertrycks; en begäran från Afa enligt villkoren punkt 3 och 5 j går till KI:s registrator för sekretessprövning, aldrig till systemet (RDR-18 p. 9–10) | G4 | PI; KI:s registrator för en begäran enligt villkoren punkt 3 och 5 j | §4.1 tabell |
| Q-21 | Kod och licens: Klaras rätt att förvalta systemet efter projektet och KI:s tillgång till källkoden; planen läser Afas villkor punkt 5 i, 14 och 15 (SRC-APP-29) och Afas sida om verktyg och metoder (SRC-GUIDE-31) som gällande projektresultatet, inte koden, och om Afa läser dem på samma sätt är en fråga för PI (Q-25); ägarens förhållande till Klara; jäv; avtalskedja | Ägaren behåller koden; evig licens med källkod; jäv deklareras | G0 (avtalskedja och jävsdeklarationer); G3, före biträdesavtalet (licens) | Ägaren, Klara, forskningshuvudman | ÄG-01 |
| Q-22 | Ägarens kapacitet; finansiering av ett externt penetrationstest, månatliga säkerhetstester och drift; vem som betalar och avtalar med Klara Psykiatri och driften, med Region Stockholm som medelsförvaltare (JF-15); kostnaden för lagring av arkivpaketet hos KI 2030 till omkring 2040 (KI:s centrala lagring kostar 800 kr per TB och år från 2027-01-01, SRC-GUIDE-28; Q-39), verktyg för PDF/A och webbarkivering | Cirka 0,8 heltid; kostnaderna för penetrationstestet, säkerhetstesterna, driften, Klara Psykiatri som operatör och verktygen för PDF/A och webbarkivering i projektbudgeten, med en eventuell omfördelning begärd skriftligt hos Afa (villkoren punkt 9), eller hos Klara, anmält till Afa enligt punkt 7 om det är finansiering; lagring hos KI efter dispositionstiden med KI:s egna medel (rekommenderat). Rekommenderad standard (JF-15): KI undertecknar biträdesavtalet som PUA, PI ordnar betalningen genom medelsförvaltaren tillsammans med regionen, och biträdet tecknar avtalet med 46elks (vid ett biträdesavtal med vidareförda villkor enligt art. 28.4 och KI:s skriftliga förhandsgodkännande), om inte KI:s behöriga företrädare väljer att teckna det själv; KI:s behöriga företrädare och PI avgör. | G0 | Ägaren (kapacitet); PI med KI:s behöriga företrädare | ÄG-02 |
| Q-23 | Produktionsoperatör och ersättare 2027–2029; morgonkontroll varje dag med utskick; svarsnivå vid avbrott i sändfönstret; produktionsåtkomst | Klaras personal; ägaren ersättare (blir underbiträde); ingen kvällsjour, larm till två telefoner, morgonkontroll, åtgärd nästa arbetsdag om deltagarnas säkerhet inte berörs, och avbrott i deltagarsidorna eller utskicken över 1 timme anmäls till KI inom bilagans incidentfrist (svarsnivån föreslås stängd genom DBR-014) | G0 / G3 | Klara; PUA | KP-04 |
| Q-24 | Domän och 46elks-nummer; återanvändning av 46elks-kontot (Idura-kontot bara om BankID införs) | PUA eller Klara; minst fem år efter studiens slut, sedan statisk sida, men först efter den sista webbarkiveringen (REQ-OPS-013); eget studiekonto hos 46elks | G0 (domäner registrerade och nummer beställt) | PUA eller Klara | KP-05 |
| Q-25 | Ska Afa informeras om det nya systemet, och om att KI är forskningshuvudman medan Region Stockholm är medelsförvaltare (JF-13)? Hur beskrivs det i etikansökan? | PI beslutar rad för rad med medelsförvaltaren, som lämnar en eventuell underrättelse enligt villkoren punkt 16.1 (SRC-APP-29), och med KI:s behöriga företrädare för KI-raden (JF-13 f); brev E (K-30) anger KI-arrangemanget (rekommenderat); systembeskrivningarna redovisar öppet (RDR-22) | G2 | PI med medelsförvaltaren; KI:s behöriga företrädare för KI-raden | FH-19 |
| Q-26 | Nyckelförvaring: skulle nycklar utanför värden (KMS eller HSM) sänka restrisken i konsekvensbedömningen så att förhandssamråd med IMY undviks? Driftformen är egen svensk VM; utvärderingen av en hanterad EU-tjänst utgår (förenkling 58) | Ingen KMS eller HSM; nycklarna på värden anges som en begränsning i KI:s DPIA (RDR-21 p. 7). Egen VM med portad driftkedja | G0 (driftform); senast 2027-05-10 (nyckelförvaring) | KI:s behöriga företrädare (PUA); Klara och ägaren för driftformen | KP-03 |
| Q-27 | Krav enligt cybersäkerhetslagen: (a) bedömning av leverantörskedjan innan biträde, drift, backup och 46elks väljs; (b) incidentfrist | Godtas i bilagan; utan onödigt dröjsmål och högst 8 timmar tills KI:s incidentrutin finns; KI bekräftar sin ställning enligt lagen och sin incidentrutin. (b) föreslås stängd för biträdets del genom DBR-013 och DBR-014; (a) stöds av checklistan och tabellen över leverantörskedjan i DBR-002 | G0 (a) / G3 (b) | KI:s behöriga företrädare (PUA) | PU-03, KP-07, §4.4 tabell |
| Q-28 | REDCap-API vid KI/Karolinska (brev B och C); KTA-delen ingår i Q-11 | REDCap-breven skickas inte som standard (förenkling 71; PI avgör); svaren blockerar inget | G4 | Ägaren formulerar; PI skickar | ÄG-07 |
| Q-29 | Får klinikerna ge individuell sömnrestriktion (sömnfönster, tid i sängen) i återkopplingen? (RDR-16) | Alternativ 1: nej; klinikerhandboken och den frysta frasbanken förbjuder det | G2 | PI | FH-13 |
| Q-30 | Nyckelord för avbrott: ett andra nyckelord "PAUS" för att pausa program-SMS; exakt eller tolerant tolkning av STOPP (RDR-15) | "PAUS" pausar program-SMS; STOPP förblir tolerant och betyder att deltagaren lämnar studien; båda ryms i ett SMS | G2 | PI | — |
| Q-31 | Pilotens användarupplevelse: bara intervjuer, eller också en fråga om acceptans vid T1? | Bara intervjuer | G2 | PI | — |
| Q-32 | Kortfattade, armneutrala frågor om negativa upplevelser vid T1 i båda armarna? | Inga; skadehändelser förblir klinikerkodade poster | G2 | PI | — |
| Q-33 | Uppföljning per telefon vid T4: bara påminnelse, eller insamling av formulär? (RDR-09) | Bara påminnelse | G4 | PI | — |
| Q-34 | Plan för avblindning: när armkoderna visas för studiens statistiker, vem som är oblindad, vad som får spridas före slutlig låsning | Studiens statistiker analyserar maskerade A/B-etiketter; armkoderna visas först vid slutlig låsning | G4 | PI; statistiker | ST-03 |
| Q-35 | Rekrytering under sommaren; paus i juli? | Jämnt cirka 22 per månad, ingen paus; PI bekräftar | G4 | PI | — |
| Q-36 | Raderingens omfattning: (a) krypteras svarskoder under deltagarens datanyckel? (b) behålls hashvärdet av telefonnumret efter radering? (RDR-15) | (a) Ja; (b) bara i en sidotabell som skrivs över vid radering, så att en raderad pilotdeltagare inte längre spärras; föreslaget i förenkling 72, vilande i väntan på arkivkontrollen i CHG-0001: ingen sidotabell, varje förstörelsebeslut anger vilka fält som finns kvar, och en raderad pilotdeltagare fångas i RCT:ns screeningsamtal genom egen uppgift | G1 | PUA | — |
| Q-37 | Ej tillämplig (ägarens inriktning 2026-12-11; OD-2, OD-3 strukna): samrådet med Regionarkivet gällde bara en forskningshuvudman inom Region Stockholm. Under KI går en ändring av lagring, rutiner för informationshantering, gallring, arkivformat, huvudman eller driftform genom arkivkontrollen (planen §13), och arkivfrågorna går till KI:s arkivansvarig (`frågor-till-KI-arkivansvarig.md`, KA-01…KA-14; svaren i listans svarsregister, §4) | — | — | — | PU-08 |
| Q-38 | Registrering av studiesystemets handlingar enligt OSL 5 kap. (SRC-LAW-17): projektet diarieförs, och KI:s dokumenthanteringsplan markerar Tillbakadragande av samtycke och begäranden om radering och registerutdrag för diarieföring (SRC-LAW-29); kan liggarna vara register för dessa och för övriga typer; när ett SMS anses ha kommit in | Ja, om KI:s registrator godtar det, med utdrag ur registret (REQ-DAT-014; IPS-rad F-31); annars diarieförs de handlingar som planen markerar en och en; tidpunkten enligt utlåtandet om JF-18 | G3 | KI:s registrator | PU-10 |
| Q-39 | Förvaring av arkivpaketet 2030 till omkring 2040: KI har i dag inget elektroniskt system för arkivering av digitala forskningsdata (SRC-LAW-29), så vilken lagring hos KI tar emot paketet; åtkomst och skydd; sökning utan `studyctl`; vem som gallrar vid varje frist; kostnad (Q-22) | Ett steg: hela paketet vid G7 till den lagring hos KI som KI:s arkivansvarig anvisar, med KI:s kvittens; handlingar med frist stannar hos KI tills de gallras enligt KI:s beslut; en eventuell senare leverans till Riksarkivet är KI:s sak | G4 | KI:s arkivansvarig | PU-11 |
| Q-40 | Lagringstid och fristens start enligt KI:s dokumenthanteringsplan v1.11, process 4.4, och RA-FS 1999:1 6–8 §§ med bilaga 1 B (SRC-LAW-29, SRC-LAW-25): (a) projektslut; (b) unika data eller data med bestående värde, som PI beslutar om på KI:s blankett senast vid projektets slut; (c) krav i anslagsvillkor och etikbeslut | (a) 2030-01-01; (b) inte beslutat, informationstexterna håller bevarande öppet; (c) inga lagringskrav i Afas villkor; Afas granskningsrätt efter projekttiden (punkt 3 och 5 j) och slutrapporten inom 90 dagar (punkt 12.3) vägs in i (a) | G2 | PI och KI:s arkivansvarig; PUA för informationstexterna | FH-21 |
| Q-41 | Dataskyddslagen 4 kap. 3 §: vilket ändamål och vilken grund bär varje åtgärd som rör en deltagare; har skyldigheten enligt socialtjänstlagen företräde genom 1 kap. 6 §? | Genomförande av insatsen och säkerhet anges som egna ändamål vid sidan av forskningen tills utlåtandet kommer; principen före G2; säkerhetsrutinen anger grunden per åtgärd vid G3 | G0 (utlåtande) / G2 | PUA | PU-12 |

## 8. Checklista för G0-mötet

Datum, deltagare och protokollförare: [ATT FYLLA I: GB-01]

**Roller**
- [ ] KI:s skriftliga bekräftelse som forskningshuvudman och PUA för varje delstudie; Region Stockholm som medelsförvaltare utan roll i behandlingen, eller dess roll angiven; arrangemang enligt art. 26 bara om KI utser ytterligare en PUA (FH-01).
- [ ] Utfärdare av studiesystemets avsiktsförklaring beslutad och införd i roll-PM:et (FH-01; GB-33).
- [ ] PI:s delegation registrerad (FH-02).
- [ ] PUA:s behöriga företrädare, med delegationsreferens, och dataskyddsombud namngivna (PU-01).
- [ ] Klara Psykiatri AB bekräftat som enda biträde, med juridiskt namn och organisationsnummer; personalen utan studieroll; eventuell vårdgivarroll hanterad (KP-01).
- [ ] Upphandlingsväg beslutad (PU-04), med ersättningsmodell och kontraktsvärde som underlag (KP-06).
- [ ] Avtalskedja registrerad, inklusive vem som betalar och avtalar med Klara Psykiatri och driften (Q-22); jävsdeklarationer arkiverade (ÄG-01; G0-kriterium 11). Licensen till koden, med klausulen om användning efter projektet, hör till G3, före biträdesavtalet (förenkling 17).
- [ ] Kapacitet och finansiering av driften bekräftade (ÄG-02).
- [ ] PI har bekräftat åldersspannet för forskningshuvudmannens räkning (FH-14; GB-35; G0-kriterium 19).
- [ ] KI:s arkivansvarig namngiven; beslut om KI:s intyg om ansvarsfördelning eller annat avtal med medelsförvaltaren infört i roll-PM:et (PU-09; G0-kriterium 14).
- [ ] Delegationen omfattar de särskilda gallringsbeslut som KI:s rutin lägger hos PUA, svaren i arkivkontrollen och bekräftelse av poster i registret för designunderlag (PU-01; G0-kriterium 18).

**Drift**
- [ ] KI:s skriftliga godkännande av studiesystemet som lagring för forskningsdata, eller besked om KI kräver egen drift eller en anvisad plattform (PU-02).
- [ ] Driftform bekräftad: egen VM (KP-03).
- [ ] Leverantörskedjan bedömd enligt cybersäkerhetslagen innan leverantörerna valdes; Klaras besked om bolaget omfattas och om hur operatörsrollen hålls skild (PU-03, KP-07; G0-kriterium 17).
- [ ] Driftleverantör vald och namngiven i underbiträdeslista och registerförteckning (PU-03; G0-kriterium 9).
- [ ] Principer för produktionsåtkomst och ersättare beslutade; PI har tagit ställning till om risken för avvikelser utan kvällsjour godtas (KP-04).
- [ ] Innehavare av domäner och SMS-nummer beslutad; 46elks-numret beställt (KP-05; G0-kriterium 13 b); neutrala domäner registrerade (G0-kriterium 13 a, som får föras vidare till G2).
- [ ] Klaras skriftliga besked om förvaltare, ersättare och teknik mottaget, eller beslut om vad som gäller utan besked (KP-02; GB-10).

**Regulatoriskt**
- [ ] Etikansökningarnas uppdelning och datum beslutade (FH-03).
- [ ] Rättsutlåtandena beställda, med datum i svarsregistret, också om registrering (JF-18) och dataskyddslagen 4 kap. 3 § (JF-23) (FH-04; G0-kriterium 3 och 16).
- [ ] Frågelistan skickad till KI:s arkivansvarig (PU-08; WP19-T15).
- [ ] Underlag om klinikernas egenskap lämnat till JF-01 (FH-05).
- [ ] MDR-PM: dispositionen godtagen eller ersatt av forskningshuvudmannens eget format (D-01), utkastet ifyllt, och plan för den preliminära ståndpunkt som ska vara undertecknad senast G1 (FH-06; GB-18).
- [ ] ADR:en kvitterad av PI (FH-07).
- [ ] Granskare för bärande källor utsedd; G0:s bärande källor (roll-PM:et §13 och de registerposter G0 vilar på) har status VER (FH-09).
- [ ] Besked om ett separat beslutsbrev finns (avtal, villkor och Klaras intyg inlagda 2026-12-11); beslut om ansökan i kodförrådet (FH-10).
- [ ] Ansvarig och tidplan för DPIA enligt KI:s anvisningar, KI:s registeranmälan och integritetsinformation (PU-06).
- [ ] Metoden och registret för designunderlag har gåtts igenom och tagits emot som PDF/A för registrering. Det är bestämt vem som bekräftar poster för PUA:s eller forskningshuvudmannens räkning: den behöriga företrädaren, arkivansvarig, registrator, PI för etikfrågor och utfärdaren av avsiktsförklaringen för MDR, men inte dataskyddsombudet (GB-41). Det är också noterat att ingen funktion som en obekräftad post styr tas i bruk utanför utveckling och CI, och att poster som vilar på mildare praxis kräver PUA:s beslut (PU-13). Registrets 27 föreslagna poster är listade efter grund i PU-13, med strängare tolkningar och robusta utformningar var för sig.

**Teknik och grindbeslut**
- [ ] `egenvarddev.terapistod.se` borta från internet (ÄG-03).
- [ ] Roll- och dataflödes-PM:et undertecknat (FH-08).
- [ ] Granskningsögonblicksbilden `reviews/gate-G0-ÅÅÅÅ-MM-DD.md` finns, anger baslinjetaggen `plan-baseline-g0` och dess commit, och är genomgången.
- [ ] Beslut att G0 är passerad, och registrering i `docs/gates.json` av namngiven person, med eventuella kriterier som förs vidare (bara de som är märkta Lag: nej, §3) (GB-02).
- [ ] De fem samlade e-postutskicken skickade, med svarsdatum och märkning per fråga (§8 a; G0-kriterium 20; GB-42).
- [ ] Ansvariga och datum för nästa steg bekräftade: G1 2027-02-15 (ÄG-04, FH-06 c), spiken 2027-02-19 (ÄG-05), G2 och M1 2027-03-31 (FH-11 … FH-22, PU-07, PU-12, ÄG-06, ST-01, ST-03), M-DPIA 2027-05-10 (PU-06), G3 (format och kartläggning för pilotens handlingstyper, PU-08; registrering, PU-10; registeranmälan för piloten).

### 8 a. Fem samlade e-postutskick (förenkling 17; DBR-012)

Faktafrågorna i §4 skickas första veckan i januari 2027 i fem samlade utskick, ett per mottagare, med svarsdatum [ATT FYLLA I: GB-42]. Varje fråga märks antingen "tystnad = standard för bygget (endast utveckling och CI)" eller "svar krävs före" en angiven grind. Tystnad stänger aldrig en fråga i planens §15, bekräftar aldrig en post i registret för designunderlag och avgör aldrig en roll eller delegation, en rättslig grund, ett avtal eller ett godkännande (även Afas medgivande till en omfördelning), eller ett faktum som en rättslig skyldighet vilar på (klinikernas arbetsgivare, ersättning till Klara Psykiatri, försäkringsskydd, 46elks villkor och anslagsvillkoren). En fråga i §15 stängs bara genom skriftligt svar från den som svarar enligt §7. PI:s underskrift vid grinden får bekräfta standardval som bara gäller önskemål, samlat.

| Utskick | Mottagare | Innehåll | Avsändare |
|---|---|---|---|
| 1 | KI: behörig företrädare, registrator, upphandling, försäkring, forskningsekonomi, kommunikation och tillgänglighet; dataskyddsombudet konsulteras (arkivfrågorna går i frågelistan, PU-08) | FH-01, FH-02, PU-01–PU-07, PU-09, PU-10; Q-02, Q-19, Q-22; studiesidan (§4.1 tabell; svar krävs före G1); Q-15 (del): om KI:s policy godtar egen granskning, adressen till KI:s meddelandefunktion och myndighetens exakta namn (§4.4 tabell; svar krävs före G2); KI:s mallar för biträdesavtal och incidentrutin (WP19-T05, WP19-T10); om staging med personalens testtelefoner får köras innan driftleverantören står i biträdesavtalet och registeranmälan (G0-kriterium 9; standard: kriteriet gäller som det står) | PI |
| 2 | PI (underlag inför G0-mötet) | FH-03, FH-05, FH-10; Q-01, Q-08, Q-13 | Ägaren |
| 3 | Klara Psykiatri AB | KP-01–KP-07; Q-03, Q-04, Q-23, Q-24 | PI |
| 4 | Afa FoU | Brev E, bara efter PI:s beslut (Q-25) och när de poster i registret för designunderlag som brevets meningar vilar på är bekräftade; Q-20; J-12 | PI, med medelsförvaltaren vid en underrättelse |
| 5 | 46elks AB | Brev A (Q-04, Q-24) | Avtalsparten mot 46elks (K-01) |

## 9. Rättsliga hänvisningar och verifieringsstatus

Ingen källa nedan är verifierad av en namngiven person. Där primärtext eller konsoliderad text finns i `evidence/primary-sources/` anges det. Verifieringen görs i WP19-T01 och registreras med namn och datum i `traceability-matrix.md` §2 (FH-09). Datum för omprövning av lagstiftning som ändras finns i bevakningslistan i `traceability-matrix.md` §2.4 (W-01 … W-31; efter förenkling 5 omprövas bara de aktiva och villkorade raderna).

| Källa | Används här för | Status |
|---|---|---|
| Etikprövningslagen (2003:460) 4, 6, 14, 16–19 och 38 §§; SFS 2026:1229 med övergångsbestämmelser (SRC-LAW-01) | Vilka regler som gäller per ansökan; 16–17-åringar; forskningshuvudmannens skyldigheter | primärtext finns i evidence; EXT tills en namngiven person verifierat (W-08, W-09) |
| GDPR art. 6.3, 26, 28, 33, 35, 36, 38.6 och 39 (SRC-LAW-02) | Grund, gemensamt ansvar, biträdesavtal, incidenter, DPIA, förhandssamråd med IMY, dataskyddsombudets roll | EXT — verifieras mot primärkälla |
| Dataskyddslagen (2018:218) 2 kap. 2 § 1 och 4 kap. 3 § (SRC-LAW-03) | Grund för art. 6.1 e; åtgärder som rör deltagaren (PU-12) | konsoliderad text finns i evidence; EXT tills en namngiven person verifierat |
| Arkivlagen (1990:782) 3, 4, 6, 10 och 12 §§; arkivförordningen (1991:446) 6, 7, 8, 14, 16 a, 17 och 19 a §§ (SRC-LAW-05) | KI:s arkiv, gallring, arkivkontrollen, överföring och avhändande; Riksarkivet som arkivmyndighet | primärtext finns i evidence; EXT tills en namngiven person verifierat |
| Region Stockholms arkivregler: BG-plan Forskningsverksamhet 3.0 (i SRC-LAW-05), ARK 2026/112 (SRC-LAW-22), ARK 2026/92 (SRC-LAW-23) och RS 2019-0549 (SRC-LAW-24); reglementet för en regional nämnd eller styrelse (SRC-LAW-28) | Gäller inte: KI är forskningshuvudman (ägarens inriktning 2026-12-11). Raderna finns kvar i källregistret ifall en myndighet inom Region Stockholm ändå blir huvudman | primärtext finns i evidence (utom SRC-LAW-28); ej tillämpliga under KI |
| RA-FS 1999:1 (5–8 §§ och bilaga 1 B), RA-FS 2009:1 (1 kap. 9–10 §§, 3 kap. 1, 2 och 5 §§; ändrad genom RA-FS 2026:3 från 2027-02-01) och RA-FS 2009:2 (upphävs genom RA-FS 2026:2, beslutad 2026-11-09, och upphör att gälla 2027-02-01) (SRC-LAW-25) | Gallring av forskningshandlingar; format och bevarandestrategi före drift; avtal med biträdet | RA-FS-texterna finns i evidence; EXT (W-14) |
| KI:s dokumenthanteringsplan v1.11, Dnr 1-1132/2024 (process 4.4 och raderna 2.6 och 2.7), med blanketten "Bevarande eller gallring av forskningsdata" och KI:s sidor om arkivering och diarieföring av forskningshandlingar (SRC-LAW-29) | Kartläggningen av handlingstyperna, PI:s blankett, diarieföring, intyg om ansvarsfördelning, avveckling, förvaring | primärtext finns i evidence; EXT tills en namngiven person verifierat |
| Högskolelagen (1992:1434) 1 kap. 2 § första stycket 2 (SRC-LAW-20); prop. 2017/18:298 s. 48 och 54–55 | Grund enligt art. 6.3 för KI (Q-02) | konsoliderad text finns i evidence; EXT tills en namngiven person verifierat |
| KI:s riktlinjer för forskningsdokumentation och datahantering, Dnr 1-20/2021 (SRC-GUIDE-24) | KI:s ansvar för forskningsdata och avtal om ansvar vid samarbete (§3); registeranmälan (§4.1); godkända lagringssystem (§5, §6.2) | finns i evidence, även i svensk version; EXT |
| KI:s dataskyddspolicy (SRC-GUIDE-26); KI:s anvisningar för konsekvensbedömning avseende dataskydd, Dnr 1-282/2022, om information till den registrerade och om registeranmälan (SRC-GUIDE-27) | KI som PUA; DPIA; integritetsinformation; registeranmälan | finns i evidence; EXT |
| KI:s informationssäkerhetspolicy, Dnr 1-227/2021, anvisningar om informationssäkerhet, Dnr 1-143/2025, och sidorna "Lagra och dela filer" och "Servrar och lagring" (SRC-GUIDE-28) | Lagring av känslig information i godkända system, privata molntjänster och KI:s centrala lösningar i första hand (PU-02); KI:s vanligaste lagringsformer; IT-avdelningens tjänster för servrar och lagring, för alternativet drift hos KI (PU-02); kostnad för lagring (Q-22) | finns i evidence; EXT |
| 46elks villkor, integritetspolicy, dataskyddspolicy, GDPR-uttalande, vanliga frågor, SLA och API-dokumentation (SRC-GUIDE-29) | 46elks egen uppgift om sin roll, lagringstider och serverplats (PU-03) | finns i evidence; EXT |
| Kammarkollegiet, Särskilt personskadeskydd, villkor 2025 och sidor (SRC-GUIDE-30); patientskadelagen (1996:799) 2, 3 och 12 §§ (SRC-LAW-32) | Försäkring för forskningspersoner (Q-19; FH-18) | finns i evidence; EXT (W-27) |
| Afa Försäkrings sidor för anslagsmottagare (SRC-GUIDE-31) | Delrapporter och uppföljning (Q-25; FH-19) | finns i evidence; EXT |
| Förvaltningslagen (2017:900) 16 § (SRC-LAW-31) | Jäv hos KI; kommunallagen 6 kap. 28 § gäller inte KI (ÄG-01) | konsoliderad text finns i evidence; EXT |
| DOS-lagen (2018:1937); MDFFS 2019:2 i lydelse enligt MDFFS 2021:2 (SRC-LAW-06) | Tillgänglighetsredogörelse; Digitaliseringsmyndigheten från 2027-01-01 | konsoliderade texter och MDFFS finns i evidence; EN 301 549 finns inte i underlaget; EXT |
| Patientdatalagen (2008:355) 1 kap. 3 § och 3 kap. 1 och 3 §§ (SRC-LAW-07) | Journalplikt; forskningshuvudmannen som vårdgivare | konsoliderad text finns i evidence; EXT tills en namngiven person verifierat |
| MDR (EU) 2017/745 kapitel VI (SRC-LAW-08) | Stoppvillkoret vid slutsatsen MDSW; prövningsvägen utreds först vid omplanering (RC-27) | EXT — verifieras mot primärkälla |
| HSLF-FS 2016:40 i lydelse enligt HSLF-FS 2025:57 (SRC-LAW-11) | Stark autentisering och loggkrav om JF-01 finner vård | EXT; konsoliderad kopia i evidence |
| LEK (2022:482) 9 kap. 31 § (SRC-LAW-12) | Sekretessfrågan för 46elks (G0-kriterium 3) | konsoliderad text finns i evidence; EXT tills en namngiven person verifierat |
| Cybersäkerhetslagen (2025:1506) 2 kap. 3 § p. 4 och 5–8 §§; cybersäkerhetsförordningen (2025:1507) (SRC-LAW-13) | Leverantörskedjan före valet av leverantörer; incidentfrister | konsoliderad text finns i evidence; EXT tills en namngiven person verifierat; MCFFS 2026:8, 2026:11 och 2026:12 finns i evidence (W-13 stängd som läst) |
| DSA, förordning (EU) 2022/2065, art. 26.3 och 28.2 (SRC-LAW-14) | Plattformarnas skyldigheter som begränsar målgruppsstyrning, bland annat mot minderåriga | EXT — verifieras mot primärkälla |
| LOU (2016:1145) 1 kap. 5 § (SRC-LAW-15) | Upphandlingsväg | konsoliderad text finns i evidence; EXT tills en namngiven person verifierat |
| Socialtjänstlagen (2025:400) 19 kap. 1 § i lydelse enligt lag (2025:1501) (SRC-LAW-16) | Orosanmälan | konsoliderad text finns i evidence; EXT tills en namngiven person verifierat |
| OSL (2009:400) 5 kap., 10 kap. 2 a § och 28 § (SRC-LAW-17); prop. 2022/23:97 | Registrering; sekretess vid utkontraktering (JF-02); grund för orosanmälan | konsoliderad text finns i evidence; EXT tills en namngiven person verifierat |
| TTPA, förordning (EU) 2024/900 (SRC-LAW-26) | Rekryteringsannonser i RCT:n | EXT — verifieras mot primärkälla |
| Etikprövningsmyndighetens vägledning och vanliga frågor (SRC-GUIDE-03) | Identifiering vid elektroniskt samtycke | EXT — verifieras mot primärkälla |
| CONSORT 2025, SPIRIT 2025 och ICMJE:s registreringskrav (SRC-GUIDE-05, SRC-GUIDE-07, SRC-GUIDE-08) | Registrering vid eller före första samtycket; datadelning; spridning | EXT — verifieras mot primärkälla |
| CONSORT-C 2026 och SPIRIT-C 2026 (SRC-GUIDE-14) | Protokoll och rapportering när deltagare i åldern 0–19 år ingår (här 16–19 år) | EXT; checklistorna finns i evidence |
| EU-domstolens mål C-184/20, C-21/23 och C-474/24 (SRC-GUIDE-17) | Uppgifter om prospekt kan vara känsliga | EXT — verifieras mot primärkälla |
| Kommissionens riktlinjer enligt DSA art. 28.4, EDPB:s riktlinjer 3/2025 och kommissionens riktlinjer om TTPA (SRC-GUIDE-20, SRC-GUIDE-21, SRC-GUIDE-22) | Annonser: inga hälsoavslöjande segment (art. 26.3; SRC-GUIDE-21); plattformarnas skydd för minderåriga (punkt 69; SRC-GUIDE-20); TTPA (SRC-GUIDE-22). Att minderåriga hålls utanför betald annonsering är planens eget val (RDR-12 p. 1) | EXT — verifieras mot primärkälla |
| Läkemedelsverkets svar (SRC-GUIDE-02) | Tillverkarens ansvar att kvalificera utifrån sitt avsedda ändamål; att det är sponsorn som bestämmer avsett ändamål och därför ska kvalificera är planens bedömning (RDR-01, MDR art. 2.12) | INT |
| Afa-ansökan Dnr 20260248 (SRC-APP-01, -07, -08, -10, -11, -16, -17, -21 … -25) | Ansökans formuleringar, åldersspann, budget och bilagelista | INT |
| Intyg om samarbete, Klara psykiatri AB, 2026-05-18, bilaga till ansökan (SRC-APP-27) | Klaras avsiktsförklaring om samarbete "efter närmare överenskommelse"; inget biträdes- eller tjänsteåtagande (KP-01; Q-03, Q-21) | INT — finns sedan 2026-12-11 i `evidence/source-documents/` |
| Avtal om beviljad forskningsfinansiering, Dnr 20260248 (SRC-APP-28), och Afas Generella villkor för beviljade anslag till FoU-projekt, giltiga från 2025-12-10 (SRC-APP-29) | Avvikelser och underrättelse (punkt 16.1 och 16.4), kopia av etikgodkännandet (punkt 5 f), Afas granskning (punkt 3 och 5 j), projektledarens anställning (punkt 6), rapporter (punkt 12) (FH-02, FH-10, FH-19) | INT |

## Att fylla i / beslut som krävs

### A. Uppgifter att fylla i

Kolumnen "Samma som" visar motsvarande fält i de andra G0-dokumenten. Fyll i på ett ställe och hänvisa från de andra.

| ID | Vad som saknas | Punkt | Samma som | Vem | Senast |
|---|---|---|---|---|---|
| GB-01 | Datum, deltagare och protokollförare för G0-mötet | Huvud, §8 | — | PI och ägaren | Före 2027-01-31 |
| GB-02 | Vem som beslutar att G0 är passerad och vem som registrerar det i `docs/gates.json` (namn, roll, datum) | §3, §8 | — | Forskningshuvudman, PI, operatören | G0 |
| GB-03 | KI:s skriftliga bekräftelse som forskningshuvudman och PUA per delstudie (ägarens inriktning 2026-12-11); om Region Stockholm som medelsförvaltare har någon roll i behandlingen | FH-01 | P-01, P-02, SB-01, MK-01, J-01 | KI:s behöriga företrädare | G0 |
| GB-04 | PI:s anställning och delegation från forskningshuvudmannen | FH-02 | P-04 | Forskningshuvudmannen | G0 |
| GB-05 | PUA:s behöriga företrädare enligt delegationsordningen, med referens | PU-01 | J-26 | PUA | G0 |
| GB-06 | Dataskyddsombudets namn och datum för konsultation | PU-01 | P-27, SB-02 | PUA | G0 |
| GB-07 | Etikansökningarnas omfattning och planerade inlämningsdatum | FH-03 | SB-03, MK-02 | PI | G0 |
| GB-08 | Biträdets juridiska namn, organisationsnummer och firmatecknare | KP-01 | P-05, J-06, SB-33 | Klara Psykiatri | G0 |
| GB-09 | Klaras namngivna förvaltare och ersättare, och datum för det skriftliga beskedet | KP-02 | P-07 | Klara Psykiatri | 2027-01-31 |
| GB-10 | Vad som gäller om Klaras besked inte har kommit 2027-01-31 | KP-02, §5 | — | Ägaren och PI | 2027-01-31 |
| GB-11 | Driftleverantör och driftform | PU-03, KP-03 | P-13, J-07, SB-29 | PUA och biträdet | G0 |
| GB-12 | Upphandlingsväg enligt LOU | PU-04 | P-06 | Den part som avtalar | G0 |
| GB-13 | Namngivna produktionsoperatörer och ersättare; om ägaren får produktionsåtkomst | KP-04 | P-23, SB-38 | Biträdet; PUA | Principer G0; namn G3 |
| GB-14 | Innehavare av domäner och 46elks-nummer och hur länge; datum för registrering av domänerna och beställning av numret; återanvändning av journalsystems 46elks-konto (Idura-kontot bara om BankID införs) | KP-05 | P-16, P-29, SB-31, SB-35 | PUA eller Klara | G0 |
| GB-15 | Ägarens eventuella bolag, förhållande till Klara Psykiatri AB, avtalskedja, licens och jävsdeklarationer | ÄG-01 | P-09, P-10, P-11, J-19 | Ägaren, Klara, forskningshuvudmannen | G0 (avtalskedja och jävsdeklarationer); G3, före biträdesavtalet (licens) |
| GB-16 | Ägarens kapacitet januari–juli 2027; finansiering av ett externt penetrationstest, månatliga säkerhetstester och drift; vem som betalar och avtalar med Klara Psykiatri och driften; kostnaden för lagring av arkivpaketet hos KI | ÄG-02 | P-12, P-43 | Ägaren och PI; KI:s behöriga företrädare | G0 |
| GB-17 | Datum då rättsutlåtandena beställs, mottagare och önskat svarsdatum per fråga | FH-04 | J-02, J-03 | Forskningshuvudmannen | G0 |
| GB-18 | Vem som undertecknar den preliminära MDR-ståndpunkten och när (senast G1 enligt planen §6, RDR-01 och REQ-GOV-007), vem som sätter `rdr-01-status.json`, och vad som görs om sponsorn inte kan ta ställning till G1 | FH-06 | MK-25 | Forskningshuvudman och PI | G0 (plan); G1 (underskrift) |
| GB-19 | Namngiven granskare för bärande källor | FH-09 | J-21, SB-43 | Forskningshuvudmannen | G0 |
| GB-20 | Datum då `egenvarddev.terapistod.se` togs bort från internet, och vem som bekräftar det | ÄG-03 | — | Ägaren | G0 |
| GB-21 | Vem som skickar frågorna i Q-28, och till vem | ÄG-07 | — | Ägaren och PI | Om PI beslutar att breven skickas; senast G4 |
| GB-22 | Namn på listframtagaren och studiens statistiker, listframtagarens bekräftelse av oberoende och bådas arbetsgivare | ST-01 | P-22 | PI | Rekommenderat före G2; senast G4 |
| GB-23 | Om ett separat beslutsbrev från Afa finns, och i så fall beslutsbrevet med SHA-256 (avtal, villkor och Klaras intyg inlagda 2026-12-11: SRC-APP-27, SRC-APP-28, SRC-APP-29) | FH-10 | J-12, J-13 | PI | G0; låg prioritet (J-12) |
| GB-24 | KI:s skriftliga godkännande av studiesystemet som lagring för forskningsdata, och vem hos KI som godkänner; eller besked om KI kräver drift i den egna infrastrukturen eller en anvisad plattform | PU-02 | J-24, P-13 | KI:s behöriga företrädare med PI | G0 |
| GB-25 | Ersättningsmodell och uppskattat kontraktsvärde för Klara Psykiatri | KP-06 | J-14, J-15 | Klara och PUA | G0 |
| GB-26 | Om Klara Psykiatri får en vårdgivarroll i studien, och hur rollerna i så fall hålls isär | KP-01 | P-08 | PUA, Klara, PI | G0 |
| GB-27 | Om ansökan med namn och budget får ligga i kodförrådet | FH-10 | P-33 | PI och ägaren | G0 |
| GB-28 | Klinikernas arbetsgivare och egenskap; vårdgivare och journalsystem för bedömningar och remisser | FH-05 | P-19, P-20, J-04, J-05, SB-27 | Forskningshuvudman och PI | Underlag G0; fastställt G3 |
| GB-29 | Vem som avgör kill-kriterierna 2027-01-31, 2027-02-19 och 2027-03-31, vem som informeras och hur; hur en nedskärning stäms av mot systembeskrivning v1.0 | §5, ÄG-05, ÄG-06 | — | Ägaren och PI | G0 |
| GB-30 | Löst i planen v0.5: akut risk bedöms efter samtycke som behörighetskriterium (planen §15 Q-07, §9.2 och §9.5; RDR-12 p. 3 och 5; RDR-10 p. 4). Inget att fylla i | FH-13 | — | — | — |
| GB-31 | Ansvarig och tidplan för DPIA enligt KI:s anvisningar, KI:s registeranmälan och integritetsinformation; vem som undertecknar DPIA:n | PU-06 | — | KI:s behöriga företrädare; PI för registeranmälan | Plan G0; slutsats M-DPIA; undertecknat G3 |
| GB-32 | Låsperiod för Object Lock och kriterier för lagringstid (G2); backupleverantör (G3); 46elks roll (personuppgiftsansvarig som operatör, som bolaget anger, eller biträde under ett biträdesavtal som begärs från 46elks) och avtalet, med vem som undertecknar (G3); beslut om att ingen andra SMS-leverantör hålls i beredskap (G3) | PU-03, PU-07 | P-14, P-15, J-08, J-09, SB-30, SB-34 | PUA och biträdet | G2 / G3 |
| GB-33 | Vilken juridisk person som utfärdar studiesystemets avsiktsförklaring (standardantagande: forskningshuvudmannen) | FH-01, FH-20 | P-39 | Forskningshuvudman, PUA, Klara Psykiatri, ägaren | G0 |
| GB-34 | Löst i planen v0.5: Q-29 är definierad i §15 (sömnrestriktion i återkopplingen; RDR-16). PI beslutar frågan vid G2 (FH-13). Inget att fylla i | Vad G2 kräver, FH-13 | — | — | — |
| GB-35 | PI:s bekräftelse av åldersspannet för forskningshuvudmannens räkning (alternativ A, B eller C), med datum | FH-14; §3 kriterium 19 | — | PI | G0 |
| GB-36 | Klaras skriftliga besked om bolaget omfattas av cybersäkerhetslagen; PUA:s dokumenterade olämplighetsprövning av operatörsrollen | KP-07 | — | Klara Psykiatri; PUA | G0 |
| GB-37 | Utgår (ägarens inriktning 2026-12-11; OD-2, OD-3): samrådet med Regionarkivet begärs inte. Inget att fylla i | PU-08 | — | — | — |
| GB-38 | KI:s arkivansvarig (roll); besked om KI kräver sitt intyg om ansvarsfördelning eller ett annat avtal med Region Stockholm som medelsförvaltare; KI:s motsvarighet till arkivredogörare, om någon | PU-09 | P-36, P-37, P-43 | KI:s behöriga företrädare; KI:s arkivansvarig konsulteras | G0 |
| GB-39 | KI:s registrator och besked om registreringen (Q-38) | PU-10 | J-29 | KI:s registrator | G3 |
| GB-40 | Den lagring hos KI som tar emot arkivpaketet, med åtkomst, sökning, gallring vid varje frist och kostnad 2030 till omkring 2040 (Q-39) | PU-11 | — | KI:s arkivansvarig | G4 |
| GB-41 | Vem som bekräftar poster i registret för designunderlag per regelverk, med delegationsreferens; delegationen omfattar också de särskilda gallringsbeslut som KI:s rutin lägger hos PUA och svaren i arkivkontrollen | PU-13, PU-01 | P-42, P-35 | KI:s behöriga företrädare | G0 |
| GB-42 | Svarsdatum för de fem samlade e-postutskicken (§8 a) | §8 a | — | PI | G0 |

### B. Beslut som krävs, per grind

- **G0 (2027-01-31):** FH-01 … FH-10, FH-14 (åldersspannet), ÄG-01 … ÄG-03 (ÄG-01 utom licensen), KP-01 … KP-07, PU-01 … PU-04, PU-05 (delen om driften i RDR-21), PU-06 (tidplan), PU-08 (frågelistan skickad), PU-09, PU-10, PU-12 (utlåtanden beställda) och PU-13 (genomgång och leverans). Q-01, Q-02 (inklusive utfärdaren av avsiktsförklaringen), Q-03, Q-04 (drift och KI:s godkännande som lagring), Q-09 (åldersspannet), Q-21 (avtalskedja och jäv), Q-22, Q-23 (principer), Q-24 (domäner registrerade och nummer beställt), Q-26 (driftformen), Q-27 a, Q-41 (utlåtande beställt). PI:s rad om GCP och monitor (FH-08, P-22), före undertecknandet av roll-PM:et; standardantagandet nej gäller tills PI svarat.
- **G1 (2027-02-15):** ÄG-04; FH-06 c, preliminär MDR-ståndpunkt undertecknad (GB-18). Q-36. Studiesidan: KI:s besked om publicering och tredjepartsskript (§4.1 tabell).
- **2027-02-19:** ÄG-05.
- **G2 och M1 (2027-03-31):** FH-11 … FH-22, PU-07, PU-12 (princip), ÄG-06, ST-03 (råd); rekommenderat ST-01. Q-05, Q-06, Q-07, Q-08 (utlåtande), Q-09, Q-10, Q-12 (pilotdelen), Q-15, Q-17 a, Q-18 (pilot), Q-19, Q-25, Q-29, Q-30, Q-31, Q-32, Q-40, Q-41 (princip).
- **M-DPIA (2027-05-10):** PU-06, slutsats om kvarstående risk; Q-26 (nyckelförvaring).
- **G3:** ÄG-01 (licensen till koden, undertecknad innan biträdesavtalet undertecknas; förenkling 17), PU-03 (46elks roll och avtal), PU-08 (KI:s format i bevarandestrategin och kartläggningen för pilotens handlingstyper; arkivexporten visad på syntetiska data, WP16-T07), PU-10, registeranmälan för piloten (§4.1 tabell), påståendekontrollen på registertexten om Q-18 registrerar piloten (§4.1 tabell; ägarens inriktning 2026-12-11, beslut (g)), PU-13 (de poster som pilotens funktioner vilar på är bekräftade). Q-04 (46elks), Q-08 (fastställt), Q-13, Q-14, Q-17 b (prospekt; kopior hos SMS-leverantören), Q-17 c (pilotens typer), Q-17 d, Q-21 (licensen), Q-23 (namn), Q-27 b, Q-38.
- **G4 och senare:** PU-11, PU-13 (poster för RCT:n bekräftade före G5), påståendekontrollen vid G4 (§4.1 tabell; ägarens inriktning 2026-12-11, beslut (g)). Q-11, Q-12, Q-16, Q-17 b (övrigt), c (slutligt) och e, Q-18 (RCT), Q-20, Q-28, Q-33, Q-34, Q-35, Q-39. Tabellerna i §4.1 och §4.4 samt §4.5.

## Versionshistorik

| Datum | Version | Ändring |
|---|---|---|
| 2026-12-10 | 0.1 | Första utkast. Samlat beslutsunderlag för G0: kritisk väg, G0-kriterier enligt planen §6, punkter per ansvarig (PI och forskningshuvudman, ägaren, Klara Psykiatri, PUA och dataskyddsombud, statistiker), samtliga Q-01 … Q-28 med standardantagande och grind, människoåtgärder enligt playbook §8, kill-kriterier enligt ADR:en före 2027-03-31 och checklista för G0-mötet. |
| 2026-12-10 | 0.1 | Granskning före första godkännande, fortfarande utkast. G0-kriterierna kompletterade enligt planen §6 (delegationsreferens och utfärdare av avsiktsförklaringen i roll-PM:et, Q-21 skriftligt med undertecknad licens, Q-03 upphandlingsväg, domäner registrerade och 46elks-nummer beställt, akut risk och mottagare i–iv i utlåtandebeställningen; nya kriterier 11–13). Rättat FH-06: planen §6 kräver en undertecknad preliminär MDR-ståndpunkt vid G1 (REQ-GOV-007), ingen motsägelse mot RDR-01. Listan "Vad G2 kräver" kompletterad (avsiktsförklaringen v1.0 undertecknad, SFS 2026:1229 VER, Q-17 a, Q-29, avvikelsetabellen). Q-17 delad i a (G2, ny punkt PU-07), b (G3) och c (G4). M-DPIA 2027-05-10 tillagd (PU-06). Två statistikerroller enligt planen §3 (ST-01). 46elks-avtalet enligt RDR-21 p. 2. Akut risk: planen §15 och RDR:erna oförenliga, redovisat i FH-13 och GB-30. Budgetsidor rättade till s. 9–11. Mildrade och EXT-märkta påståenden om EPM:s vägledning, LOU-undantaget och DSA. Nya fält GB-33 och GB-34. |
| 2026-12-10 | 0.2 | Anpassat till planen v0.5: ägarens inriktning om åldersspannet (alternativ C; PI bekräftar vid G0, GB-35); övergångsregeln i SFS 2026:1229 ur primärtexten; G0-kriterierna 14–19 (arkivansvar, samråd med Regionarkivet, nya rättsutlåtanden, leverantörskedjan, delegationen för arkivbesluten, åldersspannet) med punkterna FH-21, FH-22, KP-07 och PU-08–PU-12; frågan om sömnrestriktion har nu ID Q-29, och GB-30 och GB-34 är lösta i planen; registret utökat till Q-01–Q-41; neutral formulering av vägen vid slutsatsen MDSW; stoppvillkor för RSK-24 och RSK-25; mallens fält omdöpta till MK-nn; källtabellen uppdaterad med nya SRC-ID:n och bevakningslistan. |
| 2026-12-10 | 0.3 | Källkontroll mot primärtexterna (omgång 4; `../verification/source-verification-checklist.md`): statusen PRIM (räknas som overifierad, som EXT) i kriterium 8 och FH-09; "flerfaktorsautentisering" i stället för "stark autentisering" (HSLF-FS 2025:57); vägen vid MDSW med undantagen i HSLF-FS 2021:32 6 kap. och förslagets lydelse (art. 70 ändras inte); alternativ A och CONSORT-C/SPIRIT-C (0–19 år); EPM:s krav vid elektroniskt samtycke; ändringsansökan bedöms av forskningshuvudmannen genom PI enligt delegering; DPIA före första prospektposten; Q-02 etikgodkännandet vid sidan av uppgiften; Q-11 blockstorlekar i randomiseringsplanen; källtabellen (arkivförordningen 14 §, RA-FS 2026:2/2026:3, MDFFS 2021:2, annonser, Läkemedelsverkets svar). Inget fält för underskrift eller verifiering ifyllt |
| 2026-12-10 | 0.4 | Ägarens inriktningar 2026-12-10 (strängare tolkning genom utformningen när ändringen är liten; dokumentera designunderlaget): punkt i §8 om att gå igenom metoden och registret för designunderlag med PUA och dataskyddsombudet. |
| 2026-12-10 | 0.4 | Granskning före första användning, fortfarande utkast. Ny punkt PU-13 om metoden och registret för designunderlag. Den säger vem som bekräftar för PUA:s räkning (inte dataskyddsombudet), att poster som vilar på mildare praxis kräver PUA:s beslut, att obekräftade poster inte tas i bruk i produktion och att registret levereras som PDF/A. Punkten i §8 och raderna i §6 är anpassade, och §1 nämner metoden och registret. |
| 2026-12-10 | 0.5 | Metoden för designunderlag v0.2. Kriterium 3 och 16: inget rättsutlåtande beställs för JF-delfrågor som en bekräftad post stänger. Kriterium 18 omfattar bekräftelse av poster. PU-13 omarbetad: roller per regelverk, delegationsreferens (GB-41), leverans tillsammans med ägarens inriktningar, och "utanför utveckling och CI" i stället för "i produktion". §6 och §8 anpassade, och "postnummer" ersatt. |
| 2026-12-11 | 0.6 | KI-ombasering efter ägarens inriktning 2026-12-11 ("Karolinska Institutet is forskningshuvudman"; KI bekräftar vid G0, Q-02) och källorna som lades in 2026-12-11. §1: läget 2026-12-11 med KI:s källor; Region Stockholms tre arkivutkast ej tillämpliga; frågelistan till KI:s arkivansvarig. §2: G0-, M-DPIA- och G3-raderna samt listan för G2. §3: kriterierna 1, 3 (not), 11, 12, 14, 16 och 18; kriterium 15 utgår med numret kvar. §4: FH-01, FH-04, FH-06, FH-08, FH-18, FH-19 och FH-21; ÄG-01, ÄG-02 och KP-01; PU-01–PU-04, PU-06, PU-07, PU-08 (ny inriktning, ID kvar) och PU-09–PU-11; registeranmälan (PI) i tabellen i §4.1; i tabellen i §4.4 Q-17 b–e omformulerade och raden Informationsredovisning struken. §5: raderna RSK-24 och RSK-25 strukna. §6: sponsorn PI + KI, KI:s godkännande av lagringen, DPIA enligt KI:s anvisningar, registeranmälan och KI-frågelistan. §7: Q-02, Q-03, Q-04, Q-17, Q-19, Q-22, Q-25, Q-27, Q-37 (ej tillämplig), Q-38, Q-39 och Q-40. §8, §9 (SRC-LAW-29, SRC-LAW-31, SRC-LAW-32 och SRC-GUIDE-24, -26…-31; Region Stockholms regler ej tillämpliga), GB-03, GB-12, GB-16, GB-24, GB-31, GB-32, GB-37 (utgår), GB-38–GB-41 och §B. 46elks roll är en fråga för KI:s behöriga företrädare. Region Stockholm är kvar som medelsförvaltare; vem som betalar och avtalar med Klara Psykiatri, vem som undertecknar biträdesavtalet, om ett intyg om ansvarsfördelning behövs och om Afa ska informeras är öppna frågor. Inget fält för underskrift, godkännande eller verifiering ifyllt. |
| 2026-12-11 | 0.7 | Granskning av KI-ombaseringen. §1: rekommenderad standard för avtalen (JF-15), arkivlagen 15 §, 46elks biträdesavtal på begäran med sitt villkor, Afas avtal och villkor samt Klaras intyg som underlag (SRC-APP-27–29) och versionerna av G0-utkasten rättade. Kriterium 1: arkivlagen 12 och 15 §§. G2-listan: försäkringens begränsningar. FH-02: projektledarens anställning (villkoren punkt 6). FH-10 och GB-23: bara ett eventuellt beslutsbrev återstår (J-12). FH-18 och Q-19: vad SPS täcker och samlingsförsäkring som rekommenderad standard. FH-19, Q-25 och Q-40: villkoren punkt 3, 5 j, 12.3, 16.1 och 16.4 i stället för "inte verifierade"; medelsförvaltaren lämnar en underrättelse enligt punkt 16.1. FH-21: RA-FS 1999:1 7 § ordagrannare. §4.1: Afas begäran om projektmaterial och kopia av etikgodkännandet till Afa. ÄG-01 och ÄG-02: licensen mot Afas texter och villkoren om finansiering. KP-01: Klaras intyg är en avsiktsförklaring. PU-02: KI:s regler om godkända system (Anvisningar 2.1–2.3). PU-03: vem som tecknar med 46elks (rekommenderad standard: biträdet) och att förfrågan 2026-03-09 inte är verifierad. PU-08, Q-37: KA-01…KA-14 och listans svarsregister. Q-02: i vars verksamhet forskningen utförs. Q-04: jämförelsen av SMS-leverantörer som analys. Q-20, Q-21, Q-22 enligt planen. §9: källraderna för SRC-APP-27–29. Inget fält för underskrift, godkännande eller verifiering ifyllt. |
| 2026-12-11 | 0.8 | Designförenklingarna 2, 3, 5, 6, 10, 11, 12, 13, 15, 18, 20, 21, 28, 29, 30, 31, 32, 35, 37, 47, 53, 54, 58, 62, 66, 67, 68 och 75 tillämpade, och förenklingarna 4, 17, 26, 38, 43, 46, 69 och 71 delvis tillämpade (ägarens inriktning 2026-12-11, beslut 1–4, "Approve all 77"); förenklingarna 48 och 72 är vilande i väntan på arkivkontrollen (`../changes/CHG-0001.md`), med en notering vid PU-05 och Q-36 och planens krav oförändrade. §1: bärande källor (förenkling 2), sidan "Servrar och lagring" bland KI:s källor (L-14), bevakningslistan W-01 … W-31 med aktiva och villkorade rader (förenkling 5), MDR-mallen som disposition v0.5 (förenkling 20), versionerna av G0-utkasten och registrets 27 föreslagna poster. §2: den kritiska vägen (dispositionen, påståendekontroll, programspråket före WP02) och G2-listan (påståendekontroll och rutin, förenkling 68; systembeskrivning utan källtabell, förenkling 2; en informationstext med avsnitt för 16–17-åringar och integritetsinformationen, förenkling 10; 2027 års lydelse av 18 § för alla samtycken, förenkling 26 och DBR-019). §3: kolumnen Lag och regeln att bara kriterier märkta nej får föras vidare (förenkling 17; DBR-011; OD-10), kriterierna 4 (disposition), 7 (baslinjetaggen, förenkling 18), 8 (bärande källor), 10 (förvaltare och ersättare, förenkling 58) och 11 (licensen till G3), kriterium 13 delat i 13 a och 13 b, och nytt kriterium 20 om de fem samlade e-postutskicken (DBR-012). §4.1: FH-05 (förenkling 30), FH-06 (disposition i rubriken och i (a), D-04 struken, påståendekontroll med DBR-025, matrisregel 7 b och vägen vid slutsatsen MDSW som utreds vid omplaneringen), FH-08 med PI:s rad om GCP och monitor (förenklingarna 32 och 75), FH-09 (bärande källor och V-listan), FH-13 (ingen visad summa vid gränsvärden bara på ISI som rekommendation, förenkling 38), FH-14 (förslaget utan väg via vårdnadshavare, DBR-018; markeringen "under 18", förenkling 66; SPIRIT-C och CONSORT-C som PI:s val, förenkling 11), FH-17, FH-19, FH-20 (planen WP02, förenkling 47), raden Roller (förenklingarna 32 och 75) och raden Studiesida (förenkling 37). §4.2: ÄG-01, ÄG-02 (ett externt penetrationstest, förenkling 15; egen tillgänglighetsgranskning, förenkling 28 och DBR-004), ÄG-06 och ÄG-07 (REDCap-breven skickas inte som standard, förenkling 71; KTA-frågan i Q-11, förenkling 13). §4.3: KP-02 och KP-03 (förenkling 58), KP-04 (ingen kvällsjour, förenkling 3), KP-05 (förenkling 31; kriterierna 13 a och 13 b) och KP-07 (förenkling 69). §4.4: PU-02 (sidan "Servrar och lagring" finns nu i underlaget och är ITA:s tjänstekatalog, Q-04 kvarstår, L-14; lösenord och TOTP, förenkling 31), PU-03 (DBR-002, förenkling 62; ingen andra SMS-leverantör i beredskap, förenkling 53), PU-06 (KI:s mallar, förenkling 4), PU-13 (registrets poster listade efter grund) och raderna Q-17 b (förenkling 43), Q-17 c (WARC 1.1 tills KI har godtagit WACZ, förenkling 46; DBR-017), Q-27 b (DBR-013 och DBR-014) och Q-15 (DBR-003 och DBR-004). §4.5: listframtagare i stället för randomiseringsstatistiker och avstämning vid fasta tillfällen (förenklingarna 13 och 6); ST-02:s standardantagande om blockstorlekar följer RDR-14 p. 1 (storlek 2 används inte). §5: raderna 2027-01-31, G1, 2027-03-31 och MDSW. §6: raden om randomiseringslistan. §7: Q-04, Q-07, Q-09 (DBR-018 och DBR-020), Q-11, Q-16 (formuläret bara om betalda annonser körs; DBR-027), Q-15 (DBR-003 och DBR-004), Q-17, Q-21, Q-22, Q-23, Q-24, Q-26, Q-27, Q-28, Q-29 och Q-36. §8 (bland annat driftformen egen VM) och nytt §8 a. §9: bevakningslistan, källraden för MDR (SRC-LAW-09 struken) och raden för SRC-GUIDE-28 med sidan "Servrar och lagring" (L-14). Fälten GB-14, GB-15, GB-16, GB-19, GB-22 och GB-32, nytt fält GB-42 och §B (bland annat licensen i ÄG-01 och Q-21 vid G3, förenkling 17). Kriterierna 3 och 16 säger förenkling 1 i stället för nedskärning 1. §9: MCFFS 2026:8, 2026:11 och 2026:12 finns i underlaget, eftersom W-13 är stängd som läst (förenkling 5). Fältet GB-21 (förenkling 71). §B: Q-17 b vid G3 även för kopiorna hos SMS-leverantören (förenkling 43). Inget fält att fylla i och inget fält för underskrift, godkännande eller verifiering är ifyllt. |
| 2026-12-11 | 0.9 | Ägarens beslut (a), (c) och (g) från genomgången efter förenklingarna (ägarens inriktning 2026-12-11, beslut (a)–(h)). (a) M1 och sommartidsbytet: §2 den kritiska vägen och datumtabellen, ÄG-06 och raden 2027-03-31 i kill-kriterietabellen i §5. De 28 utskicken över ett sommartidsbyte körs i CI-simuleringen av den byggda releasen med injicerad klocka (REQ-SCH-015), och staging kör resten av vägen i realtid på bakåtdaterade syntetiska data och dessutom en kort körning i realtid över sommartidsbytet 2027-03-28. M1 är grön när båda delarna är gröna, och ingen byggd version innehåller någon klockförskjutning (förenkling 33). (c) Studiesidan: i §4.1 byggs rekryteringsdomänen för RCT:n vid G4 oavsett vad Q-16 ger, med en statisk informationssida om studien, och ett intresseformulär läggs till bara om PI väljer betalda annonser (Q-16; DBR-027). Q-15 i §4.4 och §7: PUA publicerar också rekryteringsdomänens tillgänglighetsredogörelse, från G4. (g) Påståendekontrollen: ny rad i tabellen Senare grindar i §4.1 (vid G3 om Q-18 registrerar piloten, och vid G4) och raderna G3 och G4 i §B. §1, kriterierna 1, 3, 4 och 16 och PU-13: versionerna av roll-PM:et (v0.9), frågelistan (v0.8), MDR-dispositionen (v0.6), systembeskrivningen (v0.7), metoden (v0.6) och registret (v0.5). FH-05 och §7 Q-08 (ägarens inriktning 2026-12-11, kopplingen till journalen): vilket journalsystem klinikerna skulle skriva i, och om det kan ta emot ett utkast till journalanteckning eller öppnas på rätt person via en länk (RDR-11; JF-01 i); standardantagandet för Q-08 i §7 anger att ingen koppling till en journal byggs innan JF-01 är besvarad. FH-05, §7 Q-08 och källtabellen (kontrollen av formuleringarna om patientdatalagen 2026-12-11): klinikern journalför hos den vårdgivare i vars verksamhet vården ges, egenskapen avgör inte ensam journalplikten och forskningshuvudmannen kan själv vara vårdgivare (1 kap. 3 §); patientdatalagen 3 kap. 1 § märks "primärtext finns i evidence; EXT tills en namngiven person verifierat". Inget fält att fylla i och inget fält för underskrift, godkännande eller verifiering är ifyllt. |
| 2026-12-12 | 0.10 | Ägarens inriktning 2026-12-12, beslut (i) och (j). §1: rubrikens datum (Läget 2026-12-12) och, i listan över G0-utkast, versionerna av metoden (v0.7) och registret (v0.6); PU-13: registrets version (v0.6). Beslut (j) ändrar bara planen: uppgifterna WP08-T01–T06 och WP09-T01 blir M1-delleveranser med datum 2027-03-24 (planen §11). ÄG-06, datumtabellen i §2 och kill-kriterietabellen i §5 anger inga datum för delleveranserna och är oförändrade. Beslut (i) ändrar inget i underlaget. Inget fält att fylla i och inget fält för underskrift, godkännande eller verifiering är ifyllt. |
| 2026-12-12 | 0.11 | Ägarens inriktning 2026-12-12, Afas villkor och finansiering av utvecklingen. ÄG-01 (standardantagandet) och §7 Q-21: licensen ger Klara Psykiatri rätt att förvalta systemet efter projektet och KI tillgång till källkoden; planen läser Afas villkor om öppen publicering och immateriella rättigheter (punkt 5 i, 14 och 15) som bindande för projektresultatet, inte för studiesystemets kod, och om Afa läser villkoren på samma sätt är en fråga för PI (Q-25). ÄG-02 (rubrik, Vad, standardantagande, varför människa), §7 Q-22, checklistan i §8 och GB-16: ägarens kapacitet och finansieringen av penetrationstestet, säkerhetstesterna och driften, i §7 Q-22 också av verktygen för PDF/A och webbarkivering. §1 och §3 (kriterierna 1, 3 och 16) samt PU-13: versionerna av roll-PM:et (v0.10), frågelistan (v0.9), brevutkasten (v0.7), metoden (v0.8) och registret (v0.7). Inget fält att fylla i och inget fält för underskrift, godkännande eller verifiering är ifyllt. |
