# Region Stockholm archive rules mapped to the plan (2026-12-10)

Evidence snapshot from the archive-requirements workflow (run wf_71d07df4-997). Three extractors read the Region's archive documents in full: BG-plan Forskningsverksamhet 3.0 (ARK 2026/179), ARK 2026/112, ARK 2026/92 and RS 2019-0549. Their primary texts are in `../primary-sources/manual/`. The extractors also inventoried the plan set at commit `1b05725`. A mapper wrote the files below, and an adversarial verifier checked about 70 page and section citations against the PDFs. The verifier found 37 problems, mostly where the drafts weakened "ska bevaras" to "får bevaras", and all were corrected.

- `gap-analysis.md`: 27 gaps (ARC-01 … ARC-27), each with obligation, source, current plan, gap, proposed change and the human decision needed. A "Verifiering" note is at the end.
- `retention-format-map.md`: one row per information type, giving its BG-plan 3.0 rule, archive format under ARK 2026/92, OSL 5 kap. registration relevance and notes.

The Swedish drafts produced in the same run (samrådsunderlag, gallringsframställan, underlag till informationsredovisning, new legal questions) are carried into `docs/governance/` by the round-3 change workflow.

Every Region obligation here assumes the Region is forskningshuvudman (Q-02). Legal inferences are marked as such. Nothing here is a legal conclusion or counts as VER.
