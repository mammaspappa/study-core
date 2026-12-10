import fs from "node:fs";
import { describe, expect, it } from "vitest";
import {
  checkImports,
  checkPackageJson,
  checkTripwires,
  DENIED_ENV,
  listFiles,
  type PackageJson,
} from "../lib/lint.ts";
import { repoRoot } from "../lib/trace.ts";

const codeFiles = () =>
  [...listFiles(repoRoot, "apps", /\.(tsx?|mts|sql)$/), ...listFiles(repoRoot, "packages", /\.(tsx?|mts|sql)$/)];

const packageJsons = () =>
  ["package.json", ...listFiles(repoRoot, "apps", /^package\.json$/), ...listFiles(repoRoot, "packages", /^package\.json$/)];

describe("REQ-MDR-001 REQ-FBK-006: dependency and environment deny-lists", () => {
  it("REQ-MDR-001 REQ-FBK-006: no package.json depends on Next.js, Prisma, AI SDKs or analytics; runtime deps within budget", () => {
    const v = packageJsons().flatMap((f) =>
      checkPackageJson(f, JSON.parse(fs.readFileSync(`${repoRoot}/${f}`, "utf8")) as PackageJson),
    );
    expect(v).toEqual([]);
  });

  it("REQ-FBK-006: no environment template declares an AI-provider variable", () => {
    const templates = [".env.example", "ops/.env.example", "ops/.env.prod.template"].filter((f) =>
      fs.existsSync(`${repoRoot}/${f}`),
    );
    const offenders = templates.filter((f) => DENIED_ENV.test(fs.readFileSync(`${repoRoot}/${f}`, "utf8")));
    expect(offenders).toEqual([]);
  });

  it("REQ-MDR-001: the deny-list catches forbidden packages and an oversize runtime (fixture)", () => {
    const deps = Object.fromEntries(Array.from({ length: 26 }, (_, i) => [`dep${i}`, "1.0.0"]));
    const pkg: PackageJson = {
      dependencies: { next: "16.0.0", ...deps },
      devDependencies: { "@prisma/client": "7.0.0", openai: "5.0.0", "@sentry/node": "9.0.0" },
    };
    const v = checkPackageJson("fixture/package.json", pkg).join("\n");
    expect(v).toContain("denied package next");
    expect(v).toContain("denied package @prisma/client");
    expect(v).toContain("denied package openai");
    expect(v).toContain("denied package @sentry/node");
    expect(v).toContain("27 direct runtime dependencies (budget 25)");
  });

  it("REQ-FBK-006: the env check catches AI-provider variables (fixture)", () => {
    expect(DENIED_ENV.test("DATABASE_URL=x\nMISTRAL_API_KEY=\n")).toBe(true);
    expect(DENIED_ENV.test("DATABASE_URL=x\nELKS_API_USER=\n")).toBe(false);
  });
});

describe("REQ-MDR-001: import boundaries", () => {
  it("REQ-MDR-001: no participant, worker or package code crosses an import boundary", () => {
    const v = codeFiles().flatMap((f) => checkImports(f, fs.readFileSync(`${repoRoot}/${f}`, "utf8")));
    expect(v).toEqual([]);
  });

  it("REQ-MDR-001: catches participant pages importing scoring, the worker reading answers, and AI clients (fixtures)", () => {
    expect(checkImports("apps/web-participant/src/day.ts", 'import { scoreResponses } from "../../../packages/core/src/scoring.ts";')).toHaveLength(1);
    expect(checkImports("apps/worker/src/dispatch.ts", 'import { listAnswers } from "../../packages/db/src/answers.ts";')).toHaveLength(1);
    expect(checkImports("apps/worker/src/claim.ts", "const q = sql`select value_enc from resp.answer`;")).toHaveLength(1);
    expect(checkImports("packages/core/src/x.ts", 'import OpenAI from "openai";')).toHaveLength(1);
    expect(checkImports("apps/web-staff/src/queue.ts", 'import { db } from "../../packages/db/src/index.ts";')).toEqual([]);
  });
});

describe("REQ-MDR-002: tripwire words in participant, queue and worker code", () => {
  it("REQ-MDR-002: no unexplained tripwire word in scoped code", () => {
    const hits = codeFiles().flatMap((f) => checkTripwires(f, fs.readFileSync(`${repoRoot}/${f}`, "utf8")));
    expect(hits).toEqual([]);
  });

  it("REQ-MDR-002: catches tripwire words and honours an explicit allow marker (fixtures)", () => {
    expect(checkTripwires("apps/web-participant/src/day.tsx", "const streak = days.filter(d => d.done).length;")).toHaveLength(1);
    expect(checkTripwires("apps/worker/src/x.ts", "if (riskScore > 10) sendAlert();")).toHaveLength(1);
    expect(checkTripwires("apps/worker/src/x.ts", "const percent = 0; // tripwire-allow: SMS segment fill ratio, not participant data")).toEqual([]);
    expect(checkTripwires("apps/web-staff/src/x.ts", "const score = 1;")).toEqual([]); // out of scope (eligibility view lives in staff web)
  });
});
