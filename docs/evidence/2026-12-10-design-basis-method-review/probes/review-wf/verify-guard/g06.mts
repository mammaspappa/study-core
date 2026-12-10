import { p, entry, register, idx } from "./common.mts";
p("filed later", register([entry("DBR-001", { Evidence: "will be filed under evidence/ later" })], [idx("proposed")]));
p("http://x", register([entry("DBR-001", { Evidence: "http://x" })], [idx("proposed")]));
