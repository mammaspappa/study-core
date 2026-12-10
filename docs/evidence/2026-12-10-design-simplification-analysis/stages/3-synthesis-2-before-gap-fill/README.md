# README — design simplification analysis, 2026-12-10

**What this is.** This folder, `docs/evidence/2026-12-10-design-simplification-analysis/`, holds the design simplification analysis for the study system of Afa Försäkring Dnr 20260248.

The owner asked for a thorough analysis before anything is cut, covering every field that affects the design. The analysis then had to follow three owner directions of 2026-12-10:

- **Practice and budget:** "needless debate of regulations need to be avoided. Perhaps answers can be found by looking at what is being done already."
- **Stricter reading by design:** "we should always, in these instances, default to the stricter interpretation of the relevant regulatory framework."
- **Document the design basis:** "so that any inquiry post design can be adequately answered."

**This is analysis only.**
- No file in `/home/user/study-core`, `/home/user/egenvard` or `/home/user/journalsystem` was changed by it.
- No VER was set, no approval, gate or signature was recorded, and no decision was taken.
- `docs/gates.json` and `docs/regulatory/rdr-01-status.json` are unchanged.
- Every proposal must be applied by the owner through the plan's own change control.
- Every "closed" question is a proposal. Under `docs/regulatory/design-basis-method.md` it becomes a `proposed` register entry, which the owner may adopt for development and CI only. The controller-side role for each framework confirms the entry before production. Silence is not confirmation.
- Proposals that touch a CLAUDE.md non-negotiable are marked "owner decision needed".

## How it was made

**Run 1** (workflow `wf_49e893ec-6e7`):
1. **Practice dossiers.** Two agents wrote them:
   - internal practice: the approved application, Egenvård, journalsystem and the huvudman rules on file;
   - external practice: authority guidance, published comparable trials and public web pages.
2. **Per field, F01–F11:**
   - an analyst classified every plan item that touches the field;
   - a challenger tested that classification through two lenses: risk, and simplify;
   - a reconciler checked the objections against the files on disk and wrote the final field table.
3. **Synthesis.** It wrote a report, a question sheet for the PI and a README. These are kept unchanged in `stages/2-synthesis-before-rule/`.
4. **Completeness check.** It had started when the owner gave the stricter-reading direction, and the run was stopped there. The critic's partial files are in `work/critic-work-stopped/`.

**Run 2** (workflow `design-analysis-stricter-reading`, `wf_f7f5616d-2bf`):
1. **Stricter-reading pass**, one agent per field. Each re-examined every row and every JF sub-question assigned to its field against the direction. Where a run-1 closure rested on a lenient reading, the pass tested whether the stricter reading could be adopted instead.
2. **Verifier**, one per field. Each tried to refute the pass, checked it against the primary texts on file, and wrote the final verified table with a verification log (145 changed or corrected decisions in all).
3. **Synthesis.** This edition of `report.md`, `frågor-till-PI.md` and this README.
4. **Completeness critic and gap fill.** They check that every JF-01…JF-23 sub-question and every Q-01…Q-41 is accounted for, and correct the documents in place.

**The method update.** While run 2 was running, the owner asked that the whole approach be documented, so that any later inquiry can be answered. Two documents were written, reviewed adversarially and revised in that time (commits e00b30b, de8255d, aa27670):

- `docs/regulatory/design-basis-method.md` v0.2, which sets out:
  - the decision order: settled; practice no less strict; stricter reading; robust design; lenient practice put to the controller; ask;
  - the five criteria (§4);
  - the reserved decisions (§5);
  - who confirms, by framework (§6);
  - the production gate (§7).
- `docs/regulatory/design-basis-register.md` v0.2. It has no entry yet.

Run 2's verifiers, synthesis and completeness stages apply method v0.2. Its stricter-reading pass agents worked from the earlier working criteria recorded in `docs/progress.md`, and the verifiers corrected them where the method differs. The main differences:
- practice needs a filed level 1–3 source;
- participant and prospect text is reserved;
- roles, contracts and the controller's own processing decisions are reserved;
- erasure against archive retention, and logging against minimisation, are conflict pairs;
- the confirming role is never the DPO.

## Layout

- **`report.md`** (final). Sections (a)–(l):
  - (a) the answer to the owner;
  - (b) counts, with the JF table;
  - (c) robust designs;
  - (d) the assumptions register;
  - (e) what remains;
  - (f) the cut and simplify list;
  - (g) what must stay;
  - (h) gaps;
  - (i) cross-field conflicts;
  - (j) order of work;
  - (k) stricter reading by design;
  - (l) draft register entries, grouped by confirming role.
- **`frågor-till-PI.md`** (final). The question sheet in Swedish for one meeting. It also has two sections listing the stricter readings proposed and the lenient practices that need the controller's decision.
- **`README.md`** (this file).
- **`ARCHIVE.md`.** How the agent results were kept, and what was left out.
- **`fields-strict/`.** The verified run-2 table for each field, rendered by the orchestrator. Each has its items, its JF sub-questions, effort, notes and verification log.
- **`stages/`.** Snapshots of files as they stood after each stage:
  - `1-after-fields/`: the run-1 practice dossiers and the eleven reconciler field reports;
  - `2-synthesis-before-rule/`: the pre-direction report, question sheet and README;
  - the run-2 snapshots added by the orchestrator.
- **`agents/`.** Every agent result of both runs, verbatim, as JSON and rendered Markdown, numbered in start order. `agents/index.md` lists them.
- **`work/`.** The agents' working files that are results (item tables, challenge logs, render scripts), and the stopped critic's partial files.

## Vocabulary

**Proposals:**
- **keep:** leave as planned.
- **simplify:** keep the purpose, with smaller scope.
- **assume-default:** adopt existing practice and record it.
- **robust-design:** a design that works under every plausible answer.
- **stricter-default:** the owner's direction applies; the stricter reading is adopted by design and recorded as an assumption that can be relaxed later.
- **confirm-fact:** one person confirms it in one e-mail.
- **huvudman-decision:** a decision for the forskningshuvudman or the controller, with a recommended default.
- **legal-opinion:** needs a lawyer, and the reason is stated.
- **cut:** remove.
- **defer:** postpone, with a gate and a trigger.

**Register basis.** The register uses four bases:
- `practice`: assume-default backed by a filed level 1–3 source;
- `stricter-reading`: stricter-default;
- `robust-design`;
- `practice-lenient`: a lenient practice put to the controller.

## Limits

- Effort figures are analyst judgements, not measurements. Plan on the low end and expect ±50 % on single items.
- Web facts in the field tables are dated search snippets unless a filed copy is cited.
- Some hosts were unreachable from the sessions: www.riksdagen.se and certification.enisa.europa.eu in run 2, and in run 1 46elks.com, staff.ki.se, medarbetare.ki.se, clinicaltrials.gov, jmir.org, neqscale.com and iterapi.se.
- Counts after de-duplication involve judgement where two fields analysed the same plan item. The merges are listed in `report.md` §(i).
- Nothing here is legal advice, an approval or a decision. No therapeutic or efficacy claims are made.
