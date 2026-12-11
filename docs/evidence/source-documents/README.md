# Source documents

The input documents the plan is built from. The owner supplied the application and the study design figure on 2026-12-09, and Klara's statement, the Afa agreement and Afa's general terms on 2026-12-11. They are kept byte-for-byte; the SHA-256 hashes let a reviewer check that a cited version is the one in the repository.

| File | Document | Pages | SHA-256 | Cited as |
|---|---|---|---|---|
| `afa-ansokan-dnr-20260248.pdf` | Afa Försäkring, Öppen anslagsomgång — application Dnr 20260248, "Tidig digital insats för unga i detaljhandeln: Prevention av sjukfrånvaro genom SMS-stöd för återhämtningsbeteenden" (approved) | 12 | `7bba1fdde9f7bf04621f858bbe00086977e481811ed7f5c4578c053ca9014f27` | `SRC-APP-01` … `SRC-APP-26` |
| `studiedesign-rct.pdf` | "Studiedesign RCT" — study flow figure, attachment to the application | 1 | `d70ed334c1691fd9056754c733d9ac9ae1e4dd75bf4c5e8d824abe0b76b532a8` | `SRC-FLOW-01` |
| `intyg-klara-psykiatri-2026-05-18.pdf` | "Intyg om samarbete", Klara psykiatri AB, dated 2026-05-18, signed by its verksamhetschef: intention to collaborate in the project, an existing collaboration on the technical platform's functions, and clinical or organisational competence "efter närmare överenskommelse". The attachment the application lists as "Intyg Klara". Supplied by the owner 2026-12-11 | 1 | `63fc01200b16b3f443b5d4a97a1b117ca593768ad9f15eb3c4844637b99c7f51` | `SRC-APP-27` |
| `afa-avtal-fou-anslag-20260248-signerat-2026-12-10.pdf` | "Avtal om beviljad forskningsfinansiering från Afa Försäkring" between Afa Försäkring tjänstepensionsaktiebolag and Region Stockholm as medelsförvaltare (institution: Centrum för psykiatriforskning), Dnr 20260248; binds the parties to the general terms (bilaga 1). Signed by DocuSign 2026-12-09 (Region Stockholm: prefekt and projektledare) and 2026-12-10 (Afa). Supplied by the owner 2026-12-11; the decision letter (beslutsbrev) it refers to is not on file | 2 | `57b423ff6e965c2d85194384f90a5f1175c5cc7d7cbab3f02622898821ce4aa1` | added to the source register in the KI re-base |
| `afa-generella-villkor-beviljade-fou-anslag-2025-12-10.pdf` | Afa Försäkring, "Generella villkor för beviljade anslag till FoU-projekt", valid from 2025-12-10; bilaga 1 to the agreement above (same DocuSign envelope). Supplied by the owner 2026-12-11 | 6 | `70040b96d00b1c4b56aec7dfb3c520f567c3f8c110aee0b18c5cc6d1b8d762ca` | added to the source register in the KI re-base |

Page numbers in `../../traceability-matrix.md` §2.1 refer to the application's own footer ("N av 12").

The application contains the project team's names and the budget. The repository is private, so keep these files out of any public export of the docs.

When the ethics decisions, the approved research plan and the approved participant information exist (`SRC-ETH-01..03`, `SRC-PROT-01`, `SRC-FPI-01`), add them to this folder the same way: original file, hash, and a row in this table.

The owner also supplied DocuSign's certificate of completion for the Afa agreement (2026-12-11). It is not filed here: it holds the signers' phone numbers, IP addresses and authentication IDs, which the plan does not need. It confirms that the agreement was signed on 2026-12-09 (the Region Stockholm signatories) and on 2026-12-10 (Afa).
