# Frågor till PI – underlag för ett möte (2026-12-10, andra upplagan, rättad)

Bladet gäller studiesystemet för Afa Dnr 20260248 och ersätter första upplagan (`stages/2-synthesis-before-rule/`). Det innehåller bara frågor som återstår efter båda analysomgångarna och fullständighetskontrollen i report.md.

**Så används bladet.** Varje fråga har ett rekommenderat svar, formulerat så att **ja** stänger den. Svara annars med en mening. Inget är beslutat förrän den som svarar har protokollfört det. Tystnad räknas inte som svar eller bekräftelse.

**Registret för designunderlag.** Varje ”ja” till ett antagande och varje post i de tre sista avsnitten blir en post i `docs/regulatory/design-basis-register.md`.

- Ägaren beslutar bara att bygga posten i utveckling och CI (ägarens inriktning, aldrig en bekräftelse).
- Före produktion bekräftar den roll som svarar för regelverket: behörig företrädare för dataskydd, sekretess och övriga regelverk; arkivansvarig för arkiv; registrator för registrering; PI för etikgodkännandets omfattning; utfärdaren av avsiktsförklaringen tillsammans med PI för MDR.
- En Q-fråga i planen stängs av den som anges i kolumnen ”Svarar” i G0-underlaget §7 för just den frågan. Klaras och ägarens svar på Q-03, Q-21 och Q-23 är fakta; posterna som vilar på dem bekräftas av den behöriga företrädaren.
- Dataskyddsombudet ger råd men bekräftar inte.
- Bekräftelsen görs gärna samlat per registerversion vid en grind (G0, G2, G3, G4), utom för poster vars sista tidpunkt kommer före nästa grind.

## A. PI, för forskningshuvudmannen

1. **Ålder (Q-09):** 16–25 år; 16–17-åringar samtycker själva efter mognadsbedömning, vårdnadshavare kontaktas inte. *Rek: ja.*
2. **Huvudman (Q-02):** Genom KI:s och Regionens gemensamma rutin första veckan i januari: forskningshuvudmän, personuppgiftsansvarig, arkivansvarig myndighet, utfärdare av avsiktsförklaringen. Afa är inte personuppgiftsansvarig när anslagsvillkoren finns i akten. *Rek: ja; en personuppgiftsansvarig, en rekryterande huvudman, arkivklausul i januari.*
3. **Kostnader (Q-22):** En ensidig tabell (post, kSEK, betalare, grind) före G0 med drift, backup, penetrationstest, tillgänglighet, jurist, arkiv, försäkring, annonser och det den strängare tolkningen lägger till: cirka 25–31 utvecklardagar, testsimkort (cirka 300 kr), verktyg för PDF/A och webbarkivering. *Rek: ja (du och ägaren; Klara bidrar).*
4. **Kliniker (Q-08):** Studieklinikerna arbetar på huvudmannens uppdrag med studiekonton. Ange arbetsgivare, vilka som skickar återkoppling (legitimation), vem som ringer, datahanterare och andra person. *Rek: ja.*
5. **Tidigare praxis (JF-01, MDR):** Forskning där kliniker skickat meddelanden utan att det räknats som vård? Vad skrevs om medicintekniska produkter (NCT04771234, NCT05826002)? Kommer kategorierna på ansökans s. 2 ur Afas listor? *Svar med diarienummer.*
6. **Behörighet (Q-07):** Gränsvärden enligt protokollet. Gäller gränsvärdena bara ISI räknar systemet inte ut någon summa: granskaren summerar för hand från kodboken, utan anteckningar utanför systemet, och en andra delegerad person kontrollerar fall nära gränsen. Gäller ett gränsvärde PSS-10 (omvänt kodade frågor) väljer du mellan handsummering med andra kontroll och en visad summa enligt RDR-08. En delegerad kliniker bedömer akut risk. *Rek: ja; gränsvärden på ISI ger den enklaste vägen.*
7. **Primärt utfall (Q-05):** Återhämtningsformulär i båda armarna; dagliga registreringar som processmått; rad i avvikelsetabellen. *Rek: ja.*
8. **Sömnråd (Q-29):** Inga individuella sömnfönster; frasbanken fryses; stickprov varje månad. *Rek: ja.*
9. **Avsluta (Q-30):** Ingen STOPP- eller PAUS-rad i varje sms; STOPP fungerar alltid. *Rek: ja (alternativ: STOPP och PAUS i samma sms-del).*
10. **Påminnelser (RDR-09):** Två påminnelser till alla i båda armarna (alternativ B). *Rek: B; den behöriga företrädaren beslutar då om uppgiftsminimering (fråga 37).*
11. **Annonser (Q-16):** Körs betalda annonser, och med vilka pengar? *Rek: ja, bara 18–25 år; beslut senast 2027-11-01.*
12. **Registrering (Q-18):** Pilot och RCT på ClinicalTrials.gov, piloten före första samtycket. *Rek: ja (du och PUA).*
13. **Identifiering vid samtycke (Q-10):** Samtal och sms-länk, ingen BankID. *Rek: ja.*
14. **Projektavslut (Q-40 a):** 2030-01-01. *Rek: ja (du och PUA).*
15. **Anteckning efter säkerhetssamtal (RDR-11):** Arbetsgivarens journal, annars en säkerhetsakt utanför systemet. *Rek: ja; före G3.*
16. **GCP och monitor:** Inte tillämpligt; du håller studiepärmen. *Rek: ja.*
17. **Kopia av samtycket (REQ-CON-005):** Etikprövningsmyndighetens vägledning (s. 38) säger: ”forskningspersonen ska alltid kunna behålla ett exemplar av bägge”. Avslutningssidan erbjuder därför deltagaren en egen kopia av sitt samtycke och de texter hen godkände. Du formulerar texten och Etikprövningsmyndigheten godkänner den. *Rek: ja.*
18. **Standardval och beslut:** Ja till alla följande?
    - Kvittens och STOPP-bekräftelse skickas direkt (RDR-04).
    - Piloten har bara T0 och T1; ankaret för T2–T4 senast 2027-10-01 (Q-12).
    - Ingen DMC; du granskar skador varje vecka (Q-13).
    - Checklistans referensdag, sändfönster och länkgiltighet samskapas och fryses i pilot-1.0 senast G3 (Q-14).
    - Användbarhet bara via intervjuer (Q-31) och ingen biverkningsenkät; skador förblir klinikerkodade (Q-32).
    - Inga incitament. Svenska är behörighetskrav med motivering.
    - Inget personnummer och ingen registerlänkning (Q-06).
    - Telefonkontakt vid T4 är bara påminnelse (Q-33).
    - REDCap-breven skickas inte; KTA-frågan ingår i Q-11 (Q-28; ägaren skriver, du skickar).
    - Armkoderna till statistikern vid T1-låsningen (Q-34). Fokusgruppen egen ansökan (Q-01).
    - Crossover: ett uppskov med tak. Födelseårskontroll i RCT:n från G4.
    - Ingen jour på kvällstid; morgonkontroll och larm.
    - Checklistveckorna granskas vid återkopplingstillfällena. Pilottexten nämner den hashade nummerkontrollen. Bris 116 111 i ungdomstexten.

    *Rek: ja till alla.*
19. **Fakta:** (a) Intyg Klara som pdf. (b) Randomiseringslistan; statistikerns och listframtagarens arbetsgivare (Q-11, JF-22). (c) Krisnumren kontrollerade. (d) Sommartakt och julipaus (Q-35). (e) Vem verifierar källorna som signerade dokument, deltagartexter och registerposter vilar på: etikprövningslagen 18 § i båda lydelserna och SFS 2026:1229 punkterna 2–3, SoL 19 kap. 1 §, OSL 10 kap. 27–28 §§ och 40 kap. 7 g §, brottsbalken 24 kap. 4 § (finns inte i akten och ska arkiveras) och EU-domstolens mål C-427/24 punkterna 23 och 26–28? (f) Annonsbudget; andel 16–17-åringar. (g) Ägarens relation till Klara och jävsdeklarationerna (Q-21); ska systembeskrivningen nämna relationen?
20. **Afa (brev E, JF-13):** Brev E i januari med avvikelsetabellen och meningen om AI-stödd utveckling. *Rek: ja.*

## B. Forskningshuvudmannens behöriga företrädare, jurister, registrator och stödfunktioner (dataskyddsombudet rådfrågat)

21. **Leverantörskedja och incidentfrist (Q-27):** (a) Ni gör er egen bedömning av leverantörskedjan med biträdesbilagans checklista och tabellen per underleverantör. (b) Biträdet underrättar er inom en timme från att en namngiven operatör misstänker en incident, skriftligt inom 8 timmar eller kortare om ert PUB-avtal säger det; ett avbrott över en timme räknas som incident. Vilken frist anger ert PUB-avtal? *Rek: ja.*
22. **Vård eller forskning (JF-01):** Personalsidan byggs enligt HSLF-FS 2016:40 oavsett svar. Är återkoppling och granskning vård, krävs inloggning med flerfaktor, ska något journalföras och vem är vårdgivare? Skriftligt före mars 2027. Beställer ni rättsutlåtande? *Rek: bara om JF-01:s kärna, och bara om er juridiska funktion avböjer eller svarar ”vård”.*
23. **Ändamål (JF-23, Q-41):** Er formulering från egna studier, annars ”genomförande av insatsen” och ”deltagarsäkerhet” med art. 6.1 e och 9.2 g. Har orosanmälan företräde genom dataskyddslagen 1 kap. 6 §? *Rek: ja till båda.*
24. **Orosanmälan (JF-04):** Vilka i studiepersonalen omfattas av SoL 19 kap. 1 §, och bryter plikten forskningssekretessen även för uppgifter som bara finns i forskningsdata? *Skriftligt svar före G3.*
25. **Utlämnande utan samtycke utanför akut fara (JF-03 b):** När en deltagare inte kan samtycka men inte är i akut fara: lämnas uppgifter bara vid lagstadgad skyldighet (OSL 10 kap. 28 §) eller nödrätt (brottsbalken 24 kap. 4 §), med minsta möjliga uppgifter och en kodlista för alla huvudmän, eller får OSL 25 kap. 12–13 §§ användas när Regionen är huvudman? Det strängare valet skyddar sekretessen mer men ger deltagarens vårdbehov mindre vikt. *Rek: skyldighet eller nödrätt; beslutas av dig och PI före säkerhetsrutinen vid G3.*
26. **Utkontraktering (JF-02):** Bedömningen enligt OSL 10 kap. 2 a § i DPIA:n med eSams checklista; 46elks enligt 2 a § med 2 § som alternativ; ni anger vem som får dekryptera; säkerhetskopiornas plats (svenskt datacenter eller annan EU-leverantör utan ägare utanför EU) anges och bekräftas i avsnittet. *Rek: ja.*
27. **Företrädare och delegation (JF-15 c):** Vem undertecknar Ethix, PUB-avtal, DPIA och gallringsbeslut? Får PI bedöma ändringsansökan enligt protokollförd delegation? Vilken författning anger forskningsuppgiften? Godtar ni avsiktsförklaringen genom en mening ovanför underskriften i Ethix? *Rek: ja.*
28. **Radering (Q-36 och per begäran):** Återkopplingstexter lämnas utanför radering tills JF-01 är besvarad; telefonnumrets hash sparas i en sidotabell som skrivs över. Varje begäran diarieförs och ni beslutar; radering sker bara med ert beslut och ett gallringsbeslut, genom överskrivning. *Rek: ja; Q-36 senast G1.*
29. **Registrering (registrator, Q-38, JF-18):** Först: godtar den behöriga företrädaren att leverantörens ankomsttid lagras för varje inkommande sms? Sedan registrator: projektet är ett ärende; liggarna är registret; alla handlingstyper registreras utan undantag för handlingar av ringa betydelse; utgående sms upprättade när 46elks tar emot dem; inkommande inkomna när de når leverantören; utdraget röjer inte deltagande. *Rek: ja; vid G0.*
30. **Upphandling (LOU):** Om Klara inte får någon ersättning av något slag finns inget kontrakt. Finns någon ersättning beslutar ni upphandlingsväg utifrån värdet (JF-08 b). *Rek: ja till första ledet.*
31. **Försäkring (JF-11):** Omfattas forskningspersoner som inte är patienter, även 16–17-åringar på distans, och återkoppling, säkerhetskontakt och hänvisning i båda delstudierna? *Skriftligt svar krävs.*
32. **Säkerhet och tillgänglighet:** Hanterade enheter? Var lagras dekrypterade exporter? Länk till formuläret för tillgänglighetsbrister och myndighetens namn? Godtas egen granskning? *Rek: ingen IP-spärr; er forskningslagring; ja.*
33. **Forskningsstöd:** Har KTA eller KI:s forskningsstöd en checklista eller mall för MDR-bedömning?
34. **Säkerhetskopior (Q-17 a):** 90 dagar i compliance-läge; radering får verkan när låset löper ut; återställning tillämpar förstörelseregistret. *Rek: ja.*
35. **Verkställande av gallring (Q-17 e):** Operatören inom fem arbetsdagar efter beslut av två personer; avvikelsen från regel 6 anges i samrådet. *Rek: ja.*
36. **Nycklar (Q-26):** Ingen KMS/HSM; begränsningen anges i DPIA:n; backupnyckeln utanför värden. *Rek: ja.*
37. **Påminnelser till dem som svarat (om B i fråga 10):** Förenligt med uppgiftsminimering? *Rek: ja.*
38. **Telefonnummer före T1 (RSK-18):** I piloten bekräftar koordinatorn numret före T1 som planen redan säger (cirka 20 samtal, cirka 0,3 persondagar). I RCT:n kontrolleras T1 bara vid signal, om 46elks bekräftar att ett nummer vilar längre än glappet; full kontroll i RCT:n kostar cirka 4–8 koordinatordagar och 480 kontakter. *Rek: ja till båda.*
39. **E-legitimation (MCFFS 2026:11 4 kap. 18 §):** Personliga länkar utan e-legitimation. *Rek: ja.*
40. **46elks (JF-16):** Biträde för studien, egen ansvarig bara för trafikuppgifter; vägrar 46elks art. 28 byts leverantör; enbart operatör kräver uttryckligt beslut; utgående metadata 14 dagar; inkommande raderas efter lagring när arkivgrunden finns. *Rek: ja.*
41. **Nummer och domän (Q-24):** Klara registrerar och behåller minst fem år. *Rek: ja.*
42. **Tillgänglighet vid G3 (WCAG 3.3.4, 2.2.1):** Flödet behålls; redogörelsen anger rättning via personalen och länktider under 20 timmar. *Rek: ja.*
43. **Personaluppgifter:** Nya dokument anger roller; ska befintliga namn i kodförrådet tas upp i registerförteckningen? *Rek: ja.*
44. **Om annonser körs (JF-10):** Gemensamt ansvar med plattformen? Informationstexten anger att plattformen ser klicket.

## C. Arkiv (om Regionens arkivregler gäller)

45. **Tillämplighet:** Gäller Regionarkivets regler om en regionmyndighet bara deltar eller förvaltar medel? Ägarens inriktning för bygget är att reglerna gäller; arkivansvarig och Regionarkivet bekräftar. *Rek: ja, tills ni skriftligen svarar nej.*
46. **Ledtid (Q-37):** Hur lång tid tar samrådet? Produktionen har inga handlingar före tillstyrkan. *Ring i december.*
47. **Utlån (JF-17):** Teknisk lagring och inte utlån? *Rek: ja.*
48. **Samtycken (SQ-05, JF-21 d):** Vi bygger en PDF/A per deltagare som kan skapas när samtycket lämnas; funktionen är avstängd tills ni svarat. Krävs dokumentet vid samtycket, eller räcker det vid exporten? Räcker postens id och kedjans ankare utan avancerad underskrift? *Svar före G3; utan svar skapas dokumentet vid exporten.*
49. **Format (SQ-02, SQ-03):** CSV med lodstreck, UTF-8, koder i klartext med kodbok. *Rek: ja.*
50. **Första gallringsframställan (Q-17 b):** Raderna A, B, C, F, G, J och L nu. Rad A tillstyrks före första prospektet, standardfönster tre månader. Rad B (okända avsändare, SQ-06) verkställs under studien när fristen löpt ut. Rad C (sessioner, räknare) och rad G (tekniska loggar, 12 månader plus utredningstid) verkställs först när de är tillstyrkta och ni satt perioden. Rad H behåller säkerhetskopiorna. Avböjande (SQ-19): kodade räkningar eller en kodad post per person? *Rek: ja till raderna; kodade räkningar, svara nej om arkivreglerna kräver en post per person.*
51. **Projektdokument (rad 28):** Plan, matris och playbook är projektplaner; övrigt rapporter som bevaras? *Rek: ja.*
52. **Vid G4:** JF-19 e, SQ-17, SQ-18, SQ-12, Q-39 i avvecklingssamrådet.

## D. Klara Psykiatri

53. **Drift (Q-03, Q-23):** Juridiskt namn och organisationsnummer som biträde; VPS-leverantör (PUB-avtal, ISO 27001); säkerhetskopior hos en annan leverantör i Sverige eller med huvudkontor i EU, som skriftligen bekräftar Object Lock; drifttekniker och ersättare (minst en inte ägaren, ingen roll i studien eller vården); vem har produktionsåtkomst i dag; förvaltare senast 2027-01-31. *Rek: ja.*
54. **46elks och ersättning:** Villkoren för ert 46elks-konto; fakturerar Klara något, även vidarefakturerade kostnader? Brev A skickas från Klara som biträde; ägaren skriver utkastet och kontrollerar K-04/K-05. *Rek: ingen ersättning.*
55. **Kod och licens (Q-21):** Mallicens senast G3 och avtalskedjan vid G0 (ägaren, Klara, forskningshuvudmannen).

**Skickas utan möte:** brev A till 46elks från Klara (svar senast 2027-01-15) med art. 28, radering, portering, pris, incidentfrist, historikens lagringstid, loggar per användare, ankomsttid, spärr efter avslut, blockering i leveransrapporter, karenstid för nummer; en fråga till KI IT om SMS Connect.

## Antaganden enligt strängare tolkning (62)

Varje post får grunden ”strängare tolkning vald genom utformningen”. Vill ni ha mindre skrivs en ny post.

**Behörig företrädare:** personaluppgifter i registerförteckning och DPIA; uppgiftslämnande med fast uppgiftsmängd per grund; akuta åtgärder bara på vitalt intresse; telefonnumret efter loggad visning; hela MCFFS 2026:11 4 kap.; 46elks loggar granskas kvartalsvis; filintegritetsövervakning och blockering; skydd mot skadlig kod som bara larmar; ingen LEK-roll ersätter art. 28; blockerat sms skickas aldrig om; 46elks antas omfattas av LEK; alla deltagarsidor och intressesidan omfattas av DOS-lagen och steg hos tredje part bedöms enligt 11 §; neutral tillgänglighetsredogörelse; båda versionerna av EN 301 549; redogörelsen dateras vid varje driftsättning; personligt mål krypterat; all ersättning gör avtalet till kontrakt; patientförsäkringen förutsätts inte gälla; jäviga deltar inte i beslut om Klara; testmiljön utan verkliga personers uppgifter.

**Behörig företrädare och PI:** återkallelse återställs bara på deltagarens eget besked; anmälningsskyldigheten är personlig, ingen tredje part får veta, inga frivilliga anmälningar från forskningsdata; företagshälsovården får inga uppgifter; sms efter att deltagaren lämnat studien tas inte med i forskningsdata; kravet på svenska motiveras; annonser bara 18–25 enligt egen checklista; lagbaserade grindkriterier förs aldrig vidare; tystnad stänger aldrig; incidentunderrättelse inom en timme enligt biträdets rutin; begränsning enligt art. 18 fullt ut.

**Behörig företrädare och arkivansvarig:** radering genom överskrivning; HSLF-FS 2016:40 för personalen oavsett JF-01; orosanmälningsposter märks hemliga; återställning tillämpar förstörelseregistret; rad H behåller säkerhetskopiorna; biträdets loggar är handlingar och förstörelseprotokollet bevaras; rad B verkställs under studien; inga handlingar till annan myndighet utan sekretessprövning, samråd och avtal; pilotens poster bort bara enligt rad K efter G5; instrumentlicenserna täcker arkivexemplaret; första återställningsövningen med verkliga data inom 30 dagar; raderna J och L i första framställan; all radering hos biträdet är gallring.

**Arkivansvarig:** texterna arkiveras vid godkännande; ändringar av lagringssätt som inte beskrivits kräver samråd (behörig företrädare med, Q-37); koder i klartext; inga handlingar före tillstyrkan (behörig företrädare med); informationsredovisningen hålls aktuell; bevarandestrategi vid införandet; webbarkiv per release; schemabeskrivning per databasändring; Regionens regler från projektstart tills klausulen undertecknas; Regionens regler gäller om någon regionmyndighet är namngiven huvudman (ägarens inriktning för bygget; arkivansvarig och Regionarkivet bekräftar); arkivkontroll även under KI (KI:s arkivansvarig bekräftar).

**PI:** 18 § i 2027 års lydelse; godkännandet förfaller två år efter beslutsdagen; frasbanken fryst; Afa informeras om varje avvikelse; systembeskrivningen anger AI-stöd.

**Utfärdaren med PI (MDR):** promemorian anger hur kategorierna valdes; varje ändring av en funktionsrad får en bedömning av ändringsansökan; ingen behörighetssumma räknas ut om gränsvärdena bara gäller ISI (annars beslutar PI, fråga 6).

## Robusta utformningar som ersätter en tolkning

Fungerar oavsett svar; den angivna rollen bekräftar. Märkta (*) väljs av ägaren eftersom kostnaden överstiger kostnaden för att fråga.

- Biträdesbilagans klausuler (åtkomst från Sverige/EU, tystnadsförbindelser, utdrag inom en arbetsdag, 4 kap. 1–4 §§, ett PUB-avtal per ansvarig, arkivbilaga): ni beslutar när ni undertecknar. Behörig företrädare (arkivansvarig för arkivbilagan).
- Skilda personkretsar för drift och studie eller vård, med test. Behörig företrädare.
- Säkerhetskopior hos en andra leverantör i Sverige eller med huvudkontor i EU, platsen i 10:2a-avsnittet. Behörig företrädare och arkivansvarig.
- Rad C byggs men verkställs först efter tillstyrkan och er period. Arkivansvarig och behörig företrädare.
- Liggarna bär registreringsuppgifterna för alla typer; båda tidsstämplarna sparas (fråga 29). Registrator och behörig företrädare.
- Kopia av samtycket till deltagaren (fråga 17). PI och behörig företrädare.
- (*) PDF/A per deltagare vid samtycket, avstängd tills fråga 48 besvarats. Arkivansvarig och behörig företrädare.
- (*) Personalens webb under DOS-lagen. Behörig företrädare.
- (*) Säkerhetstester varje månad och en granskning vid G6. Behörig företrädare och arkivansvarig.
- (*) Formalia tolkas snävt. PI.
- (*) Texter i projektets namn kontrolleras mot avsett ändamål. Utfärdaren med PI.

## Antaganden som vilar på mildare praxis — kräver ert beslut

- Ingen kontroll av numret före T1 i RCT:n (fråga 38); i piloten rekommenderas kontroll.
- Ingen identitetskontroll före pilotens uppföljningar (REQ-ASM-009): cirka 3 utvecklardagar och ett deltagarsteg. PI vid G4.
- Avböjande sparas bara som kodade räkningar (fråga 50): konflikt mellan arkivregler och minimering; sista tidpunkt första prospektet (G3).
- Påminnelser även till dem som svarat (37). Nycklar på värden (36). Operatören verkställer gallring (35). Låsperiod 90 dagar (34). Ingen e-legitimation (39). Inloggningsfria sidor (22). WCAG (42). GCP (16). Klara registrerar nummer (41). Projektavslut 2030-01-01 (14). 46elks som operatör (40). Teknisk lagring (47). Ankarna utan avancerad underskrift (48). Ingen andra sms-leverantör. Ingen separat pilotleverans (52). Ingen riskbedömning per telefon för alla (6). Ingen adress för 112.
- Om ägaren inte väljer personalens webb: Digg kap. 6 som mildare praxis, beslut av behörig företrädare.

**Om registret.** Varje post bekräftas före produktion av den roll som anges, aldrig av dataskyddsombudet, ägaren eller Klara. Tystnad räknas inte som bekräftelse. Inget i bladet är ett rättsutlåtande, ett godkännande eller ett beslut.
