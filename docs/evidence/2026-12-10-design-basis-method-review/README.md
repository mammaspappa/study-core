# Review of the design basis method, 2026-12-10

These are the deliberations behind `docs/regulatory/design-basis-method.md` and `docs/regulatory/design-basis-register.md`, which the owner asked for on 2026-12-10 so that any later inquiry about the design can be answered. All of this is analysis only: no VER, approval, gate or signature field was touched.

## What happened, in order

1. **First version, commit e00b30b.** The method, the register and the guard (REQ-DOC-010) were drafted on the owner's directions.
2. **Adversarial review, run `wf_6cbe854f-091`, folder `review-wf_6cbe854f-091/`.** Three reviewers looked at the first version through separate lenses: inquiry readiness; legal accuracy and roles; guard strength and consistency. A refuting verifier then checked each reviewer's findings. The verifiers upheld all 48 findings, 37 in full and 11 in part. `review-findings-48.json` lists every finding with its verdict and the fix the verifier refined.
3. **Fixes, commit de8255d.** The method and register were revised, still labelled v0.1.
4. **Fix verification, run `wf_23078995-a92`, folder `fix-verification-wf_23078995-a92/`.** Two checks ran on the revised version:
   - A closure check took each of the 48 findings in turn. It found 18 closed, 30 partly closed and none open.
   - A fresh adversarial pass looked for problems the fixes had introduced or left. It found 22: 3 high, 12 medium and 7 low.
5. **Second revision, commit aa27670.** Method and register v0.2. The applied changes are listed in `docs/progress.md` (Log, 2026-12-10, "Fix verification of the design basis method").

## Layout

- **`review-wf_6cbe854f-091/` and `fix-verification-wf_23078995-a92/`.** Every agent's returned result, verbatim from the workflow journal. Each agent has a raw `.json` file and an `.md` rendering, and `index.md` lists the agents with their tools.
- **`review-findings-48.json`.** The 48 findings of the first review, each with the verifier's verdict, reason and refined fix. The fix-verification agents worked from this file.
- **`probes/`.** The working files of the review and fix-verification agents:
  - the closure checker's note on each finding (`f00.txt`–`f47.txt`);
  - the throwaway TypeScript probes the agents ran against the guard to reproduce each gap (`probe*.ts`; `fresh/` holds the fresh pass's probes).

  - the probes the first review's guard reviewer and guard verifier wrote (`review-wf/review-guard/` and `review-wf/verify-guard/`). `verify-guard/lib/basis.ts` is the verifier's own edited copy of the guard, used to test its refined fixes; it is not the committed guard.

  The probes were run once at the time. They are not part of the test suite.

The agents' full conversation transcripts, with every tool call, are not kept here. They stay in the session's own storage only.
