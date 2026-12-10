import { describe, expect, it } from "vitest";
import { readRepoFile } from "../lib/trace.ts";

/**
 * RDR-01 status gate (REQ-GOV-007; finding mdr-01; playbook T19). The sponsor's
 * MDR qualification of the intervention is recorded by a human in
 * docs/regulatory/rdr-01-status.json. CI stops on "MDSW", on "none" once G1 is
 * recorded in docs/gates.json, and on a non-"none" status without the signed
 * memo reference, signer and date. Claude never edits either file.
 */
export const RDR01_ALLOWED = ["none", "preliminary-not-MDSW", "final-not-MDSW", "MDSW"] as const;

export interface Rdr01Status {
  status: string;
  allowed: string[];
  memoReference: string | null;
  setBy: string | null;
  setOn: string | null;
}

export interface Gates {
  passed: Array<string | { gate: string }>;
}

export function evaluateRdr01(status: Rdr01Status, gates: Gates): string[] {
  const v: string[] = [];
  const allowedOk =
    Array.isArray(status.allowed) &&
    status.allowed.length === RDR01_ALLOWED.length &&
    status.allowed.every((s, i) => s === RDR01_ALLOWED[i]);
  if (!allowedOk) v.push(`rdr-01-status: "allowed" must be exactly ${JSON.stringify(RDR01_ALLOWED)}`);
  if (!(RDR01_ALLOWED as readonly string[]).includes(status.status) || !status.allowed.includes(status.status)) {
    v.push(`rdr-01-status: status "${status.status}" is not an allowed value`);
  }
  if (status.status === "MDSW") {
    v.push('rdr-01-status is "MDSW": stop condition: re-baseline (RDR-01, T19)');
  }
  const g1 = gates.passed.some((g) => (typeof g === "string" ? g : g.gate) === "G1");
  if (status.status === "none" && g1) {
    v.push('rdr-01-status is still "none" after G1 is recorded in docs/gates.json (RDR-01 stop condition, T19)');
  }
  if (status.status !== "none") {
    for (const field of ["memoReference", "setBy", "setOn"] as const) {
      if (status[field] === null || status[field] === "") {
        v.push(`rdr-01-status is "${status.status}" but ${field} is empty (only a human sets it, with the signed memo)`);
      }
    }
  }
  return v;
}

describe("REQ-GOV-007: RDR-01 status gate (rdr-01-status.json × gates.json)", () => {
  it("REQ-GOV-007: the real status and gate files pass the gate", () => {
    const status = JSON.parse(readRepoFile("docs/regulatory/rdr-01-status.json")) as Rdr01Status;
    const gates = JSON.parse(readRepoFile("docs/gates.json")) as Gates;
    expect(evaluateRdr01(status, gates)).toEqual([]);
  });

  const base: Rdr01Status = { status: "none", allowed: [...RDR01_ALLOWED], memoReference: null, setBy: null, setOn: null };
  const signed = { memoReference: "dnr X, memo v1.0, sha256 abc", setBy: "PI", setOn: "2027-01-15" };

  it("REQ-GOV-007: accepts 'none' before G1 and a signed not-MDSW position after it (fixtures)", () => {
    expect(evaluateRdr01(base, { passed: ["G0"] })).toEqual([]);
    expect(evaluateRdr01({ ...base, status: "preliminary-not-MDSW", ...signed }, { passed: ["G0", { gate: "G1" }] })).toEqual([]);
    expect(evaluateRdr01({ ...base, status: "final-not-MDSW", ...signed }, { passed: ["G1", "G2"] })).toEqual([]);
  });

  it("REQ-GOV-007: flags a changed allowed list (fixture)", () => {
    const v = evaluateRdr01({ ...base, allowed: ["none", "preliminary-not-MDSW", "final-not-MDSW"] }, { passed: [] });
    expect(v.join("\n")).toContain('"allowed" must be exactly');
  });

  it("REQ-GOV-007: flags a status outside the allowed list (fixture)", () => {
    const v = evaluateRdr01({ ...base, status: "not-MDSW", ...signed }, { passed: [] });
    expect(v.join("\n")).toContain('status "not-MDSW" is not an allowed value');
  });

  it("REQ-GOV-007: stops on MDSW (fixture)", () => {
    const v = evaluateRdr01({ ...base, status: "MDSW", ...signed }, { passed: [] });
    expect(v.join("\n")).toContain("stop condition: re-baseline");
  });

  it("REQ-GOV-007: stops on 'none' after G1, recorded as a string or an object (fixtures)", () => {
    expect(evaluateRdr01(base, { passed: ["G0", "G1"] }).join("\n")).toContain('still "none" after G1');
    expect(evaluateRdr01(base, { passed: [{ gate: "G1" }] }).join("\n")).toContain('still "none" after G1');
  });

  it("REQ-GOV-007: a set status needs the memo reference, signer and date (fixture)", () => {
    const v = evaluateRdr01({ ...base, status: "preliminary-not-MDSW" }, { passed: [] }).join("\n");
    expect(v).toContain("memoReference is empty");
    expect(v).toContain("setBy is empty");
    expect(v).toContain("setOn is empty");
  });
});
