import json, sys
src = sys.argv[1]; out_md = sys.argv[2]
d = json.load(open(src, encoding="utf-8"))
summary = (
"No item in this field needs a paid legal opinion. Statute and preparatory works on file settle the secrecy questions. OSL 24 kap. 8 § (through OSF 7 §) and 24 kap. 1 § protect the study data for up to 70 years. Under prop. 2022/23:97, the processor arrangement is covered by the controller's own OSL 10 kap. 2 a § assessment, written as a section of the controller DPIA. The backup provider holds only ciphertext and so receives no disclosure at all (prop. p. 7). "
"The archive questions are decided under the Region's own rules, by Regionarkivet in the mandatory samråd or by the registrator, so outside opinions would add cost and no authority. "
"The one high-risk question is utlån (JF-17). The literal RS 2019-0549 §2.8–2.9 text points towards utlån; only its footnotes point away. The G0 samråd request must therefore present both readings. RSK-24 stays at full rating, with three fallbacks: a fullmäktige decision, authority hosting, or KI as huvudman. "
"Kept because law, the Region's binding rules or a CLAUDE.md non-negotiable require them: samråd tillstyrkt before any study record at G3; row A for prospects; no app DELETE and decision-referenced deletion; a decrypted export in approved formats, proven before G3; the archive clauses; the arkivansvar clause; the decommissioning samråd. "
"Simplified: archive data go out as pipe-CSV and UTF-8 text (ARK 2026/92 §6.3–6.4), with a separator test and the step-2 metadata envelope taken from the leveransspecifikation. There is no in-app PDF/A, no XML schema and no veraPDF, and no lock dumps. A coarse retention map of about 11 types drives a data-driven retention.apply() that executes only prospects and erasure before G7. The gallringsframställan is split into a short pre-G3 filing and a G4 filing, and the first samråd request has 12 questions. "
"The accepted objections add three small controls: feedback bodies stay out of erasure until JF-01 is answered (PDL 3 kap. 14 §); the destruction register also re-applies gallring on restore; and SQ-05 must be answered before G3. "
"Net estimate: about 10–17 PD of build and test (2–3 PD of it conditional on SQ-05), about 8–13 PD of coordination, and about 10–18 avoided lawyer-days, after about 1.5–2 PD added back. No proposal touches a CLAUDE.md non-negotiable."
)
d["fieldSummary"] = summary
json.dump(d, open(src, "w", encoding="utf-8"), ensure_ascii=False, indent=1)

def esc(s):
    return str(s).replace("|", "\\|").replace("\n", " ")

L = []
L.append("# F03 — Secrecy, public records and archives: final reconciled analysis\n")
L.append("Reconciler output, 2026-12-10. Analysis only; no plan file was edited. Items are cited by plan ID. 'On file' means under `docs/evidence/primary-sources/` in study-core, or the Region texts under `manual/`. 'Verified' means the reconciler or the challenger read the primary text on 2026-12-10. No web pages were fetched for this reconciliation; 46elks.com was unreachable in the challenger's session.\n")
L.append("## Summary\n")
L.append(summary + "\n")
L.append("## Items\n")
L.append("| ID | Summary | Affects design | Existing practice (source) | Proposal | Handling | Risk if wrong | Effort saved | Who answers |")
L.append("|---|---|---|---|---|---|---|---|---|")
for it in d["items"]:
    aff = ("yes" if it["affectsDesign"] else "no") + " — " + it["designImpact"]
    prac = it["existingPractice"] + " [strength: " + it["practiceStrength"] + "]"
    risk = it["riskIfWrong"] + " — " + it["riskNote"]
    L.append("| " + " | ".join(esc(x) for x in [it["id"], it["summary"], aff, prac, "**"+it["proposal"]+"**", it["proposedHandling"], risk, it["effortSaved"], it["whoAnswers"]]) + " |")
L.append("")
L.append("## Over-engineering\n")
for o in d["overEngineering"]:
    L.append(f"- **{o['what']}.** Why: {o['why']} Proposal: **{o['proposal']}**. Effort saved: {o['effortSaved']}.")
L.append("")
L.append("## Plan gaps\n")
for g in d["gapsInPlan"]:
    L.append("- " + g)
L.append("")
L.append(open(sys.argv[3], encoding="utf-8").read())
open(out_md, "w", encoding="utf-8").write("\n".join(L) + "\n")
print("items", len(d["items"]), "overEng", len(d["overEngineering"]), "gaps", len(d["gapsInPlan"]))
