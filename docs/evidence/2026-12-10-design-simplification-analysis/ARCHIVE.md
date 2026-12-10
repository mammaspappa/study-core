# Design simplification analysis, 2026-12-10: archive of all agent results

Read-only analysis. Nothing in the plan set has been changed by it, and no
VER, approval, gate or signature field has been touched.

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

The extraction script is `work/da-extract.py`.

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

A follow-up run applies the direction field by field and then redoes the
synthesis and the completeness check. Its agent results and documents are
added here the same way as those above. The final versions will sit at the
top of this folder.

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
  and MCFFS 2026:8/11/12 (`docs/evidence/primary-sources/`).

The agents' full conversation transcripts, with every tool call and fetched
page, were also left out. They stay in the session's own storage only.
