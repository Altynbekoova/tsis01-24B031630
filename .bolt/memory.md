# Project memory

## Product intent & audience

- Multilingual (Kazakh/Russian/English) personal portfolio for Aruzhan Altynbekova, KBTU Information Systems student; assignment "Software Engineering TSIS #01".
- Tagline/theme: "Where Technology Meets Creativity" — interests: full-stack, iOS, graphic design, AI creative projects.
- Target audiences: recruiters/employers, instructors, peers, general visitors.
- Eight required site sections: intro, education, subjects, activities, projects, plans, contact, privacy.

## Brand personality & voice

- Sophisticated creative-editorial; authentic, modest, no exaggeration.
- Strict no-fabrication policy: no invented achievements, approvals, tests, AI exchanges, school names, or career plans; unconfirmed info marked "pending".

## Visual design & UX direction

- Colors: cream bg `#F5F1E8`, near-black text `#171717`, muted green accents `#B5CC8E`.
- Large editorial typography, asymmetric layouts, elegant project cards.
- Responsive desktop + mobile; subtle, accessibility-conscious animations.
- Language switching implemented client-side across kk/ru/en.

## Decisions, constraints & rationale

- Static site: semantic HTML, CSS, vanilla JS only; no backend, auth, database, or extra dependencies — compatible with InfinityFree static hosting.
- All website files inside `src/`; planning docs in `docs/`, diagrams (Mermaid) in `docs/diagrams/`.
- Planned stages: 01 requirements (md + csv), 02 content/privacy, 03 design; current stage is planning/design only — implementation deliberately deferred.
- `docs/requirements.csv` uses fixed columns `id,type,parent,text,priority,iteration` with stable IDs; contains user stories, functional + non-functional requirements, Gherkin acceptance criteria (exists: 9 FR, 7 NFR, 8 stories, 12 criteria).
- Content inventory classifies items public/private/omitted (19 items, 3 languages); privacy risks assessed (oversharing, copyright, false claims, bias, account security).
- Top-level files: `README.md`, `AGENTS.md`, `LICENSES.md` maintained with accurate project info.
- Missing `package.json` is expected (static, dependency-free project).

## Open questions & assumptions

- Pending user confirmation: year of study, graduation year, actual subject list, confirmed activities, ≥2 more real projects, career statement.
- Portrait photo omitted by default — user decision needed.
- Single public contact channel must be chosen by user before launch.
- Teammate consent for naming group projects; KBTU logo usage if desired.
- Iteration dates depend on instructor's schedule.
- Next stage when ready: build the site in `src/`.