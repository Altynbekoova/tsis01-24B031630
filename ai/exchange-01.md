---
id: 1
date: 2026-12-05
tool: Bolt (AI coding assistant, agentic session)
model: not visible in this session — not recorded
stage: planning
---
## Prompt summary

Initial planning-stage instruction for TSIS #01: act as a senior software
engineer, read the repository structure, preserve existing files, and complete
only the planning and design stage — requirements (md + csv), content/privacy,
design, five Mermaid diagrams, and top-level README/AGENTS/LICENSES updates.
No website implementation, no fabricated information.

## Exact prompt

Act as a senior software engineer helping me complete my individual Software Engineering TSIS #01 assignment.
Read the existing repository structure. Preserve all existing directories and required filenames.
Project: Aruzhan — Where Technology Meets Creativity
Student information:
Name: Altynbekova Aruzhan
University: KBTU
Major: Information Systems
Interests: Full-Stack Development, iOS Development, Graphic Design, and AI Creative Projects.
Project goal:
Create an original multilingual personal portfolio website with a sophisticated creative editorial aesthetic.
Design direction:
Cream background: #F5F1E8
Near-black typography: #171717
Muted green accents: #B5CC8E
Large editorial typography
Asymmetric layouts
Elegant project cards
Responsive desktop and mobile design
Subtle accessible animations
Technical constraints:
Semantic HTML, CSS and vanilla JavaScript.
No backend, authentication, database or unnecessary dependencies.
Website files must be located inside src/.
Compatible with InfinityFree static hosting.
Complete Kazakh, Russian and English language support.
No fabricated personal information, achievements or test results.
Do not publish private personal identifiers.
Complete only the planning and design stage now.
Complete docs/01_requirements.md with target audience, goals, scope, constraints, risks, exclusions and prioritized backlog covering two iterations.
Complete docs/requirements.csv using its existing column structure. Include at least 8 functional requirements, 7 non-functional requirements, 8 user stories and corresponding Given/When/Then acceptance criteria with stable IDs.
Complete docs/02_content_privacy.md with a multilingual content inventory, public/private/omitted classification and ethical risk assessment.
Complete docs/03_design.md with architecture, navigation, language switching, storage strategy and at least three design decisions with trade-offs.
Create five editable Mermaid diagrams inside docs/diagrams/: sitemap, desktop wireframe, mobile wireframe, sequence diagram and component diagram.
Update README.md, AGENTS.md and LICENSES.md with accurate project information.
The website must eventually contain these eight sections: intro, education, subjects, activities, projects, plans, contact and privacy.
Do not generate the website implementation yet. Do not invent teacher approvals, completed tests, AI exchanges, school names or career plans. Mark unconfirmed information as pending.
After completing the planning files, summarize the changes and identify anything requiring human verification.

## Complete response

The planning and design stage is complete. All existing directories, filenames and heading structures were preserved; nothing was implemented and no facts were invented.

**What was written**

- `docs/01_requirements.md` — target audience (4 groups), user goals, scope, 9 constraints, 8 risks with mitigations, exclusions, and a two-iteration prioritized backlog with exit criteria.
- `docs/requirements.csv` — kept its exact `id,type,parent,text,priority,iteration` columns: 8 user stories, 9 functional requirements, 7 non-functional requirements and 12 Given/When/Then acceptance criteria with stable IDs, all cross-validated (field counts and parent references check out).
- `docs/02_content_privacy.md` — multilingual content inventory (19 items, kk/ru/en), public/private/omitted classification, consent and permissions records, and a risk table covering oversharing, copyright, false claims, bias and account security.
- `docs/03_design.md` — architecture, file layout, navigation, language-switching flow, storage policy and four design decisions (DD-1 to DD-4) with explicit trade-offs.
- `docs/diagrams/` — five editable Mermaid sources: sitemap, desktop wireframe, mobile wireframe, language-switch sequence and component diagram.
- `README.md`, `AGENTS.md`, `LICENSES.md` — filled with accurate, current-stage information including the "no fabricated content" rule.

**Requires human verification by Aruzhan (marked pending in the docs)**

- Year of study, expected graduation year and actual subject list (education/subjects sections).
- Confirmed activities, at least two more real projects beyond this assignment, and any long-term career statement.
- Whether to publish a portrait photo (omitted by default).
- The one public contact channel — the choice must be hers before launch.
- Teammate consent for naming group projects, and KBTU logo usage (if ever wanted).
- Exact iteration dates from the instructor's schedule.

One environment note: the terminal error about a missing `package.json` is expected — this is a static, no-dependency project, and no install is needed at this stage. The next stage, when you're ready, is building the site itself inside `src/`.

## Output used

Files created or updated (all verified to exist after the session):

- `docs/01_requirements.md` — rewritten from template, headings preserved
- `docs/requirements.csv` — rewritten from template, columns preserved (36 data rows)
- `docs/02_content_privacy.md` — rewritten from template, headings preserved
- `docs/03_design.md` — rewritten from template, headings preserved
- `docs/diagrams/01_sitemap.mmd`
- `docs/diagrams/02_wireframe_desktop.mmd`
- `docs/diagrams/03_wireframe_mobile.mmd`
- `docs/diagrams/04_sequence_language_switch.mmd`
- `docs/diagrams/05_component_diagram.mmd`
- `README.md`, `AGENTS.md`, `LICENSES.md` — updated from templates

## Problems found

1. CSV structure defect (found by validation, fixed): the first data row
   (`STK-01`) had 7 fields instead of 6 — one empty `parent` field was
   missing before the quoted text. Corrected in place.
2. Environment error (not a project defect): the terminal reported
   `npm error ENOENT ... '/home/project/package.json'` from an earlier
   `npm install`. Expected for a dependency-free static project; no package
   manifest is needed at this stage, so nothing was installed.
3. Templates elsewhere were empty (e.g. `docs/tests.csv` header only,
   `docs/04_testing.md` unstarted) — left untouched, as testing and later
   stages were out of scope for this exchange.

## Changes made

- Completed the four planning documents and kept every original required
  heading from the templates.
- Filled `docs/requirements.csv` to 36 data rows: 8 stories (STK-01..08),
  9 functional (FR-01..09), 7 non-functional (NFR-01..07),
  12 acceptance criteria (AC-01..12), using the fixed columns
  `id,type,parent,text,priority,iteration`.
- Created the five Mermaid diagram sources listed above.
- Updated `README.md`, `AGENTS.md`, `LICENSES.md` with stage-accurate
  content and the repository privacy warnings preserved.
- No website code was written; `src/` still contains only `.gitkeep`.
- All unconfirmed personal facts are labelled pending; nothing was invented.

## Verification sources

- `ls docs docs/diagrams src` — confirmed all deliverable files exist and
  `src/` unchanged (only `.gitkeep`).
- `wc -l docs/requirements.csv` — 37 lines (header + 36 rows).
- `awk` type counts — 12 acceptance, 9 functional, 7 non-functional, 8 story.
- Node.js CSV parser script run twice: first pass found the 7-field row,
  second pass (after the fix) reported "CSV OK: 36 rows, all field counts
  and parent refs valid".
