## Challenge log

Each objection was checked against the primary text on file on 2026-12-10.

### Risk objections

- **R-01, accepted.** RS 2019-0549 §2.8 ('överlåter hanteringen ... till ... en privat aktör, enligt avtal, under en viss tid') and the last sentence of §2.9 read as quoted. HFD 2024 not. 6 (paras 6–9) is only about when a document is inkommen or upprättad. JF-17 therefore stays confirm-fact, its practice strength drops to weak, RSK-24 keeps its rating, and the request presents both readings with three fallbacks.
- **R-02, accepted.** OSL 10:2a needs an assignment 'för den utlämnande myndighetens räkning', and 46elks's role is unverified. The handling is now robust-design, with OSL 10:2 as the alternative basis. Reconciler addition: a participant waiver under OSL 12:2 is not a reliable third basis, because 12:3 brings guardians in for 16–17-year-olds.
- **R-03, accepted.** PDL 3 kap. 14 § is verified, and Q-36 (G1) comes before JF-01 (G2). This became a new item, which works under both the plan's per-person keys and the F02 field's proposed overwrite path. The reason given for JF-07 g is restated.
- **R-04, accepted.** The text of REQ-OPS-011 covers erasures only. The register now covers every executed gallring and erasure run, matching the F02 destruction register. Local server backups are added (P-15).
- **R-05, accepted.** ARK 92 §2.1 covers only records gallrade 'efter en relativt kort tid'. §6.3–6.4 approve TEXT and CSV outright. The §6.4 separator rule (reconciler addition: the text also names '¤') and §4 delivery metadata are verified. The CSV/TEXT choice stays, on the new basis.
- **R-06, accepted.** The ARK 92 §3.2 PDF/A rule is verified, and the plan's own samrådsunderlag already notes that it is not limited to advanced signatures. SQ-05 now has to be answered before G3.
- **R-07, accepted.** ARK 112 footnote 1 applies only when 'all information är gallringsbar och har en kortare gallringsfrist', and Bevaras types exist here. A data-driven retention.apply() costs about 1 PD more than hardcoding.
- **R-08, accepted in part.** SQ-04, SQ-19 and the unknown-sender part of SQ-06 move into the first request. SQ-07 moves to G4 with rows J–L, consistent with S-07, although the challenger's list kept it in the first request.
- **R-09, accepted.** The BG-plan §5 fallback names 'den forskningshuvudman som förvaltar forskningsmedlen', which gives no answer when KI is huvudman and Region Stockholm administers the funds. The item becomes a huvudman-decision.
- **R-10, accepted.** Under RDR-21 pt 11, different controllers mean separate instances, and RS §2.1 requires a samråd at decommissioning. The pilot-avställning deferral is now conditional on a single controller.
- **R-11, accepted.** TF 2:13 st 2 covers only copies kept 'endast' for restoration. The lock dumps are dropped outright, with no tagged backup.
- **R-12, accepted.** Gallringsframställan row H includes key material. Key destruction moves to row K and the destruction record.
- **R-13, accepted.** The estimate is restated: the PDF/A toolchain is counted once (under REQ-DAT-012), drafting savings on existing drafts are reduced, and about 1.5–2 PD of new controls is added back.

### Simplify objections

- **S-01, accepted.** RS §3 delegates samråd tillstyrkan to Regionarkivet, and regionfullmäktige decides utlån. An outside opinion cannot bind the Region's reading of its own riktlinje, so an adverse answer becomes a huvudman-decision.
- **S-02, accepted.** Prop. 2022/23:97 says documenting 'kan vara lämpligt' and prescribes no form. The assessment becomes a section of the controller DPIA, and the G3 criterion is merged.
- **S-03, accepted in part.** The OSL 5:1 st 4 'ringa betydelse' exemption is verified and goes to the registrator. Templated programme SMS may not be of ringa betydelse, since they are fidelity data. The register extract becomes an export profile under REQ-DAT-001.
- **S-04, accepted.** The custody location has no build effect. The G4 archive plan states the default, and the controller confirms it at G7 planning.
- **S-05, accepted.** The duplicate RSK-24 action is cut. The risk row stays at full rating (R-01).
- **S-06, accepted.** Fees arise only at delivery, from 2030, so SQ-15 moves to G4.
- **S-07, accepted.** Q-17(b) already allows 'the rest by G4'. The framställan is split by when each row acts.

### Analyst positions not carried forward

- Tagging the routine backup at lock time as a frozen copy (contradicts TF 2:13 st 2; R-11).
- Lowering RSK-24's likelihood before Regionarkivet answers (R-01).
- A paid legal opinion as the escalation if Regionarkivet says utlån (S-01).
- ARK 92 §2.1 as the basis for dropping PDF/A and XML (P-07). The conclusion stands on §6.3–6.4.
- ARK 112 footnote 1 as a licence to hardcode two gallring scopes (P-08).
- 'Skyndsamt' attributed to TF 2:15; it belongs to 2:16 (P-16).
- KI practice (E-30, E-35), university secrecy templates (E-33) and 46elks's public position (E-36) as support. All are unverified snippets, so practice strength was lowered where they were load-bearing (JF-22 is now moderate).
- 'Lag 2020:914 and prop. text alone answer (iii)'. 46elks is handled by robust-design instead (R-02).

### Reconciler additions from the primary texts

- Prop. 2022/23:97 p. 7: data protected so that the recipient cannot read it is not röjd, so JF-02 (ii), the backup provider, involves no disclosure.
- OSL 24:8 reaches research through its 2nd paragraph and OSF 7 § (3rd-paragraph release rule; 70 years in the 4th). OSL 24:1 also applies to questionnaire data.
- BG-plan 3.0: when consents are collected, the frist must match the consent wording. The 'minst tio år' formula satisfies this.
- REQ-DAT-006 already states that lock dumps are not archived, so dropping them removes no archive record.
- RS §2.5 (ARC-18) is added as a new item.
