# Study system for Afa Dnr 20260248 — project briefing

## What this is

This repository holds the separate, purpose-built system that runs the pilot and the RCT under Afa Försäkring Dnr 20260248: SMS support for recovery and sleep habits for young retail employees, aged 16–25 (16–17-year-olds included: owner direction 2026-12-10, to be confirmed by the PI at G0; Q-09).

The system delivers, stores and audits study data. It never interprets it. The intended purpose is in `docs/intended-purpose-statement.md`.

Egenvård and journalsystem are code donors only. Nothing in this repository runs in them, and they do not run here.

**Before any work, read:**

1. `docs/progress.md`: which WP is active; resume at its first unchecked task in `docs/implementation-plan.md` §11.
2. `docs/claude-code-playbook.md`: the session protocol, stop conditions T1–T19, change classes and PR template.
3. The relevant WP section in `docs/implementation-plan.md` §11, with its RDRs (`docs/regulatory-decision-records.md`) and REQ rows (`docs/traceability-matrix.md`).

## Non-negotiables (stop and ask if a task needs to break one)

- **No interpretation.** No score, total, label, threshold, trend, colour or ranking from answers is shown to anyone. The one exception is the bare eligibility sum shown to the eligibility reviewer under RDR-08.
- **No participant-facing aggregation.** No counts, percentages, streaks or progress bars. Position text like "Dag 5 av 28" is fine.
- **Nothing is sent by the system's own decision because of what, or whether, someone answered (two tiers below).** Plans are materialised in full at activation. Response independence has two tiers. Tier A: no send, cancellation, timing change or alert that the system decides on its own depends on the content or the presence of a participant's response or interaction, except the tier-A exceptions listed in intended-purpose-statement §2, each with its RDR. Tier B: an action that may follow a response or interaction is taken only by a named staff member, with an audit row, or at the participant's own explicit request, and only if it is a tier-B action listed in intended-purpose-statement §2. Anything on neither list needs an RDR and a new row in intended-purpose-statement §3 first.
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
- **Never port:** Next.js/RSC, Server Actions, Prisma, Egenvård retention/cleanup jobs, scoring labels, branching, progress bars, fire-and-forget audit, journalsystem `src/lib/consent/require-dual-guardian.ts`, or journalsystem's fail-open `createAuditEntry` (plan §10.3).
- **No therapeutic or efficacy claims anywhere**, including commits and PR text.
- **RDR-01 stop condition (T19).** Stop if `docs/regulatory/rdr-01-status.json` says `MDSW`, or still says `none` after G1 is recorded in `docs/gates.json`; if a change would edit that file (only a human sets it, with the signed memo reference); or if a change alters the intended purpose, claims, target group or intervention content, or adds a function that has no row in intended-purpose-statement §3 (RDR-01 "Revisit if").
- **Ethics gates live in code.** No prospect, consent, participant or SMS without a verified approval covering the active texts, plus a registry ID for the RCT.
- **Archive rules.** With Karolinska Institutet as forskningshuvudman (owner direction 2026-12-11), no study record is gallrad without a recorded KI decision (arkivförordningen 14 §; RA-FS 1999:1; KI's dokumenthanteringsplan, SRC-LAW-29), and any change to storage, records routines, retention, archive format, the huvudman or the operating arrangement is not applied before its CHG records the archive check answered by KI's arkivansvarig (plan §13; OD-9). Archive exports use only formats approved by the forskningshuvudman's archive authority: with Karolinska Institutet as forskningshuvudman (owner direction 2026-12-11), KI's rules and Riksarkivet's regulations (SRC-LAW-25, EXT). Until KI's archive officer confirms the list, no JSON or Markdown in archive exports.
- **Never fill in approval, VER, ethics, registry or signature fields, `docs/gates.json` or `docs/regulatory/rdr-01-status.json`.** Never touch production or real participant data.

## Stack

- TypeScript (strict) on Node 26 LTS (27 LTS from G4), Fastify (major version per the WP01-T07 framework ADR) with server-side auto-escaping templates.
- Kysely with SQL-first migrations (`ON_ERROR_STOP`), on PostgreSQL 18.
- pnpm 11 with frozen lockfile, `minimumReleaseAge` and an `allowBuilds` allowlist; at most about 25 direct runtime dependencies.
- Vitest against PostgreSQL 18, DB catalogue tests, and Playwright with axe.
- Docker Compose with Caddy on a Swedish IaaS VM.
- 46elks for SMS, sent with `dontlog=message` on token-bearing and feedback messages.

## Conventions

- Test titles start with the IDs they prove, e.g. `REQ-SCH-004 BL-12: …`.
- Every PR states its change class (Standard / Normal / Kritisk / Kritisk-Studie) and IDs, and updates `progress.md`, and the traceability matrix when a requirement's text, source or test path changes (REQ status is derived, OD-1).
- Swedish participant text uses correct diacritics (å, ä, ö). A lint enforces this.
- Participant-facing text you write is a placeholder prefixed `[PLATSHÅLLARE]`.
- An unapproved RDR blocks only `implemented` and enabling a function outside dev/CI (playbook §2.8).
- **Regulatory questions are proposed, recorded, and never decided for the controller** (owner directions 2026-12-10; playbook §2.9).
  - Follow `docs/regulatory/design-basis-method.md`: the first step of its §3 order that applies (settled; practice no less strict; the stricter reading only if all five criteria of its §4 hold; robust design; a lenient practice put to the controller; ask).
  - Tripwires, change classes and the archive check still apply.
  - Record every use of steps 2–5 as a `proposed` entry in `docs/regulatory/design-basis-register.md` in the same PR. Do not merge it into main before the owner's adoption ("Adopts: DBR-nnn" in `progress.md`, after the owner adopted the method).
  - The owner adopts an entry for development and CI only. The controller-side role for each framework confirms it before production, never the DPO.
  - Until confirmation, no REQ row citing the entry is `implemented`, and its function stays off outside dev and CI.
- Check `git branch --show-current` before every commit or push, and chain commands with `&&`.
