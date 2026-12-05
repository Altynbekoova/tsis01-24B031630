# TSIS #01 personal website

**Aruzhan — Where Technology Meets Creativity**
An original multilingual personal portfolio (Kazakh, Russian, English) built
with semantic HTML, CSS and vanilla JavaScript. Static only — no backend, no
database, no frameworks. Intended for InfinityFree over HTTPS.

Status: **quality improvement stage** — the site is implemented in `src/`.
Browser checks from v0 are documented in `docs/04_testing.md`; deployment and real-user testing remain pending.

## Student

- Name: Altynbekova Aruzhan
- University: KBTU
- Major: Information Systems
- Interests: full-stack development, iOS development, graphic design,
  AI creative projects

## Links

- Live site: *pending — not deployed yet*
- Repository: public GitHub repository: https://github.com/Altynbekoova/tsis01-24B031630
- Host: InfinityFree (static hosting, HTTPS) — *pending setup*

## Scope

A single-page portfolio with eight sections — intro, education, subjects,
activities, projects, plans, contact, privacy — fully translated into
Kazakh, Russian and English, with a creative editorial design (cream
#F5F1E8, near-black #171717, muted green #B5CC8E). Excluded on purpose:
backend, authentication, database, trackers, frameworks. See
`docs/01_requirements.md` for the full baseline and `docs/02_content_privacy.md`
for the privacy rules.

## How to run

Static site, no build step needed for deployment:

- **Static preview:** run `python3 -m http.server 8000 --directory src` from the repository root, then open `http://localhost:8000`. JavaScript modules require a web server.
- **Dev preview (optional):** `npm install` then `npm run dev` — starts a
  local Vite server on port 5173. Vite is a development-only tool; the site
  itself has zero runtime dependencies.
- **Deploy:** upload the *contents* of `src/` to InfinityFree `htdocs/`.
  All asset references are relative, so no further changes are needed.

## Repository map

```
docs/          assignment documents 01–08 + requirements/tests CSVs
docs/diagrams/ Mermaid sources: sitemap, wireframes, sequence, components
docs/evidence/ implementation snapshots and check records
src/           the website: index.html, css/, js/, assets/
submission/    deliverables for upload (report, AI evidence, presentation)
ai/            AI-assistant exchange logs
```

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.
