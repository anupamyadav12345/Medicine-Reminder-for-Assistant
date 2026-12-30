# Caregiver Medicine Reminder

A Stage 3 browser prototype for one caregiver and one senior's medicine schedule. It uses vanilla HTML, CSS, and JavaScript. There is no backend; schedule data stays in this browser's local storage.

## What works so far

- Add and edit medicine schedules with a start date, optional end date, days of the week, and one or more reminder times.
- Warn when a medicine with the same name is already scheduled. Duplicate reminder times in one schedule are rejected.
- See today's scheduled doses and mark a dose as taken. The taken status is stored on this device and appears in History and the weekly summary.
- See a dose as missed after 60 minutes if it has not been marked taken. This is a prototype tracking rule, not medical guidance.
- Review the last seven days in Dose History and Weekly Summary, including taken, missed, and upcoming counts.
- Add a caregiver note and share the weekly counts and dose list with the phone's share sheet. If sharing is unavailable, the app copies the summary to the clipboard when the browser supports it.
- Enable browser notifications and spoken reminders while the app is open.
- Use the responsive caregiver screens on a phone or computer.

## Privacy and safe use

All schedule and dose data stays in the current browser on this device. It is not uploaded or synced to another device. Use fictional demo details for testing. The app does not recommend medicines or doses; follow the schedule provided by a doctor or pharmacist. For medicine questions or changes, ask a doctor or pharmacist.

Browser notifications and voice prompts depend on browser support and permission. Reminder checks run only while the app is open; they are not reliable when the browser is closed or suspended.

## Project structure

- `index.html` provides the page shell and loads the app.
- `src/app.js` connects the page modules and shared layout.
- `src/router.js` handles hash-based navigation without full page loads.
- `src/pages/` contains the Home, Medicine List, Add/Edit, History, and Summary screens.
- `src/components/layout.js` provides shared navigation and status badges.
- `src/services/` contains medicine schedule, dose status, and reminder logic.
- `src/storage.js` is the only module that reads or writes the app's local storage.
- `src/styles.css` contains responsive visual styles.

## Run locally

Open the project in VS Code and start it with the Live Server extension. Open the `index.html` URL shown by Live Server.

## Checks performed

- JavaScript syntax check passed for all files under `src/`.
- `git diff --check` passed.
- Manually opened the updated weekly summary and dose history screens in Chrome and confirmed the counts, dose entries, and readable separators render.

## Known prototype limits

- Data is local to one browser profile and is not backed up or shared automatically.
- Reminders are checked only while this page is open; reliable background phone reminders would need a service worker and platform testing.
- Missed status is calculated automatically after 60 minutes and can differ from a caregiver's real-world record.
- The app is a schedule and logging tool only; it does not provide medical advice.
