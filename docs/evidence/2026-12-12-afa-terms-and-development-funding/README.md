# Run records: Afa's terms and development funding (2026-12-12)

The owner direction is in `progress.md` (2026-12-12, "Owner direction: Afa's terms and development funding"). Nothing here is a decision.

- **Workflow.** wf_9304ea60-438 had two agents, which worked against HEAD ad9991c:
  - an edit agent, whose 58 edits are in `edits.pre-verify.json`;
  - a refuting verifier, which corrected seven of them. The final edits are in `edits.json`.

  The brief and the prompts are in `workflow-script.js`, and the workflow output is in `result.json`.
- **Final diff.** `final.patch` is the diff that was applied. It changes 9 files: plan, RDRs, G0 pack, roles memo, JF list, letters, method, register and README.
- **Quotes.** The application, agreement and terms were read from the filed PDFs in `evidence/source-documents/`. The quoted application passages are on p. 8.
- **Checks.** 135 tests pass, and the typecheck is clean. No field was filled in.
