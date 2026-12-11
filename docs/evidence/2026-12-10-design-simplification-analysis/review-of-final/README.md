# Review of the final documents, 2026-12-10/11

This folder holds the review of the final documents of the design simplification analysis, checked against `docs/regulatory/design-basis-method.md` v0.2. The documents are `../report.md`, `../frågor-till-PI.md` and `../README.md`, together with the tables in `../fields-strict/`.

This is analysis only. No plan document, VER, approval, gate or signature field was touched.

## How it was done

Workflow run `wf_00d43287-c50` had three stages.

1. **Four reviewers, one lens each.**

   | Prefix | Lens |
   |---|---|
   | M | Conformance with method v0.2 |
   | C | Counts and internal consistency, recomputed from `merged-tables.json` |
   | S | Source accuracy of high-impact claims, checked against the primary texts on file |
   | N | Non-negotiables, project rules and the Swedish question sheet |

2. **Verification.** For each lens, a separate verifier tried to refute every finding against the files.
3. **Edits.** One agent turned the upheld findings into exact text replacements.

A container restart interrupted the edits agent, which appears as agent 9 in `agents/index.md`. The run was resumed: the eight finished reviewers and verifiers were served from the workflow cache, and the edits agent ran again as agent 10.

## Results

**Findings.** The reviewers raised 96 findings. The verifiers upheld 43 in full and 50 in part, and rejected 3. The rejected ones are:

| Finding | What it claimed | Why it was rejected |
|---|---|---|
| C-08 | JF-09 c should count as open. | A15's annex checklist answers JF-09 c's content questions. The PUA's own signed assessment is already shown as open under Q-27 (a) and H32, so moving JF-09 c would count it twice. |
| S-12 | The report presents the 1 h in MCFFS 2026:8 as a deadline. | The report and the F07 table call it a threshold and a design margin, and state the 24 h statutory clock. |
| N-02 | OD-5 weakens invariant I-05. | The premise was false: the plan's role table lists SELECT on answer tables under queue_owner's "Cannot do". OD-5 changes how I-05 is proved, not the invariant. |

**Edits to the report, sheet and README.** The edits agent returned 216 exact replacements:

- 162 in `report.md`;
- 53 in `frågor-till-PI.md`;
- 1 in `README.md`.

The orchestrator applied them with `work/orchestrator/apply-edits.py`. That script requires each old text to occur exactly once. All 216 applied, and the result is identical to the preview the edits agent made in its own working folder.

`report.md` now ends with the section "Review corrections (2026-12-10)", which lists every finding ID.

**Edits to the field tables.** The schema did not let the edits agent change the field tables, so the orchestrator made those fixes itself. It applied nine findings, in full or in part, to `../fields-strict/merged-tables.json` and re-rendered the tables:

- C-02, C-16, S-04, S-13 and S-17, with `work/orchestrator/fix-fields.py`;
- C-18, S-02, S-07 and N-03, with `fix-fields-2.py`.

`merged-tables.json` lists them under `reviewCorrections`.

**Parts deliberately not applied.** `not-applied.json` gives the reason for each. They are:

- N-05: the G4 reclassification, superseded by M-03, which withdraws G4 as an entry;
- M-03: the B28 wording, superseded by N-04;
- M-08: the fee and hours data for A36, A14 and C12 are not on file, so their cost cells are flagged for OD-0;
- M-23: B6a's practice source still needs a strength rating.

**Earlier versions.** The documents as the agents returned them, before this review, are in `../stages/4-final-as-returned/`.

## What changed in substance

**Withdrawn as stricter-reading entries:**

- G4 (F-16 not built): T19, and a conflict under criterion 2. It is now H6's default.
- A9: it chose the controller's legal basis, which is reserved in method §5. It is now H3's default.
- A2: staff data. It is now the new decision H35.

**Re-based or split:**

- C6, B28 and A25 are now robust designs, chosen under OD-12.
- B27 is split. The processor runbook stays a stricter reading. The annex terms become a robust contract proposal. The Art. 34 participant SMS becomes the new decision H36.
- B6 and F9 are split.

**Routes:**

- **Legal opinion.** JF-17 a–c (utlån or technical storage) now go to a legal opinion, which brings that list to seven sub-questions.
- **Opinion order.** H27, which orders only the JF-01 core, now needs a recorded amendment of G0 criteria 3 and 16. Under the current criteria, only a confirmed register entry takes a sub-question off the order.
- **Conditional.** JF-22 b is conditional: if the huvudman changes, regionfullmäktige must decide on avhändande.
- **Guardians.** The 16–17 limbs of JF-03 a and JF-05 c go to the authorised representative. OSL 12 kap. 3 § with FB 6 kap. 11 § gives guardians a possible role.

**Rules:**

- **Reminders.** Reminder option B would reverse RDR-09 ("Not built. Automated reminder jobs."). It needs a revised RDR-09 and a new IPS F-row before it can be chosen.
- **Token-page opens.** Cutting the token-page-open audit row is tripwire T12 and reverses REQ-AUD-002. It is now owner decision OD-13, with "keep" as the default.
- **Decliners.** SQ-19 is restated as filed: the plan keeps a coded per-person declined-consent record.
- **Timing.** Every entry is now batched before its point of no return.

**Counts after the review:**

- **Entries:** 119 (56 stricter, 53 robust, 10 practice).
- **JF sub-questions:** 69 proposed closed by an entry, 13 at step 1, and 71 open. The open ones are legal 7, decisions 43, facts 12 and conditional 9.
- **Q rows:** 23 decisions, 10 facts and 8 proposed closed.
- **Decisions:** 36 huvudman decisions and 12 owner decisions.

## Layout

| Path | Contents |
|---|---|
| `agents/` | Every agent's returned result, verbatim, with `index.md`. |
| `upheld-findings.json` | The 93 upheld findings with their verdicts and refined fixes. |
| `edits-applied.json` | The 216 replacements as applied. |
| `not-applied.json` | The parts the edits step did not apply, with its reasons. |
| `change-log.md` | The edits step's own summary. |
| `work/edits-agent/` | The edits agent's working scripts. |
| `work/reviewers/` | The reviewers' scripts and helper data. |
| `work/orchestrator/` | The workflow script and the three apply scripts. |

**Not kept:**

- the reviewers' plain-text extractions of sources already filed in `docs/evidence/primary-sources/`;
- the edits agent's previews of the three documents, which are identical to the documents now at the top of the folder;
- the agents' conversation transcripts, which stay in the session's own storage only.
