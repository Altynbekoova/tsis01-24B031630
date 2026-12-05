# Design

Status: design stage — describes the planned system, not a built one.
Diagrams live in `docs/diagrams/` and are referenced below.

## Sitemap and wireframes

- Sitemap: `docs/diagrams/01_sitemap.mmd`
- Desktop wireframe: `docs/diagrams/02_wireframe_desktop.mmd`
- Mobile wireframe: `docs/diagrams/03_wireframe_mobile.mmd`

The site is a single-page portfolio with eight anchored sections: intro,
education, subjects, activities, projects, plans, contact, privacy. A fixed
navigation bar and a language switcher are always visible. Mobile collapses
navigation into a simple disclosure menu. The sitemap shows one page with
eight nodes rather than eight routes, which is the deliberate structure
(see decision DD-1).

## UML diagrams

- Language switch sequence: `docs/diagrams/04_sequence_language_switch.mmd`
- Component structure: `docs/diagrams/05_component_diagram.mmd`

## Architecture and page structure

Static single-page application with no backend:

```
src/
  index.html          one semantic page: header/nav, 8 sections, footer
  css/
    styles.css        design tokens, layout, components, motion
  js/
    i18n.js           dictionary (kk/ru/en) + language switching logic
    main.js           nav behaviour, scroll interactions, reduced-motion guard
  assets/             images and icons (optimised, own work only)
```

- `index.html` contains all eight sections as semantic landmarks
  (`header`, `nav`, `main`, `section` with `aria-labelledby`, `footer`).
  Every visible string carries `data-i18n` keys resolved from `i18n.js`.
- `styles.css` defines design tokens as CSS custom properties:
  `--bg #F5F1E8`, `--ink #171717`, `--accent #B5CC8E` plus derived shades,
  an 8px spacing scale, a type scale for large editorial headings.
- JavaScript is split so translation data (`i18n.js`) stays separate from
  behaviour (`main.js`). No framework, no build step, no dependencies.
- Hosting: files uploaded to InfinityFree inside `htdocs/`; HTTPS enforced by
  the host's free certificate. All asset references are relative paths so the
  site works from any directory.

## Navigation

- A top bar with the site title and eight links (desktop) or a menu button
  (mobile). Links are anchor links to section ids.
- Active section is highlighted during scrolling using
  `IntersectionObserver`, giving a sense of place in a one-page site.
- The privacy section is reached from the main navigation **and** from a
  footer link, because privacy information should never be more than one
  click away.
- Skip-to-content link is the first focusable element for keyboard users.

## Language switching

1. Every translatable element in `index.html` has a `data-i18n="key"`.
2. `i18n.js` holds one dictionary object per language: `kk`, `ru`, `en`,
   with identical key sets (a missing key is a bug caught in testing).
3. Clicking a switcher button sets the chosen code, walks the DOM replacing
   text for `data-i18n` keys, sets `document.documentElement.lang`, and saves
   the choice to `localStorage` (FR-06).
4. On page load, language resolves in priority order: saved choice →
   browser language if it is one of kk/ru/en → English fallback.
5. The switcher is three labelled buttons ("Қазақша / Русский / English") —
   each language named in itself, the standard accessible pattern.
6. Switching never reloads the page, so scroll position is preserved
   (AC-03) and the switch feels instant.

## Storage

The site is storage-free by design:

- **No backend, no database, no cookies.** Nothing about the visitor leaves
  the browser (stated publicly in the privacy section, C-17).
- The only stored state is the language preference: a single key
  (`site-lang`) in `localStorage`, containing `kk`, `ru` or `en`. It stays on
  the visitor's device, is never transmitted, and clearing browser data
  removes it.
- Project content itself is version-controlled as plain text files in this
  repository, which is the "storage" for the site's own data.

## Design decisions and trade-offs

**DD-1 — Single page with eight anchored sections instead of eight pages.**
- For: simpler navigation state, language switching touches one document,
  fewer files to maintain, matches a portfolio's linear story, works well on
  free hosting where deep page routing adds nothing.
- Against: one longer initial HTML file; the privacy section lives on the
  same page rather than its own shareable URL.
- Trade-off accepted: anchor links give shareable URLs (`#privacy`), which
  recovers most of the benefit of separate pages.

**DD-2 — Vanilla JS dictionary with `data-i18n` keys instead of three
pre-rendered page copies (e.g. `index.kk.html`).**
- For: one source of truth per string, no duplicated markup to drift,
  instant switching without reload, preference remembered per FR-06.
- Against: requires JavaScript — with JS disabled only the default language
  renders fully; the dictionary must be kept complete across three
  languages.
- Trade-off accepted: the assignment allows vanilla JS, and the alternative
  triples the HTML to keep in sync manually.

**DD-3 — Editorial asymmetric layout with muted green used only as accent.**
- For: matches the requested creative aesthetic; large near-black type on
  cream is naturally high contrast (AC-09); green #B5CC8E on cream is low
  contrast, so restricting it to accents, backgrounds of large elements and
  decorative rules avoids readability failures.
- Against: asymmetric grids are harder to build responsively than uniform
  card rows; accent-limited palette gives fewer colours to play with.
- Trade-off accepted: asymmetry is applied at the section level with
  CSS grid fallbacks to single columns on mobile; accent text is always
  large (≥24px) or paired with near-black.

**DD-4 — No build step and no dependencies (constraint C2, kept as a design
principle).**
- For: deployable by plain file upload to InfinityFree, readable by the
  student, nothing to install or break, no supply-chain risk.
- Against: no minification or TypeScript safety; manual work for repeated
  markup such as project cards.
- Trade-off accepted: repeated markup is minimal (a handful of cards), and
  any repeated string rendered from data would reintroduce complexity that
  the scale of the site does not justify.

## Reused components

Deliberately few, all native and reused via CSS classes rather than a
framework:

- **Section heading pattern** — overline label + large editorial title, used
  by all eight sections (one CSS class pair).
- **Project card** — one `.card` style reused for every card in projects
  (and visually echoed in activities), consistent spacing and hover state.
- **Language switcher** — one component instance in the header, reused on
  every scroll position since the header is fixed.
- **Button/link style** — shared focus-visible and hover treatment so the
  whole site has one interaction language.
