import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  checkDbrCitations,
  checkDbrRegister,
  checkReqDbrGate,
  ownerDirections,
  parseDbrEntries,
  type DbrContext,
} from "../lib/basis.ts";
import { listMarkdown } from "../lib/docs.ts";
import {
  checkIdsExist,
  containsWording,
  parseRdrStatuses,
  parseReqRows,
  rdrSections,
  readRepoFile,
  repoRoot,
  tableIds,
} from "../lib/trace.ts";

/**
 * REQ-DOC-010: questions about what a rule requires that the design settles
 * by existing practice, a robust design, the stricter reading (owner
 * direction 2026-12-10) or a lenient practice put to the controller are
 * recorded so that a later inquiry can be answered
 * (docs/regulatory/design-basis-method.md; docs/regulatory/design-basis-register.md).
 */
const METHOD = "docs/regulatory/design-basis-method.md";
const REGISTER = "docs/regulatory/design-basis-register.md";

/** The owner's directions, verbatim as given on 2026-12-10. */
const DIRECTIONS = [
  "Remember this is a small project with a limited budget, some corners might have to be cut, needless debate of regulations need to be avoided. Perhaps answers can be found by looking at what is being done already.",
  "If there is a question that is difficult to answer but design implications are minor in scope (such as archiving an extra field from material that is already being archived), then perhaps we should solve that question via design and not legal advice or similar. Meaning we should always, in these instances, default to the stricter interpretation of the relevant regulatory framework.",
  "All these considerations: leaning on practice and defaulting to stricter if implication small, should be documented, so that any inquiry post design can be adequately answered.",
];

function jfIds(): Set<string> {
  const doc = readRepoFile("docs/governance/frågor-till-juridisk-bedömning.md");
  return new Set([...doc.matchAll(/^### (JF-\d\d) —/gm)].map((m) => m[1] as string));
}

function realCtx(): DbrContext {
  const matrix = readRepoFile("docs/traceability-matrix.md");
  const reqRows = new Map<string, string>();
  for (const line of matrix.split("\n")) {
    const m = /^\| (REQ-[A-Z]{3}-\d{3}) \|/.exec(line);
    if (m) reqRows.set(m[1] as string, line);
  }
  return {
    progress: readRepoFile("docs/progress.md"),
    jfIds: jfIds(),
    exists: (rel) => fs.existsSync(path.join(repoRoot, rel)),
    reqRows,
    rdrBodies: new Map(rdrSections(readRepoFile("docs/regulatory-decision-records.md")).map((s) => [s.id, s.body])),
  };
}

describe("REQ-DOC-010: the design basis is recorded so that a later inquiry can be answered", () => {
  it("REQ-DOC-010: the register parses, every entry is complete and the index matches the entries", () => {
    expect(checkDbrRegister(readRepoFile(REGISTER), realCtx())).toEqual([]);
  });

  it("REQ-DOC-010: every DBR cited in the plan set exists, is well formed and is listed one by one", () => {
    const ids = new Set(parseDbrEntries(readRepoFile(REGISTER)).entries.map((e) => e.id));
    const docs = [
      "docs/implementation-plan.md",
      "docs/traceability-matrix.md",
      "docs/regulatory-decision-records.md",
      "docs/claude-code-playbook.md",
      "docs/intended-purpose-statement.md",
      "docs/progress.md",
      "docs/README.md",
      METHOD,
      REGISTER,
      "CLAUDE.md",
      ...listMarkdown(repoRoot, "docs/governance"),
      ...listMarkdown(repoRoot, "docs/changes"),
    ];
    expect(docs.flatMap((d) => checkDbrCitations(d, readRepoFile(d), ids))).toEqual([]);
  });

  it("REQ-DOC-010: no REQ row is implemented or verified on an unconfirmed design-basis entry", () => {
    expect(checkReqDbrGate(readRepoFile("docs/traceability-matrix.md"), readRepoFile(REGISTER))).toEqual([]);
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

  it("REQ-DOC-010: the owner's three directions stand verbatim in progress.md and in the method", () => {
    const progress = readRepoFile("docs/progress.md");
    const method = readRepoFile(METHOD);
    for (const d of DIRECTIONS) {
      expect(containsWording(progress, d), `progress.md lacks: ${d.slice(0, 60)}…`).toBe(true);
      expect(containsWording(method, d), `method lacks: ${d.slice(0, 60)}…`).toBe(true);
    }
  });

  it("REQ-DOC-010: the method states the five criteria, the decision order, the confirming roles and the production gate", () => {
    const method = readRepoFile(METHOD);
    const required = [
      "**Interpretive.**",
      "**One stricter reading satisfies every framework involved.**",
      "**The design change is minor.**",
      "**Reversible.**",
      "**Recorded.**",
      "1. Settled",
      "2. Practice, no less strict",
      "3. Stricter reading",
      "4. Robust design",
      "5. Practice, lenient",
      "6. Ask",
      "The DPO is consulted and never confirms",
      "**Production gate.**",
      "Silence is not recorded as confirmation.",
    ];
    for (const s of required) expect(method.includes(s), `method lacks ${s}`).toBe(true);
    expect(method.includes("about 3 person-days"), "method lacks the 3 person-day threshold that basis.ts enforces").toBe(true);
  });
});

// ---------------------------------------------------------------------------
// Fixtures: the checks catch incomplete or untraceable entries.
// ---------------------------------------------------------------------------

const PROGRESS = [
  "## Issues / decisions",
  "",
  "- 2027-01-20 — **Owner direction (design basis).** Adopts DBR-001 and DBR-002.",
  "  Continuation line.",
  "- 2027-01-25 — **Owner direction (design basis).** Withdraws DBR-005: no longer needed.",
  "- 2027-01-21 — Log: DBR-003 drafted as proposed.",
].join("\n");

const ctx: DbrContext = {
  progress: PROGRESS,
  jfIds: new Set(["JF-07"]),
  exists: (rel) => rel === "docs/evidence/primary-sources/x.txt" || rel === "docs/evidence/2026-12-10-design-simplification-analysis/",
  reqRows: new Map([
    ["REQ-DAT-016", "| REQ-DAT-016 | Keep the consent date (DBR-001, DBR-002, DBR-003, DBR-005) | … |"],
    ["REQ-DAT-015", "| REQ-DAT-015 | Retention map | … |"],
  ]),
  rdrBodies: new Map([["RDR-18", "Archive handover. DBR-001, DBR-002, DBR-003, DBR-005."]]),
};

const BASE: Record<string, string> = {
  Status: "proposed",
  Basis: "stricter-reading",
  Question: "Do the archive rules require the consent date in the package? (JF-07 c)",
  Frameworks: "Arkivlagen; GDPR Art. 5(1)(c) (SRC-LAW-02, EXT)",
  Readings: "Not required; required",
  Adopted: "Include it",
  "Why no further answer was sought": "All five criteria hold; the route not taken, a legal opinion, would cost about 10 000 kr",
  Criteria: "1 interpretive: yes, archive scope; 2 one stricter reading: yes, already archived elsewhere; 3 minor: yes, 0.5 PD; 4 reversible: yes, until delivery; 5 recorded: this entry",
  Evidence: 'evidence/primary-sources/x.txt: "consent records are kept"; checked by Claude Code, on 2026-12-10',
  Design: "REQ-DAT-016; RDR-18",
  "Change control": "n/a (before G2, no tripwire)",
  Cost: "0.5 PD one-off",
  "Risk if wrong": "One extra column; drop it before delivery",
  "Revisit if": "The archive answers",
  "Controller visibility": "G0 pack PU-13 and §8",
  "Confirmation needed from": "arkivansvarig",
  "Adopted by": "—",
  "Confirmed by": "—",
  Analysis: "evidence/2026-12-10-design-simplification-analysis/",
  History: "2026-12-10 proposed",
};

const TITLE = "Keep the consent date in the archive export";

function entry(id: string, over: Record<string, string> = {}, heading?: string): string {
  const f = { ...BASE, ...over };
  const rows = Object.entries(f)
    .filter(([, val]) => val !== "__drop__")
    .map(([k, val]) => `| ${k} | ${val} |`)
    .join("\n");
  return `${heading ?? `### ${id} — ${TITLE}`}\n\n| Field | Content |\n|---|---|\n${rows}\n`;
}

function idx(id: string, over: { basis?: string | undefined; status?: string | undefined; title?: string | undefined } = {}): string {
  return `| ${id} | ${over.title ?? TITLE} | ${over.basis ?? "stricter-reading"} | ${over.status ?? "proposed"} | JF-07 c |`;
}

function register(entries: string[], index: string[], tail = ""): string {
  return [
    "# R",
    "",
    "## Index",
    "",
    "| DBR | Title | Basis | Status | Plan items |",
    "|---|---|---|---|---|",
    ...index,
    "",
    "## Entries",
    "",
    entries.join("\n"),
    "## Entry template",
    "",
    "```markdown",
    "### DBR-nnn — <short title>",
    "",
    "| Field | Content |",
    "|---|---|",
    "| Status | proposed |",
    "| Readings | The plausible readings, from lenient to strict |",
    "```",
    "",
    "## History",
    "",
    tail,
  ].join("\n");
}

const ok = (id = "DBR-001", over: Record<string, string> = {}, ix: Parameters<typeof idx>[1] = {}) =>
  register([entry(id, over)], [idx(id, { status: over.Status, ...ix })]);

describe("REQ-DOC-010: the register checks catch untraceable entries (fixtures)", () => {
  it("REQ-DOC-010: accepts a complete proposed stricter-reading entry, <br> and autolinks, and ignores the fenced template", () => {
    expect(checkDbrRegister(ok(), ctx)).toEqual([]);
    expect(checkDbrRegister(ok("DBR-001", { Readings: "Not required<br>required", Analysis: "<https://example.org/a> retrieved 2026-12-10" }), ctx)).toEqual([]);
  });

  it("REQ-DOC-010: flags a missing, empty or unknown field, an unescaped pipe and template text left in place", () => {
    const r = ok("DBR-001", { Cost: "__drop__", "Revisit if": "", Extra: "x", Readings: "The plausible readings, from lenient to strict" });
    expect(checkDbrRegister(r, ctx)).toEqual([
      'DBR-001: missing field "Cost"',
      'DBR-001: field "Revisit if" is empty',
      'DBR-001: unknown field "Extra"',
      'DBR-001: field "Readings" is the template text',
      "DBR-001: stricter-reading entry states no cost in person-days (PD)",
    ]);
    const pipe = register([entry("DBR-001").replace("| Readings | Not required; required |", "| Readings | A | B |")], [idx("DBR-001")]);
    expect(checkDbrRegister(pipe, ctx)).toEqual(['DBR-001: field "Readings" has an unescaped pipe (write \\|)']);
  });

  it("REQ-DOC-010: flags an unknown status and basis (relaxed is gone) and a placeholder left from the template", () => {
    const r = ok("DBR-001", { Status: "relaxed", Basis: "lawyer", History: "YYYY-MM-DD proposed" }, { basis: "lawyer" });
    expect(checkDbrRegister(r, ctx)).toEqual([
      'DBR-001: field "History" still holds a template placeholder',
      'DBR-001: unknown status "relaxed"',
      'DBR-001: unknown basis "lawyer"',
    ]);
  });

  it("REQ-DOC-010: a stricter-reading entry answers all five criteria with yes and stays within the threshold", () => {
    const missing = ok("DBR-001", { Criteria: "1 interpretive: yes; 2 one stricter reading: yes; 4 reversible: yes; 5 recorded: this entry" });
    expect(checkDbrRegister(missing, ctx)).toEqual(['DBR-001: stricter-reading entry does not answer criterion 3 (minor) with "yes"']);
    const no = ok("DBR-001", { Criteria: "1. Interpretive: yes; 2. One stricter reading: yes; 3. Minor: no (8 PD); 4. Reversible: yes; 5. Recorded: this entry" });
    expect(checkDbrRegister(no, ctx)).toEqual(['DBR-001: stricter-reading entry does not answer criterion 3 (minor) with "yes"']);
    const empty = ok("DBR-001", { Criteria: "1 interpretive: ; 2 one stricter reading: yes; 3 minor: yes; 4 reversible: yes; 5 recorded: this entry" });
    expect(checkDbrRegister(empty, ctx)).toEqual(['DBR-001: stricter-reading entry does not answer criterion 1 (interpretive) with "yes"']);
    expect(checkDbrRegister(ok("DBR-001", { Cost: "12 PD one-off" }), ctx)).toEqual([
      "DBR-001: stricter-reading cost 12 PD is above the 3 PD threshold (use robust-design)",
    ]);
  });

  it("REQ-DOC-010: evidence names an existing file or a dated URL, quotes the source, names the checker, and practice carries a strength label", () => {
    expect(checkDbrRegister(ok("DBR-001", { Evidence: "common knowledge" }), ctx)).toEqual([
      "DBR-001: Evidence names no file under evidence/ and no URL",
      "DBR-001: Evidence quotes no source text",
      "DBR-001: Evidence does not say who checked it",
    ]);
    expect(checkDbrRegister(ok("DBR-001", { Evidence: 'evidence/missing.pdf: "x"; checked by A, on 2026-12-10' }), ctx)).toEqual([
      "DBR-001: Evidence file docs/evidence/missing.pdf does not exist",
    ]);
    expect(checkDbrRegister(ok("DBR-001", { Evidence: 'https://example.org/page "quote"; checked by A' }), ctx)).toEqual([
      "DBR-001: Evidence cites a URL without a retrieval date",
    ]);
    const practice = ok("DBR-001", { Basis: "practice", Criteria: "n/a", "Why no further answer was sought": "Everybody does this" }, { basis: "practice" });
    expect(checkDbrRegister(practice, ctx)).toEqual(["DBR-001: practice entry gives no strength label (strong, moderate or weak)"]);
  });

  it("REQ-DOC-010: adoption needs a dated owner direction in progress.md that names the entry", () => {
    const adopted = { Status: "adopted", "Adopted by": "owner, progress.md 2027-01-20" };
    expect(checkDbrRegister(ok("DBR-001", adopted), ctx)).toEqual([]);
    expect(checkDbrRegister(ok("DBR-001", { Status: "adopted", "Adopted by": "not the owner; Claude Code, progress.md 2027-01-20" }), ctx)).toEqual([
      'DBR-001: status "adopted" needs "Adopted by" exactly "owner, progress.md YYYY-MM-DD" with a valid date',
    ]);
    // DBR-003 appears only in a log line, not in an owner direction.
    expect(checkDbrRegister(ok("DBR-003", { Status: "adopted", "Adopted by": "owner, progress.md 2027-01-21" }), ctx)).toEqual([
      "DBR-003: progress.md has no owner direction dated 2027-01-21 that names DBR-003",
    ]);
    // The direction of 2027-01-20 names DBR-001, not DBR-0010; a wrong date never matches.
    expect(checkDbrRegister(ok("DBR-001", { Status: "adopted", "Adopted by": "owner, progress.md 2027-13-45" }), ctx)).toEqual([
      'DBR-001: status "adopted" needs "Adopted by" exactly "owner, progress.md YYYY-MM-DD" with a valid date',
    ]);
    expect(checkDbrRegister(ok("DBR-001", { "Adopted by": "owner, progress.md 2027-01-20" }), ctx)).toEqual([
      'DBR-001: a proposed entry has "Adopted by" "—"',
    ]);
    expect(ownerDirections(PROGRESS).map((d) => d.date)).toEqual(["2027-01-20", "2027-01-25"]);
  });

  it("REQ-DOC-010: confirmation names a controller-side human — never the DPO, the owner, the operator or Claude", () => {
    const base = { Status: "confirmed", "Adopted by": "owner, progress.md 2027-01-20" };
    expect(checkDbrRegister(ok("DBR-001", { ...base, "Confirmed by": "Anna Andersson, behörig företrädare (PUA), beslut Dnr 1/2027, 2027-02-01" }), ctx)).toEqual([]);
    const err = [
      'DBR-001: "Confirmed by" must be "name, role, document reference, YYYY-MM-DD" naming a controller-side human (authorised representative, arkivansvarig, registrator or PI; never the DPO, the owner, the operator or Claude)',
    ];
    for (const bad of [
      "Anna Andersson, DPO, letter Dnr 1/2027, 2027-02-01",
      "Claude Code, script, n/a, 2027-02-01",
      "Owner, owner, progress.md, 2027-02-01",
      "Bo Ek, platform operator, mail, 2027-02-01",
      "PI, PI, —, 2027-02-01",
      "Anna Andersson, arkivansvarig, beslut 4/2027, 2027-02-30",
    ]) {
      expect(checkDbrRegister(ok("DBR-001", { ...base, "Confirmed by": bad }), ctx), bad).toEqual(err);
    }
    expect(checkDbrRegister(ok("DBR-001", { "Confirmed by": "Anna Andersson, arkivansvarig, beslut 4/2027, 2027-02-01" }), ctx)).toEqual([
      'DBR-001: "Confirmed by" stays "—" until the status is confirmed',
    ]);
    expect(checkDbrRegister(ok("DBR-001", { "Confirmation needed from": "the DPO" }), ctx)).toEqual([
      'DBR-001: "Confirmation needed from" must name controller-side roles (authorised representative, arkivansvarig, registrator, PI), never the DPO',
    ]);
  });

  it("REQ-DOC-010: lifecycle — superseding a proposal needs no adoption, withdrawal needs a reason and the owner, a confirmed entry is never withdrawn, cycles fail", () => {
    const two = register(
      [entry("DBR-001", { Status: "superseded by DBR-002" }), entry("DBR-002", {}, `### DBR-002 — ${TITLE}`)],
      [idx("DBR-001", { status: "superseded by DBR-002" }), idx("DBR-002")],
    );
    expect(checkDbrRegister(two, ctx)).toEqual([]);
    expect(checkDbrRegister(ok("DBR-005", { Status: "withdrawn" }), ctx)).toEqual(["DBR-005: withdrawn without a reason in History"]);
    expect(checkDbrRegister(ok("DBR-005", { Status: "withdrawn", "Adopted by": "owner, progress.md 2027-01-20", History: "2027-01-25 withdrawn: no longer needed" }), ctx)).toEqual([
      "DBR-005: progress.md has no owner direction dated 2027-01-20 that names DBR-005",
    ]);
    expect(
      checkDbrRegister(ok("DBR-001", { Status: "withdrawn", History: "withdrawn: replaced", "Confirmed by": "Anna Andersson, arkivansvarig, beslut 4/2027, 2027-02-01" }), ctx),
    ).toEqual(["DBR-001: a confirmed entry is never withdrawn, only superseded"]);
    const cycle = register(
      [entry("DBR-001", { Status: "superseded by DBR-002" }), entry("DBR-002", { Status: "superseded by DBR-001" }, `### DBR-002 — ${TITLE}`)],
      [idx("DBR-001", { status: "superseded by DBR-002" }), idx("DBR-002", { status: "superseded by DBR-001" })],
    );
    expect(checkDbrRegister(cycle, ctx)).toEqual(["DBR-001: supersession cycle", "DBR-002: supersession cycle"]);
    expect(checkDbrRegister(ok("DBR-001", { Status: "superseded by DBR-009" }), ctx)).toEqual(["DBR-001: superseded by unknown DBR-009"]);
  });

  it("REQ-DOC-010: REQ rows and RDRs named in Design cite the entry back", () => {
    expect(checkDbrRegister(ok("DBR-001", { Design: "REQ-DAT-015; RDR-18" }), ctx)).toEqual(["DBR-001: REQ-DAT-015 does not cite DBR-001 back"]);
    expect(checkDbrRegister(ok("DBR-004", { Design: "RDR-18" }), ctx)).toEqual(["DBR-004: RDR-18 does not cite DBR-004 back"]);
  });

  it("REQ-DOC-010: flags headings outside ## Entries or malformed, duplicates, bad JF references and index mismatches", () => {
    const outside = register([entry("DBR-001")], [idx("DBR-001")], "#### DBR-004 — stray\n");
    expect(checkDbrRegister(outside, ctx)).toEqual(['line 49: DBR heading outside ## Entries "#### DBR-004 — stray"']);
    const malformed = register(["###DBR-001 — x\n", "### DBR-1 — bad\n", entry("DBR-001", { Question: "JF-99 a; JF-07c" }), entry("DBR-001")], [idx("DBR-001")]);
    const v = checkDbrRegister(malformed, ctx);
    expect(v).toContain('line 11: malformed entry heading "###DBR-001 — x" (use "### DBR-nnn — title")');
    expect(v).toContain('line 13: malformed entry heading "### DBR-1 — bad" (use "### DBR-nnn — title")');
    expect(v).toContain("DBR-001: duplicate entry");
    expect(v).toContain('DBR-001: malformed JF reference "JF-07c" (write JF-nn x)');
    expect(v).toContain("DBR-001: cites undefined JF-99");
    const index = register([entry("DBR-001")], ["| DBR-001 | Another title | stricter-reading | proposed | — |", "| DBR-003 | t | practice |"]);
    expect(checkDbrRegister(index, ctx)).toEqual([
      "index: DBR-003 row has 3 cells, not 5",
      "index: DBR-001 title differs from the entry",
      "index: DBR-003 has no entry",
    ]);
  });

  it("REQ-DOC-010: citations of DBR IDs are defined, well formed and not ranges; REQ rows wait for confirmation", () => {
    expect(checkDbrCitations("plan.md", "see DBR-004, DBR-001, DBR-1, DBR-0012 and DBR-001…004", new Set(["DBR-001"]))).toEqual([
      "plan.md: cites undefined DBR-004",
      'plan.md: malformed DBR ID "DBR-1" (use DBR-nnn)',
      'plan.md: malformed DBR ID "DBR-0012" (use DBR-nnn)',
      'plan.md: DBR range "DBR-001…004" (list each ID)',
    ]);
    const matrix = "| REQ-DAT-016 | Keep the consent date (DBR-001) | SRC-LAW-05 | — | WP16 | T:x | implemented |\n| REQ-DAT-017 | x (DBR-001) | SRC-LAW-05 | — | WP16 | T:x | planned |";
    expect(checkReqDbrGate(matrix, ok())).toEqual(["REQ-DAT-016: is implemented but DBR-001 is not confirmed (design-basis-method §7)"]);
    const confirmed = ok("DBR-001", { Status: "confirmed", "Adopted by": "owner, progress.md 2027-01-20", "Confirmed by": "Anna Andersson, arkivansvarig, beslut 4/2027, 2027-02-01" });
    expect(checkReqDbrGate(matrix, confirmed)).toEqual([]);
  });
});
