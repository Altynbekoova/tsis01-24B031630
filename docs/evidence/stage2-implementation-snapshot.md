# Evidence — Stage 2: Website implementation (first usable snapshot)

Date: 2026-12-05
Prompt: Stage 2 implementation instruction (verbatim excerpt preserved below).
Status: first usable implementation, **not yet deployed, no tests claimed as passed**.

## Exact prompt (verbatim, abridged only by repetition of headings)

"Proceed with Stage 2: Website Implementation. […] Build a fully functional,
original multilingual personal portfolio for Altynbekova Aruzhan, an
Information Systems student at KBTU." — followed by: creative direction
(cream #F5F1E8, ink #171717, green #B5CC8E, secondary neutral #D9D2C5,
editorial style, reduced-motion support), required hero ("Where technology
meets creativity."), eight required sections with the five named projects
(Smart Campus Room Checker, AutoShop, Favorites Navigator, Lucy Bloom,
Valerie), mandatory automation test attributes (`data-testid="lang-kk|ru|en"`,
`data-testid="menu"`, `data-section="…"×8`), technical requirements (files in
src/, vanilla JS, InfinityFree-compatible, relative paths, UTF-8, a11y, no
private data), the instruction to save this evidence snapshot, and the rule
"**Do not claim tests have passed unless they were actually executed. Do not
fabricate teacher approval or deployment results.**"

## Snapshot contents at this stage

- `src/index.html` — semantic single page, 8 sections with `data-section`,
  testids on language buttons and menu, skip link, UTF-8 + viewport.
- `src/css/styles.css` — editorial design system: palette tokens, serif
  display type, asymmetric grids, CSS-only card media, reduced-motion support.
- `src/js/i18n.js` — full kk/ru/en dictionaries (78 keys each), no leaks.
- `src/js/main.js` — language switching with `document.documentElement.lang`
  update and guarded localStorage, mobile menu, scroll-spy, reveal observer.
- `src/assets/favicon.svg` — original SVG mark.
- `vite.config.mjs`, `package.json` — dev-only preview tooling (Vite as
  devDependency; the site itself has no runtime dependencies).

## Checks actually executed on 2026-12-05

1. `npm install` — installed dev tooling (exit 0).
2. `npm run build` (Vite) — built successfully, exit 0; first pass surfaced
   that plain `<script src>` is not bundled, fixed by switching to
   `type="module"`.
3. Node syntax check on both JS files — OK.
4. Node structural check — PASS line recorded:
   "ALL CHECKS PASS: 78 unique i18n keys present in kk, ru and en; testids,
   sections, charset, viewport, reduced-motion OK".
5. Manual fix recorded: two corrupted Kazakh strings in i18n.js were found
   (a stray Chinese character and a truncated word) and corrected.
6. Diagnostics snapshot — no errors detected after implementation.

## Not done / not claimed

- No browser-based manual testing (no browser in this environment).
- Not deployed; no live URL; no teacher approval.
- Formal test round for `docs/tests.csv` happens in the quality stage.
