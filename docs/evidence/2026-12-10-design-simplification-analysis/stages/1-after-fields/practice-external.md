# External existing-practice dossier: what comparable Swedish research already does

Date: 2026-12-10. Analysis only: no plan file was edited.

**Purpose.** The owner asked for a thorough analysis before anything is cut. This dossier finds what comparable Swedish research, Karolinska Institutet (KI), Region Stockholm, Etikprövningsmyndigheten (EPM) and IMY already do or publish, so that plan questions can be settled by established practice rather than legal debate. Each finding maps to plan IDs (Q-xx, JF-xx, RDR-xx, REQ-…) and gets one label from the proposal vocabulary.

## 0. Method, limits and how to read the strength column

- **On-file primary texts were used first**, under `docs/evidence/primary-sources/`: the EPM FAQ, Vägledning and stödmallar; the IMY pages; the Socialstyrelsen orosanmälan handbook; Region Stockholm BG-plan 3.0, ARK 2026/112 and RS 2019-0549; the consolidated EPL. Their quotes are verbatim from the saved text.
- **Web.** WebSearch (standard mode) worked. WebFetch was refused for `www.jmir.org` and `medarbetare.ki.se` (host not in the session's allowed network). Following the tool's instruction, I stopped fetching other sites after that.
  - Every web entry below therefore rests on **search-result text, not a fetched page**. It is marked *(search snippet; page not fetched)*, and its quote is the snippet text. A named person must open the page before any web quote is cited in a plan document.
  - Hosts that would need allowing to verify: `www.jmir.org`, `medarbetare.ki.se`, `staff.ki.se`, `pmc.ncbi.nlm.nih.gov`, `www.isrctn.com`, `clinicaltrials.gov`, `46elks.com`, `bup.regionstockholm.se`, `www.bup.se`, `lakartidningen.se`, `ki.se`.
- **Strength.**
  - *Strong*: verbatim primary text on file, or the approved application.
  - *Moderate*: an institutional page or a published protocol seen only through a search snippet, or a primary text applied by close analogy.
  - *Weak*: an indirect or single secondary source, or an inference from the absence of contrary practice.
- **What this dossier does not do.** It never invents a source. Where practice was not found, the gap is stated (§3). No therapeutic or efficacy claims are made. Proposals that touch a CLAUDE.md non-negotiable are marked "owner decision needed".

## 1. Headline findings (most design impact first)

1. **Who is forskningshuvudman decides about a third of the plan's open apparatus (Q-02, JF-15).**
   - KI and Region Stockholm have a *joint guidance* on choosing the applying forskningshuvudman. Per the search snippets, it says KI should generally be the applicant "since most projects are coordinated by KI". Joint appointments are decided by where the project is conducted, and the joint FoUU group under the ALF agreement settles disputes (E-01).
   - Against that, the approved application names **Region Stockholm, Centrum för psykiatriforskning, as medelsförvaltare** (application p. 3; E-02). BG-plan 3.0 §5 puts archive responsibility on the huvudman that administers the funds, unless an agreement says otherwise (E-03).
   - The comparable CPF studies split the same way: KI was huvudman where participants were not patients (KI's STAD trial, ages 15–25; KI's BDD youth study), and Region Stockholm where participants were BUP patients (IDA) (E-04, E-05).
   - If KI were huvudman, the following fall away and are replaced by KI's dokumenthanteringsplan and its arkivet@ki.se routine (E-30): every Region-specific archive item (samråd with Regionarkivet Q-37, register Q-38, custody Q-39, ARK 2026/92 formats Q-17(c), the gallringsframställan Q-17(b), and JF-17–JF-22).
   - **Label: huvudman-decision.** Recommended default: keep Region Stockholm (it matches the application's medelsförvaltare). Settle it at G0 through the joint-guidance route, not by legal analysis, and record the archive-responsibility agreement that BG-plan §5 asks for.
   - Until then, **robust-design**: build only the archive features both regimes need (E-29–E-31). Treat the Region-only deliverables as **defer to G0 answer**.
2. **Minors 16–17 need no guardian path and no legal opinion (Q-09, JF-05, REQ-CON-008).**
   - EPM states in its FAQ and Vägledning that a mature 15–17-year-old consents alone and that there is "inget stöd" for informing guardians or asking for their consent (E-07). EPL 18 § is substantively unchanged after 2027-07-01 (E-08).
   - Swedish trials recruited 15–19-year-olds nationally without parental consent (Topooco 2019), and 15–25-year-olds fully online (KI STAD) (E-10, E-11).
   - **Labels:** cut the `guardian_path` value of the minors' rule (it is already deferred); assume-default for the youth texts and the maturity record; drop JF-05's guardian sub-questions from the legal order.
3. **Orosanmälan is answered by Socialstyrelsen's 2026 handbook (JF-04).** Staff of healthcare authorities must report whether or not their activity is aimed at children, and the duty overrides secrecy (OSL 10 kap. 28 §) (E-13). **Label: assume-default** in the safety SOP (REQ-SAF-009). The only remaining point is a **confirm-fact** with the huvudman (whether KI staff count as an authority "vars verksamhet berör barn och unga"; the handbook says each authority assesses this itself).
4. **E-consent without BankID is ordinary, EPM-approved practice (Q-10, REQ-CON-003, REQ-ASM-009).**
   - EPM sets no format requirement (E-18).
   - NEXit Junior had high-school students text a number, get a link, and consent by pressing a button (E-19). KI's STAD (15–25) ran recruitment and consent entirely online (E-11). KI's own REDCap e-consent framework is not BankID-compatible and is approved for use at KI (E-20).
   - The plan's oral call + SMS link + web tick is already *stronger* than this practice. **Label: assume-default.**
   - The T2–T4 typed birth-year check (REQ-ASM-009) has no counterpart in the practice found. **Label: simplify (drop unless the PI or the ethics decision asks for it).**
5. **46elks says publicly that it is a telecom operator, needs no separate DPA, and should be listed as a *data controller* (RDR-21 pt 2, Q-04, JF-16, BL-39)** (E-36).
   - The plan makes an Art. 28(3) contract "mandatory" by G3, which may simply not be obtainable from this supplier.
   - **Labels:** confirm-fact (one e-mail to 46elks: will you sign an Art. 28 DPA, and can inbound message bodies be deleted through the API?), plus robust-design: keep content minimisation (neutral SMS, `dontlog=message`, no health words; REQ-PRV-001) so that the design is acceptable under either role.
   - This is a G3 blocker, so it is worth one e-mail now.
6. **Insurance is a one-e-mail fact (Q-19, JF-11).**
   - EPM: "För forskning som endast behandlar personuppgifter behövs sällan ett försäkringsskydd". Kammarkollegiet's SPS serves state authorities, and Löf covers research on patients (E-22).
   - Patientskadelagen 2 § treats a volunteer "försöksperson i medicinsk forskning" as a patient, for injuries "i samband med hälso- och sjukvård i Sverige" (E-23).
   - Universities differ on whether SPS covers research subjects (Uppsala has a dedicated policy; Lund says SPS does not apply) (E-24).
   - **Label: confirm-fact**, to Löf if Region Stockholm is huvudman or to KI's insurance office if KI is. There is no design impact beyond one sentence in the information texts.
7. **Retention wording can be made regime-proof (Q-40, Q-17(a), JF-20).**
   - Region BG-plan 3.0: raw data and consents "10 år efter projektavslut", and the frist must match the consent wording (E-29).
   - KI: research data kept for at least 10 years after the project, or after results are reported and the final financial report is made (E-30).
   - **Label: robust-design.** Notices say "minst tio år efter projektets slut, därefter enligt forskningshuvudmannens arkivregler", which is valid under both regimes and every reading of projektavslut. Q-40(a) then needs no decision before G2.
8. **Trial registration of the single-arm pilot is established KI practice (Q-18).**
   - KI groups registered single-group or non-randomised feasibility pilots on ClinicalTrials.gov (NCT04616157, NCT04771234), and KI/CPF and Linköping registered their digital youth trials prospectively on ISRCTN (E-25, E-11, E-19).
   - **Label: assume-default**: register the pilot before first consent; keep the gate (`sub_study.registry_required`).

## 2. Evidence entries

Each entry gives the source, a short quote, the strength, the plan items it bears on, what is already done or committed in practice, and a proposal label.

### A. Forskningshuvudman, controller and legal basis

**E-01. Joint KI–Region Stockholm guidance on choosing the applying forskningshuvudman.**
- **Source:** `https://staff.ki.se/media/157055/download` ("Vägledning – val av ansvarig forskningshuvudman vid …"); `https://staff.ki.se/choosing-the-responsible-research-principal-for-the-ethical-application`; `https://news.ki.se/new-guidance-for-choosing-an-applicant-entity-for-the-research-where-ki-collaborates-with-region-stockholm` (2025-09-26). Retrieved 2026-12-10 *(search snippet; page not fetched)*.
- **Quotes:**
  - "KI should generally be the applying research principal since most projects are coordinated by KI"
  - "Detta dokument syftar till att ge vägledning rörande när universitetet respektive vårdgivaren ska anges som ansvarig respektive övrig medverkande forskningshuvudman och effekterna av detta val"
  - Decisions are made "jointly by the FoUU group … in accordance with the regional ALF agreement"
- **Strength:** moderate.
- **Bears on:** Q-02, JF-15, Q-37, Q-38, Q-39, JF-17–JF-22.
- **Already done:** a standing joint guidance and decision forum exist; the choice is an institutional routine, not a legal question.
- **Label:** huvudman-decision (use this guidance at G0).

**E-02. The approved application names Region Stockholm as medelsförvaltare.**
- **Source:** `docs/evidence/source-documents/afa-ansokan-dnr-20260248.pdf`, p. 3 of 12.
- **Quote:** "Medelsförvaltare … Organisation REGION STOCKHOLM Institution Centrum för psykiatriforskning".
- **Strength:** strong.
- **Bears on:** Q-02, JF-15, Q-17, Q-39.
- **Already done:** the funds are administered by Region Stockholm/CPF.
- **Label:** keep as the Q-02 default (it matches the plan).

**E-03. BG-plan 3.0 §5 places archive responsibility by agreement, otherwise on the fund administrator.**
- **Source:** `docs/evidence/primary-sources/manual/region-stockholm-bg-plan-forskningsverksamhet-3.0.pdf`, §5, pp. 5–6.
- **Quotes:**
  - "Arkivansvaret ska regleras i avtal innan forskningsprojektet startar för att undvika osäkerhet kring handlingarnas proveniens."
  - "Om arkivansvaret inte reglerats genom avtal så faller ansvaret på den forskningshuvudman som förvaltar forskningsmedlen."
- **Strength:** strong.
- **Bears on:** Q-02, JF-15, JF-22, Q-39.
- **Already done:** the Region rule fixes a default without analysis.
- **Label:** assume-default. Archive responsibility follows Region Stockholm unless the G0 roles memo records an agreement.

**E-04. CPF is a joint KI–SLSO centre.**
- **Source:** `https://ki.se/cns/forskning/centrum-for-psykiatriforskning`, retrieved 2026-12-10 *(search snippet; page not fetched)*.
- **Quote:** the centre is "ett kunskapscentrum där KI och Stockholms läns sjukvårdsområde (SLSO) delar huvudmannaskapet".
- **Strength:** moderate.
- **Bears on:** Q-02, JF-15.
- **Already done:** both candidate huvudmän are institutionally present; either is plausible.
- **Label:** huvudman-decision.

**E-05. Comparable CPF and BUP studies choose the huvudman by care setting.**
- **Sources** (retrieved 2026-12-10, *search snippets; pages not fetched*):
  - KI BDD youth study: `https://ki.se/cns/forskning/centrum-for-psykiatriforskning/david-mataix-cols-forskargrupp/forskningspersonsinformation-for-vardnadshavare`, with the quote "Karolinska Institutet is responsible for processing personal data".
  - BUP Stockholm consent document for an internet-treatment study: `https://www.bup.se/contentassets/a406867a53c343b3ac53265776204902/05a-forskningspersonsinformation-och-samtycke-ungdom_ver2.pdf`, which names Region Stockholm as forskningshuvudman, with participants who are BUP patients.
- **Strength:** moderate.
- **Bears on:** Q-02, JF-15, Q-08, JF-01.
- **Already done:** when participants are patients in Region care, the Region is huvudman and journal notes are written as usual. When the study is a KI research project, KI is huvudman and controller.
- **Label:** huvudman-decision (informs the Q-02 choice; our participants are not patients).

**E-06. GDPR legal basis for public research bodies is public interest.**
- **Source:** `docs/evidence/primary-sources/auto-2026-12-10/guidance/etikprovningsmyndigheten/EPM-FAQ-rattslig-grund-personuppgifter-forskning.txt`.
- **Quote:** "För lärosäten och universitet och andra offentliga institutioner som har forskning som en av sina uppgifter är det nästan utan undantag den rättsliga grunden allmänt intresse som är aktuell vid personuppgiftsbehandling i samband med forskning."
- **Corroboration:** Karolinska Universitetssjukhuset (Region Stockholm) states that its research studies rely on "Allmänt intresse": `https://www.karolinska.se/om-oss/organisation/administrativa-verksamheter/Juridik/behandling-av-personuppgifter/` *(search snippet; page not fetched)*.
- **Strength:** strong (EPM), moderate (Karolinska).
- **Bears on:** Q-02 (`study.controller.gdpr_task_basis`), JF-06, REQ-CON-006.
- **Already done:** public-interest basis plus ethics approval is the norm; the plan already models it.
- **Label:**
  - assume-default for the basis;
  - confirm-fact for the exact national task provision: one question to the huvudman's DPO, which cites its standard wording;
  - no legal-opinion.

### B. Minors, information and consent

**E-07. EPM: mature 15–17-year-olds consent alone, and guardians are not informed.**
- **Sources:** `…/etikprovningsmyndigheten/EPM-FAQ-vem-ska-lamna-samtycke-barn-och-unga.txt`; `…/EPM-Vagledning-om-etikprovning.txt` (p. 39 of the printed guide).
- **Quotes:**
  - "För att säkerställa ungdomens rätt att fatta ett eget självständigt beslut om sitt deltagande ska vårdnadshavarna inte informeras om den planerade forskningen i dessa fall."
  - "I sådana fall finns det inget stöd för att även ge information till eller be om samtycke från vårdnadshavare. Det är forskarens ansvar att avgöra om en person mellan 15 och 17 år har förmåga att inse vad forskningen innebär."
- **Strength:** strong.
- **Bears on:** Q-09, JF-05, RDR-13, REQ-CON-008.
- **Already done:** EPM has a published position. The plan's RDR-13 pt 4 already cites it.
- **Labels:**
  - cut the `guardian_path` branch from REQ-CON-008. It is not required, and EPM says there is no support for it for mature minors; not-mature minors are excluded by default.
  - assume-default: the maturity assessment is a researcher's documented judgement (one coded record).

**E-08. EPL 18 § is unchanged in substance after SFS 2026:1229.**
- **Source:** `docs/evidence/primary-sources/manual/sfs-2003-460-konsoliderad-riksdagen-2026-12-10.txt`, 18 § in both wordings.
- **Quote (from 2027-07-01):** "Om forskningspersonen har fyllt 15 år men inte 18 år och inser vad forskningen innebär för hans eller hennes del, ska han eller hon själv informeras om och samtycka till forskningen på det sätt som anges i 16 och 17 §§."
- **Strength:** strong.
- **Bears on:** JF-05, RDR-13 pt 7.
- **Already done:** the only change is wording (and removal of the married-minor paragraph).
- **Label:** cut JF-05's minors sub-questions from the legal order; keep only a VER check of the transitional provision (already a G2 item).

**E-09. EPM on information for 15–17-year-olds and on turning an age threshold mid-study.**
- **Source:** `…/EPM-FAQ-barn-och-unga-inkluderas-i-forskning.txt`.
- **Quotes:**
  - "Information till denna åldersgrupp liknar forskningspersonsinformation till vuxna. De behöver få all relevant information om studien eftersom de själva ska samtycka till att delta."
  - On a child turning 15 during research: "För kliniska läkemedelsprövningar är det lagstiftat … I etikprövningslagen finns ingen sådan regel."
- **Strength:** strong for the information point; moderate for applying the threshold point to turning 18.
- **Bears on:** Q-09 (turning 18), REQ-CON-001 (adult and youth variants), REQ-CON-009.
- **Already done:** EPM expects near-adult information for 15–17, and no statutory re-consent at an age threshold.
- **Labels:**
  - simplify: write the youth variant as the adult text with plain-language edits, not a separate text set;
  - assume-default: no action at the 18th birthday (the plan's default; keep the daily recompute only if it is cheap);
  - defer any re-consent logic to the ethics decision (G2).

**E-10. Topooco et al. 2019 (JMIR; Linköping): ages 15–19, national recruitment, no parental consent.**
- **Source:** `https://www.jmir.org/2019/11/e13393` (J Med Internet Res 2019;21(11):e13393; PMID 31682572), retrieved 2026-12-10 *(search snippet; WebFetch refused for this host)*.
- **Quote:** "The study was offered at national level without the need for parental consent."
- **Strength:** moderate.
- **Bears on:** Q-09, JF-05, Q-16.
- **Already done:** an EPM-era Swedish internet-intervention RCT enrolled 15–17-year-olds on their own consent nationally.
- **Label:** assume-default (own consent; no guardian contact).

**E-11. KI/CPF STAD trial (Kvillemo et al., BMJ Open 2020): ages 15–25, everything online, KI as sponsor.**
- **Sources:** `https://pmc.ncbi.nlm.nih.gov/articles/PMC7228518/`; `https://www.isrctn.com/ISRCTN91048246`. Retrieved 2026-12-10 *(search snippets; pages not fetched)*.
- **Quotes:**
  - "Recruitment, informed consent, randomisation, intervention and follow-up will be implemented online."
  - "approved by the Swedish Ethical Review Authority (no. 2019–03249)"
  - Registry: sponsor Karolinska Institutet; carried out at STAD, Centre for Psychiatry Research; ages 15–25.
- **Strength:** moderate. The consent wording for under-18s was not visible; verify in the full text.
- **Bears on:** Q-09, Q-10, Q-16, Q-18, JF-05, REQ-CON-003.
- **Already done:** the same centre has run an EPM-approved, fully online, consent-to-follow-up trial for exactly this age band.
- **Label:** assume-default.

**E-12. Contrast: clinical youth trials with under-15s use both parents' consent.**
- **Source:** KI BDD study, participant information for ages 12–17, `https://ki.se/cns/forskning/centrum-for-psykiatriforskning/david-mataix-cols-forskargrupp/forskningspersonsinformation-for-ungdomar-12-till-17-ar-dysmorfofobi`, retrieved 2026-12-10 *(search snippet; page not fetched)*.
- **Quote:** "both you and both of your parents must give consent to the study".
- **Strength:** moderate.
- **Bears on:** Q-09.
- **Already done:** guardian consent is used where the age band reaches below 15 and participants are patients. That does not apply to 16–25-year-old workers.
- **Label:** no change (it explains why some protocols show guardian consent).

### C. Safety, orosanmälan and the journal question

**E-13. Socialstyrelsen 2026: healthcare authorities' staff must report, and the duty overrides secrecy.**
- **Source:** `…/guidance/socialstyrelsen/Socialstyrelsen-2026-4-10193_Anmala-oro-for-barn-handbok.txt`, sections "Hälso- och sjukvården och tandvården", "Andra myndigheter vars verksamhet berör barn och unga" and "Uppgifter som omfattas av sekretess".
- **Quotes:**
  - "Myndigheter inom hälso- och sjukvården och tandvården och de som är anställda där är skyldiga att genast anmäla … Detta gäller oberoende av om deras verksamhet riktar sig till barn eller inte."
  - "Den som är skyldig att anmäla till socialnämnden enligt 19 kap. 1 § SoL kan göra det utan hinder av sekretess. Det beror på att anmälningsskyldigheten bryter sekretessen mellan myndigheter med stöd av 10 kap. 28 § OSL."
  - "Varje myndighet behöver själv bedöma om den verksamhet man bedriver berör barn och unga".
- **Strength:** strong.
- **Bears on:** JF-04, Q-09, REQ-SAF-009, RDR-10.
- **Already done:** official guidance answers both the duty and the secrecy interplay.
- **Labels:**
  - assume-default: every study clinician treats themself as anmälningsskyldig, and the SOP says so;
  - confirm-fact: the huvudman's own assessment of whether KI-employed staff are covered;
  - no legal-opinion;
  - no system change beyond the existing coded safety record.

**E-14. EPM: unexpected findings must be planned for in the application.**
- **Source:** `…/EPM-FAQ-barn-och-unga-inkluderas-i-forskning.txt`.
- **Quote:** "Av ansökan om etikprövning behöver det framgå vilka bifynd som kan komma att hittas och hur dessa ska hanteras."
- **Strength:** strong.
- **Bears on:** RDR-10, REQ-SAF-009, Q-07.
- **Already done:** a safety and incidental-finding routine is a standard part of the application.
- **Label:** keep (an SOP, not software).

**E-15. Swedish internet-intervention trials screen out acute suicide risk and refer to care.**
- **Sources:** `https://www.frontiersin.org/articles/10.3389/fpsyt.2024.1341495/full` (Linköping ICBT secondary analysis) and `https://www.frontiersin.org/journals/psychiatry/articles/10.3389/fpsyt.2021.676962/full` (internet CBT-I clinic). Retrieved 2026-12-10 *(search snippets; pages not fetched)*.
- **Quotes:**
  - "before inclusion all participants completed a structured clinical interview where obvious suicidal intent lead to exclusion"
  - "if a patient indicates increased levels of suicidal ideation (above four points on MADRS-S item 9 …), a structured telephone interview is conducted"
- **Strength:** moderate.
- **Bears on:** RDR-12 pt 5, RDR-10, Q-07, REQ-ENR-004, REQ-SAF-008.
- **Already done:** acute risk as an exclusion criterion assessed by a clinician, plus phone follow-up, is the common pattern.
- **Label:** assume-default (the plan's RDR-12 pt 5 already matches). Keep REQ-SAF-008 (no suicide items in the platform). Note that a MADRS-S item-9 trigger would be an automated response-dependent alert, which is not allowed here (tier A); the human review queue is the plan's equivalent.

**E-16. Research inside care is journaled in the care provider's journal as usual.**
- **Source:** BUP Stockholm internet-treatment research information, `https://www.bup.se/contentassets/0b60e64f80fa40478887b2081d37268c/forskningspersonsinformation-bupie-fu-ungdomar-20230301.pdf` and related BUP documents, retrieved 2026-12-10 *(search snippets; pages not fetched)*.
- **Quote (snippet paraphrase):** staff "write journal notes as usual in healthcare", and participants "are also patients there".
- **Strength:** moderate.
- **Bears on:** Q-08, JF-01, RDR-11.
- **Already done:** where research is integrated with care, journaling stays in the vårdgivare's own journal system; the research platform does not become the journal.
- **Label:** robust-design. Keep RDR-11's default (no journal module; any individual clinical assessment or referral is journaled by the clinician's vårdgivare; the study system holds only a coded reference). This works whichever way JF-01(a)–(g) is answered. A legal opinion is needed only for JF-01(h) (MFA on the read link), and only if the huvudman classifies routine feedback as care. See §3 gap G-1.

**E-17. The PI's own published framing of internet psychological self-care.**
- **Source:** Läkartidningen, "Internetförmedlad psykologisk egenvård" (PI co-author), `https://lakartidningen.se/vetenskap/internetformedlad-psykologisk-egenvard/`, retrieved 2026-12-10 *(search snippet; page not fetched)*.
- **Quotes:**
  - "optimerad kognitiv beteendeterapi förmedlad via internet, där fortlöpande behandlarstöd inte är nödvändigt"
  - "Den hälso- och sjukvårdspersonal som i förekommande fall bedömer om en patient själv kan utföra en hälso- och sjukvårdsåtgärd måste även bedöma om det finns några risker med att åtgärden utförs som egenvård."
- **Strength:** weak for this study: it concerns care-delivered self-care, not research-only delivery.
- **Bears on:** Q-08, JF-01, RDR-01, Q-29.
- **Already done:** the PI's group already distinguishes self-care delivered within care from therapist-led treatment.
- **Label:** confirm-fact. Ask the PI whether the feedback in this study is "protokollstyrd forskningsåterkoppling", not vård, and record the answer in the roles memo. This is the cheapest way to settle the premise of JF-01(a).

### D. Consent mechanics and identity

**E-18. EPM: no format requirement for consent, but it must be documented.**
- **Sources:** `…/EPM-FAQ-kan-vi-anvanda-elektroniskt-samtycke.txt`; `…/EPM-Vagledning-om-etikprovning.txt` (pp. 37–38).
- **Quotes:**
  - "Det finns inget krav på visst format eller ens på skriftlighet. Den valda lösningen måste dock kunna säkerställa att det är rätt personer som samtycker samt att dessa har fått relevant information före samtycket."
  - "Det finns inte några specifika formkrav för information och samtycke."
- **Strength:** strong.
- **Bears on:** Q-10, REQ-CON-002, REQ-CON-003, JF-21, REQ-DAT-016.
- **Already done:** EPM leaves the method to the application.
- **Label:** assume-default.

**E-19. NEXit Junior (Linköping): SMS opt-in, web link, consent by button.**
- **Source:** Trials 2018 protocol `https://trialsjournal.biomedcentral.com/counter/pdf/10.1186/s13063-018-3028-2.pdf`; `https://www.isrctn.com/ISRCTN15396225`. Retrieved 2026-12-10 *(search snippets; pages not fetched)*.
- **Quotes:**
  - "Students who were interested texted a dedicated number. An automatic response linked to a webpage with trial information, where students gave informed consent by pressing a button."
  - Ethics: "Regional Ethical Committee in Linköping, Sweden (Dnr 2017/388-31)"
  - "prospectively registered (ISRCTN15396225)"
- **Strength:** moderate.
- **Bears on:** Q-10, REQ-CON-003, Q-18, RDR-03.
- **Already done:** an approved Swedish SMS-based youth trial used a lighter consent flow than this plan.
- **Label:** assume-default (the plan's flow is already stronger). This supports **simplify** for REQ-ASM-009.

**E-20. KI's REDCap e-consent framework: no BankID, approved at KI.**
- **Source:** KI Navigation Sheet – E-consent Framework, `https://staff.ki.se/media/170138/download`; `https://medarbetare.ki.se/media/170285/download`. Retrieved 2026-12-10 *(search snippets; pages not fetched)*.
- **Quotes:**
  - "E-consent may replace traditional paper consent if certain guidelines are followed and if e-consent falls within your study's ethics approval."
  - REDCap "is not compatible with BankID".
- **Strength:** moderate.
- **Bears on:** Q-10, JF-21, REQ-DAT-016.
- **Already done:** KI runs e-consent without e-ID as institutional practice.
- **Label:**
  - assume-default: no BankID;
  - JF-21 → confirm-fact: ask the archive (Regionarkivet or arkivet@ki.se) whether the immutable consent ledger plus a PDF/A rendering at archive export is an acceptable original, instead of commissioning a legal opinion.

**E-21. EPM on undue influence, employees and declined persons.**
- **Source:** `…/EPM-FAQ-vad-ar-otillborlig-paverkan.txt`.
- **Quotes:**
  - "Det är till exempel brukligt att tillfråga någon om att delta i en studie, inte att erbjuda någon att delta."
  - "Personer som befinner sig i beroendesituationer, exempelvis elever, patienter, brukare, anställda, ska försäkras om att deras situation i skola, vård, omsorg eller anställning inte påverkas …"
  - "Det är inte heller godtagbart ur ett forskningsetiskt perspektiv att på annat sätt registrera de personer som har avböjt deltagande."
- **Strength:** strong.
- **Bears on:** Q-16, Q-17(b), REQ-ENR-006, Q-36(b), RDR-12, WP08-T08.
- **Already done:** EPM's ethics line is to keep no identity register of decliners.
- **Labels:**
  - simplify: store no identity for people who decline at the call or at the consent link, only a non-identifying CONSORT count. Prospect identity rows then exist only for people still in the funnel, which shrinks gallringsframställan row A;
  - keep the neutral "tillfrågas" tone in texts and ads.

### E. Insurance

**E-22. EPM on insurance, Kammarkollegiet and Löf.**
- **Sources:** `…/EPM-Vagledning-om-etikprovning.txt` ("Försäkringar", p. 50); `…/EPM-Stodmall-forskningspersonsinformation_2026-07.txt`.
- **Quotes:**
  - "För forskning som endast behandlar personuppgifter behövs sällan ett försäkringsskydd. Statliga myndigheter tar bara försäkringar i särskilda fall. För sådana ändamål har Kammarkollegiet en försäkringstjänst …"
  - "Regionerna har sin försäkring, Patientförsäkringen, hos Regionernas Ömsesidiga Försäkringsbolag (LÖF). Denna försäkring omfattar också skador som kan uppstå i samband med forskning på personer som är patienter i hälso- och sjukvård."
  - Template: "Alla forskningspersoner ska ha ett heltäckande försäkringsskydd."
- **Strength:** strong.
- **Bears on:** Q-19, JF-11, REQ-CON-001.
- **Label:** confirm-fact.

**E-23. Patientskadelagen 2 § includes research volunteers.**
- **Source:** `https://data.riksdagen.se/dokument/sfs-1996-799.text`; `https://lagen.nu/1996:799`. Retrieved 2026-12-10 *(search snippet; page not fetched)*.
- **Quote:** "Med patient jämställs i denna lag den som frivilligt deltar som försöksperson i medicinsk forskning". The act applies to injuries "i samband med hälso- och sjukvård i Sverige".
- **Strength:** moderate. The statute snippet needs a VER check against the consolidated text.
- **Bears on:** Q-19, JF-11.
- **Already done:** statutory patient insurance can extend to research volunteers. Whether this study counts as "medicinsk forskning … i samband med hälso- och sjukvård" is for Löf to say.
- **Label:** confirm-fact (Löf).

**E-24. University practice on SPS for research subjects varies.**
- **Sources** (all retrieved 2026-12-10, *search snippets; pages not fetched*):
  - `https://www.uu.se/medarbetare/anstallning/anstallningsvillkor/forsakringar/forsakringar-for-icke-anstallda` (Uppsala: a specific SPS policy for research subjects where UU is sponsor);
  - `https://www.staff.lu.se/employment/insurance/insurance-research-subjects-and-test-subjects` (Lund: the SPS collective policies "do not apply");
  - KI 2022 personal-insurance guide `https://medarbetare.ki.se/media/742/download`: "Försökspersoner: Måste tillhöra svensk socialförsäkring och ingår i Särskilt Personskadeskydd" (predates the SPS 2025 terms);
  - Region Skåne research-insurance document (snippet): "all patients and healthy volunteers who take part in a clinical study conducted within Swedish healthcare are covered by a patient insurance under the Patient Injury Act".
- **Strength:** moderate.
- **Bears on:** Q-19, JF-11.
- **Already done:** each institution has a settled answer, so one e-mail retrieves it.
- **Label:** confirm-fact.

### F. Registration, reporting and the ethics process

**E-25. KI registers single-group feasibility pilots on ClinicalTrials.gov.**
- **Sources** (retrieved 2026-12-10, *search snippets; pages not fetched*):
  - `https://clinicaltrials.gov/study/NCT04616157`: KI, "All participants will receive ICBT-I for six weeks", ages 13–17, a feasibility trial;
  - `https://clinicaltrials.gov/study/NCT04771234`: KI, "a non-randomized treatment feasibility pilot testing a simplified, non-therapist-guided digital version of CBT-i".
- **Strength:** moderate.
- **Bears on:** Q-18, REQ-GOV-001…005 (registry gate), G2.
- **Already done:** KI groups in this field register non-randomised pilots.
- **Label:** assume-default: register the pilot before first consent. The Q-18 default stays; it no longer needs to be debated.
- **Note:** a KI recruitment ad for a 4-week digital sleep tool names the PI, but its link to NCT04771234 is unconfirmed: `https://news.ki.se/research-subjects-wanted/do-you-suffer-from-sleep-problems-and-want-help-in-english`.

**E-26. Reporting non-randomised pilots: adapt the CONSORT pilot extension.**
- **Source:** Lancaster GA, Thabane L. Guidelines for reporting non-randomised pilot and feasibility studies. *Pilot Feasibility Stud* 2019;5:114, `https://pmc.ncbi.nlm.nih.gov/articles/PMC6778655/`, retrieved 2026-12-10 *(search snippet; page not fetched)*.
- **Quote:** "using the CONSORT extension to pilot and feasibility trials as the basis for reporting such studies, with suitable adaptation of items where necessary … items about randomisation can be ignored in a before-after single-arm study".
- **Strength:** moderate.
- **Bears on:** Q-18, SRC-GUIDE-15 (TREND), WP18-T06.
- **Already done:** the pilot-specific reporting path is established practice.
- **Label:** simplify. Choose one reporting guideline for the pilot (TREND, as planned, or the adapted CONSORT pilot extension). Neither changes the system; the export already carries the CONSORT counts.

**E-27. EPM fees, time limits and the amendment threshold.**
- **Source:** `…/EPM-vanliga-fragor_all-FAQ.txt` and `…/EPM-FAQ-behover-jag-ansoka-om-andring.txt`.
- **Quotes:**
  - Fees: "Grundansökan … En [forskningshuvudman] 5 000 kr", "Flera 16 000 kr", "Ändringsansökan … 2 000 kr".
  - Time limits: "En grundansökan bör beslutas inom 60 dagar. En ändringsansökan bör beslutas inom 35 dagar."
  - "Exempel på ändringar som inte kräver en ändringsansökan: Ändringar som bara minskar risker; Ändringar av formalia i forskningspersonsinformationen; Tillägg av enstaka frågor …"
  - "Forskningshuvudmannen ansvarar för att bedöma om en ändringsansökan behöver göras."
  - New grundansökan for "ett nytt studieupplägg eller ny studiehypotes".
- **Strength:** strong.
- **Bears on:** Q-01, REQ-GOV-006, GC, §13.
- **Already done:**
  - The pilot (single-arm) and the RCT are different designs, so a separate RCT grundansökan is ordinary.
  - EPM publishes a three-way list of changes that require, may require, or do not require an amendment.
- **Labels:**
  - keep Q-01's separate RCT application;
  - simplify REQ-GOV-006: use EPM's three lists as the Kritisk-Studie trigger table, so most content edits are classed "no ändringsansökan" without a memo;
  - assume-default: fold the focus group into the pilot application if the PI prefers. This saves one 5 000 kr application and the separate G2b record, but it is the PI's call.

**E-28. The "ringa risk" exemption from 2027-07-01 does not reach this study.**
- **Source:** `…/EPM-nyhet-2026-07-23-kommande-andringar-etikprovningslagen-ringa-risk.txt`.
- **Quote:** "Undantagen gäller om uppgifterna som behandlas i forskningen – avser en forskningsperson som fyllt 18 år och uppgifterna lämnas av personen efter att hen givit sitt samtycke … Undantagen gäller endast under förutsättning att risken … är ringa."
- **Strength:** strong.
- **Bears on:** Q-01, JF-05.
- **Already done:** the exemption concerns sensitive-data processing with low risk and adults. The pilot and RCT include an intervention and 16–17-year-olds.
- **Label:** cut any further analysis of the exemption. There is no design impact.

### G. Archive, retention, DMP and research secrecy

**E-29. BG-plan 3.0 retention rows already answer most of the Q-40 wording.**
- **Source:** `…/manual/region-stockholm-bg-plan-forskningsverksamhet-3.0.pdf`, pp. 7–12.
- **Quotes:**
  - Raw data: "Bearbetningsmaterial / Primärdata / Rådata / Databas … 10 år efter projektavslut … Rådatamaterial som är unikt eller har värde för framtida forskning bevaras. Motivering ska finnas."
  - "Om samtycken har inhämtats i samband med insamlandet ska tidsfristen överensstämma med formuleringen på samtyckena."
  - "Samtycken / Medgivanden: 10 år efter projektavslut"
  - "Webbsida för forskningsprojektet: Bevaras … Webbsidan ska arkiveras om Region Stockholm är huvudman för projektet."
  - "personuppgiftsavtal (PUBA): bevaras om myndigheten är uppdragsgivare"
  - "Patientjournaler i original bevaras hos respektive vårdgivare."
- **Strength:** strong.
- **Bears on:** Q-40, Q-17(a), JF-20, REQ-OPS-013, RDR-18.
- **Already done:** the Region plan sets 10 years and ties it to the consent wording.
- **Labels:**
  - robust-design for the notice wording ("minst tio år efter projektets slut");
  - keep REQ-OPS-013 (web capture) only if Region Stockholm is huvudman; otherwise defer it to the KI rule;
  - Q-40(b) (bevaras because unique): defer to G4, since BG-plan allows a later decision "efter kontakt med Regionarkivet".

**E-30. KI's research-data rule: at least 10 years.**
- **Sources:** `https://staff.ki.se/how-do-i-archive-research-data`; `https://staff.ki.se/archiving-and-registration-of-research-documents`. Retrieved 2026-12-10 *(search snippets; pages not fetched)*.
- **Quotes:**
  - "Research data must be saved for at least 10 years of the conclusion of a research project."
  - Data may be disposed of "no earlier than 10 years after the results have been reported and published, and after a final financial report has been made".
  - Contact arkivet@ki.se.
- **Strength:** moderate.
- **Bears on:** Q-40, Q-17, Q-39, JF-20.
- **Already done:** KI has the same 10-year floor and a standard archive-delivery routine.
- **Label:** robust-design (same notice wording works under KI).

**E-31. ARK 2026/112 lets the samråd scale its rules to retention.**
- **Source:** `…/manual/region-stockholm-ark-2026-112-regler-it-system-arkivering.pdf`, p. 3, footnote 1.
- **Quotes:**
  - "Vid samrådet görs en bedömning av i vilken utsträckning kraven är relevanta"
  - "Vissa regler kan vara mindre relevanta om all information är gallringsbar och har en kortare gallringsfrist."
- **Strength:** strong.
- **Bears on:** Q-37, Q-17(e), WP16, WP19.
- **Already done:** Regionarkivet decides the relevance of rules 1–7 in the samråd itself.
- **Labels:**
  - confirm-fact: put the "which rules apply to a 3-year study system whose data is exported and then gallras" question in the G0 samråd request, rather than building all seven rules up front;
  - defer rule 5 to 7 tooling (type-level gallring marking, periodic avställning) until Regionarkivet answers.

**E-32. Utlån to a private actor needs regionfullmäktige.**
- **Source:** `…/manual/region-stockholm-rs-2019-0549-riktlinje-informationshantering-arkiv.pdf`, §2.8.
- **Quote:** "Vid utlån till en privat aktör krävs ett beslut av regionfullmäktige." Also: "Utlån innebär att en myndighet överlåter hanteringen av handlingar/information till en annan myndighet eller till en privat aktör, enligt avtal, under en viss tid."
- **Strength:** strong.
- **Bears on:** JF-17, Q-03, Q-23, RSK-24.
- **Already done:** the rule exists. Whether processor operation is "överlåter hanteringen" is Regionarkivet's own guideline to interpret.
- **Label:** confirm-fact. Ask Regionarkivet in the G0 samråd request. Commission a legal-opinion only if Regionarkivet says it is utlån.

**E-33. Research secrecy and disclosure use standard templates.**
- **Sources:** Umeå University, "Mall – förenklad sekretessprövning vid utlämnande av forskningsdata till annan svensk myndighet", `https://www.umu.se/ubnoy/globalassets/forskarwebb/planera-och-genomfora/hantera-forskningsdata/mall-forenklad-sekretessprovning-vid-utlamnande-av-forskningsdata-till-annan-svensk-myndighet-250612.pdf`; SND checklist `https://snd.gu.se/sites/default/files/2023-11/2023-11-07_Checklista_för_utlämnande_av_data_med_personuppgifter%C2%A0.pdf`. Retrieved 2026-12-10 *(search snippets; pages not fetched)*.
- **Quote:** "if it is clear that individuals or their relatives will not suffer harm, the research and statistics confidentiality does not prevent release" (the OSL 24 kap. 8 § test; SND snippet).
- **Strength:** moderate.
- **Bears on:** Q-18 (IPD access), RDR-18 pt 9, Q-38.
- **Already done:** Swedish universities use template-based secrecy assessments for disclosure.
- **Label:** assume-default: use the huvudman's template at the time of a request; no system function beyond the existing export.

**E-34. KI's DMP practice.**
- **Source:** `https://staff.ki.se/guidelines-for-research-documentation-and-data-management`; `https://staff.ki.se/data-management-plans`. Retrieved 2026-12-10 *(search snippets; pages not fetched)*.
- **Quote:** "KI recommends that all research projects use data management plans … The responsible researcher must develop and continuously update the data management plan".
- **Strength:** moderate.
- **Bears on:** WP19, WP16.
- **Already done:** a standard tool (DMPonline) and template exist.
- **Label:** assume-default: one DMP in the huvudman's standard template, with no bespoke document.

### H. Outsourcing, storage, SMS and DPIA

**E-35. KI already stores sensitive research data with external processors under a PUB-avtal.**
- **Sources:** `https://staff.ki.se/store-and-share-files`; `https://staff.ki.se/faq-on-the-gdpr`. Retrieved 2026-12-10 *(search snippets; pages not fetched)*.
- **Quotes:**
  - OneDrive and Teams/SharePoint are marked approved for sensitive personal data.
  - "A person or organization outside of KI that processes personal data that KI is controller for is to be considered as a processor to KI. … a data processing agreement must be established between the parties."
- **Strength:** moderate.
- **Bears on:** JF-02, Q-03, Q-04, Q-26, RDR-21 pt 3.
- **Already done:** the huvudman organisations already outsource the storage of sensitive research data to external processors under standard agreements and OSL 10 kap. 2 a § (in force since 2023-07-01; prop. 2022/23:97 on file).
- **Labels:**
  - simplify JF-02 to a confirm-fact with the huvudman's DPO and legal function: does their standard PUB-avtal plus 10 kap. 2 a § cover a Swedish IaaS host and a Swedish backup provider?
  - keep the legal-opinion only for (iii) 46elks inbound bodies and (iv) the owner's decrypting CLI access (see E-36), where practice gives no answer.

**E-36. 46elks' public position: telecom operator, no separate DPA, list it as controller.**
- **Source:** `https://46elks.com/gdpr`, retrieved 2026-12-10 *(search snippet; page not fetched)*.
- **Quotes:**
  - "it is not necessary for you to have a separate agreement with us to comply with GDPR, the general Terms and the LEK and PTS rules replace a separate agreement"
  - "46elks should be listed as a data controller in your process".
- **Corroboration:** a Swedish school-health journal vendor's DPA appendix lists "46Elks AB" as a sub-processor for "SMS-tjänst för utskick" *(search snippet)*.
- **Strength:** moderate.
- **Bears on:** RDR-21 pt 2 and 8, Q-04, JF-16, BL-39, REQ-PRV-001, G3.
- **Already done:** the vendor's default is controller status under LEK, while some Swedish health-IT customers nonetheless treat it as a sub-processor.
- **Labels:**
  - confirm-fact (46elks: will you sign Art. 28 terms for message content and stored inbound bodies? can inbound bodies be deleted by API?);
  - robust-design (keep the minimisation so the design holds under either role);
  - huvudman-decision if 46elks refuses: either accept the operator-controller analysis that RDR-21 pt 2 already allows as an alternative, or choose another SMS provider. This is the one finding in the dossier with a hard G3 dependency.

**E-37. DPIA: required by IMY's list, and SLSO requires one for every study it leads.**
- **Sources:** `…/guidance/imy/IMY-forteckning-art-35-4-konsekvensbedomning.txt`; SLSO data-request form `https://www.battreberoendevard.regionstockholm.se/497adf/globalassets/verksamheter/battre-beroendevard/dokument/ansokan-om-utlamning-av-personuppgifter---journalinformation-for-forskning-slso.pdf` *(search snippet; page not fetched)*.
- **Quotes:**
  - IMY: "ska en konsekvensbedömning … göras om den planerade behandlingen uppfyller minst två av följande kriterier: … 4. behandlar känsliga personuppgifter … 7. … sårbara, till exempel barn, anställda …"
  - SLSO: "A impact assessment must be made for all research studies where SLSO is the research organisation" (snippet translation).
- **Strength:** strong (IMY), moderate (SLSO).
- **Bears on:** M-DPIA, Q-26, RSK-15.
- **Already done:** the DPIA is mandatory and the huvudman has its own template and routine.
- **Labels:**
  - keep the DPIA;
  - simplify the plan's own DPIA input to the huvudman's template, rather than a parallel EDPB-template document.

### I. Recruitment and social media

**E-38. Swedish youth internet-intervention trials recruited through social-media ads.**
- **Source:** Mechler J et al., *Lancet Digit Health* 2022;4(8):e594–e603, `https://discovery.ucl.ac.uk/10152064/1/1-s2.0-S2589750022000954-main.pdf`, retrieved 2026-12-10 *(search snippet; page not fetched)*.
- **Quote:** "recruited nationwide in Sweden through advertisements on social media, as well as contacts with junior and senior high schools, youth associations, social workers, and health-care providers" (ages 15–19).
- **Strength:** moderate.
- **Bears on:** Q-16, JF-10.
- **Already done:** social-media ads to 15–19-year-olds were ordinary before the DSA's minors rules applied. The plan's choice to target paid ads at 18–25 only follows DSA Art. 28(2) and is stricter than that earlier practice.
- **Labels:**
  - assume-default: keep Q-16's 18–25-only targeting and the workplace and union channels for 16–17;
  - simplify JF-10: no legal opinion. Use the platform's EU ad policy and the DSA text already on file, plus the zero-spend review (W-07).
- **Evidence tip:** Meta's EU Ad Library shows "targeting parameters used, such as age, gender, location" for EU ads (`https://about.fb.com/news/2023/08/new-features-and-additional-transparency-measures-as-the-digital-services-act-comes-into-effect/`, *search snippet*), which gives a free archive of the ad as run.

### J. MDR stance

**E-39. EPM's MDR route exists, and no Swedish behavioural trial run as an MDR investigation was found.**
- **Source:** `…/etikprovningsmyndigheten/EPM-medicintekniska-produkter.txt`.
- **Quote:** "Enligt båda förordningarna ska sponsor anmäla eller ansöka om prövning av en medicinteknisk produkt … via EU-portalen EUDAMED … skicka handlingarna till Läkemedelsverket."
- **Strength:** strong for the route. Weak for practice: absence of evidence (searches for Swedish digital CBT or SMS trials run as MDR clinical investigations found none).
- **Bears on:** RDR-01, T19, RC-27.
- **Already done:** comparable Swedish digital behavioural trials (STAD, NEXit Junior, Topooco, Mechler) appear to have run under EPL approval alone.
- **Label:** keep the RDR-01 memo. It is a CLAUDE.md non-negotiable (T19), so any change is an owner decision. The memo can be short: cite MDCG 2019-11 rev.1 and the intended-purpose statement; no external opinion is needed.

### K. Funder

**E-40. Afa requires annual and final reports.**
- **Source:** Läkartidningen news on Afa research funding, `https://lakartidningen.se/nyheter/afa-forsakring-satsar-pa-forskning-om-arbetsformaga-och-sjukfranvaro/`; Afa FoU information sheet `https://afaforsakring.se/dokument/y3hijq1uwp18a9v3gpv4/F6460_FoU-informationsblad_2024.pdf`. Retrieved 2026-12-10 *(search snippets; pages not fetched)*.
- **Quote:** "Forskarna måste varje år skicka in en rapport och när de är klara en slutrapport."
- **Strength:** moderate.
- **Bears on:** Q-20, Q-25, JF-13, RDR-22 pt 5.
- **Already done:** Afa has a standard reporting cycle and an information sheet for grant holders.
- **Label:** confirm-fact. One e-mail to Afa FoU: the slutrapport deadline, and whether a change of technical platform must be reported. Drop JF-13 from the legal order.

## 3. Gaps: where practice was not found

- **G-1. Research-only clinician feedback, journal or not (JF-01).** No public Swedish protocol or participant information found states that clinician messages in a *research-only* internet or SMS intervention were kept out of a patient journal. Practice found covers research *inside* care (journaled; E-16).
  - **Robust-design** (E-16) avoids needing the answer for the build.
  - The remaining narrow question is JF-01(h), MFA on the read link. It matters only if the huvudman classifies routine feedback as care; that classification is a huvudman-decision informed by the PI's confirm-fact (E-17).
- **G-2. 46elks's Art. 28 position.** Found only the vendor's own page (E-36); no public-sector DPA with 46elks was found. Hence confirm-fact.
- **G-3. Whether processor operation is utlån (JF-17).** No Region Stockholm or other region guidance found that answers it. Regionarkivet owns the guideline, hence confirm-fact in the samråd (E-32).
- **G-4. Consent of under-18s in the KI STAD 15–25 trial.** The protocol's consent wording for 15–17 was not visible in the snippets. Verify in PMC7228518; it is the closest in-house precedent.
- **G-5. Platform and SMS provider used by comparable trials.** NEXit Junior used an automated SMS service, but the provider was not named in the snippets. No comparable trial naming 46elks was found.
- **G-6. Unreachable hosts.** WebFetch was refused for jmir.org and medarbetare.ki.se. For full-text verification, the hosts in §0 would need allowing in the session's network settings.

## 4. Proposed effect on the open-question list (summary)

| Plan item | Practice evidence | Proposed label | Effect |
|---|---|---|---|
| Q-02 / JF-15 | E-01–E-05 | huvudman-decision (default Region Stockholm, decided via the joint KI–Region guidance at G0) | Determines whether Q-17(b–e), Q-37–Q-39 and JF-17–JF-22 exist at all; build archive features robustly meanwhile |
| Q-02 task basis | E-06 | assume-default + confirm-fact (DPO) | No legal opinion |
| Q-09 / JF-05 / REQ-CON-008 | E-07–E-12 | cut guardian path; assume-default own consent, maturity as a coded judgement, youth text = adapted adult text; no action at 18 | Removes guardian records and JF-05 minors sub-questions |
| JF-04 | E-13 | assume-default + confirm-fact (KI coverage) | No legal opinion; SOP only |
| Q-07 / RDR-12 pt 5 / RDR-10 | E-14, E-15 | assume-default (matches practice) | None |
| Q-08 / JF-01 / RDR-11 | E-16, E-17 | robust-design + confirm-fact (PI); legal-opinion only for (h) if feedback is classed as care | Narrows the G2 opinion |
| Q-10 / REQ-CON-003 | E-18–E-20 | assume-default (no BankID) | None |
| REQ-ASM-009 | E-19, E-11 | simplify (drop unless the PI or the ethics decision asks for it) | Removes a pub_* function and its texts |
| Q-17(b) / REQ-ENR-006 / Q-36(b) | E-21 | simplify (no identity for decliners) | Shrinks the gallringsframställan row and the side table |
| Q-19 / JF-11 | E-22–E-24 | confirm-fact | No legal opinion |
| Q-18 | E-25, E-26 | assume-default (register the pilot); simplify (one reporting guideline) | None |
| Q-01 / REQ-GOV-006 | E-27, E-28 | keep separate RCT application; simplify the change triggers to EPM's three lists | Fewer CHG memos |
| Q-40 / Q-17(a) / JF-20 | E-29, E-30 | robust-design ("minst tio år") | Q-40(a) no longer blocks G2 |
| Q-37 / ARK 2026/112 rules 5–7 | E-31 | confirm-fact in the samråd; defer tooling | Possibly drops type-level gallring tooling |
| JF-17 | E-32 | confirm-fact (Regionarkivet) | Legal opinion only if Regionarkivet says utlån |
| JF-02 | E-35 | simplify to confirm-fact for (i) and (ii); legal-opinion kept for (iii) and (iv) | Narrows the G0 opinion |
| RDR-21 pt 2 / JF-16 / Q-04 | E-36 | confirm-fact + robust-design; huvudman-decision if 46elks refuses | G3 risk surfaced early |
| M-DPIA | E-37 | keep; simplify to the huvudman's template | Less duplicate documentation |
| Q-16 / JF-10 | E-21, E-38 | assume-default; no legal opinion | None |
| RDR-01 | E-39 | keep (non-negotiable T19; owner decision needed for any change) | None |
| Q-20 / Q-25 / JF-13 | E-40 | confirm-fact (Afa FoU) | Drops JF-13 |
| WP19 DMP | E-34 | assume-default (huvudman template) | None |

**Owner decision needed.** Nothing above breaks a CLAUDE.md non-negotiable. Two items sit next to one:
- **RDR-01/T19:** keep as is.
- **The Region archive rules:** these are a non-negotiable *only if* a Region Stockholm authority is forskningshuvudman, which is why Q-02 is the first decision to take.
