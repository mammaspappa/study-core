# Journal conduit: three additions (owner direction 2026-12-11, "yes, draft those three additions")

Context: the owner asked whether a conduit between the study system and the clinicians' journal system would reduce switching between two systems. Answer given: keep the study system journal-free (RDR-11; non-negotiable "No journal"); if JF-01 finds journal duty, plan either (i) a link with no data transfer, if journaling is rare, or (ii) a one-way copy triggered by one deliberate click of the named clinician, if routine feedback is care; never a two-way sync. Nothing is built now; the additions make the lawyer, KI and the PI answer with the conduit in mind. No decision is taken for the controller; no IPS edit (a built conduit would be a new function: IPS §3 row and T19 first).

## 1. JF list (`docs/governance/frågor-till-juridisk-bedömning.md`), JF-01

New sub-question after h):

- i) Om journalplikt finns för någon av a–d: får klinikern, med ett eget avsiktligt klick per post, låta studiesystemet skicka ett utkast till en journalanteckning (text, datum, kliniker och studiekod) till vårdgivarens journalsystem, där klinikern granskar och signerar den? Inget förs i motsatt riktning, och studiesystemet sparar bara den kodade referensen (f). Vilken sekretessbrytande bestämmelse och vilken rättslig grund enligt dataskyddsförordningen krävs för att uppgifterna lämnas från KI:s forskning till vårdgivaren (SRC-LAW-17; SRC-LAW-02), och måste informationstexten och etikansökan beskriva överföringen? Om journalföringen bara gäller enstaka säkerhetskontakter och remisser: räcker då en länk som öppnar journalen på rätt person utan att några uppgifter förs över?

New bullet under "Varför det spelar roll för systemet", after the bullet that begins "Om rutinmässig återkoppling är vård":

- Svaret på i avgör hur klinikern slipper skriva samma sak i två system: en länk utan överföring om journalföringen är sällsynt, eller en envägskopia som klinikern själv utlöser om den rutinmässiga återkopplingen är vård (RDR-11). Studiesystemet förblir utan journalmodul i båda fallen. Ingen av dem byggs innan JF-01 är besvarad och ägaren har valt; en byggd koppling är en ny funktion som först kräver en rad i avsiktsförklaringens §3.

## 2. RDR-11 (`docs/regulatory-decision-records.md`), "Revisit when"

Append after the sentence that ends "…adding one would be an owner decision under the No-journal non-negotiable (…)":

The planned answer to the double work of two systems, if the clinicians must journal, is a conduit that keeps the study system journal-free (owner direction 2026-12-11, journal conduit): (i) if journaling is rare (only safety contacts and referrals), a link from the participant's page in the study system that opens the vårdgivare's journal at the right person through the study code, with no data transferred; (ii) if routine feedback is care, a one-way copy: one deliberate click by the named clinician sends a draft entry (text, date, clinician, study code) to the vårdgivare's journal, where the clinician reviews and signs it; the study system keeps only the coded reference, writes an audit row, and nothing flows back. Nothing flows from the journal into the study system in either case. Either is a new function: it needs a row in intended-purpose-statement §3 and the T19 steps before it is built, a data flow in the roles memo §11.2 and a DPIA line, and (ii) also needs the legal basis JF-01 i asks for. Which journal system the clinicians use decides what is feasible (Q-08). Neither is built until JF-01 is answered and the owner has chosen.

## 3. Q-08 (plan §15) and the G0 pack (FH-05 and §7 row Q-08)

Plan §15 Q-08, question cell, append: "Which journal system would the clinicians write in, and can it receive a draft entry through an interface or open a person from a link (the conduit options of RDR-11; JF-01 i)?"
Plan §15 Q-08, default cell, append: "; no conduit to a journal is built before JF-01 is answered (RDR-11)".

G0 pack FH-05, Vad: add "Vilket journalsystem skulle klinikerna skriva i, och kan det ta emot ett utkast till journalanteckning via ett gränssnitt eller öppnas på rätt person via en länk (kopplingsalternativen i RDR-11; JF-01 i)?"
G0 pack §7 row Q-08, question cell: add "Vilket journalsystem, och kan det ta emot en envägskopia eller en länk (RDR-11)?"
