/**
 * Design basis register guard (REQ-DOC-010; docs/regulatory/design-basis-method.md §6).
 *
 * The register records every question about what a rule requires that the
 * design settled without a legal opinion or an authority's decision: by
 * existing practice, a robust design, or the stricter reading adopted by
 * design (owner direction 2026-12-10). These checks keep each entry
 * answerable in a later inquiry: complete fields, a valid status and basis,
 * the five criteria for a stricter reading, evidence with a path or URL, an
 * owner adoption traceable to progress.md, a human confirmation, and an index
 * that matches the entries.
 */
import { NOT_A_HUMAN } from "./trace.ts";

export const DBR_BASES = new Set(["practice", "stricter-reading", "robust-design", "practice-lenient"]);
export const DBR_STATUS_RE = /^(proposed|adopted|confirmed|relaxed|withdrawn|superseded by (DBR-\d{3}))$/;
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
  "Cost",
  "Risk if wrong",
  "Revisit if",
  "Controller visibility",
  "Adopted by",
  "Confirmed by",
  "Analysis",
  "History",
] as const;
/** The five criteria of design-basis-method.md §4, by number and label. */
export const DBR_CRITERIA = ["interpretive", "one stricter reading", "minor", "reversible", "recorded"] as const;
const PLACEHOLDER = /YYYY-MM-DD|DBR-nnn|<short title>|<[a-z][^>]*>/;

export interface DbrEntry {
  id: string;
  title: string;
  fields: Map<string, string>;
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

/** The `## Entries` part of the register: `### DBR-nnn — title` sections with a Field | Content table. */
export function parseDbrEntries(register: string): { entries: DbrEntry[]; violations: string[] } {
  const text = stripFences(register);
  const v: string[] = [];
  const entries: DbrEntry[] = [];
  const lines = text.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i] ?? "";
    if (!/^###\s+DBR/.test(line)) continue;
    const m = /^### (DBR-\d{3}) — (\S.*)$/.exec(line);
    if (!m) {
      v.push(`line ${i + 1}: malformed entry heading "${line.trim()}" (use "### DBR-nnn — title")`);
      continue;
    }
    let end = lines.length;
    for (let j = i + 1; j < lines.length; j++) {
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
      if (fields.has(name)) v.push(`${m[1]}: field "${name}" appears twice`);
      fields.set(name, r[1] ?? "");
    }
    entries.push({ id: m[1] as string, title: (m[2] as string).trim(), fields });
  }
  return { entries, violations: v };
}

/** Rows of the `## Index` table: DBR | Title | Basis | Status | Plan items. */
export function parseDbrIndex(register: string): string[][] {
  const text = stripFences(register);
  const m = /^## Index\s*$/m.exec(text);
  if (!m) return [];
  const rest = text.slice(m.index + m[0].length);
  const end = /^## /m.exec(rest);
  const section = end ? rest.slice(0, end.index) : rest;
  return tableRows(section, (c) => c[0] === "DBR") ?? [];
}

export interface DbrContext {
  /** progress.md: an adopted entry must be named there with its date. */
  progress: string;
  /** JF-nn IDs defined in governance/frågor-till-juridisk-bedömning.md. */
  jfIds: Set<string>;
}

export function checkDbrEntry(e: DbrEntry, ids: Set<string>, ctx: DbrContext): string[] {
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
  }
  if (PLACEHOLDER.test(e.title)) v.push(`${e.id}: title still holds a template placeholder`);

  const status = f("Status");
  const sm = DBR_STATUS_RE.exec(status);
  if (!sm) v.push(`${e.id}: unknown status "${status}"`);
  else if (sm[2] && !ids.has(sm[2])) v.push(`${e.id}: superseded by unknown ${sm[2]}`);
  else if (sm[2] === e.id) v.push(`${e.id}: superseded by itself`);

  const basis = f("Basis");
  if (!DBR_BASES.has(basis)) v.push(`${e.id}: unknown basis "${basis}"`);

  if (basis === "stricter-reading") {
    const crit = f("Criteria");
    DBR_CRITERIA.forEach((label, i) => {
      const re = new RegExp(`(?:^|[;\\s])${i + 1} ${label}:\\s*\\S`, "i");
      if (!re.test(crit)) v.push(`${e.id}: stricter-reading entry does not answer criterion ${i + 1} (${label})`);
    });
  }

  const evidence = f("Evidence");
  if (evidence && !/evidence\/|https?:\/\//.test(evidence)) {
    v.push(`${e.id}: Evidence names no file under evidence/ and no URL`);
  }

  const adopted = /^(adopted|confirmed|relaxed)$/.test(status) || (sm?.[2] !== undefined);
  if (adopted) {
    const by = f("Adopted by");
    const dm = /progress\.md\s+(\d{4}-\d{2}-\d{2})/.exec(by);
    if (!/\bowner\b/i.test(by) || !dm) {
      v.push(`${e.id}: status "${status}" needs "Adopted by" naming the owner and "progress.md YYYY-MM-DD"`);
    } else if (!ctx.progress.includes(e.id) || !ctx.progress.includes(dm[1] as string)) {
      v.push(`${e.id}: progress.md does not record the owner's adoption (${e.id}, ${dm[1]})`);
    }
  }

  if (status === "confirmed") {
    const parts = f("Confirmed by").split(",").map((s) => s.trim());
    const dateOk = /^\d{4}-\d{2}-\d{2}$/.test(parts[parts.length - 1] ?? "");
    if (parts.length < 4 || !dateOk || NOT_A_HUMAN.test(parts[0] ?? "") || NOT_A_HUMAN.test(parts[1] ?? "")) {
      v.push(`${e.id}: confirmed needs "Confirmed by: name, role, document reference, YYYY-MM-DD" naming a human`);
    }
  }

  for (const jf of new Set([...e.fields.values()].join(" ").match(/\bJF-\d\d\b/g) ?? [])) {
    if (!ctx.jfIds.has(jf)) v.push(`${e.id}: cites undefined ${jf}`);
  }
  return v;
}

/** Every entry complete and valid, IDs unique, and the index matching the entries one to one. */
export function checkDbrRegister(register: string, ctx: DbrContext): string[] {
  const { entries, violations } = parseDbrEntries(register);
  const v = [...violations];
  const ids = new Set<string>();
  for (const e of entries) {
    if (ids.has(e.id)) v.push(`${e.id}: duplicate entry`);
    ids.add(e.id);
  }
  for (const e of entries) v.push(...checkDbrEntry(e, ids, ctx));

  const index = parseDbrIndex(register);
  if (!/^## Index\s*$/m.test(stripFences(register))) v.push("register: no ## Index section");
  const indexed = new Map<string, string[]>();
  for (const row of index) {
    const id = row[0] ?? "";
    if (indexed.has(id)) v.push(`index: ${id} listed twice`);
    indexed.set(id, row);
  }
  for (const e of entries) {
    const row = indexed.get(e.id);
    if (!row) {
      v.push(`index: ${e.id} is missing`);
      continue;
    }
    if ((row[2] ?? "") !== (e.fields.get("Basis") ?? "").trim()) v.push(`index: ${e.id} basis differs from the entry`);
    if ((row[3] ?? "") !== (e.fields.get("Status") ?? "").trim()) v.push(`index: ${e.id} status differs from the entry`);
  }
  for (const id of indexed.keys()) if (!ids.has(id)) v.push(`index: ${id} has no entry`);
  return v;
}

/** DBR IDs cited in another document must exist in the register. */
export function checkDbrCitations(docName: string, text: string, ids: Set<string>): string[] {
  return [...new Set(stripFences(text).match(/\bDBR-\d{3}\b/g) ?? [])]
    .filter((id) => !ids.has(id))
    .map((id) => `${docName}: cites undefined ${id}`);
}
