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


const C2 = { progress: "- 2027-01-20 — Owner direction: adopt DBR-001 and DBR-002.", jfIds: new Set(["JF-07"]) };
p("P2e superseded cycle", register([entry("DBR-001", { Status: "superseded by DBR-002", ...AB }), entry("DBR-002", { Status: "superseded by DBR-001", ...AB })], [idx("superseded by DBR-002"), idx("superseded by DBR-001", "stricter-reading", "DBR-002")]), C2);
p("P2f superseded by a later proposed entry (never adopted)", register([entry("DBR-001", { Status: "superseded by DBR-002", "History": "2026-12-10 proposed; 2026-12-12 superseded by DBR-002 (narrower question)" }), entry("DBR-002")], [idx("superseded by DBR-002"), idx("proposed", "stricter-reading", "DBR-002")]));
p("P2g withdrawn after adoption, no reason, no owner", register([entry("DBR-001", { Status: "withdrawn", ...AB })], [idx("withdrawn")]));
// 4 code fence inside an entry
p("P4 code fence inside entry before table", register([entry("DBR-001", {}, "t", "")].map(e => e.replace("| Field | Content |", "```\nexample\n```\n\n| Field | Content |")), [idx("proposed")]));
p("P4b fence inside entry hiding a second table row set", register([entry("DBR-001", { Status: "adopted" }).replace("| Status | adopted |\n", "")+"\n```\n| Status | adopted |\n```\n"].map(x=>x), [idx("adopted")]));
p("P4c unterminated fence after index swallows entries", register(["```text\n"+entry("DBR-001", { Status: "adopted" })], [idx("adopted")]));
p("P4d fence with ~~~", register([entry("DBR-001")], [idx("proposed")], "\n~~~markdown\n### DBR-777 — <short title>\n~~~\n"));
p("P4e indented fence ```", register([entry("DBR-001")], [idx("proposed")], "\n  ```markdown\n  ### DBR-777 — x\n  ```\n"));
// 5 index row with extra spaces
p("P5 index row extra spaces", register([entry("DBR-001")], ["|   DBR-001   |  t  |   stricter-reading   |  proposed   |  —  |"]));
p("P5b index row missing leading pipe", register([entry("DBR-001")], ["DBR-001 | t | stricter-reading | proposed | — |"]));
p("P5c index row with backticked values", register([entry("DBR-001")], ["| DBR-001 | t | `stricter-reading` | `proposed` | — |"]));
p("P5d index short row (3 cells)", register([entry("DBR-001")], ["| DBR-001 | t | stricter-reading |"]));
p("P5e index blank line splits table", register([entry("DBR-001"), entry("DBR-002")], [idx("proposed"), "", idx("proposed","stricter-reading","DBR-002")]));
p("P5f index header without separator mismatched/ title mismatch", register([entry("DBR-001")], ["| DBR-001 | Totally different title | stricter-reading | proposed | — |"]));
p("P5g index row bolded ID", register([entry("DBR-001")], ["| **DBR-001** | t | stricter-reading | proposed | — |"]));
// 6 criteria answered no
p("P6 '3 minor: no'", register([entry("DBR-001", { Criteria: "1 interpretive: yes; 2 one stricter reading: yes; 3 minor: no; 4 reversible: no; 5 recorded: no" })], [idx("proposed")]));
p("P6b '3 minor: 12 PD, adds a new data item'", register([entry("DBR-001", { Criteria: "1 interpretive: yes; 2 one stricter reading: conflicts with GDPR minimisation; 3 minor: 12 person-days, new participant data item; 4 reversible: no; 5 recorded: this entry", Cost: "12 PD" })], [idx("proposed")]));
p("P6c criteria all '…'", register([entry("DBR-001", { Criteria: "1 interpretive: …; 2 one stricter reading: …; 3 minor: …; 4 reversible: …; 5 recorded: …" })], [idx("proposed")]));
p("P6d criteria '1 interpretive:  ;'", register([entry("DBR-001", { Criteria: "1 interpretive: ; 2 one stricter reading: ; 3 minor: ; 4 reversible: ; 5 recorded: ;" })], [idx("proposed")]));
p("P6e criteria numbers in other order / wrong label", register([entry("DBR-001", { Criteria: "1 interpretive: yes; 2 one stricter reading: yes; 3 minor: yes; 4 reversible: yes; 5 recorded: yes" })], [idx("proposed")]));
p("P6f criteria with 'Criterion 3 (minor): yes' wording", register([entry("DBR-001", { Criteria: "Criterion 1 (interpretive): yes; criterion 2 (one stricter reading): yes; criterion 3 (minor): yes; criterion 4 (reversible): yes; criterion 5 (recorded): yes" })], [idx("proposed")]));
p("P6g practice basis with Criteria 'n/a' and Why= five criteria", register([entry("DBR-001", { Basis: "practice", Criteria: "n/a" })], [idx("proposed","practice")]));
p("P6h template text left in Why field", register([entry("DBR-001", { "Why no further answer was sought": "practice: the practice and its strength; robust-design: the readings it covers" })], [idx("proposed")]));
p("P6i Criteria field verbatim template text", register([entry("DBR-001", { Criteria: "stricter-reading: 1 interpretive: …; 2 one stricter reading: … (frameworks checked, conflicts found); 3 minor: … (effort …); 4 reversible: …; 5 recorded: this entry. Other bases: n/a" })], [idx("proposed")]));
