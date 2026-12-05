# Pending tests (not represented as PASS or FAIL)

## T-14 — Rendering
- Steps: View the KK version in the sandbox browser.
- Expected: Kazakh letters render correctly.
- Actual observation: Kazakh-specific letters showed as empty boxes in the headless sandbox, which lacks fonts with these glyphs. Site uses system fonts only; not reproducible without a real device.
- Follow-up: Pending: check on a real phone and laptop.

## T-15 — Deployment
- Steps: Upload src/ to InfinityFree htdocs; open the site over HTTPS.
- Expected: Site loads over HTTPS as plain files.
- Actual observation: Not performed in this stage.
- Follow-up: Pending: deployment by Aruzhan.
