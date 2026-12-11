# Rules for the cut edit agents (change set "design cuts", 2026-12-11)

You turn verified cut specifications into exact text edits for one group of documents. Your group's input is `groups/<group>.json` in this folder (`/tmp/claude-0/s/347011750638/scratchpad/cuts/`). The cluster notes and verifier verdicts of the spec run are in `notes.md` (read the parts on your cuts and files). The full spec output is `spec-output.json` (read it only if your input lacks something).

## Where you work

- The repository `/home/user/study-core` (HEAD `ee32ce3`) is READ-ONLY for you. Never write, stage or commit there.
- Make your own scratch clone: `git clone -q /home/user/study-core /tmp/claude-0/s/347011750638/scratchpad/cuts/work/<group>/repo && ln -s /home/user/study-core/node_modules /tmp/claude-0/s/347011750638/scratchpad/cuts/work/<group>/repo/node_modules`. Remove and re-clone to start over.
- Run Python with `python3 -I`. Run tests in the clone with `PATH=/opt/study-core-tools/node26/bin:$PATH ./node_modules/.bin/vitest run` and the typecheck with `PATH=/opt/study-core-tools/node26/bin:$PATH ./node_modules/.bin/tsc --noEmit`.

## What you produce

Write your edits to `edits/<group>.json`: a JSON array of objects
`{"file": "<repo-relative path>", "oldText": "...", "newText": "...", "cuts": [<cut numbers or "L-14">], "note": "<short>"}`.
To create a file: `{"file": "...", "newFile": true, "newText": "<whole content>", "cuts": [...], "note": "..."}`.

Check them with the apply script on a FRESH clone:
`python3 -I /tmp/claude-0/s/347011750638/scratchpad/scripts/apply-edits-v2.py <clone> edits/<group>.json --head-check`
It is all-or-nothing. `--head-check` requires that every `oldText` occurs exactly once in the file at HEAD and that no two edits of one file overlap at HEAD. Other groups edit other parts of the same files (the plan and the matrix are split by line range), so never touch text outside your locations, and never take a bigger `oldText` than needed. Keep each `oldText` short but unique (a full table row is fine when the row changes in several cells).

## How to implement the locations

1. Implement every location in your input. `anchor` finds the place (unique at HEAD); `change` says what to do. The cut's `definition` is authoritative for meaning; `why`, `humanActions`, `archiveCheck` and the notes give context. Where two locations touch the same or overlapping text (listed under `overlaps`), write one edit that carries both intents, in the order the notes give.
2. Dispositions:
   - `apply` / `apply-partly`: apply the change as written (for apply-partly only the applied part; the rest gets the note the location gives).
   - `hold-archive-check`: the plan keeps its current requirement. Write only the hold note the location gives: the simplification is approved but held until KI's arkivansvarig answers in `docs/changes/CHG-0001.md` (archive rule; plan §13; OD-9). Never apply the held design.
   - `flag-not-applied`: only the flag note the location gives.
   - `moot-under-KI`, `not-made`: no edit.
3. Register entries: the DBR numbers are fixed (`dbrMap`). Write `DBR-nnn` exactly. The drafts C2 (cut 7) and A19 (cut 60) belong to held cuts and are NOT filed: never give them a DBR number. Where a change text says "draft entry C2 (held, CHG-0001)" or the same for A19, keep that plain wording (smooth the grammar, e.g. no nested brackets).
4. Wording: follow the change text closely, but fix grammar and duplicated words. Keep the house style of each document (English plan set; Swedish governance documents, letters and system description, with å, ä, ö; a lint enforces this). Use "förenkling" in Swedish for a cut, never "snitt".
5. Never:
   - fill in any `[ATT FYLLA I: …]` field, approval, VER, ethics, registry, signature or "Approved by" field;
   - edit `docs/gates.json`, `docs/regulatory/rdr-01-status.json` or any `CLAUDE.md`;
   - change the intended-purpose statement beyond its Binds-to line and a history row (T19: its content is the issuer's and the PI's act);
   - name a person in new text (OD-11: roles, not names);
   - write a therapeutic or efficacy claim;
   - decide for the controller (a regulatory question the cut routes to KI, the PI or another role stays a question with the recommended default, method §5).
6. Retired vocabulary after cut 23: no backticked `claimed` and no `lease_until` in the plan, matrix, RDRs, playbook or IPS, in history rows too ("the claim state", "the lease column").
7. The matrix bulk Status-cell change of cut 12 (every live REQ row's last cell becomes `—`) is NOT an edit: the integrator runs it as a script after all edits. Do not edit Status cells. (Other cut-12 edits to the same rows, such as REQ-DOC-001's wording, are edits as usual.)

## Versions, Binds-to and history (one bump per document for the whole change set)

- New versions are in `versionMap`. A document's header version line (and `Datum`/`Date` line, set to 2026-12-11) and its one new history row are written only by the group whose input says `ownsHeader` / `ownsHistory` for that file. The history row lists every cut that touched the document (`historyCuts`, from all groups) and says, briefly, what changed: e.g. "Design simplification cuts 2, 5, 11 … applied (owner direction 2026-12-11, decisions 1–4, "Approve all 77"); cuts 7, 22 … held for the archive check (CHG-0001); cut 1 flagged; L-14 page facts. No [ATT FYLLA I] or signature field filled." Match the table format of the existing history. Swedish documents get a Swedish row.
- Where a location (cut 49 or another) changes or drops a Binds-to line, follow it. Otherwise update every version reference that names the CURRENT version of a sibling document (Binds-to lines, the G0 pack §1 list, README status cells, cells such as "Mall v0.4") to `versionMap`. History rows and dated log entries keep their old versions.
- No `;` in a history line of the design-basis register.

## L-14 (KI page "Servrar och lagring" now on file)

If your input has `l14`, correct the listed text that still says the page is not on file. The page and its English version are in `docs/evidence/primary-sources/auto-2026-12-11/ki-research-data/` (`sv-servrar-och-lagring.html`, `en-servers-and-storage.html`, both updated 2026-12-08), with quotes in `docs/evidence/primary-sources/auto-2026-12-11/manifest.json`. Facts (check them against the quotes before you write them): it is ITA's service catalogue (PaaS virtual server, SciShare, GPU server, colocation, central storage, S3, single-site S3, MFT), not a list of systems approved for research data; a PaaS server is backed up by daily snapshots kept 30 days; ITA does not run applications, the orderer does; administration only from the KI network or VPN, and external parties need a support consultant account; colocation does not cover storage of research data (villkor 3.6); S3 has versioning and mirroring between two data halls, and the page mentions no object lock. The question to KI (Q-04) stays open.

## What you return

Return the structured result: the edits file path, the number of edits, every location you could not implement with the reason, and notes the integrator needs (cross-group dependencies, numbering, anything a later reviewer should check). Be exact; do not claim tests pass unless you ran them.
