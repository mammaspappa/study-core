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
  /** `status` of docs/regulatory/rdr-01-status.json; enables the RDR-01 area rule (matrix rule 7). */
  rdr01Status?: string;
}

/** REQ areas that RDR-01 lists: `implemented` needs a not-MDSW sponsor position (matrix rule 7). */
export const RDR01_AREAS = new Set(["ENR", "CON", "ELG", "RND", "SCH", "INT", "FBK", "SAF", "ASM", "WDR", "DAT", "PRV", "DEV"]);
export const RDR01_NOT_MDSW = new Set(["preliminary-not-MDSW", "final-not-MDSW"]);

/** Does an I:/D: target look like a repository path (matrix rule 8)? */
export function looksLikeRepoPath(target: string): boolean {
  return target.includes("/") || /\.(?:md|json|ya?ml|ts)$/.test(target);
}

/** Lines of the progress.md `## Verification evidence` section (matrix rule 3). */
export function verificationEvidenceLines(progress: string): string[] {
  const start = /^## Verification evidence\b.*$/m.exec(progress);
  if (!start) return [];
  const rest = progress.slice(start.index + start[0].length);
  const end = /^## /m.exec(rest);
  return (end ? rest.slice(0, end.index) : rest).split("\n").filter((l) => l.trim().startsWith("|"));
}

/** Matrix rules 1–5, 7, 8 of traceability-matrix §1, plus plan ↔ matrix consistency. */
export function checkMatrix(input: MatrixInput): string[] {
  const v: string[] = [];
  const rows = parseReqRows(input.matrix);
  const rdrStatus = parseRdrStatuses(input.rdrDoc);
  const wpTraces = parseWpTraces(input.plan);
  const evidence = verificationEvidenceLines(input.progress);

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
      // Rule 7: areas RDR-01 lists need a not-MDSW sponsor position.
      const area = /^REQ-([A-Z]{3})-/.exec(r.id)?.[1] ?? "";
      const s = input.rdr01Status;
      if (s !== undefined && RDR01_AREAS.has(area) && !RDR01_NOT_MDSW.has(s)) {
        v.push(`${r.id}: is ${r.status} but rdr-01-status is "${s}" (RDR-01 stop condition)`);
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
      // Rule 8: without a T: entry, at least one I:/D: target is an existing repository path.
      if (ver.length > 0 && !ver.some((e) => e.kind === "T")) {
        const ok = ver
          .filter((e) => e.kind === "I" || e.kind === "D")
          .map((e) => e.target.split(/\s/)[0] ?? "")
          .some((p) => looksLikeRepoPath(p) && input.fs.exists(p));
        if (!ok) v.push(`${r.id}: is ${r.status} with only I:/D: evidence and no existing evidence path`);
      }
    }

    // Rule 3: verified needs a dated row in the progress.md Verification evidence table.
    if (r.status === "verified") {
      const ok = evidence.some((l) => l.includes(r.id) && /\d{4}-\d{2}-\d{2}/.test(l) && /verified/i.test(l));
      if (!ok) v.push(`${r.id}: is verified but progress.md has no dated verification line`);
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
export const RETIRED_OUTBOX_TERMS: RegExp[] = [/\bfailed_unknown\b/, /\bmissed_window\b/, /\bnotAfter\b/, /pending and sending/];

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
  const v: string[] = [];
  const seen = new Set<string>();
  let highest = 0;
  for (const { cells } of table.rows) {
    const id = cells[0] ?? "";
    if (!/^W-\d\d$/.test(id)) continue;
    if (seen.has(id)) v.push(`traceability-matrix §2.4 ${id}: duplicate watch-list row ID`);
    seen.add(id);
    highest = Math.max(highest, Number(id.slice(2)));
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

/** A gate recorded in docs/gates.json, optionally with the sources it relies on. */
export type GateEntry = string | { gate: string; reliesOn?: string[] };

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
