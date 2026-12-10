import { describe, expect, it } from "vitest";
import { checkDbrCitations, checkDbrRegister, parseDbrEntries, type DbrContext } from "../lib/basis.ts";
import { checkIdsExist, containsWording, parseRdrStatuses, parseReqRows, readRepoFile, tableIds } from "../lib/trace.ts";

/**
 * REQ-DOC-010: questions about what a rule requires that the design settles
 * by existing practice, a robust design or the stricter reading (owner
 * direction 2026-12-10) are recorded so that a later inquiry can be answered
 * (docs/regulatory/design-basis-method.md; docs/regulatory/design-basis-register.md).
 */
const METHOD = "docs/regulatory/design-basis-method.md";
const REGISTER = "docs/regulatory/design-basis-register.md";

/** The owner's directions, verbatim as given on 2026-12-10. */
const DIRECTION_STRICTER =
  "If there is a question that is difficult to answer but design implications are minor in scope (such as archiving an extra field from material that is already being archived), then perhaps we should solve that question via design and not legal advice or similar. Meaning we should always, in these instances, default to the stricter interpretation of the relevant regulatory framework.";
const DIRECTION_DOCUMENT =
  "All these considerations: leaning on practice and defaulting to stricter if implication small, should be documented, so that any inquiry post design can be adequately answered.";

function jfIds(): Set<string> {
  const doc = readRepoFile("docs/governance/frågor-till-juridisk-bedömning.md");
  return new Set([...doc.matchAll(/^### (JF-\d\d) —/gm)].map((m) => m[1] as string));
}

const realCtx = (): DbrContext => ({ progress: readRepoFile("docs/progress.md"), jfIds: jfIds() });

describe("REQ-DOC-010: the design basis is recorded so that a later inquiry can be answered", () => {
  it("REQ-DOC-010: the register parses, every entry is complete and the index matches the entries", () => {
    expect(checkDbrRegister(readRepoFile(REGISTER), realCtx())).toEqual([]);
  });

  it("REQ-DOC-010: every DBR cited in the plan set exists in the register", () => {
    const ids = new Set(parseDbrEntries(readRepoFile(REGISTER)).entries.map((e) => e.id));
    const docs = [
      "docs/implementation-plan.md",
      "docs/traceability-matrix.md",
      "docs/regulatory-decision-records.md",
      "docs/claude-code-playbook.md",
      "docs/intended-purpose-statement.md",
      "docs/progress.md",
      METHOD,
      "CLAUDE.md",
    ];
    expect(docs.flatMap((d) => checkDbrCitations(d, readRepoFile(d), ids))).toEqual([]);
  });

  it("REQ-DOC-010: the method and the register cite only defined REQ, RDR, Q, RC, BL, SRC and JF IDs", () => {
    const matrix = readRepoFile("docs/traceability-matrix.md");
    const defined = {
      req: new Set(parseReqRows(matrix).map((r) => r.id)),
      rdr: new Set(parseRdrStatuses(readRepoFile("docs/regulatory-decision-records.md")).keys()),
      q: new Set(tableIds(readRepoFile("docs/implementation-plan.md"), /Q-\d\d/)),
      bl: new Set(tableIds(matrix, /BL-\d\d/)),
      rc: new Set(tableIds(matrix, /RC-\d\d/)),
      src: new Set(tableIds(matrix, /SRC-[A-Z]+-\d\d/)),
    };
    const jf = jfIds();
    const v = [METHOD, REGISTER].flatMap((d) => {
      const text = readRepoFile(d);
      const jfMissing = [...new Set(text.match(/\bJF-\d\d\b/g) ?? [])].filter((id) => !jf.has(id)).map((id) => `${d}: cites undefined ${id}`);
      return [...checkIdsExist(d, text, defined), ...jfMissing];
    });
    expect(v).toEqual([]);
  });

  it("REQ-DOC-010: the owner's directions stand verbatim in progress.md and in the method", () => {
    const progress = readRepoFile("docs/progress.md");
    const method = readRepoFile(METHOD);
    for (const d of [DIRECTION_STRICTER, DIRECTION_DOCUMENT]) {
      expect(containsWording(progress, d), `progress.md lacks: ${d.slice(0, 60)}…`).toBe(true);
      expect(containsWording(method, d), `method lacks: ${d.slice(0, 60)}…`).toBe(true);
    }
  });

  it("REQ-DOC-010: the method states the five criteria and the decision order", () => {
    const method = readRepoFile(METHOD);
    for (const s of ["**Interpretive.**", "**One stricter reading satisfies every framework involved.**", "**The design change is minor.**", "**Reversible.**", "**Recorded.**"]) {
      expect(method.includes(s), `method lacks criterion ${s}`).toBe(true);
    }
    for (const s of ["1. Settled", "2. Practice, no less strict", "3. Stricter reading", "4. Robust design", "5. Practice, lenient", "6. Ask"]) {
      expect(method.includes(s), `method lacks step ${s}`).toBe(true);
    }
  });
});

// ---------------------------------------------------------------------------
// Fixtures: the checks catch incomplete or untraceable entries.
// ---------------------------------------------------------------------------

const ctx: DbrContext = { progress: "- 2027-01-20 — Owner direction: adopt DBR-001.", jfIds: new Set(["JF-07"]) };

function entry(id: string, over: Record<string, string> = {}, title = "Keep the consent date in the archive export"): string {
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
  const rows = Object.entries(f)
    .filter(([, val]) => val !== "__drop__")
    .map(([k, val]) => `| ${k} | ${val} |`)
    .join("\n");
  return `### ${id} — ${title}\n\n| Field | Content |\n|---|---|\n${rows}\n`;
}

function register(entries: string[], index: string[]): string {
  return `# R\n\n## Index\n\n| DBR | Title | Basis | Status | Plan items |\n|---|---|---|---|---|\n${index.join("\n")}\n\n## Entries\n\n${entries.join("\n")}\n## Entry template\n\n\`\`\`markdown\n### DBR-nnn — <short title>\n\n| Field | Content |\n|---|---|\n| Status | proposed |\n\`\`\`\n\n## History\n`;
}

const IDX1 = "| DBR-001 | Keep the consent date | stricter-reading | proposed | JF-07 c |";

describe("REQ-DOC-010: the register checks catch untraceable entries (fixtures)", () => {
  it("REQ-DOC-010: accepts a complete proposed stricter-reading entry and ignores the fenced template", () => {
    expect(checkDbrRegister(register([entry("DBR-001")], [IDX1]), ctx)).toEqual([]);
  });

  it("REQ-DOC-010: flags a missing field, an empty field and an unknown field", () => {
    const r = register([entry("DBR-001", { Cost: "__drop__", "Revisit if": "", Extra: "x" })], [IDX1]);
    expect(checkDbrRegister(r, ctx)).toEqual([
      'DBR-001: missing field "Cost"',
      'DBR-001: field "Revisit if" is empty',
      'DBR-001: unknown field "Extra"',
    ]);
  });

  it("REQ-DOC-010: flags an unknown status and basis, and a placeholder left from the template", () => {
    const r = register([entry("DBR-001", { Status: "approved", Basis: "lawyer", History: "YYYY-MM-DD proposed" })], [
      "| DBR-001 | t | lawyer | approved | — |",
    ]);
    expect(checkDbrRegister(r, ctx)).toEqual([
      'DBR-001: field "History" still holds a template placeholder',
      'DBR-001: unknown status "approved"',
      'DBR-001: unknown basis "lawyer"',
    ]);
  });

  it("REQ-DOC-010: a stricter-reading entry must answer all five criteria", () => {
    const r = register([entry("DBR-001", { Criteria: "1 interpretive: yes; 2 one stricter reading: yes; 4 reversible: yes; 5 recorded: this entry" })], [IDX1]);
    expect(checkDbrRegister(r, ctx)).toEqual(["DBR-001: stricter-reading entry does not answer criterion 3 (minor)"]);
  });

  it("REQ-DOC-010: evidence must name a file under evidence/ or a URL", () => {
    const r = register([entry("DBR-001", { Evidence: "common knowledge" })], [IDX1]);
    expect(checkDbrRegister(r, ctx)).toEqual(["DBR-001: Evidence names no file under evidence/ and no URL"]);
  });

  it("REQ-DOC-010: an adopted entry needs the owner's direction recorded in progress.md", () => {
    const ok = register([entry("DBR-001", { Status: "adopted", "Adopted by": "owner, progress.md 2027-01-20" })], [
      "| DBR-001 | t | stricter-reading | adopted | — |",
    ]);
    expect(checkDbrRegister(ok, ctx)).toEqual([]);
    const noOwner = register([entry("DBR-001", { Status: "adopted", "Adopted by": "Claude Code" })], [
      "| DBR-001 | t | stricter-reading | adopted | — |",
    ]);
    expect(checkDbrRegister(noOwner, ctx)).toEqual([
      'DBR-001: status "adopted" needs "Adopted by" naming the owner and "progress.md YYYY-MM-DD"',
    ]);
    const notInProgress = register([entry("DBR-002", { Status: "adopted", "Adopted by": "owner, progress.md 2027-01-20" })], [
      "| DBR-002 | t | stricter-reading | adopted | — |",
    ]);
    expect(checkDbrRegister(notInProgress, ctx)).toEqual(["DBR-002: progress.md does not record the owner's adoption (DBR-002, 2027-01-20)"]);
  });

  it("REQ-DOC-010: a confirmed entry names a human, a role, a reference and a date — never Claude Code", () => {
    const adoptedBy = { "Adopted by": "owner, progress.md 2027-01-20" };
    const idx = ["| DBR-001 | t | stricter-reading | confirmed | — |"];
    const human = register([entry("DBR-001", { ...adoptedBy, Status: "confirmed", "Confirmed by": "Anna Andersson, DPO, letter Dnr 1/2027, 2027-02-01" })], idx);
    expect(checkDbrRegister(human, ctx)).toEqual([]);
    const bot = register([entry("DBR-001", { ...adoptedBy, Status: "confirmed", "Confirmed by": "Claude Code, script, n/a, 2027-02-01" })], idx);
    expect(checkDbrRegister(bot, ctx)).toEqual([
      'DBR-001: confirmed needs "Confirmed by: name, role, document reference, YYYY-MM-DD" naming a human',
    ]);
  });

  it("REQ-DOC-010: flags an index that does not match the entries, and a supersession to an unknown entry", () => {
    const r = register([entry("DBR-001", { Status: "superseded by DBR-009", "Adopted by": "owner, progress.md 2027-01-20" })], [
      "| DBR-001 | t | robust-design | proposed | — |",
      "| DBR-003 | t | practice | proposed | — |",
    ]);
    expect(checkDbrRegister(r, ctx)).toEqual([
      "DBR-001: superseded by unknown DBR-009",
      "index: DBR-001 basis differs from the entry",
      "index: DBR-001 status differs from the entry",
      "index: DBR-003 has no entry",
    ]);
  });

  it("REQ-DOC-010: flags a malformed heading, a duplicate entry, an unknown JF and a citation of an undefined DBR", () => {
    const r = register(["### DBR-1 — bad\n", entry("DBR-001", { Question: "JF-99 a" }), entry("DBR-001")], [IDX1]);
    const v = checkDbrRegister(r, ctx);
    expect(v).toContain('line 11: malformed entry heading "### DBR-1 — bad" (use "### DBR-nnn — title")');
    expect(v).toContain("DBR-001: duplicate entry");
    expect(v).toContain("DBR-001: cites undefined JF-99");
    expect(checkDbrCitations("plan.md", "see DBR-004 and DBR-001", new Set(["DBR-001"]))).toEqual(["plan.md: cites undefined DBR-004"]);
  });
});
