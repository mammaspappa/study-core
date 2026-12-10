# Design basis method — Afa Dnr 20260248 study system

**Version:** 0.1 (DRAFT)

The method follows the owner's directions of 2026-12-10. The working criteria in §4 are Claude Code's, and the owner may adjust them. Nothing in this document is a legal opinion, an approval or a decision for the controller.

**Date:** 2026-12-10
**Binds to:** `../progress.md` (owner directions of 2026-12-10: "stricter reading by design" and "document the design basis"); `design-basis-register.md` v0.1; `../implementation-plan.md` v0.8 (§4 pt 8, §13); `../regulatory-decision-records.md` v0.8 (rule 5); `../claude-code-playbook.md` v0.6 (§2 pt 9, §8); `../traceability-matrix.md` v0.7 (REQ-DOC-010)

---

## 1. Purpose

Many questions about what a rule requires are settled in this plan without a legal opinion and without an authority's decision. There are three ways to do that:

- follow what is already done (existing practice);
- build a design that works whatever the answer is (robust design);
- build for the stricter reading where that costs little (owner direction, 2026-12-10).

This method says when each way is allowed. It also says how each choice is recorded in `design-basis-register.md`. The aim is that a later inquiry can be answered from the record alone:

- what was decided;
- on what basis;
- from which evidence;
- by whom and when;
- what was deliberately not done (for example, no legal opinion was sought);
- what would make us revisit the choice.

**Who may ask:**

- the forskningshuvudman, the controller and its data protection officer;
- Integritetsskyddsmyndigheten;
- Etikprövningsmyndigheten;
- the archive authority (Regionarkivet or Riksarkivet);
- the funder, Afa Försäkring, under its grant conditions;
- the sponsor's internal audit;
- Läkemedelsverket, if the MDR position (RDR-01) is ever questioned.

## 2. Why the plan works this way

**The owner's concern (2026-12-10).**

> "Remember this is a small project with a limited budget, some corners might have to be cut, needless debate of regulations need to be avoided. Perhaps answers can be found by looking at what is being done already."

**The owner's direction (2026-12-10, recorded in `../progress.md`).**

> "If there is a question that is difficult to answer but design implications are minor in scope (such as archiving an extra field from material that is already being archived), then perhaps we should solve that question via design and not legal advice or similar. Meaning we should always, in these instances, default to the stricter interpretation of the relevant regulatory framework."

**The owner's direction on documentation (2026-12-10).**

> "All these considerations: leaning on practice and defaulting to stricter if implication small, should be documented, so that any inquiry post design can be adequately answered."

**What GDPR says about proportion and documentation.** Article 25(1) lets the controller take into account "the state of the art, the cost of implementation and the nature, scope, context and purposes of processing as well as the risks" when it chooses measures. Article 5(2) makes the controller "responsible for, and be able to demonstrate compliance with, paragraph 1 ('accountability')". The register is one way the controller can show this for the study system's design. Source: SRC-LAW-02, status EXT; on-file text `../evidence/primary-sources/auto-2026-12-10/eu/GDPR_2016-679_OJ-L119-2016_32016R0679_EN.txt`, Articles 5 and 25.

Neither article lets the platform operator decide for the controller. The controller keeps every decision that this method does not take (§5), and it sees every entry (§7).

**What the method does not do: lower a requirement.**

- A stricter reading only adds safeguards.
- An assumption that rests on a lenient reading in existing practice is shown openly to the controller and carries a revisit trigger.

## 3. Decision order

For each question about what a rule requires, take the first step that applies.

| Step | When | What the design does | Record |
|---|---|---|---|
| 1. Settled | The binding text is clear, or the body entitled to decide has decided: an ethics approval, a gallringsbeslut, a signed agreement or an approved RDR | Follows it | SRC row and RDR as before; no register entry |
| 2. Practice, no less strict | Existing practice answers the question, and its answer is at least as strict as the other plausible readings | Follows the practice | Register entry, basis `practice` |
| 3. Stricter reading | Practice is missing, unclear, or relies on a lenient reading, and all five criteria in §4 hold | Builds for the stricter reading | Register entry, basis `stricter-reading`; any practice is cited as context |
| 4. Robust design | One design works under every plausible reading, but not all criteria in §4 hold (for example, the cost is above the threshold); the owner accepts the cost | Builds that design | Register entry, basis `robust-design` |
| 5. Practice, lenient | Practice relies on a lenient reading, and the stricter reading is not minor | Follows the practice openly. The controller sees which lenient reading is relied on and may ask for more | Register entry, basis `practice-lenient`, with a revisit trigger |
| 6. Ask | None of the steps above applies | Asks the one person who can answer | A plan §15 Q row or `../governance/frågor-till-juridisk-bedömning.md`; an RDR once answered |

There are three ways to ask in step 6:

- **Confirm a fact:** one person confirms it in one email or meeting.
- **Huvudman decision:** the forskningshuvudman decides, and the question carries a recommended default.
- **Legal opinion:** only where a wrong default is costly and practice gives no answer.

**Where practice comes from.** In falling order of weight:

1. The forskningshuvudman's own guidance, routines, templates and decisions (KI or Region Stockholm).
2. Guidance from the authority that supervises the rule: Etikprövningsmyndigheten, IMY, Riksarkivet or Regionarkivet, MDCG.
3. Published comparable trials (protocols and papers).
4. The owner's systems in production (Egenvård, journalsystem). This is the weakest source for research questions, because those systems run in a different legal setting: care and commercial delivery, not a public-authority research controller.

A practice claim is used only with its source and a short verbatim quote, and it is labelled `strong`, `moderate` or `weak`. A claim that cannot be traced to a source is not practice.

## 4. Stricter reading by design: the five criteria

A question is closed by design with the stricter reading only when all five criteria hold. The wording is the working criteria recorded beside the owner's direction in `../progress.md`.

1. **Interpretive.** The uncertainty is about what a rule requires or whether it applies. It is not:
   - a fact that only a named party holds;
   - an approval, permit, registration, contract or role assignment;
   - a decision the law reserves to a named body: the ethics review authority, the forskningshuvudman, Regionarkivet's tillstyrkan, or the sponsor's RDR-01 memo.
2. **One stricter reading satisfies every framework involved.** If the stricter reading under one framework conflicts with another, there is no single stricter reading. The question then stays open, narrowed. Typical conflicts:
   - archive retention against GDPR minimisation or storage limitation;
   - anything beyond what the approved application and information texts describe, against the ethics approval;
   - secrecy against a duty to disclose;
   - extra burden on participants.
3. **The design change is minor.** It stays within the existing functions, so it adds no row to `../intended-purpose-statement.md` §3 and does not trigger T19. It adds:
   - no new participant data item;
   - no new participant-facing text or step;
   - no new data flow, recipient or sub-processor;
   - no breach of a non-negotiable or invariant in `../../CLAUDE.md`.

   The working threshold is about 3 person-days one-off, including tests and documentation, and negligible recurring effort.
4. **Reversible.** If a later answer allows less, the extra can be dropped without touching participant data.
5. **Recorded.** The entry in `design-basis-register.md` names the reading adopted ("stricter reading adopted by design"), so that it can be relaxed later.

**The rule cuts both ways.** An item may have been closed by assuming the lenient reading. If the stricter reading meets criteria 1–4, the stricter reading is adopted instead, and the entry states the effort it adds. If the stricter reading is not minor, the item goes to step 5.

**Frameworks to check under criterion 2.** At least these, where they bear on the question:

- GDPR and dataskyddslagen: minimisation, storage limitation, information duties;
- the scope of the ethics approval: the approved application and approved information texts (processing they do not describe is itself a deviation);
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
- **Criterion 3 holds.** The field is already collected, so there is no new participant data. The archive package already exists, so there is no new flow. One more column in the export takes well under a day.
- **Criterion 4 holds.** The column can be dropped later.
- **Criterion 2 is the one to check.** If the field would otherwise be gallrad under a gallringsbeslut, keeping it is not the stricter reading but a different decision, and the question stays.

## 5. What this method never decides

- **Approvals and their content.** This covers:
  - ethics approvals and amendments, including whether an ändringsansökan is needed (the forskningshuvudman's assessment, RC-26);
  - the controller's DPIA;
  - gallringsbeslut;
  - samråd and tillstyrkan;
  - trial registration;
  - contracts.
- **Who holds a role:** forskningshuvudman, controller, processor, delegations.
- **Machine status and sign-offs:** RDR-01 status, gates, and VER and signature fields.
- **Non-negotiables and invariants** in `../../CLAUDE.md`. They already mark the strict line, and the method never relaxes them. A stricter reading that would touch one is an "owner decision needed".
- **Anything that triggers T19:** a new function, or a change to the intended purpose, claims, target group or intervention content.
- **Participant-facing text.** The PI and the clinicians approve it, and the ethics review covers it.

## 6. Recording

**When an entry is made.**

- Each use of steps 2–5 gets an entry `DBR-nnn` in `design-basis-register.md`.
- The entry goes in the same commit or PR as the design change it explains.
- A design change that rests on an unrecorded reading is not done (`../claude-code-playbook.md` §2 pt 9).
- REQ rows, RDRs and plan §15 Q rows that rest on an entry cite it.

**Fields.** The register lists them, and a guard test checks them (REQ-DOC-010):

- the question;
- the frameworks;
- the readings considered;
- the answer adopted;
- why no further answer was sought;
- the criteria;
- the evidence;
- the design that implements it;
- the cost;
- the risk if wrong;
- the revisit triggers;
- how the controller sees it;
- who adopted it;
- who confirmed it;
- where the analysis lies;
- the history.

**Evidence standard.**

- Legal provisions are cited by their SRC ID, with its status (VER, PRIM or EXT).
- Quotes from primary texts on file give the file path.
- Practice sources give a file path, or a URL with its retrieval date, plus a short verbatim quote.
- New files are filed under `../evidence/` with a SHA-256, following the evidence conventions.

**Who may set what.**

| Status | Set by |
|---|---|
| `proposed` | Claude Code drafts the entry |
| `adopted` | The owner, by a direction recorded in `../progress.md` with its date. Claude Code records it and cites the entry. Claude Code never adopts an entry on its own initiative. |
| `confirmed` | A named human of the forskningshuvudman or the controller (for example the PI, the DPO or the arkivansvarig), with a document reference and a date. Claude Code never fills in this field. |
| `relaxed` | Set when a later answer allows less. The entry records the answer's reference and the design change, and the entry stays. |
| `superseded by DBR-nnn` or `withdrawn` | Set with the reason. |

Entries are never deleted.

## 7. The controller sees every entry

- **The G0 decision pack** (`../governance/g0-beslutsunderlag.md` §8) presents the method and the register to the controller and its DPO.
- **The PI question sheet** from each design analysis lists the stricter readings adopted, under "Antaganden enligt strängare tolkning".
- **Silence is not recorded as confirmation.** An entry that needs the controller's confirmation says so, and it stays `adopted` until confirmed.
- **The controller can ask for less or more at any time.** The change is recorded as `relaxed` or as a new entry.

## 8. Answering an inquiry

1. **Name the design element** asked about: a function, a data item or a routine.
2. **Find its REQ rows** in `../traceability-matrix.md`, and the RDRs and register entries they cite.
3. **Read the register entry.** It gives:
   - the question and the readings considered;
   - the basis and the evidence;
   - the criteria and the cost;
   - who adopted it and when;
   - whether the controller confirmed it.
4. **Find the proof.** The REQ's verification cell names the test that proves the design does what the entry says. The git history shows when the entry or the design changed, and in which commit.
5. **Find the deliberation** behind the first entries in `../evidence/2026-12-10-design-simplification-analysis/`. It holds every agent's result, the reports and the PI question sheet.

**Model answer (Swedish).**

> Frågan avgjordes i systemets utformning, inte genom rättsutlåtande, enligt metoden i `design-basis-method.md` (DBR-nnn, grund: …). Underlag: … Antogs av … den … och delgavs forskningshuvudmannen i … den …. Utformningen genomförs av REQ-… och verifieras av testet ….

## 9. Keeping the record

- **Where it lives.** The method and the register are kept in the repository with the plan set. The git history is the change trail.
- **Review at each gate.** The revisit triggers are checked together with the watch list (WP19-T17). An entry whose trigger has fired is decided again.
- **Close-out.** The register is handled with the rest of the system documentation (WP20; RDR-18). Whether it belongs in the archive package is for the archive check (plan §13).

## 10. Sammanfattning på svenska

Många frågor om vad en regel kräver avgörs i planen utan rättsutlåtande och utan myndighetsbeslut. Det sker på något av tre sätt:

- **Praxis:** man följer det som redan görs.
- **Robust utformning:** utformningen fungerar oavsett svar.
- **Strängare tolkning:** man bygger för den strängare tolkningen när det kostar lite. Det är ägarens inriktning 2026-12-10.

**Villkor för strängare tolkning.** Alla fem ska vara uppfyllda:

1. Frågan gäller tolkning, inte fakta, godkännanden, avtal eller roller.
2. En och samma strängare tolkning uppfyller alla berörda regelverk.
3. Ändringen är liten. Den tillför inga nya uppgifter om deltagare, inga nya texter eller steg för deltagare, inga nya dataflöden eller mottagare och ingen ny funktion, och den kostar högst cirka 3 persondagar.
4. Ändringen kan tas bort senare.
5. Den antagna tolkningen skrivs in i registret.

**Registret.** Varje sådant avgörande förs in i `design-basis-register.md` med:

- fråga och regelverk;
- de tolkningar som övervägdes;
- valt svar och skäl;
- underlag med källa;
- kostnad, risk och omprövningsvillkor;
- vem som antog det och när.

**Vad metoden aldrig avgör:**

- etikgodkännanden och ändringsansökningar;
- DPIA;
- gallringsbeslut;
- samråd med arkivmyndigheten;
- avtal och roller;
- icke förhandlingsbara krav;
- något som kräver en ny funktion.

**Forskningshuvudmannen och personuppgiftsansvarig** får del av registret i G0-underlaget och kan när som helst begära mer eller mindre. Tystnad räknas inte som bekräftelse.

## History

| Date | Version | Change |
|---|---|---|
| 2026-12-10 | 0.1 | First draft, on the owner's directions of 2026-12-10 (stricter reading by design; document the design basis so that a later inquiry can be answered). Decision order, the five criteria, reserved decisions, recording duty, controller visibility, inquiry procedure, Swedish summary. |
