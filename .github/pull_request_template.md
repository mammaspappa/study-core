## What changed

## Why
<!-- WP-NN, REQ-…, BL-…, RDR-… -->

## Testing
<!-- Tests whose titles carry the IDs; typecheck; unit; integration; e2e if participant-facing -->
- [ ] If `pnpm-lock.yaml` changed: lockfile diff reviewed (new or changed packages, install scripts, sources) (REQ-SEC-008)

## Change class
<!-- Standard | Normal | Kritisk | Kritisk-Studie — link the risk assessment / CHG record for Kritisk and Kritisk-Studie -->

## MDR boundary (tick every line or explain)
- [ ] No participant-facing aggregation, score, streak or progress (T1)
- [ ] No logic reads response values to decide sends, shows or order (T2, T3)
- [ ] No scores, labels or thresholds shown for study instruments (T4, T5)
- [ ] No AI dependency, variable or call (T6)
- [ ] No therapeutic or efficacy claims in copy, code, commit or PR text (T10)
- [ ] Nothing from the never-port list; no new DELETE or table grant for app roles (T17, T18)
- [ ] `docs/regulatory/rdr-01-status.json` untouched; no study feature while it says MDSW, or none after G1 (T19)

## Ethics / data impact
- [ ] From G2: changes participant-facing content, timing, measures, eligibility or data flow → Kritisk-Studie, CHG with the forskningshuvudman's ändringsansökan assessment (written by the PI under a recorded delegation) attached
- [ ] Touches participant-data paths → per-participant audit verified
- [ ] Touches retention, deletion or export → RDR cited
- [ ] Changes storage, records routines, retention, archive format, the huvudman or the operating arrangement → archive check: the CHG records KI's arkivansvarig's answer (consult Riksarkivet: yes/no) before the change is applied (plan §13; OD-9)
- [ ] Rests on a regulatory reading that no source row, approved RDR or approval settles → a `proposed` design-basis entry in this PR, cited back from its REQ rows; not merged before the owner's adoption (playbook §2.9)

## Docs updated
<!-- Regulatory docs (version + history row), traceability matrix rows whose text, source or test path changed (status is derived: pnpm trace:report), docs/progress.md -->

## Deployment notes
