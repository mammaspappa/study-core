# Design basis method — Afa Dnr 20260248 study system

**Version:** 0.8 (DRAFT)

The method follows the owner's directions of 2026-12-10. The working criteria in §4 and the decision rules in §2, §6 and §7 were drafted by Claude Code and adopted by the owner on 2026-12-11 at v0.2 (`../progress.md`, decisions 1–4); v0.3 and v0.4 change wording only (history). Nothing in this document is a legal opinion, an approval or a decision for the controller.

**Date:** 2026-12-12

**Binds to:**

- `../progress.md`: the owner's directions of 2026-12-10, "practice and budget", "stricter reading by design" and "document the design basis";
- `design-basis-register.md` v0.7;
- `../implementation-plan.md` v0.15: §3, §4 pt 8, §6, §13 and WP19-T17;
- `../regulatory-decision-records.md` v0.15: rule 5 and RDR-18 pts 8 and 11;
- `../claude-code-playbook.md` v0.11: §2.9, §6 and §8;
- `../traceability-matrix.md` v0.15: REQ-DOC-010, REQ-GOV-011 and REQ-DOC-005;
- `../governance/g0-beslutsunderlag.md` v0.11: criteria 3, 16 and 18, PU-13, §6, §7 and §8;
- `../governance/roller-och-dataflöden.md` v0.10: §3.3 pt 12, §3.6 and §6.1;
- `../governance/frågor-till-juridisk-bedömning.md` v0.9: §5;
- `../verification/source-verification-checklist.md` v0.9.

---

## 1. Purpose

Many questions about what a rule requires can be proposed for settlement in the design, without a legal opinion and without an authority's decision. First the question is checked: is it already settled? If not, there are four ways, tried in the order of §3:

- follow what is already done, if it is no less strict (existing practice);
- build for the stricter reading where that costs little (owner direction 2026-12-10);
- build a design that works whatever the answer is (robust design);
- put a practice that rests on a lenient reading to the controller as a decision.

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
- the archive authority (Riksarkivet);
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

**What GDPR asks of the controller.** Article 25(1) requires the controller to implement appropriate technical and organisational measures, "[t]aking into account the state of the art, the cost of implementation and the nature, scope, context and purposes of processing as well as the risks of varying likelihood and severity for rights and freedoms of natural persons posed by the processing". Article 5(2) makes the controller "responsible for, and be able to demonstrate compliance with, paragraph 1 ('accountability')". The register is one way the controller can show this for the study system's design. Source: SRC-LAW-02, status EXT; on-file text `../evidence/primary-sources/auto-2026-12-10/eu/GDPR_2016-679_OJ-L119-2016_32016R0679_EN.txt`, Articles 5 and 25; both quotes are in `../verification/source-verification-checklist.md`.

**Cost has a limited role.** Cost is weighed only when choosing among measures that meet the principles. Cost and practice never justify, on their own, a lenient reading of a principle in Article 5(1) or of a data subject's right. Such a reading needs the controller's decision (step 5 or step 6 below).

**Who decides.**

- **The owner is the developer and never the controller.** Under the plan's default for Q-23 (named Klara staff, with the owner as deputy operator), the owner is also a sub-processor of Klara Psykiatri AB, the processor (`../governance/roller-och-dataflöden.md` §6.1). In either capacity, the owner's adoption decides only what is built in development and CI.
- **A register entry is the developer's proposal.**
- **The controller decides whether the processing runs that way.** It does so through the role that holds the decision for each framework (§6), by confirming the entry (§7).
- **Nothing reaches staging or production on the owner's word alone.**

**What the method does not do: lower a requirement.**

- A stricter reading only adds protection.
- A reading that rests on a lenient practice is put to the controller as a decision, with the practice as the recommended default.

## 3. Decision order

For each question about what a rule requires, take the first step that applies.

| Step | When | What the developer proposes | Record |
|---|---|---|---|
| 1. Settled | An approved RDR, an approval, a decision of the body entitled to decide, a signed agreement, or a VER-signed row of `../verification/source-verification-checklist.md` already states the answer | Follows it | That document; no register entry |
| 2. Practice, no less strict | Existing practice answers the question, and its answer is at least as strict as the other plausible readings. At least one practice source from levels 1–3 below is rated `strong` or `moderate` and filed under `../evidence/`. | Follows the practice | Register entry, basis `practice` |
| 3. Stricter reading | Practice is missing, unclear, or relies on a lenient reading, and all five criteria in §4 hold | Builds for the stricter reading | Register entry, basis `stricter-reading`; any practice is cited as context |
| 4. Robust design | One design works under every plausible reading, but not all five criteria in §4 hold, and its cost is below the rough cost of the step-6 route that the entry states, or the owner chooses it by a direction. If the owner declines, go to step 5 or step 6. | That design, with its cost | Register entry, basis `robust-design` |
| 5. Practice, lenient | Practice relies on a lenient reading and the stricter reading is not minor. At least one practice source from levels 1–3 is rated `strong` or `moderate` and filed. | Puts the practice to the controller as a decision, with the practice as the recommended default | Register entry, basis `practice-lenient` |
| 6. Ask | None of the steps above applies | Asks the one person who can answer | A plan §15 Q row or a JF item stating the route (confirm a fact, huvudman decision or legal opinion). For a legal opinion, the item also says why steps 2–5 do not apply and what a wrong default would cost. An RDR is made once the question is answered. |

**Step 6, in practice.** It has three routes:

- **Confirm a fact:** one person confirms it in one email or meeting.
- **Huvudman decision:** the forskningshuvudman decides, and the question carries a recommended default.
- **Legal opinion:** the forskningshuvudman decides whether to order one (playbook §8; G0 criteria 3 and 16).

**Closing a Q row or a JF sub-question.**

- The method may propose closing a plan §15 Q row or a JF sub-question by design. Closing it is the decision of the role that answers that question (§6), taken by confirming the entry.
- Until then, the Q row or JF sub-question stays open, marked "proposed closed by DBR-nnn".
- A JF sub-question closed by a confirmed entry leaves the legal-opinion order of G0 criteria 3 and 16. It is recorded in the svarsregister (`../governance/frågor-till-juridisk-bedömning.md` §5) as "stängd genom DBR-nnn, bekräftad <datum>".

**Every step goes through change control.** A design change made under any step still goes through its change class, the playbook §3 tripwires and the archive check in plan §13. An entry never replaces them.

**Where practice comes from.** In falling order of weight:

1. The forskningshuvudman's own guidance, routines, templates and decisions (KI).
2. Guidance from the authority that supervises the rule: IMY, Överklagandenämnden or Etikprövningsmyndigheten, Riksarkivet, MDCG.
3. Published comparable trials (protocols and papers).
4. The owner's systems in production (Egenvård, journalsystem). These systems are code donors and run in a different legal setting: care and commercial delivery, not a public-authority research controller. A level-4 source never supports step 2 or step 5 on its own.

**How a practice claim is recorded.** It is used only with all of the following:

- its source, filed as a copy under `../evidence/` with its SHA-256 (a PDF, or WARC or WACZ for a web page);
- its URL and retrieval date, where it came from the web;
- a short verbatim quote;
- who checked it, and when;
- its level (1–4) and strength (`strong`, `moderate` or `weak`).

A claim taken from a search result whose page was not fetched is not practice. A claim that cannot be traced to a filed source is not practice either.

## 4. Stricter reading by design: the five criteria

This section is the canonical wording. It elaborates the working criteria recorded beside the owner's direction in `../progress.md`, and the owner adopted it there on 2026-12-11 (v0.2).

**What "stricter" means.** The stricter reading is the one that gives more protection to the people and interests the rule protects. Where a rule's purpose is preservation, as in archive law, the stricter reading is the one that preserves more. In every case it must also meet every other framework involved (criterion 2).

A question is closed by design with the stricter reading only when all five criteria hold.

1. **Interpretive.** The uncertainty is about what a rule requires or whether it applies. It is not:
   - a fact that only a named party holds;
   - an approval, permit, registration, contract or role assignment;
   - a decision reserved in §5.
2. **One stricter reading satisfies every framework involved.** If the stricter reading under one framework conflicts with another, there is no single stricter reading. The question then stays open, narrowed. Typical conflicts:
   - archive retention against GDPR minimisation or storage limitation, unless archive law requires preservation (see the worked example);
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
4. **Reversible.** If a later answer allows less, the extra can be dropped without touching participant data. The entry names the point of no return. For example, once an archive package has been delivered, removing material from it needs a gallringsbeslut. The entry must be confirmed (§6) and its function enabled before that point; otherwise this criterion does not hold.
5. **Recorded.** The register entry names the reading adopted ("stricter reading adopted by design") and the roles that must confirm it (§6), so that it can be confirmed and later relaxed by a superseding entry.

**The rule cuts both ways.** An item may have been closed by assuming the lenient reading. If the stricter reading meets criteria 1–4, the stricter reading is proposed instead, and the entry states the effort it adds. If the stricter reading is not minor, the item goes to step 4, 5 or 6 under §3.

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

**The threshold.** About 3 person-days is a working number. The owner may change it by a direction recorded in `../progress.md`. The guard (`tests/lib/basis.ts`) enforces the same number.

**Worked example.** This illustrates the method; it is not a decision. It uses the owner's own example: "archiving an extra field from material that is already being archived".

- **Settled already?** Once RDR-18 is approved, its pt 8 settles this (step 1): fields left out of the extract are gallrade only under a gallringsbeslut. No entry is then made, though the CHG and the archive check still apply. While RDR-18 is proposed, an entry is made.
- **Criterion 1 holds** if the doubt is whether the archive rules require the field.
- **Criterion 2.**
  - Preserving the field is the stricter archive reading.
  - GDPR does not stand against it where archive law requires preservation. GDPR allows longer storage for archiving in the public interest under Art. 89(1) (Art. 5(1)(e)). The right to erasure gives way to a legal obligation and to archiving in the public interest (Art. 17(3)(b) and (d); SRC-LAW-02, EXT).
  - So there is a single stricter reading only if no gallringsbeslut and no planned KI gallring decision covers the field. If one does, keeping the field is a different decision, and the question stays open.
- **Criterion 3.**
  - The field is already collected, so there is no new data item.
  - The archive package already exists, so there is no new flow.
  - One more column in the export takes well under a day.
  - The change does alter the retention map and the archive export, so T13 applies. RDR-18 scopes it, and the change goes through the archive check with the arkivansvarig's answer in the CHG, including whether KI consults Riksarkivet first. That check is a records routine, not legal advice. The entry cites the RDR-18 pt 11 row that covers the field.
- **Criterion 4.** The entry is confirmed and the column enabled before the archive package is delivered (§7).
- **Confirmation.** The arkivansvarig confirms the archive reading, and the authorised representative the GDPR side. The cheapest route is for both to sign the archive-check answer in the CHG, which the entry cites.

## 5. What this method never decides

The method may draft a proposal for any of these. Each is decided by the person or body named in the plan, and a tripwire hit stays a stop condition (playbook §2.6).

- **Approvals and their content:**
  - ethics approvals and amendments, including whether an ändringsansökan is needed (the forskningshuvudman's assessment, RC-26);
  - RDR approvals;
  - the controller's DPIA and its conclusions;
  - gallringsbeslut, and any samråd with Riksarkivet (KI's arkivansvarig decides whether KI consults Riksarkivet; plan §13);
  - trial registration;
  - contracts, and the approval of sub-processors.
- **Who holds a role:** forskningshuvudman, controller, processor, delegations.
- **The controller's legal basis** for each controller.
- **The controller's own decisions about its processing,** whatever the step. An entry may shape the design around such a decision; it never takes it. These are:
  - purposes;
  - which personal data are processed and about whom;
  - for how long;
  - to which recipients;
  - data-subject requests and erasure;
  - breach notification (GDPR Art. 33 and 34);
  - disclosure of allmänna handlingar and registration (OSL, TF; Q-38).
- **Information to participants, prospects and guardians.**
- **Closing a plan §15 Q row** and **whether a legal opinion is ordered** (§3, step 6).
- **Machine status and sign-offs:** RDR-01 status, gate passage, and VER and signature fields.
- **Non-negotiables and invariants** in `../../CLAUDE.md`. They already mark the strict line, and the method never relaxes them. A reading that would touch one means stop and ask (CLAUDE.md).
- **Anything that triggers T19:** a new function, or a change to the intended purpose, claims, target group or intervention content.
- **Participant-facing text.** The PI and the clinicians approve it, and the ethics review covers it.

## 6. Recording

**When an entry is made.**

- Each use of steps 2–5 gets an entry `DBR-nnn` in `design-basis-register.md`. Entry numbers run from 001 without a gap.
- The entry goes in the same PR as the design change it explains. That PR is not merged into main until the owner's adoption, naming the entry, is recorded in `../progress.md`; the adoption may be added in the same PR. Until then the change stays on its branch.
- A design change that rests on an unrecorded reading is not done (`../claude-code-playbook.md` §2.9).
- The REQ rows and RDRs named in the entry's Design field cite the entry back, as do the plan §15 Q rows named in its Question. An adopted entry names at least one REQ row, so that the production gate (§7) can see it.

**Fields.** The register lists them, and a guard test checks them (REQ-DOC-010):

- the question;
- the frameworks;
- the readings considered;
- the answer adopted;
- why no further answer was sought, naming the route not taken and its rough cost;
- the criteria;
- the evidence;
- the design;
- the change control: CHG, tripwires, archive check, approved texts compared, and for an archive entry the RDR-18 pt 11 row;
- the cost (one-off and recurring);
- the risk if wrong;
- the revisit triggers (a W-, Q-, JF- or RDR- row, a gate or a date);
- how the controller sees it;
- who must confirm it;
- who adopted it;
- who confirmed it;
- where the analysis lies;
- the history.

**Evidence standard.**

- Legal provisions are cited by their SRC ID with its status: VER, PRIM, EXT, INT or PEND.
- Quotes from primary texts on file give the file path and its SHA-256.
- Practice sources follow §3.
- Every entry says "checked by NAME on YYYY-MM-DD".

An entry never lifts the gate rule. A gate that relies on an entry still needs the entry's legal sources verified by a named human (REQ-DOC-005).

**Who may set what.**

| Status | Set by | Effect |
|---|---|---|
| `proposed` | Claude Code drafts the entry. The first History line reads "YYYY-MM-DD proposed under method vX.Y". | None outside the analysis and its branch |
| `adopted` | The owner, by an owner direction in `../progress.md` (Issues / decisions), dated, with the clause "Adopts: DBR-nnn, DBR-nnn." Claude Code records it. No entry is adopted before the owner has adopted this method ("Adopts: design-basis-method …"). | Built and tested in development and CI only |
| `confirmed` | The controller-side role for each framework the entry touches (table below), each with a document reference and a date. Claude Code never fills in this field. | The REQ rows that cite it may be set to `implemented`, and the function it shapes may be enabled outside dev and CI (§7) |
| `superseded by DBR-nnn` | A proposed entry: Claude Code, when the replacement is drafted. An adopted entry: when the owner adopts the replacement. A confirmed entry: only when the replacement is confirmed by the same roles. Until then the old entry stays as it is and governs, and the replacement's History says "supersedes DBR-nnn on confirmation". | The new entry governs |
| `withdrawn` | A proposed entry: Claude Code, with the reason. An adopted entry: the owner, by an owner direction with the clause "Withdraws: DBR-nnn (reason)." A confirmed entry is never withdrawn, only superseded. | None |

**Who confirms, by framework.** An entry that touches several frameworks needs each role. The guard derives the roles an entry needs from its frameworks, its basis and the Q rows it closes.

| Framework or question | Confirming role |
|---|---|
| GDPR and dataskyddslagen | The controller's authorised representative (behörig företrädare). The DPO is consulted and never confirms (plan §3; GDPR Art. 38(6)). |
| Arkivlagen and the huvudman's archive rules | The arkivansvarig, who also decides whether KI consults Riksarkivet in the archive check of plan §13 |
| OSL 5 kap. registration (Q-38) | The registrator |
| Secrecy and disclosure (OSL, TF), including OSL 10 kap. 2 a § | The authorised representative |
| The scope of the ethics approval | The PI, under the recorded delegation, for the forskningshuvudman |
| A plan §15 Q row | The role in the "Svarar" column of the G0 pack §7 for that row |
| The MDR intended purpose (`../intended-purpose-statement.md`) | The issuer of the intended-purpose statement, together with the PI (plan §3) |
| Whether a JF legal opinion is ordered | The authorised representative who orders the opinions |
| A lenient practice (step 5) | Always includes the authorised representative |
| Any other framework | The authorised representative |

The delegation reference for each confirming role is recorded in the roles memo (`../governance/roller-och-dataflöden.md` §3.3 pt 12).

**Confirmation by register version.** A role may confirm several entries at once. A dated document names:

- the register version;
- the git commit;
- the SHA-256 of the delivered PDF/A;
- the entries it confirms.

Each of those entries then records the confirmation.

**Entries are never deleted, and never edited in substance once adopted.**

- After adoption, only Status, Confirmed by and History change.
- One exception: Change control and Design may be completed, never altered, by appending, for example with the CHG answer, the test IDs or the back-citations. Each completion gets a dated History line.
- History lines are dated and append-only.
- Any other change of substance is a new entry that supersedes the old one (compare RDR rule 2). A relaxation, where a later answer allows less, is such a new entry, and it is confirmed by the same roles.

## 7. The controller sees every entry and decides

- **Production gate.**
  - No REQ row that cites an entry is set to `implemented`, and no function that the entry shapes is enabled outside dev and CI, until the entry is `confirmed`.
  - This mirrors the RDR rule (playbook §2.8; REQ-GOV-011). Until confirmation the function sits behind a default-off flag, and the release-activation record lists the flag with its DBR.
  - Plan §6 makes this a G3 and G5 criterion.
- **Points of no return.** An entry whose point of no return (criterion 4) falls before the next gate goes to its confirming roles at once. The delivery that is the point of no return waits for the confirmation, or for the controller's written decision to leave the item out.
- **Delivery.**
  - At each gate, the following go to the controller as PDF/A with the gate snapshot (playbook §6), and the controller registers them:
    - the method;
    - the register;
    - the owner-direction entries of `../progress.md` (Issues / decisions).

    This follows the roles memo §3.6 rule for documents that belong to the controller.
  - Each delivery is listed in the register's table "Deliveries to the controller", filled in from the registrator's receipt. Claude Code never fills in the reference.
  - Each delivered version is self-contained.
  - Entries added between gates go with the next gate snapshot, unless a point of no return comes first.
  - At close-out, the register is part of "the regulatory documents at the tag as PDF/A" in the archive package (RDR-18 pt 8).
- **What the controller sees.** The G0 pack (PU-13 and §8) and each PI question sheet list the stricter readings adopted. They list separately the entries resting on a lenient practice, which the controller must decide.
- **Silence is not recorded as confirmation.**
- **The controller can ask for less or more at any time.** The change is recorded as a superseding entry.
- **RDRs.** An RDR that rests on an entry follows RDR rule 5. Its approval confirms the entry only for the frameworks whose confirming roles sign the RDR. For any other framework, the entry must be confirmed before a REQ row citing it reaches `implemented`. Rule 5 does not change who approves an RDR.

## 8. Answering an inquiry

An inquiry to the forskningshuvudman or the controller is answered by them. The owner and the operator supply the record.

1. **Name the design element** asked about: a function, a data item or a routine.
2. **Find its REQ rows** in `../traceability-matrix.md`, and the RDRs and register entries they cite. The guard checks that the citation runs both ways.
3. **Read the register entry.** It gives:
   - the question, the readings and the basis;
   - the evidence, with who checked it and when;
   - the criteria, the change control, the cost and the route not taken;
   - who adopted it for the build;
   - who confirmed it for the controller, and when.
4. **Find the proof.** The REQ's verification cell names the test that proves the design does what the entry says.
5. **Find the history.** The controller's registered PDF/A copies show each version as it stood at each gate, together with the owner's directions; the register's delivery table lists them. The git history adds the commits in between.
6. **Find the deliberation** behind the first entries in `../evidence/2026-12-10-design-simplification-analysis/`. It holds every agent's result, the reports and the PI question sheet.

**Model answer (Swedish).**

> Utvecklaren föreslog utformningen enligt metoden i `design-basis-method.md` (DBR-nnn, grund: …) i stället för att beställa ett rättsutlåtande, som hade kostat …. Ägaren beslutade den … att bygga den så ("Adopts: DBR-nnn" i ägarens inriktning). [PUA:s behöriga företrädare / arkivansvarig / registrator / PI för forskningshuvudmannen] bekräftade den genom … (namn, roll, dokumentreferens, datum). Underlag: …, kontrollerat av … den …. Registret levererades till PUA:s registrator i version …, dnr …. Utformningen genomförs av REQ-… och verifieras av testet ….

## 9. Keeping the record

- **Where it lives.** The method and the register are kept in the repository with the plan set, which is the developer's working copy. The controller holds the registered PDF/A copies delivered at each gate (§7).
- **Review at each gate.** The gate snapshot records:
  - the check of every entry's revisit triggers, together with the watch list (WP19-T17);
  - the entries still awaiting confirmation;
  - the entries whose point of no return comes before the next gate.

  An entry whose trigger has fired is decided again by a superseding entry.
- **When a basis no longer holds.** A session that finds such an entry writes it under "Issues / decisions" in `../progress.md`, drafts a superseding `proposed` entry, and then stops (playbook §2.6, §2.9). Examples: the practice source has changed, the rule has been amended, or a confirmation has been withdrawn.
- **Close-out.** The register goes into the archive package as one of the regulatory documents (RDR-18 pt 8).

## 10. Sammanfattning på svenska

**Varför.** Många frågor om vad en regel kräver kan föreslås avgjorda i utformningen, utan rättsutlåtande och utan myndighetsbeslut, eftersom projektet är litet och har en begränsad budget (ägarens inriktningar 2026-12-10). Personuppgiftsansvarig bekräftar dem.

**Vem beslutar.**

- **Utvecklaren föreslår.** Ägaren är utvecklare och aldrig personuppgiftsansvarig. Med planens standardantagande för Q-23 är ägaren också ställföreträdande operatör och därmed underbiträde (roll-PM §6.1).
- **Ägaren beslutar att bygga** förslaget i utveckling och CI.
- **Den roll hos personuppgiftsansvarig eller forskningshuvudmannen som svarar för regelverket bekräftar** posten.
- **Inget tas i bruk utanför utveckling och CI** (inte i staging eller produktion) förrän posten är bekräftad.

**Ordningen** (§3). Det första steg som är tillämpligt används:

1. **Avgjort:** en godkänd RDR, ett godkännande, ett beslut, ett avtal eller en VER-signerad källrad anger redan svaret.
2. **Praxis som är minst lika sträng** som de andra rimliga tolkningarna. Minst en källa kommer från huvudmannen, en tillsynsmyndighet eller publicerade jämförbara studier, bedöms som stark eller måttlig och är arkiverad.
3. **Strängare tolkning** genom utformningen, om alla fem villkoren nedan är uppfyllda.
4. **Robust utformning** som fungerar oavsett svar, när inte alla villkor är uppfyllda. Den används om den kostar mindre än att fråga, eller om ägaren väljer den.
5. **Mildare praxis** läggs fram för personuppgiftsansvariges beslut, med praxis som rekommenderat svar.
6. **Fråga:** bekräftelse av ett faktum, beslut av huvudmannen eller rättsutlåtande. Huvudmannen beslutar om ett rättsutlåtande beställs. En JF-delfråga som en bekräftad post stänger beställs inte.

**De fem villkoren för strängare tolkning:**

1. Frågan gäller tolkning, inte fakta, godkännanden, avtal, roller eller beslut som är förbehållna någon annan.
2. En och samma strängare tolkning uppfyller alla berörda regelverk. Den krockar till exempel inte med uppgiftsminimering, med etikgodkännandets omfattning eller med rätten till radering.
3. Ändringen är liten:
   - inga nya uppgifter om någon registrerad;
   - inga nya texter eller steg för deltagare eller prospekt;
   - inga nya dataflöden, mottagare eller underbiträden;
   - ingen ny funktion;
   - inget brott mot de icke förhandlingsbara kraven;
   - högst cirka 3 persondagar, med försumbar löpande insats.

   Ändringen utlöser inget stoppvillkor i playbookens §3 som bara en ny RDR kan omfatta. Utlöser den ett stoppvillkor som en befintlig RDR omfattar, till exempel T13 (arkiv, RDR-18), går den igenom stoppvillkorets rutin, för T13 arkivkontrollen, och posten anger CHG och resultat.
4. Ändringen kan tas bort senare utan att deltagardata berörs. Posten anger när det inte längre går, till exempel efter leverans till arkivet, och den bekräftas före den tidpunkten.
5. Den antagna tolkningen och vem som ska bekräfta den skrivs in i registret.

**Registret.** Varje sådant förslag förs in i `design-basis-register.md` med:

- fråga, regelverk och tolkningar;
- valt svar och skäl, och vad det hade kostat att fråga;
- underlag med källa, vem som kontrollerade det och när;
- ändringskontroll (CHG, stoppvillkor, arkivkontroll);
- kostnad, risk och omprövningsvillkor;
- vem som ska bekräfta, vem som antog och vem som bekräftade.

**Vem bekräftar.**

| Regelverk eller fråga | Bekräftar |
|---|---|
| Dataskydd, sekretess och utlämnande | PUA:s behöriga företrädare. Dataskyddsombudet ger råd men bekräftar inte. |
| Arkiv | Arkivansvarig |
| Registrering enligt OSL 5 kap. | Registrator |
| Etikgodkännandets omfattning | PI enligt delegation |
| En fråga i planens §15 | Den som svarar enligt G0-underlaget §7 |
| Avsett ändamål enligt MDR | Utfärdaren av avsiktsförklaringen tillsammans med PI |
| Om ett rättsutlåtande beställs | Den behöriga företrädaren |

**Vad metoden aldrig avgör:**

- etikgodkännanden och ändringsansökningar;
- RDR-godkännanden;
- DPIA;
- gallringsbeslut och eventuellt samråd med Riksarkivet;
- registrering av studien;
- avtal och underbiträden;
- roller och rättslig grund;
- personuppgiftsansvariges egna beslut om behandlingen: ändamål, vilka uppgifter om vilka, hur länge, mottagare, begäranden och radering, incidentanmälan, utlämnande och registrering;
- information till deltagare, prospekt och vårdnadshavare;
- stängning av en Q-fråga;
- beställning av rättsutlåtanden;
- MDR-status, grindar, VER och underskrifter;
- icke förhandlingsbara krav;
- deltagartexter;
- något som kräver en ny funktion eller ändrar avsett ändamål, påståenden, målgrupp eller insatsens innehåll (T19).

**Personuppgiftsansvarig får registret, metoden och ägarens inriktningar** som PDF/A vid varje grind och kan när som helst begära mer eller mindre. Tystnad räknas inte som bekräftelse.

**En förfrågan till forskningshuvudmannen eller personuppgiftsansvarig** besvaras av dem. Ägaren och operatören lämnar underlaget.

## History

| Date | Version | Change |
|---|---|---|
| 2026-12-10 | 0.1 | First draft, on the owner's directions of 2026-12-10 (stricter reading by design; document the design basis so that a later inquiry can be answered). Decision order, the five criteria, reserved decisions, recording duty, controller visibility, inquiry procedure, Swedish summary. |
| 2026-12-10 | 0.1 | Review before first use (adversarial review, three lenses, each verified), still a draft. Changes: <br>• who decides: the developer proposes, the owner adopts for the build only, the controller confirms by framework role (never the DPO), and nothing runs in production before confirmation (parity with RDRs); <br>• Q rows and JF legal opinions stay the forskningshuvudman's decision; <br>• change control, tripwires and the archive check apply under every step; <br>• worked example corrected (T13, the archive check, the point of no return, the minimisation conflict); <br>• definition of "stricter", with more conflict pairs; <br>• Art. 25(1) quoted in full, and the limited role of cost stated; <br>• practice weight and evidence standard; <br>• statuses: `relaxed` removed, entries frozen after adoption, supersession and withdrawal rules; <br>• delivery to the controller as PDF/A at each gate and in the archive package; <br>• revisit triggers checked at each gate; <br>• Överklagandenämnden added as an inquirer; <br>• the owner's practice and budget direction added; <br>• Swedish summary made faithful to the English. |
| 2026-12-10 | 0.2 | Fix verification after the review (closure check of the 48 findings; fresh adversarial pass, 22 findings). <br>• Who decides: the owner's possible sub-processor role under the Q-23 default; confirming roles by framework (Q rows per the G0 pack §7; secrecy to the authorised representative; MDR to the issuer with the PI; lenient practice always includes the authorised representative), anchored in the roles memo. <br>• Statuses and lifecycle: supersession only once the replacement reaches the same status; adoption and withdrawal by "Adopts:" and "Withdraws:" clauses, and only after the method itself is adopted; no merge into main before adoption. <br>• Gates and delivery: points of no return confirmed in time; delivery table; owner directions delivered with the register; JF sub-questions closed by a confirmed entry leave the G0 legal-opinion order. <br>• Content: step 1 needs an approved RDR or a VER row; step 4 compared with the cost of asking; practice needs a filed level 1–3 source rated strong or moderate; step-6 records state the route; the controller's own decisions reserved (§5); a completion exception to the freeze; criterion 5 reworded; worked example aligned with GDPR Art. 5(1)(e), 17(3)(b) and (d), and 89(1); a sentence on who answers an inquiry. <br>• Wording: §1 lists four ways; Swedish corrections (prospekt, stoppvillkor, utveckling och CI, T19). <br>• Version labels now change with every change of text. |
| 2026-12-11 | 0.3 | KI re-base only (owner direction 2026-12-11, "Karolinska Institutet is forskningshuvudman"): Region-specific wording removed in §1 (archive authority), §3 (source levels 1 and 2), §4 (worked example: a planned KI gallring decision; the arkivansvarig's archive-check answer) and §6 (archive row: the arkivansvarig, who decides whether KI consults Riksarkivet). No rule of the method changes: the decision order, the five criteria, the threshold, the statuses, the confirming roles and the production gate stay as the owner adopted them at v0.2 (owner direction 2026-12-11, decisions 1–4) |
| 2026-12-11 | 0.4 | KI re-base review, wording only: the intro and §4 record the owner's adoption at v0.2 (2026-12-11, decisions 1–4); in the §5 and Swedish-summary lists of reserved decisions, "tillstyrkan" (a Regionarkivet act) is removed and samråd means samråd with Riksarkivet, which KI's arkivansvarig decides on; Binds-to corrected to the re-based versions (register v0.3, plan v0.11, RDRs v0.11, playbook v0.9, matrix v0.12, G0 pack v0.7, roles memo v0.7, JF list v0.6, checklist v0.7). No rule of the method changes; whether v0.3 and v0.4 need their own "Adopts:" clause is for the owner |
| 2026-12-11 | 0.5 | Binds-to only, after the design simplification cuts were applied (owner direction 2026-12-11, decisions 1–4, "Approve all 77"): register v0.4, plan v0.12, RDRs v0.12, playbook v0.10, matrix v0.13, G0 pack v0.8, roles memo v0.8, JF list v0.7, checklist v0.8. No wording change, so the owner's adoption of v0.4 on 2026-12-11 (owner direction "method v0.3 and v0.4") covers this version |
| 2026-12-11 | 0.6 | Binds-to only, after the owner decisions (a)–(h) of the walk-through after the cut change set were applied (owner direction 2026-12-11, decisions (a)–(h)): register v0.5, plan v0.13, RDRs v0.13, playbook v0.11, matrix v0.14, G0 pack v0.9, roles memo v0.9, JF list v0.8, checklist v0.9 (after the PDL wording check of 2026-12-11). No wording change, so the owner's adoption of v0.4 on 2026-12-11 (owner direction "method v0.3 and v0.4") covers this version |
| 2026-12-12 | 0.7 | Binds-to only, after the owner decisions (i) and (j) were applied (owner direction 2026-12-12, decisions (i) and (j)): register v0.6, plan v0.14, RDRs v0.14, matrix v0.15, G0 pack v0.10; playbook v0.11, roles memo v0.9, JF list v0.8 and checklist v0.9 unchanged. No wording change, so the owner's adoption of v0.4 on 2026-12-11 (owner direction "method v0.3 and v0.4") covers this version |
| 2026-12-12 | 0.8 | Binds-to only, after the owner direction of 2026-12-12 was applied (owner direction 2026-12-12, Afa terms and development funding): register v0.7, plan v0.15, RDRs v0.15, G0 pack v0.11, roles memo v0.10, JF list v0.9; playbook v0.11, matrix v0.15 and checklist v0.9 unchanged. No wording change, so the owner's adoption of v0.4 on 2026-12-11 (owner direction "method v0.3 and v0.4") covers this version |
