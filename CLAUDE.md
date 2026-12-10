# Study system for Afa Dnr 20260248 — project briefing

## What this is

This repository holds the separate, purpose-built system that runs the pilot and the RCT under Afa Försäkring Dnr 20260248: SMS support for recovery and sleep habits for young retail employees, aged 16–25.

The system delivers, stores and audits study data. It never interprets it. The intended purpose is in `docs/intended-purpose-statement.md`.

Egenvård and journalsystem are code donors only. Nothing in this repository runs in them, and they do not run here.

**Before any work, read:**

1. `docs/progress.md`: where to resume.
2. `docs/claude-code-playbook.md`: the session protocol, stop conditions T1–T18, change classes and PR template.
3. The relevant WP section in `docs/implementation-plan.md` §11, with its RDRs (`docs/regulatory-decision-records.md`) and REQ rows (`docs/traceability-matrix.md`).

## Non-negotiables (stop and ask if a task needs to break one)

- **No interpretation.** No score, total, label, threshold, trend, colour or ranking from answers is shown to anyone. The one exception is the bare eligibility sum shown to the eligibility reviewer under RDR-08.
- **No participant-facing aggregation.** No counts, percentages, streaks or progress bars. Position text like "Dag 5 av 28" is fine.
- **Nothing is sent because of what, or whether, someone answered.** Plans are materialised in full at activation. The only exceptions are the STOPP confirmation and, if RDR-04 is approved, the static inbound receipt.
- **Clinician messages are always one deliberate click by a named clinician.** They are never scheduled, batched or drafted by software.
- **No AI.** No LLM SDK, no AI environment variable, and no study data sent to any AI service.
- **No sleep-parameter computation and no clock-time fields.**
- **No journal, no clinical free text, no employer, union, reference-group or funder access.**
- **Database invariants (I-01 … I-12):**
  - `app_public` only EXECUTEs `pub_*` functions;
  - no app role has DELETE;
  - ledgers are append-only, including TRUNCATE;
  - audit is hash-chained and fails closed;
  - the worker and the review queue cannot read answer values;
  - allocation runs only through `alloc.assign()`.
- **Never port:** Next.js/RSC, Server Actions, Prisma, Egenvård retention/cleanup jobs, scoring labels, branching, progress bars, or fire-and-forget audit (plan §10.3).
- **No therapeutic or efficacy claims anywhere**, including commits and PR text.
- **Ethics gates live in code.** No prospect, consent, participant or SMS without a verified approval covering the active texts, plus a registry ID for the RCT.
- **Never fill in approval, VER, ethics or registry fields.** Never touch production or real participant data.

## Stack

- TypeScript (strict) on Node 26 LTS (27 LTS from G4), Fastify 5 with server-side auto-escaping templates.
- Kysely with SQL-first migrations (`ON_ERROR_STOP`), on PostgreSQL 18.
- pnpm 11 with frozen lockfile, `minimumReleaseAge` and an `allowBuilds` allowlist; at most about 25 direct runtime dependencies.
- Vitest against PostgreSQL 18, DB catalogue tests, and Playwright with axe.
- Docker Compose with Caddy on a Swedish IaaS VM.
- 46elks for SMS, sent with `dontlog=message` on token-bearing and feedback messages.

## Conventions

- Test titles start with the IDs they prove, e.g. `REQ-SCH-004 BL-12: …`.
- Every PR states its change class (Standard / Normal / Kritisk / Kritisk-Studie) and IDs, and updates the traceability matrix and `progress.md`.
- Swedish participant text uses correct diacritics (å, ä, ö). A lint enforces this.
- Check `git branch --show-current` before every commit or push, and chain commands with `&&`.
