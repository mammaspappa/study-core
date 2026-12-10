# Design basis register — Afa Dnr 20260248 study system

**Version:** 0.1 (DRAFT: no entry yet)
**Date:** 2026-12-10
**Binds to:** `design-basis-method.md` v0.1; `../traceability-matrix.md` v0.7 (REQ-DOC-010); `../progress.md` (owner directions)

---

## How to read this register

Each entry records one question about what a rule requires. The design proposes to settle that question without a legal opinion and without an authority's decision, using the method in `design-basis-method.md`. An entry gives:

- the question and the readings considered;
- what the design follows, why no further answer was sought, and what asking would have cost;
- the evidence, with who checked it and when;
- the change control;
- the cost and the risk;
- who adopted the entry for the build, who must confirm it for the controller, and who did confirm it.

The guard test `tests/docs/design-basis.test.ts` (REQ-DOC-010) checks every entry.

This register is the developer's working copy. The controller holds the registered PDF/A copy delivered at each gate (method §7).

**Basis.** These follow the decision order in the method (§3):

- `practice`: existing practice answers the question at least as strictly as the other plausible readings (step 2).
- `stricter-reading`: the stricter reading is proposed by design because all five criteria hold (step 3; owner direction 2026-12-10).
- `robust-design`: the design works under every plausible reading (step 4).
- `practice-lenient`: practice relies on a lenient reading, the stricter reading is not minor, and the controller decides (step 5).

**Status.** These follow the method (§6):

- `proposed`: drafted by Claude Code.
- `adopted`: the owner's direction, recorded in `../progress.md` with its date and the DBR IDs. The entry is built and tested in development and CI only.
- `confirmed`: confirmed by the controller-side role for each framework it touches, with a document reference. Only then may a REQ row citing it be set to `implemented`, or its function be enabled outside dev and CI.
- `superseded by DBR-nnn`.
- `withdrawn`: a confirmed entry is never withdrawn, only superseded.

**Changes.** Entries are never deleted. After adoption, only Status, Confirmed by and History change. Any change of substance, including a relaxation, is a new entry that supersedes the old one.

## Index

| DBR | Title | Basis | Status | Plan items |
|---|---|---|---|---|

## Entries

There are no entries yet.

The first entries will come from the design simplification analysis of 2026-12-10, once the owner has decided which of its proposals to adopt. The analysis is in `../evidence/2026-12-10-design-simplification-analysis/`. Each adopted proposal becomes one entry: a practice default, a robust design, a stricter-reading default or a lenient practice for the controller to decide.

## Entry template

Copy the block below for a new entry. It sits in a code fence, which the guard ignores. Every field must be filled, and template text left as it is fails the guard. Write "n/a" where a field does not apply. Write "—" in Adopted by and Confirmed by until that step has happened.

```markdown
### DBR-nnn — <short title>

| Field | Content |
|---|---|
| Status | proposed |
| Basis | practice / stricter-reading / robust-design / practice-lenient |
| Question | The question as it was open, with its IDs (JF-nn sub-question, Q-nn, RDR-nn pt n, REQ-…) |
| Frameworks | Each framework and provision considered, with SRC ID and status (VER / PRIM / EXT / INT / PEND) |
| Readings | The plausible readings, from lenient to strict |
| Adopted | The answer the design follows |
| Why no further answer was sought | practice: the practice and its strength (strong / moderate / weak); robust-design: the readings it covers; stricter-reading: which criteria make asking unnecessary; practice-lenient: why the stricter reading is not minor. In every case: the route not taken (confirm-fact / huvudman decision / legal opinion) and its rough cost |
| Criteria | stricter-reading: 1 interpretive: yes, …; 2 one stricter reading: yes, … (frameworks checked, conflicts found); 3 minor: yes, … (effort …); 4 reversible: yes, … (point of no return …); 5 recorded: this entry. Other bases: n/a |
| Evidence | For each source: a path under evidence/ (with SHA-256 for a filed copy) or a URL with its retrieval date; a short verbatim quote; checked by …, on … |
| Design | REQ, WP, RDR and test IDs that implement it (each must cite this entry back) |
| Change control | CHG-nnnn; tripwires hit (T-n) and their routine (for example the archive check, with its result); approved texts compared (version); or "n/a (before G2, no tripwire)" |
| Cost | One-off and recurring person-days (PD) |
| Risk if wrong | The consequence, and how it is reversed |
| Revisit if | Triggers (an answer from the controller, a watch-list row, a gate, a change in the rule) |
| Controller visibility | Where the controller sees it (G0 pack PU-13 and §8; the PI question sheet; the gate snapshot) |
| Confirmation needed from | The controller-side role for each framework (method §6): authorised representative / arkivansvarig / registrator / PI (ethics scope, Q rows) |
| Adopted by | — (until the owner's direction: "owner, progress.md YYYY-MM-DD") |
| Confirmed by | — (until confirmed: "name, role, document reference, YYYY-MM-DD") |
| Analysis | Where the deliberation is filed (evidence/…) |
| History | YYYY-MM-DD proposed (…) |
```

## History

| Date | Version | Change |
|---|---|---|
| 2026-12-10 | 0.1 | Register created on the owner's direction of 2026-12-10 (document the design basis). Field list, basis and status values, index, template. No entry yet. |
| 2026-12-10 | 0.1 | Review before first use, still without entries. New fields: Change control and Confirmation needed from. The `relaxed` status is removed: a relaxation is a superseding entry. Entries are frozen after adoption, and confirmed entries are never withdrawn. The owner's adoption covers development and CI only, and confirmation by controller-side role is needed before production. The template asks for the route not taken and its cost, the evidence checker and date, and the point of no return. |
