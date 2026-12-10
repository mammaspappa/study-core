# Frågor till PI – underlag för ett möte (2026-12-10, andra upplagan)

Bladet gäller studiesystemet för Afa Dnr 20260248 och ersätter första upplagan (`stages/2-synthesis-before-rule/`). Här finns bara de frågor som återstår efter båda analysomgångarna i report.md:

- den första omgången lutade sig mot befintlig praxis;
- den andra tillämpade ägarens inriktning att välja den strängare tolkningen när konsekvenserna för utformningen är små, och metoden i `docs/regulatory/design-basis-method.md`.

**Så används bladet.** Varje fråga har ett rekommenderat svar, formulerat så att **ja** stänger den. Svara annars med en mening. Inget är beslutat förrän det har protokollförts av den som svarar. Tystnad räknas inte som svar eller bekräftelse.

**Registret för designunderlag.** Varje ”ja” till ett antagande och varje antagande i de två sista avsnitten blir en post i registret för designunderlag (`docs/regulatory/design-basis-register.md`).

- Ägaren beslutar bara att bygga posten i utveckling och CI.
- Innan något tas i bruk i produktion bekräftar den roll som svarar för regelverket posten:
  - behörig företrädare för dataskydd, sekretess och övriga regelverk;
  - arkivansvarig för arkivfrågor;
  - registrator för registrering;
  - PI för forskningshuvudmannen, för etikgodkännandets omfattning och planens Q-frågor;
  - utfärdaren av avsiktsförklaringen tillsammans med PI, för MDR.
- Dataskyddsombudet ger råd men bekräftar inte.
- Bekräftelsen görs gärna samlat per registerversion vid en grind (G0, G2, G3, G4). Undantaget är poster vars sista tidpunkt kommer före nästa grind.
- Tystnad räknas inte som bekräftelse.

## A. PI, för forskningshuvudmannen

1. **Ålder (Q-09):** 16–25 år. 16–17-åringar samtycker själva efter en mognadsbedömning i samtalet, och vårdnadshavare kontaktas inte. *Rek: ja.*
2. **Huvudman (Q-02):** Tar du frågan genom KI:s och Regionens gemensamma rutin (compliance@ki.se, SLSO:s forskningsstöd) första veckan i januari? Fyra svar protokollförs:
   - forskningshuvudmän per ansökan;
   - personuppgiftsansvarig per delstudie;
   - arkivansvarig myndighet;
   - utfärdare av avsiktsförklaringen.

   Att Afa inte är personuppgiftsansvarig bekräftas när anslagsvillkoren finns i akten. *Rek: ja. En personuppgiftsansvarig, en huvudman som rekryterar (5 000 kr per ansökan), arkivklausulen signeras i januari, och den sökande huvudmannen utfärdar avsiktsförklaringen tillsammans med dig.*
3. **Kostnader (Q-22):** Gör du och Klara före G0 en ensidig tabell (post, kSEK, betalare, grind)? Den ska täcka:
   - utveckling, drift och backup;
   - ett externt penetrationstest;
   - tillgänglighetsgranskning, juristtid, arkiv och försäkring;
   - annonser;
   - det som den strängare tolkningen lägger till: cirka 25–32 utvecklardagar, testsimkort (cirka 300 kr) och verktyg för PDF/A och webbarkivering.

   *Rek: ja.*
4. **Kliniker (Q-08):** Arbetar studieklinikerna på huvudmannens uppdrag med enbart studiekonton, oavsett arbetsgivare? Ange också:
   - vem som anställer dem;
   - vilka som skickar återkoppling (namn, legitimation);
   - vem som ringer de 300–400 samtalen;
   - vem som är datahanterare och andra person när rekryteringen öppnas.

   *Rek: ja.*
5. **Tidigare praxis (JF-01, MDR):**
   - Har huvudmannen haft forskning där kliniker skickat meddelanden till deltagare utan att det räknats som vård?
   - Vad skrev gruppen om medicintekniska produkter i tidigare ansökningar (NCT04771234, NCT05826002)?
   - Valdes kategorierna på ansökans s. 2 ur Afas fasta listor?

   *Svar: ja eller nej, med diarienummer.*
6. **Behörighet (Q-07):** Gränsvärden enligt protokollet. Systemet räknar inte ut någon summa. Granskaren summerar för hand från kodboken utan att spara anteckningar utanför systemet, och en andra delegerad person kontrollerar fall nära gränsen. En delegerad kliniker bedömer akut risk och ringer vid behov. *Rek: ja.*
7. **Primärt utfall (Q-05):** Ett formulär om återhämtningsbeteende i båda armarna. De dagliga registreringarna blir processmått, och avvikelsen får en rad i avvikelsetabellen. *Rek: ja.*
8. **Sömnråd (Q-29):** Inga individuella sömnfönster, tider i säng eller sänggåendetider i återkopplingen. Frasbanken fryses som granskat innehåll, och du gör ett stickprov varje månad. *Rek: ja.*
9. **Avsluta (Q-30):** Ingen STOPP- eller PAUS-rad i varje sms. STOPP fungerar alltid och anges i välkomst-sms:et, i texterna och på varje sida, där man väljer ”pausa” eller ”avsluta”. *Rek: ja (alternativ: STOPP och PAUS i samma sms-del).*
10. **Påminnelser (RDR-09):** Två påminnelser per mättillfälle till alla i båda armarna, oavsett svar (alternativ B), i stället för nya utskick bara till dem som inte svarat (alternativ A). *Rek: B. Den behöriga företrädaren beslutar då också att utskick till dem som redan svarat är förenligt med uppgiftsminimering (fråga 33).*
11. **Annonser (Q-16):** Körs de betalda annonser som ansökan lovar (s. 6), och med vilka pengar? *Rek: ja, bara till 18–25 år, styrda på ålder och ort enligt en egen checklista. Beslut senast 2027-11-01. Om nej: en avvikelse som meddelas Afa.*
12. **Registrering (Q-18):** Pilot och RCT registreras på ClinicalTrials.gov, piloten före första samtycket. Inga öppna individdata. *Rek: ja (du och PUA).*
13. **Identifiering vid samtycke (Q-10):** Samtal och sms-länk, ingen BankID. Etikprövningsmyndigheten prövar metoden. *Rek: ja.*
14. **Projektavslut (Q-40 a):** 2030-01-01 är startpunkt för gallringsfristen. Myndigheten bekräftar definitionen i arkivplanen vid G4. *Rek: ja (du och PUA).*
15. **Anteckning efter säkerhetssamtal (RDR-11, JF-01 c):** Anteckningen förs i arbetsgivarens journal om klinikern agerar som vårdgivarens personal. Annars förs en kort anteckning i en säkerhetsakt hos huvudmannen, utanför systemet. *Rek: ja. Beslut före G3.*
16. **GCP och monitor:** Huvudmannens rutiner kräver inte GCP eller extern monitor för en studie utan läkemedel, och du håller studiepärmen. *Rek: ja.*
17. **Kopia av samtycket (REQ-CON-005):** Avslutningssidan visar en bekräftelse men ingen nedladdningsbar kopia av deltagarens samtycke. Etikprövningsmyndigheten ställer inget krav på format. *Rek: ja. Den behöriga företrädaren bekräftar också, eftersom svaret vilar på mildare praxis.*
18. **Standardval:** Ja till alla följande?
    - Kvittens och STOPP-bekräftelse med krisnummer skickas direkt, även utanför sändfönstret (RDR-04).
    - Piloten har bara T0 och T1. Ankaret för T2–T4 fastställs senast 2027-10-01 (Q-12).
    - Ingen DMC. Du granskar skador varje vecka (Q-13).
    - Inga incitament. Användbarhet undersöks via intervjuer. Ingen biverkningsenkät (Q-31, Q-32).
    - Svenska är ett behörighetskrav, med motivering i protokollet.
    - Armkoderna lämnas till statistikern vid T1-låsningen (Q-34).
    - Fokusgruppen får en egen ansökan (Q-01).
    - Crossover: ett uppskov till ett datum med tak. Avslut sker bara genom klinikerns beslut.
    - Födelseårskontroll i RCT:n från G4 (Q-10, RSK-18).
    - Ingen jour på kvällstid. En morgonkontroll varje dag och ett larm. Missade utskick blir avvikelser (Q-23).
    - Checklistveckorna granskas vid varje återkopplingstillfälle, utan särskild veckomarkering.
    - Pilottexten nämner att telefonnumret kontrolleras i hashad form vid senare rekrytering.
    - Bris 116 111 läggs till i ungdomstexten.

    *Rek: ja till alla.*
19. **Fakta:**
    - (a) Intyg Klara som pdf.
    - (b) Vem tar fram randomiseringslistan, och var är statistikern och listframtagaren anställda (Q-11, JF-22)?
    - (c) Krisnumren 112, 1177 och 90101 har kontrollerats på varje tjänsts egen sida.
    - (d) Sommartakt och eventuell julipaus, senast 2027-10-01 (Q-35).
    - (e) Vem verifierar de källor som signerade dokument, deltagartexter och registerposter vilar på? Bland dem finns etikprövningslagen 18 § i båda lydelserna, SoL 19 kap. 1 §, OSL 10 kap. 27–28 §§ och 40 kap. 7 g § samt brottsbalken 24 kap. 4 §.
    - (f) Budgetrad för annonser, och om studien behöver en andel 16–17-åringar (frågan går till statistikern).
    - (g) Ägarens relation till Klara och jävsdeklarationerna. Ska systembeskrivningen därefter nämna relationen?
20. **Afa (brev E, JF-13):** Skickar du brev E i januari, med hela avvikelsetabellen och meningen om AI-stödd utveckling bifogade? Brevet frågar också om:
    - omfördelning;
    - slutrapportens datum och form;
    - förlängning;
    - resultatredovisning;
    - vem som företräder mottagaren.

    *Rek: ja.*

## B. Forskningshuvudmannens behöriga företrädare (med dataskyddsombudet rådfrågat), jurister, registrator och stödfunktioner

21. **Mallar och incidentfrist:** Vi använder era mallar för PUB-avtal, DPIA, registerförteckning, forskningspersonsinformation och datahanteringsplan. Biträdet underrättar er inom en timme från att en namngiven operatör misstänker en incident, och skriftligt inom 8 timmar eller kortare om ert PUB-avtal säger det. Ett avbrott över en timme räknas som en incident. Vilken frist anger ert PUB-avtal? *Rek: ja.*
22. **Vård eller forskning (JF-01) och rättsutlåtanden:** Personalsidans krav i HSLF-FS 2016:40 4 kap. 2–3 och 9–10 §§ byggs in oavsett svar. Frågan gäller därför bara deltagarsidan:
    - Är återkoppling och granskning hälso- och sjukvård?
    - Krävs inloggning med flerfaktorsautentisering?
    - Ska något journalföras, och vem är vårdgivare?

    Svara skriftligt före början av mars 2027. Beställer ni något rättsutlåtande? *Rek: bara om JF-01:s kärna, och bara om er juridiska funktion avböjer eller svarar ”vård”. De övriga JF-frågorna lämnar beställningen när deras registerposter bekräftats.*
23. **Ändamål (JF-23, Q-41):** Kopiera formuleringen från era egna internetbehandlingsstudier. Finns ingen, används ”genomförande av insatsen” och ”deltagarsäkerhet” som egna ändamål, med grund i art. 6.1 e och 9.2 g (dataskyddslagen 3 kap. 3 § första stycket 3). Har skyldigheten att göra orosanmälan företräde genom dataskyddslagen 1 kap. 6 §? *Rek: ja till båda. Beslutas tillsammans med fråga 22.*
24. **Orosanmälan (JF-04):** Vilka i studiepersonalen omfattas av anmälningsplikten i SoL 19 kap. 1 §, och bryter plikten forskningssekretessen även för uppgifter som bara finns i forskningsdata? *Rek: Region/SLSO: alla (p. 1); KI: er egen bedömning enligt p. 21. Skriftligt svar före G3.*
25. **Utkontraktering (JF-02):** Er bedömning enligt OSL 10 kap. 2 a § skrivs som ett avsnitt i DPIA:n, med eSams checklista. Driften och biträdets personal omfattas, och backupleverantören ser bara krypterade data. För 46elks gäller 10 kap. 2 a §, med 10 kap. 2 § som alternativ. Ni anger vem som får köra de kommandon som dekrypterar uppgifter. *Rek: ja.*
26. **Företrädare och delegation (JF-15 c):**
    - Vem undertecknar i Ethix, PUB-avtal, DPIA och gallringsbeslut, och enligt vilken delegation?
    - Får PI bedöma om en ändringsansökan behövs, enligt en protokollförd delegation?
    - Vilken författning anger er forskningsuppgift (art. 6.3)?
    - Godtar ni avsiktsförklaringen och MDR-promemorian genom en mening ovanför underskriften i Ethix, med båda kontrollsummorna?

    *Rek: samma behöriga företrädare som för etikansökningar; ja till resten.*
27. **Radering, register och upphandling:**
    - En begäran om radering diarieförs, och ni beslutar i varje fall. Radering sker bara med både ert beslut och ett gallringsbeslut, genom överskrivning.
    - Registrator (Q-38): projektet är ett ärende, och systemets liggare är registret. Alla handlingstyper registreras, utan undantag för handlingar av ringa betydelse. Ett sms anses inkommet när det når leverantören. Det offentliga utdraget röjer inte deltagande.
    - LOU: om Klara inte får någon ersättning av något slag (pengar, kostnader som går via Klara eller rättigheter) finns inget kontrakt. Finns någon ersättning sker en direktupphandling.

    *Rek: ja.*
28. **Försäkring (JF-11):** Patientförsäkringen förutsätts inte gälla. Omfattas forskningspersoner som inte är patienter, även 16–17-åringar som deltar på distans? Täcker skyddet återkoppling, säkerhetskontakt och hänvisning, i båda delstudierna? *Skriftligt svar krävs; tystnad räcker inte.*
29. **Säkerhet och tillgänglighet:**
    - Krävs hanterade enheter för personalens inloggning?
    - Var lagras dekrypterade exporter?
    - Vilken länk har ert formulär för tillgänglighetsbrister, och vilket är myndighetens exakta namn?
    - Godtas egen granskning?

    *Rek: ingen IP-spärr; exporter i er forskningslagring; ja till egen granskning.*
30. **Säkerhetskopior (Q-17 a):** Låsperioden är 90 dagar i compliance-läge. Radering och gallring får verkan när låset löper ut, och varje återställning tillämpar förstörelseregistret igen. *Rek: ja.*
31. **Verkställande av gallring (Q-17 e):** Operatören verkställer inom fem arbetsdagar efter ett beslut som två personer godkänt. Resultatet visas för er i systemet, och avvikelsen från ARK 2026/112 regel 6 anges i samrådet. *Rek: ja.*
32. **Nycklar (Q-26):** Ingen extern nyckeltjänst (KMS/HSM). Att nycklarna finns på samma värd som data anges som en begränsning i DPIA:n. Backupnyckeln förvaras utanför värden. *Rek: ja.*
33. **Påminnelser till dem som svarat (om PI väljer B i fråga 10):** Är utskicken förenliga med uppgiftsminimering? *Rek: ja.*
34. **Telefonnummer före T1 (RSK-18):** Numret kontrolleras inte före T1, om 46elks bekräftar att ett nummer inte delas ut igen förrän efter en längre tid än glappet mellan kontakterna. *Rek: ja.*
35. **E-legitimation (MCFFS 2026:11 4 kap. 18 §):** Deltagarna loggar in med personliga länkar, utan e-legitimation. Behovsbedömningen står i systembeskrivningen. *Rek: ja.*
36. **46elks (JF-16):**
    - 46elks är biträde för all behandling i studien och personuppgiftsansvarig bara för trafikuppgifter enligt LEK.
    - Undertecknar 46elks inte villkor enligt art. 28 byts leverantör, helst till er egen tjänst. Att låta 46elks vara enbart operatör kräver ert uttryckliga beslut, eftersom det vilar på en mildare tolkning.
    - Metadata om utgående sms sparas hos 46elks i 14 dagar.
    - Inkommande sms raderas hos 46elks efter lagring, när arkivgrunden är beslutad.

    *Rek: ja.*
37. **Nummer och domän (Q-24):** Klara registrerar studiens nummer och domän och behåller dem i minst fem år. Sms som kommer in efter avslutet tas med i gallringsframställan vid G4. *Rek: ja.*
38. **Tillgänglighet vid G3 (WCAG 3.3.4 och 2.2.1):** Formulären behåller sitt flöde, och tillgänglighetsredogörelsen anger att personalen rättar svar. Länkar som gäller kortare tid än 20 timmar anges i redogörelsen. *Rek: ja.*
39. **Personaluppgifter i projektets dokument:** Nya dokument anger roller i stället för namn. Ska de namn som redan finns i kodförrådet, och som GitHub och AI-verktyget behandlar, tas upp i registerförteckningen? *Rek: ja.*
40. **Om annonser körs (JF-10):** Delar ni personuppgiftsansvaret med annonsplattformen när målgruppen väljs, och godtar ni plattformens tillägg om gemensamt ansvar? Informationstexten anger att plattformen ser klicket; PI och Etikprövningsmyndigheten godkänner texten.

## C. Arkiv (om Regionens arkivregler gäller): arkivansvarig, Regionarkivet via samråd

41. **Tillämplighet:** Gäller Regionarkivets regler om en myndighet inom Region Stockholm bara deltar eller förvaltar medel? *Rek: ja, tills ni skriftligen svarar nej.*
42. **Ledtid (Q-37):** Hur lång tid tar samrådet? Produktionen har inga personalkonton eller andra handlingar före tillstyrkan. *Ring redan i december.*
43. **Utlån (JF-17):** Är biträdets drift teknisk lagring för myndighetens räkning och inte utlån enligt RS 2019-0549 §2.8–2.9? Vi redovisar båda läsningarna. *Rek: ja (teknisk lagring).*
44. **Samtycken (SQ-05, JF-21 d):** Vi planerar en PDF/A per deltagare när samtycket lämnas, och posten i systemet är originalet. Räcker det att skapa dokumentet vid exporten? Räcker postens id och kedjans ankare som bevis, utan avancerad underskrift? *Rek: dokumentet skapas vid samtycket; ja till att kedjan och ankarna räcker.*
45. **Format (SQ-02, SQ-03):** CSV med lodstreck som avgränsare och UTF-8-text. Koderna anges i klartext, med kodbok. Leveransspecifikationen bifogas. *Rek: ja.*
46. **Första gallringsframställan:**
    - Raderna A, B, C, F, G, J och L lämnas nu, eftersom J och L verkar redan under studien.
    - Rad H behåller säkerhetskopiorna.
    - Rad G gäller tekniska loggar i 12 månader, längre medan en incident utreds.
    - Personer som avböjer (SQ-19): ska de bevaras som en kodad post per person under Samtycken, eller räcker kodade räkningar?

    *Rek: ja till raderna; för avböjda räcker kodade räkningar, Etikprövningsmyndighetens linje. Svara nej om arkivreglerna kräver en post per person.*
47. **Projektdokument (rad 28):** Plan, matris och playbook räknas som projektplaner. Avgör om grindöversikterna, kontrollistan och underlaget för registret för designunderlag är arbetsmaterial eller rapporter. *Rek: ja till projektplaner; resten som rapporter som bevaras.*
48. **Vid G4:** Följande tas upp i avvecklingssamrådet:
    - radering efter överlämnande (JF-19 e);
    - definitionen av projektavslut (SQ-17);
    - identitetsuppgifter i bevarat material (SQ-18);
    - pilotens arkivering (SQ-12);
    - förvaringen av arkivpaketet (Q-39).

## D. Klara Psykiatri

49. **Drift:**
    - Vilken VPS-leverantör används (PUB-avtal, ISO 27001)?
    - Säkerhetskopiorna läggs hos en annan leverantör i ett svenskt datacenter, som skriftligen bekräftar Object Lock i compliance-läge.
    - Vem är drifttekniker och ersättare? Minst en av dem är inte ägaren, och ingen av dem har en roll i studien eller vården.
    - Bekräftar förvaltaren skriftligen senast 2027-01-31?

    *Rek: ja.*
50. **46elks och ersättning:** Vilka villkor gäller ert 46elks-konto? Fakturerar Klara huvudmannen något, även kostnader som går vidare? *Rek: brev A skickas från Klara; ingen ersättning av något slag.*

**Skickas utan möte:**
- **Brev A till 46elks**, svar senast 2027-01-15. Det frågar om:
  - biträdesvillkor enligt art. 28;
  - radering av inkommande sms via API eller kontrollpanel, och hur snabbt;
  - nummerportering, pris och incidentfrist;
  - om historikens lagringstid kan ställas in;
  - loggar per användare;
  - ankomsttid i mottagningsanropet;
  - spärr av inkommande sms efter avslut;
  - hur en blockering syns i leveransrapporten;
  - hur länge ett nummer vilar innan det delas ut igen.
- **En fråga till KI IT** om SMS Connect kan användas för studien.

## Antaganden enligt strängare tolkning

Var och en blir en post i registret med grunden ”strängare tolkning vald genom utformningen”. Den roll som anges bekräftar posten före produktion. Vill ni ha mindre, skrivs en ny post som ersätter den gamla.

**Behörig företrädare (dataskydd, sekretess, säkerhet, upphandling):**
- Personaluppgifter i systemet redovisas i registerförteckningen, i biträdets förteckning och i DPIA:n, och personalen får information enligt art. 13.
- Biträdesbilagan kräver åtkomst bara från Sverige eller EU och undertecknade tystnadsförbindelser. Sekretessbedömningen görs om när operatörerna byts.
- Ingen med produktionsåtkomst har en roll i studien eller vården. Ett test kontrollerar det.
- Biträdet lämnar utdrag för en begäran enligt TF eller OSL inom en arbetsdag.
- Akuta åtgärder grundas bara på undantaget för vitalt intresse. Rådet att kontakta företagshälsovården räknas som en åtgärd.
- Varje uppgiftslämnande dokumenteras med en fast uppgiftsmängd per grund.
- Telefonnumret visas bara efter en loggad visningsåtgärd.
- Systemet byggs enligt hela MCFFS 2026:11 4 kap., med de allmänna råden, som om det vore samhällskritiskt.
- Varje allmänt råd i 4 kap. 1–4 §§ tas in i biträdesbilagan och i bedömningen av leverantörskedjan.
- Säkerhetskopior lagras i ett svenskt datacenter hos en andra leverantör.
- 46elks loggar per användare granskas varje kvartal.
- Den första återställningsövningen med verkliga data görs inom 30 dagar efter den första posten.
- Varje produktionsvärd har filintegritetsövervakning, blockering av angrepp och granskningsloggar.
- Skydd mot skadlig kod finns på värdarna. Det larmar bara och raderar inget själv.
- Ingen roll enligt LEK ersätter ett avtal enligt art. 28 för lagrade inkommande sms.
- Ett blockerat sms räknas som ej levererat och skickas aldrig om.
- 46elks antas omfattas av LEK:s lagring av trafikuppgifter, och DPIA:n anger det.
- Alla sidor, även personalens webb, omfattas av DOS-lagen. Ett steg hos en tredje part bedöms enligt 11 §.
- Tillgänglighetsredogörelsen på länkdomänen anger bara myndigheten och domänen, utan ord som röjer studiens ämne.
- Sidorna byggs mot båda versionerna av EN 301 549 (WCAG 2.2 AA och HTML-validering).
- Tillgänglighetsredogörelsen dateras om vid varje driftsättning och granskas helt en gång om året.
- Deltagarens personliga mål lagras krypterat som ett svar och visas genom en egen avkrypteringsväg.
- All ersättning gör avtalet med Klara till ett kontrakt enligt LOU, även kostnader som går via Klara och rättigheter.
- Varje personuppgiftsansvarig får ett eget PUB-avtal.
- Patientförsäkringen förutsätts inte gälla i någon situation i studien.
- Den som har band till Klara eller ägaren deklarerar dem och fattar inga beslut om Klara.
- Testmiljön innehåller inga verkliga personers uppgifter: den använder testsimkort och aliaskonton, och IP-adresser i loggarna avkortas.

**Behörig företrädare och PI:**
- En återkallelse återställs bara om deltagaren själv säger att den inte var hens.
- Anmälningsskyldigheten är personlig. Ingen tredje part får veta att en anmälan gjorts, och inga frivilliga anmälningar görs från forskningsdata.
- Utan samtycke lämnas uppgifter bara vid lagstadgad skyldighet eller nödrätt, och bara de nödvändigaste, oavsett huvudman.
- Företagshälsovården får inga uppgifter. Deltagaren får bara rådet att själv ta kontakt.
- Sms som kommer in efter att deltagaren lämnat studien lagras, granskas och arkiveras, men tas inte med i forskningsdata.
- Kravet på svenska motiveras i protokollet.
- Betalda annonser riktas bara till 18–25 år.
- Annonserna följer en egen checklista: ålder och ort, inga hälsosegment, inga pixlar och ingen politisk avsändare.
- Grindkriterier som vilar på lag förs aldrig vidare till en senare grind.
- Tystnad stänger aldrig en fråga och bekräftar aldrig en post.
- Biträdet underrättar er om en incident inom en timme från misstanke och skriftligt inom 8 timmar.
- Rätten till begränsning (art. 18) gäller fullt ut, också medan en invändning prövas.

**Behörig företrädare och arkivansvarig:**
- Radering sker genom överskrivning och förs in i ett förstörelseregister.
- HSLF-FS 2016:40 4 kap. 2–3 och 9–10 §§ gäller för personalen oavsett svaret på JF-01: behovs- och riskanalys, loggkontroll och loggar som sparas i minst fem år.
- Poster om orosanmälan märks som hemliga i det begränsade säkerhetsuttaget.
- Varje återställning tillämpar förstörelseregistret igen, och protokollet anger när den sista kopian och nyckeln förstördes.
- Rad H i gallringsframställan behåller säkerhetskopiorna.
- Biträdets tekniska loggar är myndighetens handlingar. Förstörelseprotokollets innehåll bestäms nu, och protokollet bevaras.
- Raderna B och C verkställs under studien, när fristen har löpt ut.
- Riktlinjens §2.8–2.9 tas in i biträdesavtalet som villkor för behandlingen.
- Inga studiehandlingar lämnas till en annan myndighet. Behövs det ändå krävs sekretessprövning, arkivkontroll med samråd och ett överföringsavtal som bevaras.
- Pilotens poster tas bort ur databasen bara enligt rad K, efter valideringen vid G5.
- En PDF/A per deltagare skapas när samtycket lämnas.
- Instrumentlicenserna ska täcka arkivexemplaret och kopian i kodförrådet efter G7.
- Säkerhetstester körs automatiskt varje månad från G3 till G7, och en granskning görs vid G6.

**Arkivansvarig:**
- Raderna J och L lämnas i den första gallringsframställan.
- All radering hos biträdet är gallring och kräver ett tillstyrkt beslut.
- De godkända texterna arkiveras när en release godkänns.
- Varje ändring av lagringssätt som inte beskrivits i förväg kräver samråd.
- Koder lämnas i klartext med kodbok.
- Produktionen innehåller inga handlingar, inte heller personalkonton, före tillstyrkan.
- Informationsredovisningen uppdateras vid varje ändring som berör den.
- Bevarandestrategin anges redan vid införandet.
- Deltagarsidorna i varje release sparas som webbarkiv (WARC 1.1 eller WACZ).
- En aktuell schemabeskrivning tas fram vid varje databasändring.
- Regionens arkivregler gäller från projektstart tills arkivklausulen är undertecknad.
- Regionens arkivregler gäller om någon regionmyndighet är namngiven huvudman, tills Regionarkivet skriftligen säger annat. Detta är ett ägarbeslut.
- Arkivkontrollen görs vid ändringar även när KI är arkivansvarig.

**Registrator:**
- Alla handlingstyper registreras. En handling räknas som upprättad när 46elks tar emot den, och det offentliga utdraget röjer inte deltagande.
- Ett sms räknas som inkommet när det når leverantören.

**PI:**
- Etikprövningslagens 18 § i 2027 års lydelse tillämpas på alla samtycken.
- Etikgodkännandet anses förfalla två år efter beslutsdagen. Systemet stoppar då rekryteringen.
- Frasbanken är fryst och granskat innehåll i releasen.
- Afa informeras om varje avvikelse från ansökan.
- Systembeskrivningen anger att koden skrivits med AI-stöd under utvecklarens granskning.
- Formalia i bedömningen av ändringsansökan tolkas snävt.

**Utfärdaren av avsiktsförklaringen tillsammans med PI (MDR):**
- MDR-promemorian anger hur kategorierna på ansökans s. 2 valdes.
- Texter i projektets namn kontrolleras mot avsett ändamål innan de publiceras.
- Varje ändring av en funktionsrad i avsiktsförklaringen får en bedömning av om ändringsansökan behövs.
- Systemet räknar inte ut någon behörighetssumma.

## Antaganden som vilar på mildare praxis — kräver ert beslut

Här är den strängare tolkningen inte liten, så standardvalet vilar på en mildare läsning. Varje rad blir en post, eller ett protokollfört beslut, som den angivna rollen bekräftar. Den behöriga företrädaren är alltid med.

- Ingen nedladdningsbar kopia av samtycket (fråga 17). Bekräftas av PI och behörig företrädare.
- Ingen kontroll av telefonnumret före T1 (fråga 34). Bekräftas av behörig företrädare.
- Påminnelser även till dem som svarat, alternativ B (fråga 33). Bekräftas av behörig företrädare.
- Nycklarna finns på samma värd som data, och operatören når dem (fråga 32). Beslutas av PUA i DPIA:n.
- Operatören verkställer gallring, trots att ARK 2026/112 regel 6 säger ”bör” (fråga 31). Beslutas av PUA.
- Låsperioden för säkerhetskopior är 90 dagar, med bara ägarens egna system som praxis (fråga 30). Beslutas av PUA.
- Ingen e-legitimation för deltagare (fråga 35). Beslutas av PUA.
- Deltagarsidorna saknar inloggning tills JF-01 är besvarad (fråga 22). Beslutas av behörig företrädare.
- Två mildare läsningar av WCAG: formulärsvar rättas av personalen, och korta länktider beror på undantaget för nödvändiga tidsgränser (fråga 38). Beslutas av behörig företrädare.
- GCP och extern monitor tillämpas inte (fråga 16). Beslutas av PI för huvudmannen.
- Klara registrerar nummer och domän, med bara ägarens egna system som praxis (fråga 37). Beslutas av PUA eller Klara.
- Projektavslut 2030-01-01 (fråga 14). Beslutas av PI och PUA.
- 46elks som enbart operatör om villkor enligt art. 28 vägras (fråga 36). Kräver uttryckligt beslut av behörig företrädare.
- Driften räknas som teknisk lagring och inte som utlån (fråga 43). Regionarkivet svarar.
- Kedjan och ankarna räcker som bevis utan avancerad underskrift (fråga 44). Arkivansvarig svarar.
- Ingen andra sms-leverantör under avtal. Frågan tas upp om 46elks vägrar eller vid långa avbrott.
- Ingen separat leverans av pilotens arkiv före G5 (fråga 48). Regionarkivet svarar.
- Ingen strukturerad riskbedömning per telefon för alla som samtyckt (fråga 6). Beslutas av PI.
- Ingen adress samlas in för larm till 112. Kräver PI:s godkännande.

**Om registret.** Varje antagande ovan blir en post i registret för designunderlag. Den roll som anges bekräftar posten före produktion: behörig företrädare, arkivansvarig, registrator, PI för etikfrågor eller utfärdaren tillsammans med PI för MDR, men inte dataskyddsombudet. Bekräftelsen görs gärna samlat per registerversion vid en grind. Tystnad räknas inte som bekräftelse. Ni kan när som helst begära mindre eller mer, och det blir då en ny post. Inget i bladet är ett rättsutlåtande, ett godkännande eller ett beslut.
