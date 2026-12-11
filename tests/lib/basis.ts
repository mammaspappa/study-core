/**
 * Design basis register guard (REQ-DOC-010; docs/regulatory/design-basis-method.md §6–§7).
 *
 * The register records each question about what a rule requires that the
 * design proposes to settle without a legal opinion or an authority's
 * decision. The basis is existing practice, a robust design, the stricter
 * reading (owner direction 2026-12-10), or a lenient practice put to the
 * controller.
 *
 * These checks keep each entry answerable in a later inquiry:
 *
 * - **Fields and IDs:** every field is filled, with no template text or
 *   placeholder left; IDs run from DBR-001 without a gap.
 * - **History:** dated lines, the first naming the method version.
 * - **Stricter-reading entries:** a "yes" to all five criteria; a one-off
 *   cost within the threshold and negligible recurring effort.
 * - **Evidence:** a filed file with a matching SHA-256 or a URL with its
 *   retrieval date; a quote; the checker and the check date.
 * - **Practice entries:** a level 1–3 source rated strong or moderate.
 * - **Route not taken:** the entry names the route and its rough cost.
 * - **Change control:** an existing CHG or "n/a (…)"; for an archive entry,
 *   its RDR-18 pt 11 row; a checkable revisit trigger.
 * - **Adoption:** an "Adopts: DBR-…" clause in a dated owner direction, given
 *   after the owner adopted the method.
 * - **Confirmation:** each needed controller-side role covered by a named
 *   human, never the DPO, the owner, the operator or Claude Code. The needed
 *   roles must include the framework roles of method §6.
 * - **Lifecycle:** supersession and withdrawal follow method §6.
 * - **Back-citation:** the REQ rows, RDRs and plan §15 Q rows the entry names
 *   cite it back; an adopted entry names at least one REQ row (the
 *   production gate).
 * - **Index and deliveries:** the index matches the entries; the delivery
 *   table is well formed.
 * - **Production gate:** no REQ row derives to `implemented` or `verified`
 *   on an unconfirmed entry (OD-1; the status is derived in trace.ts).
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

/** Confirming roles of method §6, canonical names. */
export type Role = "authorised representative" | "arkivansvarig" | "registrator" | "PI" | "issuer";
const ROLE_RE = /^(?:the\s+)?(authori[sz]ed representative|behörig företrädare|arkivansvarig|registrator|PI|issuer|utfärdare)(?:\s*\([^)]*\))?$/i;
export function roleOf(s: string): Role | null {
  const m = ROLE_RE.exec(s.trim());
  if (!m) return null;
  const r = (m[1] ?? "").toLowerCase();
  if (r.startsWith("authori") || r === "behörig företrädare") return "authorised representative";
  if (r === "issuer" || r === "utfärdare") return "issuer";
  if (r === "pi") return "PI";
  return r as Role;
}
/** Never a confirming party (method §6; plan §3: the DPO is consulted and never decides). */
export const NOT_CONFIRMING = /\bDPO\b|dataskyddsombud|(?<!\p{L})(?:owner|ägaren?)(?!\p{L})|\boperator\b|operatör|processor|biträde|\bClaude Code\b|^\s*Claude\s*$/iu;
const PLACEHOLDER_NAME = /^(?:N\.?\s?N\.?|X+|\?+|Förnamn Efternamn|Firstname Lastname|NAME)$/i;
const PLACEHOLDER =
  /YYYY-MM-DD|DBR-nnn|CHG-nnnn|\bJF-nn\b|\bQ-nn\b|\bRDR-nn\b|REQ-…|\bT-n\b|\bNAME\b|<short title>|<(?!br\s*\/?>|https?:\/\/)[a-z][^>]*>/i;
const DASH = /^[—–-]$/;
const PD = /(\d+(?:[.,]\d+)?)\s*(?:PD|person-days?)\b/gi;

export interface DbrEntry {
  id: string;
  title: string;
  fields: Map<string, string>;
}

export interface DbrContext {
  /** progress.md: adoption and withdrawal are clauses in dated owner directions there. */
  progress: string;
  /** JF-nn IDs defined in governance/frågor-till-juridisk-bedömning.md. */
  jfIds: Set<string>;
  /** Whether a repository-relative path is an existing file (e.g. "docs/evidence/x.txt"). */
  isFile: (repoRel: string) => boolean;
  /** SHA-256 (hex) of a repository-relative file. */
  sha256: (repoRel: string) => string;
  /** REQ ID → its matrix row text. */
  reqRows: Map<string, string>;
  /** RDR ID → its section text. */
  rdrBodies: Map<string, string>;
  /** Q ID → its plan §15 row text. */
  qRows: Map<string, string>;
  /** Q ID → the "Svarar" cell of the G0 pack §7 register (who answers). */
  qAnswerers: Map<string, string>;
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

/** The text of an `## <title>` section and the 1-based line of its first body line. */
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
    const m = /^### (DBR-\d{3}) — (\S.*)$/.exec(line);
    if (!(i >= first && i < last)) {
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
    const rows = tableRows(lines.slice(i + 1, end).join("\n"), (c) => c[0] === "Field" && c[1] === "Content");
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

/**
 * Owner-direction bullets of progress.md: `- YYYY-MM-DD — **Owner direction…`
 * and their continuation lines up to the first blank line. Paragraphs Claude
 * Code adds after a blank line are not the owner's direction.
 */
export function ownerDirections(progress: string): Array<{ date: string; text: string }> {
  const out: Array<{ date: string; text: string }> = [];
  let cur: { date: string; text: string } | null = null;
  for (const line of progress.split("\n")) {
    const m = /^- (\d{4}-\d{2}-\d{2}) — \*\*Owner direction/.exec(line);
    if (m) {
      cur = { date: m[1] as string, text: line };
      out.push(cur);
    } else if (cur && line.trim() !== "" && !/^(- |#)/.test(line)) {
      cur.text += `\n${line}`;
    } else {
      cur = null;
    }
  }
  return out;
}

/** IDs listed in a clause such as `Adopts: DBR-001, DBR-002 and DBR-004.` */
export function clauseIds(text: string, verb: "Adopts" | "Withdraws"): Set<string> {
  const out = new Set<string>();
  for (const m of text.matchAll(new RegExp(`\\b${verb}:\\s*([^.\\n]*)`, "g"))) {
    for (const id of (m[1] ?? "").match(/\bDBR-\d{3}\b/g) ?? []) out.add(id);
  }
  return out;
}

const idIn = (text: string, id: string) => new RegExp(`\\b${id}\\b`).test(text);

/**
 * Frameworks that make an entry an archive entry (method §6): archive law and
 * gallring, Riksarkivet's föreskrifter (RA-FS), KI's dokumenthanteringsplan and
 * the archive source rows SRC-LAW-05, SRC-LAW-25 and SRC-LAW-29 (KI re-base,
 * owner direction 2026-12-11). Such an entry needs the arkivansvarig and an
 * "RDR-18 pt 11 row N". The Region patterns (BG-plan, ARK 20nn) stay, so that an
 * entry drafted under the Region regime is still caught.
 */
export const ARCHIVE_FRAMEWORK_RE = /arkiv|BG-plan|\bARK 20|gallring|RA-FS|dokumenthanteringsplan|SRC-LAW-(?:05|25|29)\b/i;

/** Roles method §6 requires for the entry's frameworks, Q rows and basis. */
export function requiredRoles(e: DbrEntry, ctx: DbrContext): Set<Role> {
  const fw = e.fields.get("Frameworks") ?? "";
  const need = new Set<Role>();
  if (/GDPR|dataskydd|2016\/679|SRC-LAW-0[23]\b/i.test(fw)) need.add("authorised representative");
  if (ARCHIVE_FRAMEWORK_RE.test(fw)) need.add("arkivansvarig");
  if (/OSL 5 kap|registrering/i.test(fw)) need.add("registrator");
  if (/ethics approval|etikgodkännande|etikprövning|2003:460|SRC-LAW-01\b/i.test(fw)) need.add("PI");
  if (/\bMDR\b|intended purpose|avsiktsförklaring/i.test(fw)) {
    need.add("issuer");
    need.add("PI");
  }
  if ((e.fields.get("Basis") ?? "").trim() === "practice-lenient") need.add("authorised representative");
  for (const q of new Set((e.fields.get("Question") ?? "").match(/\bQ-\d\d\b/g) ?? [])) {
    const who = ctx.qAnswerers.get(q) ?? "";
    if (/registrator/i.test(who)) need.add("registrator");
    else if (/\bPUA\b/.test(who)) need.add("authorised representative");
    // Separate test: "KI:s arkivansvarig" maps to the arkivansvarig; "(PUA)" still adds the authorised representative.
    if (/arkivansvarig/i.test(who)) need.add("arkivansvarig");
    if (/\bPI\b/.test(who)) need.add("PI");
  }
  return need;
}

/** "name, role, document reference, YYYY-MM-DD", several separated by ";". */
export function parseConfirmations(id: string, value: string): { roles: Set<Role>; violations: string[] } {
  const roles = new Set<Role>();
  const v: string[] = [];
  for (const item of value.split(/;\s*/).filter((s) => s.trim())) {
    const parts = item.split(",").map((s) => s.trim());
    const name = parts[0] ?? "";
    const role = roleOf(parts[1] ?? "");
    const ref = parts.slice(2, -1).join(", ");
    const date = parts[parts.length - 1] ?? "";
    const ok =
      parts.length >= 4 &&
      role !== null &&
      validDate(date) &&
      /\S\s+\S/.test(name) &&
      !PLACEHOLDER_NAME.test(name) &&
      !NOT_A_HUMAN.test(name) &&
      !NOT_A_HUMAN.test(ref) &&
      !DASH.test(ref) &&
      !NOT_CONFIRMING.test(name) &&
      !NOT_CONFIRMING.test(parts[1] ?? "");
    if (ok && role) roles.add(role);
    else v.push(`${id}: confirmation "${item.trim()}" is not "name, role, document reference, YYYY-MM-DD" by a named controller-side human (authorised representative, arkivansvarig, registrator, PI, issuer; never the DPO, the owner, the operator or Claude Code)`);
  }
  return { roles, violations: v };
}

export function checkDbrEntry(e: DbrEntry, all: Map<string, DbrEntry>, ctx: DbrContext, template: Map<string, string>): string[] {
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
  else if (sup && !all.has(sup)) v.push(`${e.id}: superseded by unknown ${sup}`);
  const basis = f("Basis");
  if (!DBR_BASES.has(basis)) v.push(`${e.id}: unknown basis "${basis}"`);

  // History: dated lines, the first naming the method version (method §6).
  const history = f("History").split(/;\s*|<br>\s*/).map((s) => s.trim()).filter(Boolean);
  if (!/^\d{4}-\d{2}-\d{2} proposed under method v\d+\.\d+\b/.test(history[0] ?? "")) {
    v.push(`${e.id}: History must start "YYYY-MM-DD proposed under method vX.Y"`);
  }
  for (const h of history) {
    const d = /^(\d{4}-\d{2}-\d{2})\b/.exec(h);
    if (!d || !validDate(d[1] as string)) v.push(`${e.id}: History line "${h}" has no valid date`);
  }

  // Stricter reading: all five criteria "yes"; one-off cost within the threshold; negligible recurring effort.
  const cost = f("Cost");
  const oneOff = /one-off\s+(\d+(?:[.,]\d+)?)\s*PD/i.exec(cost);
  if (cost && !oneOff) v.push(`${e.id}: Cost must state "one-off N PD"`);
  if (cost && !/recurring:\s*(?:negligible|\d+(?:[.,]\d+)?\s*PD per year)/i.test(cost)) {
    v.push(`${e.id}: Cost must state "recurring: negligible" or "recurring: N PD per year"`);
  }
  if (basis === "stricter-reading") {
    const crit = f("Criteria");
    DBR_CRITERIA.forEach((label, i) => {
      const m = new RegExp(`(?:^|[;\\s])${i + 1}\\.?\\s+${label}:\\s*([^;]*)`, "i").exec(crit);
      const answer = (m?.[1] ?? "").trim();
      const ok = i < 4 ? /^(yes|ja)\b/i.test(answer) : /\bthis entry\b|^(yes|ja)\b/i.test(answer);
      if (!ok) v.push(`${e.id}: stricter-reading entry does not answer criterion ${i + 1} (${label}) with "yes"`);
    });
    const minor = /(?:^|[;\s])3\.?\s+minor:[^;]*/i.exec(crit)?.[0] ?? "";
    const pds = [...(oneOff ? [oneOff[1] as string] : []), ...[...minor.matchAll(PD)].map((m) => m[1] as string)].map((s) => Number(s.replace(",", ".")));
    if (pds.length && Math.max(...pds) > DBR_THRESHOLD_PD) {
      v.push(`${e.id}: stricter-reading cost ${Math.max(...pds)} PD is above the ${DBR_THRESHOLD_PD} PD threshold (re-assess under step 4 or step 6)`);
    }
    if (cost && !/recurring:\s*negligible/i.test(cost)) v.push(`${e.id}: stricter-reading entry needs "recurring: negligible"`);
  }

  // Why no further answer was sought: the route not taken and its rough cost (method §6).
  const why = f("Why no further answer was sought");
  if (why && (!/\b(confirm-fact|huvudman decision|legal opinion|rättsutlåtande)\b/i.test(why) || !/\d/.test(why))) {
    v.push(`${e.id}: "Why no further answer was sought" must name the route not taken and its rough cost`);
  }
  if (basis === "practice-lenient" && why && !/\bnot minor\b|\d+(?:[.,]\d+)?\s*PD\b/i.test(why)) {
    v.push(`${e.id}: practice-lenient entry does not say why the stricter reading is not minor`);
  }

  // Evidence (method §3, §6).
  const evidence = f("Evidence");
  if (evidence) {
    const paths = [...evidence.matchAll(/(?:\.\.\/)*evidence\/[^\s"'`;,)<>]+/g)];
    const urls = evidence.match(/https?:\/\/[^\s\/;)>"]+\.[^\s;)>"]+/g) ?? [];
    if (paths.length === 0 && urls.length === 0) v.push(`${e.id}: Evidence names no file under evidence/ and no URL`);
    for (const p of paths) {
      const rel = `docs/${(p[0] as string).replace(/^(?:\.\.\/)+/, "").replace(/[.:]+$/, "")}`;
      if (!ctx.isFile(rel)) {
        v.push(`${e.id}: Evidence file ${rel} does not exist`);
        continue;
      }
      const after = evidence.slice((p.index ?? 0) + (p[0] as string).length, (p.index ?? 0) + (p[0] as string).length + 160);
      const h = /SHA-256[: ]+([0-9a-f]{64})/i.exec(after);
      if (!h) v.push(`${e.id}: Evidence file ${rel} has no SHA-256 after it`);
      else if ((h[1] as string).toLowerCase() !== ctx.sha256(rel)) v.push(`${e.id}: Evidence file ${rel} does not match its SHA-256`);
    }
    if (urls.length > (evidence.match(/\bretrieved\s+\d{4}-\d{2}-\d{2}/gi) ?? []).length) {
      v.push(`${e.id}: Evidence cites a URL without "retrieved YYYY-MM-DD"`);
    }
    if (!/["“”«»]/.test(evidence)) v.push(`${e.id}: Evidence quotes no source text`);
    const ck = /checked by\s+[^;]+?\s+on\s+(\d{4}-\d{2}-\d{2})/i.exec(evidence);
    if (!ck || !validDate(ck[1] as string)) v.push(`${e.id}: Evidence does not say "checked by NAME on YYYY-MM-DD"`);
    if ((basis === "practice" || basis === "practice-lenient") && paths.length === 0) {
      v.push(`${e.id}: practice entry has no filed copy under evidence/ (a URL alone is not enough)`);
    }
  }
  if (basis === "practice" || basis === "practice-lenient") {
    const both = `${evidence} ${why}`;
    if (!/\blevel [123]\b/i.test(both) || !/\b(strong|moderate)\b/i.test(both)) {
      v.push(`${e.id}: practice entry needs a level 1–3 source rated strong or moderate`);
    }
  }

  // Change control (method §6): an existing CHG or "n/a (…)"; archive entries name their RDR-18 pt 11 row.
  const cc = f("Change control");
  if (cc) {
    for (const chg of new Set(cc.match(/\bCHG-\d{4}\b/g) ?? [])) {
      if (!ctx.isFile(`docs/changes/${chg}.md`)) v.push(`${e.id}: Change control cites ${chg}, which has no docs/changes/${chg}.md`);
    }
    if (!/\bCHG-\d{4}\b|^n\/a \(/i.test(cc)) v.push(`${e.id}: Change control names no CHG and is not "n/a (…)"`);
  }
  if (ARCHIVE_FRAMEWORK_RE.test(f("Frameworks")) && !/RDR-18 pt 11 row \d+/.test(`${cc} ${f("Design")}`)) {
    v.push(`${e.id}: archive entry names no RDR-18 pt 11 row`);
  }
  const rev = f("Revisit if");
  if (rev && !/\b(?:W-\d\d|Q-\d\d|JF-\d\d|RDR-\d\d|G[0-7])\b|\d{4}-\d{2}-\d{2}/.test(rev)) {
    v.push(`${e.id}: Revisit if names no checkable trigger (W-, Q-, JF-, RDR-, a gate or a date)`);
  }

  // Who must confirm (method §6).
  const neededText = f("Confirmation needed from");
  const needed = new Set<Role>();
  if (neededText) {
    for (const item of neededText.split(/[;,]\s*/).filter((s) => s.trim())) {
      const r = roleOf(item);
      if (r) needed.add(r);
      else v.push(`${e.id}: "Confirmation needed from" lists "${item.trim()}", which is not a confirming role (authorised representative, arkivansvarig, registrator, PI, issuer)`);
    }
    for (const r of requiredRoles(e, ctx)) {
      if (!needed.has(r)) v.push(`${e.id}: "Confirmation needed from" lacks the ${r} (method §6)`);
    }
  }

  // Adoption: an "Adopts:" clause in a dated owner direction, after the owner adopted the method (method §6).
  const directions = ownerDirections(ctx.progress);
  const by = f("Adopted by");
  const am = /^owner, progress\.md (\d{4}-\d{2}-\d{2})$/.exec(by);
  if (status === "proposed" && !DASH.test(by)) v.push(`${e.id}: a proposed entry has "Adopted by" "—"`);
  if (status === "adopted" || status === "confirmed" || (!DASH.test(by) && status !== "proposed")) {
    if (!am || !validDate(am[1] as string)) {
      v.push(`${e.id}: status "${status}" needs "Adopted by" exactly "owner, progress.md YYYY-MM-DD" with a valid date`);
    } else {
      if (!directions.some((d) => d.date === am[1] && clauseIds(d.text, "Adopts").has(e.id))) {
        v.push(`${e.id}: progress.md has no owner direction dated ${am[1]} with "Adopts: … ${e.id}"`);
      }
      if (!directions.some((d) => d.date <= (am[1] as string) && /\bAdopts:[^.\n]*design-basis-method/.test(d.text))) {
        v.push(`${e.id}: adopted before the owner adopted the method ("Adopts: design-basis-method …" in progress.md)`);
      }
      if (expandReqRefs(f("Design")).size === 0) v.push(`${e.id}: Design names no REQ row, so the production gate (method §7) cannot see it`);
    }
  }

  // Confirmation: by every needed role; "—" until then (method §6).
  const conf = f("Confirmed by");
  if (status === "confirmed" || (sup && !DASH.test(conf))) {
    const { roles, violations } = parseConfirmations(e.id, conf);
    v.push(...violations);
    for (const r of needed) if (!roles.has(r)) v.push(`${e.id}: not confirmed by the ${r} named in "Confirmation needed from"`);
    for (const r of roles) if (!needed.has(r)) v.push(`${e.id}: confirmed by the ${r}, which "Confirmation needed from" does not name`);
  } else if (status === "withdrawn" && !DASH.test(conf)) {
    v.push(`${e.id}: a confirmed entry is never withdrawn, only superseded`);
  } else if (!sup && status !== "withdrawn" && !DASH.test(conf)) {
    v.push(`${e.id}: "Confirmed by" stays "—" until the status is confirmed`);
  }

  // Lifecycle (method §6).
  if (sup) {
    if (!history.some((h) => new RegExp(`^\\d{4}-\\d{2}-\\d{2} superseded by ${sup}\\b\\W*\\S{3,}`).test(h))) {
      v.push(`${e.id}: History has no dated "superseded by ${sup}: reason" line`);
    }
    const target = (all.get(sup)?.fields.get("Status") ?? "").trim();
    if (!DASH.test(conf) && !/^(confirmed|superseded by DBR-\d{3})$/.test(target)) {
      v.push(`${e.id}: a confirmed entry is superseded only once ${sup} is confirmed`);
    } else if (!DASH.test(by) && !/^(adopted|confirmed|superseded by DBR-\d{3})$/.test(target)) {
      v.push(`${e.id}: an adopted entry is superseded only once ${sup} is adopted`);
    }
  }
  if (status === "withdrawn") {
    const w = history.map((h) => /^(\d{4}-\d{2}-\d{2}) withdrawn\b\W*(\S.{3,})?/.exec(h)).find(Boolean);
    if (!w || !w[2]) v.push(`${e.id}: History has no dated "withdrawn: reason" line`);
    else if (!DASH.test(by) && !directions.some((d) => d.date === w[1] && clauseIds(d.text, "Withdraws").has(e.id))) {
      v.push(`${e.id}: an adopted entry is withdrawn only by an owner direction dated ${w[1]} with "Withdraws: ${e.id}"`);
    }
  }

  // The inquiry path runs both ways (method §6, §8).
  if (status !== "withdrawn" && !sup) {
    const design = f("Design");
    for (const req of expandReqRefs(design)) {
      const row = ctx.reqRows.get(req);
      if (row === undefined) v.push(`${e.id}: Design cites undefined ${req}`);
      else if (!idIn(row, e.id)) v.push(`${e.id}: ${req} does not cite ${e.id} back`);
    }
    for (const rdr of new Set(design.match(/\bRDR-\d\d\b/g) ?? [])) {
      const body = ctx.rdrBodies.get(rdr);
      if (body === undefined) v.push(`${e.id}: Design cites undefined ${rdr}`);
      else if (!idIn(body, e.id)) v.push(`${e.id}: ${rdr} does not cite ${e.id} back`);
    }
    for (const q of new Set(f("Question").match(/\bQ-\d\d\b/g) ?? [])) {
      const row = ctx.qRows.get(q);
      if (row === undefined) v.push(`${e.id}: Question cites undefined ${q}`);
      else if (!idIn(row, e.id)) v.push(`${e.id}: plan §15 ${q} does not cite ${e.id} back ("proposed closed by ${e.id}")`);
    }
  }

  const allText = [...e.fields.values()].join(" ");
  for (const bad of new Set(allText.match(/\bJF-(?:\d\d[a-z]+\b|\d(?!\d)|\d{3,})/g) ?? [])) v.push(`${e.id}: malformed JF reference "${bad}" (write JF-nn x)`);
  for (const jf of new Set(allText.match(/\bJF-\d\d\b/g) ?? [])) if (!ctx.jfIds.has(jf)) v.push(`${e.id}: cites undefined ${jf}`);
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

/** Every entry complete and valid; IDs unique and without gaps; index and delivery table well formed. */
export function checkDbrRegister(register: string, ctx: DbrContext): string[] {
  const { entries, violations } = parseDbrEntries(register);
  const v = [...violations];
  const template = parseTemplate(register);
  const all = new Map<string, DbrEntry>();
  for (const e of entries) {
    if (all.has(e.id)) v.push(`${e.id}: duplicate entry`);
    all.set(e.id, e);
  }
  const nums = [...all.keys()].map((i) => Number(i.slice(4))).sort((a, b) => a - b);
  const gap = nums.findIndex((n, k) => n !== k + 1);
  if (gap >= 0) v.push(`register: DBR IDs must run from DBR-001 without a gap (missing DBR-${String(gap + 1).padStart(3, "0")})`);
  for (const e of entries) v.push(...checkDbrEntry(e, all, ctx, template));
  v.push(...checkCycles(entries));

  const index = parseDbrIndex(register);
  if (index === null) v.push("register: no ## Index section");
  const indexed = new Map<string, string[]>();
  for (const row of index ?? []) {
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
    const body = `${e.fields.get("Question") ?? ""} ${e.fields.get("Design") ?? ""}`;
    for (const id of (row[4] ?? "").match(/\b(?:REQ-[A-Z]{3}-\d{3}|RDR-\d\d|Q-\d\d|JF-\d\d|WP\d\d(?:-T\d\d)?)\b/g) ?? []) {
      if (!body.includes(id)) v.push(`index: ${e.id} plan item ${id} is not in the entry's Question or Design`);
    }
  }
  if (index) for (const id of indexed.keys()) if (!all.has(id)) v.push(`index: ${id} has no entry`);

  // Deliveries to the controller (method §7): filled only from the registrator's receipt.
  const del = h2(stripFences(register), "Deliveries to the controller");
  if (!del) v.push("register: no ## Deliveries to the controller section");
  else {
    const rows = tableRows(del.body, (c) => c[0] === "Register version" && c[2] === "SHA-256 of the PDF/A" && c[3] === "Registrator's reference");
    if (rows === null) v.push("register: the deliveries table needs | Register version | Date | SHA-256 of the PDF/A | Registrator's reference |");
    for (const r of rows ?? []) {
      if (r.length !== 4) v.push(`deliveries: row "${r.join(" | ")}" has ${r.length} cells, not 4`);
      if (!/^\d+\.\d+$/.test(r[0] ?? "")) v.push(`deliveries: version "${r[0]}" is not N.N`);
      if (!validDate(r[1] ?? "")) v.push(`deliveries: date "${r[1]}" is not a valid date`);
      if (!/^[0-9a-f]{64}$/.test(r[2] ?? "")) v.push(`deliveries: SHA-256 "${r[2]}" is not 64 hex characters`);
      if (!(r[3] ?? "").trim() || DASH.test(r[3] ?? "") || NOT_A_HUMAN.test(r[3] ?? "")) v.push(`deliveries: version ${r[0]} has no registrator's reference`);
    }
  }
  return v;
}

/** DBR IDs cited in another document: defined, well formed, and listed one by one (no ranges). */
export function checkDbrCitations(docName: string, text: string, ids: Set<string>): string[] {
  const t = stripFences(text);
  const v: string[] = [];
  for (const id of new Set(t.match(/\bDBR-\d{3}\b/g) ?? [])) if (!ids.has(id)) v.push(`${docName}: cites undefined ${id}`);
  for (const bad of new Set(t.match(/\bDBR-(?!\d{3}\b)\d+\b/g) ?? [])) v.push(`${docName}: malformed DBR ID "${bad}" (use DBR-nnn)`);
  for (const r of new Set(t.match(/\bDBR-\d{3}\s*(?:…|\.\.\.|–|-|\bto\b|\bthrough\b|\btill\b)\s*(?:DBR-)?\d{3}\b/g) ?? [])) {
    v.push(`${docName}: DBR range "${r}" (list each ID)`);
  }
  return v;
}

/**
 * Production gate (method §7): a REQ row that cites a DBR entry does not
 * derive to `implemented` or `verified` until the entry is `confirmed` (or
 * superseded by a confirmed entry), as an unapproved RDR holds it (playbook §2.8).
 * dbrHolds() feeds the derivation (trace.ts deriveReqStatus); checkReqDbrGate()
 * checks the derived statuses and is what the G3/G5 criteria read (OD-1).
 */
export function dbrHolds(matrix: string, register: string): Map<string, string[]> {
  const { entries } = parseDbrEntries(register);
  const status = new Map(entries.map((e) => [e.id, (e.fields.get("Status") ?? "").trim()]));
  const confirmed = (id: string, depth = 0): boolean => {
    const s = status.get(id) ?? "";
    if (s === "confirmed") return true;
    const m = /^superseded by (DBR-\d{3})$/.exec(s);
    return m !== null && depth < 50 && confirmed(m[1] as string, depth + 1);
  };
  const holds = new Map<string, string[]>();
  for (const line of matrix.split("\n")) {
    if (!/^\| REQ-[A-Z]{3}-\d{3} \|/.test(line)) continue;
    const id = splitRow(line)[0] ?? "";
    const open = [...new Set(line.match(/\bDBR-\d{3}\b/g) ?? [])].filter((d) => !confirmed(d));
    if (open.length > 0) holds.set(id, [...new Set([...(holds.get(id) ?? []), ...open])]);
  }
  return holds;
}

/** Rows that derive to `implemented` or `verified` while citing an unconfirmed entry (method §7; reads the derived status, OD-1). */
export function checkReqDbrGate(matrix: string, register: string, derived: Map<string, { status: string }>): string[] {
  const v: string[] = [];
  for (const [id, dbrs] of dbrHolds(matrix, register)) {
    const st = derived.get(id)?.status ?? "";
    if (st !== "implemented" && st !== "verified") continue;
    for (const dbr of dbrs) v.push(`${id}: derives to ${st} but ${dbr} is not confirmed (design-basis-method §7)`);
  }
  return v;
}

/** Version labels in a History table never decrease, and the header Version equals the last row (method §6). */
export function checkVersionHistory(docName: string, text: string): string[] {
  const head = /^\*\*Version:\*\*\s*(\d+\.\d+)/m.exec(text)?.[1];
  const sec = h2(text, "History");
  const rows = sec ? tableRows(sec.body, (c) => c[0] === "Date" && c[1] === "Version") ?? [] : [];
  const v: string[] = [];
  let prev = -1;
  for (const r of rows) {
    const n = Number((r[1] ?? "").replace(/^(\d+)\.(\d+)$/, (_, a, b) => String(Number(a) * 1000 + Number(b))));
    if (!Number.isFinite(n) || n < prev) v.push(`${docName}: History version "${r[1]}" is out of order`);
    prev = Math.max(prev, Number.isFinite(n) ? n : prev);
  }
  const last = rows[rows.length - 1]?.[1];
  if (head && last && head !== last) v.push(`${docName}: header Version ${head} differs from the last History row ${last}`);
  return v;
}
