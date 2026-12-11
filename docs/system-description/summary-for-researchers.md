# The study system for SMS support for recovery and sleep

**Version:** 0.3 (draft)
**Date:** 2026-12-11
**Purpose:** A short description of the study system for researchers. The governing texts are [the intended-purpose statement](../intended-purpose-statement.md) and [the implementation plan](../implementation-plan.md). Where they differ from this summary, they apply.

## What it is

The study system sends text messages, collects participants' answers and keeps a secure, complete record of everything it sends and receives. It was built for this project and runs both the pilot (about 20 participants) and the randomised trial (160 participants). The participants are retail employees aged 16–25.

It delivers and stores information, and it never interprets it. All fixed texts that participants see are approved by the research team in advance. Clinicians write their feedback to each participant themselves.

## For participants

Participants need no app and no password. Each text message carries a personal link to a simple web page that opens on their own phone.

- **Joining.** People contact the study themselves. A researcher phones them with oral information, then sends the written information and consent form as a personal link.
- **Questionnaires.** At fixed points set by the study protocol: in the trial, at the start, after 4 weeks, and after 3, 6 and 12 months.
- **The programme.** For 4 weeks, a daily text message links to a short checklist on recovery, sleep and a personal goal, answered yes or no. The page shows only where they are, such as “Dag 5 av 28” (day 5 of 28).
- **Send time.** Participants can choose a time for their daily message within the study's sending hours.
- **Messages from a clinician.** During the programme, twice a week, a text message says the clinician has written, with a link to read it.
- **Replying.** Participants can reply by text message, and a member of the team reads every reply.
- **Leaving.** At any time and without giving a reason: by a link on every page, by replying STOPP, or by telling the team.
- **Emergencies.** Every page shows where to turn in an emergency.

In the trial, half the participants start the programme at once. The other half start on a fixed date after the 4-week questionnaire, whether or not they have answered it.

## For the research team

Staff work in a secure website. Each person has a personal account with two-step login and sees only what their role needs.

- **Feedback.** Clinicians read each participant's answers and messages as they were given, and write the feedback. A message goes out only when a named clinician clicks send.
- **Incoming messages.** Every reply, STOPP included, lands in a review list, oldest first, so a person sees each one.
- **Eligibility.** A clinician or the PI decides who can take part. The system does not. If the protocol uses a cut-off, the person assessing eligibility may see a plain total, with no label.
- **Randomisation.** Allocation follows a list prepared in advance by an independent person, the list generator. No staff member can see the next allocation or change one.
- **Follow-up.** Coordinators see who has not yet answered a questionnaire and confirm the reminders the protocol sets, under the same rules in both groups.
- **Data for analysis.** Data are exported in pseudonymised form with a codebook. An export that reveals group allocation or identity needs a second person's approval.

## What it deliberately does not do

The system carries out the approved protocol and adds no judgement of its own.

- It does not interpret answers. It shows no ratings, trends or labels, and staff read the answers as they were given.
- Participants see no statistics about themselves: no progress bars, streaks or counts.
- The daily messages and questionnaire invitations are fixed at enrolment. Apart from the fixed confirmations below, the system never sends, cancels or moves a message because of what, or whether, someone answered.
- Its only automatic messages are fixed confirmations, such as the reply confirming a STOPP, and a notice telling staff how many items have waited too long.
- It uses no artificial intelligence.
- It is not a medical record and not an emergency service. Clinical assessments are documented by the clinician in the records of the care provider (vårdgivare) in whose activity the care is given.
- Employers, unions, the funder and the project's reference group have no access.

## Data protection and records

The system runs on servers in Sweden. Data are encrypted and backed up with a second provider in the EU.

- Every staff action, and every look at a participant's data, is written to a protected log, in which any later alteration would be detected.
- Nothing is erased in everyday use. Withdrawals and corrections are added as new entries, so the history stays complete. Erasing anything needs a formal decision approved by two people.
- The system will not register interested people, send consent links or send messages until two people have checked an ethics approval covering the current texts. The trial also needs its registration.
- When the project ends, the study records go to the research principal's (forskningshuvudman's) archive in archival formats such as PDF/A. They are deleted from the system only after the archive confirms receipt, under an approved disposal decision.

## History

| Date | Version | Change |
|---|---|---|
| 2026-12-11 | 0.1 | First version, written for nontechnical researchers and checked against the plan and the intended-purpose statement. |
| 2026-12-11 | 0.2 | Design simplification cut 13 (owner direction 2026-12-11, decisions 1–4, "Approve all 77"): the allocation list is prepared by an independent person, the list generator, instead of an independent statistician. |
| 2026-12-11 | 0.3 | The PDL wording check of 2026-12-11: clinical assessments are documented by the clinician in the records of the care provider in whose activity the care is given (RDR-11). |
