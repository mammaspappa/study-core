# Study system for Afa Försäkring Dnr 20260248

**"Tidig digital insats för unga i detaljhandeln: Prevention av sjukfrånvaro genom SMS-stöd för återhämtningsbeteenden"**

- PI: Martin Kraepelien
- Grant administrator: Region Stockholm, Centrum för psykiatriforskning
- Forskningshuvudman: Karolinska Institutet (owner direction 2026-12-11; KI confirms at G0)
- Project period: 2027-01-01 → 2030-01-01

**Status:** PLANNING (draft documents, not yet approved by the PI or the platform operator).

**Architecture decision (owner, 2026-12-10).** The study runs on a **separate, purpose-built study system** (TypeScript/Fastify over PostgreSQL 18, repository `mammaspappa/study-core`). Egenvård and journalsystem are code donors only. This folder was moved here from Egenvård on 2026-12-10; Egenvård keeps a pointer. History before the move is on the Egenvård branch `claude/kind-newton-x64czl`.

| Document | Purpose | State |
|---|---|---|
| `implementation-plan.md` | What is built, in which order, and why: architecture, data model, journeys, porting, work packages WP00–WP20, gates G0–G7, timeline, open questions, risks | draft v0.15 |
| `adr/2026-12-10-study-system-architecture.md` | The architecture decision, including other languages and the rejected options | accepted by owner 2026-12-10 (v1.7) |
| `intended-purpose-statement.md` | The study system's own intended purpose and MDCG walk per function | draft v0.7 |
| `traceability-matrix.md` | Source → constraint → requirement → decision → WP → verification (190 REQs); donor-code defect register as a do-not-repeat specification; source register with status codes VER, PRIM, EXT, INT, PEND | draft v0.15 |
| `regulatory-decision-records.md` | RDR-01 … RDR-22: every judgement call on MDR, ethics, GDPR, archive law, accessibility, AI Act and disclosure | draft v0.15 (all `proposed`) |
| `claude-code-playbook.md` | How Claude Code executes the plan: session protocol, tripwires T1–T19, change classes, PR template, data handling, human-only actions, one generic starter prompt | draft v0.11 |
| `../CLAUDE.md` | Briefing loaded by every Claude Code session in this repository | draft |
| `progress.md` | Living status; a new session reads this first | living |
| `governance/` | G0 and G2 drafts in Swedish: roles and data flows, legal-opinion questions, G0 decision pack, questions to KI's arkivansvarig (`frågor-till-KI-arkivansvarig.md`). The samrådsunderlag for Regionarkivet, the gallringsframställan and the informationsredovisning input are not applicable under KI and kept as record | drafts; the three Region drafts: utgår |
| `regulatory/` | Sponsor MDR memo outline (about 4–6 pages); `rdr-01-status.json` (machine-readable RDR-01 status, set by a named human only); `design-basis-method.md` (how the developer proposes to settle a regulatory question by practice, robust design, the stricter reading or a lenient practice put to the controller, who decides, and how each choice is recorded so that a later inquiry can be answered); `design-basis-register.md` (one entry per choice, DBR-nnn; the owner adopts an entry for development and CI, and the controller-side role confirms it before production) | draft template; status file; method v0.8 (rules adopted by the owner at v0.2, 2026-12-11, and v0.4 adopted the same day; per its history, v0.3 and v0.4 change wording only, and v0.5, v0.6, v0.7 and v0.8 only its Binds-to list); register v0.7 (27 entries, all `proposed`) |
| `system-description/` | System description v1.0 draft (`v1.0-utkast.md`); short summary for researchers (`summary-for-researchers.md`) | draft |
| `changes/` | Change records (CHG-nnnn, from `CHG-template.md`); `CHG-0001.md` holds the approved design cuts that wait for the archive check by KI's arkivansvarig | draft |
| `correspondence/` | Draft letters | drafts |
| `verification/source-verification-checklist.md` | Every SRC-LAW/SRC-GUIDE citation located and quoted against the primary texts, with blank sign-off fields for the named human who sets VER | draft v0.9 (prepared by Claude Code; nothing verified) |
| `evidence/` | Source PDFs (with hashes), codebase and regulatory mapping, design panel, architecture review; primary texts in `evidence/primary-sources/` (`manual/`, `auto-2026-12-10/`, `auto-2026-12-10b/`, `auto-2026-12-11/`) | snapshots |

**Boundary in one sentence.** The study system delivers, stores and audits study data and never interprets it. The intervention's intended purpose, its MDR qualification, the ethics approvals and the research consent belong to the sponsor. Every place the study design touches that boundary has a regulatory decision record.
