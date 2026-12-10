# design-analysis/ — README

**What this is.** This folder holds the design simplification analysis for the study system of Afa Försäkring Dnr 20260248. It was made on 2026-12-10 because the owner asked for 'a more thorough analysis before we cut', covering every field that affects the design.

**This is analysis only.** No file in /home/user/study-core, /home/user/egenvard or /home/user/journalsystem was changed. No VER was set, no approval or gate was recorded, and no decision was taken. Every proposal has to be applied by the owner through the plan's own change control. Proposals that touch a CLAUDE.md non-negotiable are marked 'owner decision needed'.

**Contents**
- **report.md:** the synthesis, sections (a) to (j):
  - (a) the answer to the owner;
  - (b) counts and the JF-01…JF-23 table;
  - (c) robust designs;
  - (d) the assumptions register;
  - (e) what remains;
  - (f) the cut and simplify list;
  - (g) what must stay;
  - (h) gaps;
  - (i) cross-field conflicts;
  - (j) order of work.
- **frågor-till-PI.md:** a question sheet in Swedish for one meeting, with recommended defaults so that 'ja' closes each question.
- **practice-internal.md:** what is already committed (the approved application, the study flow) or already in place (journalsystem in production, Egenvård templates, huvudman rules on file).
- **practice-external.md:** what comparable Swedish research and the authorities (EPM, IMY, KI, Region Stockholm, Socialstyrelsen) already do. Web entries are search snippets and are marked as such.
- **fields/F01…F11 *.md** (plus .json for F01, F02, F03, F07 and F10): the final reconciled field analyses, each with its table, over-engineering list, gaps, challenge log and sources. The fields are:
  - F01 ethics, consent and minors;
  - F02 data protection;
  - F03 secrecy, records and archives;
  - F04 care boundary and safety;
  - F05 MDR and intended purpose;
  - F06 trial methodology and reporting;
  - F07 security, infrastructure and operations;
  - F08 SMS;
  - F09 accessibility, UX, content and recruitment;
  - F10 governance, contracts and budget;
  - F11 engineering process and documentation.
- **Working material (not deliverables):** app.txt, flow.txt, txt/, build/, f03/, f03-work/, f04scripts/, f04work/, f06c/, f07/, f10scripts/, f10work/, scripts/, and synth/ (the parser that counted the 641 rows).

**How it was made**
1. **Practice dossiers.** Internal practice (the application and the owner's systems) and external practice (Swedish research and authority guidance) were collected first, so that questions could be closed by existing practice instead of debate.
2. **Per field, three steps:**
   - an analyst classified every plan item that touches the field, using a fixed vocabulary;
   - a challenger reviewed it through two lenses: risk (what breaks if this cut or default is wrong?) and simplify (what is still over-built?);
   - a reconciler checked the objections against the files on disk and wrote the final table.
3. **Synthesis.** The proposal counts were parsed from the eleven final tables (641 rows). Items were de-duplicated across fields, conflicts resolved with a recommendation, and an assumptions register and effort estimate built.
4. **Completeness check.** Every JF-01…JF-23 and Q-01…Q-41 is accounted for in report.md (checked at synthesis). The workflow may run a further check.

**Vocabulary**
- **keep** — leave as planned.
- **simplify** — keep the purpose, smaller scope.
- **assume-default** — adopt existing practice and record it as an assumption.
- **robust-design** — a design that works under every answer.
- **confirm-fact** — one email or meeting settles it.
- **huvudman-decision** — a genuine decision for the forskningshuvudman.
- **legal-opinion** — needs a lawyer, and the reason is stated.
- **cut** — remove.
- **defer** — postpone, with a named gate and trigger.

**Limits**
- Effort figures are analyst judgements, not measurements. Plan on the low end.
- Web facts are dated search snippets. Several hosts were outside the session's allowed network: 46elks.com, staff.ki.se, medarbetare.ki.se, clinicaltrials.gov, jmir.org, neqscale.com and iterapi.se.
- Nothing here is legal advice, and no therapeutic or efficacy claims are made.
