# Run records: owner decisions (a)–(h), the journal conduit and the PDL wording check (2026-12-11)

These records follow the change set that applied the 77 design cuts (`../2026-12-11-cuts/`, commit 87d8af9). The owner directions are in `progress.md`, in the 2026-12-11 entry "Owner direction: decisions (a)–(h), the journal conduit and the PDL wording". This folder only shows how the changes were produced and checked. Nothing here is a decision.

## 01-decisions-a-h (workflow wf_962133b9-203)

- **Inputs.** `decisions.md` holds the eight chosen options and where each one applies. `rules.md` holds the rules every agent followed.
- **Edit and verify.** Four edit groups each wrote exact edits against HEAD 87d8af9, and a refuting verifier corrected each group:

  | Group | Decisions | Edits |
  |---|---|---|
  | `ab-time-and-seed` | (a), (b) | 22 |
  | `cg-host-and-gates` | (c), (g) | 33 |
  | `def-evidence-claude-playbook` | (d), (e), (f) | 70 |
  | `h-crisis-block` | (h) | 11 |

  The files are in `edits/`. The copies from before verification are `*.pre-verify.json`.
- **Integration.** An integrator applied all four sets together, with no conflicts (136 edits in 15 files). It then:
  - gave each changed document one version bump and one history row;
  - aligned the Binds-to lines, the G0 pack's §1 list and the README status cells;
  - ran the guards.
- **Final review.** A final reviewer fixed five loopholes in the decision (d) guard, each proven by a new failing fixture or a mutation run, and two wording points. It left the open items listed in `progress.md`. `final.patch` is the reviewed diff against 87d8af9. `result.json` is the workflow output.

## 02-pdl-claim-check (workflow wf_802c8297-c53)

The owner asked to double-check a statement made in chat: that under PDL "a journal belongs to a care provider". Two independent checkers tested that claim and four related ones against the texts on file: PDL, HSLF-FS 2016:40, OSL, HSL and prop. 2007/08:126. A refuting verifier then reconciled their verdicts, checked every quote word for word, and listed the plan-text places that state the same points imprecisely.

- **Verdicts:**

  | Claim | Verdict |
  |---|---|
  | 1. A journal "belongs" to a care provider | correct but imprecise |
  | 2. KI is "not a care provider" | wrong as a fixed statement |
  | 3. The list of PDL duties | correct but imprecise |
  | 4. Guardians' access to a minor's records | correct but imprecise |
  | 5. Who keeps the journal and who is controller | correct but imprecise |

- **Files.** `result.json` holds the checkers' and the verifier's output. `pdl-fixes.md` is the verifier's precise statements and list of places, as handed to the next run.
- **Not on file.** One checker fetched the patientsäkerhetslag (2010:659) from data.riksdagen.se to quote its 1 kap. 3 §. That text is not on file, and no plan text relies on it.

## 03-conduit-and-pdl-wording (workflow wf_15fdc745-861)

An edit agent, followed by a refuting verifier, worked on top of the (a)–(h) state and made three kinds of change:
- the three journal-conduit additions drafted in `conduit-drafts.md`;
- the PDL wording fixes;
- two leftovers of decision (c): REQ-SEC-009 and WP18-T03.

`edits.json` holds the 64 final edits, and `edits.pre-verify.json` the agent's 62 before verification. `result.json` is the workflow output.

- **Versions.** Documents already bumped in this change set had their history rows extended. The checklist (0.9) and the researcher summary (0.3) got one bump each.
- **Check.** Every new statute quote was checked word for word against the files on file.
- **Not edited.** The IPS (T19) and `progress.md`; the main session wrote `progress.md`.

## Checks on the final state

- `pnpm test` passes 135 tests in 9 files; `tsc --noEmit` is clean.
- `docs/gates.json`, `docs/regulatory/rdr-01-status.json` and `docs/intended-purpose-statement.md` are unchanged.
- `CLAUDE.md` changed only in its Conventions line, exactly as decision (e) says.
- No `[ATT FYLLA I]`, VER, approval or signature field was filled in.
- No source status changed.
