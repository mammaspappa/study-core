# Design simplification analysis, 2026-12-10: archive of all agent results

Read-only analysis. Nothing in the plan set has been changed by it, and no
VER, approval, gate or signature field has been touched.

Two analysis workflow runs and one review run. The final documents sit at the
top of this folder: `report.md`, `frågor-till-PI.md` and `README.md`. They are
the run-2 documents after its completeness check and after the review of the
final documents (`review-of-final/`). The final field tables are in
`fields-strict/`.

## Run 1

Workflow run `wf_49e893ec-6e7`. The workflow has these stages:

1. **Practice dossier.** Two agents built it: internal practice (application,
   Egenvård, journalsystem) and external practice (guidance, published
   protocols, public web).
2. **Per field (F01–F11).** For each field:
   - an analyst writes a proposal per plan item;
   - a challenger tests it through two lenses, risk and simplification;
   - a reconciler writes the final field table.
3. **Synthesis.** The cross-field synthesis writes `report.md`,
   `frågor-till-PI.md` and `README.md`.
4. **Completeness.** A critic checks the work, and a gap-fill agent then
   edits the files in place.

The owner asked for every subagent's result to be kept, not only the final
report. This folder therefore keeps three kinds of material.

## `agents/`: every agent's returned result

The workflow journal records what each agent returned. Those returns are
copied here verbatim, one pair per agent and numbered in start order:

- `NN-label.json` holds the raw result.
- `NN-label.md` holds the same data rendered as tables.

`agents/index.md` lists every agent with its ID, phase, result size and the
tools it used.

The analyst and challenger results exist only here. Those agents wrote no
files of their own, and the reconciler's field report only summarises the
objections in its challenge log.

The extraction script is `work/da-extract.py`. Run 1's agents are numbered
at the top level of `agents/`; run 2's are in `agents/run2/`.

## `stages/`: files as they stood after each stage

Later agents rewrite some files in place. In particular, gap-fill edits
`fields/*.md` and `report.md`, so a snapshot is taken after each stage
before the next one can change anything:

- `stages/1-after-fields/` contains the two practice dossiers and the eleven
  reconciler field reports, as the reconcilers wrote them. The `.json` files
  are the reconcilers' own structured copies.
- `stages/2-synthesis-before-rule/` contains the cross-field report, the
  question sheet for the PI and the README that the synthesis produced. The
  synthesis ran before the owner gave the direction recorded in
  `docs/progress.md` ("stricter reading by design", 2026-12-10).

  The agent harness refused to let the synthesis agent write these files
  ("Subagents should return findings as text"), so the agent returned the
  three texts inside its result instead. They were split out of
  `agents/36-synthesis.json` exactly as returned.

### The run was stopped to apply the owner's new direction

The critic (agent 37) had started when the owner gave the direction, and
the run was stopped at that point. The critic's partial working files are in
`work/critic-work-stopped/`; it returned no result. The synthesis's own
working files are in `work/synth/`.

A follow-up run (run 2, below) applied the direction field by field and
then redid the synthesis and the completeness check.

## Run 2

Workflow run `wf_f7f5616d-2bf`. It started from run 1's reconciled field
tables and the owner direction "stricter reading by design". Its stages:

1. **Stricter-reading pass, one agent per field.** Each agent took every
   item and every lettered JF sub-question of its field. It asked whether
   a stricter reading could close the question by design at minor cost,
   and it reversed lenient run-1 defaults where the stricter reading was
   minor.
2. **Verifier, one agent per field.** The verifier checked every decision
   in both directions against the sources: is the stricter reading really
   minor, and is a kept question really needed? It returned the final
   table with a verification log.
3. **Synthesis.** It wrote the cross-field report, the Swedish question
   sheet and the README.
4. **Completeness critic, then gap fill.** The critic listed 29 problems,
   and the gap-fill agent fixed or narrowed each one against the files on
   disk. The orchestrator applied the gap fill's field corrections to the
   verified tables.

None of these agents wrote files into the repository. Each returned its
documents as text, and the orchestrator wrote them here.

### The method changed while run 2 was running

While run 2 was running, the owner asked for the considerations to be
documented ("document the design basis", `docs/progress.md`). The design
basis method and register were written, reviewed and revised to v0.2 in
that time (`../2026-12-10-design-basis-method-review/`).

Run 2 was stopped and resumed with an edited script:

- **What changed.** The verifier, synthesis and completeness prompts gained
  a `METHOD_UPDATE` block, and their items carry four more fields: register
  basis, confirming role, change control and point of no return.
- **What stayed the same.** The stricter-pass prompts did not change. The
  workflow cache therefore replayed the F01–F05 stricter passes, and F06
  and F07 ran again. Their first, stopped attempts are agents 6 and 7 in
  `agents/run2/index.md`; they returned nothing.
- **Script files.** Both versions of the script are in `work/run2/`
  (`workflow-script-as-launched.js`, `workflow-script-as-resumed.js`).

`METHOD_UPDATE` was written against an earlier draft of the method. It
names the PI as the role that closes plan §15 Q rows. Method v0.2 instead
gives that to the role in the G0 pack §7 "Svarar" column. The completeness
critic flagged this, and the gap fill carried it into the final documents.
`README.md` therefore states the v0.2 rule.

### Where run 2's material is

- **`agents/run2/`.** Every run-2 agent's returned result, verbatim, with
  `index.md`. `workflow-summary.json` holds the orchestrator's tallies and
  the gap fill's summary.
- **`fields-strict/`.** The final table per field, rendered by
  `work/run2/render-strict.py` from the verifier tables with the gap fill's
  corrections applied. `merged-tables.json` holds the same data, with the
  list of corrections applied.
- **`stages/3-synthesis-2-before-gap-fill/`.** The synthesis's three
  documents as returned, before the gap fill changed them.
- **`work/run2/`.** Item extracts the run-2 agents wrote while working
  (`f02items.txt` … `f08items.txt`, `items.txt`, `f04b.txt`, `f04c.txt`),
  both script versions, and the renderer.

## Review of the final documents

Workflow run `wf_00d43287-c50` checked the final documents against design
basis method v0.2. Four reviewers each used one lens, a refuting verifier
checked each reviewer's findings, and an edits agent then wrote exact
replacements for the upheld findings.

- **Findings.** 96 in total: 93 upheld in full or in part, 3 rejected.
- **Report, sheet and README.** 216 replacements were applied to the three
  documents.
- **Field tables.** The orchestrator applied the corrections that belong in
  the field tables to `fields-strict/merged-tables.json`, listed under
  `reviewCorrections`, and re-rendered the tables.
- **Before the review.** The documents as the agents returned them are in
  `stages/4-final-as-returned/`.
- **Everything else.** `review-of-final/README.md` describes the review,
  what changed in substance and the folder layout.

## `work/`: agents' working files that are results

Several agents wrote intermediate files while building their output, such
as item tables (`items.json`, `rest.json`), challenge logs and render
scripts. Those files are kept here as written.

## Not kept

Some files in the agents' working folders were plain-text extractions of
documents that are already filed in this repository. They were dropped as
duplicates:

- the application (`docs/evidence/source-documents/`);
- the Region Stockholm archive rules, CONSORT 2025, CONSORT-EHEALTH, TREND
  and MCFFS 2026:8/11/12 (`docs/evidence/primary-sources/`);
- run 2's extracts of RDR-18 (`docs/regulatory-decision-records.md`), BG-plan
  3.0, ARK 2026/92, ARK 2026/112, RS 2019-0549 and MCFFS 2026:8/11/12.

The agents' full conversation transcripts, with every tool call and fetched
page, were also left out. They stay in the session's own storage only.
