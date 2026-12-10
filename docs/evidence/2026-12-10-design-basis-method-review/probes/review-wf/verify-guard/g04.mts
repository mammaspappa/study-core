import { p, entry, register, idx, parseDbrEntries } from "./common.mts";
const bad = entry("DBR-001", { Status: "adopted", "Adopted by": "Claude Code" }, undefined);
// entry under ## History (after template), index row present
p("under History w/ index", register([], [idx("proposed")], "\n" + entry("DBR-001")));
p("under History no index", register([], [], "\n" + entry("DBR-001")));
for (const h of ["#### DBR-001 — x", "## DBR-001 — x", "### Entry DBR-001 — x", "###DBR-001 — x", "### DBR-001 - x", "### DBR-001 – x", "### **DBR-001** — x"]) {
  const reg = register([entry("DBR-001", { Status: "adopted", "Adopted by": "Claude Code" }, undefined, h)], []);
  const r = parseDbrEntries(reg);
  p(`heading '${h}' (entries=${r.entries.length})`, reg);
}
