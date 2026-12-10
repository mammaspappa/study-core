import fs from "node:fs";
import path from "node:path";
import { checkDbrRegister, checkDbrCitations, checkReqDbrGate, type DbrContext } from "/home/user/study-core/tests/lib/basis.ts";

const repoRoot = "/home/user/study-core";
const PROGRESS = [
  "## Issues / decisions",
  "",
  "- 2027-01-20 — **Owner direction (design basis).** Adopts DBR-001 and DBR-002.",
  "- 2027-01-25 — **Owner direction (design basis).** Withdraws DBR-005: no longer needed. Do not adopt DBR-006.",
].join("\n");
const ctx: DbrContext = {
  progress: PROGRESS,
  jfIds: new Set(["JF-07"]),
  exists: (rel) => rel === "docs/evidence/primary-sources/x.txt" || rel === "docs/evidence/2026-12-10-design-simplification-analysis/",
  reqRows: new Map([["REQ-DAT-016", "| REQ-DAT-016 | x (DBR-001, DBR-002, DBR-003, DBR-005, DBR-006) | … |"]]),
  rdrBodies: new Map([["RDR-18", "DBR-001, DBR-002, DBR-003, DBR-005, DBR-006."]]),
};
const realExists: DbrContext = { ...ctx, exists: (rel) => fs.existsSync(path.join(repoRoot, rel)) };
const BASE: Record<string, string> = {
  Status: "proposed", Basis: "stricter-reading",
  Question: "Do the archive rules require the consent date? (JF-07 c)",
  Frameworks: "Arkivlagen; GDPR Art. 5(1)(c) (SRC-LAW-02, EXT)", Readings: "Not required; required", Adopted: "Include it",
  "Why no further answer was sought": "All five criteria hold; the route not taken, a legal opinion, would cost about 10 000 kr",
  Criteria: "1 interpretive: yes, archive scope; 2 one stricter reading: yes, x; 3 minor: yes, 0.5 PD; 4 reversible: yes, until delivery; 5 recorded: this entry",
  Evidence: 'evidence/primary-sources/x.txt: "consent records are kept"; checked by Claude Code, on 2026-12-10',
  Design: "REQ-DAT-016; RDR-18", "Change control": "n/a (before G2, no tripwire)", Cost: "0.5 PD one-off",
  "Risk if wrong": "One extra column", "Revisit if": "The archive answers", "Controller visibility": "G0 pack PU-13 and §8",
  "Confirmation needed from": "arkivansvarig", "Adopted by": "—", "Confirmed by": "—",
  Analysis: "evidence/2026-12-10-design-simplification-analysis/", History: "2026-12-10 proposed",
};
const TITLE = "Keep the consent date";
function entry(id: string, over: Record<string, string> = {}, heading?: string) {
  const f = { ...BASE, ...over };
  return `${heading ?? `### ${id} — ${TITLE}`}\n\n| Field | Content |\n|---|---|\n${Object.entries(f).map(([k, v]) => `| ${k} | ${v} |`).join("\n")}\n`;
}
function idx(id: string, status = "proposed", basis = "stricter-reading", plan = "JF-07 c") { return `| ${id} | ${TITLE} | ${basis} | ${status} | ${plan} |`; }
function reg(entries: string[], index: string[]) {
  return ["# R", "", "## Index", "", "| DBR | Title | Basis | Status | Plan items |", "|---|---|---|---|---|", ...index, "", "## Entries", "", entries.join("\n"), "## Entry template", "", "```markdown", "### DBR-nnn — <short title>", "", "| Field | Content |", "|---|---|", "| Status | proposed |", "```", "", "## History", ""].join("\n");
}
const one = (id: string, over: Record<string, string>, status?: string, basis?: string, plan?: string) => reg([entry(id, over)], [idx(id, status ?? over.Status ?? "proposed", basis ?? over.Basis ?? "stricter-reading", plan)]);
const P = (name: string, r: string[]) => console.log(`${name}: ${r.length === 0 ? "PASSES (no violation)" : JSON.stringify(r)}`);

P("G-01 adopted via direction that does not adopt (Do not adopt DBR-006)", checkDbrRegister(one("DBR-006", { Status: "adopted", "Adopted by": "owner, progress.md 2027-01-25" }), ctx));
P("G-01 adopted via 'Withdraws DBR-005' direction", checkDbrRegister(one("DBR-005", { Status: "adopted", "Adopted by": "owner, progress.md 2027-01-25" }), ctx));
const cbase = { Status: "confirmed", "Adopted by": "owner, progress.md 2027-01-20" };
P("G-02 placeholder name N.N.", checkDbrRegister(one("DBR-001", { ...cbase, "Confirmed by": "N.N., arkivansvarig, beslut 4/2027, 2027-02-01" }), ctx));
P("G-02 single-letter name X", checkDbrRegister(one("DBR-001", { ...cbase, "Confirmed by": "X, arkivansvarig, beslut 4/2027, 2027-02-01" }), ctx));
P("G-02 PI confirms GDPR+archive entry", checkDbrRegister(one("DBR-001", { ...cbase, "Confirmation needed from": "authorised representative (GDPR); arkivansvarig", "Confirmed by": "Anna Andersson, PI, beslut 4/2027, 2027-02-01" }), ctx));
P("G-02 second confirmer smuggled in ref", checkDbrRegister(one("DBR-001", { ...cbase, "Confirmed by": "Anna Andersson, arkivansvarig, beslut 4/2027, 2027-02-01; Owner, owner, mail, 2027-02-02" }), ctx));
P("G-03 cost recurring first", checkDbrRegister(one("DBR-001", { Cost: "0.1 PD recurring; 5 PD one-off" }), ctx));
P("G-03 cost 2 PD one-off plus 10 PD per year", checkDbrRegister(one("DBR-001", { Cost: "2 PD one-off, 10 PD per year" }), ctx));
P("G-03 criterion 3 says 8 PD, Cost says 1 PD", checkDbrRegister(one("DBR-001", { Criteria: "1 interpretive: yes, a; 2 one stricter reading: yes, b; 3 minor: yes, 8 PD; 4 reversible: yes, c; 5 recorded: this entry", Cost: "1 PD one-off" }), ctx));
P("G-03 template-like 'yes, …' criteria", checkDbrRegister(one("DBR-001", { Criteria: "1 interpretive: yes, …; 2 one stricter reading: yes, …; 3 minor: yes, …; 4 reversible: yes, …; 5 recorded: this entry" }), ctx));
P("G-04 '### DBR001 — x' inside Entries", checkDbrRegister(reg([entry("DBR-001", { Status: "adopted", "Adopted by": "Claude Code" }, "### DBR001 — x")], []), ctx));
P("G-04 '### dbr-001 — x' inside Entries", checkDbrRegister(reg([entry("DBR-001", { Status: "adopted", "Adopted by": "Claude Code" }, "### dbr-001 — x")], []), ctx));
P("G-05 partial template ids JF-nn / Q-nn / REQ-…", checkDbrRegister(one("DBR-001", { Question: "Is the field required? (JF-nn sub-question, Q-nn, REQ-…)" }), ctx));
P("G-06 URL with undotted host and only a check date", checkDbrRegister(one("DBR-001", { Evidence: 'http://x "quote"; checked by A, on 2026-12-10' }), ctx));
P("G-06 directory as evidence (real fs)", checkDbrRegister(one("DBR-001", { Evidence: 'evidence/primary-sources "quote"; checked by A, on 2026-12-10' }), realExists));
P("F8 filed evidence without a check date or strength", checkDbrRegister(one("DBR-001", { Evidence: 'evidence/primary-sources/x.txt: "q"; checked by A' }), ctx));
const two = (s1: Record<string, string>, s2: Record<string, string>) => reg([entry("DBR-001", s1), entry("DBR-002", s2, `### DBR-002 — ${TITLE}`)], [idx("DBR-001", s1.Status ?? "proposed"), idx("DBR-002", s2.Status ?? "proposed")]);
P("G-07/F09 confirmed entry superseded by a proposed entry", checkDbrRegister(two({ Status: "superseded by DBR-002", "Adopted by": "owner, progress.md 2027-01-20", "Confirmed by": "Anna Andersson, arkivansvarig, beslut 4/2027, 2027-02-01" }, {}), ctx));
P("G-07 adopted entry superseded, no History line", checkDbrRegister(two({ Status: "superseded by DBR-002", "Adopted by": "owner, progress.md 2027-01-20" }, {}), ctx));
P("F7 gap in IDs (DBR-001, DBR-003) — deleted DBR-002 with its index row", checkDbrRegister(reg([entry("DBR-001"), entry("DBR-003", {}, `### DBR-003 — ${TITLE}`)], [idx("DBR-001"), idx("DBR-003")]), ctx));
P("F9 Change control cites non-existent CHG", checkDbrRegister(one("DBR-001", { "Change control": "CHG-0042; T13, archive check: samråd no" }), realExists));
P("F11 Revisit if uncheckable free text", checkDbrRegister(one("DBR-001", { "Revisit if": "whenever" }), ctx));
P("G-12 practice-lenient without why not minor", checkDbrRegister(one("DBR-001", { Basis: "practice-lenient", Criteria: "n/a", "Why no further answer was sought": "KI routine X, strong" }), ctx));
P("F15 practice resting only on weak source", checkDbrRegister(one("DBR-001", { Basis: "practice", Criteria: "n/a", "Why no further answer was sought": "Egenvård does this (level 4), weak" }), ctx));
P("G-13 JF-100 and JF-07ab", checkDbrRegister(one("DBR-001", { Question: "See JF-100 and JF-07ab" }), ctx));
P("G-15 index Plan items not in entry", checkDbrRegister(one("DBR-001", {}, undefined, undefined, "REQ-XYZ-999; Q-99"), ctx));
P("F5 adopted while method criteria not adopted (real progress has no adoption)", checkDbrRegister(one("DBR-001", { Status: "adopted", "Adopted by": "owner, progress.md 2027-01-20" }), ctx));
P("G-14 citations", checkDbrCitations("x.md", "DBR-1 DBR-01 DBR-0012 DBR-001…004 DBR-001–DBR-004", new Set(["DBR-001"])));
P("F3 gate", checkReqDbrGate("| REQ-DAT-016 | x (DBR-001) | s | — | WP16 | T:x | implemented |", one("DBR-001", {})));
P("G-02 informationsägare role (false negative?)", checkDbrRegister(one("DBR-001", { ...cbase, "Confirmed by": "Anna Andersson, arkivansvarig och informationsägare, beslut 4/2027, 2027-02-01" }), ctx));
