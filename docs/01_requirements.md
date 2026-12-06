# Requirements baseline

Status: Implemented, tested and successfully deployed on InfinityFree. Formal teacher approval has not been recorded.
Unconfirmed information must not be presented as verified. All project claims are subject to author review and available supporting evidence.

## Target audience

Primary audiences, in order of importance:

1. **University admissions and scholarship reviewers** — they check whether
   Aruzhan presents her studies, projects and plans clearly and professionally.
   They may read in English or Russian and often browse on a phone.
2. **Recruiters and internship coordinators** — they scan quickly for skills,
   real projects and a way to make contact. Mobile visitors with little time.
3. **Peers, mentors and course instructors at KBTU** — they review the work as
   an example of a full-stack / iOS-oriented portfolio and give feedback.
4. **Creative-community contacts** (design and AI creative circles) — they
   arrive from shared links and judge visual craft as much as content.

Assumption about devices and context: mostly modern mobile browsers, some
desktop, often on slow or metered connections, so the site must stay lightweight.

## User goals

- A visitor can understand who Aruzhan is, what she studies at KBTU and what
  she is interested in within one minute of arriving.
- A visitor can browse her education, subjects, activities and projects without
  getting lost, on a phone or a desktop.
- A visitor can read every page in Kazakh, Russian or English and switch
  language at any point without losing their place.
- A visitor can find a working way to contact Aruzhan (a channel she controls).
- A visitor can learn how her personal data is handled by reading a privacy
  note, because the site is public on the internet.

Owner goal (Aruzhan): the site must be pure static files — semantic HTML,
CSS and vanilla JavaScript — so it can be hosted free on InfinityFree, edited
in any text editor and survive without any backend, database or build tools.

## Scope

In scope for this project:

- A single original multilingual portfolio website ("Aruzhan — Where Technology
  Meets Creativity") with **eight sections**: intro, education, subjects,
  activities, projects, plans, contact and privacy.
- Full Kazakh, Russian and English language support with a visible switcher
  and remembered preference.
- A creative editorial design: cream background #F5F1E8, near-black type
  #171717, muted green accents #B5CC8E, large editorial typography, asymmetric
  layouts and elegant project cards.
- Responsive desktop and mobile layouts with subtle, accessible animations.
- Project documentation: requirements, content/privacy inventory, design,
  diagrams, testing, deployment and reflection documents.
- Static hosting on InfinityFree over HTTPS.

Out of scope / not built: backend, authentication, database, comments,
analytics beyond nothing (no trackers), blog engine, image gallery CMS,
payments, installable app. See "Exclusions" below.

## Constraints

- **C1 — Static only:** semantic HTML, CSS and vanilla JavaScript. No backend,
  no authentication, no database, no server-side rendering.
- **C2 — Dependencies:** no unnecessary dependencies; no JavaScript frameworks
  or package-installed runtime libraries for the website itself.
- **C3 — Hosting:** files served as static assets from InfinityFree; therefore
  no server configuration, no URL rewrites that require server modules, and
  URLs/paths must work as plain files.
- **C4 — Location:** all website files live inside `src/`.
- **C5 — Languages:** complete Kazakh, Russian and English content for every
  section, not partial translations.
- **C6 — Truthfulness:** no fabricated personal information, achievements,
  test results, teacher approvals, career plans or school names. Unconfirmed
  facts are marked pending until Aruzhan verifies them.
- **C7 — Privacy:** no private personal identifiers published (home address,
  phone number, personal ID number, exact home location, private accounts).
- **C8 — Accessibility:** colour contrast must meet WCAG 2.1 AA for body text;
  animations must respect `prefers-reduced-motion`.
- **C9 — Timeline:** two development iterations; no supervision session is claimed.
  Deadline from the exact Submission Guide: 6 December 2026, 23:59 UTC+5.

## Risks

| ID | Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- | --- |
| R1 | Publishing private data by accident (address, phone, ID number) | Medium | High | Content inventory classifies every item public/private/omitted before it is written; final pre-launch privacy review against `02_content_privacy.md` |
| R2 | Kazakh or Russian translations contain errors or awkward wording | Medium | Medium | Language switching and visual presentation were tested; independent native-speaker proofreading remains a limitation. |
| R3 | InfinityFree limits or unexpected behaviour (ads injection, slow FTP, free-hosting banners) | Medium | Medium | Production testing was completed on InfinityFree on 6 December 2026; the original early-hosting target was not evidenced |
| R4 | Large images make the site slow on mobile data | Medium | Medium | Optimise and resize images before upload; lazy-load below-the-fold images |
| R5 | Low contrast of muted green accent on cream background | Medium | Medium | Green used for accents/large text, never for small body text; contrast checked during testing |
| R6 | Scope creep (extra sections, frameworks, animations) delaying the deadline | Medium | Medium | Fixed eight-section scope; backlog priorities; framework ban is a constraint, not a preference |
| R7 | Fabrication pressure — inventing achievements to "look better" | Low | High | Explicit rule C6; every claim traced to a real, confirmable fact or marked pending |
| R8 | Language switcher loses the visitor's position or choice | Low | Medium | Switcher preserves the current section; preference stored locally in the browser |

## Exclusions

Explicitly excluded from this project:

- Any backend service, database, authentication or user accounts.
- Server-side rendering, site generators requiring a build pipeline, and
  package-manager-installed runtime dependencies for the website.
- Comments, likes, visitor analytics, advertising or third-party trackers.
- A blog or news feed (the eight fixed sections above are the whole site).
- Photo galleries of third parties or locations that could identify private
  places (home, exact dorm/room) even if Aruzhan owns the photos.
- Publishing contact details beyond a chosen public channel (see
  `02_content_privacy.md`); no phone number, home address or ID documents.
- Legal or certified translation of the site into languages beyond kk/ru/en.
- Mobile native apps; the deliverable is a responsive website only.

## Backlog and iterations

Historical backlog labels: **P1** must ship, **P2** should ship, **P3** nice to have. Current CSV uses high/medium priorities. The outcomes below are planned exit conditions, not assertions of completion.
Stable IDs refer to `requirements.csv`.

### Iteration 1 — Foundation (initial plan and local prototype)

| Priority | Items (IDs) | Outcome |
| --- | --- | --- |
| P1 | FR-01, FR-02, FR-03, FR-04, FR-05, NFR-01..NFR-05, US-01..US-04 | All eight sections exist with placeholder-safe, truthful draft content in three languages; design system (colours, type, spacing) applied; site reachable over HTTPS on InfinityFree |
| P2 | FR-06 (language preference remembered), NFR-06 | Better language experience |
| P3 | — | — |

**Iteration 1 exit criteria:** a visitor on a phone can open the public HTTPS
URL, read all eight sections in three languages, and switch language; no
private data present; no fabricated claims.

### Iteration 2 — Polish and launch

| Priority | Items (IDs) | Outcome |
| --- | --- | --- |
| P1 | FR-07, FR-08, NFR-07, US-05..US-08 | Real project cards and contact flow finalised; accessibility pass; full manual test round on `tests.csv` recorded |
| P1 | Pre-launch privacy review against content inventory | No private identifiers published |
| P2 | Subtle animation polish with reduced-motion support (part of NFR-05) | Editorial feel without harming accessibility |
| P3 | Extra project cards as real content becomes verifiable; OG/social preview images | Richer presentation |

**Iteration 2 exit criteria:** all P1 requirements pass their acceptance
criteria, testing documented in `04_testing.md` and `tests.csv`, site launched
and verified on the host, reflection written.

## Final submission revision - 6 December 2026

The current CSV supersedes the initial relationship layout: FR and NFR are roots, US parents reference FR, and AC parents reference US. Stable existing IDs were retained. There are 9 FR, 7 NFR, 10 US and 13 AC. Non-functional criteria are additionally mapped in the traceability table, because the required CSV has one parent column.

Iteration 1 delivered the initial static portfolio, dictionaries and navigation. Iteration 2 includes responsive fixes, privacy corrections, actual local project images, portrait, prominent KBTU/SITE/fifth semester and Lyceum 178, collapsed earlier schools, consolidated Higgsfield SOUL CAMP activities, updated project descriptions, evidence reconstruction and regression checks. These changes came from the recorded user feedback, not an invented teacher checkpoint.

The author and one independent participant completed manual testing. Hosted HTTPS checks and KK/RU/EN visual checks were recorded, and the author-reviewed AI decisions are 4 accepted, 1 corrected and 1 rejected. The test ledger contains 34 executed records: 32 PASS and 2 initial FAIL, neither reproduced in incognito retesting. Full accessibility certification, independent native-speaker proofreading and a comprehensive privacy audit are not claimed. Remaining submission steps are review of the final documents, a documentation commit, its final release SHA, creation of the target v1.0 tag and form submission. Portrait and public contacts are explicitly requested for publication; student ID and class group remain submission-only.
