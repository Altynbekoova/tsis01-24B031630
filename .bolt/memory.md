# Project memory

## Product intent & audience

- Multilingual (Kazakh/Russian/English) personal portfolio for Aruzhan Altynbekova, KBTU Information Systems student; assignment "Software Engineering TSIS #01".
- Tagline/theme: "Where Technology Meets Creativity" — interests: full-stack, iOS, graphic design, AI creative projects.
- Target audiences: recruiters/employers, instructors, peers, general visitors.
- Eight site sections implemented: intro, education, subjects, activities, projects, plans, contact, privacy.

## Brand personality & voice

- Sophisticated creative-editorial; authentic, modest, no exaggeration.
- Strict no-fabrication policy: no invented achievements, approvals, tests, AI exchanges, school names, or career plans; unconfirmed info marked "pending".

## Visual design & UX direction

- Colors: cream bg `#F5F1E8`, near-black text `#171717`, muted green accents `#B5CC8E`.
- Editorial magazine style: oversized serif hero, seven numbered sections, project cards with CSS-drawn decorative graphics, asymmetric column spans, subtle hover lifts.
- Reduced-motion CSS respected; accessibility labels translated.
- Language switching (KK/RU/EN) client-side: switches content, nav, metadata, labels; updates page `lang` attribute; choice remembered in browser (localStorage).

## Decisions, constraints & rationale

- Static site: semantic HTML, CSS, vanilla JS only; no backend, auth, database, or extra dependencies — compatible with InfinityFree static hosting (upload contents of `src/`).
- Build output goes to root-level `dist/` (gitignored); `src/` stays clean for upload.
- All website files inside `src/`; planning docs in `docs/`, diagrams (Mermaid) in `docs/diagrams/`, evidence snapshots in `docs/evidence/` (e.g. `stage2-implementation-snapshot.md`).
- Stage 2 (implementation) is complete: site builds, scripts pass syntax checks, 78 translation keys verified present in all three languages, `data-testid`/`data-section` attributes and UTF-8/viewport/reduced-motion confirmed. Two corrupted Kazakh strings found and fixed during checks.
- Five real project cards: Smart Campus Room Checker, AutoShop, Favorites Navigator, Lucy Bloom, Valerie. Subjects: Software Engineering, iOS, Probability and Statistics, Cybersecurity, Physics.
- `docs/requirements.csv` uses fixed columns `id,type,parent,text,priority,iteration` with stable IDs (9 FR, 7 NFR, 8 stories, 12 Gherkin criteria).
- Missing `package.json` is expected (static, dependency-free project).
- No test claims beyond performed checks: no browser testing, deployment, or instructor verification done.

## Open questions & assumptions

- Pending user confirmation: year of study, graduation year, actual subject list, confirmed activities, career statement; earlier education history marked unconfirmed.
- Kazakh/Russian text is non-native drafting — needs native review before submission.
- Portrait photo omitted by default — user decision needed.
- Contact section intentionally empty pending user's choice of a single safe public channel before launch.
- Teammate consent for naming group projects; KBTU logo usage if desired.
- Iteration dates depend on instructor's schedule.
- No manual phone-browser testing yet; formal test round for the testing document happens in the quality stage.
- Next stages: manual/quality review, then deployment.