import { describe, expect, it } from "vitest";
import { containsWording, normaliseWording, readRepoFile } from "../lib/trace.ts";

/**
 * Shared wording (REQ-DOC-001, REQ-GOV-009; findings mdr-02, mdr-01). Rules that
 * several documents state must be stated in identical words, so that no copy
 * drifts. The canonical texts are copied verbatim from the coordinator's
 * sharedWording list (2026-12-10); a document must contain them after
 * normalisation (whitespace collapsed, `**`, table pipes and leading "- "
 * removed). Quote style is not normalised.
 */
export const TIER_RULE =
  "Response independence has two tiers. Tier A: no send, cancellation, timing change or alert that the system decides on its own depends on the content or the presence of a participant's response or interaction, except the tier-A exceptions listed in intended-purpose-statement §2, each with its RDR. Tier B: an action that may follow a response or interaction is taken only by a named staff member, with an audit row, or at the participant's own explicit request, and only if it is a tier-B action listed in intended-purpose-statement §2. Anything on neither list needs an RDR and a new row in intended-purpose-statement §3 first.";

export const T19_RULE =
  'Stop if `docs/regulatory/rdr-01-status.json` says `MDSW`, or still says `none` after G1 is recorded in `docs/gates.json`; if a change would edit that file (only a human sets it, with the signed memo reference); or if a change alters the intended purpose, claims, target group or intervention content, or adds a function that has no row in intended-purpose-statement §3 (RDR-01 "Revisit if").';

/*
 * Round 3 (owner-01, primary-01, primary-02): copied verbatim from the
 * coordinator's sharedWording list (round 3, 2026-12-10), keys
 * AGE-RANGE-DIRECTION, TRANSITIONAL-RULE and SAMRAD-POINTS.
 * Round 4 (citation check, 2026-12-10): AGE-RANGE-DIRECTION corrected
 * against the CONSORT-C/SPIRIT-C scope (0–19 years, SRC-GUIDE-14); the
 * dated progress.md entry with the earlier wording is kept and a restated
 * entry carries the current wording.
 */
export const AGE_RANGE_DIRECTION =
  "Age range (owner direction, 2026-12-10): plan for the approved range of 16–25 years, with 16–17-year-olds included (option C). This is the owner's direction, to be confirmed by the PI for the forskningshuvudman at G0; it is not a PI or sponsor approval. Options considered: A, 18–25 in the pilot and the RCT; B, 18–25 in the pilot and a decision at G4; C, 16–25 as approved. Option A would have removed the maturity assessment, the youth texts, any guardian path and the orosanmälan duty for participants under 18; CONSORT-C and SPIRIT-C (scope 0–19 years) might still have applied to 18–19-year-olds, which the PI would decide from the statement articles (SRC-GUIDE-14, EXT); but it would have departed from the approved application (SRC-APP-10) and narrowed its target group.";

export const TRANSITIONAL_RULE =
  "SFS 2026:1229 transitional rule (primary text on file; EXT until a named human verifies): the amended Etikprövningslagen enters into force on 2027-07-01. Research approved before that date keeps the older provisions, except that the new 27 and 35 §§ and the new 35 a § apply. Research whose application was submitted to Etikprövningsmyndigheten before that date also keeps the older provisions, except that the new 18, 27 and 35 §§ and the new 35 a § apply. The trigger is the date the ethics application is submitted and, for approved research, the approval date, not the consent date or the start of the research. The pilot application (G2, target 2027-03-31) therefore falls under the older provisions, with the new 18 § if it is approved on or after 2027-07-01. The RCT application (G4, 2027-10 to 2027-12) falls under the new law in full. An ändringsansökan for the pilot stays under the pilot's rules.";

export const SAMRAD_POINTS =
  "Samråd with Regionarkivet applies only if a Region Stockholm authority is forskningshuvudman (Q-02; RS 2019-0549 §2.1 and ARK 2026/112 §1, SRC-LAW-24 and SRC-LAW-22, EXT). It is requested at G0, before the operator agreement is signed, and must be tillstyrkt before the system is taken into use at G3; the production instance holds no study record before then. A new samråd is needed before a change of storage (hosting, backup or SMS provider, a database major-version migration or the archive export format), before an authority-specific gallring decision, before records are lent to another authority, before a change of huvudman or operating arrangement, and before decommissioning at G7, with the archive plan submitted at G4. If KI is forskningshuvudman, KI's own rules and Riksarkivet's föreskrifter apply instead (SRC-LAW-25).";

const TIER_DOCS = ["docs/intended-purpose-statement.md", "docs/implementation-plan.md", "CLAUDE.md", "docs/claude-code-playbook.md"];
const T19_DOCS = ["docs/claude-code-playbook.md", "CLAUDE.md"];
const AGE_DOCS = ["docs/implementation-plan.md", "docs/regulatory-decision-records.md", "docs/progress.md"];
const TRANSITIONAL_DOCS = ["docs/implementation-plan.md", "docs/regulatory-decision-records.md", "docs/traceability-matrix.md"];
const SAMRAD_DOCS = ["docs/implementation-plan.md", "docs/regulatory-decision-records.md"];

describe("REQ-DOC-001 REQ-GOV-009: shared wording is identical across documents", () => {
  it.each(TIER_DOCS)("REQ-DOC-001 REQ-GOV-009: %s states the two-tier response-independence rule verbatim", (doc) => {
    expect(containsWording(readRepoFile(doc), TIER_RULE)).toBe(true);
  });

  it.each(T19_DOCS)("REQ-DOC-001 REQ-GOV-009: %s states tripwire T19 verbatim", (doc) => {
    expect(containsWording(readRepoFile(doc), T19_RULE)).toBe(true);
  });
});

describe("REQ-DOC-001: round-3 shared wording is identical across documents", () => {
  it.each(AGE_DOCS)("REQ-DOC-001 REQ-GOV-003: %s states the owner's age-range direction and its PI-confirmation caveat verbatim", (doc) => {
    expect(containsWording(readRepoFile(doc), AGE_RANGE_DIRECTION)).toBe(true);
  });

  it.each(TRANSITIONAL_DOCS)("REQ-DOC-001 REQ-GOV-003: %s states the SFS 2026:1229 transitional rule verbatim", (doc) => {
    expect(containsWording(readRepoFile(doc), TRANSITIONAL_RULE)).toBe(true);
  });

  it.each(SAMRAD_DOCS)("REQ-DOC-001 REQ-DAT-008: %s states the samråd points verbatim", (doc) => {
    expect(containsWording(readRepoFile(doc), SAMRAD_POINTS)).toBe(true);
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

  it("REQ-DOC-001 REQ-GOV-003: rejects the age-range direction without its PI-confirmation caveat (fixture)", () => {
    const caveat = "to be confirmed by the PI for the forskningshuvudman at G0";
    expect(AGE_RANGE_DIRECTION).toContain(caveat);
    expect(containsWording(AGE_RANGE_DIRECTION.replace(caveat, ""), AGE_RANGE_DIRECTION)).toBe(false);
  });

  it("REQ-DOC-001: does not normalise quote style", () => {
    expect(containsWording(T19_RULE.replace('"Revisit if"', "“Revisit if”"), T19_RULE)).toBe(false);
  });

  it("REQ-DOC-001: normalisation collapses whitespace and strips markup", () => {
    expect(normaliseWording("- **A**  b\n| c |")).toBe("A b c");
  });
});
