# Design basis method — Afa Dnr 20260248 study system

**Version:** 0.1 (DRAFT)

The method follows the owner's directions of 2026-12-10. The working criteria in §4 were drafted by Claude Code and await the owner's adoption (see `../progress.md`). Nothing in this document is a legal opinion, an approval or a decision for the controller.

**Date:** 2026-12-10
**Binds to:**

- `../progress.md`: the owner's directions of 2026-12-10, "practice and budget", "stricter reading by design" and "document the design basis";
- `design-basis-register.md` v0.1;
- `../implementation-plan.md` v0.8: §4 pt 8, §6, §13 and WP19-T17;
- `../regulatory-decision-records.md` v0.8: rule 5 and RDR-18 pt 8;
- `../claude-code-playbook.md` v0.6: §2.9, §6 and §8;
- `../traceability-matrix.md` v0.7: REQ-DOC-010;
- `../governance/g0-beslutsunderlag.md` v0.4: PU-13, §6 and §8;
- `../governance/roller-och-dataflöden.md`: §3.6 and §6.1.

---

## 1. Purpose

Many questions about what a rule requires are settled in this plan without a legal opinion and without an authority's decision. There are three ways to do that:

- follow what is already done (existing practice);
- build a design that works whatever the answer is (robust design);
- build for the stricter reading where that costs little (owner direction 2026-12-10).

This method says when each way may be proposed, who decides, and how each choice is recorded in `design-basis-register.md`. The aim is that a later inquiry can be answered from the record alone:

- what was proposed and on what basis;
- what evidence was used, and who checked it and when;
- who decided to build it, and who decided that the processing runs that way;
- what was deliberately not done (for example, no legal opinion was sought) and what that would have cost;
- what would make us revisit the choice.

**Who may ask:**

- the forskningshuvudman, and the controller and its data protection officer;
- Integritetsskyddsmyndigheten;
- Överklagandenämnden för etikprövning, which supervises compliance with the ethics review act and with approval conditions (34 §; SRC-LAW-01, PRIM);
- Etikprövningsmyndigheten, which reviews applications and amendments;
- the archive authority (Regionarkivet or Riksarkivet);
- the funder, Afa Försäkring, under its grant conditions;
- the sponsor's internal audit;
- Läkemedelsverket, if the MDR position (RDR-01) is ever questioned.

## 2. Why the plan works this way, and who decides

**The owner's direction on practice and budget (2026-12-10, recorded in `../progress.md`).**

> "Remember this is a small project with a limited budget, some corners might have to be cut, needless debate of regulations need to be avoided. Perhaps answers can be found by looking at what is being done already."

**The owner's direction on the stricter reading (2026-12-10, recorded in `../progress.md`).**

> "If there is a question that is difficult to answer but design implications are minor in scope (such as archiving an extra field from material that is already being archived), then perhaps we should solve that question via design and not legal advice or similar. Meaning we should always, in these instances, default to the stricter interpretation of the relevant regulatory framework."

**The owner's direction on documentation (2026-12-10, recorded in `../progress.md`).**

> "All these considerations: leaning on practice and defaulting to stricter if implication small, should be documented, so that any inquiry post design can be adequately answered."

**What GDPR asks of the controller.** Article 25(1) requires the controller to implement appropriate technical and organisational measures, "[t]aking into account the state of the art, the cost of implementation and the nature, scope, context and purposes of processing as well as the risks of varying likelihood and severity for rights and freedoms of natural persons posed by the processing". Article 5(2) makes the controller "responsible for, and be able to demonstrate compliance with, paragraph 1 ('accountability')". The register is one way the controller can show this for the study system's design. Source: SRC-LAW-02, status EXT; on-file text `../evidence/primary-sources/auto-2026-12-10/eu/GDPR_2016-679_OJ-L119-2016_32016R0679_EN.txt`, Articles 5 and 25.

**Cost has a limited role.** Cost is weighed only when choosing among measures that meet the principles. Cost and practice never justify a lenient reading of a principle in Article 5(1) or of a data subject's right on their own: such a reading needs the controller's decision (step 5 or step 6 below).

**Who decides.**

- **The owner is the developer** (`../governance/roller-och-dataflöden.md` §6.1). The owner is neither controller nor, by default, processor. The processor is Klara Psykiatri AB.
- **A register entry is the developer's proposal.**
- **The owner's adoption** decides only that the design is built that way in development and CI.
- **The controller decides** whether the processing runs that way, by confirming the entry (§7). Within the controller, each framework has its own deciding role (§6).
- **Nothing reaches production on the owner's word alone.**

**What the method does not do: lower a requirement.**

- A stricter reading only adds protection.
- A reading that rests on a lenient practice is put to the controller as a decision, with the practice as the recommended default.

## 3. Decision order

For each question about what a rule requires, take the first step that applies.

| Step | When | What the developer proposes | Record |
|---|---|---|---|
| 1. Settled | An RDR, an approval, a decision of the body entitled to decide, a signed agreement, or a row of `../verification/source-verification-checklist.md` already states the answer | Follows it | That document; no register entry |
| 2. Practice, no less strict | Existing practice answers the question, its answer is at least as strict as the other plausible readings, and at least one practice source comes from levels 1–3 below | Follows the practice | Register entry, basis `practice` |
| 3. Stricter reading | Practice is missing, unclear, or relies on a lenient reading, and all five criteria in §4 hold | Builds for the stricter reading | Register entry, basis `stricter-reading`; any practice is cited as context |
| 4. Robust design | One design works under every plausible reading, but not all five criteria in §4 hold (for example, the cost is above the threshold) | That design, with its cost. The owner decides whether to build it. | Register entry, basis `robust-design` |
| 5. Practice, lenient | Practice relies on a lenient reading, the stricter reading is not minor, and at least one practice source comes from levels 1–3 | Puts the practice to the controller as a decision, with the practice as the recommended default | Register entry, basis `practice-lenient` |
| 6. Ask | None of the steps above applies | Asks the one person who can answer | A plan §15 Q row or `../governance/frågor-till-juridisk-bedömning.md`; an RDR once answered |

**Step 6, in practice.** It has three routes:

- **Confirm a fact:** one person confirms it in one email or meeting.
- **Huvudman decision:** the forskningshuvudman decides, and the question carries a recommended default.
- **Legal opinion:** the forskningshuvudman decides whether to order one (playbook §8; G0 criteria 3 and 16).

The method may propose closing a Q row or a JF sub-question by design. Closing it is the forskningshuvudman's decision, taken by confirming the entry. Until then the Q row or JF sub-question stays open in the plan, marked "proposed closed by DBR-nnn".

**Every step goes through change control.** A design change made under any step still goes through its change class, the playbook §3 tripwires and the archive check in plan §13. An entry never replaces them.

**Where practice comes from.** In falling order of weight:

1. The forskningshuvudman's own guidance, routines, templates and decisions (KI or Region Stockholm).
2. Guidance from the authority that supervises the rule: IMY, Överklagandenämnden or Etikprövningsmyndigheten, Riksarkivet or Regionarkivet, MDCG.
3. Published comparable trials (protocols and papers).
4. The owner's systems in production (Egenvård, journalsystem). These systems are code donors and run in a different legal setting: care and commercial delivery, not a public-authority research controller. A level-4 source therefore never supports step 2 or step 5 on its own.

**How a practice claim is recorded.** It is used only with all of the following:

- its source;
- a short verbatim quote;
- the date the source was checked and who checked it;
- a strength label: `strong`, `moderate` or `weak`.

Where the source can be filed, a copy goes under `../evidence/` with its SHA-256. A claim that cannot be traced to a source is not practice.

## 4. Stricter reading by design: the five criteria

This section is the canonical wording. It elaborates the working criteria recorded beside the owner's direction in `../progress.md`, and it awaits the owner's adoption there.

**What "stricter" means.** The stricter reading is the one that gives more protection to the people and interests the rule protects. Where a rule's purpose is preservation, as in archive law, the stricter reading is the one that preserves more. In every case it must also meet every other framework involved (criterion 2).

A question is closed by design with the stricter reading only when all five criteria hold.

1. **Interpretive.** The uncertainty is about what a rule requires or whether it applies. It is not:
   - a fact that only a named party holds;
   - an approval, permit, registration, contract or role assignment;
   - a decision reserved in §5.
2. **One stricter reading satisfies every framework involved.** If the stricter reading under one framework conflicts with another, there is no single stricter reading. The question then stays open, narrowed. Typical conflicts:
   - archive retention against GDPR minimisation or storage limitation;
   - erasure or objection (GDPR Art. 17 and 21; RDR-15) against archive retention;
   - audit or security logging against minimisation;
   - anything beyond what the approved application and approved information texts describe, against the ethics approval;
   - secrecy against a duty to disclose;
   - extra burden on participants or prospects.
3. **The design change is minor.** It stays within the existing functions: no new row in `../intended-purpose-statement.md` §3, and no T19. It adds none of the following:
   - a data item about any data subject (participants, prospects, guardians, staff);
   - a text or step for participants or prospects;
   - a data flow, recipient or sub-processor;
   - a breach of a non-negotiable or invariant in `../../CLAUDE.md`.

   It hits no playbook §3 tripwire that only a new RDR could scope. The working threshold is about 3 person-days one-off, including tests and documentation, with negligible recurring effort.

   A tripwire that an existing RDR scopes may still apply. For example, T13 covers retention, archive format and the retention map, and RDR-18 scopes them. The change then goes through that tripwire's routine, for T13 the archive check, and the entry names the CHG and the result.
4. **Reversible.** If a later answer allows less, the extra can be dropped without touching participant data. The entry says when the point of no return falls. For example, once an archive package has been delivered, removing material from it needs a gallringsbeslut. The stricter reading is therefore adopted before that point, or not under this criterion.
5. **Recorded.** The register entry names the reading adopted ("stricter reading adopted by design") and the controller's confirmation (§7), so that it can be relaxed later by a superseding entry.

**The rule cuts both ways.** An item may have been closed by assuming the lenient reading. If the stricter reading meets criteria 1–4, the stricter reading is proposed instead, and the entry states the effort it adds. If the stricter reading is not minor, the item goes to step 5.

**Frameworks to check under criterion 2.** At least these, where they bear on the question:

- GDPR and dataskyddslagen: minimisation, storage limitation, information duties, data subjects' rights;
- the scope of the ethics approval: the approved application and approved information texts;
- OSL and TF;
- arkivlagen and the huvudman's archive rules;
- PDL and HSLF-FS, where care documentation is in question;
- the MDR intended purpose (`../intended-purpose-statement.md`; T19);
- LEK;
- DOS-lagen;
- cybersäkerhetslagen.

**The threshold.** About 3 person-days is a working number. The owner may change it by a direction recorded in `../progress.md`.

**Worked example.** This illustrates the method; it is not a decision. It uses the owner's own example: "archiving an extra field from material that is already being archived".

- **Criterion 1 holds** if the doubt is whether the archive rules require the field.
- **Criterion 2 needs the most care.**
  - Preserving the field is the stricter archive reading, but the less strict reading under GDPR minimisation and storage limitation.
  - It is a single stricter reading only if no gallringsbeslut and no planned gallringsframställan row covers the field. In that case preservation is the default under archive law (RDR-18 pt 8: fields left out of the extract are gallrade only under a gallringsbeslut).
  - If a gallring decision or row covers the field, keeping it is a different decision, and the question stays open.
- **Criterion 3.**
  - The field is already collected, so there is no new data item.
  - The archive package already exists, so there is no new flow.
  - One more column in the export takes well under a day.
  - The change does alter the retention map and the archive export, so T13 applies. RDR-18 scopes it, and the change goes through the archive check with the arkivansvarig's "samråd needed: yes/no" in the CHG. That check is a records routine, not legal advice.
- **Criterion 4 holds only before the archive package is delivered.**
- **Confirmation.** The arkivansvarig confirms the entry (§6).

## 5. What this method never decides

The method may draft a proposal for any of these. Each is decided by the person or body named in the plan, and a tripwire hit stays a stop condition (playbook §2.6).

- **Approvals and their content:**
  - ethics approvals and amendments, including whether an ändringsansökan is needed (the forskningshuvudman's assessment, RC-26);
  - RDR approvals;
  - the controller's DPIA and its conclusions;
  - gallringsbeslut, samråd and tillstyrkan;
  - trial registration;
  - contracts, and the approval of sub-processors.
- **Who holds a role:** forskningshuvudman, controller, processor, delegations.
- **The controller's legal basis** for each controller.
- **Information to participants, prospects and guardians.**
- **Closing a plan §15 Q row** and **whether a legal opinion is ordered** (§3, step 6).
- **Machine status and sign-offs:** RDR-01 status, gate passage, and VER and signature fields.
- **Non-negotiables and invariants** in `../../CLAUDE.md`. They already mark the strict line, and the method never relaxes them. A reading that would touch one means stop and ask (CLAUDE.md).
- **Anything that triggers T19:** a new function, or a change to the intended purpose, claims, target group or intervention content.
- **Participant-facing text.** The PI and the clinicians approve it, and the ethics review covers it.

## 6. Recording

**When an entry is made.**

- Each use of steps 2–5 gets an entry `DBR-nnn` in `design-basis-register.md`.
- The entry goes in the same commit or PR as the design change it explains.
- A design change that rests on an unrecorded reading is not done (`../claude-code-playbook.md` §2.9).
- The REQ rows and RDRs named in the entry's Design field cite the entry back. Plan §15 Q rows that rest on it do the same.

**Fields.** The register lists them, and a guard test checks them (REQ-DOC-010):

- the question;
- the frameworks;
- the readings considered;
- the answer adopted;
- why no further answer was sought, naming the route not taken and its rough cost;
- the criteria;
- the evidence;
- the design;
- the change control (CHG, tripwires, archive check, approved texts compared);
- the cost;
- the risk if wrong;
- the revisit triggers;
- how the controller sees it;
- who must confirm it;
- who adopted it;
- who confirmed it;
- where the analysis lies;
- the history.

**Evidence standard.**

- Legal provisions are cited by their SRC ID with its status: VER, PRIM, EXT, INT or PEND.
- Quotes from primary texts on file give the file path.
- Practice sources follow §3: filed copy or URL, retrieval date, checker, quote, strength.

An entry never lifts the gate rule. A gate that relies on an entry still needs the entry's legal sources verified by a named human (REQ-DOC-005).

**Who may set what.**

| Status | Set by | Effect |
|---|---|---|
| `proposed` | Claude Code drafts the entry | None outside the analysis |
| `adopted` | The owner, by a direction in `../progress.md` (Issues / decisions) dated and naming the DBR IDs. Claude Code records it. | Built and tested in development and CI only |
| `confirmed` | The controller-side role for each framework the entry touches (table below), with a document reference and a date. Claude Code never fills in this field. | The REQ rows that cite it may be set to `implemented`, and the function it shapes may be enabled outside dev and CI (§7) |
| `superseded by DBR-nnn` | Set when the superseding entry is adopted. Between proposals, Claude Code may set it. | The new entry governs |
| `withdrawn` | A `proposed` entry: Claude Code, with the reason. An `adopted` entry: the owner, by a direction naming it, with the reason. A `confirmed` entry is never withdrawn, only superseded, and the superseding entry is confirmed by the same roles. | None |

**Who confirms, by framework.** An entry that touches several frameworks needs each role.

| Framework | Confirming role |
|---|---|
| GDPR and dataskyddslagen | The controller's authorised representative (behörig företrädare). The DPO is consulted and never confirms (plan §3; GDPR Art. 38(6)). |
| Arkivlagen and the huvudman's archive rules | The arkivansvarig; Regionarkivet through samråd where plan §13 requires it |
| OSL and TF (registration, secrecy) | The registrator or the authorised representative |
| The scope of the ethics approval, and plan §15 Q rows | The PI, under the recorded delegation, for the forskningshuvudman |
| Whether a JF legal opinion is ordered | The authorised representative who orders the opinions |

**Confirmation by register version.** A role may confirm several entries at once: a dated document names the register version and the entries it confirms. Each of those entries then records the confirmation.

**Entries are never deleted, and never edited in substance once adopted.** After adoption, only Status, Confirmed by and History change. Any change of substance is a new entry that supersedes the old one (compare RDR rule 2). A relaxation, where a later answer allows less, is such a new entry, and it is confirmed by the same roles.

## 7. The controller sees every entry and decides

- **Production gate.** No REQ row that cites an entry is set to `implemented`, and no function that the entry shapes is enabled outside dev and CI, until the entry is `confirmed`. This mirrors the RDR rule (playbook §2.8). Until then the function sits behind a default-off flag. Plan §6 makes this a G3 and G5 criterion.
- **Delivery.**
  - At each gate, the method and the register go to the controller as PDF/A with the gate snapshot (playbook §6), and the controller registers them. This follows the roles memo §3.6 rule for documents that belong to the controller.
  - Each delivered version is self-contained.
  - Entries added between gates go with the next gate snapshot. An entry needed earlier is sent on its own.
  - At close-out, the register is part of "the regulatory documents at the tag as PDF/A" in the archive package (RDR-18 pt 8).
- **What the controller sees.** The G0 pack (PU-13 and §8) and each PI question sheet list the stricter readings adopted. They list separately the entries resting on a lenient practice, which the controller must decide.
- **Silence is not recorded as confirmation.**
- **The controller can ask for less or more at any time.** The change is recorded as a superseding entry.
- **RDRs.** An RDR that rests on an entry follows RDR rule 5. Its approval confirms the entry only for the frameworks whose confirming roles sign the RDR. Otherwise the RDR is not approved before the entry is confirmed.

## 8. Answering an inquiry

1. **Name the design element** asked about: a function, a data item or a routine.
2. **Find its REQ rows** in `../traceability-matrix.md`, and the RDRs and register entries they cite. The guard checks that the citation runs both ways.
3. **Read the register entry.** It gives:
   - the question, the readings and the basis;
   - the evidence, with who checked it and when;
   - the criteria, the change control, the cost and the route not taken;
   - who adopted it for the build;
   - who confirmed it for the controller, and when.
4. **Find the proof.** The REQ's verification cell names the test that proves the design does what the entry says.
5. **Find the history.** The controller's registered PDF/A copies show each version as it stood at each gate. The git history adds the commits in between.
6. **Find the deliberation** behind the first entries in `../evidence/2026-12-10-design-simplification-analysis/`. It holds every agent's result, the reports and the PI question sheet.

**Model answer (Swedish).**

> Utvecklaren föreslog utformningen enligt metoden i `design-basis-method.md` (DBR-nnn, grund: …) i stället för att begära ett rättsutlåtande, som hade kostat …. Ägaren beslutade att bygga den så (`progress.md` …). Personuppgiftsansvarig beslutade att behandlingen sker så genom … (namn, roll, dokumentreferens, datum). Underlag: …, kontrollerat av … den …. Utformningen genomförs av REQ-… och verifieras av testet ….

## 9. Keeping the record

- **Where it lives.** The method and the register are kept in the repository with the plan set, which is the developer's working copy. The controller holds the registered PDF/A copy delivered at each gate (§7).
- **Review at each gate.** The gate snapshot records:
  - the check of every entry's revisit triggers, together with the watch list (WP19-T17);
  - the entries still awaiting confirmation.

  An entry whose trigger has fired is decided again by a superseding entry.
- **When a basis no longer holds.** A session that finds such an entry stops (playbook §2.9). Examples: the practice source has changed, the rule has been amended, or a confirmation has been withdrawn.
- **Close-out.** The register goes into the archive package as one of the regulatory documents (RDR-18 pt 8).

## 10. Sammanfattning på svenska

**Varför.** Många frågor om vad en regel kräver avgörs i planen utan rättsutlåtande och utan myndighetsbeslut, eftersom projektet är litet och har en begränsad budget (ägarens inriktningar 2026-12-10).

**Vem beslutar.**

- **Utvecklaren föreslår.** Ägaren är utvecklare, inte personuppgiftsansvarig och som huvudregel inte heller biträde.
- **Ägaren beslutar att bygga** förslaget i utveckling och test.
- **Personuppgiftsansvarig beslutar** om behandlingen sker så, genom att bekräfta posten.
- **Inget tas i bruk i produktion** förrän posten är bekräftad.

**Ordningen** (§3). Det första som gäller används:

1. **Avgjort:** en RDR, ett godkännande, ett beslut eller ett avtal anger redan svaret.
2. **Praxis som är minst lika sträng** som de andra rimliga tolkningarna, med minst en källa från huvudmannen, en tillsynsmyndighet eller publicerade jämförbara studier.
3. **Strängare tolkning** genom utformningen, om alla fem villkoren nedan är uppfyllda.
4. **Robust utformning** som fungerar oavsett svar, när villkoren inte alla är uppfyllda. Ägaren beslutar om kostnaden.
5. **Mildare praxis** läggs fram som ett beslut för personuppgiftsansvarig, med praxis som rekommenderat svar.
6. **Fråga:** bekräftelse av ett faktum, beslut av huvudmannen eller rättsutlåtande. Huvudmannen beslutar om ett rättsutlåtande beställs.

**De fem villkoren för strängare tolkning:**

1. Frågan gäller tolkning, inte fakta, godkännanden, avtal, roller eller beslut som är förbehållna någon annan.
2. En och samma strängare tolkning uppfyller alla berörda regelverk. Den krockar till exempel inte med uppgiftsminimering, med etikgodkännandets omfattning eller med rätten till radering.
3. Ändringen är liten:
   - inga nya uppgifter om någon registrerad;
   - inga nya texter eller steg för deltagare eller intressenter;
   - inga nya dataflöden, mottagare eller underbiträden;
   - ingen ny funktion;
   - inget brott mot de icke förhandlingsbara kraven;
   - högst cirka 3 persondagar, med försumbar löpande insats.

   Berörs en spärr som en befintlig RDR omfattar, till exempel arkivkontrollen, går ändringen igenom den.
4. Ändringen kan tas bort senare utan att deltagardata berörs, och posten anger när det inte längre går (till exempel efter leverans till arkivet).
5. Den antagna tolkningen och bekräftelsen skrivs in i registret.

**Registret.** Varje sådant förslag förs in i `design-basis-register.md` med:

- fråga, regelverk och tolkningar;
- valt svar och skäl, och vad det hade kostat att fråga;
- underlag med källa, vem som kontrollerade det och när;
- ändringskontroll (CHG, spärrar, arkivkontroll);
- kostnad, risk och omprövningsvillkor;
- vem som ska bekräfta, vem som antog och vem som bekräftade.

**Vem bekräftar.**

| Regelverk | Bekräftar |
|---|---|
| Dataskydd | PUA:s behöriga företrädare. Dataskyddsombudet ger råd men bekräftar inte. |
| Arkiv | Arkivansvarig |
| Registrering och sekretess | Registrator eller behörig företrädare |
| Etikgodkännandets omfattning och planens frågor (Q) | PI enligt delegation |
| Om ett rättsutlåtande beställs | Den behöriga företrädaren |

**Vad metoden aldrig avgör:**

- etikgodkännanden och ändringsansökningar;
- RDR-godkännanden;
- DPIA;
- gallringsbeslut, samråd och tillstyrkan;
- registrering av studien;
- avtal och underbiträden;
- roller och rättslig grund;
- information till deltagare, intressenter och vårdnadshavare;
- stängning av en Q-fråga;
- beställning av rättsutlåtanden;
- MDR-status, grindar, VER och underskrifter;
- icke förhandlingsbara krav;
- deltagartexter;
- något som kräver en ny funktion.

**Personuppgiftsansvarig får registret** som PDF/A vid varje grind och kan när som helst begära mer eller mindre. Tystnad räknas inte som bekräftelse.

## History

| Date | Version | Change |
|---|---|---|
| 2026-12-10 | 0.1 | First draft, on the owner's directions of 2026-12-10 (stricter reading by design; document the design basis so that a later inquiry can be answered). Decision order, the five criteria, reserved decisions, recording duty, controller visibility, inquiry procedure, Swedish summary. |
| 2026-12-10 | 0.1 | Review before first use (adversarial review, three lenses, each verified), still a draft. Changes: <br>• who decides: the developer proposes, the owner adopts for the build only, the controller confirms by framework role (never the DPO), and nothing runs in production before confirmation (parity with RDRs); <br>• Q rows and JF legal opinions stay the forskningshuvudman's decision; <br>• change control, tripwires and the archive check apply under every step; <br>• worked example corrected (T13, the archive check, the point of no return, the minimisation conflict); <br>• definition of "stricter", with more conflict pairs; <br>• Art. 25(1) quoted in full, and the limited role of cost stated; <br>• practice weight and evidence standard; <br>• statuses: `relaxed` removed, entries frozen after adoption, supersession and withdrawal rules; <br>• delivery to the controller as PDF/A at each gate and in the archive package; <br>• revisit triggers checked at each gate; <br>• Överklagandenämnden added as an inquirer; <br>• the owner's practice and budget direction added; <br>• Swedish summary made faithful to the English. |
