# Design basis register — Afa Dnr 20260248 study system

**Version:** 0.1 (DRAFT: no entry yet)
**Date:** 2026-12-10
**Binds to:** `design-basis-method.md` v0.1; `../traceability-matrix.md` v0.7 (REQ-DOC-010); `../progress.md` (owner directions)

---

## How to read this register

Each entry records one question about what a rule requires. The design settled that question without a legal opinion and without an authority's decision, using the method in `design-basis-method.md`. An entry gives:

- the question and the readings considered;
- what the design follows, and why no further answer was sought;
- the evidence, the cost and the risk;
- who adopted the entry, and whether the controller confirmed it.

The guard test `tests/docs/design-basis.test.ts` (REQ-DOC-010) checks every entry.

**Basis.** These follow the decision order in the method (§3):

- `practice`: existing practice answers the question at least as strictly as the other plausible readings (step 2).
- `stricter-reading`: the stricter reading is adopted by design because all five criteria hold (step 3; owner direction 2026-12-10).
- `robust-design`: the design works under every plausible reading (step 4).
- `practice-lenient`: practice relies on a lenient reading, the stricter reading is not minor, and the controller sees this (step 5).

**Status.** These follow the method (§6):

- `proposed`: drafted, not yet adopted.
- `adopted`: the owner's direction, recorded in `../progress.md` with its date.
- `confirmed`: a named human of the forskningshuvudman or the controller has confirmed it, with a document reference.
- `relaxed`: a later answer allows less, and the design change is recorded.
- `superseded by DBR-nnn`.
- `withdrawn`.

Entries are never deleted. A change adds a line to the entry's History field.

## Index

| DBR | Title | Basis | Status | Plan items |
|---|---|---|---|---|

## Entries

There are no entries yet.

The first entries will come from the design simplification analysis of 2026-12-10, once the owner has decided which of its proposals to adopt. The analysis is in `../evidence/2026-12-10-design-simplification-analysis/`. Each adopted proposal becomes one entry: a practice default, a robust design or a stricter-reading default.

## Entry template

Copy the block below for a new entry. It sits in a code fence, which the guard ignores. Every field must be filled. Write "n/a" where a field does not apply, and "—" in "Adopted by" or "Confirmed by" until that step has happened.

```markdown
### DBR-nnn — <short title>

| Field | Content |
|---|---|
| Status | proposed |
| Basis | practice / stricter-reading / robust-design / practice-lenient |
| Question | The question as it was open, with its IDs (JF-nn sub-question, Q-nn, RDR-nn pt n, REQ-…) |
| Frameworks | Each framework and provision considered, with SRC ID and status (VER / PRIM / EXT) |
| Readings | The plausible readings, from lenient to strict |
| Adopted | The answer the design follows |
| Why no further answer was sought | practice: the practice and its strength; robust-design: the readings it covers; stricter-reading: "the five criteria hold" (see Criteria); practice-lenient: why the stricter reading is not minor |
| Criteria | stricter-reading: 1 interpretive: …; 2 one stricter reading: … (frameworks checked, conflicts found); 3 minor: … (effort …); 4 reversible: …; 5 recorded: this entry. Other bases: n/a |
| Evidence | Paths under evidence/ or URLs with retrieval date, each with a short verbatim quote |
| Design | REQ, WP, RDR and test IDs that implement it |
| Cost | One-off and recurring person-days |
| Risk if wrong | The consequence, and how it is reversed |
| Revisit if | Triggers (an answer from the controller, a watch-list row, a gate, a change in the rule) |
| Controller visibility | Where the controller sees it (G0 pack §8; the PI question sheet) |
| Adopted by | — (until the owner's direction: "owner, progress.md YYYY-MM-DD") |
| Confirmed by | — / not required / name, role, document reference, YYYY-MM-DD |
| Analysis | Where the deliberation is filed (evidence/…) |
| History | YYYY-MM-DD proposed (…) |
```

## History

| Date | Version | Change |
|---|---|---|
| 2026-12-10 | 0.1 | Register created on the owner's direction of 2026-12-10 (document the design basis). Field list, basis and status values, index, template. No entry yet. |
