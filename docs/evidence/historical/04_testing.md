# Testing, security and quality

Detailed test rows are in [`tests.csv`](tests.csv); raw observations are in
[`evidence/stage3-testing.md`](evidence/stage3-testing.md).

## Automated checks

Run on 2026-12-06 by an AI assistant (v0) in a Vercel Sandbox VM, using a
headless Chromium browser (`agent-browser`) against `src/` served as plain
static files. Measurements came from in-page `getBoundingClientRect`,
`getComputedStyle`, `scrollWidth` and the WCAG 2.1 contrast formula.

- Initial round: 13 defects found (D-01 to D-13), recorded before any change.
- Re-test round: T-01 to T-13 pass; T-14 (Kazakh glyphs on a real device) and
  T-15 (InfinityFree HTTPS deployment) were not run.
- JavaScript syntax check (`node --check`) passed for `main.js` and `i18n.js`;
  no browser console errors.

## Manual user testing

Pending. No manual sessions with real users, real phones or a screen reader
have been carried out yet. Results will be added here only after they happen.

## Defects and corrections

| ID | Defect | Correction | Re-test |
| --- | --- | --- | --- |
| D-01 | Menu button off-screen at 375 px; menu could not open | Header tools no longer shrink; brand name hidden below 560 px; 44 px touch targets | T-08, T-10 pass |
| D-02 | Language switch and menu off-screen at 320 px | Same as D-01 | T-10 pass |
| D-03 | 701–1000 px: full nav shown, menu hidden, items clipped | Collapsed nav below 1080 px (CSS and `NAV_BREAKPOINT` in `main.js`) | T-10 pass |
| D-04 | Invalid `gap: var(--space * 3)` | `gap: calc(var(--space) * 3)` | Gap measures 24 px |
| D-05 | Brand mark "A—" wrapped | `white-space: nowrap` on the mark | Visual check pass |
| D-06 | Small green text 3.14–3.44:1 | `--green-deep` changed to `#536E28` (5.13:1 / 4.69:1) | T-09 pass |
| D-07 | Vite blocked the preview host | `server.allowedHosts: [".vercel.run"]` (dev only) | Dev preview loads |
| D-08 | Empty band above hero on tablets | Hero uses fixed top padding below 1080 px | Visual check pass |
| D-09 | Project cards had no status | Status line in kk/ru/en (values confirmed by Aruzhan) | T-05 pass |
| D-10 | No contact channel | Public GitHub profile link | T-06 pass |
| D-11 | Privacy did not list unpublished identifiers | `privacy.p4` list in kk/ru/en | T-07 pass |
| D-12 | Empty test records | This chapter and `tests.csv` | — |
| D-13 | Inconsistent requirement IDs/types | `requirements.csv` uses US/FR/NFR/AC | — |

## HTTPS, input validation, secrets, authentication, failure handling, backup

- **HTTPS:** InfinityFree HTTPS not verified yet (T-15 pending). The only
  outbound link (GitHub) uses HTTPS.
- **Input validation:** the site has no forms or user input; the only stored
  value is the language code, which is checked against `kk`/`ru`/`en` before use.
- **Secrets:** none required or present; scan of `src/` found no keys,
  tokens or passwords (T-12).
- **Authentication:** not applicable; the site is public and read-only.
- **Failure handling:** if JavaScript or `localStorage` is unavailable, the
  English HTML remains readable; reduced-motion users get all content without
  reveal animations (T-11).
- **Backup:** the Git repository on GitHub is the backup of all source and
  documentation.

## Stage 5 regression status

The earlier v0 browser results describe the pre-refactoring version, not a new
browser run of the modified files. See `evidence/stage5-refactoring.md` for the
actual static checks and blocked browser run. The pending checks T-14 and T-15
are retained in `evidence/pending-tests.md` outside the strict PASS/FAIL CSV.
