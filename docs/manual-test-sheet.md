# Manual Testing Report

**Date:** 2026-12-06

**Testers:** Project author and one independent participant.

**Devices:** MacBook Air and smartphone.

**Desktop browser:** Google Chrome.

**Mobile browser:** Not recorded.

**Website:** https://aruzhan-portfolio.nfy.fyi/

**Testing environments:** Local development environment and production hosting on InfinityFree.

| ID | Test scenario | Actual result | Status |
|---|---|---|---|
| M-01 | Language switching | Kazakh, Russian and English displayed correctly on desktop and mobile. | PASS |
| M-02 | Education section | Previous education details expanded correctly. | PASS |
| M-03 | Navigation | Navigation controls and mobile menu operated as expected. | PASS |
| M-04 | Language persistence | Language preference was retained after refreshing, as reported by the independent tester. | PASS |
| M-05 | Keyboard accessibility | Visible keyboard focus was confirmed. Full keyboard interaction was not separately verified. | PASS (visible focus only) |
| M-06 | Image rendering | The portrait and inspected project images displayed correctly. | PASS |
| M-07 | Content and usability | No usability issues were reported by the independent participant. | PASS |
| M-08 | External links | Project links worked as reported. The university email link opened the mail application during local testing. | PASS |
| M-09 | Responsive design | Desktop and mobile layouts displayed correctly in the inspected scenarios. | PASS |
| M-10 | Production verification | The HTTPS website loaded successfully. No red console errors were visible during the incognito retest. | PASS |

## Issues Identified During Testing

During initial production testing, an outdated portrait caption was displayed in the regular browser session. Chrome DevTools also reported runtime errors.

The website was subsequently tested in an incognito session. The portrait caption displayed correctly in all three languages, and no red console errors were visible.

The results suggest that browser caching and browser extensions may have contributed to the initial issues. The exact root cause was not independently confirmed. Informational DevTools issues were not investigated further.

## External User Feedback

The independent participant confirmed that the tested website functionality worked correctly and reported no usability problems.

## Evidence

Screenshots are stored in `docs/evidence/manual/`, including desktop and mobile language views, navigation, education, keyboard focus and browser console results before and after retesting.

## Conclusion

Manual testing confirmed the functionality of the inspected scenarios on desktop and mobile devices. The production website was successfully accessed through HTTPS, and the observed caption issue was not reproduced during incognito retesting.