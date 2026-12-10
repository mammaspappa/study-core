/**
 * Content and code guards for the MDR boundary (REQ-INT-008, REQ-MDR-001,
 * REQ-MDR-002, REQ-MDR-005, REQ-FBK-006, REQ-ELG-002) and the trigger-bypass
 * lint (REQ-SEC-014). Pure functions over text; the tests run them on the
 * repository and on fixtures that must fail.
 */
import fs from "node:fs";
import path from "node:path";

export interface Hit {
  file: string;
  line: number;
  rule: string;
  text: string;
}

function scanLines(file: string, text: string, rules: Array<{ rule: string; re: RegExp }>, allowMarker?: string): Hit[] {
  const hits: Hit[] = [];
  text.split("\n").forEach((line, i) => {
    if (allowMarker && line.includes(allowMarker)) return;
    for (const { rule, re } of rules) {
      const r = new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g");
      if (r.test(line)) hits.push({ file, line: i + 1, rule, text: line.trim().slice(0, 160) });
    }
  });
  return hits;
}

/** Terminology for platform-authored participant copy (RDR-06, RC-08). */
export const BANNED_TERMS: Array<{ rule: string; re: RegExp }> = [
  { rule: "term:behandling", re: /\bbehandl\w*/i },
  { rule: "term:terapi", re: /\bterap(?:i|in|ier|eut|euten|euter)\b/i },
  { rule: "term:patient", re: /\bpatient(?:en|er|erna)?\b/i },
  { rule: "term:diagnos", re: /\bdiagnos(?:en|er|tik|tisera\w*)?\b/i },
  { rule: "term:insomni", re: /\binsomni(?:n)?\b/i },
  { rule: "term:KBT-I", re: /\bKBT-?I\b/ },
  { rule: "term:sjukdom", re: /\bsjukdom(?:en|ar|arna)?\b/i },
  { rule: "term:symtom", re: /\bsymtom(?:en)?\b/i },
  { rule: "term:progress", re: /\b(?:förbättr\w*|framsteg\w*|progress\w*)\b/i },
];

/** Therapeutic or efficacy claims (RC-09, REQ-MDR-005). */
export const CLAIM_PATTERNS: Array<{ rule: string; re: RegExp }> = [
  { rule: "claim:proven", re: /\b(?:bevisa[dt]?|kliniskt\s+(?:bevisad|testad|prövad))\b/i },
  { rule: "claim:as-good-as", re: /\blika\s+bra\s+(?:eller\s+bättre\s+)?(?:som|effekt)\b|\bbättre\s+(?:effekt\s+)?än\s+(?:sömn)?medicin/i },
  { rule: "claim:reduces-risk", re: /\bminskar\s+(?:risken|stress(?:en)?|sjukfrånvaro\w*)\b/i },
  { rule: "claim:works-against", re: /\b(?:hjälper|fungerar|effektiv\w*)\s+mot\b/i },
  { rule: "claim:cures", re: /\bbot(?:ar|ade|a)\b/i },
  { rule: "claim:en", re: /\b(?:clinically\s+proven|proven\s+to|cures?|treats?\s+(?:insomnia|stress|anxiety|depression))\b/i },
];

/** ASCII-fied Swedish words that betray missing diacritics (CLAUDE.md convention). */
export const DIACRITIC_MISSPELLINGS: Array<{ rule: string; re: RegExp }> = [
  { rule: "diacritics", re: /\b(?:somn(?:en|vanor)?|aterhamtning\w*|maende|halsa|fraga|fragor|svarsalternativ\s+ar|manad(?:er)?|vecka\s+ar|gar\s+att|kanner|tankar\s+pa|pa\s+jobbet|for\s+att|ar\s+du|lagg\s+till|avsluta\s+deltagande\s+har|tack\s+for)\b/i },
];

export function lintParticipantText(file: string, text: string, opts: { exempt: boolean }): Hit[] {
  const claims = scanLines(file, text, CLAIM_PATTERNS, "lint-allow:");
  if (opts.exempt) return claims; // EPM-approved texts and licensed items: terminology exempt, claims never
  return [
    ...scanLines(file, text, BANNED_TERMS, "lint-allow:"),
    ...claims,
    ...scanLines(file, text, DIACRITIC_MISSPELLINGS, "lint-allow:"),
  ];
}

/** Packages that must never be a dependency (ADR; RDR-07; plan §10.3; RC-25). */
export const DENIED_PACKAGES: Array<{ re: RegExp; why: string }> = [
  { re: /^next$/, why: "Next.js is excluded on every path (ADR)" },
  { re: /^react-server-dom-/, why: "React Server Components (ADR)" },
  { re: /^(?:prisma|@prisma\/.+)$/, why: "Prisma is excluded (ADR)" },
  { re: /^(?:openai|@anthropic-ai\/.+|@mistralai\/.+|@google\/(?:generative-ai|genai)|ai|@ai-sdk\/.+|langchain|@langchain\/.+|cohere-ai|ollama)$/, why: "No AI (RDR-07)" },
  { re: /^(?:posthog-js|posthog-node|mixpanel\w*|@segment\/.+|@sentry\/.+|@datadog\/.+|newrelic|@vercel\/analytics|react-ga\w*|@amplitude\/.+|logrocket)$/, why: "No analytics or error-tracking SaaS (RC-25)" },
];

export interface PackageJson {
  name?: string;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  optionalDependencies?: Record<string, string>;
}

export function checkPackageJson(file: string, pkg: PackageJson, maxRuntimeDeps = 25): string[] {
  const v: string[] = [];
  const all = { ...pkg.dependencies, ...pkg.devDependencies, ...pkg.optionalDependencies };
  for (const name of Object.keys(all)) {
    for (const d of DENIED_PACKAGES) if (d.re.test(name)) v.push(`${file}: denied package ${name} — ${d.why}`);
  }
  const runtime = Object.keys(pkg.dependencies ?? {}).length;
  if (runtime > maxRuntimeDeps) v.push(`${file}: ${runtime} direct runtime dependencies (budget ${maxRuntimeDeps})`);
  return v;
}

/** Environment variables that would indicate an AI provider (RDR-07). */
export const DENIED_ENV = /^(?:MISTRAL|OPENAI|ANTHROPIC|AZURE_OPENAI|GEMINI|GOOGLE_GENAI|SCALEWAY_SECRET_KEY|OVH_AI|AI_PROVIDER|WEEKLY_REVIEW_AI)\w*=/m;

/** Import rules: which code may not import what (REQ-MDR-001). */
export const IMPORT_RULES: Array<{ scope: RegExp; forbidden: RegExp; why: string }> = [
  { scope: /^apps\/web-participant\//, forbidden: /scor(?:e|ing)|group-progress|consort|eligibility-sum/i, why: "participant pages never see scores or aggregates (RC-02, RC-04)" },
  { scope: /^(?:apps\/worker\/|packages\/core\/src\/schedul)/, forbidden: /(?:^|\/)(?:answers?|responses?|resp)(?:\/|\.|$)|form-response/i, why: "scheduling/dispatch never read answers (RC-03, RDR-03)" },
  { scope: /^(?:apps|packages)\//, forbidden: /openai|anthropic|mistral|langchain|@ai-sdk/i, why: "no AI (RDR-07)" },
];

/** SQL/table references that worker code must not contain (I-05, RDR-19). */
export const WORKER_FORBIDDEN_SQL = /\bresp\.answer\b|\bvalue_enc\b|\bbody_enc\b/;

export function importsOf(text: string): string[] {
  const out: string[] = [];
  const re = /(?:^|\s)(?:import|export)\s[^'"`]*?from\s+["']([^"']+)["']|import\(\s*["']([^"']+)["']\s*\)|require\(\s*["']([^"']+)["']\s*\)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) out.push(m[1] ?? m[2] ?? m[3] ?? "");
  return out.filter(Boolean);
}

export function checkImports(rel: string, text: string): string[] {
  const v: string[] = [];
  for (const rule of IMPORT_RULES) {
    if (!rule.scope.test(rel)) continue;
    for (const spec of importsOf(text)) if (rule.forbidden.test(spec)) v.push(`${rel}: imports "${spec}" — ${rule.why}`);
  }
  if (/^apps\/worker\//.test(rel) && WORKER_FORBIDDEN_SQL.test(text)) {
    v.push(`${rel}: references answer or free-text columns — the worker must not read them (I-05)`);
  }
  return v;
}

/**
 * Eligibility-sum import allowlist (RDR-08, REQ-ELG-002, REQ-MDR-001). The
 * function lives in one file, is never re-exported, and only the staff
 * eligibility view may import or name it.
 */
export const ELIGIBILITY_SUM_HOME = "packages/core/src/eligibility-sum.ts";
export const ELIGIBILITY_VIEW_DIR = "apps/web-staff/src/eligibility/";

export function checkEligibilitySum(rel: string, text: string): string[] {
  if (!/^(?:apps|packages)\//.test(rel)) return [];
  if (rel === ELIGIBILITY_SUM_HOME || rel.startsWith(ELIGIBILITY_VIEW_DIR)) return [];
  const why = `only ${ELIGIBILITY_VIEW_DIR} may import or name the eligibility sum (RDR-08, REQ-ELG-002)`;
  const v: string[] = [];
  for (const spec of importsOf(text)) if (/eligibility-sum/.test(spec)) v.push(`${rel}: imports "${spec}" — ${why}`);
  if (/\bsumOptionScores\b/.test(text)) v.push(`${rel}: names sumOptionScores — ${why}`);
  return v;
}

/**
 * Trigger-bypass lint (REQ-SEC-014, REQ-SEC-002; playbook §7 seeds rule).
 * Seeds, fixtures, ops and app code never switch triggers off. An explicit
 * `bypass-allow:` marker is honoured only on a comment line (documentation).
 */
export const BYPASS_PATTERNS: RegExp[] = [/session_replication_role/i, /\bdisable\s+trigger\b/i];
export const BYPASS_DIRS = ["db", "ops", "apps", "packages", "scripts", "tests/fixtures", "tests/support"];
export const BYPASS_EXTS = /\.(?:sql|ts|sh|mts|js|ya?ml)$/;
const COMMENT_LINE = /^\s*(?:--|\/\/|#|\/\*|\*)/;

export function inBypassScope(rel: string): boolean {
  if (rel.startsWith("tests/lib/") || rel.endsWith(".test.ts")) return false;
  return BYPASS_EXTS.test(rel) && BYPASS_DIRS.some((d) => rel.startsWith(`${d}/`));
}

export function checkTriggerBypass(rel: string, text: string): Hit[] {
  if (!inBypassScope(rel)) return [];
  const hits: Hit[] = [];
  text.split("\n").forEach((line, i) => {
    if (!BYPASS_PATTERNS.some((re) => re.test(line))) return;
    if (line.includes("bypass-allow:") && COMMENT_LINE.test(line)) return;
    hits.push({ file: rel, line: i + 1, rule: "trigger-bypass", text: line.trim().slice(0, 160) });
  });
  return hits;
}

/** Tripwire words in participant, queue and worker code (REQ-MDR-002). */
export const TRIPWIRE_WORDS = /\b(?:streak|progress(?:bar)?|average|mean[A-Z_]|percent(?:age)?|trend|risk[_-]?(?:score|level|flag)|alert(?:ing)?|severity|score|ranking|deteriorat\w*)\b/i;
export const TRIPWIRE_SCOPE = /^(?:apps\/web-participant\/|apps\/worker\/|packages\/core\/src\/(?:schedul|queue|review))/;

export function checkTripwires(rel: string, text: string): Hit[] {
  if (!TRIPWIRE_SCOPE.test(rel)) return [];
  return scanLines(rel, text, [{ rule: "tripwire", re: TRIPWIRE_WORDS }], "tripwire-allow:");
}

export function listFiles(root: string, rel: string, exts: RegExp): string[] {
  const abs = path.join(root, rel);
  if (!fs.existsSync(abs)) return [];
  const out: string[] = [];
  for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name.startsWith(".")) continue;
    const r = path.join(rel, e.name);
    if (e.isDirectory()) out.push(...listFiles(root, r, exts));
    else if (exts.test(e.name)) out.push(r);
  }
  return out.sort();
}
