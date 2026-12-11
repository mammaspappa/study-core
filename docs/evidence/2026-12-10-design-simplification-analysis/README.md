# README — design simplification analysis, 2026-12-10

**What this is.** This folder holds the design simplification analysis for the study system of Afa Försäkring Dnr 20260248, made under three owner directions of 2026-12-10: practice and budget (“needless debate of regulations need to be avoided”), stricter reading by design, and document the design basis.

**Analysis only.** No file in study-core, egenvard or journalsystem was changed by it; no VER, approval, gate or signature was recorded; `docs/gates.json` and `docs/regulatory/rdr-01-status.json` are unchanged. Every “closed” question is a proposal that becomes a `proposed` register entry under `docs/regulatory/design-basis-method.md`; the owner may adopt it for development and CI only; the controller-side role confirms it before production (never the DPO, the owner, the operator or Klara). A plan §15 Q row is closed by its G0 pack §7 answerer.

## How it was made

**Run 1** (`wf_49e893ec-6e7`): practice dossiers; per field (F01–F11) analyst, challenger, reconciler; synthesis (kept in `stages/2-synthesis-before-rule/`); a completeness check stopped by the new direction (`work/critic-work-stopped/`).

**Run 2** (`wf_f7f5616d-2bf`):
1. A stricter-reading pass per field.
2. A verifier per field applying method v0.2: 146 verification rows, 73 of which changed a decision or the questions it closes.
3. Synthesis: `report.md`, `frågor-till-PI.md`, this README.
4. Completeness critic and gap fill: 29 findings checked against the files and fixed or narrowed (report.md, “Completeness check”). Main effects: no entry rests on the owner or Klara as confirmer; contract clauses, the reserved 10:2a and registration questions, and entries with more than negligible recurring effort became robust designs; B2 (consent copy) became robust after EPM Vägledning p.38; a step-1 column separates statute-only JF items; register formalities (REQ row, RDR-18 pt 11 row) added; the field tables in `fields-strict/` carry the corrections.

**Review of the final documents** (`wf_00d43287-c50`, 2026-12-10/11): four reviewers (method conformance, counts, source accuracy, non-negotiables and the sheet), a refuting verifier per reviewer, and exact replacements for the 93 upheld findings. Main effects: G4, A9 and A2 withdrawn as stricter readings; JF-17 a–c to a legal opinion; H27 needs a recorded amendment of G0 criteria 3 and 16; reminder option B needs a revised RDR-09 and an IPS row; the token-open audit cut is OD-13 (T12); every entry batched before its point of no return. See `review-of-final/README.md` and report.md “Review corrections”.

**Method documents:** `design-basis-method.md` v0.2 (decision order, five criteria, reserved decisions, confirming roles, production gate) and `design-basis-register.md` v0.2 (no entry yet).

## Layout

- `report.md` (final): (a) answer; (b) counts and JF table; (c) robust designs; (d) run-1 assumptions; (e) what remains; (f) cuts and owner decisions; (g) must stay; (h) gaps; (i) conflicts; (j) order of work; (k) stricter reading; (l) draft entries by confirming role; completeness check.
- `frågor-till-PI.md` (final): Swedish question sheet, with lists of stricter readings, robust designs and lenient readings put to the controller as decisions.
- `ARCHIVE.md`; `fields-strict/` (verified tables with gap-fill and review corrections); `review-of-final/`; `stages/` (including `4-final-as-returned/`); `agents/`; `work/`.

## Vocabulary

Proposals: keep, simplify, assume-default, robust-design, stricter-default, confirm-fact, huvudman-decision, legal-opinion, cut, defer.

Register bases: `practice` (filed level 1–3 source), `stricter-reading`, `robust-design`, `practice-lenient` (none after the gap fill). JF items settled by statute or an approval once VER-signed are “step 1”, not entries.

## Limits

- Effort figures are judgements (±50 %). Totals in report.md are summed once per §l entry.
- Web facts are dated search snippets unless a filed copy is cited. Unreachable hosts: www.riksdagen.se and certification.enisa.europa.eu (run 2); 46elks.com, staff.ki.se, medarbetare.ki.se, clinicaltrials.gov, jmir.org, neqscale.com, iterapi.se (run 1).
- De-duplication involves judgement; merges are in report.md §(i).
- Nothing here is legal advice, an approval or a decision. No therapeutic or efficacy claims are made.
