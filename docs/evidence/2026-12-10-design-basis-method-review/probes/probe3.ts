import { ownerDirections } from "/home/user/study-core/tests/lib/basis.ts";
const progress = [
  "## Issues / decisions",
  "",
  "- 2026-12-10 — **Owner direction (stricter reading by design).** The owner's words: \"...\"",
  "",
  "  **How Claude applies it.** Working criteria. The follow-up pass drafted DBR-001 as proposed.",
  "",
  "- 2026-12-10 — **Open from the CONSORT-EHEALTH check.** ...",
].join("\n");
const d = ownerDirections(progress);
console.log(d.map((x) => ({ date: x.date, namesDBR001: /\bDBR-001\b/.test(x.text) })));
