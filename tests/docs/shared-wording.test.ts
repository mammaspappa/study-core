import { describe, expect, it } from "vitest";
import { containsWording, normaliseWording, readRepoFile } from "../lib/trace.ts";

/**
 * Shared wording (REQ-DOC-001, REQ-GOV-009; findings mdr-02, mdr-01). Rules that
 * several documents state must be stated in identical words, so that no copy
 * drifts. The canonical texts are copied verbatim from the coordinator's
 * sharedWording list (2026-12-10); a document must contain them after
 * normalisation (whitespace collapsed, `**`, table pipes and leading "- "
 * removed). Quote style is not normalised.
 * Since design simplification cut 49 only the two-tier rule and T19 are locked
 * word for word; other rules are stated once and referred to.
 */
export const TIER_RULE =
  "Response independence has two tiers. Tier A: no send, cancellation, timing change or alert that the system decides on its own depends on the content or the presence of a participant's response or interaction, except the tier-A exceptions listed in intended-purpose-statement §2, each with its RDR. Tier B: an action that may follow a response or interaction is taken only by a named staff member, with an audit row, or at the participant's own explicit request, and only if it is a tier-B action listed in intended-purpose-statement §2. Anything on neither list needs an RDR and a new row in intended-purpose-statement §3 first.";

export const T19_RULE =
  'Stop if `docs/regulatory/rdr-01-status.json` says `MDSW`, or still says `none` after G1 is recorded in `docs/gates.json`; if a change would edit that file (only a human sets it, with the signed memo reference); or if a change alters the intended purpose, claims, target group or intervention content, or adds a function that has no row in intended-purpose-statement §3 (RDR-01 "Revisit if").';

const TIER_DOCS = ["docs/intended-purpose-statement.md", "docs/implementation-plan.md", "CLAUDE.md", "docs/claude-code-playbook.md"];
const T19_DOCS = ["docs/claude-code-playbook.md", "CLAUDE.md"];

describe("REQ-DOC-001 REQ-GOV-009: shared wording is identical across documents", () => {
  it.each(TIER_DOCS)("REQ-DOC-001 REQ-GOV-009: %s states the two-tier response-independence rule verbatim", (doc) => {
    expect(containsWording(readRepoFile(doc), TIER_RULE)).toBe(true);
  });

  it.each(T19_DOCS)("REQ-DOC-001 REQ-GOV-009: %s states tripwire T19 verbatim", (doc) => {
    expect(containsWording(readRepoFile(doc), T19_RULE)).toBe(true);
  });
});

describe("REQ-DOC-001: the shared-wording check catches drift (fixtures)", () => {
  it("REQ-DOC-001: accepts the rule split over lines, in bold, in a list item or a table cell", () => {
    const [first, ...rest] = TIER_RULE.split(". ");
    expect(containsWording(`- **${first}.**\n  ${rest.join(". ")}`, TIER_RULE)).toBe(true);
    expect(containsWording(`| T3 | ${TIER_RULE} | RC-03 |`, TIER_RULE)).toBe(true);
  });

  it("REQ-DOC-001: rejects a reworded copy", () => {
    expect(containsWording(TIER_RULE.replace("named staff member", "staff member"), TIER_RULE)).toBe(false);
    expect(containsWording(T19_RULE.replace("`MDSW`", "MDSW"), T19_RULE)).toBe(false);
  });

  it("REQ-DOC-001: does not normalise quote style", () => {
    expect(containsWording(T19_RULE.replace('"Revisit if"', "“Revisit if”"), T19_RULE)).toBe(false);
  });

  it("REQ-DOC-001: normalisation collapses whitespace and strips markup", () => {
    expect(normaliseWording("- **A**  b\n| c |")).toBe("A b c");
  });
});
