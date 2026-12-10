# study-core

The study system for the research project **Afa Försäkring Dnr 20260248**, "Tidig digital insats för unga i detaljhandeln: Prevention av sjukfrånvaro genom SMS-stöd för återhämtningsbeteenden". The project runs a pilot (n≈20) and an RCT (n=160 vs wait-list) and lasts from 2027-01-01 to 2030-01-01.

**Status:** planning; WP00 guard scaffolding in place (no product code yet).

## Development

```bash
scripts/setup-dev-env.sh            # Node 26 LTS, pnpm 11, PostgreSQL 18 binaries under /opt/study-core-tools
export PATH="/opt/study-core-tools/node26/bin:/opt/study-core-tools/pg18/bin:$PATH"
pnpm install --frozen-lockfile
pnpm typecheck && pnpm test         # guard tests: traceability, document versioning, terminology, boundaries, freeze
scripts/dev-db.sh start             # local PostgreSQL 18 (synthetic data only)
```

- Start here: [`docs/README.md`](docs/README.md), the plan set index.
- Implementation plan: [`docs/implementation-plan.md`](docs/implementation-plan.md).
- Claude Code sessions: [`CLAUDE.md`](CLAUDE.md) and [`docs/claude-code-playbook.md`](docs/claude-code-playbook.md). Resume from [`docs/progress.md`](docs/progress.md).

The system delivers, stores and audits study data and never interprets it. See [`docs/intended-purpose-statement.md`](docs/intended-purpose-statement.md).

This repository contains the grant application (`docs/evidence/source-documents/`), which includes the project team's names and the budget. Keep the repository private.
