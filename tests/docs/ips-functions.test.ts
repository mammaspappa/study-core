import { describe, expect, it } from "vitest";
import {
  checkFunctionRefs,
  checkIpsFunctions,
  checkIpsSection2,
  checkPlanMessageTables,
  parseIpsFunctions,
  parseRdrStatuses,
  readRepoFile,
} from "../lib/trace.ts";

/**
 * Intended-purpose statement function rows (REQ-MDR-004; findings mdr-02,
 * mdr-03). IPS §3 walks MDCG 2019-11 steps 1–5 for every function, with a row
 * ID F-nn, a response-independence tier and the RDRs. Plan §9 maps every
 * message purpose and staff notification to one of those rows with the same
 * tier, and the plan, RDRs and matrix cite only rows that exist.
 */

// Copied verbatim from the coordinator's sharedWording TIER-RULE, as in shared-wording.test.ts.
const TIER_RULE =
  "Response independence has two tiers. Tier A: no send, cancellation, timing change or alert that the system decides on its own depends on the content or the presence of a participant's response or interaction, except the tier-A exceptions listed in intended-purpose-statement §2, each with its RDR. Tier B: an action that may follow a response or interaction is taken only by a named staff member, with an audit row, or at the participant's own explicit request, and only if it is a tier-B action listed in intended-purpose-statement §2. Anything on neither list needs an RDR and a new row in intended-purpose-statement §3 first.";

const ips = readRepoFile("docs/intended-purpose-statement.md");
const plan = readRepoFile("docs/implementation-plan.md");
const rdrDoc = readRepoFile("docs/regulatory-decision-records.md");
const matrix = readRepoFile("docs/traceability-matrix.md");
const rdrIds = new Set(parseRdrStatuses(rdrDoc).keys());

describe("REQ-MDR-004: intended-purpose-statement §3 function rows", () => {
  it("REQ-MDR-004: (a) IPS §3 has unique rows F-01…F-31, every cell filled, valid tiers and existing RDRs", () => {
    expect(checkIpsFunctions(ips, rdrIds, 31)).toEqual([]);
  });

  it("REQ-MDR-004: (b) IPS §2 lists every tier-A and tier-B row and states the tier rule", () => {
    expect(checkIpsSection2(ips, TIER_RULE)).toEqual([]);
  });

  it("REQ-MDR-004: (c) plan §9 maps each message purpose and staff notification to a tier, an IPS row and an RDR", () => {
    expect(checkPlanMessageTables(plan, ips, rdrIds)).toEqual([]);
  });

  it("REQ-MDR-004: (d) every F-nn cited in the plan, the RDRs and the matrix is an IPS §3 row", () => {
    const ids = new Set(parseIpsFunctions(ips).rows.map((r) => r.id));
    const v = [
      ...checkFunctionRefs("docs/implementation-plan.md", plan, ids),
      ...checkFunctionRefs("docs/regulatory-decision-records.md", rdrDoc, ids),
      ...checkFunctionRefs("docs/traceability-matrix.md", matrix, ids),
    ];
    expect(v).toEqual([]);
  });
});

describe("REQ-MDR-004: the IPS checks catch broken documents (fixtures)", () => {
  const header =
    "| ID | Function | Step 1: software? | Step 2: Annex XVI? | Step 3: beyond storage? | Step 4: individual patients? | Step 5: medical purpose? | Conclusion | Tier | RDR |\n|---|---|---|---|---|---|---|---|---|---|";
  const row = (id: string, tier: string, rdr: string, fn = "Something") =>
    `| ${id} | ${fn} | Yes | No | No | No | No | No medical purpose | ${tier} | ${rdr} |`;
  const fixtureIps = (rows: string[], s2 = `${TIER_RULE}\n\n- receipt (F-02; RDR-04)\n- consent link (F-03; RDR-12)`) =>
    `# IPS\n\n## 2. What the system does not do\n\n${s2}\n\n## 3. Walk-through\n\n${header}\n${rows.join("\n")}\n\n## 3a. Indents\n`;
  const fixtureRdrIds = new Set(["RDR-03", "RDR-04", "RDR-12"]);
  const good = [row("F-01", "plan", "RDR-03"), row("F-02", "A", "RDR-04"), row("F-03", "B", "RDR-12")];

  it("REQ-MDR-004: (a) accepts a consistent fixture", () => {
    expect(checkIpsFunctions(fixtureIps(good), fixtureRdrIds, 3)).toEqual([]);
  });

  it("REQ-MDR-004: (a) flags duplicates, gaps, empty cells, bad tiers and unknown RDRs", () => {
    const rows = [row("F-01", "plan", "RDR-03"), row("F-01", "A", "RDR-04"), row("F-03", "C", "RDR-99", "")];
    const v = checkIpsFunctions(fixtureIps(rows), fixtureRdrIds, 3).join("\n");
    expect(v).toContain("IPS §3 F-01: duplicate function row ID");
    expect(v).toContain("IPS §3: function row F-02 is missing");
    expect(v).toContain('IPS §3 F-03: empty "Function" cell');
    expect(v).toContain('IPS §3 F-03: tier "C" not in {plan, A, B, ops, n/a}');
    expect(v).toContain("IPS §3 F-03: cites unknown RDR-99");
  });

  it("REQ-MDR-004: (a) flags a missing step column", () => {
    const broken = fixtureIps(good).replace("| Step 5: medical purpose? ", "");
    expect(checkIpsFunctions(broken, fixtureRdrIds, 3).join("\n")).toContain('IPS §3: no "Step 5" column');
  });

  it("REQ-MDR-004: (b) flags a tier-B row missing from §2 and a reworded tier rule", () => {
    expect(checkIpsSection2(fixtureIps(good), TIER_RULE)).toEqual([]);
    const s2 = `${TIER_RULE.replace("named staff member", "staff member")}\n\n- receipt (F-02; RDR-04)`;
    const v = checkIpsSection2(fixtureIps(good, s2), TIER_RULE).join("\n");
    expect(v).toContain("IPS §2: tier-B function F-03 is not listed");
    expect(v).toContain("does not contain the two-tier response-independence rule verbatim");
  });

  const purposeHeader = "| Purpose | Trigger | Content | Tier | IPS function | RDR |\n|---|---|---|---|---|---|";
  const notifHeader = "| Notification | Trigger | Content | Tier | IPS function | RDR |\n|---|---|---|---|---|---|";
  const purposes = [
    ["consent_link", "B", "F-03", "RDR-12"],
    ["allocation_notice", "B", "F-03", "RDR-12"],
    ["daily_checklist", "plan", "F-01", "RDR-03"],
    ["assessment_invite", "plan", "F-01", "RDR-03"],
    ["assessment_resend", "B", "F-03", "RDR-12"],
    ["feedback_notice", "B", "F-03", "RDR-12"],
    ["admin_notice", "B", "F-03", "RDR-12"],
    ["inbound_receipt", "A", "F-02", "RDR-04"],
    ["stopp_confirmation", "A", "F-02", "RDR-04"],
  ];
  const notifs = [
    ["safety_queue_sla", "A", "F-02", "RDR-04"],
    ["dispatch_alarm", "plan", "F-01", "RDR-03"],
  ];
  const tableOf = (h: string, rows: string[][]) =>
    `${h}\n${rows.map(([k, t, f, r]) => `| \`${k}\` | x | y | ${t} | ${f} | ${r} |`).join("\n")}`;
  const fixturePlan = (p: string[][], n: string[][]) =>
    `## 9. Functional design\n\n${tableOf(purposeHeader, p)}\n\n**Staff notifications.**\n\n${tableOf(notifHeader, n)}\n\n## 10. Reuse\n`;

  it("REQ-MDR-004: (c) accepts a consistent plan §9 fixture", () => {
    expect(checkPlanMessageTables(fixturePlan(purposes, notifs), fixtureIps(good), fixtureRdrIds)).toEqual([]);
  });

  it("REQ-MDR-004: (c) flags tier mismatches, unknown rows and RDRs, and an open set of purposes", () => {
    const p = purposes.map((r) => [...r]);
    p[0] = ["consent_link", "A", "F-03", "RDR-12"]; // tier differs from IPS F-03 (B)
    p[1] = ["allocation_notice", "B", "F-09", "RDR-12"]; // no such IPS row
    p[2] = ["daily_checklist", "plan", "F-01", "RDR-77"]; // unknown RDR
    p[3] = ["weekly_nudge", "plan", "F-01", "RDR-03"]; // not a permitted purpose
    const n = [["safety_queue_sla", "n/a", "F-02", "RDR-04"]];
    const v = checkPlanMessageTables(fixturePlan(p, n), fixtureIps(good), fixtureRdrIds).join("\n");
    expect(v).toContain("plan §9 consent_link: tier A but IPS §3 F-03 has tier B");
    expect(v).toContain('plan §9 allocation_notice: IPS function "F-09" is not a row');
    expect(v).toContain("plan §9 daily_checklist: cites unknown RDR-77");
    expect(v).toContain("plan §9 message-purpose table: has {");
    expect(v).toContain('plan §9 safety_queue_sla: tier "n/a" not in {plan, A, B, ops}');
    expect(v).toContain("plan §9 staff-notification table: has {safety_queue_sla}");
  });

  it("REQ-MDR-004: (c) flags a missing staff-notification table", () => {
    const noNotif = `## 9. Functional design\n\n${tableOf(purposeHeader, purposes)}\n\n## 10. Reuse\n`;
    expect(checkPlanMessageTables(noNotif, fixtureIps(good), fixtureRdrIds)).toContain("plan §9: no staff-notification table");
  });

  it("REQ-MDR-004: (d) flags a cited F-nn that has no IPS row", () => {
    const ids = new Set(parseIpsFunctions(fixtureIps(good)).rows.map((r) => r.id));
    expect(checkFunctionRefs("plan.md", "see F-02 and F-31", ids)).toEqual([
      "plan.md: cites F-31, which is not a row of intended-purpose-statement §3",
    ]);
  });
});
