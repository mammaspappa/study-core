# Run records: owner decisions (i) and (j) (2026-12-12)

The owner direction is in `progress.md` (2026-12-12, "Owner direction: decisions (i) and (j)"). Nothing here is a decision.

- **Workflow.** wf_cd6217f7-fcf had two agents, which worked against HEAD 1e6465c:
  - an edit agent, whose 37 edits are in `edits.pre-verify.json`;
  - a refuting verifier, which corrected the G0 pack's §1 heading date and history row; its 38 final edits are in `edits.json`.

  The brief and the prompts are in `workflow-script.js`, and the workflow output is in `result.json`.
- **Final diff.** `final.patch` is the diff that was applied. It changes 7 files: plan, matrix, RDRs, method, register, G0 pack and README.
- **Checks.** 135 tests pass, and the typecheck is clean. The IPS, CLAUDE.md, `docs/gates.json` and `docs/regulatory/rdr-01-status.json` are unchanged. No field was filled in.
