# Agent instructions

## Scope

This repository is the TSIS #01 assignment: an original multilingual (kk/ru/en)
personal portfolio for Aruzhan, static HTML/CSS/vanilla JS only, hosted on
InfinityFree. AI assistants may help with planning documents, design drafts,
code review and testing checklists, but must never invent personal facts.

## Commands

The website is dependency-free — serve `src/` over HTTP for local preview (`python3 -m http.server 8000 --directory src`); do not rely on opening a file:// URL because JavaScript modules require a server. Optional dev preview: `npm install` (dev tooling only) then
`npm run dev` for a local Vite server. Deployment: upload the contents of
`src/` to InfinityFree `htdocs/` over its HTTPS file manager.

## Conventions

- Website files live inside `src/`; documentation inside `docs/`; diagrams as
  editable `.mmd` Mermaid sources in `docs/diagrams/`.
- Semantic HTML, vanilla JavaScript, no frameworks, no runtime dependencies,
  no build step.
- Design tokens: cream `#F5F1E8` background, near-black `#171717` type,
  muted green `#B5CC8E` accent (never for small body text), 8px spacing
  scale, large editorial typography, asymmetric layouts.
- Every content string exists in Kazakh, Russian and English with identical
  meaning; missing translations are treated as defects.
- Truthfulness rule: do not fabricate or "improve" personal facts,
  achievements, test results, approvals or plans. Unconfirmed information is
  labelled pending, never guessed. Do not add private identifiers (address,
  phone, ID number, private accounts) anywhere.
- Do not edit `submission/` or `ai/` content on the user's behalf without an
  explicit request.

## Acceptance criteria

- All eight sections present and reachable: intro, education, subjects,
  activities, projects, plans, contact, privacy.
- Language switcher works on every section, preserves position, remembers
  the choice locally; nothing is sent to any server.
- Layout works from 320 px mobile to desktop; contrast meets WCAG 2.1 AA;
  animations respect reduced-motion.
- Site deploys to InfinityFree as plain files and loads over HTTPS.
- No secrets or private data anywhere in the repository.

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
