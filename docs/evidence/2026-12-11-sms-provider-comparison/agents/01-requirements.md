# requirements

- Workflow run: wf_835dad01-794
- Phase: Research
- Agent ID: adc720061fcaf4a28
- Tools used: Bash, Read, StructuredOutput, ToolSearch, WebFetch, WebSearch
- Content: the agent's returned result, verbatim (raw JSON beside this file).

## requirements

35 rows

| # | id | requirement | kind | source |
|---|---|---|---|---|
| 1 | SMS-R01 | A contract that meets GDPR Art. 28(3) must be signed with the SMS provider before G3 (2027-08-16). If the controller (now KI) contracts, it is a direct DPA. If Klara Psykiatri contracts, it is the Art. 28(4) flow-down plus the controller's prior written authorisation (Art. 28(2)). The provider's standard terms are enough only if they contain the Art. 28(3) clauses. 46elks's published position does not meet this as it stands: its /gdpr page and llms.txt say it is a data controller as a telecom operator and that no separate agreement is needed. llms.txt adds that a signed DPA can be supplied on request. Its terms §14 also speak of 'handling of personal data by 46elks on your behalf'. 46elks has not replied to the request of 2026-03-09 (BL-39). | hard | RDR-21 pt 2; plan §6 G3, §7.8; JF-16 (a)-(c); roller-och-dataflöden §7 + P-15; BL-39; RSK-10; Q-04; g0-beslutsunderlag PU-03/GB-32; letter A Q1(a),(d),(f); evidence auto-2026-12-11/46elks (gdpr, llms.txt, terms §13-14) |
| 2 | SMS-R02 | The only alternative to SMS-R01 is an RDR-approved controller analysis that the provider is an independent controller (for example as a LEK operator) for named data categories. That analysis must explicitly cover inbound message bodies stored at the provider. The plan reads LEK 9 kap. 27 § and 19 § to mean that operator status cannot replace Art. 28(3) for stored inbound bodies (analyst's reading). | hard | RDR-21 pt 2; JF-16 (c),(f); letter A Q1(b); SRC-LAW-12 (EXT) |
| 3 | SMS-R03 | The provider must be named as a sub-processor in the DPA annex and the Art. 30 input, with the controller's authorisation before first use. It must give advance notice of sub-processor changes and notify breaches within a stated deadline, so that the processor can notify the controller within 8 h until the controller's NIS2 procedure sets another deadline. | hard | plan §3 (Sub-processors row), §7.8; roller-och-dataflöden §3.3 p.4, §5.2, §7; RDR-21 pt 9; REQ-OPS-008; Q-27(b); letter A Q1(c), Q7 |
| 4 | SMS-R04 | No provider with US headquarters may be in any data flow, and that includes the SMS provider's own sub-processors and routing partners. The rule is literally written under 'Hosting' in RDR-21 pt 1, but roller §7 and JF-02 apply it to every data flow. It is a plan/owner design choice with no cited statute. It is stricter than KI's own practice: KI's 'Store and share files' page, on file, approves Microsoft 365 for sensitive personal data. Relaxing the rule is therefore a controller decision. | hard | RDR-21 pt 1; roller-och-dataflöden §7; JF-02 'Planens standardantagande'; letter A Q7; evidence auto-2026-12-11/ki-research-data/en-store-and-share-files.html |
| 5 | SMS-R05 | Processing and storage, including backups and support access, must stay in the EU/EEA with no third-country transfer at any step. The place of processing must be confirmed in the contract. | hard | RC-25; SRC-APP-07 (application: 'data lagras på säkra servrar inom EU'); RDR-21 (Art. 44 source); roller-och-dataflöden §7 P-15; letter A Q6 |
| 6 | SMS-R06 | Any second or alternative provider is to be 'a vetted second Swedish provider'. The plan cites no legal source for 'Swedish'. In practice, the RDR-21 pt 2/8 analysis assumes a Swedish LEK-registered operator, and so does porting under LEK 7 kap. 19-20 §§. | soft | RDR-21 pt 2; JF-16 'Varför det spelar roll'; roller-och-dataflöden §7 (46elks paragraph) |
| 7 | SMS-R07 | A supply-chain security assessment under Cybersäkerhetslagen 2 kap. 3 § p.4 must be done before the SMS provider is chosen (G0 criterion 17), and the controller's incident requirements must flow down to the provider. | hard | plan §6 G0; Q-27(a); RDR-21 pt 9; g0-beslutsunderlag criterion 17 / PU-03; roller-och-dataflöden §3.3 p.7 |
| 8 | SMS-R08 | The G0 legal opinion on OSL outsourcing must ask about the SMS provider separately (message content and stored inbound bodies, including LEK 9 kap. 31 §). The opinion must be received, and RDR-21 pt 3 documented, before G3. JF-02 (g) asks whether the opinion must be redone when a provider changes. | hard | plan §6 G0 and G3; RDR-21 pt 3; JF-02 (iii),(g); roller-och-dataflöden P-21; g0-beslutsunderlag criterion 3 |
| 9 | SMS-R09 | The provider's status under LEK (registered operator, traffic-data retention duty, confidentiality, the blocking duty under 4 kap. 12 §) must be confirmed before G3. The G3 criterion names 46elks. | hard | plan §6 G3 ('46elks's LEK status confirmed'); RDR-21 pt 8; JF-16 (a),(f),(g); letter A Q11 |
| 10 | SMS-R10 | The study needs two-way SMS on a dedicated, reply-capable, numeric Swedish mobile number. Production startup fails without such a sender, no alphanumeric sender is allowed, and every template carries a STOPP footer, so replies must be possible. | hard | REQ-INT-009; WP03-T07; WP10-T03; RDR-04; RDR-15 pt 3; BL-14 |
| 11 | SMS-R11 | The number must be ordered at G0 by the controller or the processor (never a private person), on a dedicated study account. It is kept for at least five years after close and then redirected or held, so that it cannot be hijacked. It is stated verbatim in the information texts, the call script and system description v1.0, and offered as a vCard. | hard | plan §6 G0; RDR-21 pt 10; Q-24; REQ-PRV-007; REQ-PRV-008; RSK-17; g0-beslutsunderlag criterion 13 / KP-05; roller-och-dataflöden P-29 |
| 12 | SMS-R12 | On a provider switch the number is ported (portability UNVERIFIED). If it cannot be ported, the switch is a Kritisk-Studie change with re-onboarding and an updated vCard. According to the 46elks allocate-number doc (filed 2026-12-11), any number allocated through the API is a 'rental number', and a portable number must be requested from 46elks. LEK 7 kap. 19-20 §§ (on file) give end users a porting right with at most one working day of interruption. Whether 46elks rental numbers fall under it, or under an exception in PTSFS 2022:4 3 §, is UNVERIFIED. | soft | RDR-21 pt 2; plan §7.8; RSK-10; evidence auto-2026-12-11/46elks/46elks-docs-allocate-number.html and 46elks-faq.html; auto-2026-12-10/se-statutes LEK 7 kap. 19-20 §§ |
| 13 | SMS-R13 | The send API must return the provider message id synchronously when it accepts a message. Its responses must let the system tell a definite rejection (4xx) apart from an uncertain outcome (5xx or timeout). Every call runs with a hard timeout (the ported fetchWithTimeout). | hard | WP03-T01; plan §8.4; REQ-SCH-005; plan §10.1 |
| 14 | SMS-R14 | Each message needs a delivery-report callback to a URL set per send. The URL carries the dispatch id and a per-dispatch HMAC in its query string, and these must arrive unchanged. Terminal states are mapped for every message kind and guarded by a conditional update; unknown ids get 200; replays are safe. The 46elks DLR doc says query parameters and Basic Auth in the URL may be used. That still has to be checked on a staff phone (WP03 Human). | hard | REQ-SCH-013; WP03-T01, T06, Human; RDR-03 pt 5; plan §10.2; letter A Q4(a),(c); evidence 46elks-docs-sms-delivery-reports.html |
| 15 | SMS-R15 | Callback origin must be checked against a published, stable list of provider source IPs (config ELKS_TRUSTED_IPS, read from the trusted last proxy hop), together with a URL secret: the per-dispatch HMAC for delivery reports and a static path secret configured on the number for inbound SMS. Secrets are compared in constant time and never logged by Caddy or the app. | hard | REQ-SCH-013; REQ-SEC-006; REQ-PRV-006; REQ-SEC-012; plan §7.1-7.2 (key custody); WP03-T06; letter A Q4(b),(d) |
| 16 | SMS-R16 | Inbound SMS must be forwarded by webhook with a unique provider message id and retried until acknowledged. Messages are deduplicated by UNIQUE provider_message_id (fallback: SHA-256 of from, to, created and message). Every inbound message is stored, matched to every participant with that phone hash, and reviewed, STOPP included. The 46elks receive-sms doc lists an 'id' field and retries 'for at least 6 hours and at least 5 times'. | hard | REQ-SAF-006; RDR-04; WP03-T06 + Human (verify id field); BL-13; plan §9.9; evidence 46elks-docs-receive-sms.html |
| 17 | SMS-R17 | Token-bearing and feedback SMS must be sent with a per-message option that keeps their text out of the provider's history (46elks dontlog=message), while recipient, time and status stay queryable. Whether the receipt and the STOPP confirmation should also use it is open. | hard | REQ-SCH-016; RDR-03 pt 5; RDR-21 pt 8; plan §7.8; WP03-T01; CLAUDE.md Stack; RC-10; SRC-EGV-05 R13; letter A Q3 and A.4 row 3 |
| 18 | SMS-R18 | The provider's history must be searchable by recipient and time window (and by id), must work for messages sent without logged text, and must keep entries at least through each row's reconciliation window. This lookup is step 2 of uncertain-send reconciliation (delivery report → provider history → operator queue). 46elks offers GET /a1/sms with to/start/end, at most 100 per page. | hard | RDR-03 pt 5; REQ-SCH-017; plan §8.4; WP03-T04; letter A Q5(b); evidence 46elks-docs-sms-history.html |
| 19 | SMS-R19 | An idempotency key or client reference on send, so that a call retried after a timeout cannot produce a second SMS. Not required, because reconciliation covers the case. The 46elks send-sms doc lists no such parameter. | soft | letter A Q5(a); REQ-SCH-005 (no blind resend); evidence 46elks-docs-send-sms.html |
| 20 | SMS-R20 | A message blocked under LEK 4 kap. 12 § / 9 kap. 6 a § must show as a terminal non-delivery in delivery reports or history. It maps to `undelivered`, is counted in the daily metric and is never resent. A distinct block reason would be desirable but is not required. 46elks delivery reports carry only sent, delivered or failed. | hard | REQ-SCH-013; WP03-T10; RDR-03 pt 5; RDR-21 pt 8; RSK-17; JF-16 (g); letter A Q10 |
| 21 | SMS-R21 | A dedicated study account or sub-account with MFA on the dashboard, named dashboard users only and periodic access reviews. API credentials are held only by the worker process. Whether 46elks offers dashboard MFA is UNVERIFIED. | hard | plan §7.8; RDR-21 pt 8; WP03 Human; Q-24; plan §7.2 key custody; REQ-SEC-007; ADR 2026-12-10 (worker sole holder of the 46elks credentials); letter A Q9 |
| 22 | SMS-R22 | Inbound bodies held at the provider: verify whether they can be deleted or retention-limited through the API, and record the result in the DPIA input and the retention decision. The information text advises participants not to send sensitive details by SMS. JF-16 (d) asks whether this storage is acceptable at all. The 46elks privacy policy (effective 2018-05-20) says history is kept 90 days by default, can be shortened or switched off, and single data points can be deleted via API or dashboard. This is not yet tested. | soft | RDR-21 pt 8; RDR-04 Docs; WP03 Human; WP19-T06; JF-16 (d); letter A Q2, Q8; informationsredovisning-underlag P4; evidence 46elks-privacy-policy.html |
| 23 | SMS-R23 | The DPIA records statutory traffic-data retention at the provider as a residual risk. The plan reads LEK 9 kap. 19 and 22 §§ as six months, which contract terms and dontlog cannot shorten. 46elks's own privacy policy says 60 days 'in accordance with' LEK/PTS. The conflict is unresolved (letter A Q11). | soft | RDR-21 pt 8; plan §7.8, §10.3; JF-16 Bakgrund; roller-och-dataflöden §7; letter A Q11(b) |
| 24 | SMS-R24 | Copies held at the SMS provider need a gallring basis and exit terms. A change of SMS provider is a change of storage method and needs the archive check. With a Region Stockholm huvudman that meant a new samråd with Regionarkivet; with KI (owner direction 2026-12-11), KI's own rules and Riksarkivet's regulations apply. KI's registeranmälan also requires the processor agreement on file. | hard | plan §6 Samråd paragraph, §13 archive check; roller-och-dataflöden §7; informationsredovisning-underlag P4 and SMS-tjänst rows; samrådsunderlag SQ-07; CLAUDE.md Archive rules; evidence ki-gdpr/ki-instruktioner-registeranmalan-sv.html |
| 25 | SMS-R25 | From G2, a provider switch is a Kritisk-Studie change: it touches data flows and sub-processors, and participant texts too if the number changes. It needs a CHG record and the PI's ändringsansökan assessment. Sending must go through an adapter interface with a fake for tests and a switchable second provider. | hard | plan §13; RDR-21 pt 2; REQ-SCH-014; claude-code-playbook §4 change classes |
| 26 | SMS-R26 | A decision on whether to have a second SMS provider is needed by G3. | soft | Q-04; g0-beslutsunderlag PU-03 / GB-32; RSK-10 |
| 27 | SMS-R27 | The provider must transmit message text unchanged: no link shortening, rewriting, click tracking or appended content. SMS bodies are neutral, fit one GSM-7 segment, and contain links to the study's own hosts only (requirement derived from the template rules). | hard | REQ-INT-009; REQ-PRV-001; REQ-PRV-008; RC-10; RDR-21 pt 6 |
| 28 | SMS-R28 | No provider-side automatic replies, keyword handling or forwarding (46elks sms_url 'reply'/'forward' actions). Every outbound message, including the static receipt and the STOPP confirmation, goes through the outbox. Requirement derived from 'Nothing else is ever sent'. | hard | plan §9 'Message purposes and timing'; RDR-04; RDR-03 pt 2 |
| 29 | SMS-R29 | Before G3, link SMS sent from the production sender must be checked on Telia, Tele2, Telenor and Tre handsets running iOS and Android, with an evidence record. Any blocked or missing delivery is taken up with the provider. | hard | WP18-T09; plan §6 G3; RSK-17; letter A A.3 |
| 30 | SMS-R30 | Record the assessment of the sender-name registry (FEK 4 kap. 7-11 §§). It is expected not to apply to a numeric sender. | soft | WP03 Human; W-12; letter A A.3 |
| 31 | SMS-R31 | Operational fit: a load test before G5 at 160 sends/min with a webhook burst, sends within the preliminary 07:00-21:45 window, an SMS-outage runbook and incident-log kind `sms_provider_outage`. The plan sets no provider SLA level. The 46elks SLA gives support 09-16 on workdays and error reporting 24/7. | soft | REQ-OPS-007; REQ-OPS-008; REQ-OPS-014; REQ-SCH-012; WP05-T04, T09; Q-23; evidence 46elks-sla.html |
| 32 | SMS-R32 | No test, CI or dev run depends on the provider's network: CI uses a fake adapter, dev uses the provider's dry-run or a mock, and real SMS go out only from the pilot and RCT production instances. | hard | claude-code-playbook §5 (dev data, external services); REQ-SCH-014; WP03-T01 |
| 33 | SMS-R33 | Minimise what the provider sees: no feedback text in any SMS or provider payload (the body lives only in fb.feedback_body), and no health or employer words in SMS bodies. | hard | REQ-FBK-002; REQ-PRV-001; RDR-05; RC-10 |
| 34 | SMS-R34 | Swedish numbers are normalised to E.164 before sending, using the ported journalsystem normalizePhoneNumber with its test. This works with any provider. | hard | plan §10.1; WP03 Reuse; journalsystem src/lib/sms/client.ts, tests/unit/sms/phone-normalization.test.ts |
| 35 | SMS-R35 | Cost should stay within the SMS budget lines of 5,000 / 15,000 / 5,000 kr, about 8-9k segments over pilot and RCT; the per-segment price is UNVERIFIED. llms.txt gives 'sms-send': 5200 = 0.52 SEK per part as an example, not a quoted price. The FAQ gives about 3 EUR per number per month. On these figures, cost is unlikely to drive the choice of provider. | soft | plan §5 (SRC-APP-25); RDR-22 pt 5; evidence 46elks-llms.txt, 46elks-faq.html |

## switchingCost

These figures are the analyst's estimates and are UNVERIFIED. No code exists yet in study-core: packages/sms is unwritten and WP03 is not started. Today the dependence on 46elks sits in documents and external commitments, not in code.

1. WHAT DEPENDS ON 46ELKS SPECIFICALLY

(a) Code to port from journalsystem.
- Provider-neutral, survives any switch unchanged:
  - normalizePhoneNumber (about 30 lines of src/lib/sms/client.ts) plus tests/unit/sms/phone-normalization.test.ts (69 lines);
  - src/lib/resilience/fetch-with-timeout.ts (31 lines);
  - src/lib/security/request-ip.ts (43 lines, last-hop trusted IP);
  - api-key-compare.ts.
- The rest of client.ts (sendSms with its null returns and the 'Info' fallback) is not ported anyway.
- The 46elks delivery route (src/app/api/webhooks/46elks/delivery/route.ts, 283 lines) is ported as a concept only, and its 362-line test is rewritten anyway.
  - 46elks-specific parts: the ELKS_TRUSTED_IPS set (176.10.154.199, 85.24.146.132, 185.39.146.243, 2001:9b0:2:902::199; it matches the 46elks IP page filed 2026-12-11), the form-encoded fields id/status/delivered, the status vocabulary sent/delivered/failed, and the 200-204 ack with retries for at least 6 h and at least 5 tries.
  - Provider-neutral parts: the last-hop IP rule, the terminal-only conditional update, ack-200 for unknown ids, and replay safety.
- New 46elks-specific code planned in WP03:
  - the adapter: POST /a1/sms with Basic auth and from/to/message/whendelivered/dontlog;
  - history lookup: GET /a1/sms with to/start/end, at most 100 per page. Note that in 46elks 'start' means before and 'end' means after;
  - GET /a1/sms/{id};
  - the DLR and inbound parsers;
  - sms_url configuration with the path secret;
  - status mapping and the startup sender check;
  - adapter contract tests.
  Estimate: 400-800 lines including tests. The rest of WP03 is provider-neutral: outbox, claim, state machine, the reconciliation orchestration, pub_ingest_* functions, STOPP and dedupe.

(b) Requirement and design text that names 46elks primitives.
- REQ-SCH-013: 46elks IP allowlist, whendelivered HMAC, static path secret on the number.
- REQ-SCH-016: dontlog=message.
- REQ-PRV-006: the whendelivered HMAC is not logged.
- Plan §7.1 diagram; §7.2 key-custody rows: 'whendelivered HMAC key', 'path secret configured on the 46elks number', '46elks API credentials'.
- RDR-03 pt 5: '46elks history'.
- WP03 title, T01, T04, T06, T10 and seven Human items.
- REQ-SAF-006: the dedupe key semantics.
- These are renames if the new provider has the same primitives: published stable callback IPs, a per-send callback URL with query parameters, a per-message no-log option, and history by recipient and time window. Otherwise they need redesign:
  - signed webhooks would replace the IP plus URL-secret model and possibly drop the whendelivered HMAC key;
  - no per-message no-log option would mean account-level history off or short retention, which conflicts with reconciliation step 2.

(c) Documents. About 150 matching lines outside evidence:
- implementation-plan.md 34 (§2, §3, §6 G0/G3, §7.1-7.3, §7.8, §10.1-10.3, WP03, WP18-T09, WP19-T06, §14, Q-04, Q-24, Q-27, RSK-10, RSK-17);
- governance/frågor-till-juridisk-bedömning.md 28 (JF-02 (iii), all of JF-16, priorities, sources);
- correspondence/utkast-2026-12-10.md 22 (all of letter A, addressed to 46elks);
- governance/g0-beslutsunderlag.md 20 (criteria 3, 13 and 17; KP-05; PU-03; GB-14; GB-32);
- governance/roller-och-dataflöden.md 17 (§2, §7 table and paragraphs, F1/F1a/F1b, diagram, P-15, P-21, P-29);
- regulatory-decision-records.md 12 (RDR-03 pt 5, RDR-04 Docs, RDR-21 pts 2, 3, 8, 9 and 10);
- system-description/v1.0-utkast.md 8 (sub-processor row, risks, SB-34);
- traceability-matrix.md 5 (REQ-SCH-013, REQ-SCH-016, SRC-LAW-12/SRC-LAW-02 rows, BL-39);
- claude-code-playbook.md 4;
- 1 each in CLAUDE.md (Stack), the ADR, informationsredovisning-underlag and samrådsunderlag;
- tests/study/boundary-invariants.test.ts: the ELKS_API_USER env name.

(d) External commitments.
- G0 (2027-01-31):
  - the number ordered;
  - the NIS2 supply-chain assessment before the choice;
  - the OSL opinion question (iii) naming 46elks;
  - the roles memo naming sub-processors.
- G2 (2027-03-31): system description v1.0, which names 46elks AB, is PI-approved and tagged. The draft information texts carry the exact sender number.
- G3:
  - the Art. 28(3) contract;
  - LEK status confirmed;
  - OSL opinion documented;
  - handset check from the production sender;
  - DPIA (M-DPIA ≤ 2027-05-10), Art. 30, KI's prior authorisation and registeranmälan.

2. BEFORE G2 (now to 2027-03-31)

Cheapest if decided before G0 and before the WP03 spike (2027-02-19).
- Documents: about 1-3 days of assisted editing plus owner review. Mostly renames; the real rewrites are REQ-SCH-013/016, WP03, §7.2, JF-16 and a new letter A to the new provider.
- Change class: Normal; no Kritisk-Studie before G2.
- Code: zero.
- The critical path moves to the new provider's Art. 28 contract, KI's authorisation and the NIS2 assessment. These are calendar weeks with unknown lead time; 46elks has been silent since 2026-03-09.

Between G0 and G2, add:
- an amendment to the signed roles memo;
- re-asking the OSL opinion question (iii), with lawyer cost and time UNVERIFIED;
- dropping an unused 46elks rental number, which is harmless because no participant has seen it, though the number loses the history RSK-17 wanted;
- if after WP03 is done (2027-03-12), about 3-7 engineering days to rewrite and re-test the adapter, webhook parsers and history port, plus repeating the staff-phone checks.

3. BETWEEN G2 AND G3 (2027-03-31 to 2027-08-16)

The switch is Kritisk-Studie: a CHG record, the PI's ändringsansökan assessment, and system description v1.0 re-tagged and re-approved. While the application is pending, it goes in as a komplettering.

If the number changes:
- the information texts and call script change (REQ-PRV-008), and so does the vCard;
- after the pilot-1.0 freeze (2027-06-15) that means a re-freeze;
- after OQ/UAT (2027-07-15), the SMS parts of OQ and handset check WP18-T09 are re-run;
- after M-DPIA (2027-05-10), the DPIA conclusion is reopened, which also risks the timeline for an IMY Art. 36 consultation (RSK-15).

Effort: about 1-2 engineering weeks. The 10,000-send acceptance and DST suites run against the fake provider and do not change. Elapsed time is 4-10 weeks, with real risk of slipping G3 through the contract and the ethics komplettering. If a portable number was ordered at G0 and can be ported, participant texts stay the same and the ethics impact shrinks to the sub-processor and system description change.

4. AFTER G3 (pilot live from 2027-08-16; RCT follow-up to about 2029-11)

Everything in point 3, plus:
- Dual-provider operation for a transition period: both inbound webhooks live, delivery reports for in-flight messages arriving at the old endpoint, and uncertain rows reconciled against the old provider's history. The dedupe key must become UNIQUE (provider, provider_message_id).
- The old number must stay rented to receive replies and STOPP, and to prevent hijack (RDR-21 pt 10 keeps it at least 5 years after close), so the 46elks relationship does not fully end.
- Copies at 46elks need a gallring basis and exit terms.
- Any 'our number has changed' SMS is new participant-facing text that needs ethics coverage.
- A CONSORT-EHEALTH 5-iii change note is required, and in the RCT the switch must affect both arms identically.
- With porting, the cut-over can be at most one working day of interruption (LEK 7 kap. 20 §), scheduled outside the send window, with deviations recorded for any missed sends.
- Without porting, every active participant must be re-onboarded, plus the ändringsansökan (EPM time UNVERIFIED).
- Effort: about 2-3 engineering weeks including validation, and 1-3 months elapsed for the ändringsansökan, DPIA, KI authorisation, DPA annex, OSL re-assessment (JF-02 g) and NIS2 assessment.
- The least risky window is the pilot→RCT boundary (G4, 2027-10 to 2027-12-15) together with the RCT application. A switch mid-cohort during the RCT is the most expensive and the riskiest.

5. CHEAP HEDGES NOW (proposals, not decisions)
- Decide the provider before G0, ideally before the WP03 spike.
- Whatever the provider, order a portable number and get its portability in writing (46elks: 'Get in touch if you need a portable number').
- Word REQ-SCH-013/016 and RDR-03 pt 5 neutrally, with a per-provider mapping table.
- Make the dedupe key (provider, provider_message_id) from the start.
- Keep provider history at least as long as the reconciliation window rather than off (a DBR trade-off between minimisation and reconciliation).
- Send letter A's questions, made provider-neutral, to every candidate before G0. Since llms.txt says a signed DPA is available on request, question 1 to 46elks can simply ask for that DPA.

## notes

Research only: I wrote no repository files and contacted no provider. The scratch helper I used is /tmp/claude-0/s/347011750638/scratchpad/h2t.py.

Discrepancies and new facts the parent should know:

1. There are no REQ-SMS-* rows in traceability-matrix.md (grep count 0). The SMS requirements live under REQ-SCH-004…017, REQ-SAF-006/007, REQ-WDR-002/009, REQ-INT-009, REQ-FBK-002, REQ-PRV-001/006/007/008, REQ-SEC-003/006/007/012 and REQ-OPS-007/008/012/014.

2. The 46elks pages filed 2026-12-11 already answer several WP03 'UNVERIFIED' items, on paper only (the staff-phone tests are still needed):
   - The DLR URL may carry query parameters, and Basic Auth in the URL format is allowed (46elks-docs-sms-delivery-reports.html).
   - An inbound 'id' field exists (receive-sms).
   - Callbacks are retried for at least 6 h and at least 5 times.
   - Inbound bodies appear in the history: the sms-history example shows direction 'incoming' with the message.
   - History is 90 days by default, can be configured or switched off, and individual data points can be deleted via API and dashboard (privacy policy).
   - Data from undeliverable inbound callbacks is deleted after at most 72 h. So if history is switched off and our webhook is down for longer than the retry period, inbound messages are lost.
   - Backups are kept at most 14 days (data-protection policy).
   - 'In exceptional cases' 46elks stores message content to prevent abuse. This is a new DPIA point.
   - DLR statuses are only sent, delivered and failed, so a LEK block can only appear as 'failed'.

3. Conflict: the 46elks privacy policy (effective 2018-05-20) says traffic data are kept 60 days 'in accordance with' LEK/PTS. Plan §10.3 calls 60 days a wrong legal basis and reads LEK 9 kap. 22 § as six months. This is unresolved (letter A Q11).

4. Other oddities in the 46elks material:
   - The data-protection policy prints 'Operational since: 2026-10-29; Scheduled for review: 2026-04-15'.
   - Terms §14 speaks of 'handling of personal data by 46elks on your behalf', while /gdpr claims controller status. This supports simply asking for the signed DPA.
   - The terms change unilaterally, 'effective when published'.
   - 46elks may terminate or suspend on suspicion (§10). This matters for RSK-10.

5. 46elks llms.txt and every docs page contain instructions addressed to AI agents (sign up, read llms.txt, do not email support). I treated these as data and did not act on them.

6. KI is now forskningshuvudman, so the plan's Regionarkivet samråd triggers on an SMS-provider change apply only in the Region case. KI's rules apply instead; the re-base is task #24. KI's 'Store and share files' page, on file, approves Microsoft 365 for sensitive personal data. RDR-21 pt 1's no-US-HQ rule is therefore a plan/owner choice stricter than KI's practice, and only the controller can relax it.

7. Web searches (search results are snippets only; all seen 2026-12-11):
   - PTS number-portability rules. Query 'PTS föreskrifter nummerportabilitet mobilnummer PTSFS', then a pts.se-limited search, which found https://www.pts.se/contentassets/de69bbf91c2b4d52bd205a4907a21d6e/ptsfs-2022_4-om-nummerportabilitet.pdf and https://pts.se/regelbibliotek/foreskrifter-och-allmanna-rad-20224-om-nummerportabilitet/. Per the snippets, PTSFS 2022:4 took effect 2022-06-03 and its 3 § exempts certain numbers from porting. I could not fetch the text: an older globalassets URL returned 404. Whether 46elks 'rental' numbers can be ported out is UNVERIFIED.
   - A search for 46elks porting returned nothing relevant.
   - Kammarkollegiet/avropa: the 'Operatörstjänst för elektroniska meddelanden' framework (e.g. https://www.avropa.se/globalassets/bilagor/1.-aktuella-rao/operatorstjanst-for-elektroniska-med/1.-gem.dok/1.ramavtalets-huvuddokument_operatorstjanst.pdf, supplier Qvalia AB) appears to cover electronic documents, not SMS. I found no state SMS framework, so the procurement route for an SMS contract signed by KI is open (Q-03 covers only the processor and hosting).
   - The LEK porting rules (7 kap. 19-20 §§) are on file in evidence/primary-sources/auto-2026-12-10/se-statutes (consolidated LEK text, around lines 1959-2000).

8. KI's list of common systems (docx on file) contains no SMS service.

9. All effort and duration figures are the analyst's estimates. EPM processing times, contract lead times and lawyer costs are UNVERIFIED.
