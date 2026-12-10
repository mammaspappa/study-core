import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { lintParticipantText, listFiles } from "../lib/lint.ts";
import { repoRoot } from "../lib/trace.ts";

/**
 * Exemptions: EPM-approved information/consent texts and licensed instrument
 * wording must stay verbatim (EPL 16 §; RDR-06). They are exempt from the
 * terminology list but never from the claims list. Listed in
 * content/lint-exemptions.json as { "path": "...", "reason": "..." }.
 */
function exemptions(): Set<string> {
  const file = `${repoRoot}/content/lint-exemptions.json`;
  if (!fs.existsSync(file)) return new Set();
  const list = JSON.parse(fs.readFileSync(file, "utf8")) as Array<{ path: string; reason: string }>;
  return new Set(list.map((e) => e.path));
}

function participantFiles(): string[] {
  return [
    ...listFiles(repoRoot, "content", /\.(md|ya?ml|json|txt)$/),
    ...listFiles(repoRoot, "apps/web-participant", /\.(tsx?|html|eta|md)$/),
  ].filter((f) => !f.endsWith("lint-exemptions.json"));
}

describe("REQ-INT-008 REQ-MDR-005: terminology, claims and diacritics in participant-facing text", () => {
  it("REQ-INT-008 REQ-MDR-005: participant content and templates pass the lint", () => {
    const ex = exemptions();
    const hits = participantFiles().flatMap((f) =>
      lintParticipantText(f, fs.readFileSync(`${repoRoot}/${f}`, "utf8"), { exempt: ex.has(f) }),
    );
    expect(hits).toEqual([]);
  });

  it("REQ-INT-008: flags care terminology in platform-authored copy (fixture)", () => {
    const hits = lintParticipantText("f.md", "Dina svar har skickats till din behandlare.\nDin terapeut läser.", { exempt: false });
    expect(hits.map((h) => h.rule)).toEqual(["term:behandling", "term:terapi"]);
  });

  it("REQ-MDR-005 BL-32: flags efficacy claims even in exempt texts (fixture)", () => {
    const text = "KBT-i har lika bra eller bättre effekt än sömnmedicin.\nProgrammet minskar risken för sjukskrivning.";
    const hits = lintParticipantText("info.md", text, { exempt: true });
    expect(hits.map((h) => h.rule)).toEqual(["claim:as-good-as", "claim:reduces-risk"]);
  });

  it("REQ-INT-008: flags missing Swedish diacritics (fixture)", () => {
    const hits = lintParticipantText("sms.txt", "Tack for idag! Hur ar din somn?", { exempt: false });
    expect(hits.some((h) => h.rule === "diacritics")).toBe(true);
  });

  it("REQ-INT-008: accepts neutral, correctly spelled copy (fixture)", () => {
    const text = "Dag 5 av 28. Fyll i dagens lista här: https://x.se/d/abc\nSvara STOPP för att avsluta.";
    expect(lintParticipantText("ok.md", text, { exempt: false })).toEqual([]);
  });

  it("REQ-INT-008: an explicit lint-allow marker suppresses a single line", () => {
    const text = "Studien heter 'Återhämtning i handeln' (lint-allow: projektnamn med ordet patient i citat)";
    expect(lintParticipantText("x.md", "patient (lint-allow: citat)", { exempt: false })).toEqual([]);
    expect(lintParticipantText("x.md", text, { exempt: false })).toEqual([]);
  });
});
