# Roller, ansvar och dataflöden — studiesystemet för Afa Dnr 20260248

**Titel:** Roller, ansvar och dataflöden — studiesystemet för Afa Dnr 20260248
**Version:** 0.7 (UTKAST)
**Datum:** 2026-12-11
**Status:** utkast — ej godkänt
**Ägare/undertecknare:** forskningshuvudmannen och den personuppgiftsansvarige, Karolinska Institutet (ägarens inriktning 2026-12-11; KI bekräftar vid G0), genom behörig företrädare enligt KI:s delegationsordning [ATT FYLLA I: P-01, P-02, P-35]; PI Martin Kraepelien; operatören och personuppgiftsbiträdet, Klara Psykiatri AB (antaget, Q-03) [ATT FYLLA I: P-05]; ägaren, dvs. utvecklaren av studiesystemet [ATT FYLLA I: P-09]
**Hör till:** Afa Dnr 20260248
**Spårbarhet:** RDR-01, RDR-02, RDR-03, RDR-04, RDR-05, RDR-07, RDR-09, RDR-10, RDR-11, RDR-12, RDR-13, RDR-14, RDR-15, RDR-18, RDR-19, RDR-21, RDR-22 · REQ-STU-002, REQ-STU-003, REQ-STU-004, REQ-GOV-004, REQ-GOV-005, REQ-GOV-006, REQ-GOV-008, REQ-GOV-010, REQ-ENR-001, REQ-ENR-003, REQ-ENR-006, REQ-ELG-001, REQ-RND-005, REQ-FBK-001, REQ-FBK-002, REQ-FBK-007, REQ-SAF-005, REQ-SAF-009, REQ-WDR-005, REQ-DAT-001, REQ-DAT-003, REQ-DAT-004, REQ-DAT-010, REQ-DAT-011, REQ-DAT-012, REQ-PRV-002, REQ-PRV-005, REQ-PRV-006, REQ-SEC-004, REQ-SEC-005, REQ-OPS-008, REQ-OPS-009, REQ-OPS-013, REQ-AUD-002, REQ-AUD-003, REQ-DAT-014, REQ-DAT-015, REQ-DAT-016, REQ-DOC-005, REQ-DOC-009 · Q-01, Q-02, Q-03, Q-04, Q-06, Q-08, Q-09, Q-11, Q-13, Q-14, Q-15, Q-17, Q-20, Q-21, Q-22, Q-23, Q-24, Q-25, Q-26, Q-27, Q-38, Q-39, Q-41 · SRC-APP-03, SRC-APP-06, SRC-APP-07, SRC-APP-15, SRC-APP-22, SRC-APP-23, SRC-APP-24, SRC-APP-26, SRC-LAW-01, SRC-LAW-02, SRC-LAW-04, SRC-LAW-05, SRC-LAW-07, SRC-LAW-12, SRC-LAW-13, SRC-LAW-15, SRC-LAW-03, SRC-LAW-11, SRC-LAW-16, SRC-LAW-17, SRC-LAW-18, SRC-LAW-19, SRC-LAW-20, SRC-LAW-21, SRC-LAW-22, SRC-LAW-23, SRC-LAW-24, SRC-LAW-25, SRC-LAW-28, SRC-LAW-29, SRC-LAW-31, SRC-LAW-33, SRC-GUIDE-03, SRC-GUIDE-09, SRC-GUIDE-12, SRC-GUIDE-17, SRC-GUIDE-24, SRC-GUIDE-26, SRC-GUIDE-27, SRC-GUIDE-28, SRC-GUIDE-29, SRC-GUIDE-30 · RC-10, RC-17, RC-18, RC-19, RC-20, RC-22, RC-25, RC-26 · BL-39, BL-40 · RSK-09, RSK-10, RSK-16 · W-17, W-19 · genomförandeplanen §3, §6 (G0), §7, §14 fas A · `adr/2026-12-10-study-system-architecture.md` · `governance/frågor-till-juridisk-bedömning.md` (JF-01 … JF-23) · `governance/frågor-till-KI-arkivansvarig.md` · ej tillämpliga under KI: `governance/samrådsunderlag-regionarkivet.md`, `governance/gallringsframställan.md`, `governance/informationsredovisning-underlag.md`

---

## 1. Syfte, omfattning och läsanvisning

Detta PM är G0-dokumentet "roll- och dataflödes-PM" i genomförandeplanen (§6, G0; §14, fas A). När det är undertecknat fastställer det:

- vem som är forskningshuvudman och personuppgiftsansvarig för varje delstudie (KI, enligt ägarens inriktning 2026-12-11), och att Region Stockholm, Centrum för psykiatriforskning, är medelsförvaltare (§3.1);
- att KI godkänner studiesystemet som lagring för forskningsdata (§5.1);
- vem som är operatör och personuppgiftsbiträde, och vilka underbiträden som anlitas;
- vilken roll ägaren (utvecklaren av studiesystemet) har;
- i vilken egenskap studieklinikerna arbetar och var kliniska bedömningar och remisser journalförs;
- vilka roller forskargruppen har i systemet och vem som får göra vad i produktion;
- vilka personuppgifter som flödar vart, och vad som aldrig lämnar systemet;
- att studiehandlingarna ingår i KI:s arkiv, vem som är KI:s arkivansvarig och registrator, och hur arkivkontrollen, gallring, registrering och förvaring hanteras (§3.6).

**Vad PM:et inte ersätter.** Personuppgiftsbiträdesavtalet med studiebilaga, den personuppgiftsansvariges konsekvensbedömning (DPIA), registerförteckningen (artikel 30), som KI för genom registeranmälan, etikansökningarna, sponsorns MDR-kvalificerings-PM (RDR-01) och de rättsutlåtanden som beställs vid G0. Förslag: om detta PM och ett undertecknat avtal skiljer sig åt gäller avtalet, och PM:et rättas i en ny version [ATT FYLLA I: P-24 beslut om företrädesordning].

**Status och tillkomst.** Utkastet är skrivet av en Claude Code-session under ägarens tillsyn. Inga godkännande-, verifierings- eller underskriftsfält är ifyllda, och utvecklingsverktyget fyller aldrig i sådana fält. Där texten säger "antaget" gäller planens standardantagande i §15 tills det bekräftas skriftligt. Systemet som beskrivs är planerat; ingen studiefunktion är byggd ännu (G1 är inte passerad).

**Systemet är nytt (RDR-22).** Ansökan beskriver en "färdig och säker it-infrastruktur" som utvecklats tillsammans med vårdgivaren Klara Psykiatri (ansökan s. 8, SRC-APP-23) och vars stabilitet "interna tester har verifierat" (s. 6, SRC-APP-22). Ägaren bekräftade 2026-12-10 att detta avser journalsystem och dess funktion för SMS- och formulärutskick, som används hos Klara Psykiatri (planen §2; ADR 2026-12-10). Studien körs i stället i ett nytt, separat studiesystem (arbetsnamn "Study Core"). Det återanvänder utvalda komponenter från journalsystem som portad kod: SMS-klienten och leveranswebhooken för 46elks, BankID via Idura, hantering av betrodd klient-IP, tidsgränser, kedjan för backup, återläsning till tidpunkt (PITR) och bevakning samt mönster för CI och ändringsstyrning. Fältkrypteringen kommer från Egenvård (planen §10.1). Formulärutskicket som körts hos Klara Psykiatri portas inte, och de flesta portade SMS-modulerna saknar tester i journalsystem. De interna tester som ansökan hänvisar till gäller journalsystem och överförs inte; studiesystemet valideras för sig (WP18, OQ/PQ; RDR-22). Varken journalsystem eller Egenvård ingår i studiens dataflöden; de är enbart kod- och dokumentgivare (ADR 2026-12-10, RDR-02). PI avgör om Afa Försäkring behöver informeras om detta (Q-25) [ATT FYLLA I: P-32].

**Rättsliga hänvisningar.** Ingen rättslig källa i detta PM är verifierad av en namngiven person. Påståenden markerade "(EXT — verifieras mot primärkälla)" bygger på sekundärkällor eller sökutdrag från planeringen 2026-12-09 (traceability-matrix §2). Primärtexter och konsoliderade texter sparades 2026-12-10 i `evidence/primary-sources/`; där det gäller anges "primärtext finns i evidence; EXT tills en namngiven person verifierat". Enligt REQ-DOC-005 kan G0 inte passeras så länge PM:et vilar på en EXT-källa som ingen namngiven person har verifierat. Se §13.

**Förkortningar.** PUA = personuppgiftsansvarig. PI = projektledare/ansvarig forskare. EPM = Etikprövningsmyndigheten. DSR = begäran från en registrerad om att utöva sina rättigheter. Rollnamn i `kodformat` är rollerna i systemets behörighetsmatris (WP06).

## 2. Översikt över roller

| Roll | Innehavare | Status 2026-12-11 | Avsnitt |
|---|---|---|---|
| Forskningshuvudman | Karolinska Institutet (ägarens inriktning 2026-12-11) | KI bekräftar skriftligt vid G0 (Q-02; P-01) | §3 |
| Personuppgiftsansvarig | Karolinska Institutet för varje delstudie (standardantagande). Enligt KI:s dataskyddspolicy är KI personuppgiftsansvarigt för forskningspersoner (SRC-GUIDE-26). Ett arrangemang enligt artikel 26 behövs bara om KI utser ytterligare en personuppgiftsansvarig; standard: ingen | KI bekräftar skriftligt vid G0 (Q-02; P-02, P-03) | §3 |
| Medelsförvaltare | Region Stockholm, Centrum för psykiatriforskning (ansökan s. 3) | Fastställd i ansökan; ingen roll i behandlingen enligt standardantagandet (Q-02); öppna följdfrågor i §3.1 (P-43) | §3.1 |
| PI | Martin Kraepelien (projektledare enligt ansökan s. 1) | Fastställd i ansökan; delegation från forskningshuvudmannen saknas | §4 |
| Operatör och personuppgiftsbiträde | Antaget: Klara Psykiatri AB, ensamt biträde, utsett från första dagen | Öppen fråga (Q-03) | §5 |
| Ägaren (utvecklaren) | Ägaren av kodförrådet `study-core` | Utvecklare; underbiträde endast vid produktionsåtkomst (Q-21, Q-23) | §6 |
| Underbiträden | Drift, backuplagring, Idura (om det används), extern driftsövervakare. 46elks roll är en fråga för KI (§7) | Ingen leverantör vald eller avtalad (Q-04) | §7 |
| Studiekliniker | Utses av PI; legitimation registreras | Personer ej utsedda; egenskap öppen (Q-08) | §8 |
| Övriga i forskargruppen | Utses av PI | Personer ej utsedda | §9 |
| Oberoende statistiker | Utses av PI; ingen roll i rekrytering, feedback eller uppföljning | Ej utsedd (Q-11) | §9 |
| Implementerare | Claude Code-sessioner under ägarens tillsyn | Aldrig produktion, verkliga data eller godkännanden | §6.4 |
| Dataskyddsombud | KI:s dataskyddsombud | Konsulteras; beslutar inte (§3.3 p. 12). Namn ej angivet. | §3.3, §14 |
| Arkivansvarig | KI:s arkivansvarig; KI:s motsvarighet till arkivredogörare bara om KI har en sådan roll. KI:s dokumenthanteringsplan handläggs av Juridiska avdelningen, Enheten arkiv och registratur (SRC-LAW-29) | Ej angiven (P-36, P-37) | §3.1, §3.6 |
| Registrator | KI:s registrator | Registrering av studiesystemets handlingar är en öppen fråga (Q-38) | §3.6, §9 |

## 3. Forskningshuvudman och personuppgiftsansvarig per delstudie

### 3.1 Utgångspunkter

- **Forskningshuvudmannen är en statlig myndighet eller en fysisk eller juridisk person, inte PI.** Forskningshuvudman är "en statlig myndighet eller en fysisk eller juridisk person i vars verksamhet forskningen utförs" (etikprövningslagen 2 §; SRC-LAW-01; primärtext finns i evidence; EXT tills en namngiven person verifierat). Ägarens inriktning 2026-12-11 är att Karolinska Institutet är forskningshuvudman; KI bekräftar det skriftligt vid G0 genom sin behöriga företrädare (Q-02; P-01). Lag (2019:504) om ansvar för god forskningssed använder samma definition och ger forskningshuvudmannen det övergripande ansvaret för att forskningen utförs i enlighet med god forskningssed (2 och 5 §§; SRC-LAW-33). Designpanelen påpekade att tidigare dokument blandat ihop forskningshuvudmannen och PI (evidence/2026-12-09-design-panel/verdicts.md, D1).
- **Medelsförvaltaren är inte forskningshuvudman.** Ansökan anger Region Stockholm, Centrum för psykiatriforskning, som medelsförvaltare (s. 3), och det ändras inte. Centrum för psykiatriforskning drivs enligt uppgift med delat huvudmannaskap mellan Karolinska Institutet (KI) och Stockholms läns sjukvårdsområde (SLSO) (EXT — verifieras mot primärkälla). Standardantagandet är att regionen förvaltar medlen, inte har någon roll som personuppgiftsansvarig eller biträde och inte får några deltagardata (Q-02). Enligt Afas villkor ska projektledaren vara anställd hos medelsförvaltaren, om inte Afa och medelsförvaltaren kommer överens om annat (punkt 6). Medelsförvaltaren ska som arbetsgivare se till att projektledaren kan disponera arbetstid (punkt 4 a) och ge projektet tillgång till resurser (punkt 4 c). Den ansvarar också, tillsammans med projektledaren, för att projektet bedrivs enligt lag (punkt 4 e) (SRC-APP-29). KI ansvarar för behandlingen av forskningsdata även när projektfinansieringen är extern (SRC-GUIDE-24 §3). Öppna frågor för KI:s behöriga företrädare och PI är vem som betalar och avtalar med Klara Psykiatri och driften, vem som undertecknar biträdesavtalet och avtalet med 46elks, om KI:s intyg om ansvarsfördelning eller ett annat avtal med regionen om ansvaret för forskningsdata behövs (SRC-GUIDE-24 §3; KI:s dokumenthanteringsplan v1.11, process 4.4, SRC-LAW-29), och om Afa ska informeras (Q-03, Q-22, Q-25; JF-13, JF-15). Rekommenderad standard (JF-15): KI undertecknar biträdesavtalet som PUA, PI ordnar betalningen genom medelsförvaltaren tillsammans med regionen, och biträdet tecknar avtalet med 46elks (vid ett biträdesavtal med vidareförda villkor enligt art. 28.4 och KI:s skriftliga förhandsgodkännande), om inte KI:s behöriga företrädare väljer att teckna det själv; KI:s behöriga företrädare och PI avgör. [ATT FYLLA I: P-43]. PI:s anställning och huvudman [ATT FYLLA I: P-04]. Anställningen avgör i vars verksamhet forskningen utförs (etikprövningslagen 2 §; lag (2019:504) 2 §) och vems allmänna handlingar studiens handlingar blir (arkivlagen 3 §; RA-FS 1999:1, inledning); utförs studien i regionens tjänst besvarar JF-15 a om regionen också är forskningshuvudman eller PUA.
- **Arkivansvar.** Studiehandlingarna behandlas som allmänna handlingar hos KI och ingår i KI:s arkiv, under förutsättning att KI bekräftar sin roll vid G0 och att forskningen utförs i KI:s tjänst (P-04; JF-15 a) (arkivlagen 3 och 4 §§; SRC-LAW-05; primärtext finns i evidence; EXT tills en namngiven person verifierat). KI får gallra dem bara enligt Riksarkivets föreskrifter eller beslut, om inte lag eller förordning har särskilda gallringsföreskrifter (arkivförordningen 14 §); för forskningshandlingar är det RA-FS 1999:1 (SRC-LAW-25). KI tillämpar reglerna genom sin dokumenthanteringsplan v1.11, process 4.4, där utgångspunkten är att en handling bevaras och att det annars krävs ett särskilt gallringsbeslut (läsanvisningarna, s. 5; SRC-LAW-29). Region Stockholms arkivregler (BG-plan Forskningsverksamhet 3.0, ARK 2026/112, ARK 2026/92 och RS 2019-0549) gäller inte. KI:s arkivansvarig: [ATT FYLLA I: P-36]. KI:s motsvarighet till arkivredogörare, om någon: [ATT FYLLA I: P-37]. Arkivmyndighet är Riksarkivet; KI är den myndighet vars arkiv handlingarna ingår i (arkivförordningen 8 §; arkivlagen 4 §) [ATT FYLLA I: P-38].
- **Personuppgiftsansvarig.** PUA är den som bestämmer ändamålen och medlen för behandlingen (GDPR artikel 4.7; SRC-LAW-02; EXT — verifieras mot primärkälla). Om två parter gemensamt bestämmer ändamål och medel är de gemensamt personuppgiftsansvariga och ska fastställa sitt respektive ansvar i ett arrangemang (GDPR artikel 26; SRC-LAW-02; EXT — verifieras mot primärkälla). EDPB:s riktlinjer 1/2026 om vetenskaplig forskning behandlar fördelningen av personuppgiftsansvar men är ett remissutkast (SRC-GUIDE-09; EXT).
- **Rättslig grund.** För en myndighet som PUA är grunden enligt planen artikel 6.1 e, 9.2 j och 89.1. Forskningssamtycket enligt etikprövningslagen är ett etiskt krav och inte den rättsliga grunden för behandlingen (RC-17; SRC-LAW-02; EXT — verifieras mot primärkälla).
  - KI har en egen rad i `study.controller` med roll och grund för uppgiften enligt artikel 6.3. Fälten för reglemente och arrangemang enligt artikel 26 används bara om en regional nämnd blir personuppgiftsansvarig respektive om KI utser ytterligare en personuppgiftsansvarig (Q-02).
  - För KI är grunden enligt standardantagandet högskolelagen 1 kap. 2 § första stycket 2, jfr 2 kap. 2 § 1 dataskyddslagen (SRC-LAW-20, SRC-LAW-03; primärtext finns i evidence; EXT tills en namngiven person verifierat). Etikgodkännandet registreras vid sidan av uppgiften (prop. 2017/18:298 s. 48 och 54–55). KI:s behöriga företrädare bekräftar grunden, och dataskyddsombudet konsulteras. Hälso- och sjukvårdslagen 18 kap. 2 § (SRC-LAW-21) åberopas bara om regionen någon gång blir personuppgiftsansvarig.
  - Afa Försäkring finansierar studien. Enligt EDPB gör finansiering inte i sig en organisation personuppgiftsansvarig (punkt 134; SRC-GUIDE-09; EXT, remissutkast). Afa deltar inte i att bestämma ändamål och väsentliga medel och är därför inte personuppgiftsansvarig (planens bedömning, Q-02).
  - Åtgärder som rör deltagaren (återkoppling, säkerhetskontakter, hänvisningar, orosanmälan) anges som egna ändamål vid sidan av forskningen tills utlåtandet om dataskyddslagen 4 kap. 3 § har kommit (Q-41; JF-23; SRC-LAW-03; konsoliderad text finns i evidence; EXT tills en namngiven person verifierat).
- **Utfärdare av avsiktsförklaringen.** Den juridiska person som utfärdar studiesystemets avsiktsförklaring (`intended-purpose-statement.md`); standardantagande: KI (planen §3; GB-33): [ATT FYLLA I: P-39].

### 3.2 Per delstudie

Fördelningen av delstudier på etikansökningar är planens antagande (Q-01).

| Delstudie | Etikansökan (antaget, Q-01) | Data i studiesystemet | Forskningshuvudman | Personuppgiftsansvarig | Arkiv och plan (KI:s dokumenthanteringsplan v1.11; Riksarkivet) |
|---|---|---|---|---|---|
| Fokusgrupp | Ansökan 1 | Inga deltagardata. Fokusgruppen ser endast statiska prototyper med syntetiskt innehåll i staging (planen §7.7 och G2b). | KI (ägarens inriktning) [ATT FYLLA I: P-01a] | KI (standardantagande) [ATT FYLLA I: P-02a], för fokusgruppsdata som hanteras utanför systemet, i lagring som KI har godkänt | KI:s arkiv, process 4.4 [ATT FYLLA I: P-25] |
| Pilot (cirka 20 deltagare) | Ansökan 2 | Ja, i produktion | KI (ägarens inriktning) [ATT FYLLA I: P-01b] | KI (standardantagande) [ATT FYLLA I: P-02b] | KI:s arkiv, process 4.4 [ATT FYLLA I: P-25] |
| RCT (160 deltagare) och intervjuer efter RCT | Ansökan 3 | Ja, i produktion. Intervjuerna ger inga data i systemet. | KI (ägarens inriktning) [ATT FYLLA I: P-01c] | KI (standardantagande) [ATT FYLLA I: P-02c] | KI:s arkiv, process 4.4 [ATT FYLLA I: P-25] |

### 3.3 Forskningshuvudmannens och den personuppgiftsansvariges ansvar

Enligt planen §3 och de RDR som anges ansvarar forskningshuvudmannen och PUA för följande. Där PI utför uppgiften sker det för forskningshuvudmannens räkning under registrerad delegation (§4).

1. **Etikprövning.** Etikansökningar och ändringsansökningar. Bedömningen av om en ändring kräver ändringsansökan är forskningshuvudmannens; EPM lämnar enligt uppgift inga förhandsbesked (SRC-GUIDE-03; EXT — verifieras mot primärkälla). PI gör bedömningen skriftligt i varje ändringspost (RC-26; REQ-GOV-006).
2. **MDR-kvalificering av interventionen.** Sponsorns kvalificerings-PM: en preliminär ställning undertecknas senast vid G1 och det slutliga PM:et före G2 (RDR-01). Systemet tar ingen ställning till interventionens syfte.
3. **Dataskydd.** Konsekvensbedömning för studien enligt KI:s anvisningar för konsekvensbedömning avseende dataskydd (Dnr 1-282/2022; SRC-GUIDE-27): den som ansvarar för projektet svarar för att den görs, och dataskyddsombudet konsulteras (RC-18; GDPR artikel 35; EXT — verifieras mot primärkälla). Registerförteckning (artikel 30), som KI för genom att forskargruppsledaren anmäler behandlingen i KI:s registeranmälan (SRC-GUIDE-24 §4.1; SRC-GUIDE-27). Information till deltagare i vuxen- och ungdomsversion (artikel 13–14), enligt KI:s anvisningar om information till den registrerade (SRC-GUIDE-27). Anmälan av personuppgiftsincidenter till IMY (artikel 33; EXT — verifieras mot primärkälla).
4. **Instruktioner till biträdet.** Personuppgiftsbiträdesavtal med studiebilaga (GDPR artikel 28; EXT — verifieras mot primärkälla) och förhandsgodkännande av underbiträden (§7). Biträdesavtalet bevaras och diarieförs enligt KI:s dokumenthanteringsplan (process 4.4; SRC-LAW-29). Vem som undertecknar det är en öppen fråga för KI:s behöriga företrädare och PI (Q-22; JF-15); standard: KI som PUA.
5. **Sekretess vid utkontraktering.** PUA är en myndighet, KI, och studiens uppgifter omfattas enligt uppgift av forskningssekretess (OSL 24 kap. 8 §; SRC-LAW-04; EXT — verifieras mot primärkälla). OSL 10 kap. 2 a § reglerar utlämnandet (endast teknisk bearbetning eller lagring för myndighetens räkning, och inte olämpligt med hänsyn till omständigheterna); lag (2020:914) om tystnadsplikt vid utkontraktering av teknisk bearbetning eller lagring av uppgifter 4 § ger tystnadsplikt för den som deltar i tjänsteleverantörens verksamhet, och 3 § jämställer underleverantörer med tjänsteleverantören (SRC-LAW-17, SRC-LAW-18; konsoliderad text finns i evidence; EXT tills en namngiven person verifierat). Prövningen enligt OSL 10 kap. 2 a § gäller om driftuppdraget endast avser teknisk bearbetning eller teknisk lagring för myndighetens räkning och om utlämnandet inte är olämpligt. Att biträdets personal tar del av uppgifter i läsbar form som en del av det arbetet gör inte att uppdraget faller utanför bestämmelsen (prop. 2022/23:97); ett uppdrag som innehåller något utöver tekniska moment gör det (prop. 2019/20:201), och åtkomst till klartext bör bara ges i den utsträckning som är absolut nödvändig. Den verkliga risken är personal hos Klara Psykiatri som också har en roll i studien eller i vården. Klaras roll som operatör hålls därför avtalsmässigt och organisatoriskt skild från varje roll i studien eller i vården, åtkomsten till klartext begränsas till det nödvändiga, och PUA dokumenterar sin olämplighetsprövning (Q-03; RDR-21 p. 3). PUA dokumenterar en bedömning för var och en av de fyra mottagarna (driftleverantören, backupleverantören, 46elks och biträdets driftuppdrag), med stöd av ett rättsutlåtande som beställs vid G0 och ska ha kommit in före G3 (RSK-09; JF-02). Att flytta de dekrypterande kommandona (export, nyckelfil, radering, utdrag per deltagare) till PUA:s egen personal är bara en reservlösning, om utlåtandet ändå kräver det (§10). Bedömningen stöds av avtalad tystnadsplikt och tekniska åtgärder [ATT FYLLA I: P-21]. Inom KI är en export till en statistiker som är anställd vid KI inte ett utlämnande mellan myndigheter, men OSL 8 kap. 2 § kan gälla mellan självständiga verksamhetsgrenar inom KI; standard: exporten behandlas som ett utlämnande efter sekretessprövning och är pseudonymiserad (JF-22 a).
6. **Upphandling.** Vilken väg enligt LOU (2016:1145) som gäller för att anlita biträdet och driften; undantaget i LOU 1 kap. 5 § gäller bara forsknings- och utvecklingstjänster, inte drift, hosting eller biträdesavtal (RDR-21 p. 5; SRC-LAW-15; EXT — verifieras mot primärkälla; JF-08). Vem som är upphandlande myndighet beror på vem som betalar och avtalar med Klara Psykiatri och driften, KI eller Region Stockholm som medelsförvaltare (Q-22) [ATT FYLLA I: P-06].
7. **Cybersäkerhet.** KI bekräftar sin ställning enligt cybersäkerhetslagen (2025:1506) och sin incidentrutin (Q-27), och Klara Psykiatri anger om bolaget omfattas. Region Stockholms ställning som väsentlig verksamhetsutövare har betydelse bara om regionen avtalar med biträdet eller driften. Säkerheten i leverantörskedjan (2 kap. 3 § p. 4) bedöms innan biträde, drift, backup och 46elks väljs (G0; Q-27 a). Lagens krav på leveranskedjan och incidentrapportering förs vidare till biträdet i studiebilagan. Biträdet underrättar PUA utan onödigt dröjsmål och högst inom 8 timmar, tills PUA:s incidentrutin anger annat, så att KI, om lagen omfattar KI, hinner lämna sin upplysning till FRA:s CSIRT inom 24 timmar (RDR-21 p. 9; Q-27; REQ-OPS-008; SRC-LAW-13; konsoliderad text finns i evidence; EXT tills en namngiven person verifierat; JF-09) [ATT FYLLA I: P-30].
8. **Arkiv och gallring.** Gallring enligt KI:s dokumenthanteringsplan och KI:s beslut, särskilda gallringsbeslut för typer som ingen rad i planen täcker, svaren i arkivkontrollen, mottagande av arkivpaketet, skriftlig instruktion om radering och registrering (RDR-18; RC-19; §3.6).
9. **Allmänna handlingar och den registrerades rättigheter.** Begäranden enligt tryckfrihetsförordningen och OSL samt enligt artikel 15 och andra rättigheter handläggs av KI:s registrator (RDR-18 p. 9; SRC-LAW-19, SRC-LAW-04; EXT — verifieras mot primärkälla; SRC-GUIDE-26). Beslut om radering fattas av PUA. En radering kräver både PUA:s beslut om begäran och en gallringsgrund (gallringsbeslut eller arkivmyndighetens föreskrift) och genomförs med `studyctl erase` (RDR-15 p. 5). Frågan om radering av allmänna handlingar i studiesystemet ingår i de rättsutlåtanden som beställs vid G0 (RDR-15 p. 5; JF-06) [ATT FYLLA I: P-21].
10. **Mottagande av data.** Exporter och nyckelfilen tas emot på KI:s lagringsplats, i lagring som KI har godkänt för forskningsdata (RDR-18; SRC-GUIDE-24 §6.2) [ATT FYLLA I: P-25].
11. **Tillgänglighet.** Publicering av tillgänglighetsredogörelsen (antaget i Q-15).
12. **Godkännanden och delegation.** PI undertecknar RDR och ändringsposter för forskningshuvudmannens räkning under registrerad delegation (§4). RDR-11, RDR-15, RDR-18 och RDR-21 avgör frågor som en PUA som är myndighet beslutar om enligt sin egen delegationsordning: var dokumentation och journalföring sker, begäranden från registrerade, gallring, underbiträden och biträdesavtalets innehåll. Delegationen ska också omfatta de särskilda gallringsbeslut som KI:s rutin lägger hos PUA och svaren i arkivkontrollen (planen §6, G0, och §13). PI:s blankett "Bevarande eller gallring av forskningsdata" följer KI:s dokumenthanteringsplan (SRC-LAW-29). För dessa RDR är kolumnen för PUA:s undertecknare i RDR:ernas godkännandetabell obligatorisk, eftersom en PI:s delegation som forskningsledare normalt inte täcker sådana beslut (`regulatory-decision-records.md`, godkännandetabellen). Vem som är behörig företrädare för PUA, och referensen till delegationen, ska anges i detta PM [ATT FYLLA I: P-35]. Dataskyddsombudet konsulteras men beslutar inte (GDPR artikel 38.6 och 39; SRC-LAW-02; EXT — verifieras mot primärkälla). Bekräftelse av poster i registret för designunderlag (`../regulatory/design-basis-method.md` §6) görs av den roll som svarar för respektive regelverk; vem det är, med delegationsreferens, anges här [ATT FYLLA I: P-42].
13. **Försäkring för forskningspersoner.** KI bekräftar skriftligt före G2 vilket skydd hos Kammarkollegiet som gäller för deltagarna; KI:s behöriga företrädare väljer. Rekommenderad standard: en samlingsförsäkring inom Särskilt personskadeskydd (SPS) som anger studiens försökspersoner som personkategori (villkoren 2025 punkt 1.1.1). En enskild försäkring namnger varje person och skulle göra Kammarkollegiet till mottagare av deltagarnas identitet; väljs den förs utlämnandet in i DPIA:n, informationstexterna och RDR-12. SPS ersätter bara personskada genom olycksfall eller smitta (punkt 2.1). Försäkringen gäller bara den som är varaktigt bosatt i Sverige och har svenskt personnummer, och aldrig i den försäkrades hem (punkt 1.2); KI anger vilket skydd som gäller för deltagande hemifrån och om KI själv bär kvarvarande risker, och informationstexterna beskriver skyddet med dess begränsningar (SRC-GUIDE-30; Q-19).

### 3.4 Om KI utser ytterligare en personuppgiftsansvarig

Standardantagandet är att KI är ensam personuppgiftsansvarig och att inget arrangemang enligt artikel 26 behövs (Q-02). Om KI ändå utser ytterligare en personuppgiftsansvarig, till exempel om regionen skulle bestämma ändamål och medel för någon del av behandlingen, ska arrangemanget enligt artikel 26 minst ange [ATT FYLLA I: P-03]:

- vem som är kontaktpunkt för de registrerade;
- vem som lämnar information enligt artikel 13–14;
- vem som gör konsekvensbedömningen och anmäler personuppgiftsincidenter;
- vem som instruerar biträdet. Förslag: en av parterna, så att biträdet har en enda instruktionskanal;
- vem som tar emot arkivpaketet, och vilken arkivmyndighet och vilken plan för bevarande och gallring som gäller;
- vilka delar av arrangemanget som publiceras i informationen till deltagarna (C-287/26, pågående; W-17).

### 3.5 En instans per personuppgiftsansvarig (RDR-21 p. 11)

- **KI som PUA för både pilot och RCT (standardantagande):** en produktionsinstans, där piloten och RCT:n är två delstudier. Att en pilotdeltagare inte bjuds in till RCT:n är då en vanlig sökning på telefonhash (REQ-ENR-006; RDR-14 p. 7).
- **Om piloten och RCT:n ändå får olika personuppgiftsansvariga:** separata instanser, var och en med eget biträdesavtal och egen studiebilaga, egna nycklar, egna backuper, egna exporter och eget arkivpaket. Instanserna delar **inga** nycklar och inga data (RDR-21 p. 11). För att pilotdeltagare inte ska tas med i RCT:n väljs före G2 en av två metoder (RDR-21 p. 11; Q-02) [ATT FYLLA I: P-31]:
  - (a) deltagaren uppger själv i RCT:ns screeningsamtal om hen har deltagit i piloten, utan dataöverföring; eller
  - (b) pilotens informations- och samtyckestext anger att det hashade telefonnumret kontrolleras, och ett skriftligt arrangemang mellan de personuppgiftsansvariga (artikel 26 eller ett avtal om uppgiftslämnande som anger grunden enligt OSL) reglerar en fråga som pilotinstansen besvarar med ja eller nej. Ingen hashlista delas.

  Valet förs in i underlaget till registerförteckningen och konsekvensbedömningen (RDR-21 p. 11; JF-15).
- **Instansen används bara för denna studie.** Att lägga till andra studier kräver en ny RDR (RDR-02, villkor för omprövning).
- **Utveckling och staging** innehåller inga verkliga deltagardata, endast syntetiska data och, i staging, personalens testtelefoner (REQ-GOV-008; planen §7.7).

### 3.6 Arkiv under KI

- **Arkivkontroll (OD-9).** En ändring av lagringssätt (drift-, säkerhetskopierings- eller SMS-leverantör, byte av databasens huvudversion eller arkivexportens format), av rutiner för informationshantering, av gallring, av huvudman eller av driftform tillämpas inte förrän ändringsposten (CHG) har KI:s arkivansvariges svar. Den arkivansvarige avgör om KI först samråder med Riksarkivet: innan en myndighets organisation eller arbetssätt ändras bör myndigheten samråda med arkivmyndigheten, och om verksamheten avses bli överförd till ett enskilt organ ska den samråda i god tid (arkivförordningen 6 §; SRC-LAW-05; planen §13). Innan KI upphandlar eller tar systemet i drift ser KI till att systemet medger att handlingar kan överföras till andra system och gallras (arkivförordningen 19 a §), och KI:s bevarandestrategi anger formaten före drift (RA-FS 2009:1 3 kap. 2 §; SRC-LAW-25). Arkivexporten visar överföringen och formaten på syntetiska data före G3 (WP16-T07). Samrådet med Regionarkivet och dess tillstyrkan utgår (ägarens inriktning 2026-12-11; OD-2, OD-3). Frågorna till KI:s arkivansvarig finns i `frågor-till-KI-arkivansvarig.md` (WP19-T15).
- **Gallring.** Ingen handling gallras utan ett registrerat KI-beslut. Typer som en rad i KI:s dokumenthanteringsplan täcker följer raden; kartläggningen av studiens handlingstyper finns i RDR-18 p. 11 och bekräftas av KI:s arkivansvarig. Enligt KI:s rutin beslutar PI senast när projektet är avslutat, på KI:s blankett "Bevarande eller gallring av forskningsdata", om forskningsdata ska bevaras eller gallras (process 4.4). Typer som ingen rad täcker kräver ett särskilt gallringsbeslut; vem som fattar det frågas KI:s arkivansvarig. RA-FS 1999:1 undantar alltid handlingar med grundläggande uppgifter om projektets syfte, metod och resultat, och ingen gallring verkställs innan KI har prövat om handlingarna har bestående värde (6–8 §§; SRC-LAW-25). Någon gallringsframställan görs inte (SRC-LAW-29) [ATT FYLLA I: P-26].
- **Registrering.** OSL 5 kap. gäller KI (SRC-LAW-17). Projektet diarieförs, och KI:s dokumenthanteringsplan markerar bland annat projektplaner, etikansökan och beslut, biträdesavtalet, Tillbakadragande av samtycke och begäranden om radering och registerutdrag för diarieföring (SRC-LAW-29). Enligt KI:s sida om diarieföring av forskningshandlingar ligger huvudansvaret för att lämna handlingarna till registratorn på forskaren. Om systemets liggare kan vara register för övriga typer, och när ett SMS anses ha kommit in, är en fråga för KI:s registrator (Q-38; JF-18). Standardantagandet är ett ärende per delstudie, kopplat till etikansökan, och att liggarna är register för de handlingstyper som registratorn godtar. Utdraget ur registret (REQ-DAT-014; IPS-rad F-31) byggs bara om registratorn godtar det.
- **Biträdets lagring.** Om biträdets drift och lagring endast är teknisk bearbetning och lagring för KI:s räkning prövas inom JF-02 (iv) (§3.3 p. 5). Avtalet med biträdet ger KI tillgång till program och dokumentation, binder biträdet till de bestämmelser som gäller och ger KI och Riksarkivet rätt till kontroll (RA-FS 2009:1 1 kap. 9–10 §§; SRC-LAW-25). Om lag (2015:602) om överlämnande av allmänna handlingar för förvaring (finns inte i underlaget) eller arkivförordningen 6 § andra stycket gäller frågas KI:s arkivansvarig; standard: nej. Frågan om utlån till en privat aktör (JF-17) byggde på Region Stockholms regler och utgår.
- **Avveckling.** Vid G7 raderas biträdets databas, låsdumpar, säkerhetskopior och kopior hos 46elks först efter KI:s kvittens och genom KI:s egen väg: ett ärende om avveckling av system med ett särskilt beslut enligt gallringsutredning (KI:s dokumenthanteringsplan 2.6 och 2.7.1; SRC-LAW-29), eller ett skriftligt besked från KI:s arkivansvarig att planens rader täcker raderingen (JF-19).
- **Arkiven hålls isär.**
  - Kodförrådet `study-core` är utvecklarens arbetskopia, inte KI:s arkiv.
  - Undertecknade eller slutliga dokument som tillhör KI, till exempel detta PM, RDR med underskrifter och systembeskrivningen, levereras som PDF/A vid sin grind och registreras av KI.
  - Klara Psykiatris driftmaterial (runbooks, driftloggar, supportärenden) hör inte till studiens arkiv.
  - En instans per personuppgiftsansvarig håller de personuppgiftsansvarigas arkiv isär (§3.5).
- **Förvaring 2030 till omkring 2040.** Vid G7 går hela arkivpaketet i ett steg till den lagring hos KI som KI:s arkivansvarig anvisar, med KI:s kvittens. Handlingar med frist stannar hos KI tills de gallras enligt KI:s beslut. KI anger att KI i dag inte har något elektroniskt system för arkivering av digitala forskningsdata, så mottagande lagring, åtkomst, sökning och kostnad är öppna (Q-39; RDR-18 p. 8). En eventuell senare leverans till Riksarkivet är KI:s sak (arkivförordningen 16 a och 17 §§).
- **I praktiken slutligt.** När KI har tagit emot studiehandlingar får KI, utöver arkivmyndighetens övertagande, gallring och de fall som arkivlagen 11 § anger, avhända sig dem bara genom återlämnande eller överlämnande med stöd av lag, föreskrift från regeringen eller den myndighet som regeringen bestämmer, eller ett särskilt beslut av regeringen (arkivlagen 12 §). Lån till andra myndigheter för tjänsteändamål är tillåtna (arkivförordningen 7 §; SRC-LAW-05). KI:s skriftliga bekräftelse behövs därför innan den första studiehandlingen finns, även fokusgruppens material (JF-22 b). Handlingar som först uppkommer hos en myndighet inom Region Stockholm skulle kunna lämnas till KI bara med stöd av lag eller ett särskilt beslut av regionfullmäktige (arkivlagen 15 §; SRC-LAW-05).

## 4. PI

- **Innehavare.** Martin Kraepelien, projektledare (ansökan s. 1) och ansvarig forskare (s. 6). PI:s anställning och huvudman [ATT FYLLA I: P-04].
- **Förhållande till forskningshuvudmannen.** PI är inte forskningshuvudman. PI undertecknar RDR och ändringsbedömningar för forskningshuvudmannens räkning under en registrerad delegation [ATT FYLLA I: P-04]. RDR-11, RDR-15, RDR-18 och RDR-21 kräver dessutom underskrift av PUA:s behöriga företrädare (§3.3 p. 12).
- **Ansvar enligt planen §3:**
  - forskningsplanen (protokollet);
  - godkännande av innehållsreleaser i personalwebben;
  - delegationer för mognadsbedömning, behörighetsbeslut och feedback;
  - skriftliga bedömningar av om en ändring kräver ändringsansökan;
  - säkerhets-SOP:n, undertecknad före G3 (REQ-SAF-009);
  - verifiering av etikgodkännanden i systemet (två personer);
  - öppnande av rekrytering tillsammans med datahanteraren (REQ-GOV-004);
  - utseende av medlemmar i forskargruppen och registrering av studieklinikers legitimation (REQ-STU-002);
  - beslutet om Afa Försäkring ska informeras om systembytet och om att KI är forskningshuvudman medan Region Stockholm är medelsförvaltare (Q-25, RDR-22 p. 3; JF-13);
  - anmälan av behandlingen i KI:s registeranmälan före varje delstudies första behandling av personuppgifter, som forskargruppsledare enligt KI:s instruktioner (SRC-GUIDE-24 §4.1; SRC-GUIDE-27);
  - KI:s blankett "Bevarande eller gallring av forskningsdata", undertecknad senast när projektet är avslutat (KI:s dokumenthanteringsplan, process 4.4; SRC-LAW-29).

## 5. Operatör och personuppgiftsbiträde

### 5.1 Vem

- **Ett enda biträde, utsett från första dagen** (antaget, Q-03): Klara Psykiatri AB. Ansökan skriver "Klara Psykiatri": "Det tekniska systemet har utvecklats tillsammans med vårdgivaren Klara Psykiatri" (s. 8, SRC-APP-23), och efter projektet "ansvarar [Klara Psykiatri] för att SMS-systemet hålls uppdaterat" (s. 8, SRC-APP-24). Juridiskt namn och organisationsnummer [ATT FYLLA I: P-05].
- **Varför från första dagen.** Så att biträdet inte byts under pågående studie (planen §3; designpanelen D1).
- **Förvaltare.** Klara Psykiatri ska senast 2027-01-31 skriftligen namnge en förvaltare och godta tekniken TypeScript och PostgreSQL. Om förvaltaren skriftligen avböjer TypeScript byts tekniken till planens alternativ (Python/Django) innan WP03 startar (ADR, kill-kriterium; RSK-16) [ATT FYLLA I: P-07].
- **Lagring som KI har godkänt.** KI:s regler kräver att personuppgifter och känslig information lagras i system som KI har godkänt (SRC-GUIDE-27; SRC-GUIDE-28, Anvisningar 2.2; jfr SRC-GUIDE-24 §5 och §6.2). KI beskriver sina vanligaste lagringsformer på sidan "Lagra och dela filer" (SRC-GUIDE-28); vilken lista över godkända system som SRC-GUIDE-24 §6.2 avser, och KI:s serverlösningar (sidan "Servrar och lagring", inte i underlaget), frågas KI (Q-04). Standardantagandet är att KI godkänner det biträdesdrivna studiesystemet skriftligt för denna studie vid G0 och att godkännandet förs in här; inget krav på drift hos KI (G0-underlaget PU-02) [ATT FYLLA I: P-13].
- **Alternativ som hålls öppet.** Drift i KI:s egen infrastruktur eller på en plattform som KI anvisar. Då ändras biträdeskedjan, och upphandlingsfrågan för biträdet kan falla bort (ADR; Q-26).

### 5.2 Vad biträdet gör

Biträdet behandlar personuppgifter endast enligt PUA:s dokumenterade instruktioner (GDPR artikel 28.3 a; EXT — verifieras mot primärkälla). I studien innebär det att biträdet:

- driver produktionsmiljön och stagingmiljön (staging innehåller inga verkliga deltagardata) och driftsätter endast från signerade taggar;
- sköter backup, återläsningsövningar, bevakning och larm;
- kör `studyctl`-kommandon på instruktion, enligt §10;
- hanterar nycklar enligt runbook: nyckelceremoni, rotation och förvaring av backupnyckeln utanför VM:en;
- anmäler personuppgiftsincidenter och säkerhetsincidenter till PUA utan onödigt dröjsmål och högst inom 8 timmar, med de uppgifter PUA behöver för sin upplysning till FRA:s CSIRT, om cybersäkerhetslagen omfattar KI (Q-27). Fristen är ett avtalsvillkor i planen tills PUA:s incidentrutin anger annat (REQ-OPS-008; Q-27); lagens krav på biträdet är enligt uppgift "utan onödigt dröjsmål" (GDPR artikel 33.2; EXT — verifieras mot primärkälla). Spåret enligt artikel 33 hålls skilt;
- bistår PUA med konsekvensbedömningen och med de registrerades rättigheter: för DSR-registret, vidarebefordrar begäranden till PUA inom två arbetsdagar (REQ-WDR-005) och tar fram utdrag per deltagare på instruktion (REQ-DAT-011);
- för en egen registerförteckning över behandlingen för PUA:s räkning (GDPR artikel 30.2; EXT — verifieras mot primärkälla);
- anlitar underbiträden endast med PUA:s förhandsgodkännande och med samma dataskyddsskyldigheter som i det egna avtalet (GDPR artikel 28.2 och 28.4; EXT — verifieras mot primärkälla);
- levererar arkivpaketet i de format som KI anger i sin bevarandestrategi, och tills KI:s arkivansvarig har bekräftat dem i de strikta standardformaten utan JSON eller Markdown (RDR-18 p. 8); raderar data först efter KI:s kvittens och på KI:s beslut, och upprättar ett destruktionsprotokoll (JF-19);
- förvaltar efter projektet **koden**, inte studiedata (RDR-22 p. 4; SRC-APP-24).

### 5.3 Vad biträdet inte gör

- Biträdet behandlar inga studiedata för egna ändamål.
- Klara Psykiatris personal har ingen studieroll och ingen vårdgivarroll i instansen (antaget i Q-03; designpanelen D1). Klaras roll som operatör hålls avtalsmässigt och organisatoriskt skild från varje roll i studien eller i vården, och åtkomst till klartext ges bara i den utsträckning som är absolut nödvändig. PUA dokumenterar sin olämplighetsprövning (OSL 10 kap. 2 a §; prop. 2022/23:97; Q-03; JF-02).
- Rollen `operator` i personalwebben är teknisk. Förslag: den ger ingen åtkomst till svarsvärden, inkommande SMS eller feedbacktext, och förhöjd åtkomst är tidsbegränsad och loggas. Detaljerna fastställs i behörighetsmatrisen (WP06).
- **Begränsning som ska stå i konsekvensbedömningen.** Den som har administratörsåtkomst till VM:en kan tekniskt nå både data och nycklar, eftersom nycklarna ligger på samma VM som databasen (RDR-21 p. 7). En operatör med databasägarens åtkomst kan också läsa randomiseringslistan (RDR-14 p. 3, kvarstående risk); statistikerns avstämning mot listans hashvärde upptäcker manipulation. Skyddet består av avtal, tystnadsplikt, loggning av produktionsåtkomst och logguppföljning (§10). Om biträdets personal får köra dekrypterande kommandon avgörs av bedömningen av sekretess vid utkontraktering (§3.3 p. 5).

### 5.4 Om Klara Psykiatri också får en vårdgivarroll i studien

Ansökan beskriver Klara Psykiatri som vårdgivare. Om studieklinikerna anställs av Klara Psykiatri, eller om remisser journalförs hos Klara Psykiatri som vårdgivare, får samma juridiska person två roller: biträde för studiedata och vårdgivare för sina egna patientjournaler. Det strider mot standardantagandet i Q-03 och kräver ett uttryckligt beslut om hur rollerna hålls isär (separata system, åtkomst till studiesystemet endast genom studieroller, separata avtal) [ATT FYLLA I: P-08]. Om Klaras personal också arbetar i studien eller i vården, eller om hänvisningar journalförs hos Klara, kan driftuppdraget falla utanför OSL 10 kap. 2 a § (§3.3 p. 5; JF-02 h). Klara anger också om bolaget omfattas av cybersäkerhetslagen (§3.3 p. 7).

## 6. Ägaren (utvecklaren)

### 6.1 Roll

- Ägaren utvecklar och underhåller koden, testerna, CI och dokumentutkasten, leder Claude Code-sessionerna och äger kodförrådet `study-core` (planen §3).
- Ägaren har ingen studieroll i systemet; planen §3 ger ägaren rollen som utvecklare och som den som leder implementeraren.
- **Huvudregel:** ägaren har ingen åtkomst till produktion eller till verkliga deltagardata och är då varken personuppgiftsbiträde eller underbiträde.
- **Undantag:** planens standardantagande för Q-23 är att ägaren är ställföreträdande operatör. Får ägaren produktionsåtkomst blir ägaren, eller ägarens bolag, underbiträde till Klara Psykiatri AB. Det kräver PUA:s förhandsgodkännande, ett skriftligt underbiträdesavtal med samma skyldigheter, tystnadsplikt, ett personligt konto med MFA, loggad åtkomst och en rad i förteckningen över underbiträden (§7) [ATT FYLLA I: P-09, P-23]. Ägaren omfattas då också av sekretessbedömningen i §3.3 p. 5: om ägaren får köra dekrypterande kommandon beror på rättsutlåtandet (JF-02).
- Ägarens kapacitet och finansiering januari–juli 2027 (Q-22) [ATT FYLLA I: P-12].

### 6.2 Intressekonflikter (Q-21)

Ägaren utvecklar även Egenvård, som i sin egen projektdokumentation beskrivs som en kommersiell plattform, och journalsystem, vars funktion för SMS- och formulärutskick används hos Klara Psykiatri (planen §2). Biträdet är dessutom den part som ansökan anger som medutvecklare och framtida förvaltare. Följande behöver redovisas och dokumenteras:

- ägarens rättsliga förhållande till Klara Psykiatri AB, till exempel anställning, uppdrag eller ägande [ATT FYLLA I: P-09];
- jävs- och intressedeklarationer för ägaren och Klara Psykiatri, enligt KI:s rutiner och de krav som gäller för publicering (ICMJE); för den som för KI:s räkning tar del i handläggningen av ett ärende gäller förvaltningslagen 16 § om jäv (SRC-LAW-31) [ATT FYLLA I: P-10].

### 6.3 Äganderätt och licens till koden (Q-21)

- **Standardantagande, ej beslutat:** ägaren behåller koden, och Klara Psykiatri och forskningshuvudmannen får en evig licens med tillgång till källkoden. En öppen licens, till exempel EUPL-1.2, är möjlig [ATT FYLLA I: P-11].
- Licensen måste ge Klara Psykiatri rätt att förvalta systemet efter projektet, eftersom ansökan lägger det ansvaret på Klara Psykiatri (SRC-APP-24).
- **Avtalskedjan:** vem som undertecknar biträdesavtalet (Klara Psykiatri ensamt, eller även ägarens bolag som Klara Psykiatris underleverantör) [ATT FYLLA I: P-09].

### 6.4 Implementeraren (Claude Code)

- Claude Code-sessioner skriver kod, tester och dokumentutkast under ägarens tillsyn. De får aldrig åtkomst till produktion, staginghemligheter eller verkliga deltagardata, och de fyller aldrig i godkännanden, verifieringar eller etikfält (planen §3 och §7.7).
- Inga studiedata skickas till någon AI-tjänst (RDR-07). Utvecklingsverktyget får inte heller ta emot studiedata (planen §3 och §7.7).
- Kodförrådet innehåller ansökan, och därmed projektgruppens namn och budget (`evidence/source-documents/README.md`). Det behöver bedömas om dessa uppgifter får behandlas i utvecklingsmiljön [ATT FYLLA I: P-33].

## 7. Underbiträden

Inga andra tjänster anlitas: ingen webbanalys, inget CDN, ingen tjänst för felrapportering och ingen AI-leverantör (planen §7.8, RDR-07). Ingen leverantör med huvudkontor i USA får finnas i något dataflöde (RDR-21 p. 1). Säkerheten i leverantörskedjan bedöms enligt cybersäkerhetslagen 2 kap. 3 § p. 4 innan någon leverantör väljs och avtalas (Q-27 a; SRC-LAW-13; EXT — verifieras mot primärkälla). Byte av drift-, backup- eller SMS-leverantör går genom arkivkontrollen: KI:s arkivansvarig svarar i ändringsposten innan bytet tillämpas (§3.6).

| Tjänst | Uppgift | Personuppgifter som tjänsten får del av | Plats och krav | Status 2026-12-11 | Behövs senast |
|---|---|---|---|---|---|
| Drift (IaaS) | VM för hela produktionsmiljön; stagingtvilling | Alla studiedata. Känsliga fält är krypterade, men nycklarna ligger på samma VM (RDR-21 p. 7). | Svenskägt bolag, svenskt datacenter, ISO 27001, avtal enligt artikel 28 (RDR-21 p. 1) | Ej vald. Kandidater: GleSYS, Binero, City Network, Bahnhof, Safespring. En hanterad EU-tjänst utvärderas (Q-26). [ATT FYLLA I: P-13] | Val och avtal vid G0 (planen §7.8; BL-40) |
| Backuplagring | Krypterade basbackuper och WAL i S3-kompatibel lagring med Object Lock | Krypterade kopior av hela databasen; backupnyckeln förvaras inte hos leverantören | En andra svensk eller EU-baserad leverantör, inte USA-ägd (RDR-21 p. 1) | Ej vald. Låsperioden är inte bestämd. [ATT FYLLA I: P-14] | Avtal före G3; låsperioden skrivs in i biträdesavtalet och konsekvensbedömningen (RDR-21 p. 4) |
| 46elks AB | SMS ut och in, leveransrapporter | Mobilnummer; utgående SMS med neutral text och länk; inkommande SMS-text som deltagaren själv skriver; trafikdata. Om LEK 9 kap. 19 och 22 §§ omfattar 46elks lagrar bolaget trafikuppgifter, men inget innehåll, i sex månader enligt lag; `dontlog` påverkar bara den kommersiella historiken (utredarens läsning; SRC-LAW-12). 46elks anger själv att trafikuppgifter sparas 60 dagar för bolagets åtaganden som registrerad operatör enligt LEK och PTS riktlinjer, att kontohistoriken sparas 90 dagar som standard och kan kortas eller stängas av, och att felsökningsloggar raderas efter 14 dagar (SRC-GUIDE-29). Planen räknar med sex månader som värsta fall i DPIA-underlaget tills 46elks har besvarat brev A (fråga 11; RDR-21 p. 8) | 46elks anger att servrarna är bolagets egna och står i Sverige (SRC-GUIDE-29); bekräftas i avtalet [ATT FYLLA I: P-15] | Rollen är en fråga för KI:s behöriga företrädare (se nedan; RDR-21 p. 2). Om donatorsystemets begäran om biträdesavtal 2026-03-09 någonsin skickades är inte verifierat (K-04, K-05; BL-39). Utgående länk- och feedbackmeddelanden skickas med `dontlog=message`. Inkommande SMS ligger i kontohistoriken så länge historikinställningen tillåter; standard är ett eget studiekonto (Q-24) med historiken avslagen eller inställd på kortast möjliga tid (RDR-21 p. 8). | Rollen beslutad och avtalet undertecknat före G3 |
| Idura | BankID för personalinloggning; möjlig reservväg för identifiering vid samtycke om etikbeslutet kräver det (RDR-12 p. 6) | Identitetsuppgifter från BankID för personal, och för deltagare om reservvägen används | [ATT FYLLA I: P-16] | Används inte ännu. Registreras som underbiträde före användning; TOTP är reserv. Om journalsystemets Idura-konto kan återanvändas är öppet (Q-24). [ATT FYLLA I: P-16] | Före användning |
| Extern driftsövervakare ("dead man's switch") | Tar emot regelbundna livstecken (heartbeat) från worker och larmar om de uteblir | Enligt designen inga personuppgifter: endast antal och tidpunkter | EU, annan leverantör än driften | Ej vald. Tar tjänsten inte emot personuppgifter är den troligen inget underbiträde; bedömningen dokumenteras. [ATT FYLLA I: P-17] | G3 (bevakning i drift) |
| Ägaren eller ägarens bolag | Ställföreträdande operatör (antaget, Q-23) | Allt som produktionsåtkomst ger | — | Endast om produktionsåtkomst ges (§6.1) [ATT FYLLA I: P-09, P-23] | Före första åtkomst |
| E-postförmedling för larm (SMTP) | Driftlarm till operatören (planen WP05-T04, -T05; det portade `alert.sh` använder studiens SMTP-variabler) och SLA-notiser till klinikerteamet om granskningskön (RDR-10 p. 3), till namngivna personaladresser | Driftlarm: endast antal och tidpunkter. SLA-notiser: endast antal per posttyp, inget innehåll. | — | Finns i planens §7.8; namnges med underbiträdena vid G0 (Q-04). Leverantör ska väljas och bedömas. [ATT FYLLA I: P-18] | G0 (namngiven); G3 (i drift) |

**46elks.** 46elks överför studiens SMS och lämnar inkommande SMS till studiesystemet. Vilken roll bolaget har enligt GDPR är en fråga för KI:s behöriga företrädare, inte en slutsats i detta PM (Q-04; RDR-21 p. 2). 46elks anger offentligt att bolaget som registrerad teleoperatör är personuppgiftsansvarigt, att ePrivacy-direktivet, LEK och PTS regler i stället för GDPR är grunden för skyddet av personuppgifter i tjänsten (med hänvisning till GDPR artikel 95), att de allmänna villkoren tillsammans med LEK och PTS regler ersätter ett separat avtal, och att bolaget ska anges som personuppgiftsansvarigt. Villkoren talar samtidigt om behandling av personuppgifter för kundens räkning. Bolaget publicerar inget biträdesavtal, men enligt dess llms.txt kan ett undertecknat biträdesavtal lämnas på begäran, om kunden är rättsligt skyldig att ha ett undertecknat biträdesavtal (SRC-GUIDE-29; EXT). KI:s behöriga företrädare väljer senast G3, med dataskyddsombudet konsulterat, och för in valet här och i underlaget till registerförteckningen:

- (a) 46elks som självständigt personuppgiftsansvarig i operatörsrollen, med en analys som uttryckligen omfattar kontohistoriken och lagrade inkommande SMS; eller
- (b) ett biträdesavtal som begärs från 46elks, så att ett avtal enligt artikel 28.3 täcker lagringen utöver själva överföringen. Tecknar Klara Psykiatri avtalet krävs vidareförda villkor enligt artikel 28.4 och PUA:s skriftliga förhandsgodkännande enligt artikel 28.2; tecknar KI avtalet krävs ett direkt avtal enligt artikel 28.

Vem som undertecknar avtalet med 46elks avgör KI:s behöriga företrädare (Q-22); rekommenderad standard: biträdet, om inte KI tecknar själv. Oavsett roll gäller planens skydd: ett eget studiekonto, `dontlog=message` för länk- och feedbackmeddelanden, kontohistoriken avslagen eller inställd på den kortaste tid som avstämningen behöver (RDR-03) före det första SMS:et till en deltagare, och kopior hos 46elks raderade när studiesystemet har lagrat dem, i den mån tjänsten tillåter det (RDR-21 p. 8). Ett adaptergränssnitt gör det möjligt att byta till en granskad andra svensk SMS-leverantör som en Kritisk-Studie-ändring (RDR-21 p. 2; RSK-10; JF-16) [ATT FYLLA I: P-15].

**Domäner och SMS-nummer.** De neutrala domänerna och 46elks-numret registreras av PUA eller biträdet, aldrig av en privatperson. De behålls minst fem år efter studiens slut och pekar sedan på en statisk informationssida, så att gamla länkar inte kan kapas (RDR-21 p. 10; Q-24) [ATT FYLLA I: P-29]. Domännamnen ska vara neutrala och får inte innehålla "terapistod", "egenvård", "psykiatri" eller "klara" (RDR-21 p. 6).

## 8. Studiekliniker: egenskap och journalföring

### 8.1 Uppgifter

- Studieklinikerna utses av PI, och deras legitimation registreras (REQ-STU-002, REQ-FBK-001).
- De:
  - skickar personlig feedback genom ett avsiktligt klick (RDR-05);
  - granskar posterna i granskningskön (RDR-10);
  - bedömer akut risk som ett behörighetskriterium **efter** samtycke och registrerar bedömningen endast som ett kodat behörighetsbeslut. Akut risk bedöms och lagras inte före samtycke. Kommer akut risk upp i samtalet före samtycke agerar klinikern utanför systemet enligt säkerhets-SOP:n, och prospektet registreras endast som `not_proceeding`, utan skäl (RDR-10 p. 4; RDR-12 p. 3 och 5);
  - fattar behörighetsbeslut per kriterium, om de har delegation (REQ-ELG-001);
  - registrerar kodade säkerhetskontakter, remisser och skadehändelser (RDR-10 p. 5);
  - kan av säkerhetsskäl hålla inne eller skjuta upp en väntelistedeltagares programstart; det registreras som en protokollavvikelse (RDR-03).
- **Systemet övervakar inte deltagare.** Det säkerställer att en namngiven person ser varje inkommande post, ordnad enbart efter tid, och bedömer, rangordnar eller flaggar ingenting efter innehåll (RDR-10). Klinikerna arbetar enligt protokollet och under eget professionellt ansvar.
- Ersättare under semester och frånvaro, tidsgränser för granskning och eskalering regleras i säkerhets-SOP:n, som PI undertecknar före G3 (Q-13; REQ-SAF-009) [ATT FYLLA I: P-34].

### 8.2 I vilken egenskap klinikerna arbetar (Q-08)

Två möjligheter:

- **(a) Forskningspersonal hos forskningshuvudmannen.** Feedback, granskning och administrativ kontakt är då forskningsdokumentation i studiesystemet.
- **(b) Vårdpersonal hos en vårdgivare.** Verksamheten kan då vara hälso- och sjukvård med journalplikt. Enligt patientdatalagen 3 kap. 1 § ska patientjournal föras "vid vård av patienter" (SRC-LAW-07; EXT — verifieras mot primärkälla).

Standardantagandet (Q-08) är (a) för rutinmässig protokollverksamhet, och att remisser journalförs av klinikerns vårdgivare. Designpanelen förordade att studieklinikerna agerar för forskningshuvudmannen (D1). Klinikernas arbetsgivare och den egenskap de agerar i ska fastställas skriftligt [ATT FYLLA I: P-19]. Om rutinmässig feedback är vård avgörs genom ett rättsutlåtande som ska finnas före G2 (planen §6; Q-08; RDR-11; JF-01) [ATT FYLLA I: P-20]. Utlåtandet omfattar också klinikerns bedömning av akut risk hos ett prospekt i samtalet före samtycke och hos en deltagare vid behörighetsprövningen (RDR-11).

### 8.3 Var kliniska bedömningar och remisser journalförs (RDR-11)

RDR-11 är föreslagen men blockerad i väntan på rättsutlåtandet. Fram till dess gäller standardbeslutet:

- **Rutinmässig protokollverksamhet** är forskningsdokumentation i studiesystemet. Det gäller feedback på checklistor, granskning av formulär och administrativ kontakt.
- **Varje individuell klinisk bedömning och varje remiss** dokumenteras av klinikerns vårdgivare i vårdgivarens eget ordinarie journalsystem [ATT FYLLA I: P-20, vilken vårdgivare och vilket journalsystem]. Studiesystemet sparar endast en kodad post: att journalföring skett hos vårdgivaren och en extern referens. Posten innehåller ingen klinisk fritext (REQ-SAF-005).
- **Ingen journalmodul och ingen journalintegration.** Studiesystemet har ingen journalmodul och ingen koppling till något journalsystem (RDR-02). Forskningsdokumentation och vårdjournal blandas därför aldrig i instansen.
- **Uppgiftslämnande vid hänvisning.** Ansökan talar om hänvisning till ordinarie vård eller företagshälsovård (SRC-APP-06). Enligt uppgift finns en yttre sekretessgräns mellan vård och forskning när forskningen bedrivs som en egen verksamhetsgren (OSL 8 kap. 2 §, SRC-LAW-17; SOU 2023:76 Vidareanvändning av hälsodata för vård och klinisk forskning, avsnitt 8.3.1 och 15.6, SRC-GUIDE-12; EXT — verifieras mot primärkälla). Uppgifter från studien lämnas till en vårdgivare bara med deltagarens registrerade samtycke, om inte en lagstadgad skyldighet gäller (RDR-10 p. 5). Grunden för varje uppgiftslämnande registreras som en av fyra koder: `consent` (deltagarens samtycke; OSL 12 kap. 2 §, SRC-LAW-17), `statutory_report_sol` (orosanmälan; socialtjänstlagen (2025:400) 19 kap. 1 §, SRC-LAW-16), `necessity_other` (den grund som rättsutlåtandet från G0 anger) eller `none_disclosed`. Båda lagrummen är EXT — verifieras mot primärkälla. En annan grund än samtycke kräver en hänvisning till den rättsliga grunden (RDR-10 p. 5). Vilka grunder som håller, och hur en nödsituation hanteras, utreds i ett rättsutlåtande som beställs vid G0 (JF-03). Vilket ändamål och vilken grund som bär varje säkerhetskontakt och hänvisning prövas också mot dataskyddslagen 4 kap. 3 § (JF-23; Q-41) [ATT FYLLA I: P-21].
- **Företagshälsovård.** Ansökan utlovar att inga individuella data når arbetsgivaren (SRC-APP-03), och företagshälsovården upphandlas av arbetsgivaren. Studien skickar därför ingen remiss och inga uppgifter till företagshälsovården; den råder bara deltagaren att själv ta kontakt (RDR-10 p. 5). Om lösningen är förenlig med ansökans formulering prövas i rättsutlåtandet (JF-03) [ATT FYLLA I: P-21].
- **Orosanmälan.** Personalens skyldighet att anmäla oro för ett barn under 18 år till socialtjänsten (socialtjänstlagen (2025:400) 19 kap. 1 § i lydelse enligt lag (2025:1501); den sekretessbrytande grunden är OSL 10 kap. 28 §; SRC-LAW-16, SRC-LAW-17; konsoliderad text finns i evidence; EXT tills en namngiven person verifierat) beskrivs i säkerhets-SOP:n och i ungdomsversionen av informationstexten (RDR-10 p. 6; RDR-13 p. 5), och förhållandet till forskningssekretessen utreds i ett rättsutlåtande (JF-04). Vem som äger rutinen bestäms (Q-09) [ATT FYLLA I: P-21].
  - Åldersspann (ägarens inriktning 2026-12-10): planen utgår från det godkända spannet 16–25 år, med 16–17-åringar (alternativ C). Detta är ägarens inriktning och ska bekräftas av PI för forskningshuvudmannens räkning vid G0; det är inte ett godkännande från PI eller sponsorn. Alternativ som övervägdes: A, 18–25 år i både piloten och RCT:n; B, 18–25 år i piloten och beslut vid G4; C, 16–25 år enligt den godkända ansökan. Alternativ A hade tagit bort mognadsbedömningen, ungdomstexterna, en eventuell väg via vårdnadshavare och skyldigheten att göra orosanmälan för deltagare under 18 år; CONSORT-C och SPIRIT-C (tillämpningsområde 0–19 år) hade fortfarande kunnat gälla för 18–19-åringar, vilket PI avgör utifrån artiklarna (SRC-GUIDE-14, EXT); men det hade avvikit från den godkända ansökan (SRC-APP-10) och smalnat av målgruppen.
  - Deltagare som fyller 18 under uppföljningen: om en deltagare som inkluderats vid 16–17 år behöver lämna nytt samtycke vid 18 år, och vad som ändras för information till eller samtycke från vårdnadshavare, avgörs av etikbeslutet. Standard: ingen automatisk åtgärd. Systemet räknar redan om minderårigstatus varje dag (RDR-13 p. 6); personalen får händelsen i personalens arbetslista bara om etikbeslutet kräver en åtgärd.
- Om rättsutlåtandet säger att rutinmässig feedback är vård tas en ny RDR fram (RDR-11, villkor för omprövning).
- **Om JF-01 finner att det är vård.** Då gäller HSLF-FS 2016:40 i lydelse enligt HSLF-FS 2025:57 för vårdgivaren (SRC-LAW-11; EXT, konsoliderad kopia i evidence). Vårdgivaren måste då bland annat dokumentera en behovs- och riskanalys och villkoren för åtkomst, föra loggar som sparas i minst fem år, göra stickprovskontroller och kontroller vid misstanke, och kräva flerfaktorsautentisering för den sida där deltagaren läser återkopplingen (2 kap. 1 §, 3 kap. 15 § 2 och 4 kap. 11 § i lydelse enligt HSLF-FS 2025:57; 4 kap. 2–3 och 9–10 §§). Revisionsloggen sparas då minst fem år från varje post (REQ-AUD-003), och läslänken utan inloggning behöver ersättas (RDR-05). Rollerna i §9 påverkas.

## 9. Forskargruppens roller och behörigheter

Behörighetsmatrisen (WP06, REQ-STU-003) kontrolleras på servern och genom databasbehörigheter. Ett tabelldrivet test täcker varje kombination av anrop (route) och roll. Matrisen beskrivs här i löptext.

**Personer.** Vilka personer som innehar rollerna är inte bestämt. Ansökan namnger projektledaren och tre medsökande och nämner en doktorand (N.N.), men tilldelar inga roller i systemet (s. 3, 6, 9–10) [ATT FYLLA I: P-22].

**Regler för alla roller:**

- Alla har ett personligt konto, och MFA krävs innan någon deltagaruppgift visas (REQ-SEC-004).
- Förnyad autentisering krävs innan feedback skickas och innan export.
- Medlemmar utses av PI, och utseendet loggas. Medlemskapet upphör när kontot inaktiveras (REQ-STU-002).

**Rollerna:**

- **PI (`pi`)** verifierar etikgodkännanden, godkänner innehållsreleaser, beslutar om delegationer och öppnar rekrytering tillsammans med datahanteraren. PI ser deltagarnas rådata och kan fatta behörighetsbeslut.
- **Studiekliniker (`study_clinician`)** ser deltagarnas rådata (checklistor, formulär, inkommande SMS) i den gemensamma granskningskön och i feedbackverktyget. De skickar feedback, markerar poster som granskade och registrerar kodade säkerhets-, remiss- och skadeposter. Verktyget visar rådata utan summor, procentsatser eller trender (RDR-05).
- **Forskningskoordinator (`research_coordinator`)** hanterar prospekt, ringer informationssamtal och registrerar att muntlig information getts, och skickar samtyckeslänkar. Koordinatorn sköter också de armmaskerade listorna över öppna uppföljningsfönster och bekräftar de protokollfasta omutskicken av formulärinbjudningar; inga omutskick eller påminnelser sker automatiskt (RDR-09). Koordinatorn ser inte svarsvärden, inkommande SMS-text eller feedbacktext (WP06). Mognadsbedömning av 16–17-åringar får göras bara av en forskare med registrerad delegation från PI; EPM lägger bedömningen hos forskaren (RDR-13; SRC-GUIDE-03; EXT — verifieras mot primärkälla).
- **Datahanterare (`data_manager`)** lägger upp studien, delstudierna, armarna och protokollversionerna. Datahanteraren registrerar etikgodkännanden, som PI sedan verifierar, öppnar rekrytering tillsammans med PI och beställer exporter.
- **Randomiseringsansvarig (`randomisation_custodian`)** tar emot randomiseringslistan krypterad till sig och importerar den; en andra person verifierar importen (RDR-14 p. 3). Rollen har ingen åtkomst till deltagare och behövs först inför RCT:n (G5).
- **Oberoende statistiker (`statistician`)** tar fram randomiseringslistan utanför systemet med dokumenterat skript och slumpfrö (seed), och lägger listans hashvärde i studiepärmen (trial master file) innan listan laddas upp. Statistikern får den blindade exporten, stämmer av använda platser mot tilldelningar varje månad och vid varje låsning, och har ingen åtkomst till personalwebbens deltagarvyer. Statistikern får aldrig nyckelfilen och får ingen roll i rekrytering, feedback eller uppföljning (RDR-14, RDR-18). Ansökan anger att en medsökande bidrar med statistisk kompetens (s. 6). Om den personen ska vara den oberoende statistikern gäller samma krav på oberoende [ATT FYLLA I: P-22].
- **Monitor (`monitor`)** har endast läsbehörighet. Om en monitor behövs är inte bestämt [ATT FYLLA I: P-22].
- **Operatör (`operator`)** är en teknisk roll utan studieuppgifter (§5.3).
- **Registrator (`registrator`)** finns bara om KI:s registrator godtar systemets liggare som register (Q-38). Rollen tar fram utdrag ur registret per delstudie och period, med id, typ i klartext, riktning och tidpunkt men utan innehåll och identitet, och varje utdrag loggas (REQ-DAT-014; IPS-rad F-31). Rollen ser inga deltagaruppgifter.
- **KI:s arkivansvarig** har ingen roll i systemet. Den arkivansvarige svarar i arkivkontrollen i varje ändringspost som rör lagring, rutiner, gallring, format, huvudman eller driftform, bekräftar kartläggningen mot KI:s dokumenthanteringsplan och formaten, och anvisar den lagring hos KI som tar emot arkivpaketet. KI:s arkivarie för in bevarade forskningsdata i KI:s arkivredovisning (§3.1, §3.6) [ATT FYLLA I: P-36, P-37].

**Tvåpersonsåtgärder.** Fem åtgärder kräver två olika personer: verifiering av etikgodkännande, öppnande av rekrytering, aktivering av randomiseringslistan, export av nyckelfilen och oblindad export.

**Roller som inte finns.** Det finns ingen roll för arbetsgivare, fackliga företrädare, referensgrupp eller finansiär. Ett test underkänner bygget om en sådan roll läggs till (REQ-DAT-010; WP06-T05).

## 10. Vem får göra vad i produktion (Q-23)

**Vad produktionsåtkomst är.** Administrativ åtkomst till produktions-VM:en, databasen eller hemligheterna, samt rätten att köra `studyctl`. Den tillhör endast namngivna operatörer (planen §7.7) [ATT FYLLA I: P-23].

**Standardantagande (Q-23):** namngiven personal hos Klara Psykiatri, med ägaren som ersättare. Med ägaren som ersättare blir ägaren underbiträde (§6.1). Bemanningen ska täcka 2027–2029, även somrar och sändfönstret. Sändfönstret anges preliminärt till 07:00–21:45 i Q-23; det slutliga fönstret bestäms i samskapandet (Q-14).

Tabellen är ett **förslag** som beslutas vid G0 och bekräftas vid G3.

**Förbehåll för dekrypterande kommandon (RDR-21 p. 3).** Tabellen förutsätter att biträdets namngivna operatörer får köra de kommandon som dekrypterar studiedata: `studyctl export`, export av nyckelfilen, `studyctl erase` och utdrag per deltagare. Om rättsutlåtandet om sekretess vid utkontraktering säger att driftuppdraget inte bara är tekniskt, till exempel för att Klaras personal också har roller i studien eller vården (§3.3 p. 5; JF-02 h), flyttas dessa kommandon till PUA:s egen personal, och planen §7.2 och studiebilagan ändras [ATT FYLLA I: P-21].

| Åtgärd i produktion | Vem | Villkor |
|---|---|---|
| Driftsättning från signerad tagg; återställning till tidigare image-tagg | Namngiven operatör | Ändringsklass och ändringspost enligt planen §13. Ändringar i klassen Kritisk-Studie aktiveras inte förrän PI:s ändringsbedömning finns och, om ändringsansökan krävs, ett verifierat ändringsgodkännande (REQ-GOV-005). Rutinuppdateringar (klass Standard) driftsätts utanför sändfönstret (planen §7.9). Varje driftsättning skrivs i driftsättningsloggen. |
| `studyctl content import` (ny innehållsrelease) | Operatör, på beställning av datahanteraren | PI godkänner releasen i personalwebben innan den kan användas. |
| `studyctl alloc import` och aktivering av randomiseringslistan (RCT) | Operatör tillsammans med randomiseringsansvarig, som tillhandahåller listan; en andra person verifierar | Aktivering först efter godkänd operationell kvalificering i staging och av två personer (REQ-RND-005). Exakt arbetsfördelning fastställs i runbooken. |
| `studyctl export` | Operatör, på beställning av datahanteraren | Resultatet krypteras till PUA:s mottagarnyckel. Nyckelfil och oblindad export kräver två personer. |
| `studyctl audit verify` | Operatör | Resultatet rapporteras till PI och datahanteraren [ATT FYLLA I: P-23, mottagare och frekvens]. |
| `studyctl retention apply` | Operatör | Endast med hänvisning till ett registrerat KI-beslut (en rad i KI:s dokumenthanteringsplan, PI:s undertecknade KI-blankett eller ett särskilt gallringsbeslut) och till kartan över bevarande (REQ-DAT-015); torrkörning först (RDR-18 p. 7). Operatören verkställer inom den tid som bilagan till biträdesavtalet anger, och resultatet visas för KI (Q-17 e). |
| `studyctl erase` | Operatör | Kommandot kräver både en referens till PUA:s beslut om begäran och en gallringsgrund (gallringsbeslut eller arkivmyndighetens föreskrift), och vägrar köras utan båda; torrkörning först (RDR-15 p. 5). Deltagarens datanyckel förstörs, raderna och hashkedjan finns kvar men blir oläsbara. I backuperna får raderingen verkan först när låsperioden har löpt ut (RDR-21 p. 4). |
| Nyckelceremoni och nyckelrotation | Operatör | Enligt runbooken för nyckelhantering. Backupnyckeln förvaras utanför VM:en. |
| Återläsningsövningar (PITR) | Operatör | Protokollförs. Godkänns av [ATT FYLLA I: P-23]. |
| Direkt databasåtkomst med ägar- eller superanvändarroll | Namngiven operatör | Förslag: endast vid incident eller återläsning, enligt en loggad rutin, och rapporteras till PUA. Ingen manuell ändring av studiedata utanför systemets funktioner (RDR-19: ingen applikationsroll har DELETE; ägarrollen finns bara i migreringscontainern). |
| Läsning av serverloggar | Operatör | Loggarna innehåller inte token-sökvägar eller query strings (REQ-PRV-006). |
| Incidenthantering och personuppgiftsincidenter | Operatör | Anmälan till PUA utan onödigt dröjsmål och högst inom 8 timmar, tills PUA:s incidentrutin anger annat (REQ-OPS-008; Q-27). |
| Studieåtgärder i personalwebben | Endast medlemmar i forskargruppen, enligt behörighetsmatrisen (§9) | Operatören har ingen studieroll. |
| Allt ovan | Claude Code-sessioner: **aldrig** | Planen §7.7 |

**Gemensamma regler (förslag):**

- Produktionsåtkomst sker med personliga konton, inte delade, och med MFA.
- All produktionsåtkomst loggas.
- En namngiven granskare gör logguppföljning varje kvartal (REQ-OPS-009) [ATT FYLLA I: P-23].
- Stagingmiljön innehåller inga verkliga deltagardata (REQ-GOV-008) och nås inte från internet utan autentisering (REQ-SEC-005).

## 11. Dataflöden

### 11.1 Personuppgifter i systemet

- **Före samtycke:**
  - förnamn och mobilnummer;
  - krypterat födelsedatum, som behövs för åldersgränserna 16, 18 och 25 år;
  - "arbetar i detaljhandeln" (ja/nej);
  - en grov kanalkod, aldrig namnet på en arbetsgivare (RDR-12 p. 2; REQ-ENR-003);
  - källan, som i piloten alltid är `self_referral` (RDR-12 p. 1–2).

  Inga hälsouppgifter samlas in före samtycke. Ett prospekt som inte går vidare registreras endast som `not_proceeding`, utan skäl (RDR-12 p. 2). Uppgifterna före samtycke kan ändå vara känsliga uppgifter enligt artikel 9, eftersom de indirekt kan avslöja hälsa (arbetsantagande; EU-domstolens mål C-184/20, C-21/23 och C-474/24, SRC-GUIDE-17; EXT). De får därför samma kryptering, åtkomstkontroll och loggning som deltagarnas uppgifter.
- **Efter samtycke:**
  - studiekod, arm, fas och vald sändtid;
  - samtyckesposter med de visade texternas hashvärden;
  - svar på checklistor och formulär;
  - inkommande SMS och feedbacktext;
  - kodade säkerhetsposter;
  - utskicks- och leveranshändelser och granskningsposter;
  - avbrott;
  - revisionslogg.
- **Kryptering.** Personuppgifter och fritext (förnamn, telefonnummer, födelsedatum, svar, inkommande SMS och feedbacktext) lagras fältkrypterade med AES-256-GCM; för deltagare används en datanyckel per deltagare, som i sin tur skyddas av en huvudnyckel (planen §7.4 och §8). Telefonnumret indexeras med en HMAC. Nycklarna ligger på samma VM som databasen, så fältkrypteringen skyddar främst dumpar och backuper, inte mot en komprometterad VM (RDR-21 p. 7).
- **Pseudonymitet.** Deltagarna är pseudonyma för analytiker: exporterna använder studiekod och dagförskjutningar i stället för datum. För forskargruppen är de identifierbara genom förnamn och telefonnummer i systemet, och PUA kan koppla studiekoden till en person genom nyckelfilen (RDR-22 p. 2). Även de pseudonymiserade exporterna hanteras därför som personuppgifter.
- **Länkar.** Varje länk bär ett 256-bitars värde som härleds med HMAC från ett slumpmässigt värde per rad; systemet lagrar bara dess hashvärde. Sidan som länken öppnar nås över TLS (HTTPS). Skyddet består alltså i att värdet inte går att gissa och inte lagras i klartext, inte i att länken som sådan är krypterad (RDR-22 p. 2). Själva SMS:et går över mobilnätet och krypteras inte av studiesystemet.
- **Ingen personnummerinsamling.** Personnummer samlas inte in, om inte registerkoppling läggs till (Q-06) eller reservvägen med BankID tas i bruk (RDR-12 p. 6).

### 11.2 Flöden

| ID | Från → till | Innehåll | Skydd och villkor |
|---|---|---|---|
| F0 | Rekrytering → personalwebben | **Pilot:** bransch- och partskanalerna sprider bara information om studien. Den som är intresserad kontaktar själv studien (SMS, telefon, e-post eller anmälan direkt till forskarna), och personalen matar sedan in prospektet med källan `self_referral`. Arbetsgivare, fackliga företrädare och referensgruppen lämnar aldrig vidare namn eller nummer. Det finns ingen publik registrering (REQ-ENR-001; RDR-12 p. 1). **RCT:** en statisk intresseanmälningssida på en neutral domän tillkommer; sidan skickar inga SMS (RDR-12 p. 1). Informationssamtalet sker per telefon utanför systemet. Systemet registrerar vem som informerade, när och med vilka textversioner. | Minimala uppgifter före samtycke (§11.1). Kort information enligt artikel 13 vid första registreringen, muntligt eller som skriftligt svar, och på intresseanmälningssidan (RDR-12 p. 1). Inga tredjepartsskript eller spårare på intresseanmälningssidan (REQ-PRV-002). |
| F1a | worker → 46elks (HTTPS-API) | Mobilnummer, neutral text och länk. Worker dekrypterar telefonnumret vid utskick. | `dontlog=message` för länk- och feedbackmeddelanden. Feedbacktext skickas aldrig i ett SMS (RDR-05, REQ-FBK-002). Endast worker har 46elks-nycklarna (planen §7.2). |
| F1 | 46elks ↔ deltagarens telefon | SMS över mobilnätet, åt båda hållen | Avsändarnamn och domän är neutrala och avslöjar inte hälsa, terapi, arbetsgivare eller bransch (RC-10). |
| F1b | 46elks → web-participant (HTTPS-callback via Caddy) | Leveransrapporter och inkommande SMS. Ett inkommande SMS lagras krypterat, kopplas till alla deltagare med samma telefonhash och ger en granskningspost. STOPP leder till avbrott i studien (RDR-04, RDR-15). | IP-tillåtlista och hemlig sökväg, jämförelse i konstant tid |
| F2 | Deltagarens webbläsare ↔ web-participant | Samtyckessida, daglig checklista, formulär, läslänk för feedback, avbrott och krisinformation. Ingen inloggning. | Inga tredjepartsresurser; det upprätthålls med CSP (REQ-PRV-002). Token-sökvägar och query strings loggas inte (REQ-PRV-006). Att öppna sidan förbrukar aldrig länken; det gör först en inskickning. |
| F3 | Personalens webbläsare ↔ web-staff | Personalfunktioner enligt behörighetsmatrisen | Separat domän, personligt konto, MFA, valfri IP-tillåtlista. Revisionsloggen skrivs per deltagare (REQ-AUD-002). |
| F4 | `studyctl export` → PUA:s lagring | Pseudonymiserade data i långt format med dagförskjutningar och år-månad, plus kodbok. Den blindade exporten utesluter dataset som avslöjar arm (REQ-DAT-004). Nyckelfilen exporteras separat. En begränsad export av feedbacktext går till de fidelitetsbedömare som PI utsett (RDR-05 p. 6; REQ-FBK-007). | Krypterat till PUA:s mottagarnyckel; aldrig via e-post (RDR-18 p. 1). Exporten registreras med hashvärde och i revisionsloggen (REQ-DAT-001). Nyckelfilen kräver två personer, går endast till PUA och aldrig till statistikern (REQ-DAT-003). [ATT FYLLA I: P-25] |
| F5 | Backupkedjan → andra EU-leverantören | Krypterade basbackuper och WAL | Object Lock. Backupnyckeln förvaras utanför VM:en. En radering får verkan i backuperna först när låsperioden löpt ut (RDR-21 p. 4). [ATT FYLLA I: P-14] |
| F6 | `studyctl` → KI:s arkiv (vid avslut, G7) | Arkivpaket: ett fullständigt, dekrypterat utdrag av databasen med SHA-256, kodbok, export av revisionsloggen, samtyckesdokument i PDF/A med de godkända texterna (REQ-DAT-016), godkännanden, protokollversioner, releasemanifest, innehåll, källkodstagg, avvikelse- och skadeposter, valideringsrapporter, regulatoriska dokument vid taggen, schemadokument (REQ-DOC-009), kartan över bevarande (REQ-DAT-015), webbarkiveringar av de publika sidorna (REQ-OPS-013) och incident- och avbrottsloggen (REQ-OPS-014) (RDR-18 p. 8). Ingen fältkrypterad dump ingår; vill PUA bevara en dump måste biträdesavtalet reglera deposition av huvudnyckeln och datanycklarna hos PUA:s arkiv. Låsdumparna (RDR-18 p. 6) är enbart biträdets integritetsbevis och arkiveras inte. | Levereras dekrypterat i de format som KI anger i sin bevarandestrategi (RA-FS 2009:1 3 kap. 2 §; SRC-LAW-25). Tills KI:s arkivansvarig har bekräftat dem gäller de strikta standardformaten: XML med schema eller CSV i UTF-8 med lodstreck som avgränsare; PDF/A; UTF-8-text; WARC eller WACZ för webbarkivering. Inte JSON eller Markdown. Koder anges i klartext, och ursprungliga tidsstämplar behålls. Leveransen sker i ett steg, till den lagring hos KI som KI:s arkivansvarig anvisar (Q-39). Checksummemanifest och säker kanal. PI:s undertecknade KI-blankett "Bevarande eller gallring av forskningsdata" följer med paketet. Därefter KI:s kvittens, radering hos biträdet först genom KI:s väg för avveckling (KI:s dokumenthanteringsplan 2.6 och 2.7.1; SRC-LAW-29) och destruktionsprotokoll (JF-19). Paketet ska gå att läsa utan biträdets nycklar (REQ-DAT-012). [ATT FYLLA I: P-25, P-26] |
| F7 | worker → extern driftsövervakare | Livstecken: antal och tidpunkter | Inga personuppgifter enligt designen [ATT FYLLA I: P-17] |
| F8 | Studieklinikern → vårdgivarens journal (utanför systemet) | Klinisk bedömning eller remiss | Dokumenteras av vårdgivaren. Studiesystemet sparar bara en kodad referens (§8.3). |
| F9 | Registrerad → DSR-registret → PUA | Begäranden från registrerade | Vidarebefordras till PUA inom två arbetsdagar (RDR-15 p. 5; REQ-WDR-005). Begäranden om allmänna handlingar enligt tryckfrihetsförordningen och OSL handläggs av PUA:s registrator, som gör sekretessprövningen. Biträdet tar fram utdrag per deltagare endast på instruktion (RDR-18 p. 9; REQ-DAT-011). |
| F10 | Statistikern → randomiseringsansvarig → `studyctl alloc import` (RCT) | Randomiseringslistan, krypterad till randomiseringsansvarig | Listans SHA-256 ligger i studiepärmen före uppladdning. Kommandot kontrollerar hashvärdet och blockbalansen, och en andra person verifierar. Armkoderna lagras i `alloc.slot`, som ingen applikationsroll får läsa; den enda vägen till en arm är `alloc.assign()`. Någon separat randomiseringsnyckel finns inte (RDR-14 p. 3). |
| F11 | Forskargrupp och fokusgrupp → kodförrådet → `studyctl content import` | Innehåll: texter, checklista, formulär, SMS-mallar | PI godkänner varje release. Referensgruppen granskar enbart innehåll, via en granskningsexport utan data (WP10-T04). |
| F12 | Bevakningen → operatören; SLA-övervakningen av granskningskön → klinikerteamet | Driftlarm; SLA-notiser | Driftlarm: endast antal och tidpunkter. SLA-notiser: endast antal poster per typ som är äldre än SOP:ns gräns, inget innehåll (RDR-10 p. 3). Kanalen är inte bestämd [ATT FYLLA I: P-18]. |

### 11.3 Dataflödesdiagram

Diagrammet visar produktionsmiljön. Numren hänvisar till tabellen i §11.2. Flödena F0 och F8–F12 sker helt eller delvis utanför systemet och visas därför inte.

```
 EXTERNT
 +----------------------------+         +-------------------------+     +---------------------------+
 | 46elks AB (roll: Q-04)     |   SMS   | Deltagarens telefon     |     | Forskargruppens personal  |
 | SMS ut och in,             |<=======>| SMS-app och webbläsare, |     | webbläsare, personligt    |
 | leveransrapporter          |  (F1)   | ingen inloggning        |     | konto och MFA             |
 +----------------------------+         +-------------------------+     +---------------------------+
    ^                |                               |                                |
    | F1a: HTTPS-API | F1b: HTTPS-callbacks          | F2: HTTPS (TLS),               | F3: HTTPS (TLS),
    | (SMS ut)       | (leveransrapporter och        | neutral länkvärd               | personalvärd
    |                | inkommande SMS)               |                                |
 ===|================|===============================|================================|==============
    |  PERSONUPPGIFTSBITRÄDETS DRIFTMILJÖ: svensk IaaS-VM [ATT FYLLA I: leverantör]
    |                v                               v                                v
    |  +-------------------------------------------------------------------------------------------+
    |  | Caddy 2: TLS, routning per värdnamn; loggar varken token-sökvägar eller query strings       |
    |  +-------------------------------------------------------------------------------------------+
    |                |                               |                                |
    |                +---------------+---------------+                                |
    |                                v                                                v
    |                +-------------------------------+               +--------------------------+
    |                | web-participant (app_public)  |               | web-staff (app_staff)    |
    |                | deltagarsidor och webhooks    |               | personalfunktioner       |
    |                +-------------------------------+               +--------------------------+
    |                                |                                                |
 +--+----------------------+         v                                                v
 | worker (app_worker)     |  +---------------------------------------------------------------+
 | enda processen med      |->| PostgreSQL 18: endast internt nät; svar, inkommande SMS och   |
 | 46elks-nycklar          |  | feedback fältkrypterade med deltagarens datanyckel            |
 +-------------------------+  +---------------------------------------------------------------+
              |                         |                                     |
              |                         | basbackup + WAL                     |
              |                         | (krypterat)           +-------------+--------------+
              |                         |                       | studyctl (CLI), körs i     |
              |                         |                       | operatörens session        |
              |                         |                       +----------------------------+
              | F7: heartbeat           | F5                          | F4                | F6
 =============|=========================|=============================|===================|======
 EXTERNT      v                         v                             v                   v
 +---------------------+  +--------------------------+  +----------------------------+ +---------------------------+
 | Extern drifts-      |  | Andra EU-leverantör:     |  | PUA:s lagring för exporter:| | Forskningshuvudmannens    |
 | övervakare (EU):    |  | S3 med Object Lock;      |  | pseudonymiserade data,     | | arkiv (vid avslut):       |
 | antal och tid-      |  | backupnyckeln förvaras   |  | krypterade till PUA:s      | | dekrypterat, öppna format,|
 | punkter, inga       |  | utanför VM:en            |  | nyckel; nyckelfil separat  | | checksummemanifest,       |
 | personuppgifter     |  |                          |  | (två personer)             | | kvittens                  |
 +---------------------+  +--------------------------+  +----------------------------+ +---------------------------+
```

Om piloten och RCT:n får olika personuppgiftsansvariga finns diagrammet två gånger, en gång per instans. Instanserna delar inga nycklar och inga data (RDR-21 p. 11; §3.5).

## 12. Vad som aldrig lämnar systemet till arbetsgivare, fackliga företrädare, referensgrupp eller finansiär (RDR-18 p. 10)

**Åtagandet i ansökan (s. 1, SRC-APP-03):** "Vi garanterar att inga individuella data eller svar kommuniceras till deltagarnas arbetsgivare eller fackliga företrädare, endast aggregerade resultat på gruppnivå samt avidentifierade citat kommer att redovisas i projektets slutrapport och vetenskapliga publikationer."

**Finansiären omfattas.** Enligt RDR-18 p. 10 ägs Afa Försäkring av arbetsmarknadens parter. Finansiären står därför på samma sida av gränsen som arbetsgivare och fackliga företrädare. Referensgruppen består av företrädare för fackförbund och arbetsgivarparten (ansökan s. 7, SRC-APP-26). Enligt ansökan stöttar referensgruppen även rekryteringsarbetet (s. 7); i studiesystemet innebär det enbart att sprida information om studien, aldrig att lämna vidare namn eller nummer (RDR-12 p. 1).

**Lämnar aldrig studiesystemet till dessa parter, varken genom en vy, en export eller en rapport.** Åtagandet i ansökan gäller hela projektet; detta PM beskriver hur systemet stöder det. Det gäller:

- uppgift om att en viss person deltar, har anmält intresse, har avböjt eller har avbrutit;
- identitetsuppgifter: namn, telefonnummer, födelsedatum, studiekod;
- rekryteringskanal på individnivå;
- svar på checklistor och formulär, inkommande SMS och feedback;
- säkerhetskontakter, remisser och skadehändelser;
- arm, fas och individuella värden för följsamhet eller genomförbarhet;
- utskicks-, leverans- och öppningshändelser;
- revisionslogg och nyckelfil.

**Hur det säkras:**

- Det finns ingen roll, vy eller export för arbetsgivare, fackliga företrädare, referensgrupp eller finansiär. Ett test underkänner bygget om en sådan läggs till (REQ-DAT-010; WP06-T05).
- Inga uppgifter om arbetsgivare eller arbetsplats samlas in (REQ-PRV-005). Kanalkoden är grov och anger aldrig en arbetsgivare (RDR-12).
- Referensgruppen granskar enbart innehåll, via en granskningsexport utan deltagardata (WP10-T04).
- Resultat på gruppnivå tas fram av forskarna utanför systemet, med undertryckning av små celler (n < 5) enligt datahanteringsplanen (REQ-DAT-010). Formatet för rapportering till finansiären bestäms (Q-20) [ATT FYLLA I: P-28].
- Biträdet använder inga studiedata för egna ändamål; förvaltningen efter projektet gäller koden (§5).
- Hänvisning till företagshälsovård hanteras enligt §8.3.
- Citat från intervjuer hanteras utanför studiesystemet och omfattas inte av detta PM.

## 13. Rättsliga källor och verifieringsstatus

Ingen källa nedan är verifierad av en namngiven person. Enligt REQ-DOC-005 kan G0 inte passeras så länge PM:et vilar på en EXT-källa som ingen namngiven person har verifierat. Verifieringen görs i WP19-T01 och registreras med namn och datum i traceability-matrix §2. Datum för omprövning av lagstiftning som ändras finns i bevakningslistan (traceability-matrix §2.4).

| Källa | Används här för | Status |
|---|---|---|
| Etikprövningslagen (2003:460) 2 § (SRC-LAW-01) | Vem som är forskningshuvudman | konsoliderad text finns i evidence; EXT tills en namngiven person verifierat |
| Etikprövningslagen 14 § andra stycket och 16–19 §§, ändrad genom SFS 2026:1229 från 2027-07-01 (SRC-LAW-01). Övergångsregeln: pilotens ansökan, som lämnas in före 2027-07-01, prövas enligt äldre bestämmelser, med nya 18 § om godkännandet kommer 2027-07-01 eller senare; RCT:ns ansökan prövas helt enligt den nya lagen | Information, samtycke, minderåriga, återkallelse | primärtext finns i evidence; EXT tills en namngiven person verifierat (W-08) |
| GDPR artikel 4.7, 6.1 e, 6.3, 9.2 j, 13–15, 26, 28, 30, 32–35, 38.6, 39, 89.1 (SRC-LAW-02) | Personuppgiftsansvar, rättslig grund, information, tillgång, gemensamt ansvar, biträde, förteckning, säkerhet, incidenter, konsekvensbedömning, dataskyddsombudets roll | EXT — verifieras mot primärkälla |
| Dataskyddslagen (2018:218) 2 kap. 2 § 1 och 4 kap. 3 § (SRC-LAW-03) | Grund för artikel 6.1 e; åtgärder som rör deltagaren (Q-41) | konsoliderad text finns i evidence; EXT tills en namngiven person verifierat |
| OSL (2009:400) 24 kap. 8 § andra stycket med OSF (2009:641) 7 § (SRC-LAW-04) | Forskningssekretess | konsoliderad text finns i evidence; EXT tills en namngiven person verifierat |
| OSL 5 kap., 8 kap. 2 §, 10 kap. 2 a och 28 §§, 12 kap. 2 § (SRC-LAW-17); prop. 2022/23:97 | Registrering; sekretessgräns mellan verksamhetsgrenar; utlämnande vid utkontraktering; orosanmälan; uppgiftslämnande med den enskildes samtycke | konsoliderad text finns i evidence; EXT tills en namngiven person verifierat |
| Lag (2020:914) om tystnadsplikt vid utkontraktering av teknisk bearbetning eller lagring av uppgifter (SRC-LAW-18); prop. 2019/20:201 | Tystnadsplikt för den som deltar i tjänsteleverantörens verksamhet (4 §) | konsoliderad text finns i evidence; EXT tills en namngiven person verifierat |
| Tryckfrihetsförordningen (1949:105) 2 kap. (SRC-LAW-19) | Allmänna handlingar, begäran om utlämnande | konsoliderad text finns i evidence; EXT tills en namngiven person verifierat |
| Arkivlagen (1990:782) 3, 4, 6, 10 och 12 §§; arkivförordningen (1991:446) 6, 7, 8, 14, 16 a, 17 och 19 a §§ (SRC-LAW-05) | KI:s arkiv, gallring, arkivkontrollen, överföring och avhändande; Riksarkivet som arkivmyndighet | primärtext finns i evidence; EXT tills en namngiven person verifierat |
| Region Stockholms arkivregler: BG-plan Forskningsverksamhet 3.0 (i SRC-LAW-05), ARK 2026/112 (SRC-LAW-22), ARK 2026/92 (SRC-LAW-23) och RS 2019-0549 (SRC-LAW-24); reglementet för en regional nämnd eller styrelse (SRC-LAW-28) | Gäller inte: KI är forskningshuvudman (ägarens inriktning 2026-12-11). Raderna finns kvar i källregistret ifall en myndighet inom Region Stockholm ändå blir huvudman | primärtext finns i evidence (utom SRC-LAW-28); ej tillämpliga under KI |
| RA-FS 1999:1 (5–8 §§ och bilaga 1 B: KI bestämmer fristerna, handlingar med grundläggande uppgifter om syfte, metod och resultat undantas alltid från gallring, och ingen gallring verkställs innan bestående värde har prövats), RA-FS 2009:1 (1 kap. 9–10 §§, 3 kap. 1, 2 och 5 §§; ändrad genom RA-FS 2026:3 från 2027-02-01) och RA-FS 2009:2 (upphävs genom RA-FS 2026:2, beslutad 2026-11-09, och upphör att gälla 2027-02-01) (SRC-LAW-25) | Gallring av forskningshandlingar; format och bevarandestrategi före drift; avtal med biträdet | RA-FS-texterna finns i evidence (RA-FS 1999:1 och 2002:1 är bildskannade); EXT (W-14) |
| KI:s dokumenthanteringsplan v1.11, Dnr 1-1132/2024 (process 4.4 och raderna 2.6 och 2.7), med blanketten "Bevarande eller gallring av forskningsdata" och KI:s sidor om arkivering och diarieföring av forskningshandlingar (SRC-LAW-29) | Gallring och bevarande per handlingstyp, PI:s blankett, diarieföring, intyg om ansvarsfördelning, avveckling, förvaring | primärtext finns i evidence; EXT tills en namngiven person verifierat |
| KI:s riktlinjer för forskningsdokumentation och datahantering, Dnr 1-20/2021 (SRC-GUIDE-24) | KI:s ansvar för forskningsdata och avtal om ansvar vid samarbete (§3); registeranmälan (§4.1); godkända lagringssystem (§5, §6.2) | finns i evidence, även i svensk version; EXT |
| KI:s dataskyddspolicy (SRC-GUIDE-26); KI:s anvisningar för konsekvensbedömning avseende dataskydd, Dnr 1-282/2022, om information till den registrerade och om registeranmälan (SRC-GUIDE-27) | KI som personuppgiftsansvarig; registrator för begäranden; DPIA; information; registeranmälan | finns i evidence; EXT |
| KI:s informationssäkerhetspolicy, Dnr 1-227/2021, anvisningar om informationssäkerhet, Dnr 1-143/2025, och sidan "Lagra och dela filer" (SRC-GUIDE-28) | KI:s godkända lagringssystem (§5.1) | finns i evidence; EXT |
| 46elks villkor, integritetspolicy, dataskyddspolicy, GDPR-uttalande, vanliga frågor, SLA och API-dokumentation (SRC-GUIDE-29) | 46elks egen uppgift om sin roll, lagringstider och serverplats (§7) | finns i evidence; EXT |
| Kammarkollegiet, Särskilt personskadeskydd, villkor 2025 och sidor (SRC-GUIDE-30) | Försäkring för forskningspersoner (§3.3 p. 13) | finns i evidence; EXT (W-27) |
| Lag (2019:504) om ansvar för god forskningssed och prövning av oredlighet i forskning, 2 och 5 §§ (SRC-LAW-33) | Forskningshuvudmannens övergripande ansvar för god forskningssed | konsoliderad text finns i evidence; EXT |
| Förvaltningslagen (2017:900) 16 § (SRC-LAW-31) | Jäv hos KI; kommunallagen 6 kap. 28 § gäller inte KI (§6.2) | konsoliderad text finns i evidence; EXT |
| Högskolelagen (1992:1434) 1 kap. 2 § första stycket 2 (SRC-LAW-20); prop. 2017/18:298 s. 43, 47–49 och 54–55; hälso- och sjukvårdslagen (2017:30) 18 kap. 2 § (SRC-LAW-21), som åberopas bara om regionen blir personuppgiftsansvarig | Grund enligt artikel 6.3 | konsoliderad text finns i evidence; EXT tills en namngiven person verifierat |
| Patientdatalagen (2008:355) 3 kap. 1 § (SRC-LAW-07) | Journalplikt | konsoliderad text finns i evidence; EXT tills en namngiven person verifierat |
| HSLF-FS 2016:40 i lydelse enligt HSLF-FS 2025:57 (SRC-LAW-11) | Krav på vårdgivaren om JF-01 finner vård | EXT; konsoliderad kopia i evidence |
| SOU 2023:76 Vidareanvändning av hälsodata för vård och klinisk forskning, avsnitt 8.3.1 och 15.6 (SRC-GUIDE-12) | Sekretessgräns mellan vård och forskning | EXT — verifieras mot primärkälla |
| LOU (2016:1145) 1 kap. 5 § (SRC-LAW-15) | Upphandling av biträde och drift | konsoliderad text finns i evidence; EXT tills en namngiven person verifierat |
| Cybersäkerhetslagen (2025:1506); cybersäkerhetsförordningen (2025:1507) (SRC-LAW-13) | Leverantörskedjan och incidentrapportering | konsoliderad text finns i evidence; EXT tills en namngiven person verifierat; MCFFS 2026:8, 2026:11 och 2026:12 inte lästa (W-13) |
| Socialtjänstlagen (2025:400) 19 kap. 1 § i lydelse enligt lag (2025:1501) (SRC-LAW-16) | Orosanmälan för deltagare under 18 år | konsoliderad text finns i evidence; EXT tills en namngiven person verifierat |
| LEK (2022:482) 9 kap. 19–23, 27 och 31 §§ (SRC-LAW-12) | Trafikuppgifter hos 46elks | konsoliderad text finns i evidence; EXT tills en namngiven person verifierat |
| EPM:s vägledning (SRC-GUIDE-03) | Ändringsansökan, mognadsbedömning | EXT — verifieras mot primärkälla |
| EDPB Guidelines 1/2026 (SRC-GUIDE-09) | Fördelning av personuppgiftsansvar i forskning; finansiering gör inte i sig finansiären personuppgiftsansvarig (punkt 134) | EXT; remissutkast, ingen slutlig version (W-03) |
| EU-domstolens mål C-184/20, C-21/23 och C-474/24 (SRC-GUIDE-17) | Uppgifter före samtycke kan vara känsliga | EXT — verifieras mot primärkälla |
| Uppgiften om delat huvudmannaskap för Centrum för psykiatriforskning | Vem som kan vara forskningshuvudman | EXT — verifieras mot primärkälla; finns inte i källregistret |

## 14. Underskrifter

Underskriftsfälten fylls i endast av de namngivna personerna. Utvecklingsverktyget fyller aldrig i dem. KI:s rad som forskningshuvudman och personuppgiftsansvarig undertecknas av KI:s behöriga företrädare enligt KI:s delegationsordning (§3.3 p. 12).

| Roll | Organisation | Namn och befattning | Underskrift | Datum |
|---|---|---|---|---|
| Forskningshuvudman och personuppgiftsansvarig, alla delstudier | Karolinska Institutet (ägarens inriktning 2026-12-11) [ATT FYLLA I: P-01, P-02] | [ATT FYLLA I: P-35, behörig företrädare] | | |
| Ytterligare personuppgiftsansvarig, om KI utser en (§3.4) | [ATT FYLLA I: P-03] | [ATT FYLLA I: P-35, behörig företrädare] | | |
| PI | [ATT FYLLA I: P-04] | Martin Kraepelien | | |
| Operatör och personuppgiftsbiträde | Klara Psykiatri AB (antaget) [ATT FYLLA I: P-05] | [ATT FYLLA I: P-05, behörig firmatecknare] | | |
| Ägaren (utvecklaren) | [ATT FYLLA I: P-09] | [ATT FYLLA I: P-09] | | |
| Dataskyddsombud, konsulterat (ingen underskrift) | [ATT FYLLA I: P-27] | [ATT FYLLA I: P-27] | — | |

## Att fylla i / beslut som krävs

Kolumnen "Behövs senast" följer planens gates (§6) och §15. G0:s mål är 2027-01-31.

| ID | Vad som ska fyllas i eller beslutas | Källa | Beslutar | Behövs senast |
|---|---|---|---|---|
| P-01 | KI:s skriftliga bekräftelse som forskningshuvudman per delstudie (ägarens inriktning 2026-12-11): a) fokusgrupp, b) pilot, c) RCT | Q-02 | KI:s behöriga företrädare | G0, före den första studiehandlingen |
| P-02 | KI:s skriftliga bekräftelse som personuppgiftsansvarig per delstudie: a) fokusgrupp, b) pilot, c) RCT; om Region Stockholm som medelsförvaltare har någon roll i behandlingen (standard: nej) | Q-02 | KI:s behöriga företrädare | G0 |
| P-03 | Arrangemang enligt artikel 26, bara om KI utser ytterligare en personuppgiftsansvarig (innehåll enligt §3.4); standard: inget | Q-02 | KI:s behöriga företrädare | G0 |
| P-04 | PI:s anställning och huvudman (avgör i vars verksamhet forskningen utförs; Afas villkor punkt 6 kräver anställning hos medelsförvaltaren om inte Afa och medelsförvaltaren kommer överens om annat), och forskningshuvudmannens delegation till PI att underteckna RDR och ändringsbedömningar | Q-02 | Forskningshuvudmannen | G0 |
| P-05 | Biträdets juridiska namn och organisationsnummer; bekräftelse att biträdet är Klara Psykiatri AB | Q-03 | Klara Psykiatri och PUA | G0 |
| P-06 | Upphandlingsväg enligt LOU för biträde och drift | Q-03, Q-22; RDR-21 p. 5 | Den part som avtalar | G0 |
| P-07 | Klara Psykiatris namngivna förvaltare och skriftligt godkännande av TypeScript och PostgreSQL | ADR; RSK-16 | Klara Psykiatri | 2027-01-31 |
| P-08 | Om Klara Psykiatri får en vårdgivarroll i studien (klinikernas arbetsgivare, journalföring): hur rollerna hålls isär | Q-03, Q-08 | PUA, Klara Psykiatri, PI | G0 |
| P-09 | Ägarens namn och eventuellt bolag, rättsligt förhållande till Klara Psykiatri AB och avtalskedjan (vem undertecknar biträdesavtalet) | Q-21 | Ägaren, Klara Psykiatri, PUA | G0 |
| P-10 | Jävs- och intressedeklarationer (ägaren, Klara Psykiatri) | Q-21 | Respektive part; forskningshuvudmannen | G0 |
| P-11 | Äganderätt och licens till koden (evig licens med källkod, eventuellt EUPL-1.2) | Q-21 | Ägaren, Klara Psykiatri, forskningshuvudmannen | G0 |
| P-12 | Ägarens kapacitet och finansiering januari–juli 2027; finansiering av penetrationstester, tillgänglighetsgranskning och drift | Q-22 | PI, ägaren | G0 |
| P-13 | Driftleverantör; egen VM eller hanterad EU-tjänst; KI:s skriftliga godkännande av studiesystemet som lagring för forskningsdata, och vem hos KI som godkänner, eller drift hos KI eller på en plattform som KI anvisar (SRC-GUIDE-24 §6.2; SRC-GUIDE-28) | Q-04, Q-26; BL-40 | KI som PUA med PI, och biträdet | G0 |
| P-14 | Backupleverantör och låsperiod för Object Lock | Q-04, Q-17; RDR-21 p. 4 | PUA och biträdet | G3 |
| P-15 | 46elks roll, beslutad av KI:s behöriga företrädare med dataskyddsombudet konsulterat: (a) självständigt personuppgiftsansvarig som operatör, som 46elks själv anger, med en analys som omfattar kontohistoriken och lagrade inkommande SMS, eller (b) biträde under ett biträdesavtal som begärs från 46elks, direkt med KI eller via biträdet med vidareförda villkor (artikel 28.4) och KI:s förhandsgodkännande (artikel 28.2); vem som undertecknar avtalet; historikinställning; behandlingsplats; eventuell andra SMS-leverantör | Q-04, Q-22; BL-39; RDR-21 p. 2 och 8; JF-16; SRC-GUIDE-29 | KI:s behöriga företrädare och biträdet | G3 |
| P-16 | Om Idura används, och i så fall om journalsystemets Idura-konto kan återanvändas | Q-24; RDR-12 p. 6 | PUA och biträdet | Före användning |
| P-17 | Extern driftsövervakare: leverantör och bedömning av om den är underbiträde | Planen §7.8 | Biträdet; PUA | G3 |
| P-18 | Leverantör av e-postförmedlingen för driftlarm och SLA-notiser (finns i planens §7.8; bara antal och tidpunkter) | Planen §7.8, WP05; RDR-10 p. 3 | Biträdet; PUA | G0 (namngiven); G3 (i drift) |
| P-19 | Studieklinikernas arbetsgivare och den egenskap de agerar i | Q-08 | Forskningshuvudmannen, PI | G3 |
| P-20 | Rättsutlåtande om journalplikt, inklusive flerfaktorsautentisering om det är vård; vilken vårdgivare och vilket journalsystem som används för kliniska bedömningar och remisser | Q-08; RDR-11 | Forskningshuvudmannen | Beställs G0; svar före G2 |
| P-21 | Rättsutlåtanden om sekretess vid utkontraktering för fyra mottagare (driftleverantör, backupleverantör, 46elks, biträdets driftuppdrag inklusive personal och ägaren med dekrypterande åtkomst), om vem som får köra dekrypterande kommandon, om uppgiftslämnande vid hänvisning (inklusive frågan om företagshälsovård), om orosanmälan, om radering av allmänna handlingar i studiesystemet, om registrering och om dataskyddslagen 4 kap. 3 §; ägare av rutinen för orosanmälan | Planen G0; RDR-10 p. 5; RDR-15 p. 5; RDR-21 p. 3; Q-09, Q-38, Q-41; JF-02, JF-03, JF-04, JF-06, JF-18, JF-23 | Forskningshuvudmannen | Beställs G0 (för sekretess vid utkontraktering ett preliminärt svar vid G0); svar före G3 |
| P-22 | Personer i rollerna datahanterare, forskningskoordinator, studiekliniker, randomiseringsansvarig och oberoende statistiker; om en monitor behövs | Q-11; planen §3 | PI | Roller före G3; statistiker före G4 |
| P-23 | Namngivna produktionsoperatörer och ersättare 2027–2029, inklusive somrar; vem som har produktionsåtkomst; vem som godkänner återläsningsövningar; mottagare av revisionsverifieringen; granskare för logguppföljning | Q-23; REQ-OPS-009 | Biträdet; PUA | G0 (principer), G3 (namn) |
| P-24 | Företrädesordning mellan detta PM och undertecknade avtal | §1 | Undertecknarna | G0 |
| P-25 | KI:s lagringsplats och mottagarnyckel för exporter, i lagring som KI har godkänt; säker kanal och den lagring hos KI som tar emot arkivpaketet; arkivformat enligt KI:s bevarandestrategi (KI:s dokumenthanteringsplan v1.11; Riksarkivets föreskrifter) | Q-17, Q-39; RDR-18 | KI som PUA; KI:s arkivansvarig för format och mottagande lagring | Lagring G3; format för pilotens typer G3, slutligt G4; mottagande lagring G4 |
| P-26 | KI:s gallringsbeslut: raderna i KI:s dokumenthanteringsplan enligt RDR-18 p. 11, PI:s undertecknade KI-blankett "Bevarande eller gallring av forskningsdata" när projektet är avslutat, och särskilda gallringsbeslut för typer som ingen rad täcker; ingen gallringsframställan | Q-17, Q-40; RDR-18 p. 7 och 11 | KI:s arkivansvarig; PI för blanketten | G3 (personer som aldrig deltar); G4 (övrigt); G7 (blanketten) |
| P-27 | Dataskyddsombudets namn och datum för konsultation | RC-18 | PUA | G0 |
| P-28 | Format för rapportering till finansiären (endast aggregat, n < 5 undertrycks) | Q-20 | PI | G4 |
| P-29 | Vem som registrerar och innehar de neutrala domänerna och 46elks-numret, och för hur länge efter 2030 | Q-24; RDR-21 p. 10 | PUA eller biträdet | G0 |
| P-30 | Bedömning av leverantörskedjan enligt cybersäkerhetslagen före valet av leverantörer, och krav som förs vidare i biträdesavtalet | Q-27; RDR-21 p. 9 | PUA | G0 (leverantörskedjan); G3 (bilagan) |
| P-31 | Om piloten och RCT:n får olika personuppgiftsansvariga: val av metod för att utesluta pilotdeltagare från RCT:n, (a) egen uppgift i screeningsamtalet eller (b) ja/nej-fråga till pilotinstansen under ett skriftligt arrangemang, och i fall (b) rättslig grund och reglering mellan parterna | RDR-21 p. 11; REQ-ENR-006; Q-02; JF-15 | PUA (båda) | G2 |
| P-32 | Om Afa Försäkring ska informeras om att studien körs i ett nytt system som återanvänder journalsystems komponenter | Q-25; RDR-22 p. 3 | PI | G2 |
| P-33 | Om ansökan med projektgruppens namn och budget får finnas i kodförrådet och behandlas i utvecklingsmiljön | Planen §3 (implementerare) | PI och ägaren | G0 |
| P-34 | Ersättarschema för kliniker, tidsgränser för granskning och eskalering | Q-13; REQ-SAF-009 | PI | G3 |
| P-35 | KI:s behöriga företrädare enligt KI:s delegationsordning, och referens till delegationen, för underskrift av detta PM, av RDR-11, RDR-15, RDR-18 och RDR-21, av de särskilda gallringsbeslut som KI:s rutin lägger hos PUA och av svaren i arkivkontrollen | RDR:ernas godkännandetabell; Q-02; JF-15 | KI | G0 |
| P-36 | KI:s arkivansvarig (roll och kontaktväg) | §3.1, §3.6; OD-9 | KI | G0 |
| P-37 | KI:s motsvarighet till arkivredogörare, om KI har en sådan roll (frivilligt) | §3.1 | KI | G0 |
| P-38 | Bekräftelse att Riksarkivet är arkivmyndighet och att studiehandlingarna ingår i KI:s arkiv (arkivförordningen 8 §; arkivlagen 3 och 4 §§) | §3.1 | KI:s arkivansvarig | G0 |
| P-39 | Utfärdare av studiesystemets avsiktsförklaring (`intended-purpose-statement.md`) | §3.1; planen §3; GB-33 | Forskningshuvudman, PUA, Klara Psykiatri, ägaren | G0 |
| P-40 | Utgår (ägarens inriktning 2026-12-11): fältet gällde en nämnd eller styrelse inom Region Stockholm som personuppgiftsansvarig och dess reglemente (SRC-LAW-28) | — | — | — |
| P-41 | Utgår (ägarens inriktning 2026-12-11; OD-2, OD-3): samrådet med Regionarkivet begärs inte | — | — | — |
| P-42 | Vem som bekräftar poster i registret för designunderlag per regelverk, med delegationsreferens | §3.3 p. 12; G0-underlaget PU-13, GB-41 | PUA | G0 |
| P-43 | Om KI kräver sitt intyg om ansvarsfördelning, eller ett annat skriftligt avtal om ansvaret för forskningsdata, med Region Stockholm som medelsförvaltare; vem som betalar och avtalar med Klara Psykiatri och driften; om Afa ska informeras; rekommenderad standard: KI undertecknar biträdesavtalet, PI ordnar betalningen genom medelsförvaltaren, och biträdet tecknar avtalet med 46elks om inte KI tecknar själv (JF-15) | §3.1; SRC-GUIDE-24 §3; SRC-LAW-29; Q-03, Q-22, Q-25; JF-13, JF-15 | KI:s behöriga företrädare med PI; KI:s arkivansvarig konsulteras | G0 (Afa: G2) |

Följande måste också vara verifierat innan PM:et kan undertecknas vid G0: alla EXT-källor i §13 som PM:et vilar på (REQ-DOC-005; WP19-T01).

## Versionshistorik

| Datum | Version | Ändring |
|---|---|---|
| 2026-12-10 | 0.1 | Första utkast till G0-PM om roller, ansvar och dataflöden, efter ägarens beslut om ett separat studiesystem (ADR 2026-12-10). |
| 2026-12-10 | 0.1 | Granskning mot RDR v0.3, planen och källregistret: separata instanser delar inga nycklar (RDR-21 p. 11); akut risk bedöms efter samtycke (RDR-10, RDR-12); koder för uppgiftslämnande och företagshälsovård enligt RDR-10 p. 5; sekretess vid utkontraktering enligt OSL 10 kap. 2 a § med förbehåll för dekrypterande kommandon (RDR-21 p. 3); 46elks-avtal enligt RDR-21 p. 2; ingen separat randomiseringsnyckel (RDR-14); ingen fältkrypterad dump i arkivpaketet (RDR-18 p. 8); PUA:s företrädare enligt delegationsordningen (P-35); källhänvisningar SRC-LAW-13, -15…-19; RDR-22-formuleringar om länkar, pseudonymitet och journalsystems komponenter. |
| 2026-12-10 | 0.2 | Anpassat till planen v0.5: arkivansvar enligt BG-plan Forskningsverksamhet 3.0 med arkivansvarig och arkivredogörare (P-36–P-38) och nytt §3.6 om samråd, registrering, utlån och förvaring; prövningen enligt OSL 10 kap. 2 a § och åtskilda roller för Klara Psykiatri; en rad per personuppgiftsansvarig med grund enligt artikel 6.3, nämnd och reglemente (P-40), utfärdaren av avsiktsförklaringen (P-39); ägarens inriktning om åldersspannet och deltagare som fyller 18; krav på vårdgivaren om JF-01 finner vård; arkivformat enligt ARK 2026/92 utan JSON; leverantörskedjan enligt cybersäkerhetslagen och incidentfrist högst 8 timmar; e-postförmedling för larm; rollerna registrator, arkivansvarig och arkivredogörare; källtabellen med nya SRC-ID:n. Samma term som i övriga G0-utkast: "avsiktsförklaring" för `intended-purpose-statement.md`. |
| 2026-12-10 | 0.3 | Källkontroll mot primärtexterna (omgång 4; `../verification/source-verification-checklist.md`): definitionen av forskningshuvudman citerad ur etikprövningslagen 2 §; etikgodkännandet registreras vid sidan av uppgiften enligt art. 6.3 (prop. 2017/18:298 s. 54–55); Afa och EDPB punkt 134 som planens bedömning; OSL 10 kap. 2 a § med olämplighetsledet och tystnadsplikten i lag (2020:914) 4 §; flerfaktorsautentisering i stället för stark autentisering (HSLF-FS 2025:57); alternativ A och CONSORT-C/SPIRIT-C (0–19 år); RA-FS 2009:2 upphävd från 2027-02-01; källtabellen uppdaterad. Inget fält för underskrift eller verifiering ifyllt |
| 2026-12-10 | 0.4 | Arkivpaketets innehåll i F6 kompletterat med incident- och avbrottsloggen (REQ-OPS-014; RDR-18 p. 8), i linje med kontrollen av CONSORT-EHEALTH. Inget fält för underskrift eller verifiering ifyllt |
| 2026-12-10 | 0.5 | §3.3 p. 12: bekräftelse av poster i registret för designunderlag per regelverk, med delegationsreferens (P-42), enligt `../regulatory/design-basis-method.md` §6. |
| 2026-12-11 | 0.6 | KI-ombasering efter ägarens inriktning 2026-12-11 ("Karolinska Institutet is forskningshuvudman"; KI bekräftar vid G0, Q-02) och källorna som lades in 2026-12-11. KI som forskningshuvudman och personuppgiftsansvarig för varje delstudie, med fält att fylla i för KI:s bekräftelse (P-01, P-02); Region Stockholm, Centrum för psykiatriforskning, kvar som medelsförvaltare, med de öppna frågorna om betalning, avtal, intyg om ansvarsfördelning och information till Afa (§3.1, P-43). §2: raderna forskningshuvudman, PUA, medelsförvaltare, arkivansvarig och registrator. §3.1: arkivansvar enligt arkivlagen 3–4 §§ och KI:s dokumenthanteringsplan v1.11; BG-plan och reglemente strukna; Riksarkivet är arkivmyndighet. §3.2 tabellen. §3.3 p. 3–10 och 12, ny p. 13 om försäkring. §3.4 bara om KI utser ytterligare en PUA; §3.5 en instans. §3.6 omskriven till "Arkiv under KI": arkivkontrollen (OD-9), gallring med PI:s blankett och särskilda gallringsbeslut, registrering hos KI:s registrator, biträdets lagring, avveckling (2.6, 2.7.1), förvaring i ett steg (Q-39). §4 PI:s KI-uppgifter. §5.1 lagring som KI har godkänt; §5.2 format enligt KI. §7: 46elks roll är en fråga för KI:s behöriga företrädare (SRC-GUIDE-29), och skydden kvarstår. §9, §10, §11.2 F6, §11.3, §13 (SRC-LAW-29, -31, -33 och SRC-GUIDE-24, -26…-30; Region Stockholms regler ej tillämpliga), §14. Fälten P-01–P-03, P-06, P-13, P-15, P-21, P-25, P-26, P-35–P-38 ändrade, P-40 och P-41 utgår, P-43 nytt. Inget fält för underskrift, godkännande eller verifiering ifyllt. |
| 2026-12-11 | 0.7 | Granskning av KI-ombaseringen. §3.1: medelsförvaltarens åtaganden enligt Afas villkor (punkt 4 a, c, e och 6; SRC-APP-29); rekommenderad standard för avtalen (JF-15); PI:s anställning avgör i vars verksamhet forskningen utförs, och studiehandlingarna behandlas som KI:s allmänna handlingar under den förutsättningen; dokumenthanteringsplanens utgångspunkt ordagrannare. §3.3 p. 13: rekommenderad samlingsförsäkring och vad SPS täcker. §3.6: arkivlagen 15 §. §5.1: KI:s regler om godkända system och sidan "Lagra och dela filer" som beskrivning av vanliga lagringsformer. §7: sex månader som värsta fall tills brev A är besvarat; att förfrågan 2026-03-09 skickades är inte verifierat; 46elks biträdesavtal på begäran med sitt villkor; rekommenderad standard för vem som tecknar med 46elks. P-04 och P-43 kompletterade. Inget fält för underskrift, godkännande eller verifiering ifyllt. |
