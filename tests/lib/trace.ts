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

/**
 * The only values a matrix Status cell may hold (traceability-matrix §1; owner
 * direction 2026-12-11, OD-1). `—` marks a live row whose status is derived.
 */
export const REQ_HAND_STATUSES = new Set(["—", "withdrawn", "n/a"]);

/** Statuses a live row derives to, in order (deriveReqStatus; traceability-matrix §1). */
export const REQ_DERIVED_STATUSES = ["planned", "in-progress", "implemented", "verified"] as const;
export type DerivedStatus = (typeof REQ_DERIVED_STATUSES)[number];
/** A derived status, or a `withdrawn` or `n/a` Status cell passed through as it is. */
export type ReqStatus = DerivedStatus | "withdrawn" | "n/a";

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
  /** T: test file; I: inspected document; D: UAT or demonstration record; A: analysis; H: human-checked evidence (traceability-matrix §1). */
  kind: "T" | "I" | "D" | "A" | "H";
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

/** Parse the Verification cell: `T:path; I:doc; D:record; H:signed memo` (comma/semicolon separated). */
export function parseVerification(cell: string): Verification[] {
  const out: Verification[] = [];
  const re = /\b([TIDAH]):\s*`?([^;`|]+?)`?(?=;|$|\s\(|,\s*[TIDAH]:)/g;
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

export interface WpTraces {
  /** REQs whose primary WP this is (`Implements:` segment). */
  implements: Set<string>;
  /** REQs this WP supports without owning them (`Contributes to:` segment). */
  contributes: Set<string>;
}

/**
 * WP id → REQ ids on its single `**Traces:**` line in implementation-plan §11,
 * split into `Implements:` and `Contributes to:` (EC-15). A line without
 * `Implements:` counts wholly as implements (older fixtures).
 */
export function parseWpTraces(plan: string): Map<string, WpTraces> {
  const map = new Map<string, WpTraces>();
  const parts = plan.split(/^### (WP\d\d) —/m);
  for (let i = 1; i < parts.length; i += 2) {
    const wp = parts[i] ?? "";
    const body = parts[i + 1] ?? "";
    const line = /\*\*Traces:\*\*(.*)/.exec(body)?.[1] ?? "";
    const iIdx = line.indexOf("Implements:");
    if (iIdx < 0) {
      map.set(wp, { implements: expandReqRefs(line), contributes: new Set() });
      continue;
    }
    const cIdx = line.indexOf("Contributes to:", iIdx);
    const impl = line.slice(iIdx + "Implements:".length, cIdx >= 0 ? cIdx : undefined);
    const contrib = cIdx >= 0 ? line.slice(cIdx + "Contributes to:".length) : "";
    map.set(wp, { implements: expandReqRefs(impl), contributes: expandReqRefs(contrib) });
  }
  return map;
}

/** The `### WPnn —` sections of the plan, each cut at the next `##`/`###` heading. */
export function wpSections(plan: string): Array<{ wp: string; body: string }> {
  const out: Array<{ wp: string; body: string }> = [];
  const parts = plan.split(/^### (WP\d\d) —/m);
  for (let i = 1; i < parts.length; i += 2) {
    const raw = parts[i + 1] ?? "";
    const end = /^#{2,3} /m.exec(raw);
    out.push({ wp: parts[i] ?? "", body: end ? raw.slice(0, end.index) : raw });
  }
  return out;
}

/** WP structure (EC-16): Goal, Depends on, a two-part Traces line and Acceptance. */
export function checkWpStructure(plan: string): string[] {
  const v: string[] = [];
  for (const { wp, body } of wpSections(plan)) {
    if (!body.includes("**Goal:**")) v.push(`${wp}: no **Goal:**`);
    if (!body.includes("**Depends on:**")) v.push(`${wp}: no **Depends on:**`);
    const traces = /\*\*Traces:\*\*(.*)/.exec(body)?.[1];
    if (traces === undefined) v.push(`${wp}: no **Traces:** line`);
    else if (!traces.includes("Implements:") || !traces.includes("Contributes to:")) {
      v.push(`${wp}: **Traces:** line lacks "Implements:" or "Contributes to:"`);
    }
    if (!/\*\*Acceptance\b/.test(body)) v.push(`${wp}: no **Acceptance**`);
  }
  return v;
}

export interface FsAdapter {
  exists(rel: string): boolean;
  read(rel: string): string;
  /** Does the folder hold at least one file, at any depth, ignoring dot-files (matrix rule 8)? Without it, no folder target counts. */
  holdsFile?(rel: string): boolean;
  /** Is the path a folder? A target without the trailing `/` counts only as a file, never as a folder (matrix rule 8). */
  isFolder?(rel: string): boolean;
}

/** A folder holds a file when it, or a folder below it, has an entry that is a file and not a dot-file (matrix rule 8). */
export function folderHoldsFile(abs: string): boolean {
  if (!fs.existsSync(abs) || !fs.statSync(abs).isDirectory()) return false;
  return fs
    .readdirSync(abs, { withFileTypes: true })
    .some((e) => !e.name.startsWith(".") && (e.isFile() || (e.isDirectory() && folderHoldsFile(path.join(abs, e.name)))));
}

export const realFs: FsAdapter = {
  exists: (rel) => fs.existsSync(path.join(repoRoot, rel)),
  read: (rel) => fs.readFileSync(path.join(repoRoot, rel), "utf8"),
  holdsFile: (rel) => folderHoldsFile(path.join(repoRoot, rel)),
  isFolder: (rel) => {
    const abs = path.join(repoRoot, rel);
    return fs.existsSync(abs) && fs.statSync(abs).isDirectory();
  },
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
  /** `status` of docs/regulatory/rdr-01-status.json; enables matrix rule 7 (the derived-status hold and the G1 study-feature check). */
  rdr01Status?: string;
  /** Unconfirmed DBR IDs cited by a REQ row (design-basis-method §7); from basis.ts dbrHolds(). */
  dbrUnconfirmed?: (reqId: string) => string[];
  /** Repository-relative test files for matrix rule 7(b): *.test.ts, *.test.tsx, *.spec.ts and *.sql under tests/ and db/tests/, excluding tests/lib/. */
  testFiles?: string[];
}

/** REQ areas that RDR-01 lists: `implemented` needs a not-MDSW sponsor position (matrix rule 7). */
export const RDR01_AREAS = new Set(["ENR", "CON", "ELG", "RND", "SCH", "INT", "FBK", "SAF", "ASM", "WDR", "DAT", "PRV", "DEV"]);
export const RDR01_NOT_MDSW = new Set(["preliminary-not-MDSW", "final-not-MDSW"]);

/**
 * Top-level folders an I:/D: target may start with: the repository layout of
 * implementation-plan §7.3 plus `.github/` and `scripts/` (matrix rule 8;
 * owner direction 2026-12-11, decision (d)).
 */
export const REPO_ROOT_DIRS = new Set([".github", "apps", "content", "db", "docs", "ops", "packages", "scripts", "tests"]);
/** Files at the repository root that an I:/D: target may name (matrix rule 8). */
export const REPO_ROOT_FILES = new Set(["CHANGELOG.md", "CLAUDE.md", "README.md"]);

/**
 * Is an I:/D: target written as a repository-root path (matrix rule 8)? A file
 * such as `docs/validation/soak-report.md`, or a folder ending in `/` such as
 * `docs/validation/restore-drills/`, under a top-level folder of
 * REPO_ROOT_DIRS, or a file of REPO_ROOT_FILES. A wildcard, a `.` or `..`
 * segment, a leading `/` (an empty first segment) and prose such as "signed
 * memo" are not.
 */
export function isRootPath(target: string): boolean {
  if (/[*?[\]{}\s]/.test(target) || /(?:^|\/)\.\.?(?:\/|$)/.test(target)) return false;
  if (!target.includes("/")) return REPO_ROOT_FILES.has(target);
  return REPO_ROOT_DIRS.has(target.split("/")[0] ?? "");
}

/** Lines of the progress.md `## Verification evidence` section (matrix rule 3). */
export function verificationEvidenceLines(progress: string): string[] {
  const start = /^## Verification evidence\b.*$/m.exec(progress);
  if (!start) return [];
  const rest = progress.slice(start.index + start[0].length);
  const end = /^## /m.exec(rest);
  return (end ? rest.slice(0, end.index) : rest).split("\n").filter((l) => l.trim().startsWith("|"));
}

/** A row of the progress.md Verification evidence table: | REQ | Evidence ref | Checked by | Date | Result | (matrix rules 2, 3). */
export interface EvidenceRow {
  reqs: Set<string>;
  ref: string;
  checkedBy: string;
  date: string;
  result: string;
}

const EVIDENCE_COLUMNS = ["REQ", "Evidence ref", "Checked by", "Date", "Result"] as const;

/**
 * The rows of the Verification evidence table below its header, with columns
 * found by the header (in the order of EVIDENCE_COLUMNS when no header line is
 * given). The separator line and a placeholder row name no REQ, so they never
 * count.
 */
export function parseEvidenceRows(lines: string[]): EvidenceRow[] {
  let idx: number[] = EVIDENCE_COLUMNS.map((_, i) => i);
  const out: EvidenceRow[] = [];
  for (const line of lines) {
    const cells = splitRow(line);
    if (cells.includes("REQ") && cells.includes("Result")) {
      idx = EVIDENCE_COLUMNS.map((name) => cells.indexOf(name));
      continue;
    }
    const cell = (i: number): string => (i >= 0 ? (cells[i] ?? "") : "").trim();
    out.push({
      reqs: expandReqRefs(cell(idx[0] ?? -1)),
      ref: cell(idx[1] ?? -1),
      checkedBy: cell(idx[2] ?? -1),
      date: cell(idx[3] ?? -1),
      result: cell(idx[4] ?? -1),
    });
  }
  return out;
}

/**
 * Does a Checked by cell name a person (matrix rule 3)? Not empty, not a dash,
 * and no placeholder or non-human marker of NOT_A_HUMAN (such as Claude Code).
 */
export function namesPerson(cell: string): boolean {
  const c = cell.trim();
  return !isBlank(c) && !NOT_A_HUMAN.test(c);
}

/**
 * Matrix rule 3: a Verification evidence row counts only if its Date cell is a
 * date (YYYY-MM-DD), its Result cell reads exactly `verified` and its
 * Checked by cell names a person (owner direction 2026-12-11, decision (d)).
 */
export function evidenceRowCounts(row: EvidenceRow): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(row.date) && row.result === "verified" && namesPerson(row.checkedBy);
}

/** An Evidence ref cell that names no document: blank, a dash, a bracketed placeholder such as `[ATT FYLLA I]`, TBD, TODO or n/a. */
const NOT_A_REF = /^[\s_.\-–—…]*$|[<>[\]]|\b(?:TBD|TODO|ATT FYLLA)\b|^n\/a$/i;

/**
 * Matrix rule 2: a counting row checks an H: target only if its Evidence ref
 * cell names the document reference. Words such as "script", "automated" or
 * "role", which NOT_A_HUMAN rejects in a Checked by cell, may appear in one.
 */
export function namesDocumentRef(row: EvidenceRow): boolean {
  return !NOT_A_REF.test(row.ref.trim());
}

const TEST_FILE_RE = /\.(?:ts|tsx|sql|js|mjs)$/;
const firstToken = (target: string): string => target.split(/\s/)[0] ?? "";

/** What deriveReqStatus needs besides the row (traceability-matrix §1; OD-1). */
export interface DeriveContext {
  /** RDR id → status, from parseRdrStatuses(). */
  rdrStatus: Map<string, string>;
  /** `status` of docs/regulatory/rdr-01-status.json (matrix rule 7(a)). */
  rdr01Status?: string | undefined;
  /** Unconfirmed DBR IDs the row cites (design-basis-method §7); from basis.ts dbrHolds(). */
  dbrUnconfirmed?: ((reqId: string) => string[]) | undefined;
  fs: FsAdapter;
  /** Lines of the progress.md Verification evidence table (matrix rule 3). */
  evidence: string[];
}

/**
 * Derived status of one REQ row (traceability-matrix §1; owner direction
 * 2026-12-11, OD-1; evidence convention: owner direction 2026-12-11, decision
 * (d)). A `withdrawn` or `n/a` cell is returned as it is.
 *
 * Evidence items: each T: entry naming a test file (.ts/.tsx/.sql/.js/.mjs)
 * that exists and carries the ID in a test title; each I:/D: target written as
 * a repository-root path (rule 8) that counts: a file that exists (a folder
 * named without the trailing `/` does not), or a folder ending in `/` that
 * holds at least one file; and each H: target once the
 * row is human-checked. An H: target (evidence that is not a file, or a
 * sign-off or approval) is human-checked only through a Verification evidence
 * row for the REQ that counts under rule 3 and names the document reference
 * (rule 2). A T: entry that names no test file (for example "CI audit job") is
 * not evidence. The row is complete when it has an evidence item, every T:
 * test file it names exists and proves the ID, and every H: target it names
 * is human-checked (rule 2), so an existing draft never completes a sign-off
 * row; without a T: test file, an I:/D: target that counts or a checked H:
 * target is then required (rule 8).
 *
 * Holds, listed for every row and never a CI failure (playbook §2.8; OD-8): a
 * cited RDR that is not approved (rule 4), a cited DBR entry that is not
 * confirmed (design-basis-method §7), and an RDR-01 area while rdr-01-status is
 * not a not-MDSW position (rule 7(a)).
 *
 * `verified`: complete, no hold, and a Verification evidence row for the REQ
 * that counts (rule 3: a date, a person under Checked by, Result exactly
 * `verified`); `implemented`: complete with no hold; `in-progress`: some
 * evidence item exists; `planned`: none does.
 */
export function deriveReqStatus(r: ReqRow, ctx: DeriveContext): { status: ReqStatus; holds: string[] } {
  if (r.status === "withdrawn" || r.status === "n/a") return { status: r.status, holds: [] };
  const holds: string[] = [];
  for (const id of new Set(r.rdr.match(/RDR-\d\d/g) ?? [])) {
    const st = ctx.rdrStatus.get(id) ?? "unknown";
    if (st !== "approved") holds.push(`${id} is "${st}"`);
  }
  for (const dbr of ctx.dbrUnconfirmed?.(r.id) ?? []) holds.push(`${dbr} not confirmed`);
  const area = /^REQ-([A-Z]{3})-/.exec(r.id)?.[1] ?? "";
  const s = ctx.rdr01Status;
  if (s !== undefined && RDR01_AREAS.has(area) && !RDR01_NOT_MDSW.has(s)) holds.push(`rdr-01-status is "${s}"`);

  const ver = parseVerification(r.verification);
  const testFiles = ver
    .filter((e) => e.kind === "T")
    .map((e) => firstToken(e.target))
    .filter((f) => TEST_FILE_RE.test(f));
  const proven = testFiles.filter((f) => ctx.fs.exists(f) && testFileProves(ctx.fs.read(f), f, r.id));
  const paths = ver
    .filter((e) => (e.kind === "I" || e.kind === "D") && isRootPath(e.target))
    .filter((e) => (e.target.endsWith("/") ? ctx.fs.holdsFile?.(e.target) === true : ctx.fs.exists(e.target) && ctx.fs.isFolder?.(e.target) !== true));
  const human = ver.filter((e) => e.kind === "H");
  const counting = parseEvidenceRows(ctx.evidence).filter((e) => e.reqs.has(r.id) && evidenceRowCounts(e));
  const humanChecked = human.length > 0 && counting.some(namesDocumentRef);
  const items = proven.length + paths.length + (humanChecked ? human.length : 0);
  const complete = items > 0 && proven.length === testFiles.length && (human.length === 0 || humanChecked);

  if (complete && holds.length === 0) return { status: counting.length > 0 ? "verified" : "implemented", holds };
  return { status: items > 0 ? "in-progress" : "planned", holds };
}

/**
 * Is the row's evidence complete, whatever holds it (rules 2, 3 and 8 with no
 * RDR, DBR or rdr-01-status hold)? `pnpm trace:report` groups rows by this.
 */
export function evidenceComplete(r: ReqRow, ctx: DeriveContext): boolean {
  const st = deriveReqStatus({ ...r, rdr: "" }, { ...ctx, rdrStatus: new Map(), rdr01Status: undefined, dbrUnconfirmed: undefined }).status;
  return st === "implemented" || st === "verified";
}

/** Derived status and holds of every REQ row, for `pnpm trace:report` and the tests (OD-1). */
export function deriveAllReqStatuses(input: MatrixInput): Map<string, { status: ReqStatus; holds: string[] }> {
  const ctx: DeriveContext = {
    rdrStatus: parseRdrStatuses(input.rdrDoc),
    rdr01Status: input.rdr01Status,
    dbrUnconfirmed: input.dbrUnconfirmed,
    fs: input.fs,
    evidence: verificationEvidenceLines(input.progress),
  };
  return new Map(parseReqRows(input.matrix).map((r) => [r.id, deriveReqStatus(r, ctx)]));
}

/**
 * The T: files of matrix rule 7(b)'s WP00 guard set: every T: file named in the
 * Verification cell of a REQ row whose WP is WP00. The rest of the guard set,
 * every file under tests/docs/, is excluded by checkMatrix itself.
 */
export function wp00GuardFiles(rows: ReqRow[]): Set<string> {
  const out = new Set<string>();
  for (const r of rows) {
    if (r.wp !== "WP00") continue;
    for (const e of parseVerification(r.verification)) if (e.kind === "T") out.add(firstToken(e.target));
  }
  return out;
}

/** Test files scanned by matrix rule 7(b), repository-relative: *.test.ts, *.test.tsx, *.spec.ts and *.sql under tests/ and db/tests/, excluding tests/lib/. */
export function listTestFiles(root: string = repoRoot): string[] {
  const out: string[] = [];
  const walk = (rel: string): void => {
    const abs = path.join(root, rel);
    if (!fs.existsSync(abs)) return;
    for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
      if (e.name === "node_modules" || e.name.startsWith(".")) continue;
      const r = path.posix.join(rel, e.name);
      if (e.isDirectory()) {
        if (r !== "tests/lib") walk(r);
      } else if (/\.(?:test\.tsx?|spec\.ts|sql)$/.test(e.name)) out.push(r);
    }
  };
  walk("tests");
  walk("db/tests");
  return out.sort();
}

/**
 * Matrix rules 1, 5, 7(b), the existence check of rule 4, the target-form check of rule 8 and the hand-status rule of traceability-matrix §1, plus plan ↔ matrix consistency; rules 2, 3, 4 (approval), 7(a) and the rest of rule 8 feed deriveReqStatus (OD-1).
 *
 * Missing evidence or an unmet RDR, DBR or rdr-01-status gate holds the derived
 * status and never fails CI. Rule 7(b) does: while rdr-01-status is not a
 * not-MDSW position, a test title outside the WP00 guard set may not carry the
 * ID of an RDR-01-area REQ whose primary WP is not WP00 (G1: "No study feature
 * merged before G1"; T19).
 */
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
    // Status cell: set by hand only to "—", "withdrawn" or "n/a" (OD-1).
    if (!REQ_HAND_STATUSES.has(r.status)) v.push(`${r.id}: Status cell "${r.status}" is set by hand; only "—", "withdrawn" or "n/a" are allowed (status is derived, traceability-matrix §1; OD-1)`);

    // RDR references must exist.
    for (const id of r.rdr.match(/RDR-\d\d/g) ?? []) {
      if (!rdrStatus.has(id)) v.push(`${r.id}: cites unknown ${id}`);
    }

    // Rule 8, target form: every I:/D: target of a live row is a repository-root path; evidence that is not a file is written H: (decision (d)).
    const live = r.status !== "withdrawn" && r.status !== "n/a";
    for (const e of live ? parseVerification(r.verification) : []) {
      if ((e.kind === "I" || e.kind === "D") && !isRootPath(e.target)) {
        v.push(`${r.id}: "${e.kind}:${e.target}" is not a repository-root path (a file, or a folder ending in "/", without a wildcard); evidence that is not a file is written H: (traceability-matrix rule 8)`);
      }
    }
  }

  // Rule 7(b): no study-feature test in an RDR-01 area before a not-MDSW position (G1).
  const s = input.rdr01Status;
  if (s !== undefined && !RDR01_NOT_MDSW.has(s) && input.testFiles !== undefined) {
    const guard = wp00GuardFiles(rows);
    const scanned = input.testFiles
      .filter((f) => !f.startsWith("tests/docs/") && !guard.has(f))
      .map((f) => ({ file: f, text: input.fs.read(f) }));
    for (const r of rows) {
      const area = /^REQ-([A-Z]{3})-/.exec(r.id)?.[1] ?? "";
      if (!RDR01_AREAS.has(area) || r.wp === "WP00") continue;
      for (const { file, text } of scanned) {
        if (testFileProves(text, file, r.id)) {
          v.push(`${r.id}: a study-feature test (${file}) carries the ID while rdr-01-status is "${s}" (RDR-01 stop condition; G1)`);
        }
      }
    }
  }

  // Plan ↔ matrix (rule 1): traced REQs exist; each REQ's primary WP, and only it, lists it under Implements.
  const byId = new Map(rows.map((r) => [r.id, r]));
  for (const [wp, t] of wpTraces) {
    for (const id of new Set([...t.implements, ...t.contributes])) {
      if (!byId.has(id)) v.push(`${wp}: traces unknown ${id}`);
    }
    for (const id of t.implements) {
      const primary = byId.get(id)?.wp;
      if (primary !== undefined && primary !== wp) {
        v.push(`${wp}: lists ${id} under Implements but its primary WP is ${primary}`);
      }
    }
  }
  for (const r of rows) {
    if (r.status === "withdrawn") continue;
    const traced = wpTraces.get(r.wp);
    if (wpTraces.size > 0 && !(traced?.implements.has(r.id) ?? false)) {
      v.push(`${r.id}: primary ${r.wp} does not list it under **Traces:** Implements in implementation-plan §11`);
    }
  }
  return v;
}

/** Text of a `## n.` section up to the next `## ` heading (e.g. plan §5). */
export function h2Section(doc: string, startRe: RegExp): string {
  const m = startRe.exec(doc);
  if (!m) return "";
  const rest = doc.slice(m.index + m[0].length);
  const end = /^## /m.exec(rest);
  return end ? rest.slice(0, end.index) : rest;
}

/** Header cells and data rows of the first table in `text` whose header satisfies `isHeader`. */
export function findTable(
  text: string,
  isHeader: (cells: string[], line: string) => boolean,
): { header: string[]; rows: Array<{ cells: string[]; line: number }> } | null {
  const lines = text.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i] ?? "";
    if (!line.trim().startsWith("|")) continue;
    const header = splitRow(line);
    if (!isHeader(header, line)) continue;
    const rows: Array<{ cells: string[]; line: number }> = [];
    for (let j = i + 1; j < lines.length; j++) {
      const l = (lines[j] ?? "").trim();
      if (!l.startsWith("|")) break;
      if (/^\|\s*:?-{3}/.test(l)) continue;
      rows.push({ cells: splitRow(l), line: j + 1 });
    }
    return { header, rows };
  }
  return null;
}

/** Regex for a full ID that must not run into a further digit (SRC-APP-1 ≠ SRC-APP-10). */
function idRe(id: string): RegExp {
  return new RegExp(`${id.replace(/[-]/g, "\\-")}(?!\\d)`);
}

/**
 * Matrix rule 6 (completeness-01): every non-PEND SRC-APP/SRC-FLOW row of §2.1
 * is cited by a REQ row, the RDR document, plan §5 or the ADR, or its Coverage
 * cell starts with "out of scope:".
 */
export function checkSrcCoverage(input: { matrix: string; rdrDoc: string; plan: string; adr: string }): string[] {
  const v: string[] = [];
  const section = /^### 2\.1\b[\s\S]*?(?=^### |^## )/m.exec(input.matrix)?.[0] ?? "";
  const table = findTable(section, (h) => h.includes("ID") && h.includes("Coverage"));
  if (!table) return ["traceability-matrix §2.1: no source table with an ID and a Coverage column"];
  const idCol = table.header.indexOf("ID");
  const covCol = table.header.indexOf("Coverage");
  const statusCol = table.header.indexOf("Status");
  const reqRows = input.matrix.split("\n").filter((l) => /^\| REQ-[A-Z]{3}-\d{3} \|/.test(l)).join("\n");
  const plan5 = h2Section(input.plan, /^## 5\..*$/m);
  const corpora = [reqRows, input.rdrDoc, plan5, input.adr];
  for (const { cells } of table.rows) {
    const id = cells[idCol] ?? "";
    if (!/^SRC-(?:APP|FLOW)-\d\d$/.test(id)) continue;
    const status = (statusCol >= 0 ? cells[statusCol] : cells[cells.length - 1]) ?? "";
    if (status.startsWith("PEND")) continue;
    const re = idRe(id);
    if (corpora.some((c) => re.test(c))) continue;
    if ((cells[covCol] ?? "").startsWith("out of scope:")) continue;
    v.push(`${id}: cited by no REQ row, RDR, plan §5 row or the ADR, and its Coverage cell does not start with "out of scope:"`);
  }
  return v;
}

/** `## RDR-nn —` sections of the RDR document, each cut at the next `## ` heading. */
export function rdrSections(rdrDoc: string): Array<{ id: string; body: string }> {
  const out: Array<{ id: string; body: string }> = [];
  const parts = rdrDoc.split(/^## (RDR-\d\d) —/m);
  for (let i = 1; i < parts.length; i += 2) {
    const raw = parts[i + 1] ?? "";
    const end = /^## /m.exec(raw);
    out.push({ id: parts[i] ?? "", body: end ? raw.slice(0, end.index) : raw });
  }
  return out;
}

/**
 * Matrix rule 9, first part (law-08; REQ-DOC-005): every SRC-LAW/SRC-GUIDE ID
 * cited in an RDR is on its **Sources:** line, and an RDR with an "(EXT" marker
 * lists at least one there.
 */
export function checkRdrSources(rdrDoc: string): string[] {
  const v: string[] = [];
  for (const { id, body } of rdrSections(rdrDoc)) {
    const at = body.indexOf("**Sources:**");
    if (at < 0) {
      v.push(`${id}: has no **Sources:** line`);
      continue;
    }
    const tail = body.slice(at + "**Sources:**".length).split("\n")[0] ?? "";
    const stop = tail.indexOf("· **");
    const segment = stop >= 0 ? tail.slice(0, stop) : tail;
    const listed = new Set(segment.match(/\bSRC-(?:LAW|GUIDE)-\d\d\b/g) ?? []);
    for (const src of new Set(body.match(/\bSRC-(?:LAW|GUIDE)-\d\d\b/g) ?? [])) {
      if (!listed.has(src)) v.push(`${id}: cites ${src} but its **Sources:** line does not list it`);
    }
    if (body.includes("(EXT") && listed.size === 0) {
      v.push(`${id}: has an "(EXT" marker but lists no SRC-LAW/SRC-GUIDE ID on its **Sources:** line`);
    }
  }
  return v;
}

/** RDRs whose approval needs the controller's authorised signatory (law-11). */
export const CONTROLLER_RDRS = new Set(["RDR-11", "RDR-15", "RDR-18", "RDR-21"]);

/** RDR IDs in a cell, expanding `RDR-11, -15` shorthand. */
function rdrIdsIn(cell: string): string[] {
  const out: string[] = [];
  const re = /RDR-(\d\d)((?:\s*,\s*-\d\d)*)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(cell)) !== null) {
    out.push(`RDR-${m[1]}`);
    for (const n of (m[2] ?? "").match(/\d\d/g) ?? []) out.push(`RDR-${n}`);
  }
  return out;
}

const isBlank = (c: string): boolean => c === "" || /^[—–-]$/.test(c);

/**
 * Matrix rule 9, second part (law-11; REQ-DOC-001): the approval table has a
 * "Controller signatory" column, and a filled-in row for RDR-11, -15, -18 or
 * -21 has it filled in.
 */
export function checkApprovalTable(rdrDoc: string): string[] {
  const at = /^## Approval table\b.*$/m.exec(rdrDoc);
  if (!at) return ["regulatory-decision-records: no ## Approval table section"];
  const rest = rdrDoc.slice(at.index + at[0].length);
  const end = /^## /m.exec(rest);
  const section = end ? rest.slice(0, end.index) : rest;
  const table = findTable(section, (h) => h.some((c) => c.includes("Controller signatory")));
  if (!table) return ['Approval table: no header with a "Controller signatory" column'];
  const rdrCol = table.header.findIndex((c) => c === "RDR");
  const ctlCol = table.header.findIndex((c) => c.includes("Controller signatory"));
  const v: string[] = [];
  for (const { cells, line } of table.rows) {
    const rdrCell = cells[rdrCol < 0 ? 0 : rdrCol] ?? "";
    if (!rdrIdsIn(rdrCell).some((id) => CONTROLLER_RDRS.has(id))) continue;
    const filled = cells.some((c, i) => i !== (rdrCol < 0 ? 0 : rdrCol) && !isBlank(c));
    if (filled && isBlank(cells[ctlCol] ?? "")) {
      v.push(`Approval table line ${line}: ${rdrCell} has entries but no controller signatory (mandatory for RDR-11, -15, -18, -21)`);
    }
  }
  return v;
}

/** Retired outbox-state vocabulary (EC-12; plan §8.4 holds the state machine). */
export const RETIRED_OUTBOX_TERMS: RegExp[] = [/\bfailed_unknown\b/, /\bmissed_window\b/, /\bnotAfter\b/, /pending and sending/, /`claimed`/, /\blease_until\b/];

export function checkOutboxVocabulary(docName: string, text: string): string[] {
  const v: string[] = [];
  text.split("\n").forEach((line, i) => {
    for (const re of RETIRED_OUTBOX_TERMS) {
      const m = re.exec(line);
      if (m) v.push(`${docName}:${i + 1}: uses retired outbox term "${m[0]}" (see plan §8.4)`);
    }
  });
  return v;
}

/**
 * Normalise text for shared-wording comparison: drop `**`, table pipes and
 * leading list dashes, and collapse whitespace.
 */
export function normaliseWording(text: string): string {
  return text
    .split("\n")
    .map((l) => l.trim().replace(/^- /, ""))
    .join(" ")
    .replace(/\*\*/g, "")
    .replace(/\|/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function containsWording(doc: string, canonical: string): boolean {
  return normaliseWording(doc).includes(normaliseWording(canonical));
}

// ---------------------------------------------------------------------------
// Intended-purpose statement §3 function rows (REQ-MDR-004; mdr-02, mdr-03)
// ---------------------------------------------------------------------------

export const IPS_TIERS = new Set(["plan", "A", "B", "ops", "n/a"]);
export const IPS_COLUMNS = ["ID", "Function", "Step 1", "Step 2", "Step 3", "Step 4", "Step 5", "Conclusion", "Tier", "RDR"] as const;

export interface IpsFunction {
  id: string;
  cells: Record<(typeof IPS_COLUMNS)[number], string>;
  tier: string;
  rdrs: string[];
  line: number;
}

const stripTicks = (s: string): string => s.replace(/`/g, "").trim();

/** Parse IPS §3 rows `| F-nn |`, locating columns by header text. */
export function parseIpsFunctions(ips: string): { rows: IpsFunction[]; violations: string[] } {
  const section = h2Section(ips, /^## 3\. .*$/m);
  const table = findTable(section, (h) => h[0] === "ID" && h.some((c) => c.startsWith("Step 1")));
  if (!table) return { rows: [], violations: ["IPS §3: no function table with ID and Step 1…5 columns"] };
  const idx = IPS_COLUMNS.map((name) =>
    table.header.findIndex((c) => (name.startsWith("Step") ? c.startsWith(name) : c === name)),
  );
  const violations: string[] = [];
  IPS_COLUMNS.forEach((name, i) => {
    if ((idx[i] ?? -1) < 0) violations.push(`IPS §3: no "${name}" column`);
  });
  const rows: IpsFunction[] = [];
  for (const { cells, line } of table.rows) {
    const id = cells[idx[0] ?? 0] ?? "";
    if (!/^F-\d\d$/.test(id)) continue;
    const rec = Object.fromEntries(IPS_COLUMNS.map((name, i) => [name, cells[idx[i] ?? -1] ?? ""])) as IpsFunction["cells"];
    if (cells.length !== table.header.length) {
      violations.push(`IPS §3 ${id}: ${cells.length} cells, header has ${table.header.length}`);
    }
    rows.push({ id, cells: rec, tier: stripTicks(rec.Tier), rdrs: rec.RDR.match(/RDR-\d\d/g) ?? [], line });
  }
  return { rows, violations };
}

/** IPS §3 rules (a): unique IDs, F-01…F-<last> present, no empty cell, valid tier, existing RDRs. */
export function checkIpsFunctions(ips: string, rdrIds: Set<string>, last = 30): string[] {
  const { rows, violations: v } = parseIpsFunctions(ips);
  const seen = new Set<string>();
  for (const r of rows) {
    if (seen.has(r.id)) v.push(`IPS §3 ${r.id}: duplicate function row ID`);
    seen.add(r.id);
    for (const name of IPS_COLUMNS) {
      if (isBlank(r.cells[name].trim())) v.push(`IPS §3 ${r.id}: empty "${name}" cell`);
    }
    if (!IPS_TIERS.has(r.tier)) v.push(`IPS §3 ${r.id}: tier "${r.tier}" not in {plan, A, B, ops, n/a}`);
    for (const rdr of r.rdrs) if (!rdrIds.has(rdr)) v.push(`IPS §3 ${r.id}: cites unknown ${rdr}`);
  }
  for (let n = 1; n <= last; n++) {
    const id = `F-${String(n).padStart(2, "0")}`;
    if (!seen.has(id)) v.push(`IPS §3: function row ${id} is missing`);
  }
  return v;
}

/** IPS rule (b): §2 names every tier-A/B function row and carries the tier rule. */
export function checkIpsSection2(ips: string, tierRule: string): string[] {
  const v: string[] = [];
  const s2 = h2Section(ips, /^## 2\. .*$/m);
  for (const r of parseIpsFunctions(ips).rows) {
    if ((r.tier === "A" || r.tier === "B") && !idRe(r.id).test(s2)) {
      v.push(`IPS §2: tier-${r.tier} function ${r.id} is not listed`);
    }
  }
  if (!containsWording(s2, tierRule)) v.push("IPS §2: does not contain the two-tier response-independence rule verbatim");
  return v;
}

export const MESSAGE_PURPOSES = [
  "consent_link",
  "allocation_notice",
  "daily_checklist",
  "assessment_invite",
  "assessment_resend",
  "feedback_notice",
  "admin_notice",
  "inbound_receipt",
  "stopp_confirmation",
];
export const STAFF_NOTIFICATIONS = ["safety_queue_sla", "dispatch_alarm"];
const PLAN_TIERS = new Set(["plan", "A", "B", "ops"]);

/**
 * IPS rule (c): plan §9 maps every message purpose and staff notification to a
 * tier, an IPS §3 row with the same tier, and an existing RDR; the two sets are
 * exactly the closed lists.
 */
export function checkPlanMessageTables(plan: string, ips: string, rdrIds: Set<string>): string[] {
  const v: string[] = [];
  const s9 = h2Section(plan, /^## 9\. .*$/m);
  const ipsRows = new Map(parseIpsFunctions(ips).rows.map((r) => [r.id, r]));
  const tables: Array<[string, (h: string[]) => boolean, string[]]> = [
    ["message-purpose", (h) => h.includes("Purpose") && h.includes("IPS function"), MESSAGE_PURPOSES],
    ["staff-notification", (h) => h.some((c) => c.includes("Notification")), STAFF_NOTIFICATIONS],
  ];
  for (const [label, isHeader, expected] of tables) {
    const t = findTable(s9, (h) => isHeader(h));
    if (!t) {
      v.push(`plan §9: no ${label} table`);
      continue;
    }
    const col = (name: string) => t.header.findIndex((c) => c === name || c.includes(name));
    const [kCol, tierCol, fCol, rdrCol] = [0, col("Tier"), col("IPS function"), col("RDR")];
    if (tierCol < 0 || fCol < 0 || rdrCol < 0) {
      v.push(`plan §9 ${label} table: needs Tier, IPS function and RDR columns`);
      continue;
    }
    const keys: string[] = [];
    for (const { cells } of t.rows) {
      const key = stripTicks(cells[kCol] ?? "");
      keys.push(key);
      const tier = stripTicks(cells[tierCol] ?? "");
      const f = stripTicks(cells[fCol] ?? "");
      if (!PLAN_TIERS.has(tier)) v.push(`plan §9 ${key}: tier "${tier}" not in {plan, A, B, ops}`);
      const row = ipsRows.get(f);
      if (!row) v.push(`plan §9 ${key}: IPS function "${f}" is not a row of intended-purpose-statement §3`);
      else if (row.tier !== tier) v.push(`plan §9 ${key}: tier ${tier} but IPS §3 ${f} has tier ${row.tier}`);
      const rdrs = (cells[rdrCol] ?? "").match(/RDR-\d\d/g) ?? [];
      if (rdrs.length === 0) v.push(`plan §9 ${key}: no RDR`);
      for (const r of rdrs) if (!rdrIds.has(r)) v.push(`plan §9 ${key}: cites unknown ${r}`);
    }
    const got = [...new Set(keys)].sort().join(", ");
    const want = [...expected].sort().join(", ");
    if (got !== want || keys.length !== expected.length) v.push(`plan §9 ${label} table: has {${got}}, expected {${want}}`);
  }
  return v;
}

/** IPS rule (d): every F-nn cited in a document is a row of IPS §3. */
export function checkFunctionRefs(docName: string, text: string, ipsIds: Set<string>): string[] {
  return [...new Set(text.match(/\bF-\d\d\b/g) ?? [])]
    .filter((id) => !ipsIds.has(id))
    .map((id) => `${docName}: cites ${id}, which is not a row of intended-purpose-statement §3`);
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
  // mdr-08: a sub-item is written Q-17(a), never Q-17a (which would also escape the check above).
  for (const id of new Set(text.match(/\bQ-\d\d[a-z]\b/g) ?? [])) {
    v.push(`${docName}: ${id} — Q IDs take no letter suffix; use Q-nn(a)`);
  }
  return v;
}

// ---------------------------------------------------------------------------
// Regulatory watch list, traceability-matrix §2.4 (REQ-DOC-005; WP19-T17)
// ---------------------------------------------------------------------------

/** A watch row's gate: a plan gate, the M-DPIA milestone or the annual review. */
const WATCH_GATE_RE = /\b(?:G[0-7]|G2b|M-DPIA)\b/;

/**
 * Every `| W-nn |` row of the §2.4 watch-list table has a unique ID, a
 * "Re-check on" date and a "Before gate" cell naming a gate (G0…G7, G2b,
 * M-DPIA) or the annual review; the IDs run W-01…W-<highest> without a gap.
 * A row whose Status cell starts "Cut" (design simplification cut 5) keeps
 * its ID, so the no-gap rule still counts it, but needs no date or gate.
 */
export function checkWatchList(matrix: string): string[] {
  const missing = ["traceability-matrix §2.4: no watch-list table with Re-check on and Before gate columns"];
  const start = /^### 2\.4\b.*$/m.exec(matrix);
  if (!start) return missing;
  const rest = matrix.slice(start.index + start[0].length);
  const end = /^#{2,3} /m.exec(rest);
  const section = end ? rest.slice(0, end.index) : rest;
  const table = findTable(section, (h) => h.includes("Re-check on") && h.includes("Before gate"));
  if (!table) return missing;
  const dateCol = table.header.indexOf("Re-check on");
  const gateCol = table.header.indexOf("Before gate");
  const statusCol = table.header.findIndex((h) => /^Status\b/.test(h));
  const v: string[] = [];
  const seen = new Set<string>();
  let highest = 0;
  for (const { cells } of table.rows) {
    const id = cells[0] ?? "";
    if (!/^W-\d\d$/.test(id)) continue;
    if (seen.has(id)) v.push(`traceability-matrix §2.4 ${id}: duplicate watch-list row ID`);
    seen.add(id);
    highest = Math.max(highest, Number(id.slice(2)));
    if (statusCol >= 0 && /^Cut\b/.test((cells[statusCol] ?? "").trim())) continue;
    if (isBlank((cells[dateCol] ?? "").trim())) v.push(`traceability-matrix §2.4 ${id}: empty "Re-check on" cell`);
    const gate = (cells[gateCol] ?? "").trim();
    if (!WATCH_GATE_RE.test(gate) && !/annual review/i.test(gate)) {
      v.push(`traceability-matrix §2.4 ${id}: "Before gate" cell "${gate}" names no gate (G0…G7, G2b, M-DPIA) or annual review`);
    }
  }
  for (let n = 1; n <= highest; n++) {
    const id = `W-${String(n).padStart(2, "0")}`;
    if (!seen.has(id)) v.push(`traceability-matrix §2.4: watch-list row ${id} is missing`);
  }
  return v;
}

// ---------------------------------------------------------------------------
// Source verification status, traceability-matrix §2 (REQ-DOC-005; WP19-T01)
// ---------------------------------------------------------------------------

/**
 * Status codes of the §2 source register. VER = checked by a named human;
 * PRIM = primary text on file and every citation located and quoted in the
 * source-verification checklist, not yet checked by a human; EXT = not
 * verified, with something missing; INT = internal; PEND = does not exist yet.
 */
export const SOURCE_STATUSES = ["VER", "PRIM", "EXT", "INT", "PEND"] as const;
export type SourceStatus = (typeof SOURCE_STATUSES)[number];

/** Statuses that count as unverified for every gate. PRIM is treated exactly like EXT. */
export const UNVERIFIED_STATUSES: ReadonlySet<SourceStatus> = new Set<SourceStatus>(["EXT", "PRIM"]);

/** The source-verification checklist that a PRIM row points to (relative to docs/). */
export const CHECKLIST_REL = "verification/source-verification-checklist.md";

export interface SourceRow {
  id: string;
  /** The Status cell (last cell of the row). */
  status: string;
  /** Its leading status code, or null if it starts with none. */
  code: SourceStatus | null;
  line: number;
}

/** Leading status code of a Status cell (`PRIM (primary text on file …)` → `PRIM`). */
export function statusCode(cell: string): SourceStatus | null {
  const m = /^(VER|PRIM|EXT|INT|PEND)\b/.exec(cell.trim());
  return (m?.[1] as SourceStatus | undefined) ?? null;
}

/** Every `| SRC-… |` row of the matrix with its Status cell. */
export function parseSourceRows(matrix: string): SourceRow[] {
  const out: SourceRow[] = [];
  matrix.split("\n").forEach((line, i) => {
    const m = /^\| (SRC-[A-Z]+-\d\d) \|/.exec(line);
    if (!m?.[1]) return;
    const cells = splitRow(line);
    const status = cells[cells.length - 1] ?? "";
    out.push({ id: m[1], status, code: statusCode(status), line: i + 1 });
  });
  return out;
}

/** Placeholder or non-human verifier names that never make a VER count. */
export const NOT_A_HUMAN = /^[\s_.\-…]*$|[<>[\]]|\b(?:TBD|TODO|ATT FYLLA|name|namn|role|roll|n\/a|Claude Code|script|automated|automatiskt)\b/i;

/**
 * A VER Status cell counts only if it names the human verifier, a role and a
 * date: `VER (verified by <name>, <role>, <YYYY-MM-DD>)` (traceability-matrix
 * §2 legend). Placeholders, blanks and Claude Code never count.
 */
export function verNamesHuman(cell: string): boolean {
  const m = /^VER\s*\(\s*verified by\s+([^,()]+),\s*([^,()]+),\s*(\d{4}-\d{2}-\d{2})\s*\)/i.exec(cell.trim());
  if (!m) return false;
  const name = (m[1] ?? "").trim();
  const role = (m[2] ?? "").trim();
  return !NOT_A_HUMAN.test(name) && !NOT_A_HUMAN.test(role);
}

/** The human sign-off line of one checklist section (`### SRC-…`). */
export interface SignOff {
  verifier: string;
  date: string;
  result: string;
}

/** `### SRC-nn …` sections of the checklist, each cut at the next `##`/`###` heading. */
export function checklistSections(checklist: string): Map<string, string> {
  const map = new Map<string, string>();
  const parts = checklist.split(/^### (SRC-[A-Z]+-\d\d)\b.*$/m);
  for (let i = 1; i < parts.length; i += 2) {
    const raw = parts[i + 1] ?? "";
    const end = /^#{2,3} /m.exec(raw);
    map.set(parts[i] ?? "", end ? raw.slice(0, end.index) : raw);
  }
  return map;
}

/** Parse `Verified by (name, role): … Date: … Result: …` in a checklist section. */
export function parseSignOff(section: string): SignOff | null {
  const m = /^Verified by \(name, role\):\s*(.*?)\s+Date:\s*(.*?)\s+Result:\s*(.*?)\s*$/m.exec(section.replace(/\*\*/g, ""));
  if (!m) return null;
  return { verifier: (m[1] ?? "").trim(), date: (m[2] ?? "").trim(), result: (m[3] ?? "").trim() };
}

/** A sign-off is complete only when a human verifier, a date and the result VER are filled in. */
export function signOffIsVer(s: SignOff | null): boolean {
  if (!s) return false;
  return !NOT_A_HUMAN.test(s.verifier) && /^\d{4}-\d{2}-\d{2}$/.test(s.date) && s.result === "VER";
}

/**
 * Is the source verified for gate purposes? Only VER naming a human and a date
 * counts, and, when the checklist is given, only with that human's VER
 * sign-off in its section. EXT and PRIM never count; nor does PEND or a
 * missing code. INT (internal documents) is not subject to verification.
 */
export function isVerified(row: SourceRow, checklist?: string): boolean {
  if (row.code === "INT") return true;
  if (row.code !== "VER" || !verNamesHuman(row.status)) return false;
  if (checklist === undefined) return true;
  return signOffIsVer(parseSignOff(checklistSections(checklist).get(row.id) ?? ""));
}

/**
 * Sources whose verification status is EXT or PRIM: they must be verified by a
 * named human before an ethics application, DPIA, contract or gate relies on
 * them. PRIM is treated exactly like EXT.
 */
export function extSources(matrix: string): string[] {
  return parseSourceRows(matrix)
    .filter((r) => r.code !== null && UNVERIFIED_STATUSES.has(r.code))
    .map((r) => r.id);
}

/** Every SRC row that does not count as verified (EXT, PRIM, PEND, no code, or VER without a human). */
export function unverifiedSources(matrix: string, checklist?: string): string[] {
  return parseSourceRows(matrix)
    .filter((r) => !isVerified(r, checklist))
    .map((r) => r.id);
}

/**
 * Status-cell rules (REQ-DOC-005): every SRC row starts with a known status
 * code; a VER row names a human, a role and a date and, when the checklist is
 * given, has that human's VER sign-off there; a PRIM row names its evidence
 * under evidence/primary-sources/ and the checklist, and (when the checklist
 * is given) has a section there.
 */
export function checkSourceStatuses(matrix: string, checklist?: string): string[] {
  const v: string[] = [];
  const sections = checklist === undefined ? undefined : checklistSections(checklist);
  for (const r of parseSourceRows(matrix)) {
    if (r.code === null) {
      v.push(`${r.id}: Status cell "${r.status.slice(0, 40)}" starts with no status code (${SOURCE_STATUSES.join(", ")})`);
      continue;
    }
    if (r.code === "VER") {
      if (!verNamesHuman(r.status)) v.push(`${r.id}: VER without a named human, role and date — only a human sets VER`);
      else if (sections !== undefined && !signOffIsVer(parseSignOff(sections.get(r.id) ?? ""))) {
        v.push(`${r.id}: VER in the matrix but no human VER sign-off in the checklist`);
      }
    }
    if (r.code === "PRIM") {
      if (!r.status.includes("evidence/primary-sources/")) v.push(`${r.id}: PRIM without an evidence/primary-sources/ path`);
      if (!r.status.includes(CHECKLIST_REL)) v.push(`${r.id}: PRIM without a reference to ${CHECKLIST_REL}`);
      if (sections !== undefined && !sections.has(r.id)) v.push(`${r.id}: PRIM but the checklist has no section for it`);
    }
  }
  return v;
}

/** A gate criterion carried to a later gate (plan §6; DBR-011; OD-10), recorded by a human in docs/gates.json. */
export interface CarriedCriterion {
  /** The gate and the criterion number in its criteria table, e.g. "G0-13a". */
  criterion: string;
  /** The later gate it is due at. */
  to: string;
  /** The PI's reason. */
  reason: string;
  date: string;
}

/** A gate recorded in docs/gates.json, optionally with the sources it relies on and the criteria it carries. */
export type GateEntry = string | { gate: string; reliesOn?: string[]; carried?: CarriedCriterion[] };

/**
 * REQ-DOC-005: a gate recorded as passed may not rely on an unverified source.
 * EXT and PRIM block a gate alike; so does an unknown ID or a VER without a
 * named human (and, given the checklist, without the human's sign-off).
 */
export function checkGateSources(gates: { passed: GateEntry[] }, matrix: string, checklist?: string): string[] {
  const rows = new Map(parseSourceRows(matrix).map((r) => [r.id, r]));
  const v: string[] = [];
  for (const g of gates.passed) {
    if (typeof g === "string") continue;
    for (const id of g.reliesOn ?? []) {
      const row = rows.get(id);
      if (!row) v.push(`${g.gate}: relies on ${id}, which is not in the source register`);
      else if (!isVerified(row, checklist)) {
        v.push(`${g.gate}: relies on ${id}, whose status is ${row.code ?? "unknown"} (unverified; only VER by a named human counts)`);
      }
    }
  }
  return v;
}

/** Gates in order, for carried criteria (plan §6). */
export const GATE_ORDER = ["G0", "G1", "G2", "G3", "G4", "G5", "G6", "G7"] as const;

/**
 * Carried gate criteria (plan §6; DBR-011; OD-10). The G0 pack §3 criteria
 * table flags every criterion "ja" or "nej" in its Lag column. A criterion may
 * be carried only if it is flagged "nej", only to a later gate, and only with a
 * reason and a date; anything else counts as law-based and is never carried.
 * Only G0's criteria are numbered and flagged, so another gate's criterion is refused.
 */
export function checkCarriedCriteria(gates: { passed: GateEntry[] }, g0Pack: string): string[] {
  const v: string[] = [];
  const start = /^## 3\. G0:s ingångskriterier\b.*$/m.exec(g0Pack);
  const rest = start ? g0Pack.slice(start.index + start[0].length) : "";
  const end = /^## /m.exec(rest);
  const section = end ? rest.slice(0, end.index) : rest;
  const table = findTable(section, (h) => h[0] === "#" && h.includes("Lag"));
  if (!table) return ["G0 pack §3: no criteria table with a Lag column"];
  const lagCol = table.header.indexOf("Lag");
  const flags = new Map<string, string>();
  for (const { cells } of table.rows) {
    const id = `G0-${(cells[0] ?? "").replace(/\s+/g, "")}`;
    const lag = (cells[lagCol] ?? "").trim();
    if (!/^(?:ja|nej)\b/i.test(lag)) v.push(`G0 pack §3 ${id}: Lag cell "${lag}" is neither ja nor nej`);
    flags.set(id, lag);
  }
  for (const g of gates.passed) {
    if (typeof g === "string") continue;
    for (const c of g.carried ?? []) {
      const from = GATE_ORDER.indexOf(g.gate as (typeof GATE_ORDER)[number]);
      const to = GATE_ORDER.indexOf(c.to as (typeof GATE_ORDER)[number]);
      if (g.gate !== "G0") v.push(`${g.gate}: carries ${c.criterion}, but only G0's criteria are flagged (DBR-011)`);
      else if (!/^nej\b/i.test(flags.get(c.criterion) ?? "")) v.push(`G0: carries ${c.criterion}, which is not flagged "Lag: nej" (DBR-011)`);
      if (to <= from) v.push(`${g.gate}: carried ${c.criterion} must move to a later gate, not "${c.to}"`);
      if (!(c.reason ?? "").trim()) v.push(`${g.gate}: carried ${c.criterion} has no reason`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(c.date ?? "")) v.push(`${g.gate}: carried ${c.criterion} has no date`);
    }
  }
  return v;
}
