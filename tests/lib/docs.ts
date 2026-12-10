/**
 * Checks on versioned compliance documents (REQ-DOC-002): a version header,
 * a history table with at least one row, and internal links that resolve.
 */
import fs from "node:fs";
import path from "node:path";

export interface DocFile {
  rel: string;
  text: string;
}

const VERSION_RE = /^(?:\*\*Version(?:[^*]*)?:\*\*|Version:|- Version:|\*\*Version\*\*:)\s*\S+/im;
const HISTORY_RE =
  /^#{2,3}\s+(?:\d+\.\s+)?(?:History|Review History|Version history|Historik|Versionshistorik|Granskningshistorik)\b.*$/im;

export function checkVersionedDoc(doc: DocFile): string[] {
  const v: string[] = [];
  const head = doc.text.split("\n").slice(0, 40).join("\n");
  if (!VERSION_RE.test(head)) v.push(`${doc.rel}: no version header in the first 40 lines`);
  const h = HISTORY_RE.exec(doc.text);
  if (!h) {
    v.push(`${doc.rel}: no history section (History / Versionshistorik / Granskningshistorik)`);
  } else {
    const after = doc.text.slice(h.index + h[0].length);
    const tableRows = after
      .split("\n")
      .filter((l) => /^\|/.test(l.trim()) && !/^\|\s*-{3}/.test(l.trim()));
    // header row + at least one data row
    if (tableRows.length < 2) v.push(`${doc.rel}: history section has no table row`);
  }
  return v;
}

/** Relative Markdown links `[text](target)` must resolve to an existing file. */
export function checkInternalLinks(doc: DocFile, exists: (abs: string) => boolean, rootDir: string): string[] {
  const v: string[] = [];
  const linkRe = /\]\(([^)\s]+)\)/g;
  let m: RegExpExecArray | null;
  while ((m = linkRe.exec(doc.text)) !== null) {
    const href = m[1] ?? "";
    if (/^(https?:|mailto:|#)/.test(href)) continue;
    const target = href.split("#")[0] ?? "";
    if (!target) continue;
    const abs = path.resolve(rootDir, path.dirname(doc.rel), target);
    if (!exists(abs)) v.push(`${doc.rel}: broken link → ${href}`);
  }
  return v;
}

export function listMarkdown(rootDir: string, relDir: string): string[] {
  const abs = path.join(rootDir, relDir);
  if (!fs.existsSync(abs)) return [];
  const out: string[] = [];
  for (const entry of fs.readdirSync(abs, { withFileTypes: true })) {
    const rel = path.join(relDir, entry.name);
    if (entry.isDirectory()) out.push(...listMarkdown(rootDir, rel));
    else if (entry.name.endsWith(".md")) out.push(rel);
  }
  return out.sort();
}
