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
const CFX = (cb: string) => register([entry("DBR-001", { Status: "confirmed", "Adopted by": "owner, progress.md 2027-01-20", "Confirmed by": cb })], [idx("confirmed")]);
const AB = { "Adopted by": "owner, progress.md 2027-01-20" };
function p(name: string, reg: string, c = ctx) {
  console.log(`\n## ${name}\n`, JSON.stringify(checkDbrRegister(reg, c), null, 1));
}





p("W1 Evidence with Markdown autolink URL", register([entry("DBR-001", { Evidence: "<https://www.epm.se/vagledning> (retrieved 2026-12-10): \"Forskningshuvudmannen ansvarar…\"" })], [idx("proposed")]));
p("W2 Criteria numbered '1. Interpretive: yes'", register([entry("DBR-001", { Criteria: "1. Interpretive: yes; 2. One stricter reading: yes; 3. Minor: 0.5 PD; 4. Reversible: yes; 5. Recorded: this entry" })], [idx("proposed")]));
p("W3 field mentions <br> line break", register([entry("DBR-001", { Readings: "A (lenient)<br>B (strict)" })], [idx("proposed")]));
p("W4 Confirmed by name 'Andersson, Anna'", CFX("Andersson, Anna, DPO, letter Dnr 1/2027, 2027-02-01"));
p("W5 Date 2027-02-30 in Confirmed by", CFX("Anna Andersson, DPO, letter, 2027-02-30"));
