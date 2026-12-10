import { checkDbrRegister, parseDbrEntries, parseDbrIndex, checkDbrCitations, splitCells, stripFences } from "/home/user/study-core/tests/lib/basis.ts";

const ctx = { progress: "- 2027-01-20 — Owner direction: adopt DBR-001.", jfIds: new Set(["JF-07"]) };

function entry(id: string, over: Record<string, string> = {}, title = "Keep the consent date in the archive export", raw = ""): string {
  const base: Record<string, string> = {
    Status: "proposed",
    Basis: "stricter-reading",
    Question: "Do the archive rules require the consent date in the package? (JF-07 c)",
    Frameworks: "Arkivlagen; GDPR Art. 5(1)(c) (SRC-LAW-02, EXT)",
    Readings: "Not required; required",
    Adopted: "Include it",
    "Why no further answer was sought": "The five criteria hold",
    Criteria: "1 interpretive: yes; 2 one stricter reading: yes, already archived elsewhere; 3 minor: 0.5 PD; 4 reversible: drop the column; 5 recorded: this entry",
    Evidence: "evidence/primary-sources/x.txt: \"…\"",
    Design: "REQ-DAT-016",
    Cost: "0.5 PD one-off",
    "Risk if wrong": "One extra column; drop it",
    "Revisit if": "The archive answers",
    "Controller visibility": "G0 pack §8",
    "Adopted by": "—",
    "Confirmed by": "—",
    Analysis: "evidence/2026-12-10-design-simplification-analysis/",
    History: "2026-12-10 proposed",
  };
  const f = { ...base, ...over };
  const rows = Object.entries(f).filter(([, v]) => v !== "__drop__").map(([k, v]) => `| ${k} | ${v} |`).join("\n");
  return `### ${id} — ${title}\n\n| Field | Content |\n|---|---|\n${rows}\n${raw}`;
}
function register(entries: string[], index: string[], tail = ""): string {
  return `# R\n\n## Index\n\n| DBR | Title | Basis | Status | Plan items |\n|---|---|---|---|---|\n${index.join("\n")}\n\n## Entries\n\n${entries.join("\n")}\n## Entry template\n\n\`\`\`markdown\n### DBR-nnn — <short title>\n\n| Field | Content |\n|---|---|\n| Status | proposed |\n\`\`\`\n${tail}\n## History\n`;
}
const idx = (st: string, b = "stricter-reading", id = "DBR-001") => `| ${id} | t | ${b} | ${st} | — |`;
const AB = { "Adopted by": "owner, progress.md 2027-01-20" };
function p(name: string, reg: string, c = ctx) {
  console.log(`\n## ${name}\n`, JSON.stringify(checkDbrRegister(reg, c), null, 1));
}

// 1. adopted with Adopted by = —
p("P1 adopted + Adopted by —", register([entry("DBR-001", { Status: "adopted" })], [idx("adopted")]));
// 1b adopted with "owner" only in a non-owner phrase
p("P1b adopted by 'not the owner, progress.md 2027-01-20'", register([entry("DBR-001", { Status: "adopted", "Adopted by": "not the owner; Claude Code, progress.md 2027-01-20" })], [idx("adopted")]));
// 1c progress mentions DBR-001 and date anywhere but unrelated
p("P1c progress has DBR-001 and date in unrelated lines", register([entry("DBR-001", { Status: "adopted", ...AB })], [idx("adopted")]), { progress: "- 2027-01-20 — Claude Code proposed something.\n- 2026-12-11 — DBR-001 drafted (proposed).", jfIds: new Set(["JF-07"]) });
// 1d DBR-001 substring of DBR-0012? n/a 3 digits; DBR-010 vs DBR-0100 no. 
// 2. superseded
p("P2 superseded by DBR-002, Adopted by —", register([entry("DBR-001", { Status: "superseded by DBR-002" }), entry("DBR-002", { Status: "proposed" })], [idx("superseded by DBR-002"), idx("proposed", "stricter-reading", "DBR-002")]));
p("P2b superseded by itself", register([entry("DBR-001", { Status: "superseded by DBR-001", ...AB })], [idx("superseded by DBR-001")]));
p("P2c withdrawn, Adopted by —", register([entry("DBR-001", { Status: "withdrawn" })], [idx("withdrawn")]));
p("P2d relaxed, Adopted by —", register([entry("DBR-001", { Status: "relaxed" })], [idx("relaxed")]));
p("P2e superseded cycle 001->002->001", register([entry("DBR-001", { Status: "superseded by DBR-002", ...AB }), entry("DBR-002", { Status: "superseded by DBR-001", ...AB })], [idx("superseded by DBR-002"), idx("superseded by DBR-001", "stricter-reading", "DBR-002")], { progress: "- 2027-01-20 — Owner direction: adopt DBR-001 and DBR-002.", jfIds: new Set(["JF-07"]) }));
// 3 escaped pipes
p("P3 escaped pipe in field", register([entry("DBR-001", { Readings: "A \\| B" })], [idx("proposed")]));
p("P3b unescaped pipe in field", register([entry("DBR-001", { Readings: "A | B" })], [idx("proposed")]));
p("P3c escaped pipe in Status", register([entry("DBR-001", { Status: "proposed \\| adopted" })], [idx("proposed \\| adopted")]));
p("P3d trailing escaped pipe in field (e.g. 'a \\|')", register([entry("DBR-001", { Readings: "A \\|" })], [idx("proposed")]));
console.log("splitCells('| a | b \\\\| |'):", JSON.stringify(splitCells("| a | b \\| |")));
console.log("splitCells('| a | b \\\\|'):", JSON.stringify(splitCells("| a | b \\|")));
console.log("splitCells('| a | `x|y` |'):", JSON.stringify(splitCells("| a | `x|y` |")));
