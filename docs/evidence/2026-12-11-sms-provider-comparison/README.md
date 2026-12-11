# SMS provider comparison, 2026-12-11

The owner asked whether the project should move from 46elks to another SMS provider. Workflow run `wf_835dad01-794` looked at three things: the plan's requirements on the provider, with the cost of switching; a scan of EU SMS providers; and existing KI or state agreements. An adversarial assessment then weighed the two options. This is analysis only: no plan document was changed and no provider was contacted.

Sources: the 46elks pages are in `../primary-sources/auto-2026-12-11/46elks/`. The KI SMS Connect documents, KI's procurement pages and the PTS pages are in `../primary-sources/auto-2026-12-11/sms-procurement/`. Facts about the other providers rest on search snippets, as marked in the table.

## Recommendation

Don't switch now. Stay with 46elks on one condition, which is the fact that decides it. Before the study number is ordered at G0 (2027-01-31), 46elks must give a contract that can be signed and meets Art. 28(3). It must cover the data 46elks keeps for the study's account, on a dedicated study account or sub-account. It can be signed by KI directly, or by Klara Psykiatri with the Art. 28(4) flow-down. A split-role contract is enough:
- 46elks stays an independent controller for LEK traffic data;
- 46elks is processor for the account history, stored inbound message bodies, undelivered-callback data, hot logs, backups and any content kept "to prevent abuse".

This is a realistic request. 46elks's own llms.txt says a signed DPA is available on request [fetched]. Its privacy policy says it keeps the 90-day history "for you" [fetched], and terms §14 speaks of handling "on your behalf" [fetched]. Both read as processing on the customer's behalf.
- If 46elks provides that contract: stay.
- If it refuses, or has not answered by G0: switch before the WP03 spike (2027-02-19). At that point a switch costs about 1-3 days of document edits and no code.

Why not switch now:
1. A switch fixes the paperwork but not the underlying risk. The participants' own mobile operators carry every SMS and keep traffic data under LEK whichever gateway is used. The stored-inbound-body question comes back with any two-way provider.
2. On the hard technical requirements, every alternative is less proven than 46elks. 46elks's filed documentation shows the primitives for R13-R18 on paper:
   - message id returned at send;
   - a delivery-report URL per send that carries query parameters;
   - a published callback IP list;
   - an inbound id with retries for at least 6 h and at least 5 times;
   - `dontlog=message`;
   - history searchable by recipient and time.
   No alternative was found to offer a per-message no-log option (R17, hard).
3. The main argument for switching, that 46elks has been silent since 2026-03-09, is weak. That request exists only as a dated draft in Egenvård's repo, and whether it was ever sent is unverified (K-04, utkast-2026-12-10.md). It was also written for Egenvård, not this study, and letter A has not been sent.
4. Cost does not decide anything. About 8-9k segments at 0.52 vs 0.41 SEK is roughly 1 kSEK over the whole project.

Why not stay unconditionally. As things stand, 46elks fails three hard requirements, all on contract terms:
- R01: its public stance is "data controller, no separate agreement needed".
- R03: it publishes no sub-processor list and gives no breach-notice deadline.
- R05: EU/Swedish location appears only in a policy, and 46elks can change its terms unilaterally.

It also has no ISO certification on record, its owners are unknown, and terms §10 lets it suspend service on suspicion. One signed contract fixes R01, R03 and R05. Nothing else fixes them.

If the condition fails, the fallback order is:
(a) KI's own SMS Teknik arrangement (SMS Connect, KI customer no. 8337). It is the only existing KI agreement, and KI offers it for "study participants" [fetched]. Use it only if KI and SMS Teknik confirm all of the following:
   - a PUB-avtal exists;
   - API use from the processor's server is allowed;
   - a dedicated number can route replies to a URL;
   - processing stays EU-only (snippets mention UK sub-processors);
   - the API offers equivalents for R14-R18.
   SMS Teknik also has a 2024 data exposure (snippets) that the supply-chain assessment under R07 must weigh.
(b) Otherwise, a processor-DPA provider with EU-only hosting: GatewayAPI's EU setup, iP.1, LEKAB or CM.com. All of them are unverified on R04, R05 and R13-R18, and GatewayAPI and CM.com are not Swedish (R06, soft).

Excluded on the evidence seen:
- Sinch: its DPA makes it an independent controller for SMS, and AWS and Google are in its chain.
- LINK Mobility: AWS and Microsoft are in its sub-processor lists.
- Telia: controller stance, and AWS appears in its Norwegian SMS platform.
- Bird: processing in the US.
- Infobip: UK contracting entity and exceptional non-EU access.
- Tele2: sells only wholesale SMS.

One override to check in parallel. If KI itself must sign the SMS contract, KI's rule that its own agreements come first may point to SMS Teknik whatever is decided above. Then the deciding fact becomes SMS Teknik's fit. The cleanest way to avoid this is for Klara Psykiatri to contract 46elks as its sub-processor, with KI's prior authorisation. Only KI can say whether that is acceptable.

On R26 (a second provider), the proportionate answer for a 180-participant study is: no live second provider. Keep the adapter, the fake, and one fallback vetted on paper.

## Comparison

Legend: ✓ = shown in a primary page fetched and on file; (✓) = a search-snippet or self-claim, not checked against primary text; ✗ = fails or conflicts on the evidence seen; ? = no evidence. [F] = fetched; [S] = snippet, seen 2026-12-11. The R-numbers are the plan's requirement ids.

| Provider | R01/R02 Art. 28 contract (hard) | R03 sub-processor list, notice, breach deadline (hard) | R04 no US company in chain (hard) | R05 EU-only, written in contract (hard) | R09 LEK status (hard) | R10/R11 own two-way Swedish number (hard) | R13-R16 API: sync id, DLR URL per send, IP list, inbound id + retries (hard) | R17 no-log per message (hard) | R18 history by recipient and time (hard) | R21 sub-account / MFA (hard) | R06 Swedish (soft) | R12 portable number (soft) | KI or state agreement | Security evidence for R07 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 46elks | ✗ as published: "controller, no separate agreement" [F]. ? signed DPA "on request" (llms.txt) [F]. Terms §14 "on your behalf" [F] | ✗ no list, no deadline; says it runs its own servers [F] | (✓) own servers in Sweden, direct interconnect, not a reseller [F, self-claim]; owners ? | ✗ only in policy, changeable; (✓) Swedish servers, EU storage [F] | ✓ "registered since 2012" + on PTS sändlista [F]; 60 d vs 6 months unresolved | ✓ rental numbers, sms_url [F] | ✓ on paper [F]: id in send response, whendelivered with query params, IP page, inbound id, retries ≥6 h / ≥5. Staff-phone test pending | ✓ dontlog=message [F] | ✓ GET /a1/sms to/start/end, 100 per page [F] | ✓ sub-accounts [F]; MFA ? | ✓ | ? rental by default; portable "get in touch" [F] | ✗ none found | No ISO found; SLA [F]; terms change unilaterally; may suspend on suspicion (§10) |
| SMS Teknik (KI's supplier) | (✓) says it is processor [S]; KI main account 8337 [F]; PUB-avtal ? | ? list in customer portal; UK suppliers under SCCs [S] | ? hosting and failover routes unknown | ✗? UK sub-processors [S] conflict with literal R05 | ? not on sändlista [F] (absence proves nothing) | (✓) own virtual number add-on routes replies to a URL [F]; ✗ default reply module (random pool number, one reply within 48 h) [F] | ? HTTP/S, SMPP, JSON API [S]; 9 DLR statuses [F]; rest ? | ? none found | ? (UI history 1 month [F]); API ? | (✓) sub-accounts under KI [F]; MFA ? | ✓ | ? | (✓) KI offers it "such as study participants" [F]; procurement basis and term ? | ISO 27001/9001 claim [S]; 2024-08-19 production DB copy exposed, incl. messages and encrypted API credentials [S] |
| GatewayAPI (EU setup) | (✓) processor DPA [S] | (✓) appendix exists; names ? | (✓) EU setup only (Hetzner DE); ✗ standard setup (Google) [S] | (✓) EU setup [S] | ? Danish; not on list | (✓) SE number EUR 20/month, free inbound [S] | ? | ? | ? | ? | ✗ DK | ? | ✗ | ISAE 3402 Type II [S] |
| CM.com | (✓) processor [S] | (✓) lists published [S] | ? Cloudflare optional (2024) [S] | (✓) own DC in NL (third party) [S] | ? | (✓) long number, two-way [S] | ? | ? (retention ≥7 d, maybe not SMS) [S] | ? | ? | ✗ NL | ? | ✗ | ISO 27001 + 27701 [S] |
| LEKAB | ? "GDPR compliant" only [S] | ? | (✓) Swedish DCs [S] | (✓) [S] | ? | (✓) two-way, webhooks [S] | ? (callback doc exists) [S] | ? | ? | ? | ✓ | ? | ✗ for KI (VGR framework only) | ISO 27001 claim [S] |
| iP.1 | (✓) processor DPA 2021 [S] | ? unnamed "EU cloud" | ? website on Azure | (✓) EU cloud [S] | ? | ? | ? | ? | ? | (✓) sub-accounts [S] | ✓ | ? | ✗ | none found |
| Generic Mobile Systems | ? | ? | ? | ? | ✓ sändlista [F] | (✓) products listed [S] | ? | ? | ? | ? | ✓ | ? | ✗ Inera call-off; KI not an Inera owner | ? |
| TellusTalk | (✓) PUB as processor [S], but says operators are controllers | ? | ? | ? cites SCC 2021/915 [S] | ? | ? | ? | ? | ? | ? | ✓ | ? | ✗ | none found |
| LINK Mobility | (✓) processor DPA, 3-month notice [S] | (✓) [S] | ✗ AWS/Microsoft in lists [S]; US PE shareholder | (✓) EU/EEA [S] | ? | (✓) varies by market [S] | ? | ✗ none found [S] | ? | ? | ✗ NO parent | ? | ✗ | ISO only for the Polish unit [S] |
| Sinch | ✗ independent controller for SMS transmission (DPA v8) [S] | (✓) list, 30-day notice [S] | ✗ AWS, Google [S] | ? | ✓ sändlista [F] | ? Swedish inbound unconfirmed | (✓) webhooks [S] | ✗ none found | ? | ? | ✓ | ? | ✗ | ISO 27001 [S] |
| Infobip | (✓) processor [S] | (✓) table [S] | ? US minority investor | ✗ UK entity; exceptional non-EU access [S] | ✓ (Infobip Limited UK) [F] | (✓) [S] | ? | ? | ? | ? | ✗ | ? | ✗ | ISO expiring 2026-06-28 [S] |
| Telia Bulk Messaging | ✗/? controller for communication data [S] | (✓) Norwegian doc: LINK, IMImobile, AWS [S] | ✗ if the Norwegian setup applies [S] | ? | ✓ [F] | (✓) REST callback for inbound + DLR [S] | (✓) partly [S] | ? | ? | ? | ✓ | ? | ? state telecom framework covers SMS only as M2M add-on [S] | ? |
| Bird | (✓) processor [S] | (✓) [S] | ✗ US affiliates, Anthropic USA [S] | ✗ USA/UK [S] | ? | ? | ? | ? | ? | ? | ✗ | ? | ✗ | ? |
| Tele2 / Telenor / Cellsynt / seven.io | Not viable or no data: Tele2 sells only wholesale A2P [S]; Telenor SMS Pro spec dates from 2022 and its status is unknown [S]; Cellsynt and seven have almost no public material. | | | | | | | | | | | | | |

Requirements that do not separate the providers:
- R07 (NIS2 supply-chain assessment) and R08 (OSL opinion) are needed for any provider.
- R20 is met by 46elks's "failed" status. For the others it is ?.
- R24, R25, R27-R29 and R32-R34 sit in our own code and process, or any provider can meet them.
- R19 (idempotency key, soft) has no candidate verified, 46elks included.

Net position:
- 46elks fails R01, R03 and R05. All three depend on one contract.
- 46elks passes, at least on paper, R09, R10/R11 and R13-R18. R04 is a self-claim; MFA (R21) is unknown.
- SMS Teknik is unknown on about eight hard requirements and probably fails R05 as literally written.
- Every other alternative is mostly ? on R13-R18.

## What switching would and would not change

WHAT A SWITCH WOULD CHANGE
- The contract paperwork. Most aggregators publish a standard Art. 28 processor DPA: LINK, GatewayAPI, CM.com, iP.1, TellusTalk, Infobip and Bird (all snippets). R01 is then met on signature, and R03 is easier because they publish sub-processor lists and notice periods (LINK 3 months, Sinch 30 days).
- With SMS Teknik through KI: a KI-level contract may already exist. That would fit KI's "own agreements first" rule and give one counterparty KI already knows. That helps the registeranmälan (R24), if a PUB-avtal exists.
- It removes 46elks-specific risks: unilateral changes to terms, suspension on suspicion, no certification on record, and unknown owners.

WHAT A SWITCH WOULD NOT CHANGE
- Traffic data held by LEK operators. Every SMS passes through the participant's own mobile operator (Telia, Tele2, Telenor or Tre). Under the plan's reading of LEK 9 kap. 19 and 22 §§ ("meddelandehantering via mobil nätanslutningspunkt", six months), that operator keeps traffic data whichever gateway is used. The R23 residual risk stays. A gateway that is not an operator removes one copy, not the risk. This is the analyst's reading, and whether 9 kap. 19 § reaches a gateway like 46elks is open.
- The controller-or-processor dispute itself. Sinch (independent-controller exclusion for SMS), Telia (controller for communication data) and TellusTalk ("operators are controllers") take the same line as 46elks. Moving to another operator does not avoid it. Moving to an aggregator that is not an operator avoids it, but loses statutory LEK confidentiality (9 kap. 31 §, backed by criminal sanction under brottsbalken per the LEK text on file). That confidentiality is a point in 46elks's favour in the OSL outsourcing opinion (R08).
- What a DPA adds over operator status. LEK already restricts what the operator may do with message content (9 kap. 27 §) and imposes confidentiality (31 §). It requires no storage of content: 19 § covers only 31 § first paragraph points 1 and 3. A DPA adds documented instructions for the stored content, a sub-processor list with notice and KI's authorisation, a breach-notice deadline to the customer (LEK breach duties run to PTS and the subscriber, not to KI), deletion at the end, assistance and audit rights, and an EU location that cannot be changed unilaterally. These matter for the stored history and inbound bodies. They do not change transmission or the statutory retention of traffic data.
- Stored inbound bodies. Every two-way provider holds inbound text at least for a short time, so R22 and JF-16(d) have to be asked again of any provider.
- The G3 critical path. The Art. 28 signature, KI's prior authorisation, the NIS2 supply-chain assessment (R07), OSL question (iii) (R08), the DPIA and the handset tests (R29) are all still needed, and their lead times are unknown for every provider. A new provider adds a counterparty whose answers are entirely unverified.
- Cost. At about 8-9k segments the difference is roughly 1 kSEK over the project.

WHAT WOULD BE LOST
- The only candidate whose fetched documentation shows every primitive the design relies on for R13-R18. R17 is the hard one: no alternative was found with a no-log option per message. Without it, the plan falls back to short retention for the whole account. That conflicts with R18 (step 2 of reconciliation) and forces a redesign of REQ-SCH-016/017 and RDR-03 pt 5.
- The simplest R04/R05 story. 46elks shows the fewest sub-processors on public record: its own servers in Sweden and direct interconnect. This is a self-claim and must be confirmed in the contract.
- Team experience. The journalsystem/Egenvård 46elks delivery route (283 lines plus a 362-line test), the IP allowlist pattern and the webhook handling are known. These are concepts more than code, because study-core has no SMS code yet.
- Klara's existing 46elks account. It is worth less than it looks, because the plan (Q-24) requires a dedicated study account anyway. A sub-account under it is convenient but not essential, and who owns the journalsystem account is unverified.
- Document work. About 150 lines name 46elks, and letter A is addressed to 46elks. Both are cheap to change before G0.

WHAT A SWITCH COULD ADD
- SMS Teknik: the 2024 production-database exposure (messages and encrypted API credentials, per snippets) and UK sub-processors.
- US-parent clouds in the chains of Sinch, LINK, GatewayAPI's standard setup and Telia.
- Non-Swedish providers (GatewayAPI, CM.com, LINK, Infobip, Bird) weaken R06 and complicate LEK status (R09) and porting (R12).

## Questions that decide it

Before anything else, check internally K-04 and K-05: was the 2026-03-09 request ever sent, by whom, and did any reply arrive? Then send these questions in the week of 2026-12-14, because the Swedish holidays shorten the time left before G0. A human must send them; I contacted no one.

TO 46ELKS (rewrite letter A Q1 as a direct request):
1. Please send the signed DPA that your llms.txt mentions. Will you sign it for a dedicated study sub-account, either with Karolinska Institutet as controller or with Klara Psykiatri AB as processor (Art. 28(4))?
2. Does that DPA cover all of the following?
   - the 90-day history, stored inbound messages, undelivered-callback data, hot logs and backups, and the content you keep "in exceptional cases" to prevent abuse;
   - processing only in Sweden/EU as a contract term;
   - your sub-processors (or "none"), with advance notice of changes;
   - a breach-notice deadline to the customer, in hours;
   - deletion at the end of the contract;
   - no unilateral change to these terms?
   A split role is acceptable: operator-controller for LEK traffic data, processor for the rest.
3. Which data do you keep as an operator, and for how long: 60 days, or six months under 9 kap. 22 §?
4. Can you allocate a portable number from the start and confirm in writing that it can be ported out (LEK 7 kap. 19-20 §§)?
5. Does the dashboard support MFA? Can single inbound messages be deleted through the API?

TO KI (procurement, inkopupphandling@ki.se; data protection / DPO):
1. Must KI itself sign the SMS contract? Or may Klara Psykiatri contract the SMS provider as its sub-processor, with KI's prior written authorisation? If KI signs, does the rule that KI's own agreements come first require SMS Teknik, or an avsteg?
2. Is SMS Connect / SMS Teknik (customer no. 8337) a KI agreement with a PUB-avtal? Does it allow API (SMS Gateway) use from an external processor's server on a KI sub-account, with a dedicated virtual number that routes replies to a URL?
3. Will KI's data protection officer accept a split-role contract with a LEK operator? Does KI accept UK sub-processors under the adequacy decision? The plan's R05 says no third-country step at all, and that rule binds SMS Teknik, Infobip and others.

TO SMS TEKNIK (only if KI answers yes to question 2):
- Is there a per-message option to keep message text out of history?
- Can the API search history by recipient and time?
- Can each send carry its own callback URL that keeps our query string unchanged?
- Are the callback source IPs published?
- Do inbound webhooks carry a unique id, and are they retried?
- Is the message id returned synchronously at send?
- Where is data hosted, and who are the current sub-processors (is any in the UK)? Which routes does failover use?
- What changed after the 2024-08-19 exposure?
- Is SMS Teknik a LEK operator?
- Can the number be ported?

## Cost and timing of a switch

All figures are the analyst's estimates from the switching-cost input and are UNVERIFIED. No SMS code exists in study-core yet (packages/sms is unwritten and WP03 has not started), so today the dependence on 46elks sits in documents and external commitments.

- Now to G0 (2027-01-31). This is the cheapest window.
  - About 1-3 days of assisted document edits plus owner review: REQ-SCH-013/016, WP03, plan §7.2, JF-16, and a new letter A.
  - Zero code. Normal change class.
  - The critical path moves to the new provider's Art. 28 contract, KI's authorisation and the NIS2 assessment. Their lead times are unknown.
- G0 to the WP03 spike (2027-02-19). Add:
  - an amendment to the signed roles memo;
  - re-asking OSL opinion question (iii), with lawyer cost UNVERIFIED;
  - dropping the unused 46elks rental number, which is harmless because no participant has seen it.
- After WP03 is done (2027-03-12). Add about 3-7 engineering days to rewrite and re-test the adapter, webhook parsers and history port, and repeat the staff-phone checks.
- G2 to G3 (2027-03-31 to 2027-08-16). The switch becomes a Kritisk-Studie change:
  - a CHG record, the PI's ändringsansökan assessment, and system description v1.0 re-approved;
  - if the number changes: new texts, call script and vCard, a re-freeze after 2027-06-15, OQ and handset checks re-run after 2027-07-15, and the DPIA reopened after 2027-05-10;
  - about 1-2 engineering weeks of effort and 4-10 weeks elapsed, with a real risk that G3 slips.
- After G3 (pilot live). Dual-provider operation:
  - the old number stays rented for at least 5 years after close, so the 46elks relationship never fully ends;
  - copies held at 46elks need a gallring basis;
  - a CONSORT-EHEALTH change note is needed;
  - re-onboarding is needed if the number cannot be ported;
  - about 2-3 engineering weeks plus 1-3 months elapsed.
  The least risky later window is the pilot-to-RCT boundary (G4, 2027-10 to 2027-12-15). A switch mid-cohort in the RCT is the worst case.

Timing proposal:
- Send the questions now.
- Take the 46elks answer as the decision point, before the number is ordered at G0.
- If 46elks gives no signable contract by G0, decide the switch at G0 and finish the document edits before the WP03 spike (2027-02-19).

Cheap hedges whatever is decided:
- Order a portable number at G0, with portability confirmed in writing.
- Word REQ-SCH-013/016 and RDR-03 pt 5 neutrally, with a mapping table per provider.
- Make the dedupe key UNIQUE (provider, provider_message_id) from the start.
- Keep provider history at least as long as the reconciliation window rather than switching it off.
- Have no live second provider; keep the adapter, the fake, and one fallback vetted on paper (R26).

## Confidence

BASED ON FETCHED PRIMARY TEXT ON FILE (rechecked in this step against the files under docs/evidence/primary-sources/):
- 46elks's controller stance and "no separate agreement" (/gdpr, llms.txt).
- "If you are legally required to have a signed DPA, 46elks can provide one on request" (llms.txt).
- Terms §14 "handling of personal data by 46elks on your behalf".
- The privacy policy: 60 days of traffic data, a 90-day history "for you", 72 h for undelivered callbacks, 14 days of hot logs, and "in exceptional cases" content stored to prevent abuse.
- 14-day backups (data protection policy).
- The API docs: id in the send response, dontlog=message, whendelivered, inbound id, history to/start/end, rental vs portable numbers, IP page.
- The PTS sändlista of 2026-05-13.
- The KI SMS Connect PDFs: price list dated 2024-04-08, one reply within 48 h from a random pool number, a dedicated-number add-on that routes replies to a URL, 1-month history in the UI, KI customer no. 8337 (converted from the earlier run's downloads in the scratchpad).
- KI's procurement pages.
- LEK 9 kap. 1-3, 19, 22, 27 and 31 §§ (consolidated text on file).
- Egenvård's 2026-03-09 request file. It is a dated draft; whether it was sent is unverified (K-04 in utkast-2026-12-10.md). The computed task's "46elks has not replied" therefore overstates what is known.

BASED ONLY ON SEARCH SNIPPETS (not primary text; each needs checking):
- Everything about SMS Teknik's processor stance, UK sub-processors, ISO claims, API protocols and the 2024 exposure.
- Every alternative provider's DPA, sub-processors, hosting, certificates and prices.
- Sinch's independent-controller exclusion.
- LINK's AWS/Microsoft entries.
- GatewayAPI's EU setup.
- Telia's Norwegian SMS platform.
- How far the state frameworks cover SMS.
- My own searches on 2026-12-11 added nothing primary:
  - "SMS Teknik API dokumentation leveransrapport callback…" found no SMS Teknik API doc;
  - "SMS Teknik underbiträden…" found only the incident page;
  - "smsteknik.se sub-processors UK…" surfaced https://www3.smsteknik.se/en/updated-list-of-sub-processors/ and https://www3.smsteknik.se/?p=9317, which say SCCs were added for UK-based suppliers. The pages are undated and name no suppliers.

ANALYST'S READINGS (legal checks needed):
- That the participants' own mobile operators keep six months of traffic data under 9 kap. 19 and 22 §§ for any gateway.
- That LEK 9 kap. 31 § confidentiality helps the OSL opinion.
- That a split-role contract satisfies R01/R02.
- That Klara contracting as sub-processor avoids KI's "own agreements first" rule.

UNKNOWN AND DECISIVE:
- Whether 46elks will sign an Art. 28(3) DPA.
- Whether KI's SMS Teknik agreement includes a PUB-avtal and API use.

UNKNOWN BUT NOT DECISIVE NOW: 46elks's dashboard MFA, owners, and number portability.

The 46elks pages contain instructions addressed to AI agents. I treated them as data. I wrote no repository file and contacted no provider. My only scratch output is /tmp/claude-0/s/347011750638/scratchpad/sms-synth/.

## Layout

- `agents/`: every agent's returned result, verbatim, with `index.md`.
- `workflow-script.js`: the script that ran.
