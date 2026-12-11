import { describe, expect, it } from "vitest";
import { checkReqDbrGate, dbrHolds } from "../lib/basis.ts";
import { traceReport } from "../lib/trace-report.ts";
import {
  RDR01_AREAS,
  RDR01_NOT_MDSW,
  REQ_HAND_STATUSES,
  checkApprovalTable,
  checkCarriedCriteria,
  checkGateSources,
  checkIdsExist,
  checkMatrix,
  checkOutboxVocabulary,
  checkRdrSources,
  checkSourceStatuses,
  checkSrcCoverage,
  checkWatchList,
  checkWpStructure,
  checklistSections,
  deriveAllReqStatuses,
  deriveReqStatus,
  expandReqRefs,
  extSources,
  isVerified,
  listTestFiles,
  parseReqRows,
  parseSignOff,
  parseSourceRows,
  parseRdrStatuses,
  parseVerification,
  parseWpTraces,
  readRepoFile,
  realFs,
  tableIds,
  unverifiedSources,
  verNamesHuman,
  type FsAdapter,
  type GateEntry,
} from "../lib/trace.ts";

const matrix = readRepoFile("docs/traceability-matrix.md");
const rdrDoc = readRepoFile("docs/regulatory-decision-records.md");
const plan = readRepoFile("docs/implementation-plan.md");
const progress = readRepoFile("docs/progress.md");
const adr = readRepoFile("docs/adr/2026-12-10-study-system-architecture.md");
const rdr01Status = (JSON.parse(readRepoFile("docs/regulatory/rdr-01-status.json")) as { status: string }).status;
const checklist = readRepoFile("docs/verification/source-verification-checklist.md");
const gates = JSON.parse(readRepoFile("docs/gates.json")) as { passed: GateEntry[] };
const register = readRepoFile("docs/regulatory/design-basis-register.md");

/** The real plan set with the inputs of the derived status (OD-1) and of rule 7(b). */
const dbr = dbrHolds(matrix, register);
const real = { matrix, rdrDoc, plan, progress, fs: realFs, rdr01Status, testFiles: listTestFiles(), dbrUnconfirmed: (id: string) => dbr.get(id) ?? [] };
const DONE = new Set(["implemented", "verified"]);

/** Source rows added in round 3 (2026-12-10): SRC-LAW-22…28 and SRC-GUIDE-14…23. */
const ROUND3_SRC = [
  ...[22, 23, 24, 25, 26, 27, 28].map((n) => `SRC-LAW-${n}`),
  ...[14, 15, 16, 17, 18, 19, 20, 21, 22, 23].map((n) => `SRC-GUIDE-${n}`),
];

describe("REQ-DOC-001: traceability matrix rules (traceability-matrix §1)", () => {
  it("REQ-DOC-001: the real plan set satisfies rules 1, 5, 7(b), the hand-status rule and plan ↔ matrix consistency", () => {
    expect(checkMatrix(real)).toEqual([]);
  });

  it("REQ-DOC-001 REQ-GOV-007: rule 7 — no REQ in an RDR-01 area derives to implemented, and no study-feature test carries such a REQ's ID, while rdr-01-status is not a not-MDSW position", () => {
    expect(checkMatrix(real)).toEqual([]);
    const derived = deriveAllReqStatuses(real);
    const held = parseReqRows(matrix).filter((r) => RDR01_AREAS.has(r.id.slice(4, 7)) && DONE.has(derived.get(r.id)?.status ?? ""));
    expect(RDR01_NOT_MDSW.has(rdr01Status) ? [] : held.map((r) => r.id)).toEqual([]);
    // Rule 7(b) scans the study tests and never the helpers in tests/lib/.
    expect(real.testFiles).toContain("tests/study/boundary-invariants.test.ts");
    expect(real.testFiles.filter((f) => f.startsWith("tests/lib/") || !/\.(?:test\.tsx?|spec\.ts|sql)$/.test(f))).toEqual([]);
  });

  it("REQ-DOC-001: pnpm trace:report prints every REQ row with its WP and derived status, headed by the commit", () => {
    const out = traceReport();
    const derived = deriveAllReqStatuses(real);
    const rows = parseReqRows(matrix);
    expect(rows.filter((r) => !out.includes(`| ${r.id} | ${r.wp} | ${derived.get(r.id)?.status} |`)).map((r) => r.id)).toEqual([]);
    expect(out).toMatch(/^Commit: \S+ \(commit date /m);
  });

  it('REQ-DOC-001 REQ-DOC-010: every live REQ row\'s Status cell is "—", and the derived statuses at HEAD hold no row at implemented on an unapproved RDR or unconfirmed DBR', () => {
    const rows = parseReqRows(matrix);
    expect(rows.filter((r) => !REQ_HAND_STATUSES.has(r.status)).map((r) => `${r.id}: ${r.status}`)).toEqual([]);
    const derived = deriveAllReqStatuses(real);
    const rdrs = parseRdrStatuses(rdrDoc);
    const unapproved = rows.filter((r) => DONE.has(derived.get(r.id)?.status ?? "") && (r.rdr.match(/RDR-\d\d/g) ?? []).some((id) => rdrs.get(id) !== "approved"));
    expect(unapproved.map((r) => r.id)).toEqual([]);
    expect(checkReqDbrGate(matrix, register, derived)).toEqual([]);
  });

  it("REQ-DOC-001: rule 6 — every SRC-APP/SRC-FLOW source is covered or marked out of scope", () => {
    expect(checkSrcCoverage({ matrix, rdrDoc, plan, adr })).toEqual([]);
  });

  it("REQ-DOC-001: every WP section has Goal, Depends on, a two-part Traces line and Acceptance", () => {
    expect(checkWpStructure(plan)).toEqual([]);
  });

  it("REQ-DOC-001 REQ-SCH-005: the plan set uses only the plan §8.4 outbox-state vocabulary", () => {
    const docs = [
      "docs/implementation-plan.md",
      "docs/traceability-matrix.md",
      "docs/regulatory-decision-records.md",
      "docs/claude-code-playbook.md",
      "docs/intended-purpose-statement.md",
    ];
    expect(docs.flatMap((d) => checkOutboxVocabulary(d, readRepoFile(d)))).toEqual([]);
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
    expect(parseReqRows(matrix).length).toBeGreaterThanOrEqual(188);
    expect(tableIds(matrix, /RC-\d\d/).length).toBe(28);
    expect(tableIds(matrix, /BL-\d\d/).length).toBe(41);
    expect(parseWpTraces(plan).size).toBe(21);
  });

  it("REQ-DOC-001: the source register holds the round-3 rows", () => {
    expect(tableIds(matrix, /SRC-[A-Z]+-\d\d/)).toEqual(expect.arrayContaining(ROUND3_SRC));
  });

  it("REQ-DOC-001: the round-3 source check flags a missing row (fixture)", () => {
    const rows = ROUND3_SRC.filter((id) => id !== "SRC-LAW-25").map((id) => `| ${id} | x | y | EXT |`);
    const ids = tableIds(rows.join("\n"), /SRC-[A-Z]+-\d\d/);
    expect(ROUND3_SRC.filter((id) => !ids.includes(id))).toEqual(["SRC-LAW-25"]);
    expect(() => expect(ids).toEqual(expect.arrayContaining(ROUND3_SRC))).toThrow();
  });

  it("REQ-DOC-001 REQ-DOC-005: EXT and PRIM sources are listed so a gate review can see what is unverified", () => {
    const ext = extSources(matrix);
    // The primary texts are on file (PRIM) or partly missing (EXT); none counts until a named human verifies it.
    const status = new Map(parseSourceRows(matrix).map((r) => [r.id, r.code]));
    expect(status.get("SRC-LAW-01")).toBe("PRIM");
    expect(status.get("SRC-LAW-02")).toBe("EXT");
    expect(ext).toEqual(expect.arrayContaining(["SRC-LAW-01", "SRC-LAW-02"]));
    expect(unverifiedSources(matrix, checklist)).toEqual(expect.arrayContaining(["SRC-LAW-01", "SRC-LAW-02"]));
  });
});

describe("REQ-DOC-005: source verification status (traceability-matrix §2 legend)", () => {
  /** A minimal source register with one row per status. */
  const reg = (rows: Array<[string, string]>) =>
    ["| ID | Source | Provisions relied on | Status |", "|---|---|---|---|", ...rows.map(([id, s]) => `| ${id} | x | y | ${s} |`)].join("\n");
  const prim = "PRIM (primary text on file: `evidence/primary-sources/manual/x.pdf`; every citation located and quoted in `verification/source-verification-checklist.md`; not yet checked by a named human)";
  const human = "VER (verified by A. Example, jurist, 2027-01-15)";
  const section = (id: string, signOff: string) => `### ${id} — Title\n\n| Location | Result |\n|---|---|\n| a | supports |\n\n${signOff}\n\n`;
  const blank = "Verified by (name, role): ______ Date: ______ Result: VER / corrections needed";
  const filled = "Verified by (name, role): A. Example, jurist Date: 2027-01-15 Result: VER";

  it("REQ-DOC-005: the real register uses only VER, PRIM, EXT, INT and PEND, and every PRIM row points to its evidence and checklist section", () => {
    expect(checkSourceStatuses(matrix, checklist)).toEqual([]);
  });

  it("REQ-DOC-005: no gate recorded in docs/gates.json relies on an unverified source", () => {
    expect(checkGateSources(gates, matrix, checklist)).toEqual([]);
  });

  it("REQ-DOC-005: the checklist has a section with a sign-off line for every SRC-LAW and SRC-GUIDE row", () => {
    const ids = parseSourceRows(matrix)
      .map((r) => r.id)
      .filter((id) => /^SRC-(?:LAW|GUIDE)-/.test(id));
    // 51 rows after round 4; SRC-GUIDE-24, -25 and -26 (KI guidelines, SND DMP checklist, KI data protection policy) added 2026-12-11.
    // SRC-LAW-29 (KI dokumenthanteringsplan v1.11) added 2026-12-11 in the KI re-base, with SRC-LAW-30…33 (brottsbalken 24 kap. 4 §,
    // förvaltningslagen 16 §, patientskadelagen, lag (2019:504)) and SRC-GUIDE-27…32 (KI data protection instructions, KI information
    // security, 46elks, Kammarkollegiet SPS, Afa's public pages, CESSDA DMEG) from the sources filed 2026-12-11: 54 + 11 = 65.
    // The KI re-base review (2026-12-11) added SRC-APP-28 and SRC-APP-29 (Afa agreement and general terms, INT); they are
    // SRC-APP rows, so they do not change this count, though the checklist also gives them sections with sign-off lines.
    expect(ids.length).toBe(65);
    const sections = checklistSections(checklist);
    const missing = ids.filter((id) => parseSignOff(sections.get(id) ?? "") === null);
    expect(missing).toEqual([]);
  });

  it("REQ-DOC-005: a PRIM source blocks a gate exactly like an EXT source (fixture)", () => {
    const m = reg([
      ["SRC-LAW-01", prim],
      ["SRC-LAW-02", "EXT (consolidated text on file)"],
      ["SRC-LAW-03", human],
      ["SRC-GUIDE-02", "INT (internal)"],
    ]);
    const cl = section("SRC-LAW-01", blank) + section("SRC-LAW-03", filled);
    expect(extSources(m)).toEqual(["SRC-LAW-01", "SRC-LAW-02"]);
    expect(unverifiedSources(m, cl)).toEqual(["SRC-LAW-01", "SRC-LAW-02"]);
    const g = (src: string): { passed: GateEntry[] } => ({ passed: ["G0", { gate: "G2", reliesOn: [src] }] });
    expect(checkGateSources(g("SRC-LAW-01"), m, cl)).toEqual([
      "G2: relies on SRC-LAW-01, whose status is PRIM (unverified; only VER by a named human counts)",
    ]);
    expect(checkGateSources(g("SRC-LAW-02"), m, cl)).toEqual([
      "G2: relies on SRC-LAW-02, whose status is EXT (unverified; only VER by a named human counts)",
    ]);
    expect(checkGateSources(g("SRC-LAW-03"), m, cl)).toEqual([]);
    expect(checkGateSources(g("SRC-GUIDE-02"), m, cl)).toEqual([]);
    expect(checkGateSources(g("SRC-LAW-99"), m, cl)).toEqual(["G2: relies on SRC-LAW-99, which is not in the source register"]);
  });

  it("REQ-DOC-005: VER is never accepted without a named human, a role and a date (fixture)", () => {
    for (const cell of [
      "VER",
      "VER (primary text on file)",
      "VER (verified by ______, ______, 2027-01-15)",
      "VER (verified by <name>, <role>, 2027-01-15)",
      "VER (verified by Claude Code, assistant, 2026-12-10)",
      "VER (verified by A. Example, jurist)",
      "VER (verified by [ATT FYLLA I], jurist, 2027-01-15)",
    ]) {
      expect(verNamesHuman(cell), cell).toBe(false);
      const m = reg([["SRC-LAW-01", cell]]);
      expect(checkSourceStatuses(m)).toEqual(["SRC-LAW-01: VER without a named human, role and date — only a human sets VER"]);
      expect(isVerified(parseSourceRows(m)[0]!)).toBe(false);
      expect(checkGateSources({ passed: [{ gate: "G2", reliesOn: ["SRC-LAW-01"] }] }, m)).toHaveLength(1);
    }
    expect(verNamesHuman(human)).toBe(true);
  });

  it("REQ-DOC-005: a VER in the matrix also needs the human's VER sign-off in the checklist (fixture)", () => {
    const m = reg([["SRC-LAW-03", human]]);
    expect(checkSourceStatuses(m, section("SRC-LAW-03", blank))).toEqual([
      "SRC-LAW-03: VER in the matrix but no human VER sign-off in the checklist",
    ]);
    expect(checkSourceStatuses(m, section("SRC-LAW-03", filled.replace("Result: VER", "Result: corrections needed")))).toHaveLength(1);
    expect(checkSourceStatuses(m, section("SRC-LAW-03", filled))).toEqual([]);
    expect(checkGateSources({ passed: [{ gate: "G2", reliesOn: ["SRC-LAW-03"] }] }, m, section("SRC-LAW-03", blank))).toHaveLength(1);
  });

  it("REQ-DOC-005: flags an unknown status code and a PRIM row without evidence, checklist reference or section (fixture)", () => {
    const m = reg([
      ["SRC-LAW-04", "Verified 2026-12-10"],
      ["SRC-LAW-05", "PRIM (on file)"],
      ["SRC-LAW-06", prim],
    ]);
    expect(checkSourceStatuses(m, "")).toEqual([
      'SRC-LAW-04: Status cell "Verified 2026-12-10" starts with no status code (VER, PRIM, EXT, INT, PEND)',
      "SRC-LAW-05: PRIM without an evidence/primary-sources/ path",
      "SRC-LAW-05: PRIM without a reference to verification/source-verification-checklist.md",
      "SRC-LAW-05: PRIM but the checklist has no section for it",
      "SRC-LAW-06: PRIM but the checklist has no section for it",
    ]);
    expect(unverifiedSources(m)).toEqual(["SRC-LAW-04", "SRC-LAW-05", "SRC-LAW-06"]);
  });
});

describe("REQ-DOC-005: carried gate criteria (plan §6; DBR-011)", () => {
  it("REQ-DOC-005: the G0 criteria carry a Lag flag and no recorded gate carries a law-based criterion", () => {
    expect(checkCarriedCriteria(gates, readRepoFile("docs/governance/g0-beslutsunderlag.md"))).toEqual([]);
  });

  const pack = [
    "## 3. G0:s ingångskriterier",
    "",
    "| # | Kriterium | Uppfyllt när | Punkter | Läge | Lag |",
    "|---|---|---|---|---|---|",
    "| 1 | Roll-PM | x | y | z | ja (roll) |",
    "| 10 | Klaras besked | x | y | z | nej |",
    "| 13 a | Domäner | x | y | z | nej |",
    "",
    "## 4. Nästa",
  ].join("\n");

  it("REQ-DOC-005: accepts a G0 criterion flagged nej, carried to a later gate with a reason and a date (fixture)", () => {
    const g = { passed: [{ gate: "G0", carried: [{ criterion: "G0-13a", to: "G2", reason: "Registrarens handläggning", date: "2027-01-31" }] }] };
    expect(checkCarriedCriteria(g, pack)).toEqual([]);
  });

  it("REQ-DOC-005: refuses a law-based or unflagged criterion, a backward carry, a missing reason or date, and another gate's criterion, and flags a G0 row with no Lag flag (fixture)", () => {
    const g = {
      passed: [
        {
          gate: "G0",
          carried: [
            { criterion: "G0-1", to: "G1", reason: "x", date: "2027-01-31" },
            { criterion: "G0-99", to: "G1", reason: "x", date: "2027-01-31" },
            { criterion: "G0-10", to: "G0", reason: "", date: "" },
          ],
        },
        { gate: "G2", carried: [{ criterion: "G2-1", to: "G3", reason: "x", date: "2027-03-31" }] },
      ],
    };
    expect(checkCarriedCriteria(g, pack)).toEqual([
      'G0: carries G0-1, which is not flagged "Lag: nej" (DBR-011)',
      'G0: carries G0-99, which is not flagged "Lag: nej" (DBR-011)',
      'G0: carried G0-10 must move to a later gate, not "G0"',
      "G0: carried G0-10 has no reason",
      "G0: carried G0-10 has no date",
      "G2: carries G2-1, but only G0's criteria are flagged (DBR-011)",
    ]);
    expect(checkCarriedCriteria({ passed: [] }, pack.replace("| 10 | Klaras besked | x | y | z | nej |", "| 10 | Klaras besked | x | y | z |  |"))).toEqual([
      'G0 pack §3 G0-10: Lag cell "" is neither ja nor nej',
    ]);
    expect(checkCarriedCriteria({ passed: [] }, "## 3. G0:s ingångskriterier\n\nNo table.\n")).toEqual(["G0 pack §3: no criteria table with a Lag column"]);
  });
});

describe("REQ-DOC-001 REQ-DOC-005: RDR sources and approval table (traceability-matrix rule 9)", () => {
  it("REQ-DOC-001 REQ-DOC-005: rule 9 — every SRC-LAW/SRC-GUIDE ID an RDR cites is on its **Sources:** line, and every RDR with (EXT lists one", () => {
    expect(checkRdrSources(rdrDoc)).toEqual([]);
  });

  it("REQ-DOC-001: rule 9 — the approval table has a controller-signatory column, filled in for RDR-11, -15, -18 and -21", () => {
    expect(checkApprovalTable(rdrDoc)).toEqual([]);
  });

  const sec = (id: string, sources: string, body: string) =>
    `## ${id} — Title\n\n**Status:** proposed · **Owner:** PI · **Sources:** ${sources} · **Constraints:** RC-01\n\n${body}\n\n`;

  it("REQ-DOC-005: accepts RDRs whose cited legal sources are all listed (fixture)", () => {
    const doc = sec("RDR-01", "SRC-LAW-01 (EXT), SRC-APP-02", "Per EPL 16 § (SRC-LAW-01, EXT).") + sec("RDR-02", "SRC-APP-03", "No legal source.");
    expect(checkRdrSources(doc)).toEqual([]);
  });

  it("REQ-DOC-005: flags a cited source missing from the Sources line, an (EXT RDR with none, and a missing line (fixture)", () => {
    const doc =
      sec("RDR-01", "SRC-LAW-01 (EXT)", "Also GDPR Art. 9 (SRC-LAW-02, EXT) and MDCG (SRC-GUIDE-01).") +
      sec("RDR-02", "SRC-APP-03", "OSL 10 kap. (EXT).") +
      "## RDR-03 — No sources\n\n**Status:** proposed\n\n## Approval table\n\nSRC-LAW-09 here belongs to no RDR.\n";
    expect(checkRdrSources(doc)).toEqual([
      "RDR-01: cites SRC-LAW-02 but its **Sources:** line does not list it",
      "RDR-01: cites SRC-GUIDE-01 but its **Sources:** line does not list it",
      'RDR-02: has an "(EXT" marker but lists no SRC-LAW/SRC-GUIDE ID on its **Sources:** line',
      "RDR-03: has no **Sources:** line",
    ]);
  });

  const table = (rows: string[], header = "| RDR | Decision | PI (date) | Controller signatory (per delegationsordning) (date) | Operator (date) | DPO consulted (date) | Notes |") =>
    `## Approval table\n\nFilled in by humans.\n\n${header}\n|---|---|---|---|---|---|---|\n${rows.join("\n")}\n\n## History\n`;

  it("REQ-DOC-001: accepts the all-dash placeholder row and complete controller rows (fixture)", () => {
    expect(checkApprovalTable(table(["| — | — | — | — | — | — | — |"]))).toEqual([]);
    expect(
      checkApprovalTable(
        table([
          "| RDR-15 | approved | A (2027-01-10) | B, rektor's delegate (2027-01-12) | C (2027-01-10) | D (2027-01-09) | — |",
          "| RDR-03 | approved | A (2027-01-10) | — | C (2027-01-10) | — | — |",
        ]),
      ),
    ).toEqual([]);
  });

  it("REQ-DOC-001: flags a controller RDR approved without the controller signatory, and a missing column (fixture)", () => {
    const v = checkApprovalTable(
      table([
        "| RDR-18 | approved | A (2027-01-10) | — | C (2027-01-10) | — | — |",
        "| RDR-12, -21 | approved | A (2027-01-10) |  | — | — | — |",
      ]),
    );
    expect(v).toHaveLength(2);
    expect(v[0]).toContain("RDR-18 has entries but no controller signatory");
    expect(v[1]).toContain("RDR-12, -21 has entries but no controller signatory");
    const noColumn = table(["| — | — | — | — | — | — |"], "| RDR | Decision | PI (date) | Operator (date) | DPO consulted (date) | Notes |");
    expect(checkApprovalTable(noColumn)).toEqual(['Approval table: no header with a "Controller signatory" column']);
  });
});

describe("REQ-DOC-005: regulatory watch list (traceability-matrix §2.4)", () => {
  it("REQ-DOC-005: every watch-list row has a re-check date and a gate (traceability-matrix §2.4)", () => {
    expect(checkWatchList(matrix)).toEqual([]);
  });

  const watch = (rows: string[]) =>
    [
      "### 2.4 Regulatory watch list",
      "",
      "| ID | Item | Status (2026-12-10) | Re-check on | Before gate | Action | SRC |",
      "|---|---|---|---|---|---|---|",
      ...rows,
      "",
      "## 3. Regulatory constraint register (RC)",
      "",
      "| W-09 | Outside §2.4 | x |  | none | y | z |",
    ].join("\n");
  const w = (id: string, date: string, gate: string) => `| ${id} | Item | Pending | ${date} | ${gate} | Re-check | SRC-LAW-01 |`;

  it("REQ-DOC-005: accepts a consistent watch-list fixture", () => {
    const rows = [
      w("W-01", "2027-01-15", "G2, G4"),
      w("W-02", "Monthly", "M-DPIA, G3"),
      w("W-03", "2027-06-01", "G2b"),
      w("W-04", "Every annual review", "Annual review"),
    ];
    expect(checkWatchList(watch(rows))).toEqual([]);
  });

  it("REQ-DOC-005: flags a watch row with no date, no gate, a duplicate ID or a gap (fixture)", () => {
    const rows = [
      w("W-01", "2027-01-15", "G2"),
      w("W-02", "", "G3"),
      w("W-03", "—", "G4"),
      w("W-03", "2027-03-01", "G5"),
      w("W-05", "2027-03-01", "before the RCT"),
      w("W-06", "2027-03-01", "G8"),
    ];
    expect(checkWatchList(watch(rows))).toEqual([
      'traceability-matrix §2.4 W-02: empty "Re-check on" cell',
      'traceability-matrix §2.4 W-03: empty "Re-check on" cell',
      "traceability-matrix §2.4 W-03: duplicate watch-list row ID",
      'traceability-matrix §2.4 W-05: "Before gate" cell "before the RCT" names no gate (G0…G7, G2b, M-DPIA) or annual review',
      'traceability-matrix §2.4 W-06: "Before gate" cell "G8" names no gate (G0…G7, G2b, M-DPIA) or annual review',
      "traceability-matrix §2.4: watch-list row W-04 is missing",
    ]);
  });

  it("REQ-DOC-005: a cut watch row keeps its ID and needs no date or gate (fixture)", () => {
    const cut = "| W-02 | Item | Cut 2026-12-11 (design simplification cut 5): no re-check | none | none | Re-check | SRC-LAW-01 |";
    expect(checkWatchList(watch([w("W-01", "2027-01-15", "G2"), cut, w("W-03", "2027-03-01", "G3")]))).toEqual([]);
    expect(checkWatchList(watch([w("W-01", "2027-01-15", "G2"), w("W-02", "none", "none")]))).toEqual([
      'traceability-matrix §2.4 W-02: "Before gate" cell "none" names no gate (G0…G7, G2b, M-DPIA) or annual review',
    ]);
  });

  it("REQ-DOC-005: flags a missing §2.4 section or a table without the Re-check on and Before gate columns (fixture)", () => {
    const msg = "traceability-matrix §2.4: no watch-list table with Re-check on and Before gate columns";
    expect(checkWatchList("### 2.3 Baseline\n\n| ID | x |\n|---|---|\n| W-01 | y |\n")).toEqual([msg]);
    const noGate = "### 2.4 Regulatory watch list\n\n| ID | Item | Re-check on | Action |\n|---|---|---|---|\n| W-01 | x | 2027-01-15 | y |\n";
    expect(checkWatchList(noGate)).toEqual([msg]);
    const tableAfter = `### 2.4 Regulatory watch list\n\nNo table here.\n\n### 2.5 Next\n\n${watch([w("W-01", "2027-01-15", "G2")]).split("\n").slice(2).join("\n")}`;
    expect(checkWatchList(tableAfter)).toEqual([msg]);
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
  const fixturePlan = "### WP01 — X\n\n- **Traces:** Implements: REQ-AAA-001…003. Contributes to: none.\n";
  const row = (id: string, src: string, rdr: string, wp: string, ver: string, status: string) =>
    `| ${id} | The system shall do X. | ${src} | ${rdr} | ${wp} | ${ver} | ${status} |`;

  it("REQ-DOC-001: accepts a consistent fixture and derives each row's status", () => {
    const m = [
      row("REQ-AAA-001", "SRC-APP-01", "RDR-02", "WP01", "T:tests/x.test.ts", "—"),
      row("REQ-AAA-002", "RC-01", "—", "WP01", "I:doc", "—"),
      row("REQ-AAA-003", "BL-01", "RDR-01", "WP01", "T:tests/none.test.ts", "—"),
      row("REQ-AAA-004", "RC-01", "—", "WP01", "I:doc", "withdrawn"),
    ].join("\n");
    const input = { matrix: m, rdrDoc: fixtureRdr, plan: fixturePlan, progress: "", fs: fakeFs };
    expect(checkMatrix(input)).toEqual([]);
    expect(Object.fromEntries(deriveAllReqStatuses(input))).toEqual({
      "REQ-AAA-001": { status: "implemented", holds: [] }, // RDR-02 approved; tests/x.test.ts proves it
      "REQ-AAA-002": { status: "planned", holds: [] }, // I:doc is not a path
      "REQ-AAA-003": { status: "planned", holds: ['RDR-01 is "proposed"'] }, // the test file is missing
      "REQ-AAA-004": { status: "withdrawn", holds: [] },
    });
  });

  it("REQ-DOC-001: flags every rule violation", () => {
    const m = [
      row("REQ-AAA-001", "nothing", "RDR-01", "WP01", "T:tests/y.test.ts", "—"), // r1 src; derives to planned, held by RDR-01
      row("REQ-AAA-002", "RC-01", "RDR-09", "WP01, WP02", "T:tests/missing.test.ts", "—"), // unknown RDR, 2 WPs
      row("REQ-AAA-002", "RC-01", "—", "WP01", "I:doc", "done"), // duplicate, status set by hand
      row("REQ-AAA-004", "RC-01", "—", "WP01", "I:doc", "implemented"), // status set by hand; not traced by WP01
    ].join("\n");
    const v = checkMatrix({ matrix: m, rdrDoc: fixtureRdr, plan: fixturePlan, progress: "", fs: fakeFs });
    const joined = v.join("\n");
    expect(joined).toContain("REQ-AAA-001: names no SRC-/RC-/BL-/Q- source");
    expect(joined).toContain("REQ-AAA-002: cites unknown RDR-09");
    expect(joined).toContain('REQ-AAA-002: WP cell must be exactly one WPnn, got "WP01, WP02"');
    expect(joined).toContain("REQ-AAA-002: duplicate requirement ID");
    expect(joined).toContain('REQ-AAA-002: Status cell "done" is set by hand; only "—", "withdrawn" or "n/a" are allowed (status is derived, traceability-matrix §1; OD-1)');
    expect(joined).toContain('REQ-AAA-004: Status cell "implemented" is set by hand; only "—", "withdrawn" or "n/a" are allowed');
    expect(joined).toContain("REQ-AAA-004: primary WP01 does not list it under **Traces:** Implements");
    // Missing evidence and unapproved RDRs hold the derived status instead of failing CI.
    expect(joined).not.toMatch(/is (?:implemented|verified) but/);
    const ctx = { rdrStatus: parseRdrStatuses(fixtureRdr), fs: fakeFs, evidence: [] };
    const [noTitle, proven] = parseReqRows(
      [row("REQ-AAA-001", "RC-01", "RDR-01", "WP01", "T:tests/y.test.ts", "—"), row("REQ-AAA-001", "RC-01", "RDR-01", "WP01", "T:tests/x.test.ts", "—")].join("\n"),
    );
    expect(deriveReqStatus(noTitle!, ctx)).toEqual({ status: "planned", holds: ['RDR-01 is "proposed"'] });
    expect(deriveReqStatus(proven!, ctx)).toEqual({ status: "in-progress", holds: ['RDR-01 is "proposed"'] });
    // Rule 2: every T: test file a row names must exist and prove the ID; one proving file is not enough.
    const [oneMissing, oneUnproven] = parseReqRows(
      [row("REQ-AAA-001", "RC-01", "RDR-02", "WP01", "T:tests/x.test.ts; T:tests/missing.test.ts", "—"), row("REQ-AAA-001", "RC-01", "RDR-02", "WP01", "T:tests/x.test.ts; T:tests/y.test.ts", "—")].join("\n"),
    );
    expect(deriveReqStatus(oneMissing!, ctx)).toEqual({ status: "in-progress", holds: [] });
    expect(deriveReqStatus(oneUnproven!, ctx)).toEqual({ status: "in-progress", holds: [] });
  });

  it("REQ-DOC-001: splits **Traces:** into Implements and Contributes to (and reads an old one-part line as Implements)", () => {
    const t = parseWpTraces(
      "### WP01 — X\n\n- **Traces:** Implements: REQ-AAA-001, -002; I-03. Contributes to: REQ-BBB-001…002. RDR-01 must be approved. Do not repeat: BL-01.\n\n### WP02 — Y\n\n- **Traces:** REQ-CCC-001.\n",
    );
    expect([...(t.get("WP01")?.implements ?? [])]).toEqual(["REQ-AAA-001", "REQ-AAA-002"]);
    expect([...(t.get("WP01")?.contributes ?? [])]).toEqual(["REQ-BBB-001", "REQ-BBB-002"]);
    expect([...(t.get("WP02")?.implements ?? [])]).toEqual(["REQ-CCC-001"]);
  });

  it("REQ-DOC-001: flags a primary WP listing its REQ only under Contributes, and a non-primary WP listing it under Implements", () => {
    const p =
      "### WP01 — X\n\n- **Traces:** Implements: REQ-AAA-001, -002. Contributes to: REQ-AAA-003, REQ-AAA-009.\n\n" +
      "### WP02 — Y\n\n- **Traces:** Implements: REQ-AAA-003, REQ-AAA-001. Contributes to: none.\n";
    const m = [
      row("REQ-AAA-001", "RC-01", "—", "WP01", "I:doc", "—"),
      row("REQ-AAA-002", "RC-01", "—", "WP01", "I:doc", "—"),
      row("REQ-AAA-003", "RC-01", "—", "WP01", "I:doc", "—"),
    ].join("\n");
    const v = checkMatrix({ matrix: m, rdrDoc: fixtureRdr, plan: p, progress: "", fs: fakeFs });
    expect(v).toEqual([
      "WP01: traces unknown REQ-AAA-009",
      "WP02: lists REQ-AAA-003 under Implements but its primary WP is WP01",
      "WP02: lists REQ-AAA-001 under Implements but its primary WP is WP01",
      "REQ-AAA-003: primary WP01 does not list it under **Traces:** Implements in implementation-plan §11",
    ]);
  });

  it("REQ-DOC-001 REQ-GOV-007: rule 7(a) — an ENR row with complete evidence derives to in-progress while rdr-01-status is none or MDSW and to implemented under preliminary-/final-not-MDSW; a GOV row is unaffected", () => {
    const f: FsAdapter = {
      exists: (rel) => rel === "tests/enr.test.ts" || rel === "tests/gov.test.ts",
      read: (rel) => (rel === "tests/enr.test.ts" ? 'it("REQ-ENR-001: x", () => {})' : 'it("REQ-GOV-001: x", () => {})'),
    };
    const p = "### WP01 — X\n\n- **Traces:** Implements: REQ-ENR-001; REQ-GOV-001. Contributes to: none.\n";
    const m = [
      row("REQ-ENR-001", "SRC-APP-01", "RDR-02", "WP01", "T:tests/enr.test.ts", "—"),
      row("REQ-GOV-001", "SRC-APP-01", "RDR-02", "WP01", "T:tests/gov.test.ts", "—"),
    ].join("\n");
    const base = { matrix: m, rdrDoc: fixtureRdr, plan: p, progress: "", fs: f };
    const derive = (rdr01Status: string) => deriveAllReqStatuses({ ...base, rdr01Status });
    expect(derive("none").get("REQ-ENR-001")).toEqual({ status: "in-progress", holds: ['rdr-01-status is "none"'] });
    expect(derive("none").get("REQ-GOV-001")).toEqual({ status: "implemented", holds: [] });
    expect(derive("MDSW").get("REQ-ENR-001")).toEqual({ status: "in-progress", holds: ['rdr-01-status is "MDSW"'] });
    expect(derive("preliminary-not-MDSW").get("REQ-ENR-001")).toEqual({ status: "implemented", holds: [] });
    expect(derive("final-not-MDSW").get("REQ-ENR-001")).toEqual({ status: "implemented", holds: [] });
    // The hold never fails CI; without testFiles, rule 7(b) is off.
    expect(checkMatrix({ ...base, rdr01Status: "none" })).toEqual([]);
  });

  it("REQ-DOC-001 REQ-GOV-007: rule 7(b) — a study-feature test carrying an ENR ID (primary WP not WP00) fails CI while rdr-01-status is none or MDSW; the same ID in tests/docs/ or in a file a WP00 row names does not, nor does the ID of an RDR-01-area REQ whose primary WP is WP00", () => {
    const files: Record<string, string> = {
      "tests/study/enr.test.ts": 'it("REQ-ENR-001 REQ-INT-008: x", () => {})',
      "tests/docs/guard.test.ts": 'it("REQ-DOC-001 REQ-ENR-001: x", () => {})',
      "tests/study/boundary-invariants.test.ts": 'it("REQ-MDR-001 REQ-ENR-001: x", () => {})',
    };
    const f: FsAdapter = { exists: (rel) => rel in files, read: (rel) => files[rel] ?? "" };
    const p =
      "### WP00 — G\n\n- **Traces:** Implements: REQ-MDR-001; REQ-INT-008. Contributes to: none.\n\n" +
      "### WP08 — X\n\n- **Traces:** Implements: REQ-ENR-001. Contributes to: none.\n";
    const m = [
      row("REQ-MDR-001", "RC-01", "—", "WP00", "T:tests/study/boundary-invariants.test.ts", "—"),
      row("REQ-ENR-001", "SRC-APP-01", "RDR-02", "WP08", "T:tests/study/enr.test.ts", "—"),
      row("REQ-INT-008", "RC-01", "—", "WP00", "T:tests/docs/terminology-lint.test.ts", "—"),
    ].join("\n");
    const base = { matrix: m, rdrDoc: fixtureRdr, plan: p, progress: "", fs: f, testFiles: Object.keys(files) };
    expect(checkMatrix({ ...base, rdr01Status: "none" })).toEqual([
      'REQ-ENR-001: a study-feature test (tests/study/enr.test.ts) carries the ID while rdr-01-status is "none" (RDR-01 stop condition; G1)',
    ]);
    expect(checkMatrix({ ...base, rdr01Status: "MDSW" })).toEqual([
      'REQ-ENR-001: a study-feature test (tests/study/enr.test.ts) carries the ID while rdr-01-status is "MDSW" (RDR-01 stop condition; G1)',
    ]);
    expect(checkMatrix({ ...base, rdr01Status: "preliminary-not-MDSW" })).toEqual([]);
  });

  it("REQ-DOC-001: rule 8 — a row without a T: test file derives to implemented only with an existing I:/D: repository path", () => {
    const f: FsAdapter = { exists: (rel) => rel === "docs/present.md" || rel === ".github/tpl.md", read: () => "" };
    const p = "### WP01 — X\n\n- **Traces:** Implements: REQ-AAA-001…006. Contributes to: none.\n";
    const m = [
      row("REQ-AAA-001", "RC-01", "—", "WP01", "I:docs/missing.md", "—"),
      row("REQ-AAA-002", "RC-01", "—", "WP01", "D:UAT walkthrough", "—"),
      row("REQ-AAA-003", "RC-01", "—", "WP01", "I:docs/present.md", "—"),
      row("REQ-AAA-004", "RC-01", "—", "WP01", "I:docs/missing.md; I:.github/tpl.md", "—"),
      row("REQ-AAA-005", "RC-01", "—", "WP01", "T:CI audit job", "—"),
      row("REQ-AAA-006", "RC-01", "—", "WP01", "T:CI audit job; I:docs/present.md", "—"),
    ].join("\n");
    const input = { matrix: m, rdrDoc: fixtureRdr, plan: p, progress: "", fs: f };
    expect(checkMatrix(input)).toEqual([]);
    const derived = deriveAllReqStatuses(input);
    expect([...derived].map(([id, d]) => `${id} ${d.status}`)).toEqual([
      "REQ-AAA-001 planned",
      "REQ-AAA-002 planned",
      "REQ-AAA-003 implemented",
      "REQ-AAA-004 implemented",
      "REQ-AAA-005 planned", // a T: entry that names no test file is not evidence
      "REQ-AAA-006 implemented", // ... and the row is judged by rule 8
    ]);
  });

  it("REQ-DOC-001: rule 3 — a row derives to verified only with a dated row in the progress.md Verification evidence table", () => {
    const m = row("REQ-AAA-001", "SRC-APP-01", "RDR-02", "WP01", "T:tests/x.test.ts", "—");
    const p = "### WP01 — X\n\n- **Traces:** Implements: REQ-AAA-001. Contributes to: none.\n";
    const run = (progress: string) => deriveAllReqStatuses({ matrix: m, rdrDoc: fixtureRdr, plan: p, progress, fs: fakeFs }).get("REQ-AAA-001")?.status;
    const table = "## Verification evidence\n\n| REQ | Evidence ref | Checked by | Date | Result |\n|---|---|---|---|---|\n";
    expect(run(`${table}| REQ-AAA-001 | UAT-01 | A. Person | 2027-05-01 | verified |\n\n## Log\n`)).toBe("verified");
    expect(run(`## Log\n\n- 2027-05-01 REQ-AAA-001 verified by A. Person\n\n${table}`)).toBe("implemented");
    expect(run(`${table}| REQ-AAA-001 | UAT-01 | A. Person | — | verified |\n`)).toBe("implemented");
    expect(checkMatrix({ matrix: m, rdrDoc: fixtureRdr, plan: p, progress: "", fs: fakeFs })).toEqual([]);
  });

  it("REQ-DOC-001: rule 6 — flags an uncited SRC-APP row and honours out of scope, PEND and the no-digit lookahead", () => {
    const m = [
      "### 2.1 Study sources",
      "",
      "| ID | Source | Locator | Coverage | Status |",
      "|---|---|---|---|---|",
      "| SRC-APP-01 | a | p.1 | REQ-AAA-001 | INT |",
      "| SRC-APP-02 | b | p.1 | plan §5 | INT |",
      "| SRC-APP-03 | c | p.1 | out of scope: budget figure only; owner PI | INT |",
      "| SRC-APP-04 | d | p.1 | plan §6 | INT |",
      "| SRC-APP-05 | e | p.1 | PEND | PEND |",
      "| SRC-APP-10 | g | p.3 | RDR-01 | INT |",
      "| SRC-APP-12 | h | p.4 | REQ-AAA-001 | INT |",
      "| SRC-FLOW-01 | f | 1 page | ADR | INT |",
      "",
      "### 2.2 Legal",
      "",
      "| ID | Source | Provisions | Status |",
      "|---|---|---|---|",
      "| SRC-LAW-01 | x | y | EXT |",
      "",
      row("REQ-AAA-001", "SRC-APP-01, SRC-APP-123", "—", "WP01", "I:doc", "planned"),
    ].join("\n");
    const v = checkSrcCoverage({
      matrix: m,
      rdrDoc: "## RDR-01 — A\n\n**Sources:** SRC-APP-10\n",
      plan: "## 5. Mapping\n\n| Element (SRC-APP-02) | x |\n\n## 6. Gates\n\nSRC-APP-04 is cited outside §5.\n",
      adr: "Context: SRC-FLOW-01.",
    });
    expect(v).toEqual([
      'SRC-APP-04: cited by no REQ row, RDR, plan §5 row or the ADR, and its Coverage cell does not start with "out of scope:"',
      'SRC-APP-12: cited by no REQ row, RDR, plan §5 row or the ADR, and its Coverage cell does not start with "out of scope:"',
    ]);
  });

  it("REQ-DOC-001: WP structure — flags a WP without Goal, Acceptance or a two-part Traces line", () => {
    const good =
      "### WP01 — X\n\n- **Goal:** g.\n- **Depends on:** none.\n- **Traces:** Implements: REQ-AAA-001. Contributes to: none.\n\n**Acceptance:** a.\n\n";
    const bad = "### WP02 — Y\n\n- **Depends on:** WP01.\n- **Traces:** REQ-AAA-002.\n\n## 12. Verification\n\n**Acceptance:** not in WP02.\n";
    expect(checkWpStructure(good)).toEqual([]);
    expect(checkWpStructure(good + bad)).toEqual([
      "WP02: no **Goal:**",
      'WP02: **Traces:** line lacks "Implements:" or "Contributes to:"',
      "WP02: no **Acceptance**",
    ]);
  });

  it("REQ-DOC-001 REQ-SCH-005: flags retired outbox-state terms", () => {
    const text = "The row moves to failed_unknown.\nmissed_window rows\nnotAfter is set\nrows in pending and sending\nstate `sent`\nrows in `claimed`\nlease_until is set";
    expect(checkOutboxVocabulary("plan.md", text)).toEqual([
      'plan.md:1: uses retired outbox term "failed_unknown" (see plan §8.4)',
      'plan.md:2: uses retired outbox term "missed_window" (see plan §8.4)',
      'plan.md:3: uses retired outbox term "notAfter" (see plan §8.4)',
      'plan.md:4: uses retired outbox term "pending and sending" (see plan §8.4)',
      'plan.md:6: uses retired outbox term "`claimed`" (see plan §8.4)',
      'plan.md:7: uses retired outbox term "lease_until" (see plan §8.4)',
    ]);
  });

  it("REQ-DOC-001: flags a Q ID with a letter suffix", () => {
    const defined = { rdr: new Set<string>(), q: new Set(["Q-07", "Q-17"]), bl: new Set<string>(), rc: new Set<string>(), src: new Set<string>(), req: new Set<string>() };
    expect(checkIdsExist("plan.md", "PI decision Q-07a; storage criteria Q-17(a).", defined)).toEqual([
      "plan.md: Q-07a — Q IDs take no letter suffix; use Q-nn(a)",
    ]);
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
