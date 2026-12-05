# Content, privacy and ethics

Status: planning stage. Content is **inventoried, not yet written**. Every
item below must be filled only with information Aruzhan confirms as true.
Items marked **pending** stay out of the site until confirmed. Nothing in this
document may be invented to make the site look fuller.

## Content inventory (kk, ru, en)

Every item is written three times — Kazakh, Russian, English — with the same
meaning, no machine-only translation. Language of truth: whichever Aruzhan
drafts first; the other two are checked against it.

| # | Section | Content item (what it must state) | Classification | Status |
| --- | --- | --- | --- | --- |
| C-01 | intro | Full name used publicly: **Altynbekova Aruzhan** | Public | Confirmed (assignment brief) |
| C-02 | intro | One-line positioning: "Where Technology Meets Creativity" — technology and creative work combined | Public | Confirmed (project theme) |
| C-03 | intro | Field of study: Information Systems at **KBTU** | Public | Confirmed (assignment brief) |
| C-04 | intro | Interests: full-stack development, iOS development, graphic design, AI creative projects | Public | Confirmed (assignment brief) |
| C-05 | intro | Portrait photo (optional) | Public if used | **Pending** — Aruzhan decides whether to publish a photo at all; omitted by default |
| C-06 | education | University, major, current year of study | Public | **Pending** — year of study to be confirmed by Aruzhan |
| C-07 | education | Expected graduation timeframe (year only, no dates more precise than a year) | Public | **Pending** |
| C-08 | education | Short study-related statement in her own words (why this major) | Public | Pending draft from Aruzhan |
| C-09 | subjects | List of subjects studied, grouped sensibly (e.g. programming, design, systems) | Public | **Pending** — actual subject list from Aruzhan; never invented |
| C-10 | subjects | One-line note per subject group on what she found valuable (no grades) | Public | Pending draft |
| C-11 | activities | Verified extracurricular or community activities | Public | **Pending** — only what Aruzhan confirms; omitted if none are confirmed |
| C-12 | projects | Real project cards (title, one-line description, status: idea / in progress / completed) | Public | **Pending** — at least the TSIS #01 site itself qualifies; other projects to be confirmed |
| C-13 | projects | Screens or visuals for project cards | Public if used | Pending; own screenshots only, no third-party copyrighted images |
| C-14 | plans | Short-term study plans (what she wants to learn next) | Public | Pending draft, must stay generic skills not employer commitments |
| C-15 | plans | Long-term career statement | Public only if Aruzhan confirms one | **Pending** — no career plan may be invented |
| C-16 | contact | One chosen public channel (e.g. a dedicated email address) | Public | **Pending** — Aruzhan picks the channel before launch; placeholder until then |
| C-17 | privacy | Statement: no backend, nothing collected on a server; language preference stored in the visitor's own browser | Public | Confirmed (architecture fact) |
| C-18 | privacy | List of identifier types never published (see classification below) | Public | Confirmed (policy) |
| C-19 | all | Site name and design credit | Public | Confirmed |

The three language versions live as one table row each in the site's language
files (planned), so a missing translation is visible immediately rather than
silently showing English.

## Public / private / omitted

Classification rules applied to every content decision:

- **Public** — may appear on the site. Examples: name, university, major,
  verified interests, described projects, chosen public contact channel.
- **Private** — true but never published. Kept out of the repository entirely.
- **Omitted** — excluded even if Aruzhan could legally publish it, because the
  risk outweighs the value.

| Class | Items |
| --- | --- |
| Public | C-01..C-04, C-17..C-19 and any pending items once confirmed |
| Private | Personal phone number; personal email used for study administration; exact home address or dorm/room; national ID number (ЖСН / ИИН); documents, transcripts and grades; family members' details; private social media accounts |
| Omitted | Live geolocation of any kind; photos containing other identifiable people without their consent; photos of home or dorm interiors; medical or financial information; opinions about named teachers, the university administration or classmates; any content that could identify minors |

Rule for the private/omitted classes: they are not committed to this public
repository in any file, including drafts and comments.

## Permissions

- Content about Aruzhan: her own consent is required for each published item.
  The classification table above is that record.
- Photos with other people: explicit verbal or written consent from each
  identifiable person before upload; **none requested yet — pending**.
- Group projects: named only if Aruzhan's teammate agrees, otherwise described
  anonymously ("a team project"). **Pending teammate consent.**
- University name (KBTU): used factually as the place of study; no university
  logos or branding used without checking their usage policy. **Pending.**

## Risk assessment: oversharing, copyright, false claims, bias, account security

| Risk | Assessment | Control |
| --- | --- | --- |
| Oversharing | Highest realistic risk for a personal site. A name plus major plus photo plus contact channel can enable stalking or phishing. | Minimum necessary information by default; photo and contact channel published only if Aruzhan explicitly opts in (C-05, C-16); no address, phone or ID number ever |
| Copyright | Project cards and design may tempt use of stock images, fonts or code snippets with unclear licences. | Own screenshots and original design only; fonts and icons with licences recorded in `LICENSES.md`; every third-party source logged before use |
| False claims | A portfolio creates pressure to overstate ("led", "won", "built"). This assignment explicitly forbids fabricated achievements, test results, teacher approvals or career plans. | Every claim traces to a confirmable fact; unconfirmed items stay marked **pending** or use honest status labels (idea / in progress / completed) |
| Bias and fairness | Multilingual text can accidentally rank one language as an afterthought with worse quality. Kazakh, Russian and English are equal first-class languages here. | Content checklist requires all three versions before a section ships; translations drafted and reviewed by Aruzhan, not machine-only |
| Account security | A public contact channel invites spam and phishing aimed at Aruzhan. Site repositories can leak credentials. | Use a dedicated public channel, not her primary accounts; no secrets, tokens or logins in the repository (see repository warning in `README.md`); site has no admin surface — it is fully static, so there is nothing to hack through the site itself |
| Content misuse | Published text or images could be copied or taken out of context. | Low-value targets published only; contact channel revocable (can be changed) rather than permanent personal data |

## Contact method

Decision: exactly **one** public contact channel, chosen by Aruzhan before
launch — candidates are a dedicated email address or a professional messaging
profile. It must be an account she is willing to make public and delete or
change if abused. Personal phone numbers and primary personal accounts are
never used. **Pending: final choice recorded here before iteration 2 launch.**

The privacy section (C-17/C-18) publishes the same classification so visitors
know what the site does and does not collect.
