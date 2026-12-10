import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { listMarkdown } from "../lib/docs.ts";
import { repoRoot } from "../lib/trace.ts";

/**
 * Freeze guard (REQ-DOC-003, RC-26). While docs/freeze.json declares an active
 * freeze, every changed file under a frozen path must be named in a CHG record
 * (docs/changes/CHG-nnnn.md). The CHG carries the class and the PI's
 * "ändringsansökan behövs?" assessment (implementation-plan §13).
 */
export interface Freeze {
  active: boolean;
  release: string | null;
  baseCommit: string | null;
  paths: string[];
}

function globToRegExp(glob: string): RegExp {
  const esc = glob.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*\*/g, "\u0000").replace(/\*/g, "[^/]*").replace(/\u0000/g, ".*");
  return new RegExp(`^${esc}$`);
}

export function evaluateFreeze(freeze: Freeze, changed: string[], chgTexts: string[]): string[] {
  if (!freeze.active) return [];
  const patterns = freeze.paths.map(globToRegExp);
  const frozen = changed.filter((f) => patterns.some((p) => p.test(f)));
  return frozen
    .filter((f) => !chgTexts.some((t) => t.includes(f)))
    .map((f) => `${f}: changed during freeze ${freeze.release ?? "?"} without a CHG record naming it`);
}

function readFreeze(): Freeze {
  return JSON.parse(fs.readFileSync(`${repoRoot}/docs/freeze.json`, "utf8")) as Freeze;
}

describe("REQ-DOC-003: freeze guard", () => {
  it("REQ-DOC-003: no frozen path changed without a CHG record", () => {
    const freeze = readFreeze();
    if (!freeze.active) {
      expect(freeze.active).toBe(false);
      return;
    }
    expect(freeze.baseCommit, "an active freeze must record its base commit").toBeTruthy();
    const changed = execFileSync("git", ["diff", "--name-only", `${freeze.baseCommit}..HEAD`], { cwd: repoRoot, encoding: "utf8" })
      .split("\n")
      .filter(Boolean);
    const chg = listMarkdown(repoRoot, "docs/changes")
      .filter((f) => /CHG-\d{4}\.md$/.test(f))
      .map((f) => fs.readFileSync(`${repoRoot}/${f}`, "utf8"));
    expect(evaluateFreeze(freeze, changed, chg)).toEqual([]);
  });

  it("REQ-DOC-003: blocks a frozen change without a CHG and accepts one with it (fixture)", () => {
    const freeze: Freeze = { active: true, release: "pilot-1.0", baseCommit: "abc", paths: ["content/**", "apps/web-participant/**"] };
    const changed = ["content/afa-20260248/pilot-1.0/sms.yaml", "apps/web-participant/src/day.tsx", "docs/progress.md"];
    expect(evaluateFreeze(freeze, changed, [])).toHaveLength(2);
    expect(evaluateFreeze(freeze, changed, ["Files: content/afa-20260248/pilot-1.0/sms.yaml, apps/web-participant/src/day.tsx"])).toEqual([]);
    expect(evaluateFreeze({ ...freeze, active: false }, changed, [])).toEqual([]);
  });
});
