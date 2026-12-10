/**
 * Design basis register guard (REQ-DOC-010; docs/regulatory/design-basis-method.md §6–§7).
 *
 * The register records each question about what a rule requires that the
 * design proposes to settle without a legal opinion or an authority's
 * decision: by existing practice, a robust design, the stricter reading
 * (owner direction 2026-12-10), or a lenient practice put to the controller.
 * These checks keep each entry answerable in a later inquiry:
 * - complete fields, with no template text left;
 * - a valid status and basis, and a lifecycle that follows method §6;
 * - for a stricter reading, all five criteria answered "yes" and a cost within the threshold;
 * - evidence that exists, with a date, a quote and the checker, and a strength label for practice;
 * - the owner's adoption traceable to a dated owner direction in progress.md that names the entry;
 * - a confirmation that names a controller-side human (never the DPO, the owner, the operator or Claude);
 * - REQ rows and RDRs named in the entry citing it back;
 * - an index that matches the entries;
 * - no REQ row `implemented` or `verified` on an unconfirmed entry.
 */
import { NOT_A_HUMAN, expandReqRefs, splitRow } from "./trace.ts";

/** Must equal the working threshold in design-basis-method.md §4 (about 3 person-days). */
export const DBR_THRESHOLD_PD = 3;
export const DBR_BASES = new Set(["practice", "stricter-reading", "robust-design", "practice-lenient"]);
export const DBR_STATUS_RE = /^(proposed|adopted|confirmed|withdrawn|superseded by (DBR-\d{3}))$/;
export const DBR_FIELDS = [
  "Status",
  "Basis",
  "Question",
  "Frameworks",
  "Readings",
  "Adopted",
  "Why no further answer was sought",
  "Criteria",
  "Evidence",
  "Design",
  "Change control",
  "Cost",
  "Risk if wrong",
  "Revisit if",
  "Controller visibility",
  "Confirmation needed from",
  "Adopted by",
  "Confirmed by",
  "Analysis",
  "History",
] as const;
/** The five criteria of design-basis-method.md §4, by number and label. */
export const DBR_CRITERIA = ["interpretive", "one stricter reading", "minor", "reversible", "recorded"] as const;
/** Controller-side roles that may confirm (method §6). */
export const CONFIRMING_ROLE = /authori[sz]ed representative|behörig företrädare|arkivansvarig|\bPI\b|registrator/i;
/** Never a confirming party (method §6; plan §3: the DPO is consulted and never decides). */
export const NOT_CONFIRMING = /\bDPO\b|dataskyddsombud|\bowner\b|ägare|\boperator\b|operatör|processor|biträde|claude/i;
const PLACEHOLDER = /YYYY-MM-DD|DBR-nnn|CHG-nnnn|<short title>|<(?!br\s*\/?>|https?:\/\/)[a-z][^>]*>/i;
const DASH = /^[—–-]$/;

export interface DbrEntry {
  id: string;
  title: string;
  fields: Map<string, string>;
}

export interface DbrContext {
  /** progress.md: an adoption or withdrawal must be an owner direction there, naming the entry. */
  progress: string;
  /** JF-nn IDs defined in governance/frågor-till-juridisk-bedömning.md. */
  jfIds: Set<string>;
  /** Whether a repository-relative path exists (e.g. "docs/evidence/x.txt"). */
  exists: (repoRel: string) => boolean;
  /** REQ ID → its matrix row text. */
  reqRows: Map<string, string>;
  /** RDR ID → its section text. */
  rdrBodies: Map<string, string>;
}

/** Blank out fenced code blocks (the template) so the parser ignores them; keeps line numbers. */
export function stripFences(text: string): string {
  return text.replace(/^```[\s\S]*?^```[^\n]*$/gm, (block) => block.replace(/[^\n]/g, ""));
}

/** Split a table row on unescaped pipes; `\|` stays inside a cell. */
export function splitCells(line: string): string[] {
  const inner = line.trim().replace(/^\|/, "").replace(/(?<!\\)\|$/, "");
  return inner.split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, "|"));
}

function tableRows(body: string, headerOk: (cells: string[]) => boolean): string[][] | null {
  const lines = body.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const l = (lines[i] ?? "").trim();
    if (!l.startsWith("|") || !headerOk(splitCells(l))) continue;
    const rows: string[][] = [];
    for (let j = i + 1; j < lines.length; j++) {
      const r = (lines[j] ?? "").trim();
      if (!r.startsWith("|")) break;
      if (/^\|\s*:?-{3}/.test(r)) continue;
      rows.push(splitCells(r));
    }
    return rows;
  }
  return null;
}

/** The text of an `## <title>` section, without fences, and its first line number. */
function h2(text: string, title: string): { body: string; startLine: number } | null {
  const lines = text.split("\n");
  const start = lines.findIndex((l) => l.trim() === `## ${title}`);
  if (start < 0) return null;
  let end = lines.length;
  for (let j = start + 1; j < lines.length; j++) {
    if (/^## /.test(lines[j] ?? "")) {
      end = j;
      break;
    }
  }
  return { body: lines.slice(start + 1, end).join("\n"), startLine: start + 2 };
}

/** Field → template text, from the fenced block under `## Entry template`. */
export function parseTemplate(register: string): Map<string, string> {
  const sec = h2(register, "Entry template");
  const fence = sec ? /```[a-z]*\n([\s\S]*?)```/.exec(sec.body) : null;
  const rows = fence ? tableRows(fence[1] ?? "", (c) => c[0] === "Field" && c[1] === "Content") : null;
  return new Map((rows ?? []).map((r) => [r[0] ?? "", r[1] ?? ""]));
}

/** `### DBR-nnn — title` sections under `## Entries`, each with a Field | Content table. */
export function parseDbrEntries(register: string): { entries: DbrEntry[]; violations: string[] } {
  const text = stripFences(register);
  const v: string[] = [];
  const entries: DbrEntry[] = [];
  const lines = text.split("\n");
  const sec = h2(text, "Entries");
  const first = sec ? sec.startLine - 1 : -1;
  const last = sec ? first + sec.body.split("\n").length : -1;
  if (!sec) v.push("register: no ## Entries section");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i] ?? "";
    if (!/^#{1,6}/.test(line) || !/DBR-\d/.test(line)) continue;
    const inside = i >= first && i < last;
    const m = /^### (DBR-\d{3}) — (\S.*)$/.exec(line);
    if (!inside) {
      v.push(`line ${i + 1}: DBR heading outside ## Entries "${line.trim()}"`);
      continue;
    }
    if (!m) {
      v.push(`line ${i + 1}: malformed entry heading "${line.trim()}" (use "### DBR-nnn — title")`);
      continue;
    }
    let end = last;
    for (let j = i + 1; j < last; j++) {
      if (/^#{2,3} /.test(lines[j] ?? "")) {
        end = j;
        break;
      }
    }
    const body = lines.slice(i + 1, end).join("\n");
    const rows = tableRows(body, (c) => c[0] === "Field" && c[1] === "Content");
    const fields = new Map<string, string>();
    if (!rows) v.push(`${m[1]}: no "| Field | Content |" table`);
    for (const r of rows ?? []) {
      const name = r[0] ?? "";
      if (r.length > 2) v.push(`${m[1]}: field "${name}" has an unescaped pipe (write \\|)`);
      if (fields.has(name)) v.push(`${m[1]}: field "${name}" appears twice`);
      fields.set(name, r[1] ?? "");
    }
    entries.push({ id: m[1] as string, title: (m[2] as string).trim(), fields });
  }
  return { entries, violations: v };
}

/** Rows of the `## Index` table: DBR | Title | Basis | Status | Plan items. */
export function parseDbrIndex(register: string): string[][] | null {
  const sec = h2(stripFences(register), "Index");
  if (!sec) return null;
  return tableRows(sec.body, (c) => c[0] === "DBR") ?? [];
}

export function validDate(s: string): boolean {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return false;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  return d.getUTCFullYear() === Number(m[1]) && d.getUTCMonth() === Number(m[2]) - 1 && d.getUTCDate() === Number(m[3]);
}

/** Owner-direction bullets of progress.md: `- YYYY-MM-DD — **Owner direction…` with continuation lines. */
export function ownerDirections(progress: string): Array<{ date: string; text: string }> {
  const out: Array<{ date: string; text: string }> = [];
  let cur: { date: string; text: string } | null = null;
  for (const line of progress.split("\n")) {
    const m = /^- (\d{4}-\d{2}-\d{2}) — \*\*Owner direction/.exec(line);
    if (m) {
      cur = { date: m[1] as string, text: line };
      out.push(cur);
    } else if (/^(- |#)/.test(line)) {
      cur = null;
    } else if (cur) {
      cur.text += `\n${line}`;
    }
  }
  return out;
}

function namesId(text: string, id: string): boolean {
  return new RegExp(`\\b${id}\\b`).test(text);
}

/** "name, role, document reference, YYYY-MM-DD" naming a controller-side human. */
export function checkConfirmation(id: string, value: string): string[] {
  const parts = value.split(",").map((s) => s.trim());
  const name = parts[0] ?? "";
  const role = parts[1] ?? "";
  const ref = parts.slice(2, -1).join(", ");
  const date = parts[parts.length - 1] ?? "";
  const ok =
    parts.length >= 4 &&
    validDate(date) &&
    !NOT_A_HUMAN.test(name) &&
    !NOT_A_HUMAN.test(role) &&
    !NOT_A_HUMAN.test(ref) &&
    !DASH.test(ref) &&
    CONFIRMING_ROLE.test(role) &&
    !NOT_CONFIRMING.test(name) &&
    !NOT_CONFIRMING.test(role) &&
    name.toLowerCase() !== role.toLowerCase();
  return ok
    ? []
    : [`${id}: "Confirmed by" must be "name, role, document reference, YYYY-MM-DD" naming a controller-side human (authorised representative, arkivansvarig, registrator or PI; never the DPO, the owner, the operator or Claude)`];
}

export function checkDbrEntry(e: DbrEntry, ids: Set<string>, ctx: DbrContext, template: Map<string, string>): string[] {
  const v: string[] = [];
  const f = (k: string) => (e.fields.get(k) ?? "").trim();
  for (const k of DBR_FIELDS) {
    if (!e.fields.has(k)) v.push(`${e.id}: missing field "${k}"`);
    else if (!f(k)) v.push(`${e.id}: field "${k}" is empty`);
  }
  for (const k of e.fields.keys()) {
    if (!(DBR_FIELDS as readonly string[]).includes(k)) v.push(`${e.id}: unknown field "${k}"`);
  }
  for (const [k, val] of e.fields) {
    if (PLACEHOLDER.test(val)) v.push(`${e.id}: field "${k}" still holds a template placeholder`);
    else if (val.trim() && template.get(k) === val.trim() && !["Status", "Adopted by", "Confirmed by"].includes(k)) {
      v.push(`${e.id}: field "${k}" is the template text`);
    }
  }
  if (PLACEHOLDER.test(e.title)) v.push(`${e.id}: title still holds a template placeholder`);

  const status = f("Status");
  const sm = DBR_STATUS_RE.exec(status);
  const sup = sm?.[2];
  if (!sm) v.push(`${e.id}: unknown status "${status}"`);
  else if (sup === e.id) v.push(`${e.id}: superseded by itself`);
  else if (sup && !ids.has(sup)) v.push(`${e.id}: superseded by unknown ${sup}`);

  const basis = f("Basis");
  if (!DBR_BASES.has(basis)) v.push(`${e.id}: unknown basis "${basis}"`);

  if (basis === "stricter-reading") {
    const crit = f("Criteria");
    DBR_CRITERIA.forEach((label, i) => {
      const m = new RegExp(`(?:^|[;\\s])${i + 1}\\.?\\s+${label}:\\s*([^;]*)`, "i").exec(crit);
      const answer = (m?.[1] ?? "").trim();
      const ok = i < 4 ? /^(yes|ja)\b/i.test(answer) : /\bthis entry\b|^(yes|ja)\b/i.test(answer);
      if (!ok) v.push(`${e.id}: stricter-reading entry does not answer criterion ${i + 1} (${label}) with "yes"`);
    });
    const pd = /(\d+(?:[.,]\d+)?)\s*(?:PD|person-days?)\b/i.exec(f("Cost"));
    if (!pd) v.push(`${e.id}: stricter-reading entry states no cost in person-days (PD)`);
    else if (Number((pd[1] as string).replace(",", ".")) > DBR_THRESHOLD_PD) {
      v.push(`${e.id}: stricter-reading cost ${pd[1]} PD is above the ${DBR_THRESHOLD_PD} PD threshold (use robust-design)`);
    }
  }

  const evidence = f("Evidence");
  if (evidence) {
    const paths = evidence.match(/(?:\.\.\/)*evidence\/[^\s"'`;,)<>]+/g) ?? [];
    const urls = evidence.match(/https?:\/\/[^\s)>"]+/g) ?? [];
    if (paths.length === 0 && urls.length === 0) v.push(`${e.id}: Evidence names no file under evidence/ and no URL`);
    for (const p of paths) {
      const rel = `docs/${p.replace(/^(?:\.\.\/)+/, "").replace(/[.:]+$/, "")}`;
      if (!ctx.exists(rel)) v.push(`${e.id}: Evidence file ${rel} does not exist`);
    }
    if (urls.length > 0 && !/\d{4}-\d{2}-\d{2}/.test(evidence)) v.push(`${e.id}: Evidence cites a URL without a retrieval date`);
    if (!/["“”«»]/.test(evidence)) v.push(`${e.id}: Evidence quotes no source text`);
    if (!/checked by\s+\S/i.test(evidence)) v.push(`${e.id}: Evidence does not say who checked it`);
  }
  if ((basis === "practice" || basis === "practice-lenient") && !/\b(strong|moderate|weak)\b/i.test(`${evidence} ${f("Why no further answer was sought")}`)) {
    v.push(`${e.id}: practice entry gives no strength label (strong, moderate or weak)`);
  }

  const needed = f("Confirmation needed from");
  if (needed && (!CONFIRMING_ROLE.test(needed) || /\bDPO\b|dataskyddsombud/i.test(needed))) {
    v.push(`${e.id}: "Confirmation needed from" must name controller-side roles (authorised representative, arkivansvarig, registrator, PI), never the DPO`);
  }

  // Adoption: a dated owner direction in progress.md that names the entry (method §6).
  const by = f("Adopted by");
  const am = /^owner, progress\.md (\d{4}-\d{2}-\d{2})$/.exec(by);
  const mustBeAdopted = status === "adopted" || status === "confirmed";
  if (status === "proposed" && !DASH.test(by)) v.push(`${e.id}: a proposed entry has "Adopted by" "—"`);
  if (mustBeAdopted || (!DASH.test(by) && status !== "proposed")) {
    if (!am || !validDate(am[1] as string)) {
      v.push(`${e.id}: status "${status}" needs "Adopted by" exactly "owner, progress.md YYYY-MM-DD" with a valid date`);
    } else if (!ownerDirections(ctx.progress).some((d) => d.date === am[1] && namesId(d.text, e.id))) {
      v.push(`${e.id}: progress.md has no owner direction dated ${am[1]} that names ${e.id}`);
    }
  }

  // Confirmation (method §6): only by a controller-side human; "—" until then.
  const conf = f("Confirmed by");
  if (status === "confirmed") v.push(...checkConfirmation(e.id, conf));
  else if (status === "withdrawn" && !DASH.test(conf)) v.push(`${e.id}: a confirmed entry is never withdrawn, only superseded`);
  else if (sup && !DASH.test(conf)) v.push(...checkConfirmation(e.id, conf));
  else if (!sup && status !== "withdrawn" && !DASH.test(conf)) v.push(`${e.id}: "Confirmed by" stays "—" until the status is confirmed`);

  if (status === "withdrawn") {
    if (!/withdrawn\b\W*\S.{3,}/i.test(f("History"))) v.push(`${e.id}: withdrawn without a reason in History`);
    if (!DASH.test(by) && !ownerDirections(ctx.progress).some((d) => namesId(d.text, e.id) && /withdr/i.test(d.text))) {
      v.push(`${e.id}: an adopted entry is withdrawn only by an owner direction in progress.md that names it`);
    }
  }

  // The inquiry path runs both ways: REQ rows and RDRs in Design cite the entry (method §6, §8).
  if (status !== "withdrawn" && !sup) {
    const design = f("Design");
    for (const req of expandReqRefs(design)) {
      const row = ctx.reqRows.get(req);
      if (row === undefined) v.push(`${e.id}: Design cites undefined ${req}`);
      else if (!namesId(row, e.id)) v.push(`${e.id}: ${req} does not cite ${e.id} back`);
    }
    for (const rdr of new Set(design.match(/\bRDR-\d\d\b/g) ?? [])) {
      const body = ctx.rdrBodies.get(rdr);
      if (body === undefined) v.push(`${e.id}: Design cites undefined ${rdr}`);
      else if (!namesId(body, e.id)) v.push(`${e.id}: ${rdr} does not cite ${e.id} back`);
    }
  }

  const all = [...e.fields.values()].join(" ");
  for (const bad of new Set(all.match(/\bJF-(?:\d\d[a-z]\b|\d(?!\d))/g) ?? [])) {
    v.push(`${e.id}: malformed JF reference "${bad}" (write JF-nn x)`);
  }
  for (const jf of new Set(all.match(/\bJF-\d\d\b/g) ?? [])) {
    if (!ctx.jfIds.has(jf)) v.push(`${e.id}: cites undefined ${jf}`);
  }
  return v;
}

/** Supersession chains must end; a cycle is never valid. */
function checkCycles(entries: DbrEntry[]): string[] {
  const next = new Map<string, string>();
  for (const e of entries) {
    const m = DBR_STATUS_RE.exec((e.fields.get("Status") ?? "").trim());
    if (m?.[2]) next.set(e.id, m[2]);
  }
  const v: string[] = [];
  for (const start of next.keys()) {
    const seen = new Set<string>([start]);
    let cur = next.get(start);
    while (cur) {
      if (seen.has(cur)) {
        v.push(`${start}: supersession cycle`);
        break;
      }
      seen.add(cur);
      cur = next.get(cur);
    }
  }
  return v;
}

/** Every entry complete and valid, IDs unique, and the index matching the entries one to one. */
export function checkDbrRegister(register: string, ctx: DbrContext): string[] {
  const { entries, violations } = parseDbrEntries(register);
  const v = [...violations];
  const template = parseTemplate(register);
  const ids = new Set<string>();
  for (const e of entries) {
    if (ids.has(e.id)) v.push(`${e.id}: duplicate entry`);
    ids.add(e.id);
  }
  for (const e of entries) v.push(...checkDbrEntry(e, ids, ctx, template));
  v.push(...checkCycles(entries));

  const index = parseDbrIndex(register);
  if (index === null) {
    v.push("register: no ## Index section");
    return v;
  }
  const indexed = new Map<string, string[]>();
  for (const row of index) {
    const id = row[0] ?? "";
    if (row.length !== 5) v.push(`index: ${id} row has ${row.length} cells, not 5`);
    if (indexed.has(id)) v.push(`index: ${id} listed twice`);
    indexed.set(id, row);
  }
  for (const e of entries) {
    const row = indexed.get(e.id);
    if (!row) {
      v.push(`index: ${e.id} is missing`);
      continue;
    }
    if ((row[1] ?? "") !== e.title) v.push(`index: ${e.id} title differs from the entry`);
    if ((row[2] ?? "") !== (e.fields.get("Basis") ?? "").trim()) v.push(`index: ${e.id} basis differs from the entry`);
    if ((row[3] ?? "") !== (e.fields.get("Status") ?? "").trim()) v.push(`index: ${e.id} status differs from the entry`);
  }
  for (const id of indexed.keys()) if (!ids.has(id)) v.push(`index: ${id} has no entry`);
  return v;
}

/** DBR IDs cited in another document: defined, well formed, and listed one by one (no ranges). */
export function checkDbrCitations(docName: string, text: string, ids: Set<string>): string[] {
  const t = stripFences(text);
  const v: string[] = [];
  for (const id of new Set(t.match(/\bDBR-\d{3}\b/g) ?? [])) if (!ids.has(id)) v.push(`${docName}: cites undefined ${id}`);
  for (const bad of new Set(t.match(/\bDBR-(?!\d{3}\b)\d+\b/g) ?? [])) v.push(`${docName}: malformed DBR ID "${bad}" (use DBR-nnn)`);
  for (const r of new Set(t.match(/\bDBR-\d{3}\s*(?:…|\.\.\.|–|-)\s*(?:DBR-)?\d{3}\b/g) ?? [])) {
    v.push(`${docName}: DBR range "${r}" (list each ID)`);
  }
  return v;
}

/**
 * Production gate (method §7): a REQ row that cites a DBR entry is not
 * `implemented` or `verified` until the entry is `confirmed` (or superseded by
 * a confirmed entry), as an unapproved RDR blocks `implemented` (playbook §2.8).
 */
export function checkReqDbrGate(matrix: string, register: string): string[] {
  const { entries } = parseDbrEntries(register);
  const status = new Map(entries.map((e) => [e.id, (e.fields.get("Status") ?? "").trim()]));
  const confirmed = (id: string, depth = 0): boolean => {
    const s = status.get(id) ?? "";
    if (s === "confirmed") return true;
    const m = /^superseded by (DBR-\d{3})$/.exec(s);
    return m !== null && depth < 50 && confirmed(m[1] as string, depth + 1);
  };
  const v: string[] = [];
  for (const line of matrix.split("\n")) {
    if (!/^\| REQ-[A-Z]{3}-\d{3} \|/.test(line)) continue;
    const cells = splitRow(line);
    const st = cells[cells.length - 1] ?? "";
    if (st !== "implemented" && st !== "verified") continue;
    for (const id of new Set(line.match(/\bDBR-\d{3}\b/g) ?? [])) {
      if (!confirmed(id)) v.push(`${cells[0]}: is ${st} but ${id} is not confirmed (design-basis-method §7)`);
    }
  }
  return v;
}
