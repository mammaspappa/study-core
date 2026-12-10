import { p, entry, register, idx } from "./common.mts";
const AB = { "Adopted by": "owner, progress.md 2027-01-20" };
for (const cb of ["NN, PI, letter, 2027-02-01","X, Y, Z, 2027-02-01","Förnamn Efternamn, PI, ref, 2027-02-01","owner, owner, progress.md, 2027-02-01","Claude, assistant, session log, 2027-02-01","PI, PI, —, 2027-02-01","Anna, DPO, , 2027-02-01","?, ?, ?, 2099-99-99","Platform operator, processor, email, 2027-02-01","Anna Andersson, DPO, letter, 2027-02-30"]) {
  p(`confirmed '${cb}'`, register([entry("DBR-001", { ...AB, Status: "confirmed", "Confirmed by": cb })], [idx("confirmed")]));
}
p("proposed with Claude confirmed-by", register([entry("DBR-001", { "Confirmed by": "Claude Code, script, n/a, 2027-02-01" })], [idx("proposed")]));
p("adopted with 'not required'", register([entry("DBR-001", { ...AB, Status: "adopted", "Confirmed by": "not required" })], [idx("adopted")]));
