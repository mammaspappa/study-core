import { checkDbrRegister, checkReqDbrGate, checkDbrCitations, type DbrContext } from "/home/user/study-core/tests/lib/basis.ts";

const PROGRESS = [
  "## Issues / decisions",
  "",
  "- 2027-01-20 — **Owner direction (design basis).** Adopts DBR-001. Rejects DBR-002; it is not adopted.",
  "- 2027-01-25 — **Owner direction (design basis).** Adopts DBR-006 and withdraws nothing.",
].join("\n");
const ctx: DbrContext = {
  progress: PROGRESS,
  jfIds: new Set(["JF-07"]),
  exists: (rel) => rel.startsWith("docs/evidence/primary-sources/x.txt") || rel === "docs/evidence/2026-12-10-design-simplification-analysis/",
  reqRows: new Map([["REQ-DAT-016", "| REQ-DAT-016 | x (DBR-001, DBR-002, DBR-003, DBR-004, DBR-005, DBR-006) | … |"]]),
  rdrBodies: new Map([["RDR-18", "DBR-001 DBR-002 DBR-003 DBR-004 DBR-005 DBR-006"]]),
};
const BASE: Record<string, string> = {
  Status: "proposed",
  Basis: "stricter-reading",
  Question: "Q",
  Frameworks: "Arkivlagen; GDPR (SRC-LAW-02, EXT)",
  Readings: "Not required; required",
  Adopted: "Include it",
  "Why no further answer was sought": "All five criteria hold; legal opinion ~10 000 kr",
  Criteria: "1 interpretive: yes, x; 2 one stricter reading: yes, x; 3 minor: yes, 0.5 PD; 4 reversible: yes, until delivery; 5 recorded: this entry",
  Evidence: 'evidence/primary-sources/x.txt: "q"; checked by Claude Code, on 2026-12-10',
  Design: "REQ-DAT-016; RDR-18",
  "Change control": "n/a (before G2, no tripwire)",
  Cost: "0.5 PD one-off",
  "Risk if wrong": "r",
  "Revisit if": "t",
  "Controller visibility": "G0 pack PU-13 and §8",
  "Confirmation needed from": "arkivansvarig",
  "Adopted by": "—",
  "Confirmed by": "—",
  Analysis: "evidence/2026-12-10-design-simplification-analysis/",
  History: "2026-12-10 proposed",
};
function entry(id: string, over: Record<string, string> = {}) {
  const f = { ...BASE, ...over };
  return `### ${id} — T\n\n| Field | Content |\n|---|---|\n${Object.entries(f).map(([k, v]) => `| ${k} | ${v} |`).join("\n")}\n`;
}
function reg(es: Array<[string, Record<string, string>]>) {
  const idx = es.map(([id, o]) => `| ${id} | T | ${o.Basis ?? "stricter-reading"} | ${o.Status ?? "proposed"} | x |`);
  return ["# R", "", "## Index", "", "| DBR | Title | Basis | Status | Plan items |", "|---|---|---|---|---|", ...idx, "", "## Entries", "", ...es.map(([id, o]) => entry(id, o)), "## Entry template", "", "## History", ""].join("\n");
}
function show(label: string, v: string[]) { console.log(`${label}: ${v.length === 0 ? "PASSES (no violation)" : JSON.stringify(v)}`); }

// 1. Adoption: a direction that *rejects* DBR-002 counts as its adoption
show("P1 adoption by rejecting direction", checkDbrRegister(reg([["DBR-002", { Status: "adopted", "Adopted by": "owner, progress.md 2027-01-20" }]]), ctx));
// 2. Withdrawal: any owner direction naming the id and containing "withdr" anywhere
show("P2 withdrawal by 'withdraws nothing'", checkDbrRegister(reg([["DBR-006", { Status: "withdrawn", "Adopted by": "owner, progress.md 2027-01-25", History: "2027-01-26 withdrawn: owner changed mind" }]]), ctx));
// 3. Confirmation by PI for a GDPR-only entry, needed from authorised representative
show("P3 PI confirms GDPR entry", checkDbrRegister(reg([["DBR-001", { Status: "confirmed", "Adopted by": "owner, progress.md 2027-01-20", "Confirmation needed from": "authorised representative", "Confirmed by": "Martin Kraepelien, PI, mail 2027-02-01, 2027-02-01" }]]), ctx));
// 4. Two roles needed, only one confirms
show("P4 two roles needed, one confirms", checkDbrRegister(reg([["DBR-001", { Status: "confirmed", "Adopted by": "owner, progress.md 2027-01-20", "Confirmation needed from": "authorised representative; arkivansvarig", "Confirmed by": "Anna Andersson, arkivansvarig, beslut 4/2027, 2027-02-01" }]]), ctx));
// 5. Two confirmers written as the method implies (each role) -> parsed?
show("P5 two confirmers in one field", checkDbrRegister(reg([["DBR-001", { Status: "confirmed", "Adopted by": "owner, progress.md 2027-01-20", "Confirmation needed from": "authorised representative; arkivansvarig", "Confirmed by": "Anna Andersson, behörig företrädare, beslut 1/2027, 2027-02-01; Bo Ek, arkivansvarig, beslut 4/2027, 2027-02-03" }]]), ctx));
// 6. Role negation slips through
show("P6 'not the authorised representative'", checkDbrRegister(reg([["DBR-001", { Status: "confirmed", "Adopted by": "owner, progress.md 2027-01-20", "Confirmed by": "Bo Ek, assistant to the authorised representative, mail, 2027-02-01" }]]), ctx));
// 7. Cost: first number only
show("P7 cost 1 PD + 5 PD recurring", checkDbrRegister(reg([["DBR-001", { Cost: "1 PD one-off; 5 PD per year recurring" }]]), ctx));
show("P7b cost split 2+2+2", checkDbrRegister(reg([["DBR-001", { Cost: "2 PD code, 2 PD tests, 2 PD docs" }]]), ctx));
// 8. Evidence: filed copy without date, without SHA-256
show("P8 filed evidence, no date, no SHA", checkDbrRegister(reg([["DBR-001", { Evidence: 'evidence/primary-sources/x.txt "q"; checked by A' }]]), ctx));
// 9. Design without any REQ
show("P9 Design n/a", checkDbrRegister(reg([["DBR-001", { Design: "n/a" }]]), ctx));
// 10. Confirmed entry superseded by a merely proposed entry
show("P10 confirmed superseded by proposed", checkDbrRegister(reg([["DBR-001", { Status: "superseded by DBR-003", "Adopted by": "owner, progress.md 2027-01-20", "Confirmed by": "Anna Andersson, arkivansvarig, beslut 4/2027, 2027-02-01" }], ["DBR-003", {}]]), ctx));
// 11. REQ implemented citing a confirmed entry that is then superseded by an adopted entry (method: superseded is set when the superseding entry is adopted)
const r11 = reg([["DBR-001", { Status: "superseded by DBR-006", "Adopted by": "owner, progress.md 2027-01-20", "Confirmed by": "Anna Andersson, arkivansvarig, beslut 4/2027, 2027-02-01" }], ["DBR-006", { Status: "adopted", "Adopted by": "owner, progress.md 2027-01-25" }]]);
show("P11 register", checkDbrRegister(r11, ctx));
show("P11 gate", checkReqDbrGate("| REQ-DAT-016 | x (DBR-001, DBR-006) | S | — | WP16 | T:x | implemented |", r11));
// 12. stricter-reading with practice-level-4 only (no level field)
show("P12 practice with only level-4 source", checkDbrRegister(reg([["DBR-001", { Basis: "practice", Criteria: "n/a", "Why no further answer was sought": "Egenvård does this (strong); legal opinion not taken, ~10 000 kr", Evidence: 'evidence/primary-sources/x.txt "q"; checked by Claude Code, on 2026-12-10' }]]), ctx));
// 13. Confirmed by role 'PI-assistent'
show("P13 PI-assistent", checkDbrRegister(reg([["DBR-001", { Status: "confirmed", "Adopted by": "owner, progress.md 2027-01-20", "Confirmed by": "Eva Ek, PI-assistent, mail, 2027-02-01" }]]), ctx));
// 14. Confirmed by a human named Claude
show("P14 human named Claude", checkDbrRegister(reg([["DBR-001", { Status: "confirmed", "Adopted by": "owner, progress.md 2027-01-20", "Confirmed by": "Claude Lindqvist, arkivansvarig, beslut 4/2027, 2027-02-01" }]]), ctx));
// 15. Confirmation date before adoption / in the future
show("P15 confirmation 1999", checkDbrRegister(reg([["DBR-001", { Status: "confirmed", "Adopted by": "owner, progress.md 2027-01-20", "Confirmed by": "Anna Andersson, arkivansvarig, beslut 4/2027, 1999-01-01" }]]), ctx));
// 16. criteria 'no' hidden: "3 minor: yes? no"
show("P16 criterion yes-but", checkDbrRegister(reg([["DBR-001", { Criteria: "1 interpretive: yes; 2 one stricter reading: yes, but conflicts with minimisation, open; 3 minor: yes; 4 reversible: yes; 5 recorded: this entry" }]]), ctx));
// 17. Ranges written with "to"
console.log("P17", JSON.stringify(checkDbrCitations("x", "DBR-001 to DBR-004, DBR-001 through DBR-003", new Set(["DBR-001", "DBR-003", "DBR-004"]))));
// 18. Change control field n/a for stricter-reading after G2 (archive T13) -- no check
show("P18 change control n/a after G2", checkDbrRegister(reg([["DBR-001", { "Change control": "n/a" }]]), ctx));
show("P19 second confirmer is DPO", checkDbrRegister(reg([["DBR-001", { Status: "confirmed", "Adopted by": "owner, progress.md 2027-01-20", "Confirmation needed from": "authorised representative; arkivansvarig", "Confirmed by": "Anna Andersson, behörig företrädare, beslut 1/2027, 2027-02-01; Kim Ek, DPO, letter, 2027-02-03" }]]), ctx));
show("P20 confirmation needed 'DPO-approved PI'", checkDbrRegister(reg([["DBR-001", { "Confirmation needed from": "PI" }]]), ctx));
show("P21 Confirmation needed from 'n/a'", checkDbrRegister(reg([["DBR-001", { "Confirmation needed from": "n/a" }]]), ctx));
// The test file's own fixture progress: "Withdraws DBR-005: no longer needed." dated 2027-01-25
const ctx2: DbrContext = { ...ctx, progress: ["## Issues / decisions", "", "- 2027-01-20 — **Owner direction (design basis).** Adopts DBR-001 and DBR-002.", "- 2027-01-25 — **Owner direction (design basis).** Withdraws DBR-005: no longer needed."].join("\n") };
show("P22 withdrawal direction counts as adoption", checkDbrRegister(reg([["DBR-005", { Status: "adopted", "Adopted by": "owner, progress.md 2027-01-25" }]]), ctx2));
// Adopted entry withdrawn, adoption direction dated 2027-01-20 does not name DBR-005, but withdrawal direction does — check what the guard requires
show("P23 confirmed without adoption direction naming it? (Adopted by with direction that only withdraws)", checkDbrRegister(reg([["DBR-005", { Status: "confirmed", "Adopted by": "owner, progress.md 2027-01-25", "Confirmed by": "Anna Andersson, arkivansvarig, beslut 4/2027, 2027-02-01" }]]), ctx2));
// Practice-lenient confirmed only by PI
show("P24 practice-lenient confirmed by PI", checkDbrRegister(reg([["DBR-001", { Basis: "practice-lenient", Criteria: "n/a", "Why no further answer was sought": "KI routine (weak); legal opinion ~10 000 kr", Status: "confirmed", "Adopted by": "owner, progress.md 2027-01-20", "Confirmation needed from": "PI", "Confirmed by": "Martin Kraepelien, PI, mail, 2027-02-01" }]]), ctx));
show("P25 Why without route not taken or its cost", checkDbrRegister(reg([["DBR-001", { "Why no further answer was sought": "All five criteria hold" }]]), ctx));
show("P26 'Confirmation needed from' says DPO consulted", checkDbrRegister(reg([["DBR-001", { "Confirmation needed from": "arkivansvarig; the DPO is consulted" }]]), ctx));
show("P27 URL date satisfied by a date inside a path", checkDbrRegister(reg([["DBR-001", { Evidence: 'evidence/primary-sources/x.txt-2026-12-10 "q"; https://imy.se/page "q2"; checked by A' }]]), { ...ctx, exists: () => true }));
