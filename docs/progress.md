# Progress — Afa Dnr 20260248 study system

**Living status doc.** If a session ends, read this file first to resume.

- **Plan:** `implementation-plan.md` (pending)
- **Branch for planning work:** `claude/kind-newton-x64czl` (in `mammaspappa/study-core`; earlier history on the same branch in `mammaspappa/egenvard`)
- **Scope rule:** commit and push planning documents as they are produced, so that a lost container loses nothing.

## How to resume

1. `git branch --show-current` — planning happens on `claude/kind-newton-x64czl` in this repository.
2. Read the **Planning status** table. The first row that is not ✅ is where to resume.
3. Results from background workflows are kept under `evidence/` once they arrive.

## Planning status

| Step | Summary | Status | Commit |
|---|---|---|---|
| P1 | Read-only mapping of egenvard, journalsystem and external regulatory sources (10 agents) | ✅ done — `evidence/2026-12-09-codebase-mapping/` | this commit |
| P2 | Source register, regulatory constraint register, baseline defect register | ✅ done — `traceability-matrix.md` §2, §3, §5 | this commit |
| P3 | Claude Code playbook — generic sections | ✅ draft — `claude-code-playbook.md` §2–§8 | this commit |
| P4 | Design panel: 3 independent proposals × D1–D14, 2 judges | ✅ done — `evidence/2026-12-09-design-panel/` | c1e0c3b |
| P5 | Broad architecture options review: 6 options incl. other languages and stacks, 4 judges, critic (requested by the owner 2026-12-09) | ✅ done — `evidence/2026-12-09-architecture-options/`. All four judges converge on a separate purpose-built study system: a thin server-rendered layer with no Next.js, over PostgreSQL 18 enforcing the invariants. Extending Egenvård in place ranked last or near last by all four. | this commit |
| P6a | Regulatory decision records RDR-01..21 (system-agnostic; from the panel verdicts) | ✅ draft v0.1 — `regulatory-decision-records.md` | this commit |
| P6b | Owner decisions 2026-12-10: separate system, TypeScript/Fastify, new private repo, existing system = journalsystem | ✅ recorded — `adr/2026-12-10-study-system-architecture.md` | 7e84a1c |
| P6c | Plan §7–§11 (architecture, data model, journeys, porting, WP00–WP20) | ✅ draft v0.3 | 190b030, 9fff9e2 |
| P6d | RDRs re-based + RDR-22; matrix re-based (157 REQs, BL → do-not-repeat); playbook v0.2 with per-WP prompts; intended-purpose statement v0.1; repo-seed CLAUDE.md | ✅ drafts | 9bdc826, 13d04f5, this commit |
| P6e | Move the plan to the new private repository | ✅ done 2026-12-10 — owner created `mammaspappa/study-core`; plan set moved to `docs/`, briefing to `CLAUDE.md` | this commit |
| P7 | Adversarial review of the plan (MDR, ethics/GDPR, trial methodology, codebase accuracy, Claude Code executability, completeness) | ☐ | — |
| P8 | Apply review fixes; final commit | ☐ | — |

## Implementation status

### WP00 — Repository, governance and traceability scaffolding (branch `claude/kind-newton-x64czl`)

| Task | Summary | Status | Commits |
|---|---|---|---|
| T01 | Private repository created by the owner (`mammaspappa/study-core`) | ✅ done 2026-12-10 | — |
| T02 | Plan set moved into `docs/`, root `CLAUDE.md`, pointer left in Egenvård | ✅ done 2026-12-10 | d271306 |
| T03 | `tests/docs/study-traceability.test.ts` — matrix rules 1–5, plan ↔ matrix, ID existence, EXT list | ✅ done | this commit |
| T04 | `tests/docs/regulatory-docs.test.ts` — version header + history row; internal links | ✅ done | this commit |
| T05 | `tests/docs/terminology-lint.test.ts` — terms, claims, diacritics, exemptions | ✅ done (REQ-INT-008/REQ-MDR-005 stay in-progress until RDR-06 is approved) | this commit |
| T06 | `tests/study/boundary-invariants.test.ts` — dependency/env deny-lists, import rules, tripwires | ✅ skeleton (grows per WP) | this commit |
| T07 | `tests/docs/freeze-guard.test.ts` + `docs/freeze.json` | ✅ done | this commit |
| T08 | PR template, CHG template, CODEOWNERS (informational) | ✅ done | this commit |
| T09 | Dev environment: `scripts/setup-dev-env.sh`, `scripts/dev-db.sh` (Node 26.15.0, pnpm 11.29.0, PostgreSQL 18.7) | ◐ scripts verified locally; environment setup script not yet saved | this commit |

Every guard is proven by a broken fixture that must fail. 30 tests pass locally on Node 26.15.0.

## Log

- **2026-12-09** — The owner provided the approved Afa application (Dnr 20260248, 12 pp.) and `Studiedesign RCT.pdf`, and asked for an implementation plan for the study system. Regulatory considerations must be overt, documented and traceable; reuse of old code and concepts is allowed; implementation will be done with Claude Code. The mapping found that Egenvård is the intended platform but is not ready for an RCT (40 baseline defects, CI red since 2026-04). The owner asked for the architecture review to be scoped broadly, including other programming languages, and for files to be committed continuously.

## Issues / decisions

- 2026-12-10 — The owner created `mammaspappa/study-core`. The plan set was moved into `docs/`, and the seed briefing became the root `CLAUDE.md` (WP00-T01/T02). Commit hashes in the table above before this entry refer to the Egenvård branch.

- 2026-12-10 — **Owner decisions:** (1) separate study system; (2) TypeScript/Fastify; (3) new private repository; (4) the application's "system developed with Klara Psykiatri" is journalsystem (→ RDR-22). The repository name was not given; the working name `study-core` is used.
- 2026-12-10 — `gh api user/repos` returned HTTP 403 "Resource not accessible by integration". The owner creates the repository; Claude then attaches it with `add_repo` and moves this folder (WP00-T02).

- 2026-12-09 — **Owner decisions needed before §7–§11 of the plan can be written:** (1) separate study system vs Egenvård; (2) application language (TypeScript/Fastify vs Python/Django), which depends on Klara Psykiatri's named maintainer; (3) where the new code lives; (4) what the application's "system developed with Klara Psykiatri" refers to (SRC-APP-22/23). The critic's further questions for the owner are in `evidence/2026-12-09-architecture-options/judges-and-critic.md`.

- 2026-12-09 — Gate numbering fixed from the panel's merged verdict: G0 roles and regulatory go; G1 engineering foundation; G2 pilot ethics application (system description v1.0, signed sponsor MDR memo, primary outcome settled); G3 pilot go-live; G4 RCT application and freeze; G5 RCT go-live; G6 enrolment closed + T1 lock; G7 final lock, archive and decommissioning; GC standing change control from G2. BL register and playbook updated to match.
- 2026-12-09 — The panel found that the daily checklist cannot be the between-arm primary outcome, because the wait-list arm has no checklist in weeks 1–4. Raised as RDR-20 / Q-05 for the PI.

- 2026-12-09 — The owner asked for the input PDFs to be committed. They are in `evidence/source-documents/` with SHA-256 hashes. Ethics decisions and approved protocol/participant-information versions go to the same folder once they exist.
