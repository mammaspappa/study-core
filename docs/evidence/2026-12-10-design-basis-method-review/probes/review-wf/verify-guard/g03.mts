import { p, entry, register, idx } from "./common.mts";
const c = (crit: string, cost = "0.5 PD one-off") => register([entry("DBR-001", { Criteria: crit, Cost: cost })], [idx("proposed")]);
p("no answers", c("1 interpretive: yes; 2 one stricter reading: yes; 3 minor: no; 4 reversible: no; 5 recorded: no"));
p("empty answers", c("1 interpretive: ; 2 one stricter reading: ; 3 minor: ; 4 reversible: ; 5 recorded: ;"));
p("ellipsis", c("1 interpretive: …; 2 one stricter reading: …; 3 minor: …; 4 reversible: …; 5 recorded: …"));
p("template verbatim", c("stricter-reading: 1 interpretive: …; 2 one stricter reading: … (frameworks checked, conflicts found); 3 minor: … (effort …); 4 reversible: …; 5 recorded: this entry. Other bases: n/a"));
p("12 PD", c("1 interpretive: yes; 2 one stricter reading: yes; 3 minor: 12 person-days, new participant data item; 4 reversible: yes; 5 recorded: this entry", "12 PD"));
p("1. numbering", c("1. Interpretive: yes; 2. One stricter reading: yes; 3. Minor: 0.5 PD; 4. Reversible: yes; 5. Recorded: this entry"));
p("last empty", c("1 interpretive: yes; 2 one stricter reading: yes; 3 minor: 0.5 PD; 4 reversible: yes; 5 recorded:"));
