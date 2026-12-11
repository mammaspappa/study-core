# KI re-base of the plan set: run records (2026-12-11)

**Why.** Owner direction 2026-12-11: Karolinska Institutet is forskningshuvudman. KI confirms this at G0 (Q-02). The plan set was written for a Region Stockholm huvudman. These three runs re-based it on KI. Region Stockholm stays the medelsförvaltare named in the application.

**Status.** These are records of what the runs returned. They are not decisions. Every regulatory question in them was routed to the role that decides it: KI's authorised representative, KI's arkivansvarig, the DPO (consulted), the PI or the medelsförvaltare. No approval, VER, ethics, registry or signature field was filled in. `docs/gates.json` and `docs/regulatory/rdr-01-status.json` were not touched.

| Folder | Run | What it did | Result in the repo |
|---|---|---|---|
| `01-brief/` | wf_24778fc6-a24 | Drafted a re-base brief from the KI sources on file and verified it against them: which Region rules fall away, which KI rules replace them, and which facts are new | `brief-verified.json` (the verified brief); `agents/` |
| `02-rewrite/` | wf_af964d25-c5d | Seven rewrite agents, one per document group. They returned exact replacements, which were applied in commit `e02c3c1` | `unresolved.md` (what the agents left open); `agents/` |
| `03-review/` | wf_f752174b-cea | Three review lenses (consistency K-, legal accuracy against the filed sources L-, integration of new facts I-), each checked by a verifier asked to refute it, then one edits agent | 57 findings, all upheld in full or in part (10 high, 28 medium, 19 low); 341 edits in `applied-edits.json`, applied as returned; `result-summary.json` (upheld findings with the verifiers' reasons and refined fixes, notApplied, selfCheck, changeLog) |

Each `workflow-script.js` is the script as run. Each file in `agents/` is one agent's full return value, numbered in completion order.

**What the review changed, in short.**
- The signed Afa agreement and general terms are registered as SRC-APP-28 and SRC-APP-29, and Klara's statement SRC-APP-27 is INT.
- 46elks's GDPR role follows RDR-21 pt 2 everywhere: two equal options, chosen by KI's authorised representative by G3.
- The SPS insurance limits are stated (Q-19, JF-11 f).
- The KI question list holds KA-01 to KA-14, with an answer register.
- The SMS provider comparison is cited as analysis, not as a decision.
- Version headers and Binds-to lines were brought into line.

See `docs/progress.md`, 2026-12-11, "KI re-base applied (e02c3c1), and its consistency review".

**Not done by the runs.**
- I-01: the "Cited as" cells in `../source-documents/README.md`. Done by hand in the same commit as this folder.
- L-14: KI's page "Servrar och lagring" is not on file. The plan says so and asks KI (Q-04).
- K-09 to K-12: the rule that every edited document gets one version bump and one history row overrode the verifiers' advice not to bump some files. All references were updated to match.

**Handling.** The agents read only repository files and sources already on file. Downloaded text was treated as data. Agent results may quote public organisational addresses (46elks support, KI's registrator) and the PI's name, which older plan documents already carry. They contain no participant data.
