# Acceptance testing

Run `npm test` first, then `npm run dev` with MongoDB connected. Complete these checks before submitting the live URL.

| Scenario | Expected behavior |
|---|---|
| Signup with valid details | Student dashboard opens; account persists in MongoDB |
| Duplicate email / invalid password | Clear validation error |
| Logout and login | Session clears then restores on successful login |
| Start a new test | Exactly ten different database questions; timer begins near 10:00 |
| Select answer, refresh | Acknowledged answer persists; countdown does not reset |
| Open second tab, start test | Same active attempt is returned |
| Navigate questions and clear an answer | Navigator reflects current saved answer states |
| Submit test early | Confirmation appears; result shows score, correct answers, chosen answers and explanations |
| Submit with skipped questions | Unanswered questions score zero and appear under the unanswered filter |
| Let timer reach zero | UI auto-submits; result appears; late changes are rejected |
| Close test tab until deadline then reopen | Expired attempt appears in history with saved answers graded |
| Repeat submission | Same saved result; no duplicate history records |
| Attempt history | Scores and dates persist after logout/login; review links work |
| Sign in as student and request admin API | 403 response |
| Use two independent student accounts | Neither can access the other's attempt ID (404) |
| Admin adds valid question | Question appears in bank and is eligible for future tests |
| Admin adds duplicate options or invalid question | 400 response and clear error |
| Inspect active test API response | No correctIndex or explanation fields |
| Mobile width (375px) | Navigation, forms, exam and results are usable without page overflow |
| Disconnect network while saving | Error is shown; only acknowledged answers are scored |
| Hosted HTTPS | Signup/login cookie works; /api/health reports ok |

For timeout verification, use the real ten-minute duration in the submitted version. For local-only quick checks you can temporarily shorten `DURATION_MS` in `server/src/logic.js` and restore it before running the tests and deploying.
