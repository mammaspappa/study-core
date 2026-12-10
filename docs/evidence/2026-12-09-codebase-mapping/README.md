# Planning evidence — codebase and regulatory mapping (2026-12-09)

**Type:** Snapshot (ögonblicksbild). Not maintained. The plan documents one level up are the maintained artefacts.

**How it was produced:** On 2026-12-09 ten read-only agents ran in parallel, each over one area. They changed no files and ran no code, because `node_modules` was absent in both repositories. Each agent returned the same structure:

- summary
- key files
- reusable capabilities
- gaps for the study
- regulatory constraints with sources
- risks/defects with paths
- verbatim facts

The files below are those outputs, rendered as text.

| File | Area |
|---|---|
| `eg-sms-tokens.md` | Egenvård SMS scheduling, dispatch, tokens, webhook, participant-facing token routes |
| `eg-materials-forms.md` | Egenvård materials, forms, branching, bundles, instruments, scoring, versioning |
| `eg-identity-consent.md` | Egenvård identity, consent, intake, minors, roles, tenancy, RLS |
| `eg-clinician-audit-export.md` | Egenvård Veckoöversikt, review queues, audit, export, retention, journal controls |
| `eg-regulatory-docs.md` | Egenvård regulatory documentation corpus: commitments, conflicts, versioning |
| `eg-infra-quality.md` | Egenvård build, CI, tests, deploy, backups, monitoring, dependency advisories |
| `js-reuse-code.md` | journalsystem code that can be ported, and code that must not be |
| `js-process-docs.md` | journalsystem process and compliance documentation conventions |
| `reg-se-ethics-gdpr.md` | Swedish research ethics, GDPR for a public-authority controller, DPIA list, archive law, accessibility law, PDL |
| `reg-mdr-trial.md` | MDR qualification, Art. 82 / lag 2021:600, AI Act, CONSORT 2025, CONSORT-EHEALTH, SPIRIT 2025, ICMJE |

**Limits:**

- The two regulatory agents could not reach riksdagen.se, lagen.nu, eur-lex.europa.eu or health.ec.europa.eu from the planning session. Their statute and guideline quotes come from search-engine extracts, and they marked those quotes UNVERIFIED. The source register in `../traceability-matrix.md` §2 carries a verification status for every legal source. Before any of them is cited in an ethics application, DPIA or contract, someone must check it against the primary text (WP19-T01).
- Every claim about code refers to `mammaspappa/egenvard` @ `3c53f49` (2026-04-16) and `mammaspappa/journalsystem` @ `60ec39a` (2026-09-01).
