# Design - deployed implementation

Updated 6 December 2026. This describes the current code, not a future design. The static website was deployed on InfinityFree on 6 December 2026 at https://aruzhan-portfolio.nfy.fyi/. The implementation commit is e353dc8cd33165012187294532166b103087ab1e; the final release is identified by tag v1.0, with its full commit SHA provided in the submission form.

## Sitemap and wireframes

The five editable sources in `docs/diagrams/` represent the current page. Eight anchored sections use the exact required data-section values. Desktop pairs an editorial headline with the real author portrait; mobile stacks them. Education keeps the university and Lyceum 178 visible, with native details/summary for earlier schools. Project rows use real local captures and a native dialog for enlargement.

## UML diagrams

`04_sequence_language_switch.mmd` models main.js applying dictionary values and guarding storage failures. `05_component_diagram.mmd` separates the HTML, stylesheet, translation data, behavior and assets from the InfinityFree HTTPS host.

## Architecture and page structure

`src/index.html` is semantic HTML with header, navigation, main, eight sections and footer. `src/css/styles.css` provides the cream/ink/green design and responsive rules. `src/js/i18n.js` contains KK/RU/EN dictionaries. `src/js/main.js` handles language application, menu, scroll spy, progressive reveal and image dialog. `src/assets/` contains local images, favicon and retained icon license. No runtime package dependency or build is required. Vite is optional development tooling.

## Navigation

Eight anchors are visible on wide screens; below 1080px a labelled disclosure menu is used. Escape closes the menu and returns focus. A skip link reaches main. Native school details and image dialog avoid additional libraries.

## Language switching

Saved supported code takes precedence over supported browser language, then English. main.js replaces text with textContent and uses a narrowly parsed em element only for the headline; translations are not general HTML. Metadata, image alt text, aria labels and html lang update. The current section offset is restored after text reflow. Selected state uses aria-pressed. Storage access errors are caught.

## Storage

Only site-lang is persisted in localStorage. The application has no forms, authentication, analytics, cookies or server-side data store. HTTP requests still reach the host, which may log them. External destinations have their own policies. Assets and fonts do not require third-party requests.

## Design decisions and trade-offs

- DD-1: One page with eight anchors simplifies navigation and hosting; the trade-off is a longer document.
- DD-2: Shared dictionaries prevent duplicated language pages; switching needs JS, while English fallback and navigation remain available without it.
- DD-3: A real portrait makes authorship clear; metadata removal and downscaling reduce privacy and bandwidth costs. Local project captures provide authentic evidence, with attribution retained.
- DD-4: Native details and dialog reduce custom interaction code; older browsers fall back to opening the full local image.
- DD-5: Static files keep deployment simple; contact is via an approved email/GitHub link rather than a form requiring validation and backend security.
- DD-6: Earlier schools are collapsed to prioritize the latest school; the complete history remains accessible by keyboard and in all three languages.

## Reused components

Shared section headings, project-card styles, language buttons and focus styles are reused throughout. Existing Smart Campus screenshot icons retain the bundled Lucide license. See LICENSES.md for every supplied image and embedded artwork limitation.
