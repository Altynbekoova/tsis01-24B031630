# Deployment and Launch Evidence

## 1. Deployment Status

**Status:** Successfully deployed.

**Deployment date:** 6 December 2026.

**Hosting provider:** InfinityFree.

**Public website:** https://aruzhan-portfolio.nfy.fyi/

**GitHub repository:** https://github.com/Altynbekoova/tsis01-24B031630

**Hosting plan:** Free hosting and free subdomain.

**Authentication:** Not implemented or required.

## 2. Deployment Process

The website was deployed as a static application using HTML, CSS and JavaScript. No production build or server-side configuration was required.

The deployment process included:

1. Creating an InfinityFree hosting account and registering a free subdomain.
2. Uploading the contents of the src/ directory to the htdocs directory.
3. Preserving the relative paths of CSS, JavaScript and image assets.
4. Verifying public website accessibility through HTTPS.
5. Updating the hosted website with the final personalized version.
6. Committing and pushing the updated source code to the existing public GitHub repository.
7. Conducting desktop and mobile testing.

Documentation, AI exchanges and submission metadata were kept outside the public hosting directory.

## 3. Post-Deployment Verification

| Verification | Result |
|---|---|
| Public website accessibility | PASS |
| HTTPS connection | PASS |
| Kazakh language display | PASS |
| Russian language display | PASS |
| English language display | PASS |
| Desktop layout | PASS |
| Mobile layout | PASS |
| Mobile navigation menu | PASS |
| Expandable education history | PASS |
| Portrait and inspected image assets | PASS |
| Tested project links | PASS |
| Visible keyboard focus | PASS |
| Browser console during incognito retesting | No visible errors |

An independent participant tested the published website on a mobile device. Additional desktop verification was conducted by the project author using Google Chrome.

## 4. Deployment Issues and Retesting

During initial deployment verification, an outdated portrait caption appeared in the regular browser session. Chrome DevTools also displayed runtime errors.

Retesting was performed in an incognito browser session. The correct portrait caption appeared in Kazakh, Russian and English, and no red console errors were visible.

Browser caching and browser extensions were identified as possible contributing factors. The exact root cause was not independently confirmed.

## 5. Deployment Evidence

Supporting screenshots are stored in docs/evidence/manual/.

- hosted_desktop_kk.png
- hosted_desktop_ru.png
- hosted_desktop_en.png
- mobile_kk.jpeg
- mobile_ru.jpeg
- mobile_en.jpeg
- mobile_menu.jpeg
- mobile_education_expanded.jpeg
- keyboard_focus.png
- console_before_retest.png
- console_after_retest.png

## 6. Security and Privacy

The website is publicly accessible and does not require user registration, authentication or database storage.

Hosting credentials are not required to access the website. Only approved public content is included in the deployed application.

The website uses local storage to remember the selected language preference.

## 7. Known Limitations

- Hosting availability depends on the free hosting provider.
- Previously cached resources may temporarily display outdated content.
- Full WCAG compliance has not been independently certified.
- Informational browser DevTools issues were not investigated separately.

## 8. Release Information

**Source code commit:** e353dc8cd33165012187294532166b103087ab1e

**Release tag:** v1.0

The completed submission is identified by release tag v1.0. Its full commit SHA is provided in the submission form.

## 9. Conclusion

The personal portfolio website was successfully published using InfinityFree hosting. Post-deployment testing confirmed public accessibility, multilingual functionality and responsive presentation across the inspected desktop and mobile scenarios. The deployment process was documented with screenshots and GitHub version history.