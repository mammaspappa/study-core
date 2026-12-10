import { checkDbrRegister, parseDbrEntries, parseDbrIndex, checkDbrCitations, splitCells, stripFences } from "/home/user/study-core/tests/lib/basis.ts";
export { checkDbrRegister, parseDbrEntries, parseDbrIndex, checkDbrCitations, splitCells, stripFences };
export const ctx = { progress: "- 2027-01-20 — Owner direction: adopt DBR-001.", jfIds: new Set(["JF-07"]) };
export function entry(id: string, over: Record<string, string> = {}, title = "Keep the consent date in the archive export", heading?: string): string {
  const base: Record<string, string> = {
    Status: "proposed", Basis: "stricter-reading",
    Question: "Do the archive rules require the consent date in the package? (JF-07 c)",
    Frameworks: "Arkivlagen; GDPR Art. 5(1)(c) (SRC-LAW-02, EXT)", Readings: "Not required; required", Adopted: "Include it",
    "Why no further answer was sought": "The five criteria hold",
    Criteria: "1 interpretive: yes; 2 one stricter reading: yes, already archived elsewhere; 3 minor: 0.5 PD; 4 reversible: drop the column; 5 recorded: this entry",
    Evidence: "evidence/primary-sources/x.txt: \"…\"", Design: "REQ-DAT-016", Cost: "0.5 PD one-off",
    "Risk if wrong": "One extra column; drop it", "Revisit if": "The archive answers", "Controller visibility": "G0 pack §8",
    "Adopted by": "—", "Confirmed by": "—", Analysis: "evidence/2026-12-10-design-simplification-analysis/", History: "2026-12-10 proposed",
  };
  const f = { ...base, ...over };
  const rows = Object.entries(f).filter(([, v]) => v !== "__drop__").map(([k, v]) => `| ${k} | ${v} |`).join("\n");
  return `${heading ?? `### ${id} — ${title}`}\n\n| Field | Content |\n|---|---|\n${rows}\n`;
}
export function register(entries: string[], index: string[], extraAfterTemplate = ""): string {
  return `# R\n\n## Index\n\n| DBR | Title | Basis | Status | Plan items |\n|---|---|---|---|---|\n${index.join("\n")}\n\n## Entries\n\n${entries.join("\n")}\n## Entry template\n\n\`\`\`markdown\n### DBR-nnn — <short title>\n\n| Field | Content |\n|---|---|\n| Status | proposed |\n\`\`\`\n\n## History\n${extraAfterTemplate}`;
}
export const idx = (st: string, b = "stricter-reading", id = "DBR-001", title = "t") => `| ${id} | ${title} | ${b} | ${st} | — |`;
export function p(name: string, reg: string, c: any = ctx) { console.log(`${name}: ${JSON.stringify(checkDbrRegister(reg, c))}`); }
