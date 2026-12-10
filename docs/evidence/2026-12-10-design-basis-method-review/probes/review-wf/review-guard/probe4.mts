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




p("P8d entry under ## History WITH index row", register([entry("DBR-001")], [idx("proposed"), idx("adopted","stricter-reading","DBR-003")]) + "\n" + entry("DBR-003", { Status: "adopted", ...AB }), { progress: "- 2027-01-20 — Owner direction: adopt DBR-001, DBR-003.", jfIds: new Set(["JF-07"]) });
p("P9c' h4 entry, no index row (invisible entry)", register(["#"+entry("DBR-001", { Status: "adopted", "Adopted by": "Claude Code" })], []));
p("P9d' h2 entry, no index row", register([entry("DBR-001", { Status: "adopted", "Adopted by": "Claude Code" }).slice(1)], []));
p("P9h' '### Entry DBR-001' no index row", register([entry("DBR-001", { Status: "adopted" }).replace("### ", "### Entry ")], []));
p("P9j hyphen heading and no index row", register([entry("DBR-001").replace(" — ", " - ")], []));
p("P11 JF-07c (no space)", register([entry("DBR-001", { Question: "See JF-99c and JF-7 a" })], [idx("proposed")]));
p("P11b JF-07 z (nonexistent sub-question)", register([entry("DBR-001", { Question: "See JF-07 z" })], [idx("proposed")]));
p("P11c Q-99 and RDR-99 and REQ-XXX-999 in entry", register([entry("DBR-001", { Question: "Q-99, RDR-99 pt 3, REQ-XXX-999", Design: "REQ-ZZZ-001, WP99-T99" })], [idx("proposed")]));
p("P12 Evidence 'see evidence/ later'", register([entry("DBR-001", { Evidence: "will be filed under evidence/ later" })], [idx("proposed")]));
p("P12b Evidence 'http://' bare", register([entry("DBR-001", { Evidence: "http://x" })], [idx("proposed")]));
p("P12c Evidence n/a", register([entry("DBR-001", { Evidence: "n/a" })], [idx("proposed")]));
p("P13 basis with trailing text 'practice (strong)'", register([entry("DBR-001", { Basis: "practice (strong)", Criteria: "n/a" })], [idx("proposed","practice (strong)")]));
p("P13b practice basis no strength label", register([entry("DBR-001", { Basis: "practice", Criteria: "n/a", "Why no further answer was sought": "Everybody does this" })], [idx("proposed","practice")]));
p("P13c stricter-reading with Why='practice says so'", register([entry("DBR-001", { "Why no further answer was sought": "lawyers are expensive" })], [idx("proposed")]));
p("P14 Adopted by 'owner, progress.md 2027-01-20' but progress line says 'Owner declined DBR-001'", register([entry("DBR-001", { Status: "adopted", ...AB })], [idx("adopted")]), { progress: "- 2027-01-20 — Owner declined DBR-001.", jfIds: new Set(["JF-07"]) });
p("P14b progress names DBR-0010 contains DBR-001? (substring)", register([entry("DBR-001", { Status: "adopted", ...AB })], [idx("adopted")]), { progress: "- 2027-01-20 — Owner direction: adopt DBR-0010.", jfIds: new Set(["JF-07"]) });
p("P14c Adopted by 'owner, progress.md 2027-1-20'", register([entry("DBR-001", { Status: "adopted", "Adopted by": "owner, see progress.md 2027-01-20 and Claude Code" })], [idx("adopted")]));
p("P15 duplicate field name differing only by case", register([entry("DBR-001", { status: "adopted" })], [idx("proposed")]));
p("P16 table header 'Field | Content' variant '| Fält | Innehåll |'", register([entry("DBR-001").replace("| Field | Content |", "| Fält | Innehåll |")], [idx("proposed")]));
p("P17 extra table later in entry overrides? second Field|Content table", register([entry("DBR-001") + "\n| Field | Content |\n|---|---|\n| Status | adopted |\n"], [idx("proposed")]));
p("P18 index row in a second table after a paragraph", register([entry("DBR-001"), entry("DBR-002")], [idx("proposed"), "", "Some text", "", "| DBR | Title | Basis | Status | Plan items |", "|---|---|---|---|---|", idx("proposed","stricter-reading","DBR-002")]));
p("P19 future/invalid date in Adopted by", register([entry("DBR-001", { Status: "adopted", "Adopted by": "owner, progress.md 2027-13-45" })], [idx("adopted")]), { progress: "- 2027-13-45 — Owner direction: adopt DBR-001.", jfIds: new Set() });
p("P20 status 'Adopted' capitalised", register([entry("DBR-001", { Status: "Adopted", ...AB })], [idx("Adopted")]));
p("P21 confirmed but basis practice and Confirmed by 'not required'", register([entry("DBR-001", { Status: "confirmed", Basis: "practice", Criteria: "n/a", ...AB, "Confirmed by": "not required" })], [idx("confirmed","practice")]));
