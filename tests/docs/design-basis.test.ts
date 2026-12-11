import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  checkDbrCitations,
  checkDbrRegister,
  checkReqDbrGate,
  checkVersionHistory,
  clauseIds,
  dbrHolds,
  ownerDirections,
  parseDbrEntries,
  splitCells,
  stripFences,
  type DbrContext,
} from "../lib/basis.ts";
import { listMarkdown } from "../lib/docs.ts";
import {
  checkIdsExist,
  containsWording,
  deriveAllReqStatuses,
  parseRdrStatuses,
  parseReqRows,
  rdrSections,
  readRepoFile,
  realFs,
  repoRoot,
  tableIds,
  type FsAdapter,
} from "../lib/trace.ts";

/**
 * REQ-DOC-010: questions about what a rule requires that the design proposes
 * to settle by existing practice, a robust design, the stricter reading
 * (owner direction 2026-12-10) or a lenient practice put to the controller are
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

function rowsById(text: string, re: RegExp): Map<string, string> {
  const out = new Map<string, string>();
  for (const line of text.split("\n")) {
    const m = re.exec(line);
    if (m) out.set(m[1] as string, line);
  }
  return out;
}

function realCtx(): DbrContext {
  const g0 = readRepoFile("docs/governance/g0-beslutsunderlag.md");
  const qAnswerers = new Map<string, string>();
  for (const line of g0.split("\n")) {
    const m = /^\| (Q-\d\d) \|/.exec(line);
    if (m) qAnswerers.set(m[1] as string, splitCells(line)[4] ?? "");
  }
  return {
    progress: readRepoFile("docs/progress.md"),
    jfIds: jfIds(),
    isFile: (rel) => {
      try {
        return fs.statSync(path.join(repoRoot, rel)).isFile();
      } catch {
        return false;
      }
    },
    sha256: (rel) => crypto.createHash("sha256").update(fs.readFileSync(path.join(repoRoot, rel))).digest("hex"),
    reqRows: rowsById(readRepoFile("docs/traceability-matrix.md"), /^\| (REQ-[A-Z]{3}-\d{3}) \|/),
    rdrBodies: new Map(rdrSections(readRepoFile("docs/regulatory-decision-records.md")).map((s) => [s.id, s.body])),
    qRows: rowsById(readRepoFile("docs/implementation-plan.md"), /^\| (Q-\d\d) \|/),
    qAnswerers,
  };
}

describe("REQ-DOC-010: the design basis is recorded so that a later inquiry can be answered", () => {
  it("REQ-DOC-010: the register parses, every entry is complete, and the index and delivery table are well formed", () => {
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
      ".github/pull_request_template.md",
      ...listMarkdown(repoRoot, "docs/governance"),
      ...listMarkdown(repoRoot, "docs/changes"),
    ];
    expect(docs.flatMap((d) => checkDbrCitations(d, readRepoFile(d), ids))).toEqual([]);
  });

  it("REQ-DOC-010: no REQ row derives to implemented or verified on an unconfirmed design-basis entry (OD-1)", () => {
    const matrix = readRepoFile("docs/traceability-matrix.md");
    const register = readRepoFile(REGISTER);
    const holds = dbrHolds(matrix, register);
    const derived = deriveAllReqStatuses({
      matrix,
      rdrDoc: readRepoFile("docs/regulatory-decision-records.md"),
      plan: readRepoFile("docs/implementation-plan.md"),
      progress: readRepoFile("docs/progress.md"),
      fs: realFs,
      rdr01Status: (JSON.parse(readRepoFile("docs/regulatory/rdr-01-status.json")) as { status: string }).status,
      dbrUnconfirmed: (id) => holds.get(id) ?? [],
    });
    expect(checkReqDbrGate(matrix, register, derived)).toEqual([]);
  });

  it("REQ-DOC-010: the method and the register cite only defined, well-formed REQ, RDR, Q, RC, BL, SRC and JF IDs", () => {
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
      const text = stripFences(readRepoFile(d));
      const jfMissing = [...new Set(text.match(/\bJF-\d\d\b/g) ?? [])].filter((id) => !jf.has(id)).map((id) => `${d}: cites undefined ${id}`);
      const jfBad = [...new Set(text.match(/\bJF-(?:\d\d[a-z]+\b|\d(?!\d)|\d{3,})/g) ?? [])].map((b) => `${d}: malformed JF reference "${b}"`);
      return [...checkIdsExist(d, text, defined), ...jfMissing, ...jfBad];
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

  it("REQ-DOC-010: the method states the criteria, the order, the confirming roles, the production gate and the threshold", () => {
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
      "about 3 person-days",
      "Adopts:",
      "Withdraws:",
    ];
    for (const s of required) expect(method.includes(s), `method lacks ${s}`).toBe(true);
  });

  it("REQ-DOC-010: the method and register keep version labels in order, matching their headers", () => {
    expect([METHOD, REGISTER].flatMap((d) => checkVersionHistory(d, readRepoFile(d)))).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// Fixtures: the checks catch incomplete or untraceable entries.
// ---------------------------------------------------------------------------

const PROGRESS = [
  "## Issues / decisions",
  "",
  "- 2027-01-15 — **Owner direction (design basis method).** Adopts: design-basis-method §2, §4 and §6 (v0.2).",
  "- 2027-01-20 — **Owner direction (design basis).** Adopts: DBR-001, DBR-002, DBR-004 and DBR-005.",
  "  Continuation line of the owner's direction.",
  "",
  "  Claude Code note after a blank line: drafted DBR-003.",
  "- 2027-01-21 — Log: DBR-003 drafted as proposed.",
  "- 2027-01-22 — **Owner direction (design basis).** Do not adopt DBR-006.",
  "- 2027-01-25 — **Owner direction (design basis).** Withdraws: DBR-005 (no longer needed).",
].join("\n");

const FIXTURE_FILE = "docs/evidence/primary-sources/x.txt";
const SHA = "a".repeat(64);

const ctx: DbrContext = {
  progress: PROGRESS,
  jfIds: new Set(["JF-07"]),
  isFile: (rel) => rel === FIXTURE_FILE || rel === "docs/changes/CHG-0001.md",
  sha256: () => SHA,
  reqRows: new Map([
    ["REQ-DAT-016", "| REQ-DAT-016 | Keep the consent date (DBR-001, DBR-002, DBR-003, DBR-004, DBR-005) | … |"],
    ["REQ-DAT-015", "| REQ-DAT-015 | Retention map | … |"],
  ]),
  rdrBodies: new Map([["RDR-18", "Archive handover. DBR-001, DBR-002, DBR-003, DBR-004, DBR-005."]]),
  qRows: new Map([
    ["Q-17", "| Q-17 | Archive questions; proposed closed by DBR-001 | … |"],
    ["Q-38", "| Q-38 | Registration | … |"],
  ]),
  qAnswerers: new Map([
    ["Q-17", "PUA"],
    ["Q-38", "PUA (registrator)"],
  ]),
};

const BASE: Record<string, string> = {
  Status: "proposed",
  Basis: "stricter-reading",
  Question: "Do the archive rules require the consent date in the package? (JF-07 c)",
  Frameworks: "Arkivlagen and BG-plan 3.0 (SRC-LAW-05, PRIM); GDPR Art. 5(1)(c), (e) (SRC-LAW-02, EXT)",
  Readings: "Not required; required",
  Adopted: "Include it",
  "Why no further answer was sought": "All five criteria hold; the route not taken, a legal opinion, would cost about 10 000 kr",
  Criteria: "1 interpretive: yes, archive scope; 2 one stricter reading: yes, already archived elsewhere; 3 minor: yes, 0.5 PD; 4 reversible: yes, until delivery; 5 recorded: this entry",
  Evidence: `evidence/primary-sources/x.txt SHA-256 ${SHA}: "consent records are kept"; checked by Anna Berg on 2026-12-10`,
  Design: "REQ-DAT-016; RDR-18 pt 11 row 2",
  "Change control": "n/a (before G2, no tripwire)",
  Cost: "one-off 0.5 PD; recurring: negligible",
  "Risk if wrong": "One extra column; drop it before delivery",
  "Revisit if": "Q-17 answered, or G3",
  "Controller visibility": "G0 pack PU-13 and §8",
  "Confirmation needed from": "arkivansvarig; authorised representative",
  "Adopted by": "—",
  "Confirmed by": "—",
  Analysis: "evidence/2026-12-10-design-simplification-analysis/",
  History: "2026-12-10 proposed under method v0.2 (analysis)",
};

const TITLE = "Keep the consent date in the archive export";
const CONF2 = "Anna Andersson, arkivansvarig, beslut 4/2027, 2027-02-01; Bo Ek, behörig företrädare (PUA), beslut 5/2027, 2027-02-01";
const ADOPTED = { Status: "adopted", "Adopted by": "owner, progress.md 2027-01-20" };
const CONFIRMED = { Status: "confirmed", "Adopted by": "owner, progress.md 2027-01-20", "Confirmed by": CONF2 };

function entry(id: string, over: Record<string, string> = {}): string {
  const rows = Object.entries({ ...BASE, ...over })
    .filter(([, val]) => val !== "__drop__")
    .map(([k, val]) => `| ${k} | ${val} |`)
    .join("\n");
  return `### ${id} — ${TITLE}\n\n| Field | Content |\n|---|---|\n${rows}\n`;
}

type Ix = { basis?: string | undefined; status?: string | undefined; title?: string | undefined; items?: string | undefined };
function idx(id: string, over: Ix = {}): string {
  return `| ${id} | ${over.title ?? TITLE} | ${over.basis ?? "stricter-reading"} | ${over.status ?? "proposed"} | ${over.items ?? "JF-07 c; REQ-DAT-016"} |`;
}

const DELIVERIES = "## Deliveries to the controller\n\n| Register version | Date | SHA-256 of the PDF/A | Registrator's reference |\n|---|---|---|---|\n";

function register(entries: string[], index: string[], opts: { tail?: string; deliveries?: string } = {}): string {
  return [
    "# R",
    "",
    "## Index",
    "",
    "| DBR | Title | Basis | Status | Plan items |",
    "|---|---|---|---|---|",
    ...index,
    "",
    opts.deliveries ?? DELIVERIES,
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
    opts.tail ?? "",
  ].join("\n");
}

const one = (id = "DBR-001", over: Record<string, string> = {}, ix: Ix = {}) =>
  register([entry(id, over)], [idx(id, { status: over.Status, basis: over.Basis, ...ix })]);
const run = (r: string, c: DbrContext = ctx) => checkDbrRegister(r, c);

describe("REQ-DOC-010: entry content (fixtures)", () => {
  it("REQ-DOC-010: accepts a complete proposed stricter-reading entry, <br> and autolinks, and ignores the fenced template", () => {
    expect(run(one())).toEqual([]);
    expect(run(one("DBR-001", { Readings: "Not required<br>required", Analysis: "<https://example.org/a>" }))).toEqual([]);
  });

  it("REQ-DOC-010: flags a missing, empty or unknown field, an unescaped pipe, template text and placeholders", () => {
    expect(run(one("DBR-001", { "Risk if wrong": "__drop__", "Revisit if": "", Extra: "x", Readings: "The plausible readings, from lenient to strict" }))).toEqual([
      'DBR-001: missing field "Risk if wrong"',
      'DBR-001: field "Revisit if" is empty',
      'DBR-001: unknown field "Extra"',
      'DBR-001: field "Readings" is the template text',
    ]);
    const pipe = register([entry("DBR-001").replace("| Readings | Not required; required |", "| Readings | A | B |")], [idx("DBR-001")]);
    expect(run(pipe)).toEqual(['DBR-001: field "Readings" has an unescaped pipe (write \\|)']);
    expect(run(one("DBR-001", { Question: "Is it required? (JF-nn sub-question, Q-nn)" }, { items: "REQ-DAT-016" }))).toEqual(['DBR-001: field "Question" still holds a template placeholder']);
    expect(run(one("DBR-001", { Status: "relaxed", Basis: "lawyer" }))).toEqual(['DBR-001: unknown status "relaxed"', 'DBR-001: unknown basis "lawyer"']);
  });

  it("REQ-DOC-010: History is dated and starts with the method version", () => {
    expect(run(one("DBR-001", { History: "proposed" }))).toEqual([
      'DBR-001: History must start "YYYY-MM-DD proposed under method vX.Y"',
      'DBR-001: History line "proposed" has no valid date',
    ]);
  });

  it("REQ-DOC-010: a stricter reading answers all five criteria with yes, within 3 PD one-off and negligible recurring effort", () => {
    expect(run(one("DBR-001", { Criteria: "1. Interpretive: yes; 2. One stricter reading: yes; 3. Minor: no (8 PD); 4. Reversible: yes; 5. Recorded: this entry" }))).toEqual([
      'DBR-001: stricter-reading entry does not answer criterion 3 (minor) with "yes"',
      "DBR-001: stricter-reading cost 8 PD is above the 3 PD threshold (re-assess under step 4 or step 6)",
    ]);
    expect(run(one("DBR-001", { Criteria: "1 interpretive: ; 2 one stricter reading: yes; 3 minor: yes; 4 reversible: yes; 5 recorded: this entry" }))).toEqual([
      'DBR-001: stricter-reading entry does not answer criterion 1 (interpretive) with "yes"',
    ]);
    expect(run(one("DBR-001", { Cost: "one-off 12 PD; recurring: negligible" }))).toEqual([
      "DBR-001: stricter-reading cost 12 PD is above the 3 PD threshold (re-assess under step 4 or step 6)",
    ]);
    expect(run(one("DBR-001", { Cost: "one-off 1 PD; recurring: 5 PD per year" }))).toEqual(['DBR-001: stricter-reading entry needs "recurring: negligible"']);
    expect(run(one("DBR-001", { Cost: "2 PD code, 2 PD tests" }))).toEqual([
      'DBR-001: Cost must state "one-off N PD"',
      'DBR-001: Cost must state "recurring: negligible" or "recurring: N PD per year"',
      'DBR-001: stricter-reading entry needs "recurring: negligible"',
    ]);
  });

  it("REQ-DOC-010: Why names the route not taken and its cost; practice-lenient says why the stricter reading is not minor", () => {
    expect(run(one("DBR-001", { "Why no further answer was sought": "All five criteria hold" }))).toEqual([
      'DBR-001: "Why no further answer was sought" must name the route not taken and its rough cost',
    ]);
    const lenient = {
      Basis: "practice-lenient",
      Criteria: "n/a",
      Evidence: `evidence/primary-sources/x.txt SHA-256 ${SHA}: "routine"; level 1, strong; checked by Anna Berg on 2026-12-10`,
      "Why no further answer was sought": "KI routine; huvudman decision instead, about 1 meeting",
    };
    expect(run(one("DBR-001", lenient))).toEqual(["DBR-001: practice-lenient entry does not say why the stricter reading is not minor"]);
    expect(run(one("DBR-001", { ...lenient, "Why no further answer was sought": "KI routine; stricter reading not minor (6 PD); huvudman decision instead, 1 meeting" }))).toEqual([]);
  });

  it("REQ-DOC-010: evidence is a filed file with a matching SHA-256 or a dated URL, quoted, with the checker and date", () => {
    expect(run(one("DBR-001", { Evidence: "common knowledge" }))).toEqual([
      "DBR-001: Evidence names no file under evidence/ and no URL",
      "DBR-001: Evidence quotes no source text",
      'DBR-001: Evidence does not say "checked by NAME on YYYY-MM-DD"',
    ]);
    expect(run(one("DBR-001", { Evidence: 'evidence/missing.pdf: "x"; checked by A B on 2026-12-10' }))).toEqual(["DBR-001: Evidence file docs/evidence/missing.pdf does not exist"]);
    expect(run(one("DBR-001", { Evidence: 'evidence/primary-sources/x.txt: "x"; checked by A B on 2026-12-10' }))).toEqual([
      "DBR-001: Evidence file docs/evidence/primary-sources/x.txt has no SHA-256 after it",
    ]);
    expect(run(one("DBR-001", { Evidence: `evidence/primary-sources/x.txt SHA-256 ${"b".repeat(64)}: "x"; checked by A B on 2026-12-10` }))).toEqual([
      "DBR-001: Evidence file docs/evidence/primary-sources/x.txt does not match its SHA-256",
    ]);
    expect(run(one("DBR-001", { Evidence: 'https://example.org/page, auto-2026-12-10: "q"; checked by A B on 2026-12-10' }))).toEqual([
      'DBR-001: Evidence cites a URL without "retrieved YYYY-MM-DD"',
    ]);
    expect(run(one("DBR-001", { Evidence: 'http://x "q"; checked by A B on 2026-12-10' }))).toEqual(["DBR-001: Evidence names no file under evidence/ and no URL"]);
  });

  it("REQ-DOC-010: practice needs a filed copy and a level 1–3 source rated strong or moderate", () => {
    const practice = { Basis: "practice", Criteria: "n/a", "Why no further answer was sought": "KI does this; huvudman decision not needed, saves 1 meeting" };
    expect(run(one("DBR-001", { ...practice, Evidence: 'https://ki.se/x retrieved 2026-12-10 "q"; level 1, strong; checked by A B on 2026-12-10' }))).toEqual([
      "DBR-001: practice entry has no filed copy under evidence/ (a URL alone is not enough)",
    ]);
    expect(run(one("DBR-001", { ...practice, Evidence: `evidence/primary-sources/x.txt SHA-256 ${SHA}: "q"; level 4, weak; checked by A B on 2026-12-10` }))).toEqual([
      "DBR-001: practice entry needs a level 1–3 source rated strong or moderate",
    ]);
  });

  it("REQ-DOC-010: change control names an existing CHG or n/a, archive entries name their RDR-18 pt 11 row, revisit triggers are checkable", () => {
    expect(run(one("DBR-001", { "Change control": "CHG-0042; T13, archive check: samråd no" }))).toEqual([
      "DBR-001: Change control cites CHG-0042, which has no docs/changes/CHG-0042.md",
    ]);
    expect(run(one("DBR-001", { "Change control": "CHG-0001; T13, archive check: samråd no" }))).toEqual([]);
    expect(run(one("DBR-001", { "Change control": "T13 only" }))).toEqual(['DBR-001: Change control names no CHG and is not "n/a (…)"']);
    expect(run(one("DBR-001", { Design: "REQ-DAT-016" }, { items: "JF-07 c" }))).toEqual(["DBR-001: archive entry names no RDR-18 pt 11 row"]);
    expect(run(one("DBR-001", { "Revisit if": "whenever" }))).toEqual(["DBR-001: Revisit if names no checkable trigger (W-, Q-, JF-, RDR-, a gate or a date)"]);
  });

  it("REQ-DOC-010: Confirmation needed from lists real roles and covers the frameworks, the basis and the Q rows", () => {
    expect(run(one("DBR-001", { "Confirmation needed from": "arkivansvarig; the DPO" }))).toEqual([
      'DBR-001: "Confirmation needed from" lists "the DPO", which is not a confirming role (authorised representative, arkivansvarig, registrator, PI, issuer)',
      'DBR-001: "Confirmation needed from" lacks the authorised representative (method §6)',
    ]);
    expect(run(one("DBR-001", { Question: "Must the SMS log be registered? (Q-38)" }, { items: "Q-38; REQ-DAT-016" }))).toEqual([
      'DBR-001: "Confirmation needed from" lacks the registrator (method §6)',
      'DBR-001: plan §15 Q-38 does not cite DBR-001 back ("proposed closed by DBR-001")',
    ]);
  });

  it("REQ-DOC-010: an entry citing RA-FS, KI's dokumenthanteringsplan or SRC-LAW-05, -25 or -29 is an archive entry: arkivansvarig and an RDR-18 pt 11 row", () => {
    const raFs = { Frameworks: "RA-FS 1999:1 (SRC-LAW-25, PRIM)" };
    expect(run(one("DBR-001", { ...raFs, "Confirmation needed from": "arkivansvarig" }))).toEqual([]);
    expect(run(one("DBR-001", { ...raFs, "Confirmation needed from": "authorised representative" }))).toEqual([
      'DBR-001: "Confirmation needed from" lacks the arkivansvarig (method §6)',
    ]);
    expect(run(one("DBR-001", { ...raFs, "Confirmation needed from": "arkivansvarig", Design: "REQ-DAT-016" }))).toEqual(["DBR-001: archive entry names no RDR-18 pt 11 row"]);
    for (const fw of ["KI:s dokumenthanteringsplan v1.11, process 4.4 (SRC-LAW-29, EXT)", "SRC-LAW-29", "SRC-LAW-05", "Riksarkivets föreskrifter RA-FS 2009:1"]) {
      expect(run(one("DBR-001", { Frameworks: fw, "Confirmation needed from": "authorised representative", Design: "REQ-DAT-016" })), fw).toEqual([
        "DBR-001: archive entry names no RDR-18 pt 11 row",
        'DBR-001: "Confirmation needed from" lacks the arkivansvarig (method §6)',
      ]);
    }
    // Not archive entries: GDPR alone, or a source row whose number only starts like an archive row.
    for (const fw of ["GDPR Art. 5(1)(e) (SRC-LAW-02, EXT)", "Högskolelagen 1 kap. 2 § (SRC-LAW-20, PRIM)", "SRC-LAW-250"]) {
      expect(run(one("DBR-001", { Frameworks: fw, "Confirmation needed from": "authorised representative", Design: "REQ-DAT-016" })), fw).toEqual([]);
    }
  });

  it('REQ-DOC-010: a plan §15 Q row answered by "KI:s arkivansvarig" needs the arkivansvarig; "(PUA)" still adds the authorised representative', () => {
    const qRow = (q: string) => `| ${q} | Archive custody and frist; proposed closed by DBR-001 | … |`;
    const kiCtx: DbrContext = {
      ...ctx,
      qRows: new Map<string, string>([...ctx.qRows, ["Q-39", qRow("Q-39")], ["Q-40", qRow("Q-40")]]),
      qAnswerers: new Map<string, string>([...ctx.qAnswerers, ["Q-39", "KI:s arkivansvarig"], ["Q-40", "PI och KI:s arkivansvarig; PUA för informationstexterna"]]),
    };
    // A framework that needs no role of its own, so that only the Q row decides.
    const base = { Frameworks: "Högskolelagen 1 kap. 2 § (SRC-LAW-20, PRIM)", Design: "REQ-DAT-016" };
    const q39 = { ...base, Question: "Which KI storage receives the archive package? (Q-39)" };
    const ix39 = { items: "Q-39; REQ-DAT-016" };
    expect(run(one("DBR-001", { ...q39, "Confirmation needed from": "authorised representative" }, ix39), kiCtx)).toEqual([
      'DBR-001: "Confirmation needed from" lacks the arkivansvarig (method §6)',
    ]);
    expect(run(one("DBR-001", { ...q39, "Confirmation needed from": "arkivansvarig" }, ix39), kiCtx)).toEqual([]);
    const pua = { ...kiCtx, qAnswerers: new Map<string, string>([...kiCtx.qAnswerers, ["Q-39", "KI:s arkivansvarig (PUA)"]]) };
    expect(run(one("DBR-001", { ...q39, "Confirmation needed from": "arkivansvarig" }, ix39), pua)).toEqual([
      'DBR-001: "Confirmation needed from" lacks the authorised representative (method §6)',
    ]);
    const q40 = { ...base, Question: "When does the frist start? (Q-40)" };
    expect(run(one("DBR-001", { ...q40, "Confirmation needed from": "arkivansvarig" }, { items: "Q-40; REQ-DAT-016" }), kiCtx)).toEqual([
      'DBR-001: "Confirmation needed from" lacks the authorised representative (method §6)',
      'DBR-001: "Confirmation needed from" lacks the PI (method §6)',
    ]);
  });
});

describe("REQ-DOC-010: adoption, confirmation and lifecycle (fixtures)", () => {
  it("REQ-DOC-010: adoption needs an Adopts clause in a dated owner direction, after the method was adopted", () => {
    expect(run(one("DBR-001", ADOPTED))).toEqual([]);
    expect(run(one("DBR-001", { Status: "adopted", "Adopted by": "not the owner; Claude Code, progress.md 2027-01-20" }))).toEqual([
      'DBR-001: status "adopted" needs "Adopted by" exactly "owner, progress.md YYYY-MM-DD" with a valid date',
    ]);
    // DBR-003 is named only after a blank line and in a log line.
    const three = register(
      [entry("DBR-001"), entry("DBR-002"), entry("DBR-003", { Status: "adopted", "Adopted by": "owner, progress.md 2027-01-20" })],
      [idx("DBR-001"), idx("DBR-002"), idx("DBR-003", { status: "adopted" })],
    );
    expect(run(three)).toEqual(['DBR-003: progress.md has no owner direction dated 2027-01-20 with "Adopts: … DBR-003"']);
    expect(clauseIds("Do not adopt DBR-006.", "Adopts")).toEqual(new Set());
    const noMethod = { ...ctx, progress: PROGRESS.replace("Adopts: design-basis-method", "Considers design-basis-method") };
    expect(run(one("DBR-001", ADOPTED), noMethod)).toEqual(['DBR-001: adopted before the owner adopted the method ("Adopts: design-basis-method …" in progress.md)']);
    expect(run(one("DBR-001", { ...ADOPTED, Design: "RDR-18 pt 11 row 2" }, { items: "JF-07 c" }))).toEqual([
      "DBR-001: Design names no REQ row, so the production gate (method §7) cannot see it",
    ]);
    expect(run(one("DBR-001", { "Adopted by": "owner, progress.md 2027-01-20" }))).toEqual(['DBR-001: a proposed entry has "Adopted by" "—"']);
    expect(ownerDirections(PROGRESS).map((d) => d.date)).toEqual(["2027-01-15", "2027-01-20", "2027-01-22", "2027-01-25"]);
  });

  it("REQ-DOC-010: confirmation covers every needed role with a named controller-side human — never the DPO, the owner, the operator or Claude Code", () => {
    expect(run(one("DBR-001", CONFIRMED))).toEqual([]);
    expect(run(one("DBR-001", { ...CONFIRMED, "Confirmed by": "Claude Martin, arkivansvarig, beslut 4/2027, 2027-02-01; Bo Ek, behörig företrädare, beslut 5/2027, 2027-02-01" }))).toEqual([]);
    const bad = (s: string) => run(one("DBR-001", { ...CONFIRMED, "Confirmed by": `${s}; Bo Ek, behörig företrädare, beslut 5/2027, 2027-02-01` }));
    const msg = (s: string) =>
      `DBR-001: confirmation "${s}" is not "name, role, document reference, YYYY-MM-DD" by a named controller-side human (authorised representative, arkivansvarig, registrator, PI, issuer; never the DPO, the owner, the operator or Claude Code)`;
    for (const s of [
      "Anna Andersson, DPO, letter 1/2027, 2027-02-01",
      "Claude Code, arkivansvarig, n/a, 2027-02-01",
      "Owner Person, arkivansvarig och ägaren, mail, 2027-02-01",
      "N.N., arkivansvarig, beslut 4/2027, 2027-02-01",
      "Anna Andersson, PI-assistent, beslut 4/2027, 2027-02-01",
      "Anna Andersson, arkivansvarig, —, 2027-02-01",
      "Anna Andersson, arkivansvarig, beslut 4/2027, 2027-02-30",
    ]) {
      expect(bad(s), s).toEqual([msg(s), 'DBR-001: not confirmed by the arkivansvarig named in "Confirmation needed from"']);
    }
    expect(run(one("DBR-001", { ...CONFIRMED, "Confirmed by": "Anna Andersson, arkivansvarig, beslut 4/2027, 2027-02-01" }))).toEqual([
      'DBR-001: not confirmed by the authorised representative named in "Confirmation needed from"',
    ]);
    expect(run(one("DBR-001", { ...CONFIRMED, "Confirmed by": `${CONF2}; Cia Lund, PI, protokoll 2027-01-31, 2027-02-01` }))).toEqual([
      'DBR-001: confirmed by the PI, which "Confirmation needed from" does not name',
    ]);
    expect(run(one("DBR-001", { "Confirmed by": "Anna Andersson, arkivansvarig, beslut 4/2027, 2027-02-01" }))).toEqual([
      'DBR-001: "Confirmed by" stays "—" until the status is confirmed',
    ]);
  });

  it("REQ-DOC-010: supersession and withdrawal follow method §6; cycles fail", () => {
    const sup = (from: Record<string, string>, to: Record<string, string>) =>
      run(register([entry("DBR-001", from), entry("DBR-002", to)], [idx("DBR-001", { status: from.Status }), idx("DBR-002", { status: to.Status })]));
    const supLine = { Status: "superseded by DBR-002", History: "2026-12-10 proposed under method v0.2 (a); 2026-12-11 superseded by DBR-002: narrower question" };
    expect(sup(supLine, {})).toEqual([]);
    expect(sup({ Status: "superseded by DBR-002" }, {})).toEqual(['DBR-001: History has no dated "superseded by DBR-002: reason" line']);
    expect(sup({ ...supLine, "Adopted by": "owner, progress.md 2027-01-20" }, {})).toEqual(["DBR-001: an adopted entry is superseded only once DBR-002 is adopted"]);
    expect(sup({ ...supLine, "Adopted by": "owner, progress.md 2027-01-20", "Confirmed by": CONF2 }, ADOPTED)).toEqual([
      "DBR-001: a confirmed entry is superseded only once DBR-002 is confirmed",
    ]);
    expect(sup({ ...supLine, "Adopted by": "owner, progress.md 2027-01-20", "Confirmed by": CONF2 }, CONFIRMED)).toEqual([]);

    const ids = ["DBR-001", "DBR-002", "DBR-003", "DBR-004"];
    const w = (over: Record<string, string>) => run(register([...ids.map((i) => entry(i)), entry("DBR-005", over)], [...ids.map((i) => idx(i)), idx("DBR-005", { status: over.Status })]));
    expect(w({ Status: "withdrawn" })).toEqual(['DBR-005: History has no dated "withdrawn: reason" line']);
    const hist = "2026-12-10 proposed under method v0.2 (a); 2027-01-25 withdrawn: no longer needed";
    expect(w({ Status: "withdrawn", "Adopted by": "owner, progress.md 2027-01-20", History: hist })).toEqual([]);
    expect(w({ Status: "withdrawn", "Adopted by": "owner, progress.md 2027-01-20", History: hist.replace("2027-01-25", "2027-01-26") })).toEqual([
      'DBR-005: an adopted entry is withdrawn only by an owner direction dated 2027-01-26 with "Withdraws: DBR-005"',
    ]);
    expect(w({ Status: "withdrawn", History: hist, "Confirmed by": CONF2 })).toEqual(["DBR-005: a confirmed entry is never withdrawn, only superseded"]);

    const h = (to: string) => `2026-12-10 proposed under method v0.2 (a); 2026-12-11 superseded by ${to}: loop`;
    const cycle = register(
      [entry("DBR-001", { Status: "superseded by DBR-002", History: h("DBR-002") }), entry("DBR-002", { Status: "superseded by DBR-001", History: h("DBR-001") })],
      [idx("DBR-001", { status: "superseded by DBR-002" }), idx("DBR-002", { status: "superseded by DBR-001" })],
    );
    expect(run(cycle)).toEqual(["DBR-001: supersession cycle", "DBR-002: supersession cycle"]);
  });

  it("REQ-DOC-010: REQ rows, RDRs and Q rows named in the entry cite it back", () => {
    expect(run(one("DBR-001", { Design: "REQ-DAT-015; RDR-18 pt 11 row 2" }, { items: "JF-07 c; REQ-DAT-015" }))).toEqual(["DBR-001: REQ-DAT-015 does not cite DBR-001 back"]);
    const four = register(["DBR-001", "DBR-002", "DBR-003", "DBR-004"].map((i) => entry(i)), ["DBR-001", "DBR-002", "DBR-003", "DBR-004"].map((i) => idx(i)));
    expect(run(four, { ...ctx, rdrBodies: new Map([["RDR-18", "DBR-001, DBR-002, DBR-003."]]) })).toEqual(["DBR-004: RDR-18 does not cite DBR-004 back"]);
  });
});

describe("REQ-DOC-010: register structure and citations (fixtures)", () => {
  it("REQ-DOC-010: flags headings outside ## Entries or malformed, duplicates, gaps, bad JF references and index mismatches", () => {
    const stray = run(register([entry("DBR-001")], [idx("DBR-001")], { tail: "#### DBR-004 — stray" }));
    expect(stray.length).toBe(1);
    expect(stray[0]).toMatch(/^line \d+: DBR heading outside ## Entries "#### DBR-004 — stray"$/);
    const v = run(register(["###DBR-001 — x\n", "### DBR-1 — bad\n", entry("DBR-001", { Question: "JF-99 a; JF-07c; JF-100" }), entry("DBR-001")], [idx("DBR-001")]));
    expect(v.some((s) => /malformed entry heading "###DBR-001 — x"/.test(s))).toBe(true);
    expect(v.some((s) => /malformed entry heading "### DBR-1 — bad"/.test(s))).toBe(true);
    expect(v).toContain("DBR-001: duplicate entry");
    expect(v).toContain('DBR-001: malformed JF reference "JF-07c" (write JF-nn x)');
    expect(v).toContain('DBR-001: malformed JF reference "JF-100" (write JF-nn x)');
    expect(v).toContain("DBR-001: cites undefined JF-99");
    expect(run(register([entry("DBR-001"), entry("DBR-003")], [idx("DBR-001"), idx("DBR-003")]))).toEqual([
      "register: DBR IDs must run from DBR-001 without a gap (missing DBR-002)",
    ]);
    expect(run(register([entry("DBR-001")], ["| DBR-001 | Another title | stricter-reading | proposed | REQ-XYZ-999 |", "| DBR-002 | t | practice |"]))).toEqual([
      "index: DBR-002 row has 3 cells, not 5",
      "index: DBR-001 title differs from the entry",
      "index: DBR-001 plan item REQ-XYZ-999 is not in the entry's Question or Design",
      "index: DBR-002 has no entry",
    ]);
  });

  it("REQ-DOC-010: the delivery table exists and its rows come from a registrator's receipt", () => {
    expect(run(register([entry("DBR-001")], [idx("DBR-001")], { deliveries: "" }))).toEqual(["register: no ## Deliveries to the controller section"]);
    const ok = `${DELIVERIES}| 0.2 | 2027-01-31 | ${SHA} | Dnr RS 2027-0123 |\n`;
    expect(run(register([entry("DBR-001")], [idx("DBR-001")], { deliveries: ok }))).toEqual([]);
    const bad = `${DELIVERIES}| v0.2 | 2027-02-30 | abc | — |\n`;
    expect(run(register([entry("DBR-001")], [idx("DBR-001")], { deliveries: bad }))).toEqual([
      'deliveries: version "v0.2" is not N.N',
      'deliveries: date "2027-02-30" is not a valid date',
      'deliveries: SHA-256 "abc" is not 64 hex characters',
      "deliveries: version v0.2 has no registrator's reference",
    ]);
  });

  it("REQ-DOC-010: DBR citations are defined, well formed and not ranges; REQ rows wait for confirmation", () => {
    expect(checkDbrCitations("plan.md", "see DBR-004, DBR-001, DBR-1, DBR-0012, DBR-001…004 and DBR-001 to DBR-003", new Set(["DBR-001"]))).toEqual([
      "plan.md: cites undefined DBR-004",
      "plan.md: cites undefined DBR-003",
      'plan.md: malformed DBR ID "DBR-1" (use DBR-nnn)',
      'plan.md: malformed DBR ID "DBR-0012" (use DBR-nnn)',
      'plan.md: DBR range "DBR-001…004" (list each ID)',
      'plan.md: DBR range "DBR-001 to DBR-003" (list each ID)',
    ]);
    const matrix =
      "| REQ-DAT-016 | Keep the consent date (DBR-001) | SRC-LAW-05 | — | WP16 | T:tests/x.test.ts | — |\n| REQ-DAT-017 | x (DBR-001) | SRC-LAW-05 | — | WP16 | T:tests/x.test.ts | — |";
    const fakeFs: FsAdapter = { exists: (rel) => rel === "tests/x.test.ts", read: () => 'it("REQ-DAT-016 REQ-DAT-017: x", () => {})' };
    // rdr01Status is not given, so rule 7(a) is off for the DAT rows.
    const derive = (register: string) => {
      const holds = dbrHolds(matrix, register);
      return deriveAllReqStatuses({ matrix, rdrDoc: "", plan: "", progress: "", fs: fakeFs, dbrUnconfirmed: (id) => holds.get(id) ?? [] });
    };
    expect(Object.fromEntries(dbrHolds(matrix, one()))).toEqual({ "REQ-DAT-016": ["DBR-001"], "REQ-DAT-017": ["DBR-001"] });
    const held = derive(one());
    expect(held.get("REQ-DAT-016")).toEqual({ status: "in-progress", holds: ["DBR-001 not confirmed"] });
    expect(held.get("REQ-DAT-017")).toEqual({ status: "in-progress", holds: ["DBR-001 not confirmed"] });
    expect(checkReqDbrGate(matrix, one(), held)).toEqual([]);
    const forced = new Map(held).set("REQ-DAT-016", { status: "implemented", holds: [] });
    expect(checkReqDbrGate(matrix, one(), forced)).toEqual(["REQ-DAT-016: derives to implemented but DBR-001 is not confirmed (design-basis-method §7)"]);
    const confirmed = derive(one("DBR-001", CONFIRMED));
    expect([confirmed.get("REQ-DAT-016")?.status, confirmed.get("REQ-DAT-017")?.status]).toEqual(["implemented", "implemented"]);
    expect(checkReqDbrGate(matrix, one("DBR-001", CONFIRMED), confirmed)).toEqual([]);
  });

  it("REQ-DOC-010: version labels in a History table never decrease and match the header", () => {
    const doc = (head: string, rows: string[]) =>
      `# D\n\n**Version:** ${head} (DRAFT)\n\n## History\n\n| Date | Version | Change |\n|---|---|---|\n${rows.map((r) => `| 2026-12-10 | ${r} | x |`).join("\n")}\n`;
    expect(checkVersionHistory("d.md", doc("0.2", ["0.1", "0.1", "0.2"]))).toEqual([]);
    expect(checkVersionHistory("d.md", doc("0.2", ["0.2", "0.1"]))).toEqual(['d.md: History version "0.1" is out of order', "d.md: header Version 0.2 differs from the last History row 0.1"]);
  });
});
