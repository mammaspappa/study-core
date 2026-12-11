def s(ids, old, new):
    R.append(("frågor-till-PI.md", ids, old, new))

s(["N-11"],
'''**Så används bladet.** Varje fråga har ett rekommenderat svar, formulerat så att **ja** stänger den. Svara annars med en mening.''',
'''**Så används bladet.** Beslutsfrågor har ett rekommenderat svar, formulerat så att **ja** stänger dem. Faktafrågor och frågor som bara den tillfrågade kan bedöma (5, 19, 21 b, 22 första ledet, 24, 27 första och tredje ledet, 31, 32 tredje ledet, 33, 44, 46, 52) besvaras med uppgiften. Svara annars med en mening.''')

s(["M-18", "N-09", "C-22", "N-26"],
'''**Registret för designunderlag.** Varje ”ja” till ett antagande och varje post i de tre sista avsnitten blir en post i `docs/regulatory/design-basis-register.md`.''',
'''**Registret för designunderlag.** Om ägaren antar metoden (OD-0) förs alla förslag i report.md §l in i `docs/regulatory/design-basis-register.md` som föreslagna poster. Bladet visar de strängare tolkningarna och ett urval av de robusta utformningarna; övriga poster (praxis och robusta utformningar) står i report.md §l och bekräftas samlat vid respektive grind. Svaren på frågorna och på de mildare tolkningarna i sista avsnittet är beslut eller fakta och förs in i planens Q-rader eller JF-listan; de blir poster bara där report.md §l har en post för dem (och Digg kap. 6, se sista avsnittet).''')

s(["N-25"],
'''arkivansvarig för arkiv;''',
'''arkivansvarig för arkiv, och Regionarkivet genom samråd där planens §13 kräver det;''')

s(["C-20"],
'''Klaras och ägarens svar på Q-03, Q-21 och Q-23 är fakta''',
'''Klaras och ägarens svar på Q-03, Q-04, Q-21, Q-22, Q-23, Q-24 och Q-26 är fakta''')

s(["S-10", "M-21", "N-18"],
'''Afa är inte personuppgiftsansvarig när anslagsvillkoren finns i akten. *Rek: ja; en personuppgiftsansvarig, en rekryterande huvudman, arkivklausul i januari.*''',
'''Afa är inte personuppgiftsansvarig om anslagsvillkoren, när de finns i akten (J-12), inte ger Afa inflytande över ändamål och medel. Svarar: Region Stockholm/SLSO och KI (G0 §7); du förbereder. *Rek: ja (du för frågan vidare; Region Stockholm/SLSO och KI beslutar genom sin gemensamma rutin): en personuppgiftsansvarig, en rekryterande huvudman, arkivklausul i januari.*''')

s(["C-17"],
'''cirka 25–31 utvecklardagar,''',
'''cirka 25–31 persondagar (utveckling, dokumentation, arkiv och drift),''')

s(["N-05"],
'''och en andra delegerad person kontrollerar fall nära gränsen.''',
'''och en andra delegerad person summerar självständigt från samma rådata i systemet innan beslutet registreras; varken summan, avståndet till gränsvärdet eller att en andra kontroll gjorts registreras i eller utanför systemet, bara beslutet per kriterium med dess orsakskod.''')

s(["N-07"],
'''9. **Avsluta (Q-30):** Ingen STOPP- eller PAUS-rad i varje sms; STOPP fungerar alltid. *Rek: ja (alternativ: STOPP och PAUS i samma sms-del).*''',
'''9. **Avsluta och pausa (Q-30):** Planens förslag i dag är en rad i varje program-sms med STOPP och PAUS. Förslaget här: ingen sådan rad och inget PAUS-ord; STOPP fungerar alltid; deltagaren pausar på självbetjäningssidan eller genom personalen. *Rek: ja (alternativ: STOPP och PAUS i samma sms-del).*''')

s(["N-01"],
'''10. **Påminnelser (RDR-09):** Två påminnelser till alla i båda armarna (alternativ B). *Rek: B; den behöriga företrädaren beslutar då om uppgiftsminimering (fråga 37).*''',
'''10. **Påminnelser (RDR-09):** Planen säger i dag: inga automatiska påminnelser. Koordinatorn bekräftar högst två nya utskick per mättillfälle, bara till dem som inte svarat (alternativ A). Alternativ B: två schemalagda påminnelser per mättillfälle till alla i båda armarna, oavsett svar. B ersätter planens beslut och kräver en reviderad RDR-09 och en ny rad i avsiktsförklaringen, som utfärdaren och du godkänner i IPS v1.0. *Rek: B, om utfärdaren tillsammans med dig godtar den nya raden; den behöriga företrädaren beslutar då om uppgiftsminimering (fråga 37).*''')

s(["N-11"],
'''11. **Annonser (Q-16):** Körs betalda annonser, och med vilka pengar? *Rek: ja, bara 18–25 år; beslut senast 2027-11-01.*''',
'''11. **Annonser (Q-16):** Körs betalda annonser, och med vilka pengar? (uppgift) Om de körs: bara till 18–25 år? *Rek: ja; beslut senast 2027-11-01.*''')

s(["N-08", "N-10"],
'''15. **Anteckning efter säkerhetssamtal (RDR-11):** Arbetsgivarens journal, annars en säkerhetsakt utanför systemet. *Rek: ja; före G3.*''',
'''15. **Anteckning efter säkerhetssamtal (RDR-11):** Arbetar klinikern som personal hos en vårdgivare dokumenteras samtalet i den vårdgivarens journal (aldrig hos deltagarens arbetsgivare); annars en kort anteckning i en säkerhetsakt hos forskningshuvudmannen utanför systemet, med arkivkontroll. Forskningshuvudmannen beslutar. *Rek: ja; före G3.*
15 a. **Adress vid akut fara:** Systemet sparar ingen adress. Ringer en kliniker 112 för en deltagare i akut fara kan hen lämna förnamn och telefonnummer men ingen adress. Att samla in adresser vore en ny uppgift om varje deltagare. *Rek: ja, ingen adress; säkerhetsrutinen beskriver förfarandet och du godtar risken.*''')

s(["M-21"],
'''ankaret för T2–T4 senast 2027-10-01 (Q-12).''',
'''ankaret för T2–T4 senast 2027-10-01 (Q-12; du och statistikern).''')

s(["N-23"],
'''    - REDCap-breven skickas inte; KTA-frågan ingår i Q-11 (Q-28; ägaren skriver, du skickar).
    - Armkoderna till statistikern vid T1-låsningen (Q-34). Fokusgruppen egen ansökan (Q-01).''',
'''    - REDCap-breven skickas inte (Q-28; enligt planen skulle ägaren skriva och du skicka dem); KTA-frågan ingår i Q-11.
    - Fokusgruppen egen ansökan (Q-01).''')

s(["N-27", "N-19"],
'''    - Ingen jour på kvällstid; morgonkontroll och larm.
    - Checklistveckorna granskas vid återkopplingstillfällena. Pilottexten nämner den hashade nummerkontrollen. Bris 116 111 i ungdomstexten.''',
'''    - Ingen teknisk driftjour på kvällstid: operatören kontrollerar utskicken varje dag, och ett driftlarm utan deltagaruppgifter går till operatören. Studien är ingen akuttjänst; deltagarsidorna visar 112 och 1177.
    - Checklistveckorna granskas vid återkopplingstillfällena. Pilottexten nämner kontrollen mot tidigare deltagares telefonnummer (som hashvärde), som hindrar pilotdeltagare från att gå med i RCT:n. Bris 116 111 i ungdomstexten.''')

s(["N-06"],
'''    *Rek: ja till alla.*''',
'''    *Rek: ja till alla.*
18 a. **Avblindning (Q-34; du och studiens statistiker):** Planen säger att armkoderna visas för statistikern först vid slutlig låsning. Förslaget är att visa dem redan vid T1-låsningen för primäranalysen; inget resultat per arm sprids till deltagare eller allmänhet före slutlig låsning. *Rek: ja; senast G4.*''')

s(["S-09", "M-07"],
'''(e) Vem verifierar källorna som signerade dokument, deltagartexter och registerposter vilar på: etikprövningslagen 18 § i båda lydelserna och SFS 2026:1229 punkterna 2–3, SoL 19 kap. 1 §, OSL 10 kap. 27–28 §§ och 40 kap. 7 g §, brottsbalken 24 kap. 4 § (finns inte i akten och ska arkiveras) och EU-domstolens mål C-427/24 punkterna 23 och 26–28?''',
'''(e) Vem verifierar källorna som signerade dokument, deltagartexter och registerposter vilar på, alltså varje källa som en stängning i steg 1 eller en post som en grind vilar på hänvisar till (fullständig lista i registret), bland annat etikprövningslagen 18 § i båda lydelserna, OSL 12 kap. 2–3 §§, 24 kap. 8 § och 10 kap. 27–28 §§, brottsbalken 24 kap. 4 § (finns inte i akten och ska arkiveras) och EU-domstolens mål C-427/24? FL 16 §, KL 6 kap. 28 §, lag (2019:504) och patientskadelagen finns inte heller i akten och arkiveras med SHA-256 innan posterna som vilar på dem bekräftas; LOU 1 kap. 15 §, 3 kap. 17 § och 5 kap. 3 § finns i akten och verifieras före G0.''')

s(["M-21"],
'''## B. Forskningshuvudmannens behöriga företrädare, jurister, registrator och stödfunktioner (dataskyddsombudet rådfrågat)''',
'''## B. PUA:s behöriga företrädare (och forskningshuvudmannens, om annan), jurister, registrator och stödfunktioner (dataskyddsombudet rådfrågat)''')

s(["N-11"],
'''Vilken frist anger ert PUB-avtal? *Rek: ja.*''',
'''Vilken frist anger ert PUB-avtal? (uppgift) *Rek: ja till (a) och till fristen i (b).*''')

s(["N-11", "S-03"],
'''*Rek: bara om JF-01:s kärna, och bara om er juridiska funktion avböjer eller svarar ”vård”.*''',
'''*Rek (bara för beställningen): rättsutlåtande bara om JF-01:s kärna, och bara om er juridiska funktion avböjer eller svarar ”vård”; om utlån, se fråga 47.*''')

s(["S-05", "N-24"],
'''med minsta möjliga uppgifter och en kodlista för alla huvudmän, eller får OSL 25 kap. 12–13 §§ användas när Regionen är huvudman? Det strängare valet skyddar sekretessen mer men ger deltagarens vårdbehov mindre vikt. *Rek: skyldighet eller nödrätt; beslutas av dig och PI före säkerhetsrutinen vid G3.*''',
'''med minsta möjliga uppgifter och en kodlista för alla huvudmän? OSL 25 kap. 12–13 §§ bryter bara hälso- och sjukvårdssekretess hos en vårdmyndighet; för uppgifter som också omfattas av forskningssekretessen (24 kap. 8 §) gäller den (7 kap. 3 §). *Rek: skyldighet eller nödrätt; beslutas av den behöriga företrädaren och PI (dataskyddsombudet rådfrågat) före säkerhetsrutinen vid G3.*''')

s(["S-11"],
'''(svenskt datacenter eller annan EU-leverantör utan ägare utanför EU)''',
'''(leverantör i Sverige eller med huvudkontor i EU, utan ägare utanför EU)''')

s(["N-11"],
'''Godtar ni avsiktsförklaringen genom en mening ovanför underskriften i Ethix? *Rek: ja.*''',
'''Godtar ni avsiktsförklaringen genom en mening ovanför underskriften i Ethix? *Rek: ja till delegationen och till meningen ovanför underskriften i Ethix; övriga led är uppgifter.*''')

s(["N-19"],
'''90 dagar i compliance-läge;''',
'''90 dagar i låst läge som ingen, inte ens leverantören, kan häva under låsperioden (Object Lock i compliance-läge);''')

s(["N-14"],
'''I RCT:n kontrolleras T1 bara vid signal, om 46elks bekräftar att ett nummer vilar längre än glappet; full kontroll i RCT:n kostar cirka 4–8 koordinatordagar och 480 kontakter.''',
'''I RCT:n görs ingen kontroll före T1. Numret kontrolleras bara om ett utskick inte levereras eller om deltagaren själv anmäler nytt nummer, och det ser personalen, inte systemet. Det upptäcker inte ett nummer som gått till en ny innehavare. Förslaget gäller bara om 46elks (brev A) bekräftar att ett avslutat nummer inte delas ut igen förrän efter längre tid än mellan T0 och T1; annars beslutar ni om full kontroll, som kostar cirka 4–8 koordinatordagar och 480 kontakter.''')

s(["M-24"],
'''43. **Personaluppgifter:** Nya dokument anger roller; ska befintliga namn i kodförrådet tas upp i registerförteckningen? *Rek: ja.*''',
'''43. **Personaluppgifter (H35):** Personaluppgifterna i studiesystemet (konton, flerfaktor, behörigheter, loggrader) tas upp som er egen behandling för säkerhet och spårbarhet i registerförteckningen och DPIA:n, med ett stycke om information till personalen i introduktionsrutinen. Nya dokument anger roller; ska befintliga namn i kodförrådet tas upp i registerförteckningen? *Rek: ja till båda; före personalkonton i produktion (G3).*''')

s(["M-11", "M-19"],
'''Ägarens inriktning för bygget är att reglerna gäller; arkivansvarig och Regionarkivet bekräftar. *Rek: ja, tills ni skriftligen svarar nej.*''',
'''Ägarens inriktning för bygget är att reglerna gäller; arkivansvarig bekräftar, med Regionarkivets svar som underlag. *Rek: ja. Bygget utgår från det tills ni svarat; ett skriftligt svar krävs före första produktionsposten (G3).*''')

s(["S-03"],
'''47. **Utlån (JF-17):** Teknisk lagring och inte utlån? *Rek: ja.*''',
'''47. **Utlån (JF-17):** Teknisk lagring och inte utlån? *Ingen rekommendation. Planens arbetsantagande är teknisk lagring, men RS 2019-0549 §2.8 kan enligt sin lydelse omfatta att ett privat biträde driver och lagrar systemet, och ingen arkiverad praxis stöder antagandet. Är det utlån krävs regionfullmäktiges beslut före första studiehandlingen hos biträdet.*''')

s(["S-06"],
'''*Svar före G3; utan svar skapas dokumentet vid exporten.*''',
'''*Svar före G3. Utan svar beslutar arkivansvarig och behörig företrädare skriftligen före första samtycket i produktion; rekommendationen är att dokumentet skapas vid samtycket.*''')

s(["N-19"],
'''Raderna A, B, C, F, G, J och L nu.''',
'''Raderna A, B, C, F, G, J och L nu (F driftmätningar och larm, J kopior hos sms-leverantören, L den krypterade importfilen med lottningslistan).''')

s(["S-07"],
'''Avböjande (SQ-19): kodade räkningar eller en kodad post per person? *Rek: ja till raderna; kodade räkningar, svara nej om arkivreglerna kräver en post per person.*''',
'''SQ-19: Är anteckningar om informationssamtal, mognadsbedömningar och oanvända samtyckeslänkar för personer som aldrig går med rekryteringsuppgifter (rad A) och inte Samtycken? Ett avböjt samtycke sparas enligt planen som kodad post per person under Samtycken (rad A; REQ-CON-002). *Rek: ja till raderna och till SQ-19.*''')

s(["N-19"],
'''51. **Projektdokument (rad 28):** Plan, matris och playbook är projektplaner;''',
'''51. **Projektdokument (systemets och regelverkets dokumentation, RDR-18 p. 11 rad 28):** Genomförandeplanen, spårbarhetsmatrisen och utvecklingshandboken är projektplaner;''')

s(["N-19"],
'''52. **Vid G4:** JF-19 e, SQ-17, SQ-18, SQ-12, Q-39 i avvecklingssamrådet.''',
'''52. **Vid G4, i avvecklingssamrådet:** radering om någon begär det efter överlämnandet (JF-19 e), vad ”projektavslut” betyder (SQ-17), om RCT-databasen bevaras som unik (SQ-18), avställning av pilotens data (SQ-12) och var arkivpaketet förvaras 2030–2040 (Q-39).''')

s(["S-11"],
'''säkerhetskopior hos en annan leverantör i Sverige eller med huvudkontor i EU, som skriftligen''',
'''säkerhetskopior hos en annan leverantör i Sverige eller med huvudkontor i EU, utan ägare utanför EU, som skriftligen''')

s(["N-19"],
'''ägaren skriver utkastet och kontrollerar K-04/K-05.''',
'''ägaren skriver utkastet.''')

s(["N-12"],
'''55. **Kod och licens (Q-21):** Mallicens senast G3 och avtalskedjan vid G0 (ägaren, Klara, forskningshuvudmannen).''',
'''55. **Kod och licens (Q-21; ägaren, Klara och forskningshuvudmannen):** Ägaren erbjuder Klara och forskningshuvudmannen en evig licens med källkod enligt mall, med klausulen om användning efter projektet (senast G3). Avtalskedjan (vem undertecknar PUB-avtalet, om ägarens bolag blir underbiträde) bestäms vid G0. Hos forskningshuvudmannen beslutar en person utan koppling till Klara eller ägaren (A35). *Rek: ja.*''')

s(["M-03", "M-05", "M-08", "M-15", "M-24", "N-04"],
'''## Antaganden enligt strängare tolkning (62)''',
'''## Antaganden enligt strängare tolkning (56)''')

s(["M-24", "M-05", "M-15", "M-10", "M-04"],
'''**Behörig företrädare:** personaluppgifter i registerförteckning och DPIA; uppgiftslämnande med fast uppgiftsmängd per grund; akuta åtgärder bara på vitalt intresse; telefonnumret efter loggad visning;''',
'''**Behörig företrädare:** uppgiftslämnande med fast uppgiftsmängd per grund; telefonnumret efter loggad visning;''')

s(["M-15"],
'''blockerat sms skickas aldrig om; 46elks antas omfattas av LEK; alla deltagarsidor''',
'''blockerat sms skickas aldrig om; alla deltagarsidor''')

s(["M-10"],
'''bedöms enligt 11 §; neutral tillgänglighetsredogörelse; båda versionerna''',
'''bedöms enligt 11 §; båda versionerna''')

s(["M-04"],
'''testmiljön utan verkliga personers uppgifter.''',
'''testmiljön utan verkliga personers uppgifter; incidentunderrättelse inom en timme enligt biträdets rutin.''')

s(["M-23"],
'''anmälningsskyldigheten är personlig, ingen tredje part får veta, inga frivilliga anmälningar från forskningsdata;''',
'''ingen tredje part får veta, inga frivilliga anmälningar från forskningsdata (att anmälningsskyldigheten är personlig vilar på praxis);''')

s(["M-04", "N-04", "M-10", "M-22", "C-21"],
'''tystnad stänger aldrig; incidentunderrättelse inom en timme enligt biträdets rutin; begränsning enligt art. 18 fullt ut.''',
'''tystnad stänger aldrig; neutral tillgänglighetsredogörelse.''')

s(["M-08"],
'''radering genom överskrivning; HSLF-FS 2016:40 för personalen oavsett JF-01; orosanmälningsposter''',
'''radering genom överskrivning; orosanmälningsposter''')

s(["N-19", "M-22", "C-21"],
'''pilotens poster bort bara enligt rad K efter G5; instrumentlicenserna täcker arkivexemplaret;''',
'''pilotens poster bort bara enligt rad K (biträdets databas efter arkivöverlämnandet) efter G5; instrumentlicenserna täcker arkivexemplaret (PI med);''')

s(["M-11"],
'''(ägarens inriktning för bygget; arkivansvarig och Regionarkivet bekräftar)''',
'''(ägarens inriktning för bygget; arkivansvarig bekräftar, med Regionarkivets svar som underlag)''')

s(["S-15", "N-16"],
'''**PI:** 18 § i 2027 års lydelse; godkännandet förfaller två år efter beslutsdagen; frasbanken fryst; Afa informeras om varje avvikelse; systembeskrivningen anger AI-stöd.''',
'''**PI:** 18 § i 2027 års lydelse; systemet behandlar godkännandet som förfallet två år efter beslutsdagen (lagen räknar från laga kraft, som aldrig infaller tidigare); frasbanken fryst; Afa informeras om varje avvikelse; systembeskrivningen anger att koden skrivits med hjälp av ett AI-verktyg (Claude Code) under ägarens granskning, och att systemet självt inte innehåller någon AI och inte skickar studiedata till AI-tjänster.''')

s(["M-03"],
'''varje ändring av en funktionsrad får en bedömning av ändringsansökan; ingen behörighetssumma räknas ut om gränsvärdena bara gäller ISI (annars beslutar PI, fråga 6).''',
'''varje ändring av en funktionsrad får en bedömning av ändringsansökan.''')

s(["C-22", "N-26", "M-04", "M-08", "M-15", "N-04", "C-14", "S-11", "N-13", "S-06", "M-22", "C-21", "C-06"],
'''## Robusta utformningar som ersätter en tolkning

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
- (*) Texter i projektets namn kontrolleras mot avsett ändamål. Utfärdaren med PI.''',
'''## Robusta utformningar som ersätter en tolkning (53; 21 visas här)

Fungerar oavsett svar; den angivna rollen bekräftar. Märkta (*) väljs av ägaren eftersom kostnaden överstiger kostnaden för att fråga. Listan är ett urval. Övriga 32 robusta poster (A1, A5, A6, A8, A11, A13, A17, B4, B5, B8, B12, B17–B24, B29, C1, C3, C4, C5, C19, D14, D15, F7, MD5–MD8) och de tio poster som vilar på praxis (A22, A29, B1, B6a, B7, B9, F1, F3, F4, F6) står i report.md §l, följer med registret som PDF/A och bekräftas där av den roll som anges; ett ja på mötet bekräftar dem inte.

- Biträdesbilagans klausuler (åtkomst från Sverige/EU, tystnadsförbindelser, utdrag inom en arbetsdag, 4 kap. 1–4 §§, incidentfrister, ett PUB-avtal per ansvarig, arkivbilaga): ni beslutar när ni undertecknar. Behörig företrädare (arkivansvarig för arkivbilagan).
- Skilda personkretsar för drift och studie eller vård, med test. Behörig företrädare.
- Säkerhetskopior hos en andra leverantör i Sverige eller med huvudkontor i EU, utan ägare utanför EU, platsen i 10:2a-avsnittet. Behörig företrädare och arkivansvarig.
- Rad C byggs men verkställs först efter tillstyrkan och er period. Arkivansvarig och behörig företrädare.
- Liggarna bär registreringsuppgifterna för alla typer; båda tidsstämplarna sparas (fråga 29). Registrator, behörig företrädare och arkivansvarig.
- Kopia av samtycket till deltagaren (fråga 17). PI och behörig företrädare.
- 46elks antas omfattas av LEK; DPIA-raden gäller vad 46elks än svarar. Behörig företrädare.
- Afa informeras om det nya systemet oavsett vad villkoren säger (JF-13 a). PI.
- (*) PDF/A per deltagare vid samtycket, avstängd tills arkivansvarig och behörig företrädare beslutat (fråga 48). Arkivansvarig och behörig företrädare.
- (*) Personalens webb under DOS-lagen. Behörig företrädare.
- (*) HSLF-FS 2016:40 för personalen oavsett svaret på JF-01. Behörig företrädare och arkivansvarig.
- (*) Begränsning enligt art. 18 fullt ut, med besked till deltagaren innan begränsningen hävs. Behörig företrädare; utfärdaren med PI; PI för texten.
- (*) Säkerhetstester varje månad och en granskning vid G6. Behörig företrädare och arkivansvarig.
- (*) Formalia tolkas snävt. PI.
- (*) Texter i projektets namn kontrolleras mot avsett ändamål. Utfärdaren med PI; behörig företrädare.''')

s(["M-06", "N-09"],
'''## Antaganden som vilar på mildare praxis — kräver ert beslut''',
'''## Mildare tolkningar som ni beslutar

Ingen post vilar i dag på mildare praxis. Följande läggs fram som beslut med rekommenderat svar och förs in i planens Q-rader eller JF-listan, inte i registret. Undantag: sista punkten (Digg kap. 6) blir en registerpost med grunden mildare praxis om ägaren inte väljer personalens webb.''')

s(["N-22"],
'''- Ingen identitetskontroll före pilotens uppföljningar (REQ-ASM-009): cirka 3 utvecklardagar och ett deltagarsteg. PI vid G4.''',
'''- Ingen födelseårskontroll i piloten: piloten har bara T0 och T1, och kontrollen (REQ-ASM-009) gäller T2–T4 i RCT:n. Före pilotens T1 bekräftas numret i stället (fråga 38). Lägger piloten till T2–T4 (Q-12) byggs kontrollen in i pilot-1.0 för cirka 3 utvecklardagar och ett deltagarsteg. PI vid G2.''')

s(["S-07"],
'''- Avböjande sparas bara som kodade räkningar (fråga 50): konflikt mellan arkivregler och minimering; sista tidpunkt första prospektet (G3).''',
'''- Om ni vill spara avböjanden bara som kodade räkningar (EPM:s vanliga fråga, nivå 2): det ändrar REQ-CON-002, gallringsframställan rad A och lagringskartans rader 5 och 7 (T13 med arkivkontroll); arkivansvarig och PI beslutar före första prospektet (G3).''')

s(["S-03"],
'''Teknisk lagring (47).''',
'''Teknisk lagring (47; vilar inte på arkiverad praxis, rättsutlåtande enligt G0-kriterium 16).''')

s(["N-10"],
'''Ingen adress för 112.''',
'''Ingen adress för 112 (15 a).''')

def m(ids, old, new):
    R.append(("README.md", ids, old, new))

m(["N-09"],
'''with lists of stricter readings, robust designs and lenient practices for the controller.''',
'''with lists of stricter readings, robust designs and lenient readings put to the controller as decisions.''')
