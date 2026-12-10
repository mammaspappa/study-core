import { describe, expect, it } from "vitest";
import {
  checkIdsExist,
  checkMatrix,
  expandReqRefs,
  extSources,
  parseReqRows,
  parseRdrStatuses,
  parseVerification,
  parseWpTraces,
  readRepoFile,
  realFs,
  tableIds,
  type FsAdapter,
} from "../lib/trace.ts";

const matrix = readRepoFile("docs/traceability-matrix.md");
const rdrDoc = readRepoFile("docs/regulatory-decision-records.md");
const plan = readRepoFile("docs/implementation-plan.md");
const progress = readRepoFile("docs/progress.md");

describe("REQ-DOC-001: traceability matrix rules (traceability-matrix §1)", () => {
  it("REQ-DOC-001: the real plan set satisfies rules 1–5 and plan ↔ matrix consistency", () => {
    expect(checkMatrix({ matrix, rdrDoc, plan, progress, fs: realFs })).toEqual([]);
  });

  it("REQ-DOC-001: every ID cited in the plan set is defined", () => {
    const defined = {
      req: new Set(parseReqRows(matrix).map((r) => r.id)),
      rdr: new Set(parseRdrStatuses(rdrDoc).keys()),
      q: new Set(tableIds(plan, /Q-\d\d/)),
      bl: new Set(tableIds(matrix, /BL-\d\d/)),
      rc: new Set(tableIds(matrix, /RC-\d\d/)),
      src: new Set(tableIds(matrix, /SRC-[A-Z]+-\d\d/)),
    };
    const docs = [
      "docs/implementation-plan.md",
      "docs/traceability-matrix.md",
      "docs/regulatory-decision-records.md",
      "docs/claude-code-playbook.md",
      "docs/intended-purpose-statement.md",
      "docs/adr/2026-12-10-study-system-architecture.md",
      "CLAUDE.md",
    ];
    const violations = docs.flatMap((d) => checkIdsExist(d, readRepoFile(d), defined));
    expect(violations).toEqual([]);
  });

  it("REQ-DOC-001: the matrix has the expected registers", () => {
    expect(parseReqRows(matrix).length).toBeGreaterThan(100);
    expect(tableIds(matrix, /RC-\d\d/).length).toBe(28);
    expect(tableIds(matrix, /BL-\d\d/).length).toBe(40);
    expect(parseWpTraces(plan).size).toBe(21);
  });

  it("REQ-DOC-001 REQ-DOC-005: EXT sources are listed so a gate review can see what is unverified", () => {
    const ext = extSources(matrix);
    // Planning could not reach the primary legal texts; they stay EXT until a named human verifies them.
    expect(ext).toContain("SRC-LAW-01");
  });
});

describe("REQ-DOC-001: the checker catches broken matrices (fixtures)", () => {
  const files: Record<string, string> = {
    "tests/x.test.ts": 'it("REQ-AAA-001: proves it", () => {})',
    "tests/y.test.ts": 'it("something else", () => {})',
  };
  const fakeFs: FsAdapter = {
    exists: (rel) => rel in files,
    read: (rel) => files[rel] ?? "",
  };
  const fixtureRdr = "## RDR-01 — A\n\n**Status:** proposed\n\n## RDR-02 — B\n\n**Status:** approved\n";
  const fixturePlan = "### WP01 — X\n\n- **Traces:** REQ-AAA-001…003.\n";
  const row = (id: string, src: string, rdr: string, wp: string, ver: string, status: string) =>
    `| ${id} | The system shall do X. | ${src} | ${rdr} | ${wp} | ${ver} | ${status} |`;

  it("REQ-DOC-001: accepts a consistent fixture", () => {
    const m = [
      row("REQ-AAA-001", "SRC-APP-01", "RDR-02", "WP01", "T:tests/x.test.ts", "implemented"),
      row("REQ-AAA-002", "RC-01", "—", "WP01", "I:doc", "planned"),
      row("REQ-AAA-003", "BL-01", "RDR-01", "WP01", "T:tests/none.test.ts", "planned"),
    ].join("\n");
    expect(checkMatrix({ matrix: m, rdrDoc: fixtureRdr, plan: fixturePlan, progress: "", fs: fakeFs })).toEqual([]);
  });

  it("REQ-DOC-001: flags every rule violation", () => {
    const m = [
      row("REQ-AAA-001", "nothing", "RDR-01", "WP01", "T:tests/y.test.ts", "implemented"), // r1 src, r4 RDR, r2 title
      row("REQ-AAA-002", "RC-01", "RDR-09", "WP01, WP02", "T:tests/missing.test.ts", "verified"), // unknown RDR, 2 WPs, missing file, r3
      row("REQ-AAA-002", "RC-01", "—", "WP01", "I:doc", "done"), // duplicate, bad status
      row("REQ-AAA-004", "RC-01", "—", "WP01", "I:doc", "planned"), // not traced by WP01
    ].join("\n");
    const v = checkMatrix({ matrix: m, rdrDoc: fixtureRdr, plan: fixturePlan, progress: "", fs: fakeFs });
    const joined = v.join("\n");
    expect(joined).toContain("REQ-AAA-001: names no SRC-/RC-/BL-/Q- source");
    expect(joined).toContain('REQ-AAA-001: is implemented but RDR-01 is "proposed", not approved');
    expect(joined).toContain("REQ-AAA-001: is implemented but tests/y.test.ts has no test titled with REQ-AAA-001");
    expect(joined).toContain("REQ-AAA-002: cites unknown RDR-09");
    expect(joined).toContain('REQ-AAA-002: WP cell must be exactly one WPnn, got "WP01, WP02"');
    expect(joined).toContain("REQ-AAA-002: is verified but test file tests/missing.test.ts does not exist");
    expect(joined).toContain("REQ-AAA-002: is verified but progress.md has no dated verification line");
    expect(joined).toContain("REQ-AAA-002: duplicate requirement ID");
    expect(joined).toContain('REQ-AAA-002: unknown status "done"');
    expect(joined).toContain("REQ-AAA-004: primary WP01 does not list it under **Traces:**");
  });

  it("REQ-DOC-001: expands ID ranges the way the plan writes them", () => {
    expect([...expandReqRefs("REQ-SEC-001…003; REQ-AUD-001, -002, -005…006")].sort()).toEqual([
      "REQ-AUD-001",
      "REQ-AUD-002",
      "REQ-AUD-005",
      "REQ-AUD-006",
      "REQ-SEC-001",
      "REQ-SEC-002",
      "REQ-SEC-003",
    ]);
  });

  it("REQ-DOC-001: parses verification cells", () => {
    expect(parseVerification("T:tests/a.test.ts; I:docs/x.md")).toEqual([
      { kind: "T", target: "tests/a.test.ts" },
      { kind: "I", target: "docs/x.md" },
    ]);
  });
});
