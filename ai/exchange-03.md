---
id: 3
date: 2026-12-06
tool: v0
model: not visible in recovered source
stage: testing
---
## Prompt summary

Testing stage of TSIS.

Provenance: referenced ChatGPT conversation 6b11c309-6558-83ed-b278-301bb8e5ce85, turn(s) e50b148d-25ee-4c65-889f-a44a1b96d7b1 / 6a05ea06-330a-4a55-9288-37d1af90538a. Dates follow the recovered historical records; precise execution time is not claimed.

The exact prepared inspection prompt is visible; the complete pasted testing response follows later. Their association is inferred from chronology, not a platform transcript proving the exact submitted prompt.

## Exact prompt

Continue my existing Software Engineering TSIS project from Bolt.new.

Read AGENTS.md and inspect the existing website inside src/. Preserve the repository structure, documentation, diagrams and AI evidence.

Do not rebuild the website or migrate to React or Next.js.

Launch the existing HTML, CSS and JavaScript website in preview. Identify any remaining implementation issues. Report actual findings without modifying files yet.

## Complete response

The following is the complete available message text, copied without rewriting. It is not a guarantee that the originating platform transcript was complete.

I ran the site from `src/` as plain files, the same way InfinityFree will serve it, and tested it at 1120, 768, 375 and 320px wide. Desktop works, but the header breaks below about 1000px, and on phones the menu can't be opened. I haven't changed any project files. The only thing I did was clone `main` into the project folder, because the original clone left it empty.



**What works**

- No JavaScript errors.
- All 8 sections render.
- Every translated text exists in Kazakh, Russian and English.
- Switching KK/RU/EN updates the content, page title, active menu link and page language, and the choice is saved.
- After a switch, the page stays on the section you were reading.
- No sideways scrolling at 320, 375 or 768px.

**What's broken**

1. **The phone menu can't be used (most serious).** At 375px the menu button sits partly past the right edge of the screen, and clicking it does nothing. At 320px the language buttons are also cut off. The logo, language buttons and menu button don't fit in one row. This breaks the "every section is reachable" check (AC-08) and the mobile layout check (AC-10).
2. **The header overflows between about 701 and 1000px.** The menu button only appears below 700px, so at 768px all 8 links are shown in a row. "Contact" is cut off, and "Privacy" and the language buttons are off-screen.
3. **Invalid CSS line.** In `styles.css`, `.header-bar` has `gap: var(--space * 3);`, which browsers ignore, so the header loses its spacing and gets even more crowded.
4. **The logo wraps.** On tablets and phones, the dash in "A—" drops onto a second line.
5. **Some green text is too faint.** Your target (AC-09) is a contrast of at least 4.5:1 for small text, but the small green labels fall short:

| **Text**          | **Size** | **Contrast** |
| ----------------- | -------- | ------------ |
| Project card tags | 11.5px   | 3.44:1       |
| Section numbers   | 12px     | 3.44:1       |
| Education major   | 12.8px   | 3.44:1       |
| Subject numbers   | 11.5px   | 3.14:1       |

A comment in the CSS says this colour passes, but it doesn't at these sizes. 6. **Empty gap on tablets.** At 768px there's a large blank space above "Portfolio · 2026" at the top of the page. 7. **The dev server is blocked in v0's preview.** `vite.config.mjs` doesn't allow the preview's address, so `npm run dev` shows "Blocked request". That's why I served the files directly. The live site isn't affected.



**Missing against your own requirements**

- Project cards don't show a "status" line, which AC-05 asks for.
- The Contact section is still empty (FR-07), as your notes say it should be until you choose a channel.
- The Privacy text doesn't list which kinds of personal details are never published (AC-07).
- `docs/tests.csv` only lists planned checks, and the testing chapter in the docs has headings but no content.

The body text looked like a typewriter font in my test browser. That's probably because the sandbox lacks normal system fonts, so check it on a real device before calling it a bug.



My suggested order is the header and menu fixes first (1–4), then the contrast colour (5), then the missing content. Once you approve, I'll also record this round in `docs/evidence/`.

## Output used

Recorded responsive/menu/contrast defects and test plan.

## Problems found

Mobile menu/header overflow and content/privacy deficiencies reported by v0.

## Changes made

Preserved the pasted findings as historical evidence, not current results.

## Verification sources

Referenced turn IDs above; docs/evidence/historical/; docs/evidence/stage3-testing.md and stage5-refactoring.md; current source and current automated results. Historical claims inside quoted messages remain claims by those speakers.
