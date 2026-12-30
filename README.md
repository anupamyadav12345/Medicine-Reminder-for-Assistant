# Caregiver Medicine Reminder

A Stage 3 browser prototype for one caregiver and one senior's medicine schedule. It uses vanilla HTML, CSS, and JavaScript. There is no backend; schedule data stays in this browser's local storage.

**App version:** `0.3.0` — **Stage 3: Low-Fidelity Working Prototype**

**Local storage schema:** `v1` (this is the saved-data format version, not the app stage).

## Contributor

- Anupam Yadav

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

## Rendering and navigation architecture

### Why the screens use `innerHTML`

This is a small, framework-free prototype, so each page module builds the HTML for its screen and returns it as a string. `app.js` puts that screen inside the shared layout and replaces the contents of `#app`. It then calls the page's `bind()` function to attach the buttons and form handlers for the newly rendered screen.

This keeps the first version easy to follow: page markup lives in `src/pages/`, shared navigation lives in `src/components/layout.js`, and schedule or dose operations live in `src/services/`. The trade-off is that a screen is rebuilt after navigation or refresh, so unsaved form edits are not preserved. Dynamic text from storage is escaped with the helper in `src/utils.js` before it is placed into HTML.

### Why navigation uses URL hash routes

The app is a static set of files and has no backend router. Links such as `#/home`, `#/history`, and `#/medicines/edit?id=...` let the browser switch screens without requesting a new HTML page from a server. This works with simple static hosting, including GitHub Pages, and gives each screen a URL that the browser Back and Forward buttons can follow.

The `hashchange` listener in `src/router.js` asks `app.js` to render the route again. `route()` reads the path and query parameters from the hash; `app.js` matches the path against its `pages` map and uses the Home page if the route is not found. After a caregiver marks a dose taken, `refresh()` dispatches the same event to redraw the current screen without changing the URL.

### App control flow

```mermaid
flowchart TD
    A[index.html loads src/app.js] --> B[app.js imports router, layout, pages, and reminder service]
    B --> C[Register render with router.listen]
    B --> D[Run render once at startup]
    D --> E[router.route reads location.hash and params]
    E --> F[app.js selects a module from the pages map]
    F --> G[Page render builds screen HTML]
    G --> H[layout wraps it with shared navigation]
    H --> I[app.js replaces #app contents]
    I --> J[Page bind attaches form and button handlers]
    B --> R[startReminderChecks begins reminder polling]

    J --> K{Caregiver action}
    K -->|Click a navigation link| L[Browser changes location.hash]
    L --> M[router hashchange listener calls render]
    M --> E
    K -->|Save schedule| N[Form handler calls medicine service]
    N --> O[storage.js writes schedule]
    O --> P[Browser localStorage]
    N --> L
    K -->|Mark dose taken| U[Home handler calls dose service]
    U --> V[storage.js writes dose record]
    V --> P
    U --> Q[refresh dispatches hashchange]
    Q --> M
```

### Main module connections

```mermaid
flowchart LR
    HTML[index.html] --> APP[src/app.js]
    APP --> ROUTER[src/router.js]
    APP --> PAGES[src/pages/*]
    APP --> LAYOUT[src/components/layout.js]
    PAGES --> SERVICES[src/services/*]
    SERVICES --> STORAGE[src/storage.js]
    STORAGE --> LOCAL[(Browser localStorage)]
    SERVICES --> REMINDERS[Browser notifications and speech]
    PAGES --> SHARE[Web Share or clipboard]
```

## Run locally

Open the project in VS Code and start it with the Live Server extension. Open the `index.html` URL shown by Live Server.

## Reviewer walkthrough

Use fictional demo data only. A quick end-to-end check:

1. Open **Medicines → Add medicine**. Enter a made-up name such as `Demo medicine`, keep the start date as today, choose a reminder time later today, and leave the selected weekdays checked.
2. Save the schedule and open **Home**. The medicine should appear under today's doses with a **Mark as taken** action.
3. Click **Mark as taken**. The dose should immediately show **Taken**. Reload the page; it should still show **Taken** because the record is stored in this browser.
4. Open **History** and **Summary**. The dose should appear in both, and the Summary count should include it. Add a caregiver note and click **Share summary** to open the device share sheet or copy the report where supported.

To see a **Missed** status, create a separate made-up schedule for a time more than 60 minutes in the past and leave it unmarked. The app calculates that status automatically. This is only a prototype logging rule.

## Checks performed

- JavaScript syntax check passed for all files under `src/`.
- `git diff --check` passed.
- Manually opened the updated weekly summary and dose history screens in Chrome and confirmed the counts, dose entries, and readable separators render.

## Future work

The next work is to prepare the prototype for final submission:

1. Try the main caregiver journey with three seniors or caregivers using fictional schedules. Note any parts that are hard to read or understand, then make improvements from their feedback.
2. Check the layout, touch targets, browser notifications, and voice prompts on Android and iPhone browsers. Keep the limitation clear if reminders do not run when the browser is closed or suspended.
3. Recheck schedule editing, duplicate warnings, duplicate-time validation, taken and missed statuses, history, summary counts, and sharing on a clean demo dataset.
4. Host the static app over HTTPS and add the repository and hosted links to the submission.
5. Record the final demo video (at least three minutes) and include a short user guide with the final submission.

## Known prototype limits

- Data is local to one browser profile and is not backed up or shared automatically.
- Reminders are checked only while this page is open; reliable background phone reminders would need a service worker and platform testing.
- Missed status is calculated automatically after 60 minutes and can differ from a caregiver's real-world record.
- The app is a schedule and logging tool only; it does not provide medical advice.
