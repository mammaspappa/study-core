# CHG-nnnn — <short title>

Copy this file to `docs/changes/CHG-nnnn.md` (next free number) for every Kritisk or Kritisk-Studie change, and for any change to a frozen path (`docs/freeze.json`). See `docs/implementation-plan.md` §13 and `docs/claude-code-playbook.md` §4.

| Field | Value |
|---|---|
| Date | YYYY-MM-DD |
| Class | Standard / Normal / Kritisk / Kritisk-Studie |
| Description | What changes, in one or two sentences |
| IDs | REQ-…, RDR-…, DBR-…, BL-…, WP… |
| Files | Every changed path under a frozen path, listed in full |
| Risk assessment | What could go wrong for participants, data or the MDR boundary; mitigations |
| Ändringsansökan behövs? | ja / nej — skäl (the forskningshuvudman's assessment, written by the PI under a recorded delegation from the forskningshuvudman's behörig företrädare; REQ-GOV-006; required for Kritisk-Studie) |
| Arkivkontroll (KI:s arkivansvarig) | arkivpåverkan ja / nej; samråd med Riksarkivet (arkivförordningen 6 §) ja / nej — skäl (plan §13; OD-9); the change is not applied before the answer |
| Readability check | Only for a database major-version migration or a hosting move: readability check and risk assessment (RA-FS 2009:1 4 kap. 1 and 9 §§, 11 §, 13 § andra stycket; 6 kap. 3 § for a hosting move, which is a new uppdrag, and for a migration that KI's arkivansvarig treats as a driftsättning; SRC-LAW-25) |
| EPM amendment reference | Dnr, if an amendment was needed (code blocks activation until it is verified) |
| Verification | Tests (IDs), UAT/OQ evidence |
| CONSORT-EHEALTH change note | Text for the CHANGELOG entry and, for a Kritisk-Studie change, its row in the "Ändringar efter studiestart" table (date, release or tag, what changed, why, cohort affected, ändringsansökan reference) |
| Approved by | Name, role, date (humans only) |
| Release | Tag the change ships in |
