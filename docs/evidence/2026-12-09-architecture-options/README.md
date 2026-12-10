# Planning evidence — broad architecture options review (2026-12-09)

**Type:** Snapshot. Not maintained.

The owner asked on 2026-12-09 for the architecture review to be scoped broadly, including other programming languages. Six advocates each built the strongest honest case for one option. Every case had to cover all fifteen functional needs F1–F15, and to state its own strongest counterargument and the criteria that would kill it. Four judges then scored all six cases: regulatory, trial integrity, engineering/security/operations, and delivery/Claude Code fit. A completeness critic reviewed the result.

| File | Option |
|---|---|
| `advocate-A1-extend-egenvard.md` | A1: extend Egenvård in place (TypeScript / Next.js / Prisma) |
| `advocate-A2-egenvard-plus-study-core-service.md` | A2: Egenvård for content and pages, plus a separate study-core service (Go chosen after comparing Go, Elixir, Kotlin, Rust, Python) |
| `advocate-A3-greenfield-minimal-system.md` | A3: a greenfield minimal study system (Python/Django chosen after comparing Django, Phoenix, Go, Rails, .NET, slim TypeScript) |
| `advocate-A4-edc-hybrid.md` | A4: research EDC hybrid (institution-hosted REDCap plus a small SMS "Kurir" service) |
| `advocate-A5-journalsystem-based.md` | A5: a dedicated fork of journalsystem |
| `advocate-A6-database-centric.md` | A6: database-centric, with PostgreSQL 18 enforcing the invariants and a thin application layer |
| `judges-and-critic.md` | The four judges' scores and recommendations, and the critic's report (added when the review completes) |
