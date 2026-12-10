import { checkDbrRegister, type DbrContext } from "/home/user/study-core/tests/lib/basis.ts";
const ctx: DbrContext = { progress: "- 2027-01-20 — **Owner direction (x).** Adopts DBR-001.", jfIds: new Set(), exists: () => true, reqRows: new Map(), rdrBodies: new Map() };
const f: Record<string,string> = { Status: "adopted", Basis: "robust-design", Question: "q", Frameworks: "GDPR (SRC-LAW-02, EXT)", Readings: "a; b", Adopted: "x",
 "Why no further answer was sought": "covers both readings; legal opinion not taken, 10 000 kr", Criteria: "n/a", Evidence: 'evidence/a.txt: "q"; checked by A, on 2026-12-10',
 Design: "WP16-T07; tests/study/archive.test.ts", "Change control": "n/a (before G2, no tripwire)", Cost: "5 PD", "Risk if wrong": "r", "Revisit if": "r",
 "Controller visibility": "G0 pack", "Confirmation needed from": "authorised representative", "Adopted by": "owner, progress.md 2027-01-20", "Confirmed by": "—", Analysis: "evidence/a.txt", History: "2026-12-10 proposed" };
const reg = `# R\n\n## Index\n\n| DBR | Title | Basis | Status | Plan items |\n|---|---|---|---|---|\n| DBR-001 | T | robust-design | adopted | WP16 |\n\n## Entries\n\n### DBR-001 — T\n\n| Field | Content |\n|---|---|\n${Object.entries(f).map(([k,v])=>`| ${k} | ${v} |`).join("\n")}\n\n## Entry template\n\n## History\n`;
console.log("Design naming no REQ (escapes production gate):", JSON.stringify(checkDbrRegister(reg, ctx)));
