<!-- Planning evidence, architecture options review 2026-12-09. Snapshot; not maintained. -->

# Judge — J-regulatory

**Lens.** Regulatory judge. Covers MDR qualification under MDCG 2019-11 rev.1, including the Läkemedelsverket reply and the reported CJEU C-427/24 test, and how far each architecture limits the device boundary if RC-27 triggers. Also covers: GDPR controller, processor and sub-processor structure for a Region Stockholm and/or KI research controller; how well the Etikprövningslagen system description and change control hold up (SFS 2026:1229 applies from 2027-07-01); Arkivlagen and OSL (allmänna handlingar, no gallring without a decision, utlämnande); DOS-lagen (WCAG 2.1 AA); the AI Act; and how easily regulatory considerations stay overt, documented and traceable. Schedule and developer ergonomics count only where they change the regulatory record. Example: a fallback that trips after the ethics application has been submitted.

## Criteria

| Criterion | Weight | Why |
|---|---|---|
| C1 MDR qualification evidence and device-boundary containment | 0.22 | Non-classification is the load-bearing constraint, and RC-27 is a stop condition. The question is how objectively and continuously each architecture can show that the system only stores, communicates and plainly displays data. Läkemedelsverket: 'enbart samlar in och visar individuella svar … utan att på något sätt behandla denna data' can be decisive. C-427/24, as reported, requires both intended medical purpose and objective capability. This criterion also scores how small the device would be if the sponsor's memo found the intervention to be MDSW. |
| C2 Coupling and blast radius to existing products' regulatory positions | 0.08 | Study features should not amend Egenvård's commercial IUD v2.2. That IUD already stretches beyond what the LMV reply covered: it computes subscale scores and shows published thresholds. A trial-critical system also should not inherit the regulatory lineage of journalsystem, whose own risk file says its scoring is 'sannolikt regel 11, klass IIa'. |
| C3 GDPR role clarity, processor chain and DPIA tractability | 0.12 | The controller is the forskningshuvudman, with a possible Art. 26 joint arrangement between KI and SLSO. Klara Psykiatri is the processor. The sub-processor list should be short (named EU hosting, 46elks with the BL-39 DPA, Idura), with no third-country transfer. The study DPIA must be tractable (RC-17, RC-18, RC-25). Procurement exposure (LOU) for engaging a processor is scored here too. |
| C4 Art. 25/32 data protection by design and security | 0.1 | Pseudonymisation boundary, least privilege, blast radius of a public-surface RCE, supply-chain footprint, and whether audit fails closed. These are legal obligations, not just engineering preferences. |
| C5 Stability of the ethics description and change control | 0.12 | The EPM system description is due early in 2027. It should not change after submission: hosting, processors and data-collection environments must stay the same. Kill-criterion fallbacks that trip after submission force an ändringsansökan assessment (RC-26). Consent rules must be data-driven per sub-study because of SFS 2026:1229 (RC-14, RC-16). |
| C6 Trial-integrity evidence for reporting (CONSORT 2025, CONSORT-EHEALTH, SPIRIT, ICMJE) | 0.12 | Provable allocation concealment (17–19), version trace per participant (5-iii), raw adherence events (6a-ii), registration gate (RC-23), per-participant immutable audit (RC-22, RC-24). |
| C7 Arkivlagen/OSL: no wrong purge, utlämnande, archive handover | 0.07 | Records are the controller's allmänna handlingar. No gallring without a decision (BG-plan). The controller must be able to retrieve records quickly for secrecy review under OSL 24:8, and the archive package must be in open formats (RC-19). |
| C8 DOS-lagen WCAG 2.1 AA achievability | 0.06 | Participant pages are the public controller's digital service (RC-21). Stating a non-conformance in the tillgänglighetsredogörelse does not make it lawful. Only a reported 'oskäligt betungande' assessment does, and Digg can review it. |
| C9 Traceability and proportionate validation burden | 0.08 | Can every regulatory claim be traced to a test or a document version? How much code must be shown inert or validated? How much existing documentation drift (BL-29) must be fixed first? Läkemedelsverket #6 recommends lifecycle and risk standards even for non-devices. |
| C10 Post-project regulatory continuity | 0.03 | SRC-APP-24: Klara Psykiatri keeps the system secure after 2030. Art. 32 duties and the boundary must survive a change of maintainer, and the 'manufacturer'/'provider' must be nameable. |

## Scores

### A1-extend-egenvard — weighted total 5.17
- C1 MDR qualification evidence and device-boundary containment: 4 — Shipped image contains score totals, published thresholds, progress bars, branching and AI, all disabled by flag. IUD v2.2 §Subscale Scoring (lines 380–396) is outside what the LMV reply covered. IUD §Boundaries line 260 says 'NOT … a participant monitoring system', which contradicts the F7 review queue unless amended. If the intervention is MDSW, the whole multi-customer platform is drawn in.
- C2 Coupling and blast radius to existing products' regulatory positions: 2 — The study amends the commercial IUD, DPIA, ToS (§10.2 'no health information in SMS') and DPA. The commercial non-MDR position becomes hostage to a research protocol, and the reverse.
- C3 GDPR role clarity, processor chain and DPIA tractability: 5 — Possible two-layer processor chain: the 'platform operator' entity and Klara. The DPA template names a psychotherapist as controller. Sub-processor lists contradict each other (Anthropic/Backblaze vs 'no US'). Everything must be re-papered.
- C4 Art. 25/32 data protection by design and security: 5 — 49k LOC and ~900 locked packages. RLS is inert and audit fails open until fixed. The DB-role design is good but is retrofitted onto a defective base.
- C5 Stability of the ethics description and change control: 7 — Can be described now at function level. The kill switch to greenfield TS by 2027-02-15 keeps the data flows if hosting and processor are fixed at G0.
- C6 Trial-integrity evidence for reporting (CONSORT 2025, CONSORT-EHEALTH, SPIRIT, ICMJE): 7 — Sealed table import, hash-chained audit and ContentRelease trace are planned. Their credibility depends on BL closure.
- C7 Arkivlagen/OSL: no wrong purge, utlämnande, archive handover: 5 — enforce-retention and cleanup-expired-tokens exist in the codebase. Study mode must prove them absent, and other deployment modes keep them, so regression risk persists.
- C8 DOS-lagen WCAG 2.1 AA achievability: 7 — Server-rendered pages, axe in CI, Radix primitives.
- C9 Traceability and proportionate validation burden: 5 — Large existing corpus, but it has drifted. The Art. 30 record claims controls that do not exist, and there are miscitations. 49k LOC must be shown unreachable.
- C10 Post-project regulatory continuity: 6 — One TS stack. But the study instance keeps inheriting evolution of the commercial platform's IUD.

### A2-egenvard-plus-study-core-service — weighted total 7.27
- C1 MDR qualification evidence and device-boundary containment: 8 — Small Study Core. Go import-rule tests keep schedule and dispatch away from the answer values, which are an opaque type. If MDSW, the device would be Study Core plus a forked shell, about 10k LOC.
- C2 Coupling and blast radius to existing products' regulatory positions: 7 — Egenvård only authors content and supplies renderer code. A short IUD note suffices, but Egenvård-derived code still runs in the participant browser.
- C3 GDPR role clarity, processor chain and DPIA tractability: 6 — One participant-data store. The authoring instance processes staff data, so another processor relationship is needed if a different entity runs it. Static-shell access logs (IP addresses) must stay with Klara.
- C4 Art. 25/32 data protection by design and security: 8 — No server-side JS on the public path, sc_public functions-only role, about 6 Go dependencies, fragment tokens keep tokens out of logs.
- C5 Stability of the ethics description and change control: 7 — Kill criteria K1/K3 fall before submission. The shell fallbacks do not change data flows.
- C6 Trial-integrity evidence for reporting (CONSORT 2025, CONSORT-EHEALTH, SPIRIT, ICMJE): 8 — Statistician-held SHA-256 commitment, age-encrypted list, phase_activation (core, content, shell) triple, outbox events.
- C7 Arkivlagen/OSL: no wrong purge, utlämnande, archive handover: 8 — App roles have no DELETE. studyctl extracts serve utlämnande. Dual-control gallring.
- C8 DOS-lagen WCAG 2.1 AA achievability: 6 — Client-rendered React shell needs JS to fetch the payload. Not a violation, but less robust than no-JS HTML, and two UIs (shell and Go console) to audit.
- C9 Traceability and proportionate validation burden: 7 — Small validated surface, but two repos and two toolchains with a vendored contract that must be kept in sync.
- C10 Post-project regulatory continuity: 5 — Klara must maintain both Go and React/TS.

### A3-greenfield-minimal-system — weighted total 7.45
- C1 MDR qualification evidence and device-boundary containment: 8 — 8–12k LOC with nothing dormant. import-linter and template-context tests are strong. No neutral-courier layer to fall back on, but a small device if MDSW.
- C2 Coupling and blast radius to existing products' regulatory positions: 10 — Neither Egenvård's nor journalsystem's documents are touched.
- C3 GDPR role clarity, processor chain and DPIA tractability: 7 — Single system, short sub-processor list (Swedish IaaS, 46elks, Idura). Developer has no production access by default.
- C4 Art. 25/32 data protection by design and security: 7 — Small dependency set and Django built-ins. But a single app_rw role serves both public and staff surfaces, and the Django admin is enabled for staff tables.
- C5 Stability of the ethics description and change control: 6 — The description precedes the code. The M1 fallback on 2027-03-31 to remediated Egenvård would trip after the pilot application and could change the operator and processor chain.
- C6 Trial-integrity evidence for reporting (CONSORT 2025, CONSORT-EHEALTH, SPIRIT, ICMJE): 7 — SECURITY DEFINER alloc.assign with a second-person checksum. Planned reconciliation by body hash in 46elks history conflicts with dontlog=message.
- C7 Arkivlagen/OSL: no wrong purge, utlämnande, archive handover: 7 — No purge code and per-participant extracts. No-DELETE is not made explicit at grant level.
- C8 DOS-lagen WCAG 2.1 AA achievability: 8 — No-JS semantic HTML with native controls.
- C9 Traceability and proportionate validation burden: 8 — Small, readable, one repo, REQ markers in tests.
- C10 Post-project regulatory continuity: 6 — Python is widely known, but Klara's acceptance is unverified.

### A4-edc-hybrid — weighted total 6.94
- C1 MDR qualification evidence and device-boundary containment: 8 — Kurir lacks any processing capability, and REDCap is a general research EDC kept score-free by redcap-lint. If MDSW, this is the standard setup: a validated EDC alongside a small device. But REDCap's ASI and Alerts settings are not visible to the API, so they need manual checks.
- C2 Coupling and blast radius to existing products' regulatory positions: 9 — Fully separate from Egenvård and journalsystem.
- C3 GDPR role clarity, processor chain and DPIA tractability: 7 — The research record sits in the controller's own system: Karolinska REDCap is the same legal entity as Region Stockholm, so no PuB is needed. The identity/research split is a strong privacy-by-design measure. But there are two environments plus a linkage key, two audit trails, and the instance choice depends on which controller is decided.
- C4 Art. 25/32 data protection by design and security: 6 — Kurir is small. REDCap's PHP XSS/SQLi patch stream is outside the project's control (mitigated by pseudonymisation). An API token bridges the two systems.
- C5 Stability of the ethics description and change control: 6 — REDCap is familiar to EPM. But K1 depends on institutional consent, and K4 (moving questionnaires into Kurir) would change the data-collection environment after submission.
- C6 Trial-integrity evidence for reporting (CONSORT 2025, CONSORT-EHEALTH, SPIRIT, ICMJE): 7 — Institutionally validated randomisation with statistician-only Setup rights. REDCap admins can see the allocation table. The REDCap version is not frozen, and withdrawal and allocation must be synchronised across the seam.
- C7 Arkivlagen/OSL: no wrong purge, utlämnande, archive handover: 8 — Records sit in the authority's own system, and the CDISC ODM archive export is well understood.
- C8 DOS-lagen WCAG 2.1 AA achievability: 4 — REDCap surveys do not fully meet WCAG 2.1 AA. Stating 'known deviations' in the statement is not a lawful cure.
- C9 Traceability and proportionate validation burden: 6 — Validation is split three ways, and a loggutdrag must merge two logs.
- C10 Post-project regulatory continuity: 6 — Research records stay with the institution. Kurir is small.

### A5-journalsystem-based — weighted total 5.64
- C1 MDR qualification evidence and device-boundary containment: 5 — Deleting the interpretive code at source is right, but 45–60k LOC remain. The lineage is an EHR whose own risk file says 'sannolikt regel 11, klass IIa' and whose compliance matrix lists MDR as 'Under bedömning'. The LMV note expressly excludes journalsystem. Deletion completeness must be proven.
- C2 Coupling and blast radius to existing products' regulatory positions: 6 — Egenvård is not touched. The risk is reviewers perceiving the fork as an EHR.
- C3 GDPR role clarity, processor chain and DPIA tractability: 5 — The PDL framing must be undone ('Practice' as the study). The sub-processor register lists Backblaze (US) and AI providers and must be rebuilt. An optional second vårdgivare instance adds a chain. A5 alone raises LOU, which is good.
- C4 Art. 25/32 data protection by design and security: 5 — Next.js. The lockfile has 4 critical and 17 high production advisories today. No RLS or database role separation. Audit is fire-and-forget until replaced.
- C5 Stability of the ethics description and change control: 6 — Platform controls exist. But the G0 lineage-acceptance kill could flip the whole basis.
- C6 Trial-integrity evidence for reporting (CONSORT 2025, CONSORT-EHEALTH, SPIRIT, ICMJE): 7 — Sound reveal design and a mature audit model.
- C7 Arkivlagen/OSL: no wrong purge, utlämnande, archive handover: 5 — Provisioning installs a monthly 'retention-check.ts --delete' cron (verified, provision-org.sh ~L784). It must be removed and proven absent.
- C8 DOS-lagen WCAG 2.1 AA achievability: 7 — No-JS server forms plus iOS lessons already learned.
- C9 Traceability and proportionate validation burden: 6 — Best process templates of any option (ISO 14971, IEC 62304, change classes), but a large retained surface to re-verify.
- C10 Post-project regulatory continuity: 5 — Large fork with no upstream.

### A6-database-centric — weighted total 8.38
- C1 MDR qualification evidence and device-boundary containment: 9 — Value opacity, no scoring function, a review queue independent of value columns and human-only feedback are all proven by catalog and privilege tests on every commit. Weakest link: app templates (closed by the A3 template-context graft). Small device if MDSW.
- C2 Coupling and blast radius to existing products' regulatory positions: 9 — Scored as the recommended greenfield variant. Bolted onto A1 it would fall to about 3.
- C3 GDPR role clarity, processor chain and DPIA tractability: 7 — Single system with no extra sub-processor. Separate identity and research schemas. Art. 30 inputs can be generated from COMMENT ON.
- C4 Art. 25/32 data protection by design and security: 9 — Login roles can only EXECUTE api functions. The participant web holds no field key or 46elks credentials. No DELETE anywhere. pgaudit on alloc.
- C5 Stability of the ethics description and change control: 8 — The state machine, invariant list and data flows are technology-neutral and versioned. The kill fallback (constraints plus ledgers only) does not change data flows.
- C6 Trial-integrity evidence for reporting (CONSORT 2025, CONSORT-EHEALTH, SPIRIT, ICMJE): 9 — Database gates, UNIQUE slot keys, commitment check, CONSORT conservation property tests, content_release FK enforced NOT NULL.
- C7 Arkivlagen/OSL: no wrong purge, utlämnande, archive handover: 9 — No DELETE privilege, proven by pgTAP. Read-only end state. Gallring needs a separate archivist role.
- C8 DOS-lagen WCAG 2.1 AA achievability: 8 — Server-rendered no-JS HTML.
- C9 Traceability and proportionate validation burden: 8 — Each invariant is stated three times (model, pgTAP, property tests) with IDs. Requires PL/pgSQL review skill.
- C10 Post-project regulatory continuity: 5 — PL/pgSQL maintainer risk at Klara.

## Ranking

1. A6-database-centric
2. A3-greenfield-minimal-system
3. A2-egenvard-plus-study-core-service
4. A4-edc-hybrid
5. A5-journalsystem-based
6. A1-extend-egenvard

## Recommended architecture

RECOMMENDATION (regulatory lens): a separate, purpose-named study system with a neutral participant brand. It has A3's decoupled single-system shape and A6's database-enforced invariant core. Egenvård and journalsystem are not used at runtime, and REDCap hosts no participant-facing surfaces.

1. SYSTEM OF RECORD: PostgreSQL 18, self-managed, on a Swedish IaaS named at G0 (BL-40).
- Schemas: ref, identity, study, alloc, audit, ops, export.
- Login roles svc_participant, svc_staff and svc_worker have EXECUTE on api.* only. They have no table privileges and no DELETE on anything.
- Append-only ledgers: consent, state transitions, answers (corrections are new rows), content releases, and a hash-chained audit with a statement-level TRUNCATE trigger.
- svc_worker cannot SELECT answer value columns. pgaudit logs any access to alloc.
- SQL-first migrations run with ON_ERROR_STOP. Prisma db push is never used.
- pgTAP catalog tests prove: value opacity of schedule, claim and review-queue definitions; no DELETE grants; pinned search_path on every SECURITY DEFINER function; no egress extensions; no scoring functions.

2. THIN APP LAYER: TypeScript on Node 26 LTS. Hono or Fastify, server-rendered no-JS HTML, zod, jose, at most about 25 direct dependencies. No Next.js and no React Server Components.
One image runs as three processes:
- participant-web: neutral host, no field key, no 46elks credentials, strict CSP, Referrer-Policy no-referrer, token paths redacted in Caddy logs.
- staff-web: separate host with IP allowlist. Mandatory MFA via BankID through Idura OIDC, or WebAuthn/TOTP. Sessions are validated inside the database.
- worker: no inbound port. Sends via 46elks with dontlog=message on every token-bearing and feedback SMS, and reconciles by provider message id and delivery reports, not by message body.
Port the hardened journalsystem modules as code: request-ip, the 46elks delivery webhook, Idura OIDC, the OTP flow, fetch-with-timeout.
The language is not regulatory load-bearing. Python/Django or Go is acceptable if Klara Psykiatri's named maintainer requires it in writing at G0. The invariants live in the database, so the analysis does not change.

3. CONTENT AS CODE in the study repo.
- ContentRelease manifest with a SHA-256 per file.
- Forbidden-terms lint (RC-08/09), GSM-7 segment check and a crisis-block presence test.
- PI approval plus a recorded RC-26 'ändringsansökan needed?' assessment per change.
- content_release_id is NOT NULL on every slot, message, token event and answer.

4. RANDOMISATION.
- The independent statistician generates the sequence offline (R) and hands over a SHA-256 commitment.
- The data manager imports it into alloc. api.randomise reveals one row only after consent, a human eligibility decision, baseline, and the RCT registration gate have all passed.
- Post-trial commitment check. Arms are exported blinded as A/B. The pilot is single-arm by CHECK constraint.

5. OPERATIONS.
- Encrypted PITR (pgBackRest after a continuity check, or the ported journalsystem WAL chain) to EU object storage with Object Lock. Quarterly restore drills.
- System-health-only alarms: missed or unknown sends, heartbeat, backup age. External dead-man's switch.
- Claude Code and the developer have no production access, so they are not sub-processors.

6. EGENVÅRD AND REDCAP.
- Egenvård: dev instance only, for Q1 2027 focus-group prototypes with synthetic content. No participant data, so no IUD change is needed.
- REDCap: used only if the controller mandates it, and then only as a staff-side eCRF and archive target, never for participant-facing surveys (DOS-lagen).

REGULATORY RECORD, separate from the Egenvård corpus:
- (a) Study-system intended-purpose statement v1.0 with a per-function MDCG 2019-11 rev.1 walk. Functions: fixed-schedule SMS, token checklist storage, verbatim goal echo, chronological raw review queue, clinician click-to-send, sealed allocation reveal, date-based crossover, research consent, export. Evidence annex: catalog tests, template-context tests, route manifest.
- (b) Sponsor qualification memo, signed before the first EPM submission. It frames the intervention as recovery and sleep-habit support for working young adults, not prevention or treatment of insomnia disorder. It explicitly forbids in-system sleep-window or sleep-efficiency computation.
- (c) Technology-neutral Systembeskrivning by 2027-01-31: state machine, data flows, storage location, named sub-processors, identity assurance, withdrawal semantics.
- (d) The controller's study DPIA, with the system threat model as input.
- (e) Art. 28 DPA plus study annex on the controller's own PuB template, rather than Egenvård's DPA template, which names a psychotherapist as controller.
- (f) RDR register and a REQ↔RC↔test traceability matrix.

BOUNDARIES:
- Controller: the forskningshuvudman. Decide at G0 between KI, Region Stockholm/SLSO, or a joint Art. 26 arrangement.
- Processor: Klara Psykiatri. The route under LOU is confirmed at G0.
- Sub-processors: Swedish IaaS, EU object storage, 46elks (Art. 28 DPA, or a documented controller role for traffic data under LEK), Idura only if BankID is used. No AI, CDN or analytics.
- The system is not a PDL journal. Any care act is journaled in Klara's or the region's ordinary journal, per a G0 legal opinion.
- Data held by the processor remain the authority's allmänna handlingar. The DPA fixes a turnaround time for extracts needed for utlämnande and secrecy review.

SEQUENCING:
- G0 by 2027-01-31 (human actions): controller, processor and LOU route, hosting, 46elks DPA, sponsor MDR memo, PDL opinion, maintainer-language confirmation, Systembeskrivning, and a re-targeted informal question to Läkemedelsverket.
- G1 by 2027-02-28: core invariants green in CI. Otherwise apply A6's kill criterion: constraints plus ledgers only, transitions in the app.
- G2 about 2027-06-01: pilot system, single-arm, with a registration gate configurable per sub-study (on for the pilot if it collects ISI).
- G3/G4 by 2027-10-31: RCT release frozen. Upgrades only outside the T1–T4 windows. Archive handover and read-only end state before 2030-01-01.

## Grafts

- From A3 into A6: template-context and lint tests that fail if any participant view receives a count, percentage, score or streak. This closes A6's admitted weakest link, where app templates sit outside the database proof.
- From A2: a SHA-256 commitment of the allocation list held by the statistician and verified after the trial. This makes operator or superuser tampering detectable (CONSORT 19).
- From A2/A6: a functions-only public database role, plus a participant-web process that holds no decryption key and no SMS credentials. A public-surface RCE then reaches only token-scoped functions.
- From A5: delete-not-flag, plus a route-manifest allowlist checked against the build output. The study image should contain no scoring, AI, progress or journal code at all.
- From A5: Caddy log redaction for token paths. A2's fragment tokens are incompatible with no-JS pages, so use Referrer-Policy: no-referrer and non-consuming GETs instead.
- From A1: recruitment-channel codes in URLs are neutral and never identify an employer (RC-20). Clinician feedback defaults to a link-wrapped neutral notice so health text stays out of 46elks history (RC-10, ToS §10.2 logic).
- New, verified against 46elks docs: send every token-bearing and feedback SMS with dontlog=message. Otherwise raw 256-bit tokens and feedback text sit in the provider's history, where anyone with account access could open participant pages and pollute the per-participant audit. Consequence: reconcile by provider id and delivery reports, not by body hash as A3 planned.
- From A3: a fixed-calendar feedback roster derived from the start date (for example Tue/Fri), instead of a 'days since last send' worklist. This is the cleanest reading of RC-03.
- New: in the study system's own intended-purpose statement, classify content-free, value-independent questionnaire-completion reminders as research administration ('communication' under MDCG step 3) through an RDR. This reduces ITT missing data without inheriting Egenvård's blanket RC-03 ban. The reminder predicate may read only whether a submission exists, enforced by column grants (A6). Disclose it in the ethics application.
- New: an explicit tripwire and test forbidding any in-system sleep-window or sleep-efficiency computation (CBT-I sleep restriction), and any activity recommendation derived from answers. These are the most likely ways the intervention itself turns into MDSW.
- From A6: an ethics_approval.law_regime field and minor_policy rows per sub-study, so pilot (pre-2027-07-01) and RCT (SFS 2026:1229) consent rules coexist as data.
- From A6: data minimisation. Store the personnummer HMAC and date of birth from BankID; keep full personnummer ciphertext only if the controller decides it is needed.
- From A4: keep the Karolinska REDCap principle even without REDCap. Identity and the key file live in a separate schema and leave only as a separately encrypted export to the controller's key custodian.
- From A5: put the LOU/procurement question for engaging Klara Psykiatri as processor on the G0 checklist for every option, not just A5. Use the controller's own Region Stockholm PuB template.
- New: a DPA clause stating that study data remain the controller's allmänna handlingar held for technical processing, and that the processor delivers requested extracts within a fixed time for the controller's OSL 24:8 secrecy review.
- New: a registration gate configurable per sub-study, on for the pilot whenever it collects health outcomes (ISI). The ICMJE trial definition does not require a comparator.

## Deal-breakers

- **A1-extend-egenvard**: Deal-breaker as the trial's system of record unless (a) the study image is built with the non-study modules deleted at source and (b) the study gets its own intended-purpose statement rather than amendments to Egenvård's IUD. Reasons: Egenvård's IUD v2.2 itself computes subscale totals with published thresholds, which is outside what the Läkemedelsverket reply covered. Its §Boundaries says it is 'NOT … a participant monitoring system', which F7 contradicts. Running the RCT on it ties the commercial non-MDR position to a research protocol. If RC-27 triggers, the whole platform is drawn into an Art. 82 investigation. Once (a) and (b) are applied, A1 converges on A3/A6 and keeps only the reuse benefit.
- **A4-edc-hybrid**: Participant-facing REDCap surveys do not fully meet WCAG 2.1 AA. Under DOS-lagen, disclosing this in the tillgänglighetsredogörelse does not make it lawful. Only a reported 'oskäligt betungande' assessment does, and that is hard to defend when Kurir could host the same questionnaires for about 3–4 weeks of work. So the hybrid as specified is not acceptable for a public controller. REDCap remains acceptable as a staff-side eCRF, randomisation and archive target.
- **A5-journalsystem-based**: Conditional. It fails if the G0 regulatory adviser or DPO will not accept a product derived from an EHR whose own risk file says scoring is 'sannolikt regel 11, klass IIa' and whose Läkemedelsverket correspondence expressly excludes it. It also fails if deletion completeness cannot be shown by invariant tests. A rebuilt sub-processor register (Backblaze and AI providers removed) and removal of the retention-check --delete cron are mandatory.
- **A6-database-centric**: The variant bolted onto Egenvård in place (A6+A1) is a deal-breaker. Two migration systems, plus Prisma db push silently dropping triggers and functions, defeats the premise that the invariants are proven in the database. Only the separate-database greenfield variant is acceptable.
- **All options**: No real participant on any option without: an ethics approval in force for the sub-study (RC-14); a signed sponsor MDR qualification memo (RC-13, RC-27); a named hosting provider (BL-40); a 46elks Art. 28 DPA or a documented controller role for traffic data (BL-39); the controller's study DPIA (RC-18); and, for the RCT, a trial registration (RC-23).

## Factual errors found

- **A1-extend-egenvard**: claim «The Läkemedelsverket reply 'is decisive only for collecting and showing individual answers without processing them, so it fits Egenvård's score-free design.'» → Egenvård is not score-free. IUD v2.2 §Subscale Scoring (intended-use-declaration.md lines 380–396) has the platform compute total and subscale scores and display published thresholds 'alongside scores', and the code has computeScaleTotal and severity-label highlighting (BL-20). journalsystem's 2026-04-02 note limits the reply to the score-free Terapistöd form collection as it then existed. The reply also says it 'kan vara en avgörande omständighet', not that it is decisive; it declines to give a förhandsbesked; and it warns that collecting, processing and presenting data so that it supports a decision can be enough to qualify.
- **A2-egenvard-plus-study-core-service**: claim «CVE-2025-29927 (CVSS 9.1, self-hosted standalone, 'which is Egenvård's output mode') is part of the Next.js exposure that A2 removes from the trial path.» → Egenvård does use output: 'standalone' (next.config.mjs line 7). But CVE-2025-29927 was fixed in March 2025 in 12.3.5/13.5.9/14.2.25/15.2.3 (NVD, https://nvd.nist.gov/vuln/detail/CVE-2025-29927), and Next 16.x (Egenvård ^16.1.6) is not affected. React2Shell (CVE-2025-55182) was fixed in React 19.2.1, and Egenvård pins ^19.2.4. Both are precedents for the vulnerability class, not live exposures. The live exposure is the BL-02 lockfile advisories, for example the October 2026 RSC/'use cache' RCE fixed in 16.4.1.
- **A6-database-centric**: claim «PostgreSQL 18's 'BEFORE TRUNCATE statement triggers close the TRUNCATE gap in Egenvård's audit-triggers.sql', and Egenvård's TRUNCATE protection is 'only a comment'.» → Statement-level TRUNCATE triggers have existed since PostgreSQL 8.4, so this is not a PG 18 reason. egenvard/scripts/audit-triggers.sql defines prevent_audit_truncate() (lines 35–42) but never attaches it as a trigger, and leaves the REVOKE commented out (line 46). The gap is fixable on PG 16.
- **A4-edc-hybrid**: claim «REDCap's WCAG shortfalls are mitigated by listing 'the known REDCap deviations in the controller's tillgänglighetsredogörelse' (also K4: 'the controller will not accept as declared deviations').» → DOS-lagen requires the statement to disclose inaccessible content, but disclosure does not make it compliant. Exemption requires a documented 'oskäligt betungande' assessment, which must itself be reported in the statement and can be reviewed by Digg (prop. 2017/18:299; e.g. https://regeringen.se/om-webbplatsen/tillganglighetsredogorelse/). Such an assessment is weak where a conformant alternative exists at modest cost.
- **A5-journalsystem-based**: claim «CJEU C-427/24: 'a disabled flag leaves the function objectively present, deleted code does not' (A6 makes the same inference that the judgment makes catalog proofs the decisive evidence).» → As reported (judgment 2 July 2026; Osborne Clarke https://www.osborneclarke.com/insights/cjeu-judgment-redraws-perimeter-eu-medical-device-rules, Heuking https://www.heuking.de/en/news-events/newsletter-articles/detail/patient-wristbands-as-medical-devices-or-mere-identification-tools-the-cjeu-on-intended-purpose-under-the-mdr.html), the holding is a two-part test: a medical purpose intended by the manufacturer AND objective capability to achieve it. Mere use in a healthcare setting is not enough. The judgment says nothing about dormant code, so flag-versus-delete is an extrapolation. The test also cuts the other way: its first limb (the sponsor's 'prevention av sjukfrånvaro', CBT-I, ISI framing) cannot be fixed by architecture. Judgment text not read on CURIA; UNVERIFIED-verbatim.
- **A5-journalsystem-based**: claim «46elks 'dontlog' semantics are UNVERIFIED (seen only on a third-party mirror).» → The official 46elks docs (https://46elks.com/docs) say that dontlog=message avoids storing the message text in history while the other parameters are still stored. This is verified via the docs snippet. A consequence the advocates missed: A3's planned reconciliation by 'body hash' against 46elks history stops working once dontlog is used, so reconcile by provider id instead.
- **A2-egenvard-plus-study-core-service**: claim «Opens 'are never consumed by link previews, because the token is in the fragment' (fixes BL-21).» → Overstated. The fragment is never sent in HTTP requests, but a preview renderer that executes JavaScript would run the shell, read location.hash and could POST page/opened. The real protection is that opens never consume the token and can be classified offline. Which SMS clients execute JS for previews is UNVERIFIED.
- **A1-extend-egenvard**: claim «A1 'inherits the most developed non-MDR argument available' and the regulatory documents need only amendments.» → The corpus is extensive but internally inconsistent (BL-29). Art. 30 claims controls that do not exist. The DPA names only a psychotherapist as controller. The sub-processor lists contradict each other. Etikprövningslagen is cited as §3 instead of 4 §, and HSLF-FS 2021:52 instead of 2021:32. ToS §10.2 / DPA §4.2.4 forbid health information in SMS, which the F6 feedback contradicts. IUD line 260 says Egenvård is 'NOT … a participant monitoring system', which F7 contradicts. The argument needs substantive revision, not just amendment.

## What would change this ranking

- If the controller (Region Stockholm/SLSO or KI) requires its own institutional platform or a procured, region-hosted solution, A4 moves to first, but only with every participant-facing page (consent, checklist, questionnaires) in Kurir and REDCap kept staff-side. A self-hosted Klara-operated system would then be blocked.
- If the sponsor's qualification memo or an adviser concludes the intervention is MDSW (RC-27), the small-core options gain further: A6, A3, A2, and A4 because an EDC plus a small device is the normal Art. 82 setup. A1 drops sharply because the whole multi-customer platform is drawn in. A5 partly recovers thanks to its IEC 62304 and ISO 14971 templates.
- If Klara Psykiatri cannot name a maintainer with PostgreSQL/PL/pgSQL competence (or contract support) by G2, A6 reduces to constraints plus ledgers. A3 (and A2 if Go is acceptable) then ties with or overtakes it, because the remaining regulatory advantage is mostly no-DELETE and the functions-only grants, which A3 can adopt.
- If an external WCAG 2.1 AA audit of the configured institutional REDCap surveys finds no failures in core participant flows, A4 rises above A2 and close to A3.
- If a re-targeted informal answer from Läkemedelsverket, or the sponsor's adviser, explicitly endorses Egenvård's general-purpose courier framing for this study, and Egenvård's own subscale-scoring position is reassessed, A1 rises to the middle of the ranking.
- If the G0 legal opinion says the clinician monitoring, feedback and referral routine is hälso- och sjukvård that must be journaled in the same system, A5's mature PDL journal becomes relevant. All options would then need re-planning because controllers would be mixed.
- If the Region's procurement rules (LOU, threshold UNVERIFIED) prevent engaging Klara Psykiatri as processor in time, all options that rely on Klara as operator (A1, A2, A3, A5, A6, and Kurir in A4) are blocked equally. Institution-hosted components (A4) then gain.
- If the pilot must be production-ready before about 2027-06-01 and greenfield cannot meet it, a remediated A1 becomes the least-bad fallback, but only with a separate study database carrying the A6 grants, a study image with non-study modules deleted, and the study's own intended-purpose statement. It would then score about 6.
- If the CURIA text of C-427/24 differs materially from the commentators' two-part-test reading, the weight on code-level evidence in C1 would be revisited.
- If a schedule or delivery-risk criterion were added (outside this lens), A1 and A5 would gain relative to A3 and A6.

# Judge — J-trial-integrity

**Lens.** Trial integrity: CONSORT 2025 (items 2, 3, 10, 17a/17b, 18, 19, 24a), CONSORT-EHEALTH v1.6.1 (5-iii, 6a-ii), SPIRIT 2025 (items 2, 22, 26, 31) and ICMJE registration. The questions are whether the allocation is concealed and cannot be manipulated, whether the protocol is delivered faithfully and deviations are recorded, whether every delivered content version can be traced, how complete and good the primary-outcome data are (both the SMS-registered recovery behaviours and the questionnaires), whether the data are ITT-ready and support blinded analysis, and whether the system can be validated before the pilot and again before the RCT. Regulatory, security and maintainability count here only as far as they threaten those properties.

Two cross-cutting findings that no advocate raised, which apply to every option:
(1) The primary outcome "återhämtningsbeteenden som registreras via SMS-plattformen" exists only in the intervention arm during weeks 1–4, because the wait-list gets no daily SMS. The between-arm primary comparison must therefore use the recovery-behaviour questionnaire items, collected identically in both arms and timed from the randomisation date. The daily checklist is process and adherence data. The protocol must say so before the system description is frozen.
(2) "Blinded A/B arm coding" in the export is defeated if the events and adherence file goes to the same analyst. Only the intervention arm has daily-send events in weeks 1–4, and in A1 and A4 the statistician who generates the sequence also holds the arm mapping.

## Criteria

| Criterion | Weight | Why |
|---|---|---|
| C1 Allocation concealment and randomisation integrity | 15 | CONSORT 17a/17b/18/19 and SPIRIT 22. The independent sequence generator, no visibility of the sequence before assignment, and a reveal only after consent, eligibility and baseline are all required. The trial is open-label and uses permuted blocks, so there must be no staff discretion over when randomisation happens. Tampering must be detectable, for example by a commitment check, and the people who generate the sequence must be separated from those who enrol. |
| C2 Primary-outcome data completeness and quality | 18 | The primary outcomes are the SMS-registered recovery behaviours and ISI. What matters: server timestamps, one submission per token, explicit yes/no items (so 'submitted, none done' is distinct from 'missing'), link previews that do not consume tokens, robust capture with no JS and on cheap phones, follow-up windows timed identically in both arms, a reminder policy that does not depress response or make it differ between arms, and phone-change handling. This criterion has the highest weight because the power calculation allows only a 20% missing-data margin. |
| C3 Protocol fidelity and delivery reliability | 15 | CONSORT 24a and CONSORT-EHEALTH 6a-ii. Required: exactly-once-ish daily sends with DST and quiet hours, detection of a missed send fast enough to rescue it inside the window, every deviation recorded, a wrong-arm guard, a crossover that is automatic and date-based with no interaction or human-timing dependence, and a withdrawal that stops all sends in one transaction. |
| C4 Version traceability and change control | 12 | CONSORT-EHEALTH 5-iii, CONSORT 10 and SPIRIT 31. Each participant must have an exact trace of the content, template and system version delivered, with a release freeze per phase, a dated change log, the RC-26 ändringsansökan assessment, and no external party able to change participant-facing behaviour mid-trial. |
| C5 ITT and export readiness, analysis blinding | 12 | Long-format data with explicit rows for missed timepoints, a codebook generated from the frozen definitions, CONSORT flow derived from a transition ledger, separate key files, a database-lock procedure before unblinding, a blinding design the export cannot accidentally defeat, and an archive package. |
| C6 Single system of record and audit coherence | 10 | One participant timeline and one per-participant audit chain, with no cross-system reconciliation seam where a withdrawal, an allocation or an outcome copy can diverge. Loggutdrag and monitoring must be possible from one place. |
| C7 Validation feasibility before pilot and RCT | 10 | The size of the custom surface that must be validated, how testable the invariants are (with machine-checked evidence a monitor can inspect), a credible OQ/PQ plan, the pilot acting as PQ, and a separate RCT re-validation of randomisation, crossover and export. |
| C8 Schedule and stability across the trial | 8 | A production-grade pilot is needed around May–August 2027 and an RCT freeze before the first RCT consent. Stability through 12-month follow-up in about 2029 means no forced framework or runtime majors that change participant-facing behaviour during continuous rolling enrolment. |

## Scores

### A1-extend-egenvard — weighted total 7.09
- C1 Allocation concealment and randomisation integrity: 7 — Sealed table imported by the statistician, SECURITY DEFINER reveal under FOR UPDATE, SHA-256 receipt, audited reveal. Weaknesses: the RA clicks 'Randomisera', so the RA controls timing. The same statistician generates the sequence and holds the unblinding key. There is no post-trial check of consumed slots against the commitment.
- C2 Primary-outcome data completeness and quality: 7 — One submission per token, server timestamps, opens logged without consumption, goal version echoed back. The checklist is stored as raw booleans with no explicit 'not done' state. Reminders are manual and audited. The Egenvård form and token pipeline (BL-18 to BL-21) is still the starting point.
- C3 Protocol fidelity and delivery reliability: 8 — Own SKIP LOCKED claim, unique slot key, same-token retries, provider status check, per-slot reconciliation 30 minutes after each slot, 200×28 soak with kills, date-based crossover independent of T1, a property test for the arm guard, and a worker role that cannot SELECT values.
- C4 Version traceability and change control: 8 — Content as code, a ContentRelease id on every message, token and response, the editor disabled, Kritisk-Studie PRs. A forced Next.js major (16 maintenance ends about October 2027) falls during the RCT.
- C5 ITT and export readiness, analysis blinding: 7 — Long-format responses, events, state transitions and codebook, with the key file separate. Blinding is weak: the statistician generates the sequence and holds the key, and events.csv reveals the arm.
- C6 Single system of record and audit coherence: 8 — One system with a hash-chained per-participant audit. Pilot and RCT run on separate instances with separate keys, which makes deduplicating prior participation across sub-studies awkward.
- C7 Validation feasibility before pilot and RCT: 5 — About 49k inherited lines and 40 BL defects. CI has never been green. Unused modules must be proven unreachable. The validation scope is the largest of all options.
- C8 Schedule and stability across the trial: 6 — Earliest credible pilot date (2027-05-28 at about 60%), but the BL-closure assumption is fragile. A Next.js major, monthly RSC patching on a public surface and a Node upgrade all fall inside the trial.

### A2-egenvard-plus-study-core-service — weighted total 7.98
- C1 Allocation concealment and randomisation integrity: 9 — Sequence age-encrypted to the service, SHA-256 commitment held by the statistician and verified after the trial against consumed slots, no listing endpoint, operator separated from enrolment, pgaudit on superuser sessions, and the A/B mapping sealed separately. The RA click still gives the RA control of timing.
- C2 Primary-outcome data completeness and quality: 7 — Answers stored as codes, idempotency keys, server-time open events, validation against a frozen schema. Fragment tokens require client JS to render and submit, and there is no no-JS path, which is a capture risk for the primary outcome. Reminders are an RDR decision with manual reminders allowed.
- C3 Protocol fidelity and delivery reliability: 9 — Deterministic same-token retries, an 'unknown' state reconciled from DLRs keyed by dispatch id, missed sends written as system deviations, a 21:45 audit, nightly invariants (every submission has a review item), arm guard in both DB and app, fixed-date crossover, and DST tests across all six transitions.
- C4 Version traceability and change control: 9 — Each phase activation records the triple of studycore SHA, content release and shell build hash. Every event carries the release id, item hash and builds. Unapproved or edited releases cannot be activated. This is the strongest per-event trace of all options.
- C5 ITT and export readiness, analysis blinding: 8 — data_long, participants, events and consent events, a codebook generated from releases, a manifest of hashes, and a sealed mapping. Events still reveal the arm unless the export is split into packages.
- C6 Single system of record and audit coherence: 8 — Study Core holds all participant data and Egenvård holds none. The shell/core contract is a seam, but no participant data cross it.
- C7 Validation feasibility before pilot and RCT: 7 — A small (about 10k LOC), test-first, validated core with fuzz and race tests. Two toolchains and contract tests add validation work, and everything is new code.
- C8 Schedule and stability across the trial: 6 — About 30 weeks plus 25% contingency with two streams. A static-export spike is required. Go releases need yearly bumps (low risk). Node is needed only at build time.

### A3-greenfield-minimal-system — weighted total 7.84
- C1 Allocation concealment and randomisation integrity: 8 — alloc schema with SECURITY DEFINER assign(), second-person checksum verification at import, arm-code key held by an independent person, superuser sessions logged, and a test that app_rw gets permission denied on alloc.sequence. There is no post-trial commitment check, and the timing trigger is not specified.
- C2 Primary-outcome data completeness and quality: 8 — No-JS server-rendered pages, server-side option validation, GET only appends an event, one submission per token, idempotent repeat POSTs. Language at home is recorded to describe exclusions. Reminders are staff click or RDR.
- C3 Protocol fidelity and delivery reliability: 8 — Outbox with unique keys, an 'uncertain' state reconciled against 46elks history, at most one resend, missed sends become Deviations, DB trigger as arm guard. Crossover is a staff batch click, so human timing variability enters the wait-list schedule. Reconciliation relies on a body hash in 46elks history, which conflicts with dontlog.
- C4 Version traceability and change control: 8 — ContentRelease and template ids on every outbox row, page and consent. CI fails on changes to a frozen release without a release id, change-log entry and RC-26 file.
- C5 ITT and export readiness, analysis blinding: 8 — responses, events and checklist in long format, allocation_blinded, a codebook from YAML, a manifest, and an independent arm-key holder. The events file still reveals the arm.
- C6 Single system of record and audit coherence: 9 — One purpose-built system and one hash-chained audit.
- C7 Validation feasibility before pilot and RCT: 7 — 8–12k LOC with explicit IQ/OQ/PQ and hypothesis tests of allocation balance. The owner is not fluent in Python, so review of the dispatcher, allocation and consent code is weaker.
- C8 Schedule and stability across the trial: 6 — P50 pilot 2027-06-30 and P85 2027-08-15, so the pilot window is marginal. Best stack lifetime: Django 6.2, Python 3.14 and PG18 need no majors through close.

### A4-edc-hybrid — weighted total 6.47
- C1 Allocation concealment and randomisation integrity: 8 — The REDCap randomisation module is institutionally validated and familiar to monitors. Setup rights belong to the statistician only. The real-time trigger at consent + eligibility + baseline removes RA discretion over timing. REDCap admins can view the allocation table, and the sequence generator also holds the mapping.
- C2 Primary-outcome data completeness and quality: 6 — The ISI and recovery questionnaires run on REDCap survey pages, which have known WCAG 2.1 AA gaps. The checklist exists as a Kurir original plus a nightly REDCap copy, and neither is declared authoritative. Timestamps come from two systems. ASIs are disabled, so all reminders are manual.
- C3 Protocol fidelity and delivery reliability: 7 — Kurir is the single send authority, with an idempotency key, an 'unknown' state with operator reconciliation and a 15-minute missed-send page. A withdrawal entered in REDCap reaches Kurir only by a 2–5 minute poll, so a send after withdrawal is possible. Fixed-calendar crossover.
- C4 Version traceability and change control: 6 — Kurir versions are fine and the REDCap dictionary is checked into git with a drift lint. The institution controls REDCap upgrades, so survey rendering and behaviour can change mid-RCT. It can only be logged, not frozen.
- C5 ITT and export readiness, analysis blinding: 7 — REDCap CSV/ODM with a codebook that statisticians know well, plus Kurir event CSV. The two must be merged and reconciled by study_id. The events reveal the arm.
- C6 Single system of record and audit coherence: 4 — Two systems of record, two audit trails merged for loggutdrag, and a reconciliation seam for withdrawal, allocation and outcome copies. This is the weakest option on this criterion.
- C7 Validation feasibility before pilot and RCT: 7 — The institution validates the platform and the custom Kurir surface is the smallest of all options. REDCap cannot run in CI, so integration validation is human-run against an institutional test project.
- C8 Schedule and stability across the trial: 6 — Lowest effort (22–27 weeks), but it depends on written institutional approval of an external API user, DET and an LTS-freeze commitment by 2027-01-31. One Django upgrade falls between pilot and RCT.

### A5-journalsystem-based — weighted total 7.08
- C1 Allocation concealment and randomisation integrity: 7 — Per-row encrypted sequence, single-row reveal in a transaction, statistician-only upload, unblinding only after database lock. The RA triggers allocate(). There is no commitment check, and the operator's DB access is covered only by procedure.
- C2 Primary-outcome data completeness and quality: 7 — Mature FormRecipient pipeline with fieldSnapshot plus new item codes, no-JS forms, a UNIQUE per-token submit that fixes the existing race, a DB trigger blocking edits to released templates, and an OTP step-up for phone change.
- C3 Protocol fidelity and delivery reliability: 7 — New outbox with race and crash-after-accept tests. Reconciliation runs only at 22:00 and 07:00, so missed sends are found after the window and cannot be rescued. Crossover is an RA-confirmed batch, so human timing enters.
- C4 Version traceability and change control: 8 — Frozen ContentRelease by DB trigger and per-delivery release and template hash. Next 16 to 17 falls during the RCT.
- C5 ITT and export readiness, analysis blinding: 8 — Long format with release and instrument versions, codebook, encrypted key file, CONSORT SQL views and unblinding after lock.
- C6 Single system of record and audit coherence: 8 — One study database with transactional audit for study routes. A separate care instance exists only if legally required.
- C7 Validation feasibility before pilot and RCT: 6 — 45–60k retained lines must be re-verified after deleting 35–50%. There are 240 tests to start from, but the courier core is entirely new. Today's lockfile has 4 critical and 17 high production advisories.
- C8 Schedule and stability across the trial: 5 — About 25 developer-weeks of pilot scope in about 21 calendar weeks to 2027-05-31, which is not credible. Next.js major and RSC patch churn during the RCT.

### A6-database-centric — weighted total 8.48
- C1 Allocation concealment and randomisation integrity: 9 — alloc is unreadable by every login role, pgaudit logs any touch, a SHA-256 commitment is verified at trial end, randomise() is gated on consent, eligibility, baseline and registration, UNIQUE on both sides so it is idempotent and never reuses a row, and the audit row is written in the same transaction. A staff call still triggers it.
- C2 Primary-outcome data completeness and quality: 8 — The app role cannot insert submitted_at, submissions are UNIQUE per token, HEAD and preview requests write nothing, pages are server-rendered with no JS, and the reminder RDR predicate is limited by privileges to whether a submission exists.
- C3 Protocol fidelity and delivery reliability: 9 — Claim takes the participant row FOR SHARE, withdrawal cancels and revokes via a trigger, expired leases become 'unknown' rather than a resend, missed sends become deviations, a slot overdue by 10 minutes alerts, and the claim/withdraw race is modelled. One flaw: the crossover prerequisite 'or 4-week submission exists' must be dropped.
- C4 Version traceability and change control: 9 — NOT NULL content_release_id FK on slot, outbound, token event and submission, frozen-release triggers, and an export.content_exposure view.
- C5 ITT and export readiness, analysis blinding: 9 — Long format includes explicit empty rows for missed timepoints, CONSORT flow comes from the ledger with a conservation property test, a separate mapping function, and the instance goes read-only after handover.
- C6 Single system of record and audit coherence: 9 — PostgreSQL is the single system of record with a fail-closed audit chain.
- C7 Validation feasibility before pilot and RCT: 8 — pgTAP catalog and privilege tests, model-based property tests and a timeboxed Quint/TLA+ model give machine-checked evidence that a monitor can read in SQL. PL/pgSQL is subtle and costs 15–20 extra days up front.
- C8 Schedule and stability across the trial: 6 — Pilot 2027-06-01, with a dated fallback to constraints + ledgers. PG18 needs no major. A PL/pgSQL maintainer is a G2 prerequisite.

## Ranking

1. A6-database-centric (as the invariant core of a new single-purpose study service; not bolted onto Egenvård)
2. A2-egenvard-plus-study-core-service
3. A3-greenfield-minimal-system
4. A1-extend-egenvard
5. A5-journalsystem-based
6. A4-edc-hybrid

## Recommended architecture

One purpose-built study system with PostgreSQL 18 as the single system of record. It combines A6's database-enforced invariants with A2/A3's greenfield single-service shape and a thin, server-rendered TypeScript layer. Egenvård and journalsystem are code donors only. REDCap is not on the record path.

COMPONENTS AND LANGUAGES
(1) Database: PostgreSQL 18, self-managed on a named Swedish/EU VM.
- SQL and PL/pgSQL hold only invariants. Triggers may only deny, audit or cascade a withdrawal.
- Schemas: ref, identity, study, alloc, audit, ops, export.
- The login roles svc_participant, svc_staff and svc_worker have EXECUTE on api.* and no table privileges. svc_worker has no SELECT on answer-value columns.
- Append-only ledgers for consent, state transitions, allocation, answers, delivery events and audit (hash-chained, fail-closed).
- An ethics-approval gate and a trial-registration gate on consent, enrolment and slot materialisation.
- A NOT NULL content_release_id on every slot, message, token event and submission.
- No DELETE grant for any app role.
- pgTAP in CI.

(2) participant-web: TypeScript on Node 26 LTS for the pilot, using Hono or Fastify with HTML templates. No Next.js or RSC.
- Path tokens: 256-bit, stored as SHA-256 hashes, redacted from Caddy logs. GET never consumes a token.
- Pages work without JS. Each checklist item requires an explicit yes/no. 'Dag N av 28' is the only position text. A static crisis block is on every page.
- Neutral host, ALTCHA, rate limits in Postgres.

(3) staff-web: same codebase, separate host, optionally IP-restricted.
- BankID via Idura, ported from journalsystem idura.ts with jose, PKCE, nonce and JWKS checks. WebAuthn/TOTP as fallback.
- Review queue with an exact count, ordered by age only.
- Click-to-send feedback with an idempotency key and a DB-level arm/phase guard.

(4) worker: a single leader under an advisory lock.
- Claims with SKIP LOCKED and a lease, and re-checks the gate when it claims.
- 46elks is called with fetchWithTimeout and whendelivered. An expired lease or a timeout becomes 'unknown', resolved by DLR or 46elks lookup.
- Reconciliation runs per slot within 10–15 minutes, so a send can still be rescued inside its validity window. A slot unsent at valid_until becomes 'missed' and an automatic ProtocolDeviation row.
- Heartbeat plus an external dead-man's switch.

(5) Statistician side: R or Stata, off-system.
- The independent sequence generator produces stratified, permuted blocks of random, undisclosed sizes and hands over the file with its SHA-256 commitment.
- Import needs a second-person checksum check.
- After the trial, consumed slots are verified against the commitment.
- The A/B mapping is held by a named person who is neither the analysing statistician nor an enrolling team member.

(6) Export functions:
- Package O (outcomes): questionnaires in long format with explicit empty rows, a blinded A/B code, codebook and manifest. Goes to the blinded analyst.
- Package P (process and adherence): delivery, open, submit and feedback events, checklist data and the content_exposure view. It reveals the arm, so it is released only after the primary analysis is locked, or to a different analyst.
- CONSORT flow from the transition ledger.
- Key file separate.
- A database-lock procedure (freeze, export hash, then unblind) and an archive package.

(7) Content as code in git. Each phase has a release manifest of SHA-256 hashes. Activation records A2's triple (system SHA, content release, build), plus a dated change log and an RC-26 assessment per change. Egenvård's editor may be used for clinician preview only; git is authoritative.

(8) Operations: journalsystem's bash chain (encrypted basebackup, WAL, PITR, watchdog, alert.sh, sync-env-prod, deploy guard) ported verbatim, or pgBackRest after its continuity risk has been reviewed. Quarterly restore and PITR drills.

Language alternatives decided at G0 with Klara Psykiatri's named maintainer:
- Go for the thin layer if the maintainer prefers it (the DB contract makes this a 2–3 week port).
- Django calling api.* only (no direct table access) if the maintainer is Python-only.
- If no PL/pgSQL competence can be named or contracted, reduce the core to constraints, ledgers and privileges, and move transitions into the thin layer.

PROTOCOL DECISIONS THE SYSTEM DESCRIPTION MUST FIX BY 2027-01-31
- The primary between-arm outcome is the questionnaire recovery-behaviour measure plus ISI, identical in both arms. The checklist is process data.
- Every timepoint is anchored to the randomisation date in both arms.
- Randomisation runs automatically in the transaction that completes baseline, once consent and the human eligibility decision exist. No RA click.
- Crossover is purely date-based: allocation + protocol offset, with no dependence on T1 submission.
- Stratification uses only non-clinical variables, with baseline ISI adjusted for in the LMM.
- The follow-up reminder policy is identical across arms. A content-free, completion-existence-only reminder needs an RDR, because RC-03 otherwise threatens the 20% missing-data margin.
- Token validity and late-entry rules.
- Prior-participation deduplication across pilot and RCT, using the same HMAC key and one production instance with separate sub-study rows.

SEQUENCING
- G0 (2027-01-31): technology-neutral system description, invariant list and state-machine diagram.
- 2027-02-28: core invariants green in CI (A6 kill check).
- 2027-04-15: soak test of 200 synthetic participants × 28 days on a compressed clock, with worker kills and both 2027 DST changes.
- G2 (about 2027-06-01 to 06-15): pilot freeze, OQ, pen test, restore drill. The pilot is the PQ for delivery and capture. A3's K8 threshold applies: more than 2 system-attributable missed windows per 100 sends, or any send after withdrawal, blocks the RCT freeze.
- Sep–Oct 2027: RCT increment.
  - Randomisation dry run with the statistician's dummy list and commitment check.
  - Crossover and windows validated on an accelerated synthetic 160-participant cohort run through 12 months.
  - Export round-trip: synthetic data with known truth, where the statistician re-derives the CONSORT counts and adherence.
- RCT freeze 2027-10-31. Ship it on Node 27 LTS if Node 27 reaches LTS in October 2027 as scheduled (UNVERIFIED). That removes the runtime major that would otherwise be needed in 2029.
- Registration ID recorded before the first RCT consent.
- During rolling enrolment, measurement windows overlap all the time, so they cannot be avoided. Upgrades are therefore Standard-class changes, deployed outside the daily send hours, with no change to participant-facing behaviour, and each one is logged by date for CONSORT-EHEALTH 5-iii.

## Grafts

- From A2/A6: the statistician keeps a SHA-256 commitment of the sequence, and consumed slots are checked against it at trial end. This makes operator or DBA tampering detectable even though it cannot be prevented.
- From A4: randomise automatically when baseline is completed, once consent and the human eligibility decision exist, instead of on an RA click. Combine this with random block sizes that are not disclosed, which stops predictable assignments at the end of blocks in an open-label trial.
- From A3: a named independent person holds the A/B arm-code key, and a second person checks the checksum when the allocation is imported. The sequence generator must not be the blinded analysing statistician.
- New: two export packages. O is outcomes, blinded A/B, for the primary analysis. P is process and adherence events, which reveal the arm, released only after the SAP-defined analysis lock. Also a formal database-lock procedure (A2/A5) before unblinding.
- From A6: long-format export with explicit empty rows for missed timepoints, CONSORT flow derived from the state-transition ledger with a conservation property test, and an instance that goes read-only after archive handover.
- From A2: record the (system SHA, content release, build hash) triple at every phase activation and on every event. Refuse to activate unapproved releases and refuse edits to activated ones.
- From A1/A6: a worker DB role with no SELECT on answer-value columns, plus pgTAP catalog tests (pg_depend/prosrc) showing that scheduling and queue paths never reference values. This is objective evidence for the 'no processing' claim.
- From A2: nightly invariant checks. Every submission and inbound SMS has a review item, there are no orphan dispatches, and the audit chain verifies. Any failure pages the operator (system health only).
- From A1/A4: reconcile each slot within 10–30 minutes rather than A5's 22:00/07:00 batch, so a failed send can be rescued inside its validity window instead of becoming a guaranteed deviation.
- From A6: the app role cannot insert submission timestamps (server-default column), and HEAD and link-preview requests never write submissions. From A4: record a user-agent class on opens so bot opens can be excluded offline.
- New: each checklist item needs an explicit yes/no answer (no default state), so 'submitted with nothing done' stays distinct from 'not submitted'. Also record the study_day each token belongs to separately from submitted_at, to show late entries.
- From A5: OTP-verified phone-number change flow with an audit row. Without it, a participant who changes phone number causes silent delivery failures that look like non-adherence.
- From A1/A3: a soak test of 200 synthetic participants × 28 days on a compressed clock, with worker kills and DST, as a G2 gate. Extend it for G3 to crossover and the 3-, 6- and 12-month windows of a synthetic 160-participant cohort.
- From A3: hypothesis property tests that allocation stays balanced within each block, plus A3's K8 pilot delivery-quality threshold gating the RCT freeze.
- From A2/A5: Caddy redaction of token paths in logs instead of fragment tokens, so participant pages work without JavaScript.
- From A6: a timeboxed (4-day) Quint/TLA+ model of the claim/withdraw race and the participant state machine, written in a separate session from the implementation.
- New: one production instance with pilot and RCT as separate sub-study rows (A2/A3/A5), not separate instances (A1/A4). This keeps a single HMAC key for deduplicating prior participation, which is an eligibility fact the RA sees, not an interpretation.

## Deal-breakers

- **A4-edc-hybrid**: Integrity deal-breaker if the institution cannot commit in writing to freezing the REDCap version (or LTS-only upgrades with advance notice) for the RCT intervention and primary-measurement period (its own K7). The participant-facing questionnaire renderer would then change under the RCT without project control, and CONSORT-EHEALTH 5-iii could only be logged after the fact. Also unacceptable unless one copy of the daily checklist (Kurir or REDCap) is declared authoritative and withdrawal is SOP-restricted to Kurir. A withdrawal entered in REDCap reaches Kurir by a 2–5 minute poll, so a send after withdrawal is possible.
- **A1-extend-egenvard**: Deal-breaker if G1 (green CI, zero high/critical advisories, integration tests on PG18) is not reached by 2027-02-15, or if the study-mode route allowlist and DB grants cannot be proven in tests. Validation before the pilot would then not be credible, because the validated system would include about 49k lines of inherited, never-green code with defects on the dispatch, audit and content-versioning paths.
- **A5-journalsystem-based**: As planned, the pilot scope is about 25 developer-weeks in about 21 calendar weeks before 2027-05-31, which is not a credible production-grade pilot date. Its 22:00/07:00 reconciliation turns every failed send into a deviation that cannot be rescued. The second point is fixable. The schedule is a deal-breaker for a May–June pilot unless the scope is cut.
- **A2-egenvard-plus-study-core-service**: Conditional deal-breaker: fragment tokens can only be read by client-side JavaScript, so with JS blocked or failing the participant cannot open or submit the daily checklist, a direct loss of primary-outcome data. There is no no-JS fallback in the design. It must switch to path tokens with log redaction, or add a server-side fallback, before the system description is frozen.
- **A6-database-centric**: The crossover prerequisite 'the 4-week window is closed, or the 4-week submission exists, whichever the protocol specifies' must be restricted to the date-based rule. Crossover on submission makes intervention timing depend on participant interaction (RC-03 tension) and changes wait-list timing between participants. It becomes a deal-breaker for the PL/pgSQL transition layer if Klara Psykiatri cannot name or contract a PostgreSQL-competent maintainer by G2. The fallback is constraints + ledgers.
- **A3-greenfield-minimal-system**: Not a deal-breaker on integrity grounds, but it is if the PI or funder requires the pilot live before about 2027-06-01 (P50 is 2027-06-30). Crossover by staff batch click must be made automatic and date-based, or late clicks will shift wait-list timing.
- **All options**: Unacceptable unless the protocol states that the between-arm primary recovery-behaviour outcome comes from the questionnaire, collected identically in both arms and timed from randomisation. The SMS-registered checklist exists only in the intervention arm during weeks 1–4, so it cannot serve as a comparative outcome. Unacceptable too if staff can choose when to randomise under fixed, known block sizes.

## Factual errors found

- **A2-egenvard-plus-study-core-service**: claim «A Next.js CVE such as CVE-2025-29927 (CVSS 9.1, self-hosted standalone, 'which is Egenvård's output mode') could reach the trial database.» → CVE-2025-29927 affected Next.js 11.1.4 to 15.2.2 and was fixed in 15.2.3, 14.2.25, 13.5.9 and 12.3.5. The advisories list no 16.x range, so Egenvård's Next 16.1.6/16.2.3 is very probably not vulnerable. It is a historical precedent, not a current exposure. The current Next 16 exposure is CVE-2025-55182 and the 2026 advisories listed in BL-02. Sources: nextjs.org/blog/cve-2025-29927, osv.dev/CVE-2025-29927, advisories.gitlab.com.
- **A6-database-centric**: claim «CVE-2025-29927 ... affecting self-hosted next start / standalone deployments, cited as a reason the baseline framework is risky.» → The same correction applies: fixed in 15.2.3 and earlier backports, and Next 16 is outside the affected ranges. It does not apply to Egenvård's current Next 16 lockfiles.
- **A6-database-centric**: claim «PostgreSQL 18 is justified partly because 'BEFORE TRUNCATE statement triggers close the TRUNCATE gap in Egenvård's audit-triggers.sql'.» → TRUNCATE triggers have existed since PostgreSQL 8.4 (2009). The gap is Egenvård's omission, not a version limitation. It can be closed on PG16/17 as well, so this is not a PG18 benefit.
- **A4-edc-hybrid**: claim «'Mosio is one-way: participants cannot reply to the SMS.'» → Partly wrong. Mosio says messaging initiated from within REDCap is one-way, but its Basic and Plus plans support two-way texting and SMS surveys, which need REDCap admin approval and are banned by some institutions (for example UW–Madison). The conclusion (not used here: US sub-processor, no STOPP in A4's design) still holds. Sources: mosio.zendesk.com REDCap Integration, kb.wisc.edu/smph/informatics/133747.
- **A4-edc-hybrid**: claim «Wrapping REDCap survey links behind a Kurir token means 'the SMS therefore never shows ki.se or karolinska.se (RC-10)', presented as preserving neutrality.» → Only the SMS body stays neutral. After the redirect, the participant's browser lands on the institutional REDCap host (redcap.ki.se or a Karolinska/Region Stockholm host), which then sits in the address bar, browser history and any shared screenshots. RC-10's 'link host must not reveal health context' is only partly met.
- **A1-extend-egenvard**: claim «Framework and runtime major upgrades are scheduled 'never inside T1–T4 windows'. A2 makes a similar claim: Go majors 'avoiding baseline, 4-week and 3-month measurement clusters'.» → Not feasible with staggered, rolling enrolment of 160 participants over about 12 months. From the first RCT consent to the last 12-month follow-up (about late 2027 to mid/late 2029), some participant is always inside a T1–T4 window, and until the last crossover someone is also inside a 28-day intervention. The workable control is to deploy outside daily send hours, keep participant-facing behaviour unchanged, and log a dated version change for CONSORT-EHEALTH 5-iii.
- **A5-journalsystem-based**: claim «The Node 26 upgrade in Q1 2029 falls when 'only follow-up questionnaires are being sent and no daily intervention SMS is running', so a regression 'has the least effect on the protocol'.» → This holds only if RCT recruitment and the last wait-list crossover (allocation + about 8 weeks) end by about Q4 2028, which is not established. The 3-, 6- and 12-month follow-ups still collect ISI, a primary outcome, so the upgrade still touches primary-outcome capture.
- **A1-extend-egenvard**: claim «Arm codes are exported 'blinded as A/B', with the statistician holding the unblinding key. In the same design, the statistician generates the sequence and the export includes message events. A4 makes the equivalent claim with 'code→arm mapping held by the statistician'.» → The blinding is not real. The person who generated the sequence knows the mapping. Separately, any message-event or adherence file reveals the arm, because only the intervention arm has daily-send and checklist events in weeks 1–4. Blinded analysis requires a separate key holder and a split between outcome and process exports.
- **A2-egenvard-plus-study-core-service**: claim «'Go (1.26 now; track latest and latest-1 …)'» → A2's own verified fact says Go 1.25 support ended 2026-08-19, which happens when Go 1.27 is released (A3/A6: Go 1.27 released 2026-08-19). On 2026-12-09 the latest release is 1.27. Version 1.26 is 'latest-1' and is supported until 1.28 ships (about February 2027).
- **A3-greenfield-minimal-system**: claim «Reconciliation after an uncertain send 'looks the message up in 46elks message history (same recipient, time range, body hash)', presented as a settled mechanism.» → Whether the 46elks history API can be filtered this way is UNVERIFIED. A1, A2 and A6 all mark it unverified. A body-hash lookup also stops working if dontlog=message is used to keep SMS text out of 46elks history, which A5 and A6 propose for privacy. The primary path should be the DLR keyed by dispatch id (A2), with an operator queue as fallback.
- **A3-greenfield-minimal-system**: claim «'Every alternative stack needs at least one major runtime upgrade during the RCT or follow-up.'» → Slight overstatement. A JVM stack on Java 25 LTS (Temurin to at least September 2033, per A2's verified fact) needs no runtime major during the trial, although its framework minors (Spring Boot) would churn. The claim holds for Node, .NET 10 and Go.

## What would change this ranking

- If the forskningshuvudman or a CTU mandates an institutionally validated randomisation and EDC service, and the REDCap host confirms in writing an external API user, DET reachability, a version freeze for the RCT, and accepts the declared WCAG deviations, then A4 rises to the top 3. A narrower hybrid, REDCap used only for randomisation with the result imported into the single system of record, would then beat the full A4 split.
- If Klara Psykiatri cannot name or contract PL/pgSQL competence by G2, A6 falls back to constraints + ledgers + privileges with app-level transitions. A2 (with a TypeScript or Go core) and A3 then rank first and second.
- If the named post-project maintainer is Python-only, A3's thin layer (Django calling api.* only) replaces TypeScript in the recommendation. If they are Go-only, A2's Go core is preferred.
- If A1 reaches G1 by 2027-02-15, the route allowlist and DB-role tests pass by 2027-03-15, and the 2027-04-15 soak passes, A1 overtakes A3 and A5. Reuse and the earliest pilot date then outweigh the inherited validation surface.
- If the PI or funder requires the pilot live before 2027-06-01, the greenfield options (A3, and A2/A6 in a greenfield shell) lose ground to A1 for the pilot only. The RCT could still move to the greenfield core, as a documented system change in the RCT ethics application.
- If the protocol makes the daily SMS checklist itself the comparative primary outcome, every option is inadequate as designed. The wait-list would need a measurement-only daily SMS, which changes contact intensity and needs a new design decision and RDR.
- If 46elks offers neither an idempotency key nor a usable message lookup (UNVERIFIED), designs that depend on history reconciliation (A3) lose ground to DLR-keyed reconciliation with an operator queue (A2/A6).
- If the sponsor qualifies the intervention as MDSW (RC-27), every option stops. For re-planning under IEC 62304/ISO 14971, the small, separately versioned cores (A6/A2) rank above A1 and A5.
- If Node 27 does not reach LTS in October 2027 as scheduled, the recommendation keeps Node 26 for the RCT and plans one Standard-class runtime upgrade in 2028–2029. That slightly narrows the gap to A3's Django/Python lifetime advantage.

# Judge — J-engineering-ops

**Lens.** Engineering, security and operations judge. I checked the advocates' claims against /home/user/egenvard and /home/user/journalsystem, and against the npm/PyPI registries and web sources as of 2026-12-09. Scoring covers six things: (1) how reliable time-critical daily dispatch is (exactly-once-ish, DST, quiet hours, immediate stop on withdrawal, every miss detected as a deviation); (2) the security of the public login-free surface plus supply-chain and CVE exposure; (3) runtime and framework support windows through 2030-01-01; (4) whether one owner plus Claude Code can run it for 3+ years; (5) whether Klara Psykiatri can maintain it after the project, given that its technical capacity is still UNVERIFIED for every option; (6) risk from inherited defects, migration and data handling. Verified directly:
- Egenvård tokens are 32 random bytes, hex-encoded, stored as SHA-256 (src/lib/tokens/generate.ts).
- PageRenderer is a 'use client' component.
- next.config.mjs sets output:'standalone' and experimental.serverActions.
- The pg-boss worker starts in every Next.js process (src/instrumentation.ts).
- In journalsystem, withApi writes audit rows fire-and-forget (with-api.ts L143–161).
- provision-org.sh L784 installs a monthly `retention-check.ts --delete` cron.
- journalsystem's form-template PUT runs deleteMany and then recreates the fields.
- journalsystem's 46elks webhook relies on an IP allowlist only, with no secret.
- request-ip.ts takes the last X-Forwarded-For hop. Idura id_token is checked with jose jwtVerify plus a nonce check.
- journalsystem base images are node:22.23.2-alpine and postgres:17-alpine. Its pnpm audit shows 4 critical and 17 high in production dependencies, including three Next.js RCEs fixed in ≥16.3.6/16.4.1. journalsystem has no RLS.
- npm dist-tags today: prisma latest=8.0.0-rc.42, next latest=16.5.1 (no Next 17 yet), next-auth 4.24.15, pg-boss 12.41.0, hono 5.0.0 (a new major). Django on PyPI is 6.1.4.
- 46elks documents GET /a1/sms (history, start/end paging, at most 100 per page) and GET /a1/sms/{id}. I found no idempotency key.

## Criteria

| Criterion | Weight | Why |
|---|---|---|
| K1 Dispatch reliability and data integrity by construction | 18 | A missed, duplicate, wrong-arm or post-withdrawal SMS is a protocol deviation on the primary-outcome channel, every day for about 30 months. This criterion rewards atomic claims, a unique key per slot, reconciliation instead of blind resends, resending the same link on retry, audit that fails closed, no DELETE privilege, and a small amount of trial-critical code that can be audited. |
| K2 Public-surface security and supply chain | 16 | The participant surface is public, login-free and token-based, and it handles health-adjacent data from 16–25-year-olds. React Server Components produced unauthenticated critical RCEs in Dec 2025 (React2Shell) and in Oct 2026 (in the current journalsystem lockfile). npm had the 2025–2026 worm waves. This criterion rewards a small dependency graph, no server-side RSC on the public path, least-privilege database roles per process, and secrets kept away from the public tier. |
| K3 Schedule risk to a production-grade pilot (May–Aug 2027) | 16 | The development team is one owner plus Claude Code. The ethics system description is due about Jan–Feb 2027, and the pilot needs a frozen, pen-tested, PITR-drilled system by summer 2027. This criterion penalises inherited-defect drag, new languages for the owner, institutional dependencies and multi-stream coordination. |
| K4 Three-year operability by a small team | 12 | Counts deployables, repos, toolchains and cross-system seams; checks for proven backup, PITR and drill tooling; and checks whether monitoring can catch a missed send within minutes. Every extra system is another thing to patch, monitor and audit. |
| K5 Post-project maintainability by Klara Psykiatri | 12 | The application commits Klara Psykiatri to keeping the system updated and secure. Its in-house capacity is UNVERIFIED, so this criterion rewards one mainstream language, a small codebase, no dormant unrelated modules and no rare skills (Go plus React, deep PL/pgSQL). |
| K6 Runtime and framework lifecycle to 2030 | 9 | Counts the forced major upgrades that fall inside RCT intervention and follow-up windows (Next 16→17 around Oct 2027, Node 26 EOL 2029-04-30, Prisma 7→8, next-auth v4 in maintenance, PostgreSQL 16/17 EOL), and rewards stacks that are frozen once and supported past close (Django 6.2 LTS, Python 3.14, PostgreSQL 18, Debian 13 LTS). |
| K7 Verifiability and Claude Code loop | 9 | Rewards the ability to prove MDR and trial invariants in CI (architecture/import rules, privilege tests, property tests across DST, concurrency and crash tests), a fast edit-test loop, and a codebase small enough for full-repo adversarial review. |
| K8 Migration, inheritance and claim-accuracy risk | 8 | Penalises dependence on code that has never passed CI (Egenvård: 22 of 22 runs red, 40 baseline defects), large deletions with hidden coupling, and advocate claims that did not hold up when checked. |

## Scores

### A1-extend-egenvard — weighted total 2.76
- K1 Dispatch reliability and data integrity by construction: 3 — The target design is sound: SKIP LOCKED with a lease, UNIQUE(participant,kind,study_day), encrypted raw token so a retry resends the same link, per-slot reconciliation, and app_worker without SELECT on values. But it is grafted onto a codebase where dispatch, withdrawal, audit and retention are all defective (BL-09, BL-12–17). There is also an internal contradiction: the export job runs in the worker, yet the worker role is barred from reading response values.
- K2 Public-surface security and supply chain: 2 — The public participant pages stay on the Next.js 16 App Router, so RSC Flight deserialisation is reachable. Server Actions cannot be switched off by config, and React2Shell was exploitable without app-defined server functions. About 49k lines of unrelated code and roughly 900 locked packages (pnpm audit: 7 critical / 50 high) ship with it. The app_public SECURITY DEFINER-only role is a genuinely good limit on blast radius.
- K3 Schedule risk to a production-grade pilot (May–Aug 2027): 3 — Same language and direct ports of journalsystem code help. But CI has never been green, there are two divergent lockfiles, and the 6.5 weeks budgeted to close 40 BL items is the plan's own 'most fragile' assumption. A 2027-05-28 date at 60% confidence is optimistic.
- K4 Three-year operability by a small team: 3 — One repo and one image, with journalsystem's backup and watchdog chain ported. But operators must keep a large multi-product codebase patched and keep showing that dormant modules are unreachable (a route-allowlist test on every release).
- K5 Post-project maintainability by Klara Psykiatri: 3 — TypeScript is the most mainstream skill. But the handover is a 49k-line commercial platform with a journal, Patientregistret, AI and an editor that are off for the study, and it couples the study to the commercial product's IUD.
- K6 Runtime and framework lifecycle to 2030: 2 — Next 16 drops to maintenance once 17 ships; maintenance ends around 2027-10-21, at RCT start. Node 26 reaches EOL on 2029-04-30, during follow-up. npm 'latest' for Prisma is already 8.0.0-rc.42, so a 7→8 move is coming. next-auth v4 receives security fixes only. That is several forced upgrades inside the trial.
- K7 Verifiability and Claude Code loop: 4 — TypeScript plus Vitest and fast-check is a strong loop, and dependency-cruiser invariants are feasible. Full-repo adversarial review of 49k lines at each gate is expensive.
- K8 Migration, inheritance and claim-accuracy risk: 2 — This option carries the highest inherited-defect load. It never ran in production. Some of its mitigations are overstated (disabling Server Actions).

### A2-egenvard-plus-study-core-service — weighted total 3.57
- K1 Dispatch reliability and data integrity by construction: 4.5 — A small Go service where the dispatch row is the trial record. Tokens are derived as HMAC(dispatch_id‖nonce), so a retry resends the same link without storing raw tokens. Delivery-report callbacks carry an HMAC of the dispatch id, the app has no DELETE grant, and go test -race, fuzzing and architecture import tests apply. This is the cleanest dispatch design of the six.
- K2 Public-surface security and supply chain: 4.5 — Participant pages are a static export served by Caddy, with no server-side JS on the public path. Tokens sit in the URL fragment, so they never reach logs, Referer headers or link-preview bots. There are about 6 Go dependencies and govulncheck runs. Residual risks: the npm browser bundle (contained by CSP) and an internal Next.js authoring server that still has to be patched.
- K3 Schedule risk to a production-grade pilot (May–Aug 2027): 2.5 — Two parallel streams, a language that is new to the owner, an unverified spike for next-intl with output:'export', and contract sync between two repos. The 30 weeks plus 25% contingency leaves almost no slack before summer 2027.
- K4 Three-year operability by a small team: 3 — The Go binary is trivial to run. But there are three build chains (Go; Next static build; Next authoring server with its own database and MFA), two repos and a contract-change process.
- K5 Post-project maintainability by Klara Psykiatri: 2 — Klara Psykiatri would need Go, React/TypeScript and Next.js skills at once. That is the weakest handover profile, and the advocate concedes it (K3 fallback to A2-TS).
- K6 Runtime and framework lifecycle to 2030: 4 — Yearly Go bumps are routine under the Go 1 compatibility promise. PostgreSQL 18 lasts to about Nov 2030. Node becomes a build-time and internal dependency only.
- K7 Verifiability and Claude Code loop: 4 — Sub-second Go test loop, sqlc compile-time SQL checks and import-rule tests. Cross-repo golden fixtures add friction.
- K8 Migration, inheritance and claim-accuracy risk: 4 — The trial-critical path inherits little: Egenvård is used only for content authoring. Claims checked out (PageRenderer is 'use client', output:'standalone', the terapistod-material/v1 export exists). The CVE-2025-29927 reference does not apply to Next 16.

### A3-greenfield-minimal-system — weighted total 3.97
- K1 Dispatch reliability and data integrity by construction: 4 — Purpose-built outbox: UNIQUE on (enrolment, kind, local_date), a single dispatcher holding an advisory lock, an 'uncertain' state reconciled against 46elks history, at most one resend inside the window, 'missed' recorded as a deviation, DB triggers for the ethics gate and wrong-arm guard, and audit that fails closed. Two weaknesses: tokens are stored as HMAC only, so a resend mints a second valid link (submission uniqueness must be keyed per study day, not per token); and dynamic typing.
- K2 Public-surface security and supply chain: 4 — About 30 runtime Python packages, no npm or JS build, no RSC. Django's built-in CSRF, CSP (6.0+), autoescaping and forms validation help. Django still has high-severity CVEs (CVE-2025-64459). There is only one app database role (app_rw) for public and staff surfaces; that should be split.
- K3 Schedule risk to a production-grade pilot (May–Aug 2027): 3 — The advocate's P50 of 2027-06-30 and P85 of 2027-08-15 are honest and fall inside the May–Aug window. The pilot is gated by ethics approval in about May–June anyway. The owner is not primarily a Python developer, which is the main risk.
- K4 Three-year operability by a small team: 4 — Two processes plus Postgres and Caddy, one repo. journalsystem's drilled bash backup/WAL/PITR chain is ported almost verbatim. A separate monitoring VM hosts the dead-man's switch.
- K5 Post-project maintainability by Klara Psykiatri: 4 — 8–12k lines of mainstream Python/Django with no dormant modules. A large Swedish talent pool, and readable by data managers and statisticians.
- K6 Runtime and framework lifecycle to 2030: 5 — Django 6.2 LTS (Apr 2027 to Apr 2030), Python 3.14 (to Oct 2030), PostgreSQL 18 (to about Nov 2030) and Debian 13 LTS (to Jun 2030). After the 6.1→6.2 step before the pilot freeze, no forced major upgrade falls inside the trial. No other option manages that.
- K7 Verifiability and Claude Code loop: 4 — pytest, hypothesis, time-machine, import-linter contracts, template-context tests and two-dispatcher concurrency tests against real PostgreSQL. The codebase fits a single full-repo review. The owner's slower Python review is a real but bounded risk.
- K8 Migration, inheritance and claim-accuracy risk: 4.5 — Nothing is inherited except bash ops and test vectors. Claims checked out: pgBackRest was archived 2026-04-27 and revived 2026-05-18; Django 6.0 has CSP and a dev-only Tasks backend.

### A4-edc-hybrid — weighted total 3.09
- K1 Dispatch reliability and data integrity by construction: 3 — Kurir's own dispatch is sound, and it is the only system that sends. But eligibility, allocation and REDCap-side withdrawals reach Kurir through a 2–5 minute poll, with the Data Entry Trigger (DET) as a hint only (DET retries are UNVERIFIED). Two systems' states must reconcile to zero every day. Each resend mints a fresh token.
- K2 Public-surface security and supply chain: 3.5 — Kurir is small and has no npm. The participant-facing REDCap survey pages have a steady XSS/SQLi patch history (CVE-2024-37394/5/6, CVE-2024-56376) and are patched by the institution on its own schedule. The data there is pseudonymised. A long-lived API token is a new credential to protect.
- K3 Schedule risk to a production-grade pilot (May–Aug 2027): 2.5 — Depends on another organisation granting an external server-side API user and reachable DET or polling (Karolinska only lets Region employees administer projects). The REDCap build needs human clicking. Kurir still carries all the hard parts.
- K4 Three-year operability by a small team: 2.5 — Two systems, two processor chains, two audit trails that must be merged for loggutdrag, REDCap upgrades the project does not control, and a monthly cross-system reconciliation. pgBackRest went through an archive and rescue episode in 2026.
- K5 Post-project maintainability by Klara Psykiatri: 3.5 — Kurir is 6–8k lines of Django. REDCap stays with the institution. But Klara Psykiatri cannot run the complete study system alone, and a for-profit body may not host REDCap.
- K6 Runtime and framework lifecycle to 2030: 3.5 — Starting on Django 5.2 and jumping to 6.2 between pilot and RCT crosses two feature releases' deprecations at a sensitive point. Starting on 6.1 is better. The REDCap version cannot be frozen.
- K7 Verifiability and Claude Code loop: 3 — REDCap cannot run in public CI. Integration is tested against recorded fixtures plus a human-run suite. Several configuration steps cannot be automated.
- K8 Migration, inheritance and claim-accuracy risk: 3.5 — No code inheritance, but several institutional facts are unknown (fees, API policy, archive format). The claim that Mosio is one-way is wrong.

### A5-journalsystem-based — weighted total 3.18
- K1 Dispatch reliability and data integrity by construction: 3.5 — A new outbox, claim-time re-checks and reconciliation are planned on a platform that works. But the inherited patterns must be worked around: fire-and-forget audit in withApi (verified), the retention --delete cron (verified), the delete-and-recreate template PUT (verified), and an in-memory rate limiter.
- K2 Public-surface security and supply chain: 2.5 — Next.js App Router again: 4 critical / 17 high in production dependencies today, including three Next RCEs. No-JS forms in App Router still go through RSC. BankID, MFA and the trusted-IP helper are mature and verified.
- K3 Schedule risk to a production-grade pilot (May–Aug 2027): 3 — The platform is proven (89 green CI runs, tagged releases, a deployed test org). But deleting 35–50% of 107k lines in about 3 weeks risks hidden coupling, and the plan needs at least 0.9 FTE of developer time.
- K4 Three-year operability by a small team: 4 — The strongest ops tooling: platform-admin, drilled restore/PITR/full-DR scripts, cron-watchdog, env-parity checks, deploy self-update guards and blocking CI gates.
- K5 Post-project maintainability by Klara Psykiatri: 3 — 45–60k lines of mainstream TypeScript with no upstream. Large for a 160-participant study, and all security responsibility moves to Klara Psykiatri.
- K6 Runtime and framework lifecycle to 2030: 2.5 — The same Next 16→17, Node 26 EOL, Prisma and next-auth v4 churn as A1. PostgreSQL 18 for a fresh instance avoids the PG 17 EOL.
- K7 Verifiability and Claude Code loop: 4 — Proven Claude Code track record on this exact repo (241 test files, plans and progress trackers). Forbidden-symbol and route-manifest invariant tests are feasible.
- K8 Migration, inheritance and claim-accuracy risk: 3 — The codebase facts hold up. The risk sits in the deletion's completeness and in the 'IP allowlist plus secret' webhook, which today is allowlist-only, so the secret is new work.

### A6-database-centric — weighted total 3.65
- K1 Dispatch reliability and data integrity by construction: 4.5 — Invariants live where no process can bypass them: functions-only login roles, a UNIQUE slot key, SKIP LOCKED with a lease, unknown→reconcile, a withdrawal cascade trigger, no DELETE for any app role, and non-insertable server timestamps. These are backed by pgTAP, model-based property tests and a timeboxed Quint/TLA+ model. A fresh token is minted per send, and the 'value opacity proof' is overstated.
- K2 Public-surface security and supply chain: 4 — web-participant holds no field key and no 46elks credentials, and can only EXECUTE a few functions. The thin Hono/Fastify server avoids RSC, with at most about 25 direct npm dependencies. But SECURITY DEFINER functions run as their owner, so least-privilege depends on segregated function owners, which the design does not specify.
- K3 Schedule risk to a production-grade pilot (May–Aug 2027): 3 — About 15–20 extra days of database-first work up front, but TypeScript ports are reused. The fallback to 'constraints plus ledgers' is pre-planned.
- K4 Three-year operability by a small team: 3.5 — One database and a thin server with three processes, plus pgBackRest (a new tool for the operator, with a 2026 continuity scare) instead of the drilled journalsystem chain.
- K5 Post-project maintainability by Klara Psykiatri: 2.5 — 3–5k lines of PL/pgSQL with triggers and SECURITY DEFINER semantics is a scarcer skill than TypeScript or Python, and the advocate names it the main kill criterion.
- K6 Runtime and framework lifecycle to 2030: 3.5 — PostgreSQL 18 throughout. One Node 26→28 upgrade during follow-up. Hono has just released 5.0.0.
- K7 Verifiability and Claude Code loop: 4 — pgTAP privilege and catalog tests, property tests with a fake clock and a Docker-less PGDG setup make it highly verifiable. PL/pgSQL debugging is weaker.
- K8 Migration, inheritance and claim-accuracy risk: 4 — Greenfield. Two technical overstatements: pg_depend does not track PL/pgSQL bodies, and TRUNCATE triggers are not a PostgreSQL 18 feature.

## Ranking

1. A3-greenfield-minimal-system
2. A6-database-centric
3. A2-egenvard-plus-study-core-service
4. A5-journalsystem-based
5. A4-edc-hybrid
6. A1-extend-egenvard

## Recommended architecture

HYBRID. A purpose-built, single-repo "Study Core" (A3 base). It uses A6's database-enforced invariants selectively, A2/A1's split surfaces and per-process database roles, A2's derived-token dispatch, and journalsystem's operations and CI chain, reused nearly verbatim. Egenvård and journalsystem are not modified for the study, and no Next.js runs anywhere in the participant path.

1. LANGUAGE AND RUNTIME (decide at G0, no later than 2027-01-22, in writing with Klara Psykiatri's named maintainer and the owner)
- Default: Python 3.14, Django 6.1.x now, then 6.2.x LTS before the pilot freeze (about May 2027), PostgreSQL 18, gunicorn, Debian 13, Caddy 2. With this stack no forced major upgrade falls inside the trial.
- Pre-approved fallback with the same architecture, chosen only before build starts: TypeScript on Node 26 LTS with Fastify (or Hono 5), Kysely or postgres.js, and server-side templates. journalsystem's Idura OIDC, request-ip, 46elks webhook and OTP modules are ported literally, and one Node 26→28 upgrade is planned for Nov 2028–Mar 2029.
- Not Go: three toolchains are too many for the handover. Not a PL/pgSQL state machine: the skill is too scarce. Not Next.js on any public path: RSC deserialisation cannot be switched off.

2. PROCESSES AND BOUNDARIES (one OCI image or one Django project; Docker Compose on a named Swedish IaaS VM, BL-40)
- (a) participant-web: neutral public hostname. Database role study_public has only the table privileges it needs: SELECT on token hashes and slot metadata, INSERT on submissions, answers and token events. It has no access to the identity schema, no field-encryption key and no 46elks credentials.
  - The personal goal is chosen from a versioned list and stored as a code, so this tier needs no decryption.
  - Pages are server-rendered, work without JavaScript, have a strict CSP (default-src 'self'), a static crisis block in the base template, and vendored ALTCHA with SRI and an accessible fallback.
  - Design the tables so that grants are table-level rather than column-level, by putting identity, answers, allocation and audit in separate schemas and tables. Column grants fight the ORM.
- (b) staff-web: separate hostname, optional IP allowlist. Role study_staff. Mandatory MFA: BankID via Idura OIDC (PKCE, nonce, JWKS) as the primary method, WebAuthn or TOTP as fallback. Sessions last at most 8 h, with re-authentication before feedback sends and exports. Clinician feedback is click-to-send only, and an arm/phase guard is checked inside the same transaction.
- (c) dispatcher: a separate service holding a single-leader advisory lock and no inbound port. Role study_worker has direct grants with no SELECT on the answers or identity-free-text tables. It is the only holder of the 46elks credentials, the phone-decryption key and the token-derivation key.
- (d) export: a CLI (`studyctl export`) run by the data manager, with its own role and the PI's authorisation recorded. It writes long-format CSV, an event table, a codebook, a SHA-256 manifest and a separately encrypted key file.
- (e) PostgreSQL 18 on the internal network only.
- (f) Caddy, routing per hostname. The 46elks webhooks check the IP allowlist against the last X-Forwarded-For hop, require a path secret, and carry the HMAC'd dispatch id in the whendelivered URL.

3. DATABASE INVARIANTS (A6 graft, deliberately limited)
- UNIQUE(participant, kind, study_day) on outbox slots, and the same key on submissions, so a resend can never yield two submissions for one day.
- CHECK constraints on states.
- Append-only triggers blocking UPDATE, DELETE and TRUNCATE on audit, consent, answers, delivery events and content releases.
- No DELETE privilege for any app role. Gallring only through a two-person CLI after a controller decision.
- Ethics-gate trigger: no consent or outbox row unless an EthicsApproval is in force, plus a trial registration for the RCT.
- Allocation via a SECURITY DEFINER alloc.assign(), owned by a dedicated NOLOGIN owner. No app role can read alloc.sequence. The statistician keeps a SHA-256 commitment of the imported list.
- Hash-chained audit, written in the same transaction as the action (fails closed), with one row per participant shown and the daily chain head anchored off-host.
- Participant state transitions live in one application module, not in PL/pgSQL. pytest privilege tests assert "permission denied" for each forbidden access.

4. DISPATCH ALGORITHM
- Materialise 28 slots at phase entry. The send instant is computed in Europe/Stockholm. Send times are restricted to 08:00–21:00 in 15-minute steps, which excludes the DST gap.
- Claim with SKIP LOCKED plus a lease, re-check the gates (state, withdrawal, arm/phase, consent, quiet hours) and commit status 'sending' before the HTTP call (10 s timeout).
- 2xx: store the provider id. Definite 4xx: failed plus a deviation. Timeout or 5xx: 'uncertain'.
- Reconciliation: GET /a1/sms/{id} if the id is known; otherwise page GET /a1/sms over a time window (at most 100 per page) and match recipient plus body hash. If nothing is found after 10 minutes and the window is still open, resend once with the same link.
- The token is derived as HMAC(K_tok, outbox_id) and looked up by SHA-256 (A2 graft), so no raw token is stored and retries are link-stable. When the window closes the slot becomes 'missed' and a Deviation row is written.
- Withdrawal (link, tolerant STOPP across every enrolment matching the phone hash, or staff entry) is one transaction: cancel all scheduled, claimed and uncertain rows, revoke tokens, change state. The worker re-checks at claim, and the seconds-long in-flight window is documented.
- Every inbound SMS is stored encrypted and creates a ReviewItem in the same transaction. The review queue is oldest-first with an exact count and no caps.

5. CONTENT AND TRACEABILITY
- Content as code under content/<substudy>/: SMS templates, checklist items, goal list, information and consent texts, and instruments (YAML with item and option codes).
- A per-release SHA-256 manifest is loaded into an immutable ContentRelease. Every slot, token, page event, submission and consent carries content_release_id. /version exposes the git SHA and the active releases.
- Kritisk-Studie PRs carry the PI's ändringsansökan assessment.

6. OPERATIONS
- Port journalsystem's chain: backup.sh, basebackup.sh, wal-archive.sh and wal-restore.sh (gzip + AES + sha256 sidecar), pitr-restore.sh, restore and PITR drills, cron-watchdog (pruned), alert.sh, sync-env-prod plus the parity test, and the deploy `{}` and re-exec guard.
- Backups go to EU S3 with Object Lock (support at the chosen provider is UNVERIFIED). pgBackRest is the acceptable alternative.
- Monitoring:
  - dispatcher heartbeat to an external dead-man's switch on a second EU provider;
  - a completeness check at every window close (due, sent, delivered, missed) that pages the operator;
  - backup and WAL age, disk, certificates;
  - restore drills quarterly and a PITR drill before each gate.
- CI: hash-locked dependencies (uv) or a frozen pnpm lockfile, a blocking audit gate at high severity, Renovate with a minimum release age, SBOM plus Trivy, digest-pinned images, signed tags, branch protection with enforce_admins on, migration smoke test, and a soak test as the G2 gate. The soak runs 200 synthetic participants × 28 days on a compressed clock, crosses 2027-03-28 and 2027-10-31, kills the dispatcher mid-send against a fake 46elks, and passes only with zero duplicates and zero unexplained misses.
- Claude Code never touches staging secrets or production.

7. SEQUENCING
- G0 by 2027-01-22: language and maintainer, controller and processor roles, hosting provider, the 46elks DPA (or a Sinch/GatewayAPI adapter).
- A technology-neutral system description for the ethics applications by 2027-01-29: behaviours, data flows, sub-processors, invariants.
- Static HTML prototypes for the focus group in Feb 2027, with no backend.
- Dispatcher and DB-privilege spike green by 2027-02-19. Kill criterion: concurrency, crash-after-accept and DST tests.
- Golden path green on staging (M1) by 2027-03-31.
- Pen test plus WCAG audit in May.
- G2 pilot-ready: target 2027-06-15, latest 2027-07-31. Pilot is single-arm with OTP plus researcher call if Idura is late.
- RCT increment (sealed allocation, crossover, T2–T4 windows, blinded export, CONSORT views, second pen test) to G3 by 2027-11-15.
- Frozen releases for the RCT. After that only patch releases, applied outside measurement windows.
- Archive handover and a read-only instance in late 2029.

8. PARTICIPANT LANGUAGE
Swedish only, with gettext and per-language content rows designed in from day one. English is added only if the focus group shows the need and clinicians can monitor in it.

## Grafts

- From A2: derive daily tokens as HMAC(K_tok, outbox_id) and look them up by SHA-256, so a retry resends the same link without storing raw tokens. Put an HMAC'd dispatch id in the whendelivered URL. Keep a statistician-held SHA-256 commitment of the allocation list and check it after the trial. Anchor the daily audit hash-chain head off-host. Provide a `studyctl` CLI for allocation import, export, audit verification and key rotation. Add architecture import-rule tests so dispatch and schedule code cannot import answer values.
- From A6: make the invariants database facts. UNIQUE slot keys; append-only triggers including a statement-level TRUNCATE trigger; no DELETE privilege for any app role; non-insertable server-default timestamps; an ethics-gate trigger; allocation only through a SECURITY DEFINER function owned by a dedicated NOLOGIN owner with a pinned search_path. Prove these with privilege tests (pgTAP or pytest asserting permission denied). Also take model-based property tests with an injected clock, the ops.dispatch_health view, an instance set read-only after archive handover, and restore with pg_restore --dbname rather than piping into psql (CVE-2025-8714). Keep business transitions out of PL/pgSQL.
- From A1 and A6: give each process its own DB login role (participant / staff / worker / export). Keep the field-encryption key and 46elks credentials out of the participant tier. Store the personal goal as a code from a versioned list, so the public tier never decrypts.
- From A5 and the journalsystem repo: the drilled backup / encrypted-WAL / PITR / full-DR scripts, cron-watchdog, alert.sh, sync-env-prod plus env-parity.test, the deploy-update `{}` grouping and re-exec guard, ci.yml (blocking audit, schema smoke test, docs-only skip, image scan), the PR template, doc-consistency.test, and the andringsstyrning / software-lifecycle / risk-file templates. Turn the 14 delivery-webhook tests and 19 utlatande-otp tests into the behavioural spec. Use a keep-list, not a delete-list, whenever anything is ported.
- From A3: the Django 6.2 LTS + Python 3.14 + PG 18 + Debian 13 lifecycle freeze; import-linter contracts; a template-context test that fails if any participant view receives a count, percentage, score or streak; no npm or JS build chain; a monitoring VM at a second provider.
- From A4: 'single send authority' as an explicit design rule. A downloadable consent receipt (PDF/A) carrying the hash of the exact text shown. A pre-designed fallback that moves only the follow-up questionnaires into an institutional REDCap if the forskningshuvudman mandates it, with Study Core remaining the only system that contacts participants.
- Dispatch hardening that applies to every option: key submission uniqueness on (participant, kind, study_day), not only on the token. Commit status 'sending' before the provider call. Reconcile uncertain sends through GET /a1/sms/{id}, or by paging GET /a1/sms (at most 100 per page) and matching recipient plus body hash; 46elks offers no idempotency key. Never send late: mark the slot 'missed' and record a deviation.
- Next.js on the public path, if any option keeps it (A1/A5): block requests carrying the Next-Action header and RSC POSTs at Caddy for participant hostnames, set images.unoptimized, leave cacheComponents off, drop next/og and sharp, and plan to move participant pages to a non-RSC server before the RCT freeze.

## Deal-breakers

- **A1-extend-egenvard**: As specified, the public login-free participant surface stays on the Next.js App Router for about 30 months, and the main mitigation does not exist: Server Actions and RSC Flight endpoints cannot be disabled by config, and React2Shell was exploitable in RSC apps without app-defined server functions. On top of that sit 49k lines of dormant multi-product code, about 900 locked packages (7 critical / 50 high), 22 of 22 CI runs red, and a forced Next 17 upgrade around RCT start. A1 is acceptable only if its own escape hatch, a non-RSC participant server, is taken from day one, at which point it is no longer 'extend in place'.
- **A2-egenvard-plus-study-core-service**: Klara Psykiatri would have to staff Go, React/TypeScript and a Next.js authoring server at the same time after 2030. If Klara cannot staff Go in writing (the advocate's own K3), the Go core is a deal-breaker and the option collapses into a single-language greenfield design.
- **A4-edc-hybrid**: The option's viability rests on decisions by another organisation: an external server-side API user, DET or polling reachability through the firewall, and the timing of REDCap upgrades. Withdrawals and allocations recorded in REDCap reach the send authority only after a poll delay. If either institution refuses the API integration (its own K1), the option fails and is re-planned late.
- **A5-journalsystem-based**: The work starts by deleting 35–50% of a 107k-line EHR whose own risk file says it probably qualifies as a device. The fork inherits the Next.js RSC surface, fire-and-forget audit as the default pattern, and a retention --delete cron. If the deletion is not complete and green by end of January 2027, or more than about 30% of retained tests need rewriting, the option fails, and it then leaves Klara Psykiatri a 45–60k-line codebase with no upstream.
- **A6-database-centric**: In its full form (a PL/pgSQL state machine and SECURITY DEFINER API), the option is a deal-breaker if Klara Psykiatri cannot name a maintainer with PostgreSQL and PL/pgSQL competence by G2. Even if it can, the value-opacity guarantee holds only with segregated function owners. Use it as constraints plus ledgers plus privileges, not as the business-logic layer.
- **A3-greenfield-minimal-system**: No absolute deal-breaker. It becomes one only if Klara Psykiatri's maintainer and the owner refuse Python/Django in writing at G0, and in that case the identical architecture in TypeScript (Fastify/Hono, no Next.js) is the pre-approved substitute. Switching languages after build starts is not acceptable.

## Factual errors found

- **A1-extend-egenvard**: claim «Server Actions (with Cache Components and Image Optimization) are 'disabled' on participant-web, which contains the RSC RCE risk class.» → Next.js has no config switch to disable Server Actions. The serverActions config only offers allowedOrigins and bodySizeLimit (nextjs.org docs), and Egenvård's next.config.mjs sets experimental.serverActions.bodySizeLimit. React's advisory says an app can be vulnerable to CVE-2025-55182 merely by supporting React Server Components, even without server function endpoints (Rapid7, JFrog: https://rapid7.com/blog/post/etr-react2shell-cve-2025-55182-critical-unauthenticated-rce-affecting-react-server-components , https://jfrog.com/blog/2025-55182-and-2025-66478-react2shell-all-you-need-to-know). cacheComponents can be left off and images.unoptimized set, but the RSC deserialisation surface remains in the App Router. Only a non-RSC server, a static export, or blocking at the proxy removes it.
- **A1-extend-egenvard**: claim «The worker role 'has no SELECT on response-value columns', and the research export job (long-format responses with raw values) also runs in the worker.» → These two statements contradict each other. Export needs SELECT on the answer values, so it must run as a separate role and process (a data-manager CLI or a staff-side export role), or the worker's 'cannot read answers' guarantee is void.
- **A5-journalsystem-based**: claim «No-JS server-rendered participant forms in the same Next.js app, without 'use cache' or Server Actions, shrink the React Server Components attack surface (React2Shell class).» → Only partly. App Router pages are still RSC-rendered and the Flight endpoints are still reachable, so the React2Shell class stays in scope. Avoiding those features does reduce exposure to the Oct 2026 'use cache' and SVG Image Optimization RCEs, which are confirmed in today's journalsystem lockfile (fixed ≥16.4.1).
- **A5-journalsystem-based**: claim «Existing 46elks webhook protection 'IP allowlist plus a secret, with a timing-safe comparison'.» → journalsystem's /api/webhooks/46elks/delivery route checks only an IP allowlist against the last X-Forwarded-For hop. Its header comment and CLAUDE.md say 'IP-allowlisted, no signature'. The secret would be new work, and the route has no inbound-SMS or STOPP handling.
- **A6-database-centric**: claim «pgTAP catalog tests 'prove' value opacity by walking pg_depend and pg_proc.prosrc, and column privileges ensure the dispatcher role cannot read answers.» → pg_depend records column dependencies for views and SQL-standard (BEGIN ATOMIC) function bodies, but not for PL/pgSQL bodies. Grepping prosrc is a heuristic that dynamic SQL (EXECUTE format(...)) defeats. And because the login roles only EXECUTE SECURITY DEFINER functions, those functions run with the owner's privileges: the dispatcher role's lack of column privileges does not constrain them unless worker-path functions are owned by a separate owner role that itself lacks SELECT on the answer tables. The view-based review-queue check through pg_depend is valid.
- **A6-database-centric**: claim «BEFORE TRUNCATE statement triggers are listed among the PostgreSQL 18 features that justify the version choice.» → TRUNCATE triggers have existed since PostgreSQL 8.4. They fix the gap in Egenvård's audit-triggers.sql on any supported version and are not a reason to choose PG 18. The 5-year support window is the reason.
- **A6-database-centric**: claim «pgBackRest is 'a mature, single tool' for backups and PITR (A4 makes the same choice).» → This leaves out that the sole maintainer archived the repository as read-only on 2026-04-27 for lack of funding. Development resumed after a sponsor coalition stepped in on 2026-05-18 (The Register, heise, Percona: https://www.theregister.com/databases/2026/05/20/postgresql-backup-tool-gets-some-backup-of-its-own-after-sole-maintainer-sounds-alarm/5242822 , https://heise.de/-11277998). It is usable, but it carries a continuity note. journalsystem's drilled script chain is the lower-risk default for this owner.
- **A4-edc-hybrid**: claim «'Mosio is one-way: participants cannot reply to the SMS.'» → Wrong. The REDCap Mosio integration supports two-way SMS surveys ('Conversations') once the local REDCap admin enables them, and Mosio plans support two-way texting (IU KB https://kb.iu.edu/d/binu ; Yale https://portal.redcap.yale.edu/mosio ; https://mosio.com/redcap/). The exclusion still holds for other reasons: Mosio and Twilio are US sub-processors.
- **A2-egenvard-plus-study-core-service**: claim «CVE-2025-29927 (middleware bypass, CVSS 9.1, self-hosted standalone, 'which is Egenvård's output mode') is cited as a Next.js exposure that the static shell avoids.» → CVE-2025-29927 affected Next.js before 15.2.3 / 14.2.25 / 13.5.9 / 12.3.5 and was fixed in March 2025, before Next 16 existed. Egenvård's Next 16 is not affected. It works as a precedent for the risk class, not as a current exposure. A6 repeats the citation as a general Next.js risk.
- **A4-edc-hybrid**: claim «Pilot on Django 5.2 LTS, then upgrade to 6.2 LTS between pilot and RCT as 'one planned major upgrade'.» → Not false, but avoidable. 5.2→6.2 crosses the 6.0 and 6.1 feature releases and their deprecation removals at the pilot-to-RCT boundary. Django 6.1.4 is current on PyPI today, so starting on 6.1 and taking the minor step to 6.2.x before the pilot freeze (as A3 plans) leaves no framework change between pilot and RCT.
- **A1-extend-egenvard**: claim «Next.js 16 maintenance ends about Oct 2027, so the Next major upgrade happens 'before or just after the RCT freeze' (A5 makes the same assumption).» → Under the support policy, 16 moves to Maintenance LTS only when 17 ships, and maintenance runs to two years after 16's release (2025-10-21). As of 2026-12-09, npm shows no Next 17 (latest 16.5.1, canary 16.6.0). So the forced upgrade date depends on when 17 releases and is not fixed. If 17 ships in 2027, support for 16 ends around 2027-10-21, at the start of RCT recruitment, which supports the lifecycle penalty.

## What would change this ranking

- Klara Psykiatri's written maintainer statement (G0) is TypeScript-only: the recommended architecture switches to its TypeScript variant (Fastify/Hono with server templates, journalsystem modules ported as code, a Node 26→28 upgrade in 2028–29). A3 and A6 effectively merge at the top. A2 drops further.
- Klara Psykiatri or its contractor is a Go or JVM shop: A2 (Go core) rises to first or second. A JVM shop would justify a Kotlin/Ktor variant of the same single-service design.
- The forskningshuvudman (KI or Region Stockholm) mandates REDCap for consent and questionnaires: A4 becomes first, as Kurir with REDCap, with Study Core reduced to dispatch, checklist, feedback and inbound SMS.
- The owner cannot commit about 0.8 FTE from Jan to Jun 2027, or the PI needs pilot readiness before 2027-06-01: greenfield options lose their schedule margin. A5, a working platform with the strongest ops tooling, would rise above A3 and A6, provided its deletion and invariant tests are green by 2027-01-31.
- The Egenvård baseline proves cheap: CI green with zero high/critical advisories and DB-role hardening passing by mid-February 2027. A1 would rise to about fourth, but only if participant pages also move off the App Router.
- The region or controller requires hosting on its own infrastructure or a procured platform: every self-operated option drops, and A4, or REDCap-centric variants, lead.
- The sponsor qualifies the intervention as MDSW (RC-27): the small, separately versioned services (A3, A6, A2) gain further, because they can be brought under IEC 62304 / ISO 14971. A1 and A5 drop, because they would drag a large platform into device scope.
- 46elks is confirmed to offer an idempotency key or a recipient-filtered history query, or a provider switch adds one: the dispatch-reliability gap between options narrows. Weight shifts toward maintainability, which favours single-language options further.
- The pre-pilot pen test or the soak/chaos test fails on one option's dispatch or privilege model and cannot be fixed within two iterations. That option moves to the bottom regardless of score.
- Pilot ethics approval slips past August 2027: the schedule-risk weight falls, and A3 and A2 widen their lead over the brownfield options.

# Judge — J-delivery

**Lens.** Delivery judge. The question is which option gets a production-grade pilot system ready inside the May–August 2027 window, and then an RCT-ready system by about Nov 2027, at acceptable cost. The builder is one owner whose own systems are TypeScript/Next.js/Prisma. Claude Code sessions do the implementing, testing and verifying. The cost of a slip is a delayed funded study.

I checked advocates' claims against both repos, npm, GitHub Actions and web sources. I ran a throwaway Postgres and Prisma test. I also inspected this session's own toolchain:
- Node 22.23.5, not Node 26.
- Go 1.24.7, which is out of support.
- Python 3.13.
- PostgreSQL 16 binaries only.
- Docker CLI is present but the daemon is not running.

So every option needs a setup script that installs Node 26 and PostgreSQL 18. Tests must also run without Docker.

## Criteria

| Criterion | Weight | Why |
|---|---|---|
| S: Schedule realism to a production-grade pilot (P50 by about end of June 2027, P85 by end of July) and robustness of the estimate | 0.25 | The funded study's critical path. A pilot that misses summer 2027 pushes RCT recruitment and 12-month follow-up against the 2030-01-01 close. Scored on internal consistency of the advocate's own effort against calendar capacity (about 21–22 working weeks from now to end of May) and on how much of the estimate is unknown work. |
| O: Owner skill fit and review bandwidth | 0.15 | One person reviews every Claude-written diff for regulatory tripwires. Reviewing an unfamiliar language is slower and lets defects through. The owner's fluency is TypeScript, Node, Next.js, Prisma and PostgreSQL. |
| C: Claude Code implement/test/verify loop | 0.15 | Can a session build, run and prove the system locally without Docker or real vendors? That needs real PostgreSQL via pg_ctl, fakes for 46elks and Idura, property and concurrency tests, Playwright and axe, and no human-only clicking. Anything Claude Code cannot execute (REDCap Online Designer, a red-CI repo, cross-repo contracts) slows verification. |
| E: Exposure to critical-path dependencies outside the owner's control | 0.12 | Institutional permissions, a G0 regulatory acceptance that can kill the option after work is spent, maintainer acceptance by Klara Psykiatri, and hosting constraints. G0 items common to all options (hosting, 46elks DPA, controller) are discounted equally. |
| V: Validation burden to reach a defensible go-live | 0.12 | How much code must be shown correct and pen-tested before real participants arrive: inherited defects, unused-but-shipped code, two systems and seams, new invariants. |
| M: Three-year operations and handover feasibility | 0.11 | Klara Psykiatri must patch and maintain the system to 2030 and beyond. Fewer languages, systems, forced majors and dependencies mean less ongoing effort and less risk of a missed daily send (a protocol deviation). |
| K: Cost (developer effort to RCT-ready plus external and running costs) | 0.1 | The grant budget is small (25k SEK for SMS). Owner time is the main cost, then pen-tests, the accessibility audit and hosting. |

## Scores

### A1-extend-egenvard — weighted total 2.83
- S: 2 — The advocate's own effort is 33 work-weeks to G2. Today to 2027-05-28 is 24.3 calendar weeks, about 21–22 working weeks, so at 0.8–1.0 FTE it needs about 1.5x parallelism through one reviewer. The 6.5 weeks budgeted for closing BL items is self-described as 'most fragile'. CI has never been green. My P50 is July–August 2027.
- O: 5 — The owner's exact stack and own code. The repo has been dormant since April, with quirks: two lockfiles and a hoisted install.
- C: 3 — Fast loop once green. Today the repo does not build: CI fails 22 of 22, integration tests insert into a dropped table, and e2e tests are not in CI. Sessions must also keep 49k lines coherent and prove that non-study routes 404.
- E: 3.5 — No institutional dependency. Pen-test findings in inherited code and coupling to the commercial IUD (v2.3) add risk the owner cannot fully control.
- V: 1.5 — 40 BL defects to close or isolate. About 49k lines in pen-test scope. Documentation drift and miscitations to fix. The heaviest burden of all options.
- M: 3 — One language, but a large Next.js/next-auth/Prisma tree on a public surface. There is a monthly patch treadmill, and a Next 17 and Prisma 8 upgrade is likely near the RCT freeze. Klara would inherit journal, meetings and Patientregistret code it never uses.
- K: 2 — About 42 weeks to G3, the highest effort of all options, despite 'reuse'.

### A2-egenvard-plus-study-core-service — weighted total 2.68
- S: 2 — Pilot scope is about 25.5 engineering-weeks against about 19 weeks of 0.8 FTE capacity. On the critical path: two repos, an unverified spike combining next-intl with `output: 'export'`, a green-build prerequisite for Egenvård (EG0), and a Go skeleton (K1) by 2027-01-31 across the holidays.
- O: 2 — Go is new to the owner, and the React shell lives in a dormant repo. That means two toolchains to review.
- C: 3.5 — The Go loop is excellent (race detector, fuzzing, sqlc). Contract sync across two repos and two CIs costs session time, and K7 itself anticipates up to 25% overhead.
- E: 3 — Needs Klara's written acceptance of Go by 2027-01-31 (K3). No institutional dependency.
- V: 3.5 — Study Core is small and test-first. The static shell, the authoring instance (which still needs MFA and a green build) and contract tests add surface.
- M: 2.5 — Klara must staff Go plus React/Next for the build, run two deployables plus an internal authoring instance, and bump the Go toolchain yearly.
- K: 3 — About 30 weeks plus 25% contingency.

### A3-greenfield-minimal-system — weighted total 3.36
- S: 3 — The most honest estimate: P50 2027-06-30, P85 2027-08-15. 20–24 person-weeks of pilot work against 0.8 FTE from Jan 4 is internally consistent. Django's built-ins (auth, forms, CSRF, CSP, migrations) reduce unknowns. It is still a greenfield build with no slack before May.
- O: 2 — Python/Django is not the owner's working language, so review of the dispatcher, consent and allocation code is slower. A Python consultant pairing is suggested.
- C: 4.5 — pytest, hypothesis, time-machine and real Postgres all run without Docker. Python is present locally. Small codebase, strong conventions.
- E: 3 — K1 requires the owner and Klara to accept Python/Django by Jan 31. K3: if the PI needs the pilot before June it fails.
- V: 4 — 8–12k lines with enumerable functions, import-linter contracts and template-context tests.
- M: 4 — Django 6.2 LTS, Python 3.14, PostgreSQL 18 and Debian 13 all last to 2030 after one step (6.1 to 6.2) in mid-2027. Small dependency set and a broad maintainer pool. It is a third codebase in the owner's portfolio.
- K: 3.5 — About 27–31 weeks to RCT-ready.

### A4-edc-hybrid — weighted total 2.26
- S: 2 — Kurir is estimated at 10–13 weeks, yet it carries every hard part (BankID consent, dispatch, tokens, inbound SMS, queue, audit, ops). Its own counterargument says REDCap removes only about 5–7 weeks of a single-system build, and A3 prices a whole system at 20–24 weeks. So Kurir realistically needs 14–18 weeks plus integration, and the 2027-05-31 date is not supported. My P50 is July–September.
- O: 2 — Python plus REDCap administration skills. The data manager carries the REDCap build.
- C: 2 — REDCap cannot run in public CI (consortium licence). Claude Code cannot do the Online Designer, randomisation setup or production move. The integration suite needs a human or a protected runner against an institutional test project.
- E: 1 — Needs an institution's written permission for an external API user plus DET or polling through its firewall (UNVERIFIED for KI and Karolinska). Karolinska allows only Region Stockholm employees as project admins. REDCap upgrades are on the institution's schedule. The controller decision sets the instance.
- V: 3 — The institution validates the platform, but two audit trails, a reconciliation seam and known REDCap WCAG 2.1 AA gaps (a DOS-lagen exposure) must be handled.
- M: 3 — REDCap operations are free to the project. Two systems, two processor chains and a permanent reconciliation report remain.
- K: 3.5 — Least custom code on paper, and REDCap is probably free. Data-manager weeks are added.

### A5-journalsystem-based — weighted total 3.15
- S: 2.5 — The advocate concedes about 25 developer-weeks of pilot scope in about 21 calendar weeks. WP0 (deleting 35–50% of 107k lines, a dependency upgrade to zero highs, Node 26, PG18) is due by 2027-01-31 over the holidays. The platform is proven, but the whole courier core is new.
- O: 5 — The owner's most recent codebase (2026-09-01), the exact stack, with a curated CLAUDE.md of gotchas.
- C: 4 — Proven Claude Code workflow (291 PRs, 241 test files, CI was green). Deletion work is mechanical. The Next dev-server, Turbopack and Docker-centric dev flow need adapting for cloud sessions. Prisma 7 refuses agent-run `db push --accept-data-loss` without user consent, which is a safe but real friction.
- E: 2 — G0 lineage acceptance is outside the owner's control: the fork comes from an EHR whose own risk file says it is 'sannolikt regel 11, klass IIa'. It could be rejected after WP0 is spent. The LOU procurement question for Klara as processor is also open.
- V: 2.5 — About 45–60k retained lines must be re-verified after deletion, plus the new study modules. The pen-test scope is large.
- M: 3 — One language and proven ops tooling (platform-admin, drills). The fork has no upstream, the Next.js patch treadmill and next-auth v4 maintenance-mode remain, and Klara inherits a large codebase.
- K: 3 — 28–36 developer-weeks.

### A6-database-centric — weighted total 3.2
- S: 2.5 — 70–85 owner-days before the pilot is optimistic for greenfield participant and staff UI plus a PL/pgSQL transition layer, pgTAP, property tests and a formal model. It front-loads 15–20 days. My P50 is late June to July.
- O: 3 — The TS thin layer fits. A PL/pgSQL-heavy core does not: both existing repos are Prisma-first.
- C: 4 — The best local-test story: pg_ctl without Docker, deterministic pgTAP and catalog tests, an injected clock. Subtle SECURITY DEFINER, RLS and trigger-order semantics are a known LLM weak spot.
- E: 3 — Needs a self-managed PostgreSQL 18 with pgaudit. A PL/pgSQL-competent maintainer at Klara by G2 is a kill criterion.
- V: 4 — Invariants are proven continuously by catalog tests. The core is small, but PL/pgSQL is harder for reviewers to read.
- M: 3 — PG18 needs no upgrade and the thin layer is swappable. PL/pgSQL skills are scarce.
- K: 3.5 — 95–125 owner-days claimed; realistically about 130–150.

### H: judge's hybrid (greenfield TypeScript study core + A6-lite database invariants + journalsystem ports as code) — weighted total 3.86
- S: 3.5 — About 25 owner-supervised weeks to pilot, with no inherited defects. About 1k lines of hardened journalsystem code (Idura OIDC 344, 46elks webhook 283, request-ip 43, fetchWithTimeout 31) and about 1.6k lines of ops scripts are ported literally. Built in the owner's language. P50 2027-06-18, P85 2027-07-30.
- O: 4.5 — TypeScript, Node and SQL. Leaves out Next.js and Prisma (familiar but not needed). Kysely and Fastify are small to learn.
- C: 4.5 — tsc plus vitest against real PostgreSQL 18 via pg_ctl. Fakes for 46elks and Idura. fast-check DST and concurrency properties. Playwright with axe. No dev-server quirks and no human-only steps.
- E: 3.5 — Only the common G0 items, plus Klara's acceptance of TypeScript, which is the most likely answer. No institutional or lineage dependency.
- V: 4 — About 8–12k lines, purpose-built. Privilege and value-opacity facts are proven by SQL catalog tests.
- M: 3.5 — One language, about 25 direct dependencies, and one Node upgrade (26 to 28) in the Nov 2028–Mar 2029 follow-up-only window. No PG major upgrade.
- K: 3.5 — About 31–33 weeks to RCT-ready.

## Ranking

1. H: judge's hybrid (greenfield TypeScript study core + A6-lite DB invariants + journalsystem ports)
2. A3-greenfield-minimal-system
3. A6-database-centric
4. A5-journalsystem-based
5. A1-extend-egenvard
6. A2-egenvard-plus-study-core-service
7. A4-edc-hybrid

## Recommended architecture

RECOMMENDATION. Build a new, small, purpose-built TypeScript study service. Its database invariants follow A6 in 'lite' form. Hardened journalsystem modules are ported as literal code, and Egenvård is kept out of the runtime path.

Four of the six advocates name this design as their own fallback: A1's first kill criterion, A2-TS, A3's K1, and A6's recommended combination and its constraints-plus-ledgers fallback. That convergence is the strongest delivery signal in the panel.

1) REPOSITORY AND LANGUAGES
- New repo (owner names it), a pnpm 11 workspace, frozen lockfile, minimumReleaseAge, an allowBuilds allowlist, and enforce_admins on.
- TypeScript 5.9, strict, on Node 26 LTS (EOL 2029-04-30).
- SQL is the second language. It is used only for schema, roles, constraints, append-only triggers and about 8 narrow SECURITY DEFINER functions.
- Python, Go and PHP are not used. Swedish only for participants, i18n-ready: content keyed by (item, lang), and gettext-style UI strings.
- Packages:
  - `core`: pure domain code. Covers the participant state machine with an allowed-transition table, the schedule materialiser (Europe/Stockholm via Temporal polyfill or Luxon behind an injected clock), consent and minor-policy rules per ethics approval, the STOPP normaliser, the GSM-7/UCS-2 segment counter, and the codebook generator.
  - `db`: plain numbered SQL migrations run with ON_ERROR_STOP by a small runner (or dbmate). Kysely for typed queries, generated with kysely-codegen.
  - `web-participant`, `web-staff`, `worker` and `cli` (studyctl: content import, allocation import, export, key file, audit-chain verify).
- HTTP framework: Fastify 5.12 with server-rendered, auto-escaping TSX templates. Do not start on Hono 5.0.0, which was released 2026-12-08; Hono 4.12.x is acceptable only if an ADR in week 1 prefers it.
- No Next.js, React Server Components, Server Actions or Prisma on any path. Prisma 7 is an acceptable substitute for Kysely only if the owner insists, with `migrate deploy` only.

2) RUNTIME TOPOLOGY
One OCI image per release tag, run under Docker Compose on a named Swedish/EU IaaS VM (BL-40), with a staging twin holding synthetic data only:
- caddy: TLS on two neutral hostnames. Token paths are redacted from access logs.
- web-participant: LOGIN role app_public. It may only EXECUTE pub_* functions (resolve token, record open, submit, issue/verify OTP, withdraw, ingest 46elks DLR and inbound). It holds no field key and no 46elks credentials.
- web-staff: role app_staff. Separate host, optional IP allowlist. Sessions are a hashed-token table (8 h absolute, 60 min idle). MFA is mandatory: TOTP via otplib, plus BankID via the Idura OIDC flow ported from journalsystem src/lib/bankid/idura.ts with PKCE, nonce and JWKS verified with jose.
- worker: role app_worker. A single instance holding an advisory lock. Column grants give it no SELECT on answer value columns.
- postgres:18, with WAL archiving ported from journalsystem.
- Rules across all roles: no role has DELETE on study tables. Audit, consent, state transitions, submissions, answers and content releases are append-only via UPDATE/DELETE/TRUNCATE triggers, and the audit table is hash-chained. Audit is written in the same transaction as the action, so it fails closed.
- Participant state transitions live in TypeScript service functions, one transaction each. This is the 'A6-lite' choice: no PL/pgSQL business logic. SQL catalog tests (pgTAP or plain SQL in vitest) prove the privilege facts: app_public has only EXECUTE, app_worker cannot read answer values, no DELETE exists, the review-queue view depends on no value column, and every SECURITY DEFINER function pins search_path.

3) DISPATCH
- Materialise 28 rows per enrolment. Each has UNIQUE (participant, kind, study_day), due_at computed from the local date and chosen time (07:00–21:00 in 15-minute steps), valid_until, and content_release_id plus template hash.
- Claim with FOR UPDATE SKIP LOCKED and a lease, then re-check the gates at claim time: ethics approval in force, consent, not withdrawn, arm and phase, quiet hours.
- Token = HMAC(K_tok, dispatch_id‖nonce) (A2's graft). Only the SHA-256 is stored, and a retry resends the same link.
- Call 46elks with fetchWithTimeout and whendelivered. A timeout sets status `unknown` and the row is reconciled, never blindly resent. A row past its window becomes `missed` plus a deviation record and is never sent late.
- A per-slot reconciliation alarm runs, plus a 21:45 daily send audit. A dead-man heartbeat is watched from a second EU host.
- Withdrawal (link, tolerant STOPP across every phone-hash match, or staff) cancels all pending rows and revokes all tokens in one transaction.
- Clinician feedback exists only as a POST from an MFA staff session, behind an arm and phase guard. The worker has no INSERT on it.
- Every inbound SMS and every submission inserts its ReviewItem in the same transaction. The queue is oldest-first with an exact count, and nothing is ordered or coloured by content.

4) CONTENT AND TRIAL INTEGRITY
- Content-as-code under content/afa-20260248/<substudy>/ (Markdown and YAML instruments with item and option codes). CI builds a SHA-256 manifest, imported as an immutable ContentRelease.
- A forbidden-terms lint and a template-context test fail the build on any participant-facing count, percentage or score. A crisis block must appear on every participant route.
- Randomisation (RCT only): the statistician's list is encrypted to an age/X25519 recipient (A2), imported with a SHA-256 commitment, and revealed one slot per call inside one transaction after the consent, eligibility and baseline gates pass.
- Export: long-format CSV and an events file, a codebook generated from the instrument YAML, a separate encrypted key file, blinded A/B arm codes, and CONSORT views from the transition ledger. No purge job exists.

5) WHAT IS REUSED, AND HOW
- From journalsystem, as code with tests: request-ip.ts, fetch-with-timeout.ts, base-url.ts, api-key-compare.ts, the 46elks delivery webhook and its 14 tests, bankid/* with the state cookie, utlatande-otp generalised to ParticipantOtp with neutral text, personnummer/age, sampling.ts, and the ops chain (basebackup, wal-archive/restore, pitr-restore plus drills, cron-watchdog pruned, alert.sh, sync-env-prod with env-parity.test, the deploy-update {} grouping and re-exec guard). Also the ci.yml patterns (blocking audit gate, migration smoke test, docs-only skip), the PR template, doc-consistency.test and the change classes.
- From Egenvård: tokens/generate.ts and db/encryption.ts as code. The consent-ledger idea, the Veckoöversikt click-to-send pattern and the BL register serve as the regression spec. Never port the retention or cleanup jobs, scoring, branching, the progress bar or AI.
- Egenvård's IUD v2.2 is untouched: the study system gets its own one-page intended-use statement and MDCG step-3 walk-through.

6) SEQUENCING (dates are P50)
- 2026-12-10 to 12-23: start the G0 human actions (hosting provider, 46elks DPA, controller, Klara's written acceptance of TypeScript maintenance, the sponsor's MDR qualification memo). Week-0 spike: environment setup script that installs Node 26 and PG18 from PGDG and runs pg_ctl without Docker; repo, CI, migration runner, roles, audit chain, and the first ports.
- By 2027-01-29: technology-neutral system description for the ethics applications. Staff auth, study registry with ethics gate, content import, and a dispatcher prototype passing DST properties for 2027-03-28 and 10-31, the two-worker race test and the crash-after-accept test.
- Kill check KH1 on 2027-01-31: if the dispatcher properties and race tests are not green, cut scope; if Klara refuses TypeScript, switch to A3.
- February: registration, OTP and ALTCHA; consent with the minors path; screening and eligibility; baseline; token checklist pages. The focus-group clickable prototype goes on staging by 2027-02-26.
- March: inbound SMS, STOPP and the withdrawal cascade; review queue, feedback and referral; the 4-week window; export v1; ops port. Milestone M2 on 2027-03-31: golden path green on staging, otherwise cut to pilot-minimum scope.
- April: 200×28 soak and chaos run on a compressed clock, accessibility (axe plus manual VoiceOver and TalkBack), UAT. Content freeze by 2027-05-15.
- May to June: pen-test and fixes, PITR drill, DPIA sign-off. G2 pilot-ready P50 2027-06-18, P85 2027-07-30. Tell the PI now to plan the pilot for late June to August.
- July to October: RCT increment (allocation, crossover, 3/6/12-month windows, blinded export and codebook, registration gate, second pen-test). RCT-ready P50 2027-10-29, P85 2027-11-30.
- 2028–2029: operations at 0.5–1 day/week. Node 26 to 28 between Nov 2028 and Mar 2029, when only follow-ups run. No PG major upgrade. Handover pack in Q4 2029.

EFFORT
About 25 owner-supervised weeks to pilot and +6–8 weeks to RCT, at 0.8 FTE or more of owner time Jan–Jun 2027, with parallel Claude Code sessions. External costs: two pen-tests and one accessibility audit.

FALLBACKS
- If Klara will maintain only Python: A3, same architecture.
- If the owner or Klara cannot carry it: A5 fork, only if G0 accepts the lineage.
- If the system misses 2027-07-30: pilot-minimum scope, with randomisation, long follow-ups and BankID consent deferred to the RCT stream.
- REDCap is kept as an emergency option for RCT follow-up questionnaires only, and only if KI or Karolinska confirm external API access in writing. Ask now; the answer is cheap option value.

## Grafts

- From A6: a functions-only public DB role, per-process LOGIN roles, no DELETE grants, and SQL catalog tests proving value opacity and privileges. Also an injected clock, a test harness that runs PostgreSQL 18 via pg_ctl without Docker (Docker's daemon is not running in this cloud session), and a hash-chain head anchored off-site daily. Leave out the PL/pgSQL transition layer and the Quint/TLA+ model under timeline pressure.
- From A2: a deterministic retry-safe token HMAC(K_tok, dispatch_id‖nonce), so no raw token is stored. An opaque branded type for answer values that only the export and review modules may open, enforced with dependency-cruiser. The allocation list age-encrypted with a SHA-256 commitment the statistician verifies after the trial. A forbidden-terms lint on content import. A recorded (core version, content release, build) triple per phase activation. A 21:45 daily send audit.
- From A3: honest P50/P85 dating, with the PI told now that the pilot should be planned for late June–August. A system description written from the design by 2027-01-29. A 'missed is never sent late' rule. GET requests only append an open event, so link previews never consume a link. A template-context test that fails on any count, percentage, score or streak in participant views. Debian 13 and a named Swedish IaaS such as Safespring, GleSYS or Elastx.
- From A1: three containers from one image with one DB role each. Kill criteria with dates and measurable gates. A test that the crisis information component renders on every participant route. A +46 7x-only rule plus a global OTP budget with a circuit breaker. A per-slot reconciliation alarm 30 minutes after each send slot.
- From A5: literal ports of journalsystem's hardened modules and their tests (with the line counts verified), and its CI audit gate. Caddy log redaction for token paths. Quarterly 'cold start' exercises in which a fresh session plus the deputy maintainer ships a patch from the docs alone. Never port the retention-check --delete cron (provision-org.sh L784) or withApi's fire-and-forget audit.
- From A4: content and instrument definitions as code with a nightly drift check. 'One send authority' as a design rule. Written questions to redcap@ki.se and redcap.karolinska@regionstockholm.se now, as cheap option value for an emergency REDCap fallback on RCT follow-up questionnaires. A codebook format the statistician can load like a REDCap data dictionary.
- Process (all options): use the playbook's REQ/BL/RC IDs in test names, the traceability guard, Kritisk-Studie change class and PI ändringsansökan assessment, and dated gate audits. Use an environment setup script that installs Node 26 and PostgreSQL 18 so Claude Code sessions run the same suite as CI.

## Deal-breakers

- **A4-edc-hybrid**: The pilot date depends on an institution granting an external server an API token, DET or polling access, and firewall reachability. No answer exists yet, January has holidays, and Karolinska allows only Region Stockholm employees as project admins. Half the system (the REDCap build, randomisation setup, production move) cannot be executed or regression-tested by Claude Code, because REDCap is consortium-licensed and cannot run in CI. Its Kurir estimate understates its own scope. This is a deal-breaker for summer 2027 unless KI or Karolinska confirm all three permissions in writing by mid-January 2027.
- **A2-egenvard-plus-study-core-service**: In about 19 weeks of owner capacity it needs three things on the critical path at once: a Go service in a language the owner does not use, a static-export shell built from a repo whose CI has never passed (EG0 must succeed first), and an unverified next-intl `output: 'export'` spike. Its own K7 predicts up to 25% coordination overhead. As a Go option it is a deal-breaker for the timeline. Its boundary ideas survive in the TypeScript hybrid.
- **A1-extend-egenvard**: Conditional. Its effort (33 weeks to G2) cannot fit the calendar at one reviewer, and every study feature waits behind G1 (green CI, zero high advisories, 40 BL items closed or isolated). If the Feb 15 G1 kill criterion trips, more than six weeks are spent on a base that is then abandoned. I would not start here.
- **A5-journalsystem-based**: Conditional. G0 acceptance of a fork of an EHR whose own risk file says 'sannolikt regel 11, klass IIa' rests with external reviewers and could arrive after WP0 (3 weeks of deletion and upgrade) is spent. If an MDR adviser or the DPO rejects the lineage at the end of January, the pilot cannot recover to summer 2027.
- **A6-database-centric**: Conditional. The pure version moves state transitions into PL/pgSQL that neither the owner nor, probably, Klara Psykiatri maintains. If Klara cannot name a PostgreSQL/PL/pgSQL maintainer, the advocate's own G2 kill fires. Adopt it only in the 'constraints, ledgers and privileges' form.
- **A3-greenfield-minimal-system**: Not a deal-breaker, but if the PI or funder needs the pilot live before 2027-06-01 (A3's own K3), greenfield Python cannot meet that date at P50. Owner review of Python is also slower.

## Factual errors found

- **A6-database-centric**: claim «Prisma Migrate cannot represent triggers or functions, and `prisma db push` drops such objects (used to argue that study schemas cannot live next to Prisma, and that db push 'silently drops triggers').» → Refuted in a local test on 2026-12-09 against PostgreSQL 16. Prisma 6.19.3 and Prisma 7.10.1 `db push` each added columns to a table that had a BEFORE UPDATE/DELETE trigger, a plpgsql function, RLS enabled and a policy. All four objects survived both runs. Prisma does not model these objects, so it neither creates them nor detects drift in them. The real risks are `migrate reset` / `--force-reset`, destructive changes that recreate tables, and invisible drift. Prisma 7 also refuses agent-run `db push --accept-data-loss` unless the user explicitly consents. The design advice (SQL-first migrations for study objects) still stands; the stated reason is wrong.
- **A6-database-centric**: claim «Lists 'BEFORE TRUNCATE statement triggers' among PostgreSQL 18's reasons for closing Egenvård's TRUNCATE audit gap.» → TRUNCATE triggers have existed since PostgreSQL 8.4. Egenvård's gap is that audit-triggers.sql only mentions TRUNCATE in a comment, not a missing feature. This gives no argument for PG 18 specifically. PG 18's real advantages are its support window (to about 2030-11), WITHOUT OVERLAPS and uuidv7.
- **A2-egenvard-plus-study-core-service**: claim «CVE-2025-29927 (CVSS 9.1, self-hosted next start / standalone, 'which is Egenvård's output mode') is a Next.js risk that A2's split removes. A6 likewise says 'Next.js 16 (Egenvård) had … CVE-2025-29927'.» → CVE-2025-29927 affected Next.js versions up to 15.2.2 and was fixed in March 2025 (15.2.3 / 14.2.25 / 13.5.9). That was before Next.js 16 existed (released 2025-10-21), and Next 16 renamed middleware to proxy.ts. Egenvård does use output: 'standalone' (verified in next.config.mjs L7), but the CVE is a historical lesson ('authorise in every handler'), not a current exposure. The current exposures are the 2026 RSC, Image Optimization and use-cache RCEs fixed in 16.4.1 and later.
- **A2-egenvard-plus-study-core-service**: claim «The TypeScript baseline (A2-TS) faces 'two forced majors in the study' because Node 24 ends 2028-04-30 and Node 26 ends 2029-04-30.» → Node 26 has been LTS since October 2026. A TypeScript service started on Node 26 needs exactly one forced runtime upgrade, to Node 28 (LTS October 2028), which can happen between Nov 2028 and Mar 2029 when only follow-ups are running. A2 also chooses Node 24 for its own shell, adding an avoidable upgrade.
- **A3-greenfield-minimal-system**: claim «The language table scores TypeScript 3 versus Django 5 on 'no major upgrade after mid-2027', saying the TS stack 'needs an upgrade mid-RCT' because Node 27 becomes LTS in October 2027.» → Overstated. A TypeScript stack on Node 26 needs one runtime step (to Node 28) in early 2029, outside intervention windows. A3's Django plan itself needs a framework step (6.1 to 6.2) in May–June 2027, right before the pilot. Each has one planned step. Django 6.2, Python 3.14 and Debian 13 do avoid any later step, which is a fair but smaller edge (about 1 point, not 2).
- **A1-extend-egenvard**: claim «A production-grade pilot system on 2027-05-28 at about 60% confidence, from about 33 owner-directed work-weeks to G2 with the owner at about 0.8–1.0 FTE Jan–May 2027.» → Internally inconsistent. 2026-12-09 to 2027-05-28 is 24.3 calendar weeks, about 21–22 working weeks after the holidays. 33 work-weeks requires about 1.5x effective parallelism through a single reviewer, while the 6.5 weeks for closing BL items is self-described as the most fragile assumption. At that capacity a credible P50 is July–August 2027.
- **A4-edc-hybrid**: claim «Mosio, REDCap's other SMS channel, is one-way: participants cannot reply.» → This depends on the institution. Mosio supports two-way SMS surveys where enabled (for example, the University of Michigan guide). Some institutions (UW–Madison, Indiana, UConn) restrict it to one-way. A4's conclusion stands anyway, because Mosio is a US sub-processor.
- **A4-edc-hybrid**: claim «Kurir core 10–13 developer-weeks; system pilot-ready by 2027-05-31; 22–27 person-weeks to RCT-ready.» → Not supported by its own reasoning. The counterargument says REDCap removes only about '5–7 weeks' of a single-system build, while Kurir keeps identity and BankID consent, dispatch, tokens, inbound SMS, the review queue and composer, audit, export and ops. It also adds the DET/poll integration, survey-link wrapping and reconciliation. Using A3's 20–24-week single-system figure, Kurir is about 14–18 weeks plus integration.
- **A4-edc-hybrid**: claim «Chooses pgBackRest for backups and PITR as 'a single mature tool' (A6 makes the same choice).» → Neither mentions that pgBackRest's sole maintainer archived the project on 2026-04-27. Development resumed in May 2026 under a sponsor coalition (AWS, Percona, Supabase, pgEdge, Tiger Data, per The Register), which A3 correctly records. For this owner, journalsystem's own drilled scripts (about 1,573 lines, verified) carry lower delivery risk.
- **A5-journalsystem-based**: claim «'89 of 89 recent CI runs green' is presented as evidence of the platform's current health.» → Verified but stale. The last 100 runs (2026-08-24 to 2026-09-01) were 89 CI successes, 10 schema-notice successes and 1 Deploy failure. These runs are three months old. A5's own audit shows 4 critical and 17 high production advisories in today's lockfile, and ci.yml L90-91 blocks the build on high advisories. So main would fail CI today until WP0's upgrade lands.
- **A2-egenvard-plus-study-core-service**: claim «Study Core language choice is 'Go (1.26 now; track latest and latest-1)'.» → Minor. Go 1.27 was released on 2026-08-19 (A2's own fact that 1.25 support ended that day implies it), so 1.26 is latest-1. Starting a new service on latest-1 shortens its support window to about 6 months; start on 1.27. Note also that this session has Go 1.24.7, which is already out of support.

## What would change this ranking

- Klara Psykiatri states in writing that it will maintain only Python. A3 (same architecture in Django) then becomes the recommendation. If it will maintain only Go, A2's Study Core design without the Egenvård shell rises above A6 and A5.
- The weight on owner skill is raised to 0.25 (taken from cost and operations). A5 then overtakes A3, and both stay below the TypeScript hybrid. A3, A6 and A5 are within 0.21 points of each other, so their order is weight-sensitive.
- G0 reviewers (sponsor's MDR adviser, DPO, forskningshuvudman) accept a journalsystem-derived fork by mid-January, and a week-1 spike gets journalsystem to zero high advisories on Next ≥16.5 and Node 26. A5 then rises to second, because of its proven ops tooling and the owner's fluency.
- KI or Karolinska confirm in writing by mid-January that an external server may hold an API token with DET or polling access, and the controller requires research data to live in REDCap. A4 (with a TypeScript Kurir) then rises above A1 and A2.
- An Egenvård green-build spike reaches G1 (single lockfile, green CI, zero high/critical advisories) within one week before Christmas, and a sample of BL closures runs at under half the budgeted time. A1 then rises above A6.
- Pilot ethics approval cannot come before August 2027, or the PI accepts a September pilot. Schedule weight then falls, and A3's no-upgrade stack and A6's full database invariants gain relative to the hybrid.
- Owner availability for Jan–Jun 2027 is below 0.6 FTE. Every greenfield option slips past August. The least-new-code options (A5, then A1) become relatively stronger, or the pilot must be re-scoped.
- An npm supply-chain incident hits the thin layer's dependencies during the build or pilot. A Go thin layer over the same database contract (A6-Go or A2) then rises.
- The contracted hosting forces a managed database without custom roles, column grants or SECURITY DEFINER functions. A6 falls, and the hybrid keeps only append-only triggers and app-level role separation.
- The sponsor qualifies the intervention as MDSW (RC-27). All plans stop. On re-planning, the small, separately versioned cores (A2, A3, A6 and the hybrid) are favoured over A1 and A5 for IEC 62304 and ISO 14971 documentation.

# Completeness critic

## Missing options

- O-0: the system the application already describes. The application says Klara Psykiatri has a 'färdig och säker it-infrastruktur för att skicka SMS och hantera svar' and that 'Interna tester har verifierat stabiliteten' (SRC-APP-22/23). No advocate established which codebase this is or whether a production instance with any operating history exists at Klara. Candidates are Terapistöd upstream (mammaspappa/terapistod, not present in this session), Egenvård (which has never run in production) or something else. If a working instance exists, it is unexamined evidence, or an option in its own right. If none exists, the PI and Afa must be told that the study system is being built. This is owner question 1.
- Inera's national platform 1177 Stöd och behandling (SoB). All regions are connected to it, Inera acts as processor and the regions own the programme content. Its own accessibility statement says it is only 'delvis förenlig' with WCAG 2.1 AA (https://www.1177.se/om-1177/1177.se/tillganglighet-pa-1177/tillganglighetsredogorelse-stod-och-behandling/ ; https://skr.se/download/18.d977a36179e593100640384/1623756190555/Process%20för%20produktion%20av%20internetbaserade%20behandlingsprogram%20TA.PDF). No advocate examined it. It is almost certainly unsuitable:
- It is a care platform. Participants would become 1177 patients of a vårdgivare, which conflicts with RDR-11 and with the application's non-stigmatising aim.
- It is login-based, which conflicts with the 'no login' design (SRC-APP-07). The exact SoB login requirement is UNVERIFIED.
- A private provider would need a regional care agreement to publish on it.
Region Stockholm IT or an EPM reviewer may still ask 'why not SoB?', so the ADR should record why it was rejected.
- Open-source research frameworks built for daily-diary studies:
- formr (Arslan, Walther & Tata 2019) is self-hostable, sends scheduled e-mail and SMS invitations with personal login links, and runs R through OpenCPU (https://pmc.ncbi.nlm.nih.gov/articles/PMC7005096/ ; https://formr.uni-muenster.de/documentation). It is the closest functional match to F5/F8, and no advocate examined it.
- m-Path is a KU Leuven spin-off for app-based experience sampling (https://m-path.io/). Its EU hosting and DPA terms are UNVERIFIED.
Reasons to reject, which should be recorded:
- formr's core strength is automated feedback generated from participants' data. That conflicts with RC-02/RC-03 and would have to be removed from the code, not merely left unused.
- formr's PHP plus R/OpenCPU is a third stack with a small academic maintainer base.
- formr has no 46elks adapter, no clinician read-link feedback, no complete review queue and no sealed-list randomisation, and its WCAG status is unknown.
- m-Path depends on an app and push notifications. That contradicts F5 (SMS) and the threshold-free, no-app design.
- Managed EU-owned PaaS or DBaaS to cut Klara Psykiatri's three years of operations work:
- Scalingo (France): HDS-certified since 2022, renewed 2025-09-12; managed PostgreSQL with backups and PITR (https://scalingo.com/hds-certification ; https://scalingo.com/addons/postgresql).
- Aiven (Finland): managed PostgreSQL with pgaudit (https://aiven.io/docs/products/postgresql/concepts/pg-audit-logging).
- UpCloud (Finland): https://upcloud.com/docs/products/managed-postgresql/supported-extensions/
- Elastx (Sweden): DBaaS.
A6 dismissed DBaaS in general terms and nobody costed it. A managed service would replace OS patching, VM hardening, the WAL/basebackup/PITR script chain and its drills with a contract. Before choosing one, check:
- it allows LOGIN roles with column grants and SECURITY DEFINER functions owned by a NOLOGIN role (the A6-lite model);
- pgaudit, PostgreSQL 18 availability and PITR retention;
- whether backups can be made immutable (an Object Lock equivalent);
- EU data location and the Art. 28 terms, since it adds a sub-processor.
- Institutional randomisation in place of in-system allocation. Karolinska Trial Alliance lists randomisation among the at-cost services it offers Stockholm academic and care researchers. Karolinska and KI trials use the web-based ALEA randomisation tool (https://www.karolinska.se/om-oss/forskning-och-utbildning/kta/forskningsstod ; https://ki.se/en/meb/the-neo-act-trial/randomisation-neo-act). J-trial floated 'REDCap for randomisation only'; KTA/ALEA is the local equivalent and nobody named it.
- For: allocation concealment validated by the institution, and clinical trials unit (CTU) support for the independent statistician.
- Against: the arm has to be transcribed into the study system. That is a seam for human error and delays materialisation of the 28-day plan. It also adds a second audit trail and processor relationship.
One e-mail to KTA now buys option value. The in-system design (REQ-RND-001…007) stays the default.
- An SMS-reply channel for the daily checklist (for example the participant replies 'J N J'), either replacing the token web page or as a fallback. Nobody examined it.
- For: it removes the daily login-free web path, which is the largest public attack surface, along with link-preview consumption and distrust of SMS links.
- Against: parsing is mechanical but error-prone and must stay administrative, never interpretive. The personal-goal echo cannot appear in an SMS (RC-10). It adds inbound SMS cost. A second capture channel complicates the process and primary-outcome data (RDR-20) and the codebook.
Record it as considered and rejected for the RCT, and offer it as a co-design question to the focus group.
- Languages and stacks that were skimmed or not examined at all:
(a) C#/.NET appeared only in A3's scoring table. Razor Pages, ASP.NET Core Identity and EF Core give Django-like built-ins with static typing. .NET 10 LTS ends 2028-11-14, so one upgrade to the next LTS would be needed (dates UNVERIFIED). This matters only if Klara's contractor or Region Stockholm IT works mainly in Microsoft technology.
(b) Java 25 LTS (Temurin support to at least 2033) is the only mainstream runtime needing no upgrade before 2030, yet nobody paired it with a minimal framework (Javalin or Helidon SE with jOOQ) instead of Spring Boot.
(c) PHP/Laravel has the largest Swedish web-agency talent pool (UNVERIFIED), but each Laravel major gets roughly two years of security fixes, which forces at least one major upgrade during the trial (UNVERIFIED).
None of these beats TypeScript (owner fluency, literal journalsystem ports) or Python/Django (lifecycle) for this study. Recording them shows the language review was genuinely broad.
- A decoupled 'concierge' pilot: run n≈20 on a minimal or semi-manual setup and build the full system only for the RCT. A3 mentioned it only as a fallback, and J-trial as 'pilot on A1, RCT on greenfield'. It should be recorded as rejected, because SRC-APP-17 says the pilot is run 'för att verifiera den tekniska stabiliteten', and implementation-plan.md §12 uses the pilot as performance qualification of the production configuration. A pilot on a different system would verify the wrong system, and the change would have to be described in the RCT ethics application.
- Managed consent signing: Scrive (Sweden) or Idura Signatures for BankID-signed consent documents, instead of custom consent-evidence code. Only A4 mentioned Idura Signatures.
- For: less custom code and stronger evidence of consent.
- Against: another sub-processor and a per-signature cost. 16–17-year-olds without BankID still need the OTP plus researcher-call path (RDR-12/13).
- Hosting run by the region or KI, treated as a real option rather than only a kill criterion. If the controller's IT can run the container stack, the procurement question about engaging Klara as processor (Q-03, LOU) largely disappears, and so does much of the NIS2 supply-chain flow-down. The cost is lead time and change control the project does not own. Ask Region Stockholm and KI IT at G0, together with the REDCap and KTA questions.

## Unexamined risks

- The existing plan set assumes A1. In /home/user/egenvard/docs/studies/afa-20260248/ and the REQ register (/tmp/claude-0/s/347011750638/scratchpad/design/tm-part3-req.md), these items presume Egenvård in 'study mode':
- REQ-STU-004 and REQ-MDR-003 (study-mode 404s)
- REQ-MDR-001 (import guard on weekly-review-suggest.ts)
- REQ-MDR-004 (IUD v2.3)
- REQ-SEC-001 (BYPASSRLS roles, pg-boss schema)
- REQ-CON-004 (Patient rows)
- RDR-02 ('platform intended use unchanged; single-study instance in study mode') and RDR-19
Choosing anything other than A1 means re-basing these rows and RDRs in the same PR as the ADR. Otherwise the WP00 traceability guard, and the playbook stop condition 'a test, an RDR and the code disagree', will fire in the first study work package.
Gate numbering also diverges:
- the plan uses G0–G7 (G3 pilot go-live 2027-08-16…09-01, G5 RCT go-live 2028-01-17…02-15);
- the playbook uses G1–G6;
- the advocates use G0–G4 with other meanings.
Adopt the plan's numbering.
- Several of the panel's 'new' grafts are already decided in the plan:
- the two-package blinded export is REQ-DAT-004/RDR-18;
- measuring the primary outcome in both arms is RDR-20/REQ-ASM-007;
- the sleep-parameter tripwire is playbook T5/RDR-16;
- date-fixed crossover is REQ-SCH-008.
Other panel recommendations contradict the plan:
- REQ-SCH-005/011 (at-most-once, a new token per attempt) against the derived-token, single-resend graft;
- REQ-INT-004 (optional binary checklist items) against J-trial's explicit yes/no;
- REQ-ELG-002 (one mechanical-sum module for an eligibility cut-off) against A3/A6 'no scoring function exists, proven by tests';
- REQ-WDR-003 (no one-time code for withdrawal) against A5's OTP step-up;
- REQ-FBK-002 (feedback as a read link) against plain-text feedback SMS in A2, A3 and A5;
- RDR-09 (no automated reminders) against the J-reg/J-trial content-free reminder RDR.
The ADR must say which wins.
- The plan's runtime upgrade window does not fit its own enrolment schedule. REQ-OPS-004 and G6 reserve one major-upgrade window in Q4 2028, 'only while no participant is in an active programme'. But enrolment can close as late as 2028-11, and the last wait-list crossover programme ends about 8 weeks after allocation. On a Node 26 stack, the only clean window may therefore be Feb–Apr 2029, closing at Node 26 EOL on 2029-04-30. Fix it in the ADR: ship the RCT freeze on Node 27 LTS (LTS Oct 2027, EOL Apr 2030 per the Node.js announcement, which says the schedule is not final; UNVERIFIED), or choose the Django variant.
- iOS unknown-sender screening. In iOS 26, 'Screen Unknown Senders' is switched on for users who had 'Filter Unknown Senders' on in iOS 18. Unknown-sender messages that do notify stay in the conversation list for 8 hours and then move to the Unknown Senders area (https://support.apple.com/en-us/125068). A daily SMS from a 46elks number that is not a contact can therefore go unseen. Adherence and process data drop, and it looks like non-engagement. Android spam filtering of link-bearing A2P SMS is a similar risk (UNVERIFIED).
Mitigations:
- offer a 'spara numret' vCard on the consent page and in the onboarding call;
- keep one sender number for the whole study;
- record a coarse OS family on open events so the effect can be analysed offline.
- Distrust of SMS links and domain reputation. Young people in Sweden are repeatedly told not to click SMS links (BankID fraud). A newly registered neutral domain with long random paths may be flagged by carrier or browser anti-phishing filters. The tension between this and RC-10's neutral host was not examined.
Mitigations:
- register the domain now so it has history;
- use no URL shortener;
- name the exact domain and sender number in the information text and the onboarding call;
- set up DNSSEC and CAA records;
- make link-open rate an explicit pilot objective.
- Domain and number continuity after 2030. SMS links stay on participants' phones for years. If the neutral domain lapses, or is held by a private person, a third party could re-register it, receive clicks on old tokens, or phish under a sender history the participant already trusts. If the 46elks number is recycled, late replies and STOPP messages reach a stranger. The controller, or Klara under contract, must own both the domain and the number and keep them for a stated period after 2030-01-01, serving a static 'studien är avslutad' page.
- Who answers login-free follow-ups. The 3-, 6- and 12-month ISI and PSS-10 links go to numbers that may by then be recycled, shared or employer-managed. A third party answering would silently contaminate the primary outcome. REQ-WDR-006 only covers phone changes the team knows about.
Mitigations:
- a light 'is this you' step on follow-up pages (for example birth year; not identity-grade);
- a coordinator SOP that confirms the number before each follow-up window;
- describe both in the ethics application.
- Erasure versus immutability. Append-only, hash-chained ledgers plus Object Lock backups make an erasure ordered by the controller (for example after a minor's consent is found invalid) impossible without breaking the chain or the lock. RDR-21 names the problem, but no option designs a solution.
Design it now:
- chain over row hashes, not plaintext;
- give each participant a data key for identity and free text, so erasure means destroying the key and leaving a tombstone (crypto-shredding);
- set the Object Lock period from the controller's backup-retention decision.
- The archive must stay readable. The forskningshuvudman must be able to use the archive for decades, but field encryption, the age-encrypted key file and encrypted exports all assume keys the processor holds. Either deliver decrypted open-format files to the controller's e-archive (Regionarkivet) over a secure channel, or define key escrow to the controller. Otherwise the archive is unreadable or the key handover is undocumented.
- Keys sit next to the data. Every option keeps FIELD_ENCRYPTION_KEY, the HMAC keys and the token key in a 0600 env file on the same VM as the database. A VM compromise therefore defeats field encryption, which in practice protects mainly dumps and backups. State this honestly in the DPIA. Keep backup-encryption keys off the VM with a named custodian, and consider an EU KMS or OpenBao only if it is cheap.
- Inbound SMS stored at 46elks. dontlog=message (verified by J-reg via the 46elks docs) keeps outbound text out of the 46elks history. Inbound replies, which can contain distress or health information, are probably still stored in the account history and dashboard (UNVERIFIED). That makes 46elks a store of special-category data, which the DPA (BL-39), the DPIA and the retention decision must cover. Check whether inbound messages can be deleted through the API. Restrict dashboard access, require account MFA and use a dedicated sub-account.
- Conflict of interest, IP and procurement. The owner develops commercial products (Egenvård, journalsystem), and Klara Psykiatri is both the system provider named in the application and the intended processor. Nobody examined:
- COI declarations (ICMJE);
- who owns and licenses the study system's code (perpetual licence and source access for Klara and the controller, possibly EUPL-1.2);
- how a direct award fits LOU.
Any of these can block G0 whatever architecture is chosen.
- What the funder and the ethics reviewers are told. The application describes ready, internally tested infrastructure (SRC-APP-22/23). If the study system is new, the PI must decide whether the grant terms require Afa to be informed (UNVERIFIED). The system description must describe the system actually built, not the one the application implies.
- One database for two controllers. Plan Q-02 allows a different forskningshuvudman for each ethics application, while J-trial recommends one production instance for pilot and RCT so duplicates can be detected. If the controllers differ, one database mixes them. In that case run separate instances that share the phone-HMAC key, so REQ-ENR-006 deduplication still works.
- NIS2. Cybersäkerhetslagen (2025:1506) has applied since 2026-01-15 (https://www.energimyndigheten.se/en/news/2026/new-cybersecurity-act-enters-into-force-in-sweden/). Region Stockholm is very likely an in-scope entity and will pass supply-chain security and incident-notification requirements down to its processors. The plan's 24-hour notice from processor to controller (REQ-OPS-008) may be too slow for the entity's own early-warning duty. The health-sector and supply-chain specifics are UNVERIFIED.
- Summer staffing in 2028 and 2029. The plan avoids starting the pilot in July, but rolling RCT enrolment means intervention programmes, twice-weekly feedback, the review SLA and operator on-call for the 07:00–21:45 send window all run through Swedish summers. REQ-SAF-009 covers a clinician deputy rota. Nothing covers an operator rota, or the seasonality of retail recruitment (summer jobs).
- Tracking leaks from recruitment ads. Social-media ads (SRC-APP-20) append click IDs (fbclid, gclid) and send referrers to the landing page. Caddy must not log query strings and the app must drop them, or the 'no trackers' claim is weaker than stated. Ad-platform conversion pixels must be banned in the ad set-up as well as on the site.
- Dev environment and evidence of AI authorship. This cloud session has Node 22, Go 1.24, Python 3.13 and PostgreSQL 16, and no running Docker daemon. Without a setup script that installs the exact runtime and PostgreSQL 18, Claude Code sessions may test against PG 16 and pass catalog and privilege tests whose behaviour differs on 18. The harness should assert server_version_num >= 180000. The validation file should also record that the code was AI-authored and how human review was evidenced.
- Third-party accessibility in the consent path. The BankID step is rendered by Idura and the BankID app, which the controller can neither test nor fix, yet it is part of the participant journey under DOS-lagen. Check Idura's accessibility statement, and keep the OTP plus researcher-call path as an accessible alternative (RDR-12).

## Judge disagreements

- **Overall winner and system shape** — positions: Rankings:
- J-regulatory: A6 > A3 > A2 > A4 > A5 > A1 (8.38 / 7.45 / 7.27 / 6.94 / 5.64 / 5.17).
- J-trial: A6 > A2 > A3 > A1 > A5 > A4 (8.48 / 7.98 / 7.84 / 7.09 / 7.08 / 6.47).
- J-eng-ops: A3 > A6 > A2 > A5 > A4 > A1 (3.97 / 3.65 / 3.57 / 3.18 / 3.09 / 2.76).
- J-delivery: its own hybrid H > A3 > A6 > A5 > A1 > A2 > A4 (3.86 / 3.36 / 3.20 / 3.15 / 2.83 / 2.68 / 2.26). — resolution: All four judges, from different lenses, converge on one shape: a separate, purpose-built study system that is the single system of record, with database-enforced invariants and a thin layer that renders pages on the server. Four advocates also name this shape as their own fallback (A1 kill criterion 1, A2-TS, A3 K1, A6 'constraints plus ledgers'). Three of four judges put A1 and A4 in the bottom two. Adopt the convergent shape. What remains open is the language and how much logic goes into the database; both are resolved below.
- **Language of the application layer** — positions: - J-eng-ops prefers Python 3.14 / Django 6.2 LTS: no forced major upgrade during the trial, small supply chain, broad maintainer pool. TypeScript is its fallback.
- J-delivery prefers TypeScript: the owner is the only reviewer, and the hardened journalsystem modules port literally. Python review is slower. Python is its fallback.
- J-regulatory says the language is 'not regulatory load-bearing' and defaults to TypeScript.
- J-trial defaults to TypeScript, with Go or Django if the maintainer requires it. — resolution: Default to TypeScript. Three judges choose it, and the owner reviews every Kritisk diff. Close J-eng-ops's lifecycle argument by planning the RCT freeze (G4) on Node 27 LTS: EOL April 2030, past project close (Node.js schedule says 'not final'; UNVERIFIED). Both variants then avoid any runtime upgrade after G5.

One condition overrides this. If Klara Psykiatri's named maintainer states in writing by 2027-01-31 that they will only maintain Python, switch to the Django variant with the identical architecture. That decision must be made before WP03 starts. Go only if that maintainer is a Go shop.
- **How much logic lives in PostgreSQL** — positions: - J-regulatory and J-trial rank full A6 first: a PL/pgSQL state machine behind a SECURITY DEFINER api.* layer.
- J-eng-ops and J-delivery want 'A6-lite': constraints, append-only ledgers and privileges in the database, with transitions in the application. Their reason is that PL/pgSQL skills are scarce for the owner and at Klara Psykiatri. — resolution: Adopt A6-lite. The database holds:
- one LOGIN role per process;
- a public role that may only run functions;
- no DELETE grant for any app role;
- append-only triggers, including a statement-level TRUNCATE trigger;
- UNIQUE slot keys;
- an ethics-gate trigger;
- allocation through a SECURITY DEFINER function owned by a NOLOGIN owner.
Participant state transitions live in one TypeScript module, one transaction per transition. A6's own first kill criterion falls back to exactly this. Most of the regulatory evidence comes from the privilege facts, and those are kept.
- **How strong the 'value opacity' proof is** — positions: - J-regulatory gives A6 9/10 on MDR evidence, relying on pgTAP catalog proofs over pg_depend and prosrc.
- J-eng-ops answers that pg_depend does not track PL/pgSQL bodies, that dynamic SQL defeats a prosrc grep, and that SECURITY DEFINER functions run with the owner's privileges, so the worker's column grants do not constrain them. — resolution: J-eng-ops is technically right. Make the proof valid instead of dropping it:
- write worker-path and review-queue logic as views or as LANGUAGE sql BEGIN ATOMIC functions, whose dependencies PostgreSQL 14+ records in pg_depend;
- give those objects a NOLOGIN owner that has no SELECT on the answer tables;
- lint-forbid EXECUTE format() in that schema;
- keep application-level import-rule tests.
The evidence annex must state the scope of the proof, including that the participant templates live in the app layer and are covered by a template-context test.
- **Which schedule the options were scored against** — positions: J-delivery gave the schedule 0.25 weight, and like most advocates assumed production readiness by end of May or June. But the plan already sets:
- G3 pilot go-live 2027-08-16 to 09-01, explicitly not July;
- G2 (pilot ethics application with system description v1.0) on 2027-03-31;
- REQ-ENR-001: pilot participants entered by staff, with no public registration endpoint;
- RSK-02: randomisation and the public page deferred until after the pilot. — resolution: Score against the plan:
- UAT-ready around 2027-06-30 at P50, so clinicians can test before the holidays;
- production-ready for G3 by early August at P85;
- the pilot excludes public registration, ALTCHA and randomisation.
This lowers the schedule penalty on the greenfield options and on Python. It rescues neither A1 (inherited defects, G1 risk) nor A4 (dependence on institutional permissions).
- **Dispatch retries, token identity and reconciliation** — positions: - REQ-SCH-005 and REQ-SCH-011: at-most-once delivery, no blind resend, a fresh token per attempt.
- J-eng-ops and J-delivery: a token derived from the slot (HMAC of the slot id) and one resend with the same link.
- A2: up to 3 retries.
- A3: reconcile by body hash against 46elks history.
- J-regulatory: use dontlog=message on every token-bearing and feedback SMS, which makes body-hash matching impossible. — resolution: Keep at-most-once as the default (RDR-03). Allow one resend inside the window only when non-acceptance is positively established: a definite provider error before acceptance, a 'failed' delivery report, or a history lookup by recipient and time window that finds no message.

Reconcile in this order:
1. Delivery reports, with the dispatch id and an HMAC in the whendelivered URL. Whether 46elks preserves query parameters on the callback is UNVERIFIED; test it in the WP03 dry-run.
2. History lookup by recipient and time window. This still works with dontlog=message.
3. Otherwise, an operator queue plus a deviation record.

Derive tokens from the slot, so any duplicate SMS carries the same link. Make submissions unique per (participant, kind, study_day). Amend REQ-SCH-011.
- **Grounds for rejecting A6 bolted onto Egenvård (A6+A1)** — positions: - J-regulatory treated it as a deal-breaker, partly because 'Prisma db push silently drops triggers and functions'.
- J-delivery ran a local test: db push in Prisma 6.19.3 and 7.10.1 kept the triggers, plpgsql functions, RLS and policies. — resolution: The rejection stands on other grounds:
- two migration systems;
- drift Prisma cannot detect, and migrate reset;
- the Next.js public surface;
- A1's defect load.
Correct the reasoning in the ADR. I did not re-run J-delivery's test.
- **Role of REDCap (A4)** — positions: - J-regulatory: participant-facing surveys are a deal-breaker under DOS-lagen (disclosing them in the accessibility statement does not cure non-conformance); REDCap is acceptable staff-side.
- J-trial: a deal-breaker unless there is a written REDCap version freeze and a single authoritative copy of each record.
- J-eng-ops and J-delivery: a deal-breaker unless the institution gives written permission for an external API user plus DET or polling by mid-January. — resolution: Keep REDCap off the record path. Send three written questions now to redcap@ki.se and redcap.karolinska@regionstockholm.se, purely as option value:
1. Is an API user for an external server allowed?
2. Can DET or polling reach that server?
3. Will the version be frozen during the RCT?
If the controller mandates REDCap, use it staff-side only, as an eCRF and archive target, and never for participant pages.
- **One production instance or two (pilot and RCT)** — positions: - J-trial: one production instance with a sub-study row each, so duplicate participants can be detected.
- A1 and A4: separate instances.
- Plan Q-02 allows a different controller for each ethics application. — resolution: Use one instance if pilot and RCT have the same controller. Otherwise run separate instances that share the phone-HMAC key, so the deduplication in REQ-ENR-006 still works. Do not mix controllers in one database.
- **Reminders for follow-up questionnaires** — positions: - RDR-09 and REQ-ASM-006: no automated reminders; re-sends are confirmed by a human from an arm-masked list.
- J-regulatory: an RDR that classifies content-free, completion-existence-only reminders as research administration.
- J-trial: the reminder policy must be identical in both arms, and RC-03 threatens the 20% missing-data margin. — resolution: Keep RDR-09 for the pilot, and make T1 response rate and coordinator time explicit pilot outcomes. If the pilot shows that human-confirmed re-sends cannot hold missingness within the protocol's assumptions at RCT scale (about 22 randomised per month), the PI may approve an amendment to RDR-09 before G4. Conditions:
- the predicate reads only whether a submission exists, enforced by grants;
- the policy is identical across arms;
- it is disclosed in the RCT ethics application.
This is a PI and sponsor decision, not an architecture decision.
- **What triggers randomisation** — positions: - A1, A2 and A5: an RA clicks 'Randomise'.
- J-trial: automatic once all prerequisites hold.
- REQ-RND-003: allocation inside the eligibility-confirmation transaction.
- Plan default: random block sizes of 2, 4 or 6. — resolution: Use REQ-RND-003, with the protocol order making eligibility confirmation the last prerequisite, after consent and baseline. There is no separate 'Randomise' button, and the block sizes stay random and undisclosed. This achieves what J-trial intends without a second automatic trigger.
- **When framework and runtime upgrades happen** — positions: - A1 and A2: never inside T1–T4 windows or measurement clusters.
- J-trial: infeasible with rolling enrolment.
- The plan: one window in Q4 2028. — resolution: J-trial is right. Patch updates are Standard-class changes, deployed outside send hours and logged by date (CONSORT-EHEALTH 5-iii). Major upgrades happen only at the pilot-to-RCT boundary (Node 26→27, or Django 6.1→6.2 before the pilot freeze), and none after G5.
- **Backup tooling** — positions: - A4 and A6: pgBackRest.
- J-eng-ops and J-delivery: journalsystem's drilled bash chain, noting that pgBackRest was archived on 2026-04-27 and revived on 2026-05-18. — resolution: Default to the journalsystem chain: the owner already knows it and it has been drilled. pgBackRest remains acceptable later. A managed EU DBaaS is evaluated at G0 as a way to remove this work from Klara entirely.
- **Token placement and JavaScript dependency** — positions: - A2: tokens in the URL fragment, which needs client-side JS.
- J-trial: a conditional deal-breaker, because the primary-outcome capture fails without JS.
- J-regulatory graft and plan REQ-PRV-003: path tokens with log redaction. — resolution: Use path tokens and pages that work without JS. Also:
- Referrer-Policy: no-referrer and noindex;
- Caddy redacts token paths and query strings from logs;
- a GET never consumes a token;
- the user-agent class is recorded on opens, so bot opens can be excluded offline.

## Questions for the owner

- What exactly is the 'system developed with Klara Psykiatri' that the application describes (SRC-APP-22/23)? Is any version of it running in production at Klara today, and what were the 'interna tester'? Are you prepared to tell the PI, and through the PI Afa, that the study will run on a newly built system?
- What is your legal relationship with Klara Psykiatri AB (employee, contractor, co-owner)? Who will sign with the controller: Klara alone, your company as Klara's subcontractor or sub-processor, or both? Do you or Klara have ownership or financial interests that need a COI declaration?
- Who owns the study-system code, and on what terms will Klara and the forskningshuvudman get it (perpetual licence, source access)? Should it be published under an open licence such as EUPL-1.2?
- Do you accept that the study runs on a separate system rather than on Egenvård? That gives up Egenvård as the reference case for the research segment. Or is that commercial goal a hard requirement that should be weighed openly in the ADR?
- Is TypeScript a hard requirement for you as the sole reviewer, or would you review Python/Django at the depth Kritisk PRs need? Can you get a written statement from Klara's named maintainer on which stack they will maintain, by 2027-01-31?
- How much of your time is available from January to July 2027, and who pays for it (an Afa budget line? Klara?)? Who pays for two external pen tests, an accessibility audit and hosting?
- Who are the production operator and deputy for 2027–2029, covering summers and the 07:00–21:45 send window? Will you hold production access yourself, which makes you or your company a sub-processor, or will only Klara staff?
- Do you prefer a self-managed Swedish IaaS VM running the journalsystem backup and PITR chain, or a managed EU PaaS/DBaaS (Scalingo, Aiven, UpCloud, Elastx) that Klara could run with less specialist skill? Do you already have accounts or contracts with any of these providers?
- Who will register and hold the neutral domain and the 46elks virtual number, and for how many years after 2030-01-01? Can journalsystem's existing Idura tenant and 46elks account be reused, or must new ones be created in Klara's or the controller's name? Has 46elks answered the DPA request of 2026-03-09?
- Do you accept the plan's gate dates as the schedule baseline: pilot go-live 2027-08-16 to 09-01, RCT freeze by 2027-12-15, RCT go-live 2028-01-17 to 02-15? They would replace the 'production-grade by end of May 2027' assumption that most advocates and the delivery judge used.
- Should the Egenvård dev host (egenvarddev.terapistod.se) come off the internet now, as G0 in the plan requires? May Egenvård be used at all for the Q1 focus-group prototypes (synthetic content only), or should the prototypes be static HTML in the new repository?

## Overall recommendation

Recommendation: build a separate study system that is the single system of record for both pilot and RCT. PostgreSQL 18 enforces the trial and MDR invariants ("A6-lite"), and a thin, server-rendered application runs on top as three processes. Working name: Study Core; the owner names it.

The panel reached this design from four directions. Egenvård and journalsystem donate code and documents only. Neither runs in the study path, and Egenvård's IUD v2.2 is not amended.

What to build:

1. Language and framework.
   - TypeScript on Node 26 LTS for the pilot, then Node 27 LTS from the RCT freeze (G4). Node 27 is EOL April 2030 per the Node.js announcement, which says the schedule is not final; UNVERIFIED.
   - Fastify 5 with auto-escaping server-side templates, Kysely plus plain numbered SQL migrations run with ON_ERROR_STOP, zod, jose and otplib.
   - At most about 25 direct runtime dependencies. pnpm 11 with minimumReleaseAge and allowBuilds, and a blocking audit gate.
   - No Next.js, React Server Components, Server Actions or Prisma anywhere.
   - Pre-approved alternative with the identical architecture: Python 3.14 with Django 6.1, then 6.2 LTS before the pilot freeze. Choose it only if Klara Psykiatri's named maintainer requires it in writing by 2027-01-31, and decide before WP03 starts.

2. Database (A6-lite).
   - Separate LOGIN roles for participant-web, staff-web, worker and export.
   - The public role can only EXECUTE a few functions, and no app role has DELETE.
   - Append-only triggers, including TRUNCATE, on audit, consent, transitions, answers, delivery events and content releases.
   - Hash-chained audit written in the same transaction (fails closed), with one row per participant shown.
   - UNIQUE(participant, kind, study_day) on slots and on submissions.
   - An ethics-gate and registration-gate trigger.
   - Allocation through a SECURITY DEFINER function owned by a NOLOGIN owner.
   - Worker and queue logic as views or BEGIN ATOMIC SQL functions with segregated owners, so the value-opacity proof actually holds.
   - Participant state transitions in one TypeScript module.

3. Dispatch.
   - Single leader with SKIP LOCKED claims and a lease. Gates are re-checked at claim time. Send times are 07:00–21:00 in 15-minute steps, computed in Europe/Stockholm.
   - Tokens are derived from the slot (HMAC), so a retry reuses the same link.
   - At-most-once by default. At most one resend, and only when non-acceptance is positively established.
   - Reconcile through delivery reports keyed by dispatch id, then through 46elks history by recipient and time window, then through an operator queue.
   - dontlog=message on every token-bearing or feedback SMS.
   - A slot not sent by its window becomes "missed" plus a deviation record and is never sent late.
   - Per-slot reconciliation alarm and an external dead-man's switch.

4. Participant pages.
   - Path tokens on a neutral host. Pages work without JavaScript and use Referrer-Policy no-referrer and noindex.
   - Caddy redacts token paths and query strings from logs. A GET never consumes a token.
   - Crisis block on every page, CSP 'self', no third parties.
   - Offer a "spara numret" vCard to counter iOS unknown-sender screening.
   - ALTCHA and the public registration page come only with the RCT, since pilot participants are entered by staff (REQ-ENR-001).

5. Staff side.
   - Separate host. MFA is mandatory: BankID via Idura, ported from journalsystem, with WebAuthn or TOTP as fallback. Sessions are validated in the database.
   - Clinicians send feedback by deliberate click as a neutral SMS plus a read link (RDR-05). The worklist follows the calendar roster.
   - The review queue is complete, oldest-first and has an exact count.
   - Coded referral and harm records.

6. Randomisation and data out.
   - The independent list is age-encrypted, and the statistician holds a SHA-256 commitment.
   - Allocation happens inside the transaction that confirms the last prerequisite, with random, undisclosed block sizes.
   - Export through a separate role via a studyctl CLI: an outcomes package and a separate process package (REQ-DAT-004), a two-person key file, and no purge jobs.
   - Erasure by per-participant key destruction (crypto-shredding).
   - Decrypted open-format archive, or a defined key escrow, to the forskningshuvudman.

7. Content as code.
   - SHA-256 release manifests and a NOT NULL content_release_id on every slot, token event and submission.
   - Each phase activation records the (system SHA, content release, build) triple.

8. Operations.
   - Port journalsystem's drilled backup, WAL and PITR chain, plus its watchdog, alerting, env-sync, deploy guard and CI, to a named Swedish IaaS VM. The external monitor runs at a second provider.
   - At G0, evaluate a managed EU PaaS/DBaaS (Scalingo, Aiven, UpCloud, Elastx) as a way to lighten Klara's three-year load. Adopt it only if it supports the role and grant model.

9. Not used: REDCap, KTA/ALEA, 1177 Stöd och behandling, formr, m-Path, the SMS-reply channel and a concierge pilot. Record why each was rejected. Send the REDCap and KTA questions now as cheap option value.

Before G0 (2027-01-31):
- Answer the owner questions: Klara's maintainer and stack, COI/IP and the contracting chain, capacity and funding, the operator rota, and ownership of the domain and number.
- Commit the ADR together with the plan updates:
  - re-base the A1-specific REQ rows and RDR-02/RDR-19;
  - harmonise gate numbering to the plan's G0–G7;
  - amend REQ-SCH-011;
  - decide REQ-ELG-002 against the "no scoring" stance;
  - fix the REQ-OPS-004 upgrade window.

Schedule: UAT-ready around 2027-06-30 (P50), production-ready for G3 by early August (P85), then pilot go-live per the plan (2027-08-16 to 09-01). The RCT increment (allocation, crossover, T2–T4 windows, blinded export, public page, second pen test) reaches the G4 freeze by 2027-12-15. Effort is about 25 owner-supervised weeks to pilot readiness and 6–8 more to the RCT.

Why not the others:
- A1 is rejected: inherited defects, Next.js RSC on the public path, and coupling to the commercial IUD.
- A4 is rejected: participant-facing REDCap surveys do not meet WCAG, there are two systems of record, and it depends on institutional permissions.
- A5 is rejected: EHR lineage and 45–60k retained lines.
- A2 as specified is rejected: three toolchains and tokens that need JavaScript. Its boundary ideas are grafted in.
- Full A6 is reduced to the "lite" form because PL/pgSQL skills are scarce.
- A3 is the same architecture in Python and stays the formal alternative.

Confidence is medium. The largest unknowns are human, not technical: Klara Psykiatri's capacity, who the controller is, COI/IP, and the sponsor's MDR memo (RC-27 remains a stop condition for every option).

## Draft decision record

# ADR 2026-12-09: Architecture of the study system for Afa Försäkring Dnr 20260248

- **File:** docs/adr/2026-12-09-afa-study-architecture.md
- **Status:** Proposed (draft by the completeness critic).
- **Decision owner:** platform operator (the owner).
- **Acknowledged by:** the PI, for the forskningshuvudman.
- **Approval due:** G0, 2027-01-31.
- **Re-bases (in the same PR):** RDR-02, RDR-19, REQ-STU-004, REQ-SEC-001, REQ-MDR-001/003/004, REQ-CON-004, REQ-SCH-011, REQ-OPS-004 and implementation-plan §7–11.

## 1. Context

### What the system must do
F1–F15:
- recruitment and OTP;
- versioned research consent, including 16–17-year-olds;
- screening with a human eligibility decision;
- baseline and concealed 1:1 randomisation;
- 28 daily SMS with login-free checklist links;
- clinician feedback sent by deliberate click;
- a complete safety review queue with no automated alerts;
- follow-up at 4 weeks, 3, 6 and 12 months;
- wait-list crossover;
- withdrawal;
- roles with mandatory MFA and immutable per-participant audit;
- pseudonymised export and archive handover;
- content freeze and per-participant version trace;
- operations for 3+ years;
- WCAG 2.1 AA.

### Constraints
- RC-01…RC-28.
- Non-MDR position. Läkemedelsverket: collecting and showing individual answers "utan att på något sätt behandla denna data" *kan vara* en avgörande omständighet, and context can qualify a tool (#3). CJEU C-427/24 applies a two-part test (intended medical purpose plus objective capability); this reading comes from secondary sources and the verbatim text is UNVERIFIED.
- RC-27 (an MDSW intervention) is a stop condition for every option.

### Timeline (implementation-plan §6)
| Gate | Date | What |
|---|---|---|
| G0 | 2027-01-31 | Roles and this ADR |
| G1 | 2027-02-15 | Engineering foundation |
| G2 | 2027-03-31 | Pilot ethics application with system description v1.0 |
| G3 | 2027-08-16 to 09-01 | Pilot go-live, not July |
| G4 | 2027-10-01 to 12-15 | RCT freeze |
| G5 | 2028-01-17 to 02-15 | RCT go-live |
| G6 | ≈2028-09 to 11 | Enrolment closed, T1 lock |
| G7 | ≤ 2029-12-15 | Archive handover |

### Starting point
Egenvård:
- has never run in production;
- 22 of 22 CI runs failed;
- carries baseline defects BL-01…BL-40, among them inert RLS, fail-open audit, unsafe dispatch, delivered content that cannot be reconstructed, and destructive retention;
- has 7 critical and 50 high advisories (pnpm).

journalsystem:
- has hardened authentication, BankID, audit, 46elks webhook and ops/PITR tooling;
- is an EHR whose own risk file says its scoring "sannolikt regel 11, klass IIa";
- has 4 critical and 17 high production advisories today;
- has no courier core.

### People
One owner plus Claude Code builds the system. Klara Psykiatri operates it and maintains it after the project; its capacity is UNVERIFIED.

### Review performed
Six advocates (A1–A6), four judges (regulatory, trial integrity, engineering/operations, delivery) and a completeness critic.

## 2. Options considered

### Architectures
- **A1, extend Egenvård in place (TypeScript/Next.js/Prisma).** Rejected. It has the largest validation surface (about 49k LOC, 40 BL defects). Next.js App Router stays on the public login-free path, and RSC/Server Actions cannot be disabled by configuration. It couples the trial to the commercial IUD v2.2, which itself computes subscale scores outside the scope of the Läkemedelsverket reply.
- **A2, Egenvård authoring plus a static shell plus a Go study core.** Rejected as specified: three toolchains, fragment tokens that need JavaScript, and Go is new to the owner and to Klara. Its derived-token, commitment-hash and static-public-path ideas are adopted.
- **A3, minimal greenfield system in Python 3.14/Django 6.2 LTS.** The same shape as this decision and the best runtime lifecycle. It is the pre-approved alternative (D3).
- **A4, REDCap plus a small "Kurir" service.** Rejected. Participant-facing REDCap surveys do not fully meet WCAG 2.1 AA, and disclosing that in the accessibility statement does not cure it. It splits the record across two systems and depends on institutional API/DET permission. REDCap cannot run in CI.
- **A5, journalsystem fork with interpretive modules deleted.** Rejected: EHR lineage, 45–60k retained lines and Next.js. Its ops chain and hardened modules are ported.
- **A6, database-centric PostgreSQL 18.** Adopted in "lite" form (D2).
- **H, delivery judge: TypeScript greenfield plus A6-lite plus journalsystem ports.** Adopted.

### Also considered by the critic
- **1177 Stöd och behandling (Inera).** Rejected: a care platform with login, vårdgivare framing and only partial WCAG conformance.
- **formr and m-Path.** Rejected. formr's core is automated, data-driven feedback (conflicts with RC-02/RC-03) on a PHP/R stack. m-Path needs an app and push notifications.
- **Managed EU PaaS/DBaaS (Scalingo HDS, Aiven, UpCloud, Elastx).** Evaluated at G0, not the default.
- **KTA/ALEA institutional randomisation.** Kept as option value only.
- **SMS-reply checklist channel.** Rejected for the RCT; offered to the focus group as a co-design question.
- **Concierge pilot on a different system.** Rejected: SRC-APP-17 says the pilot verifies technical stability.
- **Scrive or Idura Signatures for consent.** Not the default.
- **Region- or KI-hosted operation.** Asked at G0.

### Languages for the application layer
- **TypeScript.** Chosen: owner fluency, literal journalsystem ports, and Node 27 LTS covers the RCT.
- **Python/Django.** Alternative: no forced upgrades, small supply chain.
- **Go.** Good dispatch and supply-chain profile, but yearly toolchain bumps and new to the owner and Klara.
- **Kotlin/Java.** Java 25 LTS has the best runtime lifecycle, but nobody proposed a lightweight framework for it.
- **C#/.NET.** .NET 10 LTS reaches EOL on 2028-11-14 and would force an upgrade.
- **Elixir.** Very small maintainer pool.
- **Rust.** Overkill.
- **Ruby/Rails.** 8.1 security support ends 2027-10-10.
- **PHP/Laravel.** Short security windows (UNVERIFIED).
- **Haskell via PostgREST.** No HTML rendering, and Klara could not maintain it.
- **SQL/PL/pgSQL.** Used only for invariants, not business logic.

### Judge totals
| Judge | Scale | Ranking |
|---|---|---|
| Regulatory | 0–10 | A6 8.38, A3 7.45, A2 7.27, A4 6.94, A5 5.64, A1 5.17 |
| Trial integrity | 0–10 | A6 8.48, A2 7.98, A3 7.84, A1 7.09, A5 7.08, A4 6.47 |
| Engineering/operations | 0–5 | A3 3.97, A6 3.65, A2 3.57, A5 3.18, A4 3.09, A1 2.76 |
| Delivery | 0–5 | H 3.86, A3 3.36, A6 3.20, A5 3.15, A1 2.83, A2 2.68, A4 2.26 |

## 3. Decision

**D1. Separate system.** A new, purpose-built study system in its own repository, with its own intended-purpose statement and a per-function MDCG 2019-11 rev.1 walk-through. It is the single system of record for pilot and RCT:
- one production instance if both sub-studies have the same controller;
- otherwise separate instances that share the phone-HMAC key, so REQ-ENR-006 deduplication still works.

Egenvård and journalsystem are code and document donors only. Egenvård's IUD v2.2 is not changed.

**D2. Database: PostgreSQL 18, self-managed, schemas ref/identity/study/alloc/audit/ops/export ("A6-lite").**
- One LOGIN role per process: participant, staff, worker, export.
- The public role may only EXECUTE functions. No app role has DELETE.
- Append-only triggers (UPDATE, DELETE and statement-level TRUNCATE) on audit, consent, state transitions, answers, delivery events and content releases.
- Hash-chained audit, written in the same transaction (fails closed), with one row per participant shown.
- UNIQUE(participant, kind, study_day) on slots and on submissions.
- Ethics-gate and registration-gate triggers.
- Allocation through a SECURITY DEFINER function owned by a NOLOGIN owner with a pinned search_path.
- Worker and review-queue logic as views or LANGUAGE sql BEGIN ATOMIC functions, owned by a role without SELECT on answer tables. EXECUTE format() is forbidden in that schema.
- Server-default timestamps that the app cannot insert.
- Participant state transitions live in one application module, not in PL/pgSQL.
- SQL catalog and privilege tests (pgTAP or vitest) prove these facts. The test harness asserts PostgreSQL ≥ 18.

**D3. Application layer.**
- TypeScript on Node 26 LTS for the pilot, upgraded to Node 27 LTS at the G4 RCT freeze. Node 27 reaches EOL in April 2030; the schedule is UNVERIFIED and the fallback is to stay on 26 with a dated upgrade plan.
- Fastify 5 with auto-escaping server-side templates, Kysely, zod, jose and otplib. At most about 25 direct runtime dependencies.
- pnpm 11 with a frozen lockfile, minimumReleaseAge and allowBuilds. CI audit gate at high severity. SBOM, image scan, digest-pinned images, signed tags.
- No Next.js, RSC, Server Actions or Prisma.
- One image runs as participant-web, staff-web and worker, plus a studyctl CLI for import, export, key file, audit verification and key rotation.
- Ported as code with their tests from journalsystem: request-ip, fetch-with-timeout, base-url, api-key-compare, the 46elks delivery webhook (14 tests), bankid/* (Idura OIDC with PKCE, nonce and JWKS), utlatande-otp generalised with neutral text, personnummer/age, sampling.
- **Alternative:** the identical architecture in Python 3.14 with Django 6.1→6.2 LTS, if Klara Psykiatri's named maintainer requires it in writing by 2027-01-31, decided before WP03. Go only for a Go-maintainer shop.

**D4. Dispatch** (amends REQ-SCH-011 and keeps RDR-03).
- Materialise the slots when the participant enters a phase.
- Send times 07:00–21:00 in 15-minute steps, computed in Europe/Stockholm.
- A single leader under an advisory lock claims slots with SKIP LOCKED and a lease, re-checks the gates, and commits "sending" before the HTTP call (10 s timeout).
- Tokens are HMAC(K_tok, slot_id) and stored only as SHA-256. At-most-once by default. One resend inside the window only when non-acceptance is positively established.
- Reconciliation order:
  1. delivery report with dispatch id plus HMAC in the whendelivered URL (UNVERIFIED that 46elks preserves the query parameter; test in WP03);
  2. GET /a1/sms by recipient and time window (works with dontlog);
  3. operator queue plus a deviation record.
- dontlog=message on every token-bearing and feedback-notice SMS.
- A slot unsent at valid_until becomes "missed" plus a ProtocolDeviation. It is never sent late.
- Per-slot reconciliation alarm, a 21:45 daily audit, and an external dead-man's switch at a second provider.
- Withdrawal (link, tolerant STOPP across every match on the phone hash, or staff) is one transaction. The seconds-long in-flight window is documented.

**D5. Participant surface.**
- Path tokens on a neutral domain owned by the controller (or by Klara under contract), kept registered for a stated period after 2030.
- No-JS server-rendered pages, Referrer-Policy no-referrer, noindex.
- Caddy redacts token paths and query strings from logs. A GET only appends an open event, recording the user-agent class.
- Explicit choice per checklist item: Ja, Nej or unanswered, decided with the PI in amending REQ-INT-004.
- Factual position text only ("Dag N av 28"). A crisis block on every page. CSP 'self'.
- A "spara numret" vCard to counter iOS unknown-sender screening.
- ALTCHA, Postgres rate limits and the +46 7x restriction only on the RCT public page. Pilot participants are entered by staff (REQ-ENR-001).

**D6. Staff surface.**
- Separate host, optional IP allowlist.
- Mandatory MFA: BankID via Idura, with WebAuthn or TOTP as fallback. Sessions are validated in the database, 8 h absolute, 60 min idle.
- Feedback is click-to-send as a neutral SMS plus a read link (RDR-05). The worklist comes from the calendar roster.
- Complete review queue, oldest-first, with an exact count.
- Coded referral and harm records (REQ-SAF-005; CONSORT 2025 harms item).
- AI absent (RDR-07).

**D7. Randomisation.**
- The independent statistician generates the list and age-encrypts it. A second person verifies the checksum, and the statistician holds the SHA-256 commitment.
- Allocation happens inside the transaction that confirms the last prerequisite (REQ-RND-003). There is no "Randomise" button.
- Block sizes are random and undisclosed.
- The A/B key is held by a named person who is neither the analysing statistician nor part of the enrolment team.
- Consumed slots are checked against the commitment after the trial.

**D8. Content and trace.**
- Content as code under content/afa-20260248/<release>/, with a SHA-256 manifest imported as an immutable ContentRelease.
- NOT NULL content_release_id on every slot, token event and submission.
- Each phase activation records the (system SHA, content release, build) triple.
- Forbidden-terms lint, a GSM-7 segment check and a template-context test that fails on any participant-facing count, percentage, score or streak.

**D9. Data out.**
- Export runs as the export role only.
- An outcomes package with blinded A/B codes, and a process package that reveals arm, released only after the SAP lock (REQ-DAT-004).
- Long-format data with explicit empty rows for missed timepoints, a generated codebook, and a two-person key file.
- No purge jobs.
- Erasure after a controller decision by per-participant key destruction plus a tombstone, with the hash chain built over row hashes.
- The archive goes to the forskningshuvudman as decrypted open formats over a secure channel, or under a documented key escrow. The instance is set read-only after handover.

**D10. Operations.**
- A named Swedish IaaS VM running Docker Compose: Caddy, the three processes and postgres:18.
- journalsystem's drilled backup/basebackup/WAL/PITR chain, restore drills, cron-watchdog, alert.sh, sync-env-prod plus the parity test, the deploy-update guard and ci.yml patterns, ported.
- Backups to EU object storage with Object Lock.
- Staging uses synthetic data only. Claude Code never touches production (T16).
- A managed EU PaaS/DBaaS replaces this only if, at G0, it is shown to support the D2 role and grant model, pgaudit, PITR and immutable backups.

**D11. Not used** unless the controller mandates it: REDCap (staff-side only even then), KTA/ALEA, SoB, formr, m-Path. The REDCap and KTA questions are sent now as option value.

**D12. Egenvård.** Used only for Q1 focus-group prototypes with synthetic content, or replaced by static HTML. The internet-exposed dev host is taken offline at G0.

## 4. Consequences

### Positive
- MDR evidence is objective and continuous: privilege and catalog facts, import rules and template tests, over roughly 8–12k LOC with nothing dormant.
- Egenvård's commercial non-MDR position is untouched.
- The device boundary would be small if RC-27 is triggered.
- A public-surface RCE reaches only token-scoped functions.
- No auto-purge is possible.
- Allocation tampering is detectable.
- No runtime or database major upgrade after G5: Node 27 or Django 6.2 LTS, and PostgreSQL 18 through November 2030.
- One language for the owner and for Klara.

### Negative
- Most study-path code is new (about 25 owner-supervised weeks to pilot readiness, 6–8 more to the RCT).
- Egenvård loses its role as the study's reference platform.
- The funder and the PI must be told the system is newly built (SRC-APP-22/23).
- npm supply-chain risk remains, reduced by the dependency budget and policies.
- Field-encryption keys share the VM with the database; this is stated in the DPIA.
- PostgreSQL competence is still needed at Klara, but not PL/pgSQL business logic.

### Documentation work in this PR
- Re-base RDR-02 to "Egenvård IUD v2.2 unchanged; the study system has its own intended-purpose statement", and re-base RDR-19.
- Rewrite REQ-STU-004, REQ-SEC-001, REQ-MDR-001/003/004 and REQ-CON-004.
- Amend REQ-SCH-011 to slot-derived tokens and per-slot submission uniqueness.
- Decide REQ-ELG-002: if the protocol has an eligibility cut-off, exactly one mechanical-sum module reachable only from the eligibility-review view, replacing "no scoring function".
- Fix REQ-OPS-004 to the Node 27 path.
- Harmonise all gate references to the plan's G0–G7.
- Add a setup script that installs Node 26/27 and PostgreSQL 18, so tests run without Docker.

### Human actions at G0
- Klara's maintainer and stack statement.
- COI, IP and licence, and the contracting chain (LOU).
- The controller for each application.
- The hosting provider.
- The 46elks DPA and inbound-retention terms.
- Ownership of the domain and the 46elks number.
- Operator and deputy rota, including summers.
- The sponsor's MDR memo before G2.

## 5. What would make us revisit
- Klara's named maintainer states, by 2027-01-31, that they will only maintain Python: switch to the Django variant. Go-only: switch to a Go core with the same database contract.
- The controller mandates REDCap or region-hosted infrastructure: re-plan around REDCap staff-side, or around region hosting.
- The sponsor's memo or Läkemedelsverket finds the intervention is MDSW (RC-27): stop, then re-baseline as an Art. 82 investigation under IEC 62304 and ISO 14971.
- By 2027-02-28, the dispatcher race, crash-after-accept and DST tests, or the privilege catalog tests, are not green: cut scope and escalate.
- By 2027-03-31, the golden path is not green on staging: re-plan pilot scope.
- The pilot shows more than 2 system-caused missed windows per 100 sends, or any send after withdrawal: block the G4 freeze.
- The thin layer starts duplicating more than about 5 database invariants: pick one layer.
- Node 27 does not reach LTS as scheduled: stay on Node 26 and plan a dated window.
- A managed EU DBaaS proves to support the full role model: move operations to it.
- The owner cannot commit about 0.8 FTE from January to June 2027: re-plan.
- 46elks offers an idempotency key, or a second provider is adopted: simplify reconciliation.
