/**
 * Parsers and checks for the plan set's traceability (REQ-DOC-001).
 *
 * The plan documents are Markdown tables maintained by humans and Claude Code
 * sessions. These functions are pure: they take document text (and, where
 * needed, a file-system adapter) and return a list of violations, so the same
 * code runs against the real documents and against deliberately broken
 * fixtures.
 */
import fs from "node:fs";
import path from "node:path";

export const repoRoot = path.resolve(import.meta.dirname, "..", "..");
export const docsDir = path.join(repoRoot, "docs");

export function readRepoFile(rel: string): string {
  return fs.readFileSync(path.join(repoRoot, rel), "utf8");
}

export const REQ_STATUSES = new Set([
  "planned",
  "in-progress",
  "implemented",
  "verified",
  "withdrawn",
  "n/a",
]);

export interface ReqRow {
  id: string;
  requirement: string;
  sources: string;
  rdr: string;
  wp: string;
  verification: string;
  status: string;
  line: number;
}

export interface Verification {
  kind: "T" | "I" | "D" | "A";
  target: string;
}

/** Split a Markdown table row into trimmed cells (without the outer pipes). */
export function splitRow(line: string): string[] {
  const inner = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  return inner.split("|").map((c) => c.trim());
}

/** All REQ rows of the traceability matrix, in document order. */
export function parseReqRows(matrix: string): ReqRow[] {
  const rows: ReqRow[] = [];
  matrix.split("\n").forEach((line, i) => {
    const m = /^\| (REQ-[A-Z]{3}-\d{3}) \|/.exec(line);
    if (!m) return;
    const cells = splitRow(line);
    rows.push({
      id: cells[0] ?? "",
      requirement: cells[1] ?? "",
      sources: cells[2] ?? "",
      rdr: cells[3] ?? "",
      wp: cells[4] ?? "",
      verification: cells[5] ?? "",
      status: cells[6] ?? "",
      line: i + 1,
    });
  });
  return rows;
}

/** IDs defined as the first cell of a table row, e.g. `| RC-01 |`. */
export function tableIds(text: string, pattern: RegExp): string[] {
  const ids: string[] = [];
  for (const line of text.split("\n")) {
    const m = new RegExp(`^\\| (${pattern.source}) \\|`).exec(line);
    if (m?.[1]) ids.push(m[1]);
  }
  return ids;
}

/** Parse the Verification cell: `T:path; I:doc; D:script` (comma/semicolon separated). */
export function parseVerification(cell: string): Verification[] {
  const out: Verification[] = [];
  const re = /\b([TIDA]):\s*`?([^;`|]+?)`?(?=;|$|\s\(|,\s*[TIDA]:)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(cell)) !== null) {
    const kind = m[1] as Verification["kind"];
    const target = (m[2] ?? "").trim();
    if (target) out.push({ kind, target });
  }
  return out;
}

/**
 * Expand ID references such as `REQ-SEC-001…007`, `REQ-DOC-001, -002, -003`
 * or `REQ-ASM-001, -002, -005…007` into the full set of IDs.
 */
export function expandReqRefs(text: string): Set<string> {
  const out = new Set<string>();
  const re = /REQ-([A-Z]{3})-(\d{3})((?:\s*(?:…|\.\.\.|,)\s*-?\d{3}(?!\d))*)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    const area = m[1] ?? "";
    let prev = Number(m[2]);
    out.add(`REQ-${area}-${m[2]}`);
    const restRe = /(…|\.\.\.|,)\s*-?(\d{3})/g;
    let r: RegExpExecArray | null;
    while ((r = restRe.exec(m[3] ?? "")) !== null) {
      const n = Number(r[2]);
      if (r[1] === ",") {
        out.add(`REQ-${area}-${String(n).padStart(3, "0")}`);
      } else {
        for (let k = prev; k <= n; k++) out.add(`REQ-${area}-${String(k).padStart(3, "0")}`);
      }
      prev = n;
    }
  }
  return out;
}

/** RDR id → status (`proposed`, `approved`, …) from `## RDR-nn —` sections. */
export function parseRdrStatuses(rdrDoc: string): Map<string, string> {
  const map = new Map<string, string>();
  const parts = rdrDoc.split(/^## (RDR-\d\d) —/m);
  for (let i = 1; i < parts.length; i += 2) {
    const id = parts[i] ?? "";
    const body = parts[i + 1] ?? "";
    const s = /\*\*Status:\*\*\s*([a-z-]+)/i.exec(body);
    map.set(id, (s?.[1] ?? "unknown").toLowerCase());
  }
  return map;
}

/** WP id → REQ ids listed on its `**Traces:**` line in implementation-plan §11. */
export function parseWpTraces(plan: string): Map<string, Set<string>> {
  const map = new Map<string, Set<string>>();
  const parts = plan.split(/^### (WP\d\d) —/m);
  for (let i = 1; i < parts.length; i += 2) {
    const wp = parts[i] ?? "";
    const body = parts[i + 1] ?? "";
    const t = /\*\*Traces:\*\*(.*)/.exec(body);
    map.set(wp, t ? expandReqRefs(t[1] ?? "") : new Set());
  }
  return map;
}

export interface FsAdapter {
  exists(rel: string): boolean;
  read(rel: string): string;
}

export const realFs: FsAdapter = {
  exists: (rel) => fs.existsSync(path.join(repoRoot, rel)),
  read: (rel) => fs.readFileSync(path.join(repoRoot, rel), "utf8"),
};

/** Does a test file carry the ID in a test/describe title (or anywhere, for SQL tests)? */
export function testFileProves(fileText: string, file: string, id: string): boolean {
  if (file.endsWith(".sql")) return fileText.includes(id);
  const re = new RegExp(`\\b(?:it|test|describe)(?:\\.\\w+)?\\(\\s*["'\`][^"'\`]*${id}`);
  return re.test(fileText);
}

export interface MatrixInput {
  matrix: string;
  rdrDoc: string;
  plan: string;
  progress: string;
  fs: FsAdapter;
}

/** The five matrix rules of traceability-matrix §1, plus plan ↔ matrix consistency. */
export function checkMatrix(input: MatrixInput): string[] {
  const v: string[] = [];
  const rows = parseReqRows(input.matrix);
  const rdrStatus = parseRdrStatuses(input.rdrDoc);
  const wpTraces = parseWpTraces(input.plan);

  // Rule 5: unique IDs.
  const seen = new Set<string>();
  for (const r of rows) {
    if (seen.has(r.id)) v.push(`${r.id}: duplicate requirement ID (line ${r.line})`);
    seen.add(r.id);
  }

  for (const r of rows) {
    // Rule 1: a source and exactly one primary WP.
    if (!/\b(SRC-[A-Z]+-\d\d|RC-\d\d|BL-\d\d|Q-\d\d)\b/.test(r.sources)) {
      v.push(`${r.id}: names no SRC-/RC-/BL-/Q- source`);
    }
    if (!/^WP\d\d$/.test(r.wp)) v.push(`${r.id}: WP cell must be exactly one WPnn, got "${r.wp}"`);
    if (!REQ_STATUSES.has(r.status)) v.push(`${r.id}: unknown status "${r.status}"`);

    // RDR references must exist.
    const rdrs = r.rdr.match(/RDR-\d\d/g) ?? [];
    for (const id of rdrs) {
      if (!rdrStatus.has(id)) v.push(`${r.id}: cites unknown ${id}`);
    }

    const done = r.status === "implemented" || r.status === "verified";
    if (done) {
      // Rule 4: RDRs approved before the REQ is implemented.
      for (const id of rdrs) {
        const st = rdrStatus.get(id);
        if (st !== undefined && st !== "approved") {
          v.push(`${r.id}: is ${r.status} but ${id} is "${st}", not approved`);
        }
      }
      // Rule 2: every T: file exists and carries the ID in a test title.
      const ver = parseVerification(r.verification);
      if (ver.length === 0) v.push(`${r.id}: is ${r.status} but has no verification entry`);
      for (const e of ver.filter((x) => x.kind === "T")) {
        const file = e.target.split(/\s/)[0] ?? "";
        if (!/\.(ts|tsx|sql|js|mjs)$/.test(file)) continue; // e.g. "CI audit job"
        if (!input.fs.exists(file)) {
          v.push(`${r.id}: is ${r.status} but test file ${file} does not exist`);
        } else if (!testFileProves(input.fs.read(file), file, r.id)) {
          v.push(`${r.id}: is ${r.status} but ${file} has no test titled with ${r.id}`);
        }
      }
    }

    // Rule 3: verified needs dated evidence in progress.md.
    if (r.status === "verified") {
      const ok = input.progress
        .split("\n")
        .some((l) => l.includes(r.id) && /\d{4}-\d{2}-\d{2}/.test(l) && /verified/i.test(l));
      if (!ok) v.push(`${r.id}: is verified but progress.md has no dated verification line`);
    }
  }

  // Plan ↔ matrix: every traced REQ exists, and each REQ's WP traces it.
  const ids = new Set(rows.map((r) => r.id));
  for (const [wp, reqs] of wpTraces) {
    for (const id of reqs) if (!ids.has(id)) v.push(`${wp}: traces unknown ${id}`);
  }
  for (const r of rows) {
    if (r.status === "withdrawn") continue;
    const traced = wpTraces.get(r.wp);
    if (wpTraces.size > 0 && !(traced?.has(r.id) ?? false)) {
      v.push(`${r.id}: primary ${r.wp} does not list it under **Traces:** in implementation-plan §11`);
    }
  }
  return v;
}

/** Every ID of the given families cited in `text` must be defined somewhere. */
export function checkIdsExist(
  docName: string,
  text: string,
  defined: { rdr: Set<string>; q: Set<string>; bl: Set<string>; rc: Set<string>; src: Set<string>; req: Set<string> },
): string[] {
  const v: string[] = [];
  const families: Array<[RegExp, Set<string>, string]> = [
    [/RDR-\d\d(?!b)/g, defined.rdr, "RDR"],
    [/\bQ-\d\d\b/g, defined.q, "Q"],
    [/\bBL-\d\d\b/g, defined.bl, "BL"],
    [/\bRC-\d\d\b/g, defined.rc, "RC"],
    [/\bSRC-[A-Z]+-\d\d\b/g, defined.src, "SRC"],
  ];
  for (const [re, set, label] of families) {
    for (const id of new Set(text.match(re) ?? [])) {
      if (!set.has(id)) v.push(`${docName}: cites undefined ${label} ${id}`);
    }
  }
  for (const id of expandReqRefs(text)) {
    if (!defined.req.has(id)) v.push(`${docName}: cites undefined ${id}`);
  }
  return v;
}

/** Sources whose verification status is EXT (must be verified before a gate relies on them). */
export function extSources(matrix: string): string[] {
  const out: string[] = [];
  for (const line of matrix.split("\n")) {
    const m = /^\| (SRC-[A-Z]+-\d\d) \|/.exec(line);
    if (!m?.[1]) continue;
    const cells = splitRow(line);
    if ((cells[cells.length - 1] ?? "").startsWith("EXT")) out.push(m[1]);
  }
  return out;
}
