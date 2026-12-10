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



const CF = (cb: string) => register([entry("DBR-001", { Status: "confirmed", ...AB, "Confirmed by": cb })], [idx("confirmed")]);
p("P7a Confirmed by 'NN, PI, letter, 2027-02-01'", CF("NN, PI, letter, 2027-02-01"));
p("P7b Confirmed by 'X, Y, Z, 2027-02-01'", CF("X, Y, Z, 2027-02-01"));
p("P7c Confirmed by 'Förnamn Efternamn, PI, ref, 2027-02-01'", CF("Förnamn Efternamn, PI, ref, 2027-02-01"));
p("P7d Confirmed by 'owner, owner, progress.md, 2027-02-01'", CF("owner, owner, progress.md, 2027-02-01"));
p("P7e Confirmed by 'Claude, assistant, n-a, 2027-02-01'", CF("Claude, assistant, session log, 2027-02-01"));
p("P7f Confirmed by 'PI, PI, —, 2027-02-01'", CF("PI, PI, —, 2027-02-01"));
p("P7g Confirmed by 'Anna, DPO, , 2027-02-01' (empty ref)", CF("Anna, DPO, , 2027-02-01"));
p("P7h Confirmed by '—' with status adopted (fine)", register([entry("DBR-001", { Status: "adopted", ...AB, "Confirmed by": "Anna Andersson, DPO, letter Dnr 1/2027, 2027-02-01" })], [idx("adopted")]));
p("P7i Confirmed by '?, ?, ?, 2099-99-99'", CF("?, ?, ?, 2099-99-99"));
p("P7j Confirmed by 'Anna Andersson, DPO, letter, 2027-02-01' but Adopted by — (confirmed without adoption)", register([entry("DBR-001", { Status: "confirmed", "Confirmed by": "Anna Andersson, DPO, letter, 2027-02-01" })], [idx("confirmed")]));
p("P7k proposed entry with Confirmed by filled", register([entry("DBR-001", { Status: "proposed", "Confirmed by": "Claude Code, script, n/a, 2027-02-01" })], [idx("proposed")]));
p("P7l proposed entry with Adopted by filled", register([entry("DBR-001", { Status: "proposed", "Adopted by": "owner, progress.md 2099-01-01" })], [idx("proposed")]));
p("P7m Confirmed by 'Platform operator, processor, email, 2027-02-01'", CF("Platform operator, processor, email, 2027-02-01"));

// 8 entry under ## Entry template outside a fence
p("P8 entry outside fence under Entry template", register([entry("DBR-001")], [idx("proposed")], "\n" + entry("DBR-002", { Status: "adopted" })));
p("P8b entry under ## History (after register)", register([entry("DBR-001")], [idx("proposed")]) + "\n" + entry("DBR-003"));
p("P8c entry placed under ## Index (before ## Entries)", register([entry("DBR-001")], [idx("proposed")]).replace("## Entries", entry("DBR-004") + "\n## Entries"));
// 9 headings with hyphen
p("P9 '### DBR-001 - title' (hyphen)", register([entry("DBR-001").replace(" — ", " - ")], [idx("proposed")]));
p("P9b '### DBR-001 – title' (en dash)", register([entry("DBR-001").replace(" — ", " – ")], [idx("proposed")]));
p("P9c '#### DBR-001 — title' (h4)", register(["#"+entry("DBR-001")], [idx("proposed")]));
p("P9d '## DBR-001 — title' (h2)", register([entry("DBR-001").slice(1)], [idx("proposed")]));
p("P9e '### DBR-001: title'", register([entry("DBR-001").replace(" — ", ": ")], [idx("proposed")]));
p("P9f '###DBR-001 — title' no space", register([entry("DBR-001").replace("### ", "###")], [idx("proposed")]));
p("P9g '### DBR-0001 — title'", register([entry("DBR-0001")], [idx("proposed","stricter-reading","DBR-0001")]));
p("P9h '### Entry DBR-001 — title'", register([entry("DBR-001").replace("### ", "### Entry ")], [idx("proposed")]));
p("P9i h4 sub-heading inside entry before table", register([entry("DBR-001").replace("| Field | Content |", "#### Notes\n\n| Field | Content |")], [idx("proposed")]));
// 10 citations in code spans
console.log("P10a", checkDbrCitations("x.md", "use `DBR-nnn` and `DBR-004`", new Set(["DBR-001"])));
console.log("P10b", checkDbrCitations("x.md", "see DBR-1 and DBR-0012 and DBR-01", new Set(["DBR-001"])));
console.log("P10c", checkDbrCitations("x.md", "see DBR‑004 (non-breaking hyphen) and DBR 004", new Set(["DBR-001"])));
console.log("P10d", checkDbrCitations("x.md", "~~~\nDBR-009\n~~~", new Set(["DBR-001"])));
console.log("P10e", checkDbrCitations("x.md", "DBR-001…004", new Set(["DBR-001"])));
