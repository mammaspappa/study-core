# Run records: the 77 approved design cuts applied (2026-12-11)

The owner approved all 77 cuts of the design simplification analysis (`progress.md`, owner direction 2026-12-11, decisions 1–4, "Approve all 77"; report `../2026-12-10-design-simplification-analysis/report.md` §f). This folder keeps every agent result of the runs that applied them, the inputs each agent got, and the scripts that merged their output. Nothing here is a decision. The plan set itself carries the result; this folder shows how it was produced, so that each change can be traced back to the cut, the agent and the check behind it.

## How the change set was made

1. **Spec** (`01-spec/`; workflow wf_c33d6525-0dc, 16 agents). Eight clusters of cuts. For each cluster, one agent wrote, per cut:
   - the disposition under KI as forskningshuvudman;
   - every place in the plan set the cut changes, as an anchor that occurs exactly once at HEAD `ee32ce3`;
   - the register entries it relies on, drafted and run through the register guard.

   A second agent tried to refute each cluster's spec and corrected it. Result: 77 cuts, 1,065 locations, 29 entry drafts, nothing missing. The dispositions:

   | Disposition | Count | Cuts |
   |---|---|---|
   | Apply | 54 | |
   | Apply in part | 9 | |
   | Held for the archive check | 8 | 7, 22, 42, 48, 57, 60, 64, 72 |
   | Moot under KI | 3 | 34, 44, 45 |
   | Flagged, not applied | 2 | 1, 40 |
   | Not made | 1 | 61 |

   Parts of cuts 8, 43 and 69 are also held. `result.json` is the workflow output; `cluster-notes-and-verdicts.md` holds the verifiers' notes and verdicts.

2. **Numbering.** The 27 entry drafts of cuts that are applied became DBR-001 … DBR-027, in natural order of their report IDs (`02-edit/dbr-map.json`).
   - Drafts C2 (cut 7) and A19 (cut 60) belong to held cuts, so they are not filed. They are kept in `held-entry-drafts.md` and are filed when CHG-0001 records KI's answer.
   - Filing them now would have made the current erasure and restore requirements wait for entries about a design that is not applied.

3. **Edit** (`02-edit/`). Three workflows ran in parallel:

   | Workflow | Document groups |
   |---|---|
   | wf_59edfe9a-c24 | plan (four line-range groups); register and CHG-0001 |
   | wf_459d67d9-fec | matrix (two groups); RDRs; G0 pack |
   | wf_f7af15b5-900 | JF list, KI list and letters; MDR template, system description and IPS; roles memo, ADR and README; playbook, progress and tests |

   - **Inputs.** Each group's input is `groups/<group>.json`: its locations, the cut specs, overlaps, versions and DBR numbers. Overlapping anchors from different clusters were routed to the same group. The rules every agent followed are in `rules.md`.
   - **Edit and verify.** One agent per group wrote exact edits (`edits/<group>.json`). A second agent tried to refute them and corrected them; the copies from before that check are `*.pre-verify.json`.
   - **Result.** 1,080 edits in 30 files, 3 of them new. They applied together with no overlap at HEAD.
   - **Lapsed locations.** In the playbook, 22 locations on the per-WP prompts lapsed because cut 47 replaces those prompts with one generic prompt. The hold notes of cuts 7 and 22 are carried by one sentence of that prompt.

4. **Merge** (`03-merge/`).
   - `apply-edits-v2.py` applies all edits all-or-nothing, with a check that each old text is unique at HEAD and that no two edits overlap.
   - `bulk-status.py` made cut 12's mechanical change: the last cell of every live REQ row becomes `—` (177 planned, 8 in-progress, 5 implemented).
   - `followups.md` lists what the edit verifiers saw outside their locations.

5. **Review** (`04-review/`). Three workflows ran ten reviewers, each followed by a refuting verifier:

   | Workflow | Reviewers |
   |---|---|
   | wf_0407fbc2-df7 | clusters c1, c2 and c3; the guard code |
   | wf_d2a6735f-55d | clusters c4, c5 and c6 |
   | wf_f7bb6737-f11 | clusters c7 and c8; register and versions |

   Each reviewer checked its cuts across the whole merged document set: completeness, cross-document consistency, cross-references, and the rules (fields, names, claims, decisions reserved for the controller, IPS, archive rule).
   - **Findings.** There were 139:
     - 111 fixed;
     - 3 refuted by the verifier;
     - 7 carried by another reviewer's fix;
     - 18 routed to a human or to the open citation check.

     The routed findings are listed in `progress.md`, in the 2026-12-11 entry "Design cuts applied".
   - **Conflicts.** Three conflicting edits to the roles memo history row were merged by hand. The copies from before the merge are `reviews/*.pre-merge.json`.
   - **Integration edits.** `reviews/z-integration*.json` hold the small integration edits: history rows that list every cut that touched a document.

## Checks on the final state

- **Guards.** `pnpm test` passes: 130 tests in 9 files.
  - At HEAD there were 133. Ten shared-wording cases were deleted by cut 49, with their fixtures.
  - New tests prove the derived status, rule 7(b) and the trace report.
- **Typecheck.** `tsc --noEmit` is clean.
- **Protected files.** `docs/gates.json`, `docs/regulatory/rdr-01-status.json` and `CLAUDE.md` are unchanged.
- **Fields.** No `[ATT FYLLA I]`, VER, approval, ethics, registry or signature field was filled in.
  - Markers disappear only with the sections cuts 20, 21 and 67 delete from the MDR template, and with letter D's withdrawn K-13.
  - New blank fields: GB-42, MK-15 and the merged MK-12.
- **No names or claims.** No person is named in new text, and no therapeutic or efficacy claim was added.
- **IPS.** The intended-purpose statement changed only in its Binds-to line and history (T19). Its pending wording is listed in `progress.md` for the issuer and the PI.
- **Method.** `design-basis-method.md` changed only in its Binds-to line (v0.5). The owner's adoption of v0.4 covers the wording.
