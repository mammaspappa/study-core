## Challenge log

### Risk objections

- **R1 (JF-23 not a free default) — accepted in part.** Verified: dataskyddslagen 3 kap. 3 § and 5 § and prop. 2017/18:298 p. 69 show that a declared separate purpose still needs its own Art. 9 basis, and 3 kap. 5 § ties to hälso- och sjukvård. The challenger's "merged legal-opinion" is replaced by the F02 handling for consistency: a huvudman-decision on one route (A/B/C, default B = 9(2)(g)), taken in the same step as JF-01, with the route question going into the JF-01 narrowed question only if the controller cannot choose. The acute and statutory parts stay assume-default.
- **R2 (orosanmälan "over-reporting is safe") — accepted.** Verified in the Socialstyrelsen handbook p.28: the 19 kap. 4 § uppmaning "bryter … inte sekretessen". It becomes a confirm-fact on coverage plus robust wording ("kan vara skyldiga", report on consent where no duty), as in F01.
- **R3 (JF-01 scope wider than the read page) — accepted.** Verified in HSLF-FS 2016:40: 3 kap. 15 § 2, 16 § (exempts only 15 § 1) and 4 kap. 11 §. (b) and (f) move into the core question, the MFA question covers every login-free page, and a Klara confirm-fact is added if Q-08 names Klara care staff.
- **R4 (clinician's own call narrative documented nowhere) — accepted.** Added as a huvudman-decision before G3, with the default "employer journal, else a huvudman-kept research safety file outside the system". A free-text field in the system is flagged as owner decision needed (touches 'No journal, no clinical free text').
- **R5 (deferring the content export removes all oversight) — accepted, modified.** Verified that no feedback-history view exists. The fix is a raw history list in the composer for study_clinician and pi, which also gives deputies context. It replaces both the PI-only view and the studyctl sampling. The rater role and export are deferred to G4.
- **R6 (dropping checklist-week items contradicts the IPS "every incoming item") — accepted.** Verified at IPS §2 and the Monitoring paragraph. The simplification is kept, with the four conditions (a)–(d).
- **R7 (adopting the employer's care routines frames the work as care) — accepted.** The handbook carries its own short research emergency route and references the employer only for orosanmälan mechanics.
- **R8 (emergency ground differs per huvudman) — accepted.** Verified: OSL 25 kap. 12 § p.1 and 13 §, and prop. 2007/08:126 p. 202 (transfer of secrecy). The legal-ground code list is fixed per huvudman at G3.
- **R9 (no saving from the ops channel; operator must not get SLA alerts) — accepted.** Verified in plan §7 and WP04-T04. The saving is withdrawn and separate recipient lists are kept.

### Simplify objections

- **S1 (ask the PI about precedent before any jurist) — accepted.** It is step 1 of the JF-01 core item. Caveat: the PI group's known trials (NCT05826002, NCT04771234) are self-guided or non-therapist-guided according to the search summaries, so a matching precedent may not exist.
- **S2 (cut the step-up flow; use a shorter idle timeout) — accepted.** Verified: plan §7.6 and WP02-T06 have it, and no REQ or law does. A 15–30 min idle timeout is recommended so that typed messages are not lost.
- **S3 (one safety table saves nothing) — accepted.** Verified: WP02-T03 has generic append-only triggers over `safety.*`. The merge proposal is withdrawn.
- **S4 (defer or cut the crossover hold) — accepted as defer to G4; the "cut and use pause" alternative is rejected.** pause_program_sms cancels the remaining programme sends, and cancelled sends are never replayed (RDR-15). The participant would lose the wait-list programme the application promises.
- **S5 (PI classification offline) — accepted.** It goes to the TMF deviation log.
- **S6 (no contact.reveal capability) — accepted.** The phone number is shown on existing audited views and works for withdrawn participants.
- **S7 (Q-32 is a protocol default) — accepted** as assume-default "none".

### Missed items

- All eight were accepted and added as items or gaps: the acute-risk method (Q-07), the coordinator handover, the STOPP confirmation crisis line, the post-withdrawal safety call, the isMinor display, crisis-number verification and a youth line, sender legitimation, and the correction that T2–T4 review is already in scope (the real gap is 2028–2029 staffing).

### Analyst practice claims dropped or downgraded

- PC-03 ("over-reporting is the safe side"): does not hold. The JF-04 strength drops to moderate (weak for a KI huvudman).
- PC-06 (declaring purposes settles JF-23): does not hold. It becomes a huvudman-decision.
- PC-07 (prop. 2007/08:126 "how the huvudman organises" answers JF-01): mis-scoped. The research-vs-care test sentence is kept; the organisation sentence is dropped.
- PC-16 (no clinician-hours estimate): partly holds. §6 has coordinator calls only; the reconciler added an estimate.
- PC-17 (SLA via the ops channel saves 0.5 day): does not hold. Saving set to 0.
- PC-18 (three tables with their own plumbing): does not hold. The merge is withdrawn.
- PC-21 ("every Swedish therapist-supported trial acts on answers"): unsourced. Removed from the JF-23 evidence; strength is weak.

### Analyst positions kept against no objection

- The journal-module branch cut.
- The JF-01(c)(d)(g) robust-design.
- JF-03(a)(c)(e).
- The OSL 40 kap. 7 g § robust-design.
- The phrase bank as a document.
- The deferral of the eID fallback (aligned with F02).
- The audit-retention robust-design.
- Q-13 defaults.
- Q-29 option 1.
