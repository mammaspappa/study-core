import json
import sys

items_path, rest_path, md_out, json_out = sys.argv[1:5]
items = json.load(open(items_path, encoding="utf-8"))
rest = json.load(open(rest_path, encoding="utf-8"))

ALLOWED = {"keep", "simplify", "assume-default", "robust-design", "confirm-fact",
           "huvudman-decision", "legal-opinion", "cut", "defer"}
REQ = ["id", "summary", "affectsDesign", "designImpact", "existingPractice", "practiceStrength",
       "proposal", "proposedHandling", "riskIfWrong", "riskNote", "effortSaved", "whoAnswers"]
for it in items:
    missing = [k for k in REQ if k not in it]
    assert not missing, (it.get("id"), missing)
    assert it["proposal"] in ALLOWED, it["proposal"]
    assert it["practiceStrength"] in {"strong", "moderate", "weak", "none"}
    assert it["riskIfWrong"] in {"low", "medium", "high"}


def cell(s):
    return str(s).replace("|", "\\|").replace("\n", " ")


out = []
out.append("# F01 — Ethics review, consent, information texts and minors (16–17): final reconciled analysis\n")
out.append("Reconciler output, 2026-12-10. Analysis only; no plan file was edited. IDs are plan IDs; "
           "'on file' means under `docs/evidence/primary-sources/` or `docs/evidence/source-documents/` in study-core; "
           "'checked' means the reconciler read the quoted passage in that file. No web page was fetched in this pass; "
           "web-derived claims from the analyst are marked as search snippets.\n")
out.append("## Summary\n")
out.append(rest["fieldSummary"] + "\n")
out.append("## Items\n")
out.append("| ID | Summary | Affects design | Existing practice (source) | Proposal | Handling | Risk if wrong | Effort saved | Who answers |")
out.append("|---|---|---|---|---|---|---|---|---|")
for it in items:
    out.append("| " + " | ".join([
        cell(it["id"]),
        cell(it["summary"]),
        ("yes" if it["affectsDesign"] else "no") + " — " + cell(it["designImpact"]),
        cell(it["existingPractice"]) + " *(practice: " + it["practiceStrength"] + ")*",
        "**" + it["proposal"] + "**",
        cell(it["proposedHandling"]),
        "**" + it["riskIfWrong"] + "** — " + cell(it["riskNote"]),
        cell(it["effortSaved"]),
        cell(it["whoAnswers"]),
    ]) + " |")
out.append("")
counts = {}
for it in items:
    counts[it["proposal"]] = counts.get(it["proposal"], 0) + 1
out.append("Proposal counts: " + ", ".join(f"{k} {v}" for k, v in sorted(counts.items())) + f" (total {len(items)}).\n")
out.append("## Over-engineering\n")
for i, oe in enumerate(rest["overEngineering"], 1):
    out.append(f"{i}. **{oe['what']}**. Why: {oe['why']} Proposal: {oe['proposal']} Saving: {oe['effortSaved']}.")
out.append("")
out.append("## Gaps in the plan\n")
for g in rest["gapsInPlan"]:
    out.append("- " + g)
out.append("")
out.append("## Challenge log\n")
out.append("| Objection or claim | Outcome | Reason |")
out.append("|---|---|---|")
for a, b, c in rest["challengeLog"]:
    out.append(f"| {cell(a)} | {cell(b)} | {cell(c)} |")
out.append("")
out.append("## Source notes\n")
out.append("- Checked in files on disk (2026-12-10): EPM-Vagledning-om-etikprovning.txt (printed pp.37–39, 50); "
           "EPM-FAQ-vad-ar-otillborlig-paverkan.txt; EPM-FAQ-kan-vi-anvanda-elektroniskt-samtycke.txt; "
           "EPM-FAQ-behover-jag-ansoka-om-andring.txt; EPM-FAQ-vad-ska-informationen-innehalla.txt; "
           "EPM-FAQ-barn-och-unga-inkluderas-i-forskning.txt; EPM-vanliga-fragor_all-FAQ.txt (fee table, decision times, signing); "
           "EPM-Stodmall-forskningspersonsinformation_2026-07.txt; EPM-nyhet-2026-07-23 (6 a §, 'fyllt 18 år'); "
           "sfs-2003-460-konsoliderad-riksdagen-2026-12-10.txt (18 § both wordings); SFS-2025-400 Socialtjänstlagen (3 kap. 1 §); "
           "SFS-2009-400 OSL (10 kap. 28 §); Socialstyrelsen-2026-4-10193 handbook (printed pp.17, 24, 26–27); "
           "region-stockholm-ark-2026-92 (§1.3 definitions, §3.1, §3.2); retention-format-map.md rows 3, 5–7; "
           "afa-ansokan-dnr-20260248.pdf (pp.1, 3, 6, 9–10); implementation-plan.md §3, §6, §13, WP08, Q-01…Q-30; "
           "regulatory-decision-records.md RDR-08, RDR-12, RDR-13, RDR-22; traceability-matrix.md REQ/RC/W rows cited; "
           "governance/frågor-till-juridisk-bedömning.md JF-04, JF-05, §6; governance/roller-och-dataflöden.md P-35.")
out.append("- Cross-field consistency: REQ-CON-006, REQ-ENR-006 option (b), the Art. 13 notice columns and REQ-ENR-002 match the F02 field report "
           "(`fields/F02-data-protection.md`); the data-key wording of REQ-CON-004 follows F02's key-custody proposal.")
out.append("- Search snippets carried over from the analyst (not re-checked): STAD (PMC7228518) age range; Topooco 2019; NEXit Junior; "
           "KI ClinicalTrials.gov pilots; KI REDCap e-consent; LiU youth information sheet; Swedish ICBT screening practice. "
           "www.bup.se, liu.se and www.isrctn.com could not be fetched in earlier passes.")
open(md_out, "w", encoding="utf-8").write("\n".join(out) + "\n")

final = {
    "field": rest["field"],
    "items": items,
    "overEngineering": rest["overEngineering"],
    "gapsInPlan": rest["gapsInPlan"],
    "fieldSummary": rest["fieldSummary"],
}
json.dump(final, open(json_out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("items", len(items), counts)
