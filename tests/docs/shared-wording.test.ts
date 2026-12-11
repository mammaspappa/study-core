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
 * Round 5 (KI re-base, owner direction 2026-12-11): SAMRAD-POINTS replaced by ARCHIVE-POINTS.
 */
export const AGE_RANGE_DIRECTION =
  "Age range (owner direction, 2026-12-10): plan for the approved range of 16–25 years, with 16–17-year-olds included (option C). This is the owner's direction, to be confirmed by the PI for the forskningshuvudman at G0; it is not a PI or sponsor approval. Options considered: A, 18–25 in the pilot and the RCT; B, 18–25 in the pilot and a decision at G4; C, 16–25 as approved. Option A would have removed the maturity assessment, the youth texts, any guardian path and the orosanmälan duty for participants under 18; CONSORT-C and SPIRIT-C (scope 0–19 years) might still have applied to 18–19-year-olds, which the PI would decide from the statement articles (SRC-GUIDE-14, EXT); but it would have departed from the approved application (SRC-APP-10) and narrowed its target group.";

export const TRANSITIONAL_RULE =
  "SFS 2026:1229 transitional rule (primary text on file; EXT until a named human verifies): the amended Etikprövningslagen enters into force on 2027-07-01. Research approved before that date keeps the older provisions, except that the new 27 and 35 §§ and the new 35 a § apply. Research whose application was submitted to Etikprövningsmyndigheten before that date also keeps the older provisions, except that the new 18, 27 and 35 §§ and the new 35 a § apply. The trigger is the date the ethics application is submitted and, for approved research, the approval date, not the consent date or the start of the research. The pilot application (G2, target 2027-03-31) therefore falls under the older provisions, with the new 18 § if it is approved on or after 2027-07-01. The RCT application (G4, 2027-10 to 2027-12) falls under the new law in full. An ändringsansökan for the pilot stays under the pilot's rules.";

export const ARCHIVE_POINTS =
  "Under the owner direction of 2026-12-11 (Karolinska Institutet is forskningshuvudman; KI confirms at G0, Q-02), the study records are treated as KI's allmänna handlingar in KI's own archive (arkivlagen 3 and 4 §§, SRC-LAW-05; JF-07 a). Region Stockholm, the medelsförvaltare named in the application, is not their huvudman, so Region Stockholm's archive rules, a samråd with Regionarkivet and its tillstyrkan, a gallringsframställan and an informationsredovisning do not apply. KI may gallra the records only under Riksarkivet's föreskrifter or decisions, unless a lag or förordning has special gallring rules (arkivförordningen 14 §). For research records that is RA-FS 1999:1 (SRC-LAW-25): KI sets the time or frist for gallring itself, always keeps the records that hold the basic facts on the project's purpose, method and results, executes no gallring before it has tried whether records must be kept for continued scientific value in the field or another field, great value for the history of science, cultural history or personal history, or great public interest, and, when setting a frist, takes into account that records are not gallrade before the results are reported and published or otherwise made public, a reasonable time for verifying them has passed and the financial account is done (5–8 §§). KI applies these rules through its dokumenthanteringsplan v1.11, whose starting point is that a record is kept and otherwise needs a särskilt gallringsbeslut (Läsanvisningar, p. 5); research records are process 4.4 (SRC-LAW-29); KI's arkivansvarig confirms how each study record type maps to it (RDR-18 pt 11). Before KI procures or takes the system into operation, KI makes sure that the system allows records to be transferred to other systems and gallrade (arkivförordningen 19 a §), and KI's preservation strategy states the formats before operation (RA-FS 2009:1 3 kap. 2 §); the archive export shows the transfer and the formats on synthetic data before G3 (WP16-T07). A change to the storage method (hosting, backup or SMS provider, a database major-version migration or the archive export format), to records-handling routines, to retention, to the huvudman or to the operating arrangement is not applied before its CHG records the answer of KI's arkivansvarig, who decides whether KI consults Riksarkivet first (arkivförordningen 6 §: samråd bör precede a change of organisation or working methods, and ska take place in good time if activity is to be transferred to a private body; plan §13). No record is gallrad without a recorded KI decision, and until KI's arkivansvarig confirms the accepted formats, archive exports contain no JSON or Markdown.";

const TIER_DOCS = ["docs/intended-purpose-statement.md", "docs/implementation-plan.md", "CLAUDE.md", "docs/claude-code-playbook.md"];
const T19_DOCS = ["docs/claude-code-playbook.md", "CLAUDE.md"];
const AGE_DOCS = ["docs/implementation-plan.md", "docs/regulatory-decision-records.md", "docs/progress.md"];
const TRANSITIONAL_DOCS = ["docs/implementation-plan.md", "docs/regulatory-decision-records.md", "docs/traceability-matrix.md"];
const ARCHIVE_DOCS = ["docs/implementation-plan.md", "docs/regulatory-decision-records.md"];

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

  it.each(ARCHIVE_DOCS)("REQ-DOC-001 REQ-DAT-008: %s states the archive points verbatim", (doc) => {
    expect(containsWording(readRepoFile(doc), ARCHIVE_POINTS)).toBe(true);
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

  it("REQ-DOC-001 REQ-DAT-008: rejects the archive points with a Region tillstyrkan inserted (fixture)", () => {
    const anchor = "is not applied before its CHG records";
    expect(ARCHIVE_POINTS).toContain(anchor);
    const drifted = ARCHIVE_POINTS.replace(anchor, "is not applied before Regionarkivet's tillstyrkan and before its CHG records");
    expect(containsWording(drifted, ARCHIVE_POINTS)).toBe(false);
  });

  it("REQ-DOC-001: does not normalise quote style", () => {
    expect(containsWording(T19_RULE.replace('"Revisit if"', "“Revisit if”"), T19_RULE)).toBe(false);
  });

  it("REQ-DOC-001: normalisation collapses whitespace and strips markup", () => {
    expect(normaliseWording("- **A**  b\n| c |")).toBe("A b c");
  });
});
