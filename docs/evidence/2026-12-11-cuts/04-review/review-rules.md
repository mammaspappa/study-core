# Review of the merged cut change set (2026-12-11)

The 77 approved design cuts were specified (spec run, `spec-output.json`, notes in `notes.md`), turned into 1,080 exact edits by 13 document groups (`edits/g*.json`, `groups/g*.json`), each checked by a refuting verifier, then merged. Cut 12's bulk Status-cell change was run by script. The merged result is the clone `work/merge/repo` (all guards pass: 129 tests, typecheck clean). Its full diff against HEAD ee32ce3 is `merged.patch`. Items the edit verifiers left outside their locations are in `followups.md`. The rules the edit agents followed are in `rules.md` (read it: held cuts carry only hold notes; C2 and A19 have no DBR number; no field filled; no names; no claims; no decision for the controller; IPS content unchanged beyond Binds-to; one version bump and one history row per document).

All paths are under `/tmp/claude-0/s/347011750638/scratchpad/cuts/`. The repository `/home/user/study-core` and `work/merge/repo` are READ-ONLY for you. Make your own copy: `cp -a work/merge/repo work/review-<name>/repo`.

## What to look for

1. Completeness: each of your cuts is reflected everywhere the plan set states the old design. Grep the whole doc set (docs/, tests/, .github/) of your copy for the old design's distinctive terms; any statement that now contradicts the cut is a finding. Held cuts: the old requirement must still stand, with a hold note where the requirement is stated, and the held design applied nowhere. Flagged cut 1 and cut 40: notes only. Cuts 34, 44, 45 (moot) and 61 (not made): no edit.
2. Consistency across documents: the same fact (a role, a cadence, a gate criterion, a field, a recipient, a DBR citation) must read the same in the plan, matrix, RDRs, G0 pack, roles memo, JF list, letters, system description, MDR template, playbook and register. Swedish and English versions must agree.
3. Correctness: cross-references (sections, IDs, criteria numbers, DBR numbers, KA/JF/Q/W rows) resolve; no dangling sentence, duplicated clause or broken table; Swedish grammar and diacritics; English clarity.
4. Rules: no `[ATT FYLLA I]`, approval, VER, signature or "Approved by" field filled; no person named in new text (OD-11); no therapeutic or efficacy claim; no regulatory decision taken for KI, the PI or another role (method §5: a question with a recommended default); IPS content unchanged beyond Binds-to and history (T19); no function without an IPS §3 row; archive rule (no storage, records-routine, retention or format change applied without CHG-0001's answer).
5. The follow-ups in `followups.md` that concern your cuts: decide each one. Fix it if an approved cut makes the text wrong or inconsistent (cite the cut); leave it, with a reason, if it is still true or would need a new decision.

Do not re-litigate the owner's decisions (Approve all 77; cut 1 and 40 flagged; 61 not made) or the spec's dispositions, unless the merged text breaks a rule above.

## Output

Write your fixes to `reviews/<name>.json`: a JSON array of `{"file", "oldText", "newText", "findingId", "note"}`. Each `oldText` must occur exactly once in the MERGED file (`work/merge/repo`), and your edits must not overlap one another. Check with
`python3 -I /tmp/claude-0/s/347011750638/scratchpad/scripts/apply-edits-v2.py <fresh copy of work/merge/repo> reviews/<name>.json --head-check`
and run the guards in that copy (`PATH=/opt/study-core-tools/node26/bin:$PATH ./node_modules/.bin/vitest run`; `... ./node_modules/.bin/tsc --noEmit`). Do not add history rows or bump versions: the v-bumps of this change set already exist; if a history row's summary becomes untrue because of your fix, fix the row's text.

A finding that needs a human (a decision, a fact only a role has) gets no edit; describe it.

Return the structured result: every finding with id, severity (high: a rule broken, a held design applied, a contradiction that misleads a reader or a gate; medium: an inconsistency or broken reference; low: wording), the cut(s), file and place, the problem, and whether `reviews/<name>.json` carries its fix.
