> HISTORICAL RECORD: this describes a previous revision. Current checks are in current/ and docs/04_testing.md.

# Evidence — Stage 3: Testing and debugging

Date: 2026-12-06
Tester: AI assistant (v0) in a Vercel Sandbox VM, at Aruzhan's request.
Scope: automated browser checks of `src/` only. **No manual user testing, no
instructor review and no deployment check were performed in this stage.**

## Part A — Initial test round (before any fix)

Recorded exactly as observed, before any file was modified.

### Environment

- Commit under test: `main` as cloned at the start of the session.
- Server: `src/` served as plain static files on `http://localhost:3000`
  (Python `http.server`), mirroring how InfinityFree serves files.
  The Vite dev server (`npm run dev`) could not be used — see D-07.
- Browser: headless Chromium driven by `agent-browser` (automated).
- Viewports tested: 1120 × 718 (desktop), 768 × 900 (tablet),
  375 × 700 (phone), 320 × 640 (small phone).
- Measurements taken with `getBoundingClientRect`, `getComputedStyle`,
  `document.documentElement.scrollWidth` and a WCAG 2.1 relative-luminance
  contrast formula evaluated in the page.

### What worked

- No JavaScript errors reported by the browser.
- All eight `data-section` sections rendered; every `data-i18n` key had a
  Kazakh, Russian and English string (0 missing keys for kk).
- Switching EN → KK → RU changed visible text, `document.title`, the active
  nav label and `<html lang>`; `localStorage["site-lang"]` was updated.
- After switching language while reading Projects, the Projects section top
  stayed at 0 px from the viewport top (scroll anchored to the section).
- `scrollWidth === clientWidth` at 1120, 768, 375 and 320 px (no horizontal
  page scroll — overflowing header items were clipped by `overflow-x: hidden`).

### Defects found

| ID | Severity | Viewport | Observation (measured) |
| --- | --- | --- | --- |
| D-01 | High | 375 px | Menu button rendered at x = 341–425 px, partly outside the 375 px viewport. Clicking it left `aria-expanded="false"`; the navigation could not be opened. |
| D-02 | High | 320 px | Language switch and menu button pushed outside the viewport; menu unusable. |
| D-03 | High | 768 px (701–~1000 px) | Menu button hidden (`display: none` above 700 px) while the full 8-link nav was shown; "Contact" clipped, "Privacy" and the language switch at x = 878–991 px, off-screen. |
| D-04 | Medium | all | `.header-bar { gap: var(--space * 3); }` is invalid CSS; computed `column-gap` was `normal`. |
| D-05 | Low | ≤ 768 px | Brand mark "A—" wrapped: the dash dropped below the "A". |
| D-06 | Medium | all | Small `--green-deep` (#6E8B3D) text below 4.5:1: `.card-tags` 3.44:1 (11.5 px), `.sec-num` 3.44:1 (12 px), `.edu-major` 3.44:1 (12.8 px), `.subject-idx` 3.14:1 (11.5 px, on `--cream-deep`). The CSS comment calling this colour "AA-safe" was incorrect for small text. |
| D-07 | Medium (dev only) | — | Vite dev server answered "Blocked request. This host (…vercel.run) is not allowed" because `server.allowedHosts` did not include the preview host. Does not affect the deployed site. |
| D-08 | Low | 768 px | Large empty band above the hero kicker (hero is `min-height: 100svh` with content aligned to the bottom). |
| D-09 | Medium | — | Project cards had no status line, required by AC-05 / FR-04. |
| D-10 | Medium | — | Contact section held only a pending note; no working channel (FR-07 / AC-06). |
| D-11 | Medium | — | Privacy text did not list the identifier types that are never published (FR-08 / AC-07). |
| D-12 | Medium (docs) | — | `docs/tests.csv` contained only the header row; `docs/04_testing.md` had headings only. |
| D-13 | Low (docs) | — | `docs/requirements.csv` used `STK-xx` IDs and lowercase descriptive types (`story`, `functional`, …) while `01_requirements.md` already referenced `US-01..US-08`. |

### Limitations of the initial round

- Automated headless browser only; no real phones, no screen reader, no
  manual user sessions.
- Body text displayed in a monospace fallback in the sandbox because
  `system-ui` is not installed there; not treated as a site defect.
- The header `nav-link` contrast reading (1.16:1) was a measurement artefact
  of the translucent header background and is excluded.

## Part B — Fixes and re-test

### B.1 Fixes

Listed per defect in the "Defects and corrections" table in
`docs/04_testing.md`. Project status values (all "Completed") were confirmed
by Aruzhan in chat before they were added; nothing was guessed.

### B.2 Re-test results (same environment as Part A)

- Header at 320, 375, 656, 768, 900, 1000 and 1120 px (EN; RU and KK at 900
  and 1000 px): 0 header elements outside the viewport; `scrollWidth` equal to
  viewport width. At 375 px: brand 16–54 px, language switch 173–307 px,
  menu button 315–359 px.
- `.header-bar` gap computed as 24 px.
- Menu at 375 px: opens (`aria-expanded="true"`, nav visible); Escape closes
  it and focus returns to the menu button; choosing "Projects" closes it and
  scrolls to `#projects`.
- Contrast: `.card-tags`, `.sec-num`, `.edu-major` 5.13:1; `.subject-idx`
  4.69:1; `.card-status`, `.card-desc`, `.hero-lede` 7.91:1. Header text
  checked against its real colours (#4A4A45 on cream, cream on #171717).
- Language: RU kept after reload (`localStorage["site-lang"] = "ru"`);
  0 missing translation keys in kk, ru or en.
- Projects at 375 px: 5 cards, one column, all with title, description and
  status; no overflow.
- Reduced motion (emulated): 21 reveal elements, 0 hidden, transitions 0 s.
- Contact: `https://github.com/Altynbekoova` returned HTTP 200.
- Network: only `styles.css`, `i18n.js`, `main.js`, `favicon.svg` loaded;
  0 external requests; no cookies.
- Privacy scan of `src/`: only the "never published" category list matched.

### B.3 Open items

- Kazakh letters (ғ, қ, ң, ү, ұ, ә, і, ө) rendered as empty boxes in the
  sandbox browser, which lacks fonts with these glyphs. Must be checked on a
  real device (T-14).
- InfinityFree deployment and HTTPS not tested (T-15).
- Manual user testing, screen-reader testing and the final pre-launch content
  review by Aruzhan have not been done.
