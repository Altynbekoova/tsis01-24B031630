# TSIS #01 — Multilingual Personal Portfolio Website

## Student Information

| Field | Details |
|---|---|
| Full name | Altynbekova Aruzhan |
| Student ID | 24B031630 |
| Group | Thu, 14 - 17 |
| University | Kazakh-British Technical University (KBTU) |
| Major | Information Systems |
| Semester | 5th semester |
| Course | Software Engineering |
| Assignment | TSIS #01 — Vibe-Coded Personal Website |

## Project Links

- **Live website:** https://aruzhan-portfolio.nfy.fyi/
- **GitHub repository:** https://github.com/Altynbekoova/tsis01-24B031630
- **Target release tag:** v1.0 (not yet created; final SHA follows the documentation commit)

## Project Overview

This project is a responsive, multilingual personal portfolio website developed as part of the Software Engineering TSIS assignment.

The website presents my educational background, academic subjects, extracurricular activities, technical projects, creative work and future career plans. Its visual design combines editorial typography, a neutral color palette and green accents.

The project follows a documented software engineering workflow covering requirements analysis, design, implementation, testing, AI-assisted review and deployment.

## Main Features

- Kazakh, Russian and English language support.
- Persistent language preference using local storage.
- Responsive desktop and mobile layouts.
- Eight structured content sections.
- Expandable previous education information.
- Six academic and creative project presentations.
- Interactive project image viewing.
- Mobile navigation menu.
- Keyboard focus indicators and reduced-motion support.
- Public contact information and privacy statement.

## Website Sections

1. Introduction
2. Education
3. Subjects
4. Activities and Achievements
5. Projects
6. Future Plans
7. Contact
8. Privacy

## Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Semantic website structure |
| CSS3 | Visual design and responsive layouts |
| Vanilla JavaScript | Translation, navigation and interactive functionality |
| Local Storage | Language preference persistence |
| Python | Local static server and documentation validation |
| Node.js | Source validation and automated testing tools |
| Vite | Optional local development tooling |
| Git and GitHub | Version control and development history |
| InfinityFree | Production hosting |

The production website does not require a database, authentication, server-side processing or a build step.

## Local Development

Clone the repository:

    git clone https://github.com/Altynbekoova/tsis01-24B031630.git
    cd tsis01-24B031630

Start a local HTTP server:

    python3 -m http.server 8000 --directory src

Open http://localhost:8000 in a web browser.

A local HTTP server should be used instead of opening index.html directly, because the application uses JavaScript modules.

## Repository Structure

    tsis01-24B031630/
    ├── src/
    │   ├── index.html
    │   ├── css/
    │   ├── js/
    │   └── assets/
    ├── docs/
    │   ├── diagrams/
    │   ├── evidence/
    │   ├── requirements.csv
    │   ├── tests.csv
    │   └── Technical documentation
    ├── ai/
    ├── scripts/
    ├── submission/
    ├── README.md
    ├── AGENTS.md
    ├── LICENSES.md
    └── submission.json

The src/ directory contains the deployable website. Requirements, design decisions, testing results, AI interactions and academic deliverables are maintained separately.

## Requirements and Acceptance Criteria

The requirements specification contains nine functional requirements, seven non-functional requirements, ten user stories and thirteen acceptance criteria.

The principal acceptance conditions include:

- Functional language switching between KK, RU and EN.
- Availability of all eight required content sections.
- Responsive presentation without horizontal overflow at 375 pixels.
- Valid image references and meaningful alternative text.
- Preservation of the selected language preference.
- Correct navigation and interactive component behavior.
- Protection of private information.
- Public accessibility through HTTPS.

Detailed requirements and traceability are available in docs/requirements.csv.

## Testing and Quality Assurance

The project was evaluated through automated browser testing, static source validation, manual user testing and post-deployment verification.

| Test category | Executed | PASS | FAIL |
|---|---:|---:|---:|
| Automated browser tests | 16 | 16 | 0 |
| Static source checks | 4 | 4 | 0 |
| Manual testing | 10 | 10 | 0 |
| Deployment tests and retests | 4 | 2 | 2 |
| Total | 34 | 32 | 2 |

Both initial deployment failures were not reproduced during subsequent incognito retesting. The original observations are retained to preserve an accurate testing history.

Manual testing involved the project author and one independent participant using desktop and mobile devices.

To execute source and documentation checks:

    node scripts/verify-static.mjs
    python3 scripts/verify-docs.py
    node --check src/js/main.js
    node --check src/js/i18n.js

Testing records and supporting screenshots are available in docs/tests.csv and docs/evidence/.

## AI-Assisted Development

The following AI tools supported the software engineering workflow:

- Bolt.new — initial planning and implementation.
- v0 — testing, responsive design evaluation and debugging.
- ChatGPT and Codex — refactoring, personalization, documentation and agentic review.

AI interaction records are maintained in the ai/ directory, with documented limitations concerning recovered transcripts.

The AI review contains six evaluated recommendations: four accepted, one corrected and one rejected. The project author remains responsible for reviewing the generated content, implementation decisions and verification evidence.

## Deployment

The website was deployed on 6 December 2026 using InfinityFree free hosting.

Only the contents of the src/ directory were uploaded to htdocs. The published website was tested through HTTPS on desktop and mobile devices in all three supported languages.

Additional deployment information is available in docs/06_deployment.md.

## Security and Privacy

The website publishes only approved personal and academic information. Unnecessary metadata was removed from the portrait image.

The application does not require authentication or collect information through forms. Local storage is used to preserve language preferences.

Asset sources and licensing information are documented in LICENSES.md.

## Known Limitations

- Website availability depends on the free hosting provider.
- Previously cached resources may temporarily display outdated content.
- Full WCAG compliance has not been independently certified.
- Independent native-speaker proofreading and comprehensive security auditing were not conducted.

## Author

Altynbekova Aruzhan

Information Systems, KBTU

Software Engineering — TSIS #01

December 2026