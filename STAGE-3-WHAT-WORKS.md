# Stage 3 — What Works So Far

- **Project:** Caregiver Medicine Reminder
- **App version:** 0.3.0 — Low-Fidelity Working Prototype
- **Tested:** 30 December 2026
- **Contributor:** Anupam Yadav

## Project links

- **Hosted app:** https://anupamyadav12345.github.io/Medicine-Reminder-for-Assistant/
- **GitHub repository:** https://github.com/anupamyadav12345/Medicine-Reminder-for-Assistant

## What the prototype can do

A caregiver can enter a senior's medicine name, prescribed reminder time, food timing, active days, and schedule dates. The Home screen shows today's doses and lets the caregiver record a dose as taken. The app keeps schedules and dose records in that browser's local storage. History and Weekly Summary show the recorded doses. A duplicate medicine name prompts a warning, and the app displays an “ask your doctor or pharmacist” notice.

## How the app works

![Simple app flow diagram](docs/simple-app-flow.svg)

The caregiver uses the phone app screens. JavaScript handles navigation and dose actions, then saves data in this browser's localStorage. Optional reminders use browser notifications or voice while the app is open.

## Test run

I opened the deployed GitHub Pages app in an isolated browser session and used fictional names only. This kept the test schedule separate from the caregiver's normal browser data.

| Check | Result |
| --- | --- |
| App opens on the Home screen and shows an empty-state message | Passed |
| Add a fictional medicine with a time and “After food” timing | Passed |
| Medicine appears on Home and in the medicine list | Passed |
| Mark a dose as taken | Passed |
| Reload the page and confirm the Taken state is still present | Passed |
| Open Dose History and confirm the dose is listed | Passed |
| Add a second fictional medicine with a time more than 60 minutes in the past | Passed — it appeared as Missed |
| Open Weekly Summary and confirm counts and dose list | Passed — 1 Taken and 1 Missed |
| Enter a name matching an existing medicine (case-insensitive) | Passed — duplicate confirmation appeared; the test was cancelled without saving a duplicate |
| JavaScript syntax check for all 13 files under `src/` | Passed |
| `git diff --check` | Passed |

![Stage 3 test journey](docs/stage-3-test-journey.svg)

## Test flow image

The diagram above summarizes the fictional end-to-end checks. It is a test-flow diagram, not a screenshot of the app. A weekly-summary screen capture was also reviewed during testing.

## Known limits

- Browser notifications and spoken prompts depend on browser support and permission. The app checks reminders only while its page is open; reminders are not reliable after the browser is closed or suspended.
- Data is stored per browser profile on one device. It is not synced or automatically shared with a caregiver's family member or doctor.
- The “Missed” status is a prototype logging rule that appears 60 minutes after the scheduled time. It is not medical advice.
- The share button was not used in this test, so no report was sent outside the app.
- Android and iPhone device testing is still needed. This test used a desktop browser.
- Use made-up medicine details for demos. The app does not recommend medicines or doses; ask a doctor or pharmacist about schedule changes.


