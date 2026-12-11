/**
 * `pnpm trace:report` (REQ-DOC-001, REQ-DOC-005; owner direction 2026-12-11,
 * OD-1): prints the derived status of every REQ row and what holds it, for the
 * gate review snapshot (`docs/reviews/gate-GN-YYYY-MM-DD.md`).
 *
 * It reads the matrix, the RDRs, the plan, progress.md, rdr-01-status.json, the
 * design-basis register, the source-verification checklist, docs/gates.json and
 * the test files, and prints:
 *
 * 1. every REQ row with its WP, derived status and holds;
 * 2. the rows with complete evidence that are held at `in-progress`, grouped by
 *    hold (RDR not approved; DBR not confirmed; rdr-01-status); an `H:` target
 *    counts as evidence only once it is human-checked in the progress.md
 *    Verification evidence table (matrix rules 2 and 3);
 * 3. the rows with incomplete evidence, per WP;
 * 4. the EXT and PRIM sources, and per recorded gate the sources it relies on
 *    (WP00-T03; REQ-DOC-005).
 *
 * The output is deterministic plain text headed by the commit SHA and its
 * commit date. The script makes no network calls and writes nothing; run it
 * with `node --experimental-strip-types`.
 */
import { execFileSync } from "node:child_process";
import { dbrHolds } from "./basis.ts";
import {
  checkGateSources,
  deriveAllReqStatuses,
  evidenceComplete,
  extSources,
  listTestFiles,
  parseReqRows,
  parseSourceRows,
  readRepoFile,
  realFs,
  repoRoot,
  type GateEntry,
  type MatrixInput,
  type ReqStatus,
  verificationEvidenceLines,
} from "./trace.ts";

function git(args: string[]): string {
  try {
    return execFileSync("git", args, { cwd: repoRoot, encoding: "utf8" }).trim();
  } catch {
    return "unknown";
  }
}

const HOLD_GROUPS: Array<[string, RegExp]> = [
  ["RDR not approved", /^RDR-\d\d is /],
  ["DBR not confirmed", /^DBR-\d{3} not confirmed$/],
  ["rdr-01-status", /^rdr-01-status is /],
];

/** `read` returns a repository file's text; the tests pass a reader that alters one document (REQ-DOC-001). */
export function traceReport(read: (rel: string) => string = readRepoFile): string {
  const matrix = read("docs/traceability-matrix.md");
  const rdrDoc = read("docs/regulatory-decision-records.md");
  const register = read("docs/regulatory/design-basis-register.md");
  const checklist = read("docs/verification/source-verification-checklist.md");
  const gates = JSON.parse(read("docs/gates.json")) as { passed: GateEntry[] };
  const rdr01Status = (JSON.parse(read("docs/regulatory/rdr-01-status.json")) as { status: string }).status;
  const holds = dbrHolds(matrix, register);
  const input: MatrixInput = {
    matrix,
    rdrDoc,
    plan: read("docs/implementation-plan.md"),
    progress: read("docs/progress.md"),
    fs: realFs,
    rdr01Status,
    dbrUnconfirmed: (id) => holds.get(id) ?? [],
    testFiles: listTestFiles(),
  };
  const rows = parseReqRows(matrix);
  const derived = deriveAllReqStatuses(input);
  // A row's evidence is complete when it would derive to implemented or verified with no hold; the
  // Verification evidence table is read, so a human-checked H: target counts (matrix rules 2 and 3).
  const ctx = { rdrStatus: new Map<string, string>(), fs: realFs, evidence: verificationEvidenceLines(input.progress) };
  const complete = (id: string): boolean => {
    const r = rows.find((x) => x.id === id);
    return r !== undefined && evidenceComplete(r, ctx);
  };

  const sha = git(["rev-parse", "HEAD"]);
  const dirty = git(["status", "--porcelain"]);
  const out: string[] = [
    "# Traceability report (pnpm trace:report)",
    "",
    `Commit: ${sha} (commit date ${git(["log", "-1", "--format=%cs"])})${dirty !== "" && dirty !== "unknown" ? " — working tree has uncommitted changes" : ""}`,
    `rdr-01-status: ${rdr01Status}`,
    `Test files for matrix rule 7(b): ${input.testFiles?.length ?? 0} (tests/docs/ and the files WP00 rows name are exempt)`,
    "",
  ];

  const counts = new Map<ReqStatus, number>();
  for (const d of derived.values()) counts.set(d.status, (counts.get(d.status) ?? 0) + 1);
  const order: ReqStatus[] = ["planned", "in-progress", "implemented", "verified", "withdrawn", "n/a"];
  out.push(`REQ rows: ${rows.length} (${order.map((s) => `${s} ${counts.get(s) ?? 0}`).join(", ")})`, "");

  out.push("## 1. Derived status (traceability-matrix §1; OD-1)", "", "| REQ | WP | Derived status | Holds |", "|---|---|---|---|");
  for (const r of rows) {
    const d = derived.get(r.id);
    out.push(`| ${r.id} | ${r.wp} | ${d?.status ?? "?"} | ${d && d.holds.length > 0 ? d.holds.join("; ") : "—"} |`);
  }

  out.push("", "## 2. Complete evidence, held at in-progress", "");
  for (const [label, re] of HOLD_GROUPS) {
    const held = rows.filter((r) => derived.get(r.id)?.status === "in-progress" && complete(r.id) && (derived.get(r.id)?.holds ?? []).some((h) => re.test(h)));
    out.push(`${label} (${held.length}): ${held.length > 0 ? held.map((r) => `${r.id} [${(derived.get(r.id)?.holds ?? []).filter((h) => re.test(h)).join("; ")}]`).join(", ") : "none"}`);
  }

  out.push("", "## 3. Incomplete evidence, per WP", "");
  const byWp = new Map<string, string[]>();
  for (const r of rows) {
    const st = derived.get(r.id)?.status;
    if (st === "withdrawn" || st === "n/a" || complete(r.id)) continue;
    byWp.set(r.wp, [...(byWp.get(r.wp) ?? []), `${r.id} (${st ?? "?"})`]);
  }
  for (const wp of [...byWp.keys()].sort()) out.push(`${wp}: ${(byWp.get(wp) ?? []).join(", ")}`);
  if (byWp.size === 0) out.push("none");

  out.push("", "## 4. EXT and PRIM sources per gate (REQ-DOC-005; WP00-T03)", "");
  const sources = new Map(parseSourceRows(matrix).map((s) => [s.id, s]));
  const unverified = extSources(matrix);
  for (const code of ["EXT", "PRIM"] as const) {
    const ids = unverified.filter((id) => sources.get(id)?.code === code);
    out.push(`${code} (${ids.length}): ${ids.length > 0 ? ids.join(", ") : "none"}`);
  }
  out.push("", "A gate cannot pass while it relies on a load-bearing source that no named human has verified (plan §6).", "");
  const recorded = gates.passed.filter((g): g is Exclude<GateEntry, string> => typeof g !== "string");
  const plain = gates.passed.filter((g): g is string => typeof g === "string");
  if (gates.passed.length === 0) out.push("Recorded gates (docs/gates.json): none");
  for (const g of plain) out.push(`${g}: recorded without a reliesOn list`);
  for (const g of recorded) {
    const relied = (g.reliesOn ?? []).map((id) => `${id} ${sources.get(id)?.code ?? "not in the register"}`);
    out.push(`${g.gate}: relies on ${relied.length > 0 ? relied.join(", ") : "nothing listed"}`);
    for (const msg of checkGateSources({ passed: [g] }, matrix, checklist)) out.push(`  blocks: ${msg}`);
  }
  return `${out.join("\n")}\n`;
}

if (import.meta.main) process.stdout.write(traceReport());
