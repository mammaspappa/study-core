import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { checkInternalLinks, checkVersionedDoc, listMarkdown } from "../lib/docs.ts";
import { repoRoot } from "../lib/trace.ts";

/**
 * Documents that are signed, submitted or delivered to the controller carry a
 * version header and a history table (REQ-DOC-002). Working documents (the
 * plan, the matrix, the playbook, progress.md and the source-verification
 * checklist) are versioned by git commit and tag (design simplification cut 49).
 */
function versionedDocs(): string[] {
  const top = ["docs/regulatory-decision-records.md", "docs/intended-purpose-statement.md"];
  const dirs = ["docs/adr", "docs/regulatory", "docs/governance", "docs/system-description", "docs/correspondence"];
  const nested = dirs.flatMap((d) => listMarkdown(repoRoot, d));
  return [...top, ...nested].filter((rel) => !/(^|\/)(README|.*-template)\.md$/.test(rel));
}

describe("REQ-DOC-002: compliance documents are versioned and linked correctly", () => {
  it("REQ-DOC-002: every versioned document has a version header and a history row", () => {
    const violations = versionedDocs().flatMap((rel) =>
      checkVersionedDoc({ rel, text: fs.readFileSync(`${repoRoot}/${rel}`, "utf8") }),
    );
    expect(violations).toEqual([]);
  });

  it("REQ-DOC-002: internal Markdown links resolve (outside evidence snapshots)", () => {
    const all = [...listMarkdown(repoRoot, "docs"), "CLAUDE.md", "README.md"].filter(
      (rel) => !rel.startsWith("docs/evidence/"),
    );
    const violations = all.flatMap((rel) =>
      checkInternalLinks({ rel, text: fs.readFileSync(`${repoRoot}/${rel}`, "utf8") }, fs.existsSync, repoRoot),
    );
    expect(violations).toEqual([]);
  });
});

describe("REQ-DOC-002: the checks catch broken documents (fixtures)", () => {
  it("REQ-DOC-002: flags a missing version header and history", () => {
    expect(checkVersionedDoc({ rel: "x.md", text: "# Title\n\nNo header here.\n" })).toEqual([
      "x.md: no version header in the first 40 lines",
      "x.md: no history section (History / Versionshistorik / Granskningshistorik)",
    ]);
  });

  it("REQ-DOC-002: flags an empty history table", () => {
    const text = "# T\n\n**Version:** 0.1\n\n## Versionshistorik\n\n| Datum | Version | Ändring |\n|---|---|---|\n";
    expect(checkVersionedDoc({ rel: "y.md", text })).toEqual(["y.md: history section has no table row"]);
  });

  it("REQ-DOC-002: accepts a Swedish document with Versionshistorik", () => {
    const text = "# T\n\nVersion: 0.1 (UTKAST)\n\n## Versionshistorik\n\n| Datum | Version | Ändring |\n|---|---|---|\n| 2026-12-10 | 0.1 | Första utkast |\n";
    expect(checkVersionedDoc({ rel: "z.md", text })).toEqual([]);
  });

  it("REQ-DOC-002: flags a broken relative link", () => {
    const v = checkInternalLinks({ rel: "docs/a.md", text: "see [b](b.md) and [web](https://x.se)" }, () => false, "/r");
    expect(v).toEqual(["docs/a.md: broken link → b.md"]);
  });
});
