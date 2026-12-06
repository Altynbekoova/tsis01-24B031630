---
id: 6
date: 2026-12-06
tool: Codex
model: not exposed
stage: review
---
## Prompt summary

Historical review-stage request to finish the project, recover evidence and leave approval/launch pending at that time. The exact prompt and original review artifact below are preserved as historical evidence. Current author-reviewed decisions are in docs/05_ai_review.md: 4 accepted, 1 corrected and 1 rejected. Deployment and manual testing were subsequently completed; the quoted artifact is not the current status.

## Exact prompt

Continuing from [Переведи инструкцию задания](chatgpt-conversation://6b11c309-6558-83ed-b278-301bb8e5ce85): Finish the current TSIS project website and as much submission documentation as can honestly be completed now, based on this chat and attached TSIS #01 Submission Guide PDF. Work from the latest updated TSIS folder on user's machine /Users/admin/Desktop/software (check actual path) or the latest Work artifact, not stale GitHub main. Apply all agreed edits: portrait IMG_0316.jpg (strip metadata), remove Lucy from hero, Education KBTU/SITE/5th semester and Lyceum 178 prominent, other schools collapsed, Activities & Achievements fifth semester, merge AI filmmaking into Higgsfield hackathon, explicitly name SOUL CAMP and separate Valerie correctly, honest completed status; preserve 3 languages, 8 data-section markers, responsive layout, local assets and privacy. Use actual image files provided. Complete AI review with genuine findings and proposed accepted/corrected/rejected decisions for user review (no invented approvals), reconstruct actual exact prompts and complete responses only where available in chat, fix FR/US/AC hierarchy and stale docs, run automated checks, preserve old manual results as historical, leave manual and hosted checks pending, prepare remaining report materials as far as evidence permits. User wants to inspect site before GitHub upload; do not push or deploy until user checks. Read exact attached guide and main Lesson 14 source if accessible. Be quick, provide ready-to-use local changes or downloadable ZIP and concise checklist; no fake test results.

## Complete response

The complete original authored review artifact is reproduced below from the earlier version of docs/05_ai_review.md. It is historical review evidence, not the complete assistant/tool transcript and not the current author-reviewed decision record.

# Agentic code review - proposed decisions

Date: 6 December 2026. Reviewer: Codex (model identifier not exposed). Scope: latest Desktop/software project copied into this delivery, code, requirements, assets and documentation. Review request is the current user instruction; no independent second agent or teacher approval is claimed.

The decision words below are **proposals for the student's review**, not recorded student approvals. Corrections were implemented under the user's general instruction to finish the project. The assignment's required 3 accepted / 1 corrected / 1 rejected personal evaluation remains pending until Aruzhan reviews these proposals.

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Correct the reversed FR/US/AC hierarchy and add missing stories for language persistence and activities. | accepted (proposed) | Existing FR rows pointed to US and AC to FR/NFR, contrary to the exact guide. The new roots and parent types make traceability unambiguous. | docs/requirements.csv; scripts/verify-docs.py |
| R-02 | Remove portrait metadata before putting the requested image in the hero. | accepted (proposed) | The original personal photo need not expose camera or location metadata. A fresh RGB JPEG retains the actual photo. | src/assets/portrait.jpg; asset-manifest.json; metadata check |
| R-03 | Keep previous test evidence as historical and generate a distinct current regression record. | accepted (proposed) | The inherited tests describe five cards and earlier layout/content. Reusing them as current PASS would be misleading. | docs/evidence/historical/tests.csv; current/browser-results.json; docs/tests.csv |
| R-04 | Mark all six projects Completed. | corrected (proposed) | Earlier records support five completed academic projects/concepts, but the later Music Player upload only proves an interface study. Use Completed for three academic projects, Completed concept for Lucy/Valerie, Interface study for Music Player. | src/index.html; i18n.js; historical stage3-testing.md; content inventory |
| R-05 | Remove Vite and package files because the deployed site needs no build step. | rejected (proposed) | Review considered this simplification, but Vite is optional development tooling, not a runtime dependency. Removing it would discard an existing preview workflow without reducing deployed dependencies. Keep the plain-file deployment instructions explicit. | package.json; vite.config.mjs; README.md; src/index.html |
| R-06 | Remove a duplicate closing em tag in the English hero fallback. | accepted (proposed) | Browser error recovery hid malformed source markup. The corrected fallback is valid and matches the dictionary. | src/index.html; source inspection |

## Verification and limits

The review also inspected storage exception handling, safe translation insertion, dialog fallback, menu Escape behavior, external-link rel attributes, local asset paths and required markers. Automated observations are recorded separately; no complete accessibility certification, live HTTPS test or native-speaker approval is claimed. The code intentionally keeps native details/summary instead of adding a custom accordion dependency.

## Student evaluation to complete

For each proposal, record the actual accepted/corrected/rejected decision, date, explanation in your own words and evidence you personally checked. If your decision differs, update the table and regenerate the AI evidence PDF. No signature or approval has been filled in.

## Output used

Current local source, corrected requirement hierarchy, sanitized portrait, historical/current evidence separation and proposed decisions.

## Problems found

Reversed requirement hierarchy, stale design/testing documentation, malformed hero markup, uncertain Music Player completion and incomplete original AI evidence.

## Changes made

Implemented site/document corrections; retained optional Vite development tooling; did not fabricate personal approvals or launch results.

## Verification sources

Current source; scripts/verify-static.mjs; scripts/verify-docs.py; docs/evidence/current/browser-results.json; docs/05_ai_review.md; recovered ChatGPT turns and local Git snapshot provenance.
