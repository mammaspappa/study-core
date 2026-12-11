# Frågor till KI:s arkivansvarig — studiesystemet för Afa Dnr 20260248

**Titel:** Frågor till KI:s arkivansvarig — studiesystemet för Afa Dnr 20260248
**Version:** 0.3 (UTKAST)
**Datum:** 2026-12-11
**Status:** utkast — ej skickat. Inga svar har kommit in.
**Ägare/undertecknare:** frågeställare: PI, eller den PI utser, för Karolinska Institutets räkning [ATT FYLLA I: KAF-01]; mottagare: KI:s arkivansvarig [ATT FYLLA I: KAF-02]. Utkastet är skrivet av en Claude Code-session under ägarens tillsyn. Claude Code skickar det inte och fyller aldrig i svarsregistret (avsnitt 4).
**KI:s diarienummer:** [ATT FYLLA I: KAF-04]
**Hör till:** Afa Dnr 20260248; genomförandeplanen §6 (G0, G3, G4, G7), §13 (arkivkontrollen) och WP19-T15. Ersätter `samrådsunderlag-regionarkivet.md`, `gallringsframställan.md` och `informationsredovisning-underlag.md`, som utgår.
**Spårbarhet:** Q-02, Q-17, Q-22, Q-38, Q-39, Q-40 · RDR-18, RDR-21 · REQ-DAT-014, REQ-DAT-016, REQ-DOC-009, REQ-OPS-013 · DBR-015, DBR-017 · JF-02, JF-06, JF-07, JF-17, JF-18, JF-19, JF-20, JF-21 · SRC-APP-29, SRC-LAW-05, SRC-LAW-17, SRC-LAW-25, SRC-LAW-29, SRC-GUIDE-24, SRC-GUIDE-28 · WP16-T07, WP19-T12, WP19-T15, WP20-T04

---

## 1. Syfte

Karolinska Institutet (KI) är forskningshuvudman för studien enligt ägarens inriktning 2026-12-11, och KI bekräftar det skriftligt vid G0 (Q-02). Studiens handlingar behandlas som allmänna handlingar i KI:s arkiv (arkivlagen 3 och 4 §§; SRC-LAW-05), under förutsättning att KI bekräftar sin roll vid G0 och att forskningen utförs i KI:s tjänst (P-04; JF-15 a). Region Stockholm är medelsförvaltare enligt ansökan men inte huvudman för handlingarna, så regionens arkivregler gäller inte.

Listan samlar de bekräftelser som planen behöver från KI:s arkivansvarig: svaret på arkivkontrollen i varje ändringspost (genomförandeplanen §13; ägarens beslut OD-9) och de arkivfrågor som metoden för regulatoriska bedömningar lägger på arkivansvarig (`regulatory/design-basis-method.md` §6). KI:s dokumenthanteringsplan v1.11 (Dnr 1-1132/2024, process 4.4) finns i underlaget (SRC-LAW-29), så listan ber KI att bekräfta projektets läsning av planen och att besvara det som planen inte avgör. Den föreslår inga rutiner utöver dem som KI:s regler och Riksarkivets föreskrifter redan anger.

Varje fråga har ett rekommenderat standardval, som gäller i utvecklingen tills KI har svarat och kan ändras utan att något går förlorat. KI:s dataskyddsombud konsulteras men bekräftar inget. Frågor om avtal, sekretess och godkända system går till KI:s behöriga företrädare.

## 2. Standardval tills KI har svarat

- **Ingen gallring utan ett registrerat beslut av KI.** Utgångspunkten i KI:s dokumenthanteringsplan är att en handling bevaras; annars krävs ett särskilt gallringsbeslut (SRC-LAW-29). Statliga myndigheter får gallra bara enligt Riksarkivets föreskrifter eller beslut, om inte lag eller förordning har särskilda gallringsföreskrifter (arkivförordningen 14 §). Handlingar med grundläggande uppgifter om projektets syfte, metod och resultat bevaras alltid. Ingen gallring verkställs innan KI har prövat om handlingarna ska bevaras för sitt bestående värde, och när KI bestämmer en frist beaktas att handlingarna inte gallras förrän resultaten har redovisats och publicerats eller på annat sätt offentliggjorts, en skälig tid för att verifiera dem har gått och den ekonomiska redovisningen är klar (RA-FS 1999:1 6–8 §§; SRC-LAW-25).
- **Strikta arkivformat.** Arkivuttag innehåller bara XML eller CSV med lodstreck som avgränsare och kolumnbeskrivning, PDF/A, UTF-8-text och webbarkiv som okomprimerade WARC 1.1-filer; WACZ först när KI:s arkivansvarig har godtagit formatet (KA-03), eftersom ett WACZ-paket är en ZIP-behållare med indexfiler i JSON. Ingen JSON och ingen Markdown, tills KI:s arkivansvarig har bekräftat listan (RDR-18 p. 8 och p. 11 rad 29; DBR-017).
- **Överlämnande i ett steg.** Vid G7 går arkivpaketet, dekrypterat och med kontrollsummor, till den lagring hos KI som arkivansvarig anvisar, mot KI:s kvittens. En eventuell senare leverans till Riksarkivet är KI:s sak (arkivförordningen 16 a och 17 §§).
- **Arkivkontroll före ändring.** En ändring av lagringssätt (drift, säkerhetskopior eller SMS-leverantör, byte av databasens huvudversion eller arkivuttagets format), av rutinerna för handlingar, av bevarande, av huvudman eller av driftformen genomförs inte förrän ändringsposten har KI:s arkivansvariges svar (genomförandeplanen §13). De förenklingar i designanalysen som ägaren har godkänt men som ändrar lagring, rutiner för handlingar, bevarande, arkivformat eller exportslag väntar på den kontrollen i ändringsposten `docs/changes/CHG-0001.md`, en rad per förslag; ingen av dem genomförs förrän KI:s arkivansvarig har svarat på dess rad.

## 3. Frågor

| ID | Fråga | Rekommenderat standardval | Senast | Svarar | Underlag |
|---|---|---|---|---|---|
| KA-01 | Bekräftar KI projektets koppling av studiens 31 informationstyper (bilaga 1; RDR-18 p. 11) till raderna i KI:s dokumenthanteringsplan v1.11, process 4.4 och de allmänna raderna 2.6 och 2.7, även de rader som är markerade som projektets egen läsning? Särskilt: meddelanden (inkommande SMS och återkoppling, rad 16 och 19), protokollversioner (rad 1), källkod (rad 28), anteckningar om personer som aldrig gick med (rad 5), telefonnummer och andra kontaktuppgifter efter studiens slut (rad 8, Kodnyckel, projektets läsning; JF-07 b ii) och deltagarsidorna bakom SMS-länkarna, som projektet läser som projektets webbsidor och fångar per release som webbarkiv (rad 29, Webbsidor; REQ-OPS-013; DBR-017). Vilket stöd har raden Kodnyckel (10 år efter projektslut), som inte anger någon föreskrift? | Kopplingen som föreslagen. Varje typ bevaras tills kopplingen är bekräftad, och standardvalen i avsnitt 2 gäller. | G3 för pilotens typer; G4 för övriga | Arkivansvarig; med PI för rad 5 | SRC-LAW-29; SRC-LAW-25 |
| KA-02 | Vem fattar det särskilda gallringsbeslutet för informationstyper som ingen rad i planen täcker, och på vilket förslag? Typerna är uppgifter om personer som aldrig gick med (rad 5); personalens medlemskap, roller och delegeringar samt inloggningsuppgifter och sessioner (rad 4); lottningslistans importfil (rad 10); rent tekniska kolumner i utskicksplaner och utskickskö (rad 11); kopior hos SMS-leverantören (rad 12); hashvärden för länkar (rad 13); okända avsändare (rad 16); granskningsposter och meddelanden om granskningskön (rad 17); andra begäranden från registrerade (rad 21); revisionsloggen (rad 23); låsningsdumpar (rad 24); driftmätningar (rad 25); tekniska loggar (rad 26); nyckelmaterial (rad 27) och källkod (rad 28). Är RA-FS 2021:6 tillämplig på loggarna? Bekräftar KI att säkerhetskopior och WAL som bara hålls för återställning är säkerhetskopior enligt TF 2 kap. 13 § andra stycket och inte allmänna handlingar (rad 27)? | Förslag till KI:s beslut, med raderna A–N i `gallringsframställan.md` som underlag: ett beslut av KI per typ; uppgifter om personer som aldrig gick med gallras tre månader efter avslut, beslutat före det första prospektet; tekniska loggar gallras efter 12 månader, utom poster som behövs för handlingarnas äkthet. Tills KI har beslutat bevaras varje typ. | Före det första prospektet (G3) för personer som aldrig gick med; före det första SMS:et till en deltagare (G3) för kopior hos SMS-leverantören (rad 12), som enligt RDR-21 p. 8 raderas redan under studien; G4 för övriga, för lottningslistans importfil (rad 10) i alla fall före importen (G5) | Arkivansvarig | RA-FS 1999:1 5 och 8 §§, RA-FS 2021:6 (SRC-LAW-25); SRC-LAW-29; Q-17 b |
| KA-03 | Vilka bevarandeformat anger KI i sin bevarandestrategi för systemet (RA-FS 2009:1 3 kap. 1–2 §§): XML eller CSV med lodstreck, nivå av PDF/A, UTF-8-text, WARC eller WACZ med metadata, källkod och inkommande PDF-filer med elektronisk underskrift? Gäller någon leveransinstruktion hos KI? (KI:s arkivsida hänvisar till RA-FS 2009:2, som upphävs 2027-02-01.) | Den strikta listan i avsnitt 2 och RDR-18 p. 8. Provexporten på syntetiska data (WP16-T07) är underlag för KI:s test före drift (RA-FS 2009:1 3 kap. 5 §). | G3 för pilotens typer; G4 slutligt | Arkivansvarig | SRC-LAW-25; SRC-LAW-29; Q-17 c |
| KA-04 | Måste varje deltagares samtyckeshandling återges som PDF/A när samtycket lämnas, eller räcker det att den återges vid arkivuttaget ur den oföränderliga samtyckesloggen? | Vid arkivuttaget. Funktionen för återgivning vid samtyckestillfället finns men är avstängd, om inte KI kräver den (REQ-DAT-016). | Före det första samtycket (G3) | Arkivansvarig | Q-17 d; JF-21; DBR-015 |
| KA-05 | Ser KI biträdets drift och lagring som teknisk bearbetning och lagring för KI:s räkning, med villkoren i RA-FS 2009:1 1 kap. 9–10 §§ i biträdesavtalet (åtkomst till program och dokumentation, skyldighet att följa föreskrifterna, KI:s och Riksarkivets rätt till kontroll)? Eller är lag (2015:602) om överlämnande av allmänna handlingar för förvaring (inte i underlaget) eller arkivförordningen 6 § andra stycket tillämplig? | Teknisk lagring för KI med villkoren i 1 kap. 9–10 §§; inget överlämnande för förvaring och inget samråd. Sekretessfrågan (OSL 10 kap. 2 a §) besvaras av KI:s behöriga företrädare (JF-02). | Innan biträdesavtalet undertecknas (G0, senast G3) | Arkivansvarig; behörig företrädare för sekretessen | SRC-LAW-25; SRC-LAW-05; RDR-21 |
| KA-06 | Svarar KI:s arkivansvarig på arkivkontrollen i varje ändringspost innan ändringen genomförs, och inom vilken tid? När samråder KI med Riksarkivet (arkivförordningen 6 §; RA-FS 2009:1 3 kap. 1 § allmänna råd)? | Svar i ändringsposten inom en tid som avtalas med KI (förslag: fem arbetsdagar). Samråd med Riksarkivet bara om arkivansvarig beslutar det, eller om verksamhet ska överföras till ett enskilt organ; då ska KI samråda i god tid. | G0 | Arkivansvarig | SRC-LAW-05; SRC-LAW-25 |
| KA-07 | Vad är projektslut när fristerna räknas? Registrerar KI:s blankett "Bevarande eller gallring av forskningsdata", som PI undertecknar, även beslutet om unika rådata vid projektslut (RA-FS 1999:1 7 § och bilaga 1 B)? Binder en fast tid i informationstexterna, till exempel "minst tio år", KI att gallra då, även om data senare bedöms vara unika eller ha bestående värde (JF-20 b)? Afas villkor: slutrapport inom 90 dagar efter projekttiden och granskningsrätt även därefter (punkt 12.3 och 3; SRC-APP-29). | Projektslut 2030-01-01. PI undertecknar blanketten senast vid projektslut. Informationstexterna håller frågan om bevarande öppen. | G2 (informationstexternas lydelse); G7 (blanketten) | Arkivansvarig med PI | SRC-LAW-29; SRC-LAW-25; Q-40 |
| KA-08 | Sker raderingen hos biträdet efter KI:s kvittens (den levande databasen, låsningsdumpar, säkerhetskopior och kopior hos SMS-leverantören) i ett ärende om avveckling av system med ett särskilt beslut enligt gallringsutredning (planens rader 2.6 och 2.7.1)? Eller täcks den av planens allmänna rader om handlingar som överförts eller konverterats för arkivering, på villkoren i RA-FS 2021:6? Villkoret i RA-FS 2021:6 att de nya handlingarna har framställts enligt Riksarkivets föreskrifter om tekniska krav saknar föreskrift efter 2027-02-01 (RA-FS 2026:2). Kan raden ändå användas? Ska tekniska fält som inte följer med dokumenteras, och vad ska förstörelseprotokollet innehålla (RA-FS 2009:1 5 kap. 4 §; JF-07 f, JF-19 f)? | Ett särskilt beslut efter att paketet har kontrollerats. Dokumentationen av de ursprungliga handlingarna bevaras, och det som utelämnats dokumenteras (RA-FS 2009:1 5 kap. 4 §). | Principen vid G4; beslutet före radering vid G7 | Arkivansvarig | SRC-LAW-29; SRC-LAW-25; JF-19; WP20-T04 |
| KA-09 | KI anger att det i dag saknar ett elektroniskt system för arkivering av digitala forskningsdata. Vart går arkivpaketet vid G7, och hur skyddas det? Hur söker man i det utan studiesystemets verktyg, vem verkställer gallring vid varje frist, och vad kostar förvaringen från 2030 till omkring 2040? | En lagring som KI har godkänt och som arkivansvarig anvisar, mot KI:s kvittens; KI:s arkivarie för in paketet i arkivredovisningen (KA-11). Kostnaden bestäms med PI (Q-22). | G4 | Arkivansvarig; PI för kostnaden | SRC-LAW-29; SRC-GUIDE-24 §6.2; SRC-GUIDE-28; Q-39 |
| KA-10 | Vill KI att den avslutade pilotstudiens data levereras separat innan RCT:n startar? | Nej. Pilotens data ingår i det slutliga paketet. | G4 | Arkivansvarig | RDR-18 p. 8 |
| KA-11 | Vilket underlag vill KI:s arkivarie ha för att föra in studiens bevarade forskningsdata i KI:s arkivredovisning (planens rad 2.7.1; arkivlagen 6 § 2; RA-FS 1991:1 6 kap.)? | PI:s blankett, bevarandekartan (RDR-18 p. 11) och schemadokumentet (REQ-DOC-009), om KI begär dem. Projektet för ingen egen informationsredovisning. | G4 | Arkivansvarig | SRC-LAW-29; SRC-LAW-05; SRC-LAW-25 |
| KA-12 | Kan en radering som en registrerad begär efter överlämnandet (efter 2029-12-15) verkställas i arkivpaketet hos KI, och hur förhåller den sig till kravet att de ursprungliga elektroniska handlingarna bevaras innan ändringar görs (RA-FS 2009:1 4 kap. 9 §)? | KI:s beslut efter JF-06 e; ingen ändring i paketet utan KI:s beslut. | Principen vid G4 | Arkivansvarig; behörig företrädare för beslutet om radering | SRC-LAW-25; JF-19 e; JF-06 e |
| KA-13 | Får identitetsuppgifterna och den separat exporterade nyckelfilen gallras när fristen för raden Kodnyckel (10 år efter projektslut) har löpt ut, medan forskningsdata bevaras, så att det bevarade materialet blir pseudonymiserat? Om identifierbara forskningsdata bevaras måste även samtyckena bevaras (raden Samtycken). | Nej före fristen; därefter KI:s beslut. | G2 (informationstexternas lydelse); slutligt G7 | Arkivansvarig | SRC-LAW-29; JF-20 e; Q-40 |
| KA-14 | Räcker hashvärden, hashkedjan och kontrollpunkterna utanför systemet som bevis för att samtyckesposten inte har ändrats under bevarandetiden? | Ja: hashkedjan med kontrollpunkterna utanför systemet (planens standard i JF-21 d). | G3 | Arkivansvarig | JF-21 d; REQ-DAT-016; Q-17 d |

**Registrering ingår inte i listan.** Frågan om vilka handlingar som diarieförs, och om systemets register med registerutdraget enligt REQ-DAT-014 räcker för de typer som KI:s dokumenthanteringsplan markerar för diarieföring (till exempel tillbakadragande av samtycke och begäran om radering eller registerutdrag), går till KI:s registrator (Q-38; JF-18; OSL 5 kap., SRC-LAW-17).

## 4. Svarsregister

Fylls i endast av KI:s roller (arkivansvarig, registrator eller behörig företrädare). Claude Code fyller aldrig i det. Svaren förs sedan in i G0-beslutsunderlaget §7 under de Q-rader de besvarar (Q-17, Q-39, Q-40); KA-05, KA-06 och KA-10 har ingen Q-rad, och svaren på dem står bara i detta register (WP19-T15).

| ID | Svar i korthet | Datum | Roll | Dokumentreferens (diarienummer) |
|---|---|---|---|---|
| KA-01 | | | | |
| KA-02 | | | | |
| KA-03 | | | | |
| KA-04 | | | | |
| KA-05 | | | | |
| KA-06 | | | | |
| KA-07 | | | | |
| KA-08 | | | | |
| KA-09 | | | | |
| KA-10 | | | | |
| KA-11 | | | | |
| KA-12 | | | | |
| KA-13 | | | | |
| KA-14 | | | | |

## 5. Bilagor

1. Tabellen över bevarande och arkivformat i RDR-18 p. 11 (`regulatory-decision-records.md`), svensk version [ATT FYLLA I: KAF-03].
2. Provexporten på syntetiska data enligt WP16-T07, när den finns.
3. Utkastet till arkivplan (WP19-T12), när det finns.
4. Ändringsposten CHG-0001 (`docs/changes/CHG-0001.md`) med de godkända förenklingar som väntar på arkivkontrollen; arkivansvarig svarar på varje rad där (avsnitt 2; genomförandeplanen WP19-T15).

## Att fylla i

| ID | Vad som saknas | Vem | Senast |
|---|---|---|---|
| KAF-01 | Frågeställare: namn, befattning och e-post | PI | Före utskick |
| KAF-02 | Mottagare: KI:s arkivansvarig, namn och kontaktväg | KI | Före utskick |
| KAF-03 | Svensk version av bilaga 1 | Utredaren (utkast); PI godkänner | Före utskick |
| KAF-04 | KI:s diarienummer för ärendet | KI:s registrator | När listan skickas |

## Versionshistorik

| Datum | Version | Ändring |
|---|---|---|
| 2026-12-11 | 0.1 | Första utkast efter ägarens inriktning 2026-12-11 (Karolinska Institutet är forskningshuvudman). Ersätter samrådsunderlaget för Regionarkivet, gallringsframställan och underlaget till informationsredovisningen, som utgår. Bygger på KI:s dokumenthanteringsplan v1.11 (SRC-LAW-29), Riksarkivets föreskrifter (SRC-LAW-25) och arkivlagen och arkivförordningen (SRC-LAW-05). Elva frågor (KA-01–KA-11) med rekommenderade standardval; svarsregistret fylls i bara av KI:s roller. |
| 2026-12-11 | 0.2 | Granskning av KI-ombaseringen. §1: handlingarna behandlas som KI:s allmänna handlingar under förutsättning att KI bekräftar sin roll och att forskningen utförs i KI:s tjänst. KA-01: kontaktuppgifter efter studiens slut och stödet för raden Kodnyckel. KA-02: alla typer som RDR-18 p. 11 markerar som väntande på KI:s beslut, med radnummer; säkerhetskopior och WAL som en fråga om TF 2 kap. 13 §; standardvalet är ett förslag till KI:s beslut, och varje typ bevaras tills KI har beslutat. KA-07: JF-20 b och Afas villkor. KA-08: villkoret i RA-FS 2021:6 efter 2027-02-01 och förstörelseprotokollets innehåll (JF-07 f, JF-19 f). Nya frågor KA-12 (JF-19 e), KA-13 (JF-20 e) och KA-14 (JF-21 d). §4: svaren förs in under de Q-rader de besvarar; KA-05, KA-06 och KA-10 står bara i svarsregistret. Spårbarheten kompletterad. Inget svar ifyllt. |
| 2026-12-11 | 0.3 | Designförenklingarna 8, 43 och 46 tillämpade i de delar som rör listan (ägarens inriktning 2026-12-11, beslut 1–4, "Approve all 77"). §2: de godkända förenklingar som ändrar lagring, rutiner för handlingar, bevarande, arkivformat eller exportslag väntar på arkivkontrollen i ändringsposten `docs/changes/CHG-0001.md`, en rad per förslag (förenkling 8; de vilande delarna av förenklingarna 8 och 43 står där). KA-01: deltagarsidorna bakom SMS-länkarna som projektets webbsidor, fångade per release som webbarkiv (rad 29; REQ-OPS-013; DBR-017; förenkling 46). KA-02: KI:s beslut om kopiorna hos SMS-leverantören (rad 12) före det första SMS:et till en deltagare (G3), och om lottningslistans importfil (rad 10) i alla fall före importen (förenkling 43). §2: webbarkiv som okomprimerade WARC 1.1-filer tills KI har godtagit WACZ (KA-03; DBR-017; förenkling 46). KA-04: DBR-015 i underlaget (förenkling 8). §5: ändringsposten CHG-0001 som bilaga 4. Spårbarheten kompletterad med REQ-OPS-013, DBR-015 och DBR-017. Inget svar ifyllt. |
