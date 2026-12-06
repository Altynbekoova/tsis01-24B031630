# Testing, Security and Quality Assurance

## 1. Testing Overview

**Testing date:** 6 December 2026

**Project:** Multilingual Personal Portfolio Website

**Testing environments:** Local development environment and production hosting on InfinityFree.

**Production URL:** https://aruzhan-portfolio.nfy.fyi/

**Participants:** Project author and one independent participant.

**Devices:** MacBook Air and smartphone.

The testing process was designed to verify functional requirements, multilingual support, responsive design, accessibility, privacy, navigation and deployment reliability.

Testing included automated browser checks, static source validation, manual user testing and post-deployment verification.

## 2. Automated Testing

Automated browser testing was conducted using Chrome 158.0.8127.108 in a headless macOS environment through a local static HTTP server.

All 16 automated browser checks and four static source checks passed successfully.

The automated testing process covered:

- Kazakh, Russian and English language switching.
- Language preference persistence after refreshing.
- Navigation across all eight website sections.
- Mobile menu functionality and focus restoration.
- Expandable education history.
- Project image dialog functionality.
- Responsive layouts and horizontal overflow.
- Image decoding and local asset availability.
- Local storage exception handling.
- Reduced-motion preferences.
- JavaScript error detection.
- English content availability when JavaScript is disabled.

Responsive testing covered six viewport widths: 320, 375, 768, 1080, 1280 and 1440 pixels. Each width was tested in all three supported languages, resulting in 18 viewport-language combinations.

No document or header overflow was detected during these automated checks.

The automated test scripts and supporting results are available in:

- `scripts/browser-check.cjs`
- `scripts/verify-static.mjs`
- `scripts/verify-docs.py`
- `docs/evidence/current/`

## 3. Requirements Traceability

| Acceptance criterion | Executed tests | Result and verification scope |
|---|---|---|
| AC-01 | C-01, M-01 | PASS: introductory content, page metadata and language switching verified in three languages. |
| AC-02 | C-02, S-03, M-02 | PASS: education content and expandable school history verified. |
| AC-03 | C-03, C-01 | PASS: automated verification of language changes and section-position preservation. |
| AC-04 | C-04, M-04 | PASS: language preference retained after refreshing in tested scenarios. |
| AC-05 | C-05 | PASS: six project cards displayed at a viewport width of 375 pixels. |
| AC-06 | C-06, M-08 | PASS within tested scope: approved contact markup verified, project links reported working and university email opened the mail application during local testing. |
| AC-07 | C-07 | PASS: privacy statements displayed in all three languages. |
| AC-08 | C-08, M-03 | PASS: mobile navigation, menu behavior and automated focus restoration verified. |
| AC-09 / NFR-01 | S-01 | PASS: six text and background color combinations met the tested contrast threshold. |
| AC-10 / NFR-02 | C-09, M-09 | PASS: responsive layouts verified through automated and manual testing. |
| AC-11 / NFR-05 | C-10 | PASS: content remained visible under reduced-motion emulation. |
| AC-12 / NFR-07 | S-02 | PARTIAL: portrait metadata removal and targeted privacy source checks verified. A comprehensive privacy audit was not conducted. |
| AC-13 | C-14 | PASS: fifth-semester information, SOUL CAMP participation and the separate Valerie concept were present. |

Each PASS result applies to the specific assertions and observations recorded during testing. It does not automatically certify every aspect of the associated requirement.

Independent native-speaker proofreading and comprehensive accessibility certification remain outside the verified scope.

## 4. Manual User and Cross-Device Testing

Manual testing was conducted by the project author and one independent participant on 6 December 2026.

The independent participant accessed the published website using a smartphone. The project author conducted additional desktop testing using Google Chrome on a MacBook Air.

The independent participant confirmed that the tested functionality worked correctly and reported no usability problems. Screenshots were collected to document the observed results.

| Test scenario | Observed result |
|---|---|
| Language switching | All three supported languages displayed correctly in the inspected views. |
| Education section | Previous education details expanded correctly. |
| Mobile navigation | The mobile navigation menu opened and displayed correctly. |
| Language persistence | The selected language was retained after refreshing, as reported by the participant. |
| Keyboard accessibility | Visible keyboard focus was confirmed. Full keyboard interaction was not separately verified. |
| Image rendering | The portrait and inspected project images displayed correctly. |
| Content readability | No readability or usability problems were reported. |
| External links | Project links were reported working. The email link opened the mail application during local testing. |
| Responsive presentation | The inspected desktop and smartphone layouts displayed correctly. |
| Production accessibility | The published website was successfully accessed through HTTPS. |

Detailed manual testing results are recorded in `docs/manual-test-sheet.md`.

Supporting screenshots are stored in `docs/evidence/manual/`.

## 5. Defect Identification and Retesting

The development and review process identified several issues requiring correction.

| Issue | Corrective action | Verification |
|---|---|---|
| Duplicate closing HTML tag | Corrected the English hero fallback markup. | Source inspection |
| Incorrect requirements hierarchy | Corrected FR, US and AC relationships. | Documentation validation |
| Outdated project descriptions and status labels | Updated content according to available project evidence. | Source and content inspection |
| Historical responsive layout issues | Improved responsive layout and navigation behavior. | Automated browser regression testing |
| Historical contrast issues | Improved the text and background color combinations. | Static contrast testing |
| Outdated portrait caption during production testing | Repeated testing in an incognito browser session. | Correct caption displayed in all three languages |
| Runtime errors in the regular browser session | Repeated console verification in an incognito session. | No red console errors visible during retesting |

Browser caching and browser extensions were considered possible contributing factors to the production issues. However, the exact root cause was not independently confirmed.

The two initial production failures were retained in the test records to preserve an accurate testing history. Neither failure was reproduced during the subsequent incognito retest.

Historical defects and earlier test results remain available in `docs/evidence/historical/`.

## 6. Security, Privacy and Dependability

The website uses a static architecture without authentication, user registration, database storage or server-side forms.

The following security and privacy measures were implemented and reviewed:

- Removal of metadata from the personal portrait.
- Use of approved public contact information.
- Validation of supported language values.
- Graceful handling of local storage exceptions.
- Local hosting of website image and script resources.
- Use of HTTPS for the production website.
- Separation of website source files from academic documentation and hosting credentials.
- Privacy information available in all three supported languages.

The automated browser checks observed no cookies or external resource requests in the tested local environment.

Authentication and server-side input validation tests were not applicable because these features were not implemented.

The security checks were limited to the documented source inspection and executed test scenarios. They do not constitute a comprehensive security audit.

## 7. Deployment Verification

The final website was published using InfinityFree free hosting.

Production verification included desktop and smartphone access, language switching, image rendering, navigation and browser console inspection.

The published website was successfully accessed through HTTPS.

An incognito browser retest confirmed that the correct portrait caption was displayed in all three languages and that no red console errors were visible.

Detailed deployment information is available in `docs/06_deployment.md`.

## 8. Testing Results Summary

| Test category | Executed | PASS | FAIL |
|---|---:|---:|---:|
| Automated browser testing | 16 | 16 | 0 |
| Static source and security checks | 4 | 4 | 0 |
| Manual testing | 10 | 10 | 0 |
| Deployment testing and retesting | 4 | 2 | 2 |
| Total | 34 | 32 | 2 |

The overall recorded pass rate was 94.12%.

Both initial deployment failures were not reproduced during subsequent retesting.

All executed test records are maintained in `docs/tests.csv`, with references to acceptance criteria, actual observations, supporting evidence and corrective actions where applicable.

## 9. Testing Evidence

The collected manual and deployment evidence includes:

- `hosted_desktop_kk.png`
- `hosted_desktop_ru.png`
- `hosted_desktop_en.png`
- `mobile_kk.jpeg`
- `mobile_ru.jpeg`
- `mobile_en.jpeg`
- `mobile_portrait.jpeg`
- `mobile_menu.jpeg`
- `mobile_education.jpeg`
- `mobile_education_expanded.jpeg`
- `desktop_projects.png`
- `desktop_activities.png`
- `desktop_email.png`
- `keyboard_focus.png`
- `console_before_retest.png`
- `console_after_retest.png`

These files are available in `docs/evidence/manual/`.

## 10. Known Testing Limitations

- Full WCAG accessibility compliance has not been independently certified.
- Comprehensive keyboard interaction and screen reader testing were not completed.
- Independent native-speaker proofreading was not conducted.
- Informational browser DevTools issues were not investigated separately.
- A comprehensive security audit was outside the scope of the project.
- Long-term hosting availability depends on the free hosting provider.

## 11. Conclusion

The testing process evaluated the functional behavior, multilingual support, responsive design, privacy measures and deployment readiness of the personal portfolio website.

A combination of automated and manual testing provided traceable evidence of the implemented functionality. The independent participant reported successful operation of the tested features, while production retesting demonstrated that the two initially observed issues were not reproduced.

The website was successfully published through InfinityFree, and its updated source code was committed to the public GitHub repository. The documented testing results support the project's readiness for academic submission within the stated verification scope.