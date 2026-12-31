import { forDate, list } from "../services/medicines.js";
import { status, markTaken } from "../services/doses.js";
import { voiceIsEnabled, setVoiceEnabled, requestNotificationPermission } from "../services/reminders.js";
import { today, time, esc } from "../utils.js";

export function render() {
  // Prepare today's doses and build the Home screen from their current status.
  const todaysDoses = forDate(today()).map(scheduledDose => ({
    ...scheduledDose, status: status(scheduledDose)
  }));
  const nextDose = todaysDoses.find(scheduledDose => scheduledDose.status !== "taken");
  const doseRows = todaysDoses.length ? todaysDoses.map(scheduledDose => {
    const action = scheduledDose.status === "upcoming"
      ? '<button class="button" data-taken="' + scheduledDose.medicineId + "|" +
        scheduledDose.date + "|" + scheduledDose.time + '">Mark taken</button>'
      : '<span class="badge ' + scheduledDose.status + '">' +
        (scheduledDose.status === "taken" ? "✓ Taken" : "! Missed") + "</span>";
    return '<article class="row"><div><b>' + esc(scheduledDose.medicineName) +
      '</b><small>' + time(scheduledDose.time) + " · " + esc(scheduledDose.food) +
      "</small></div>" + action + "</article>";
  }).join("") : '<p class="muted">No schedule yet. Add one to begin.</p>';

  return '<div class="heading"><div><small>CAREGIVER VIEW</small><h1>Today’s schedule</h1></div>' +
    '<a class="button primary" href="#/medicines/new">＋ Add medicine</a></div>' +
    '<div class="notice">Use the prescribed schedule. This app does not suggest medicines or doses.</div>' +
    (nextDose ? '<section class="next"><small>NEXT SCHEDULED</small><h2>' +
      esc(nextDose.medicineName) + "</h2>" + time(nextDose.time) + " · " + esc(nextDose.food) +
      '<p><button class="button primary" data-taken="' + nextDose.medicineId + "|" +
      nextDose.date + "|" + nextDose.time + '">Mark as taken</button></p></section>' : "") +
    '<section class="panel"><h2>Today’s doses</h2>' + doseRows + '</section>' +
    '<section class="panel"><h2>Medicine list</h2>' +
    list().map(medicine => '<p>' + esc(medicine.name) + ' · <a href="#/medicines/edit?id=' +
      medicine.id + '">Edit</a></p>').join("") + '</section>' +
    '<section class="panel"><h2>Phone reminders</h2>' +
    '<p class="muted">Reminders check while this app is open.</p>' +
    '<button class="button" id="enable-notifications">Enable notifications</button> ' +
    '<button class="button" id="toggle-voice">Voice prompts: ' +
    (voiceIsEnabled() ? "On" : "Off") + '</button><p id="reminder-message"></p></section>';
}

export function bind(root, routeParams, refreshScreen) {
  // Connect the buttons after the screen HTML has been placed on the page.
  root.querySelectorAll("[data-taken]").forEach(button => button.onclick = () => {
    const [medicineId, dateString, timeString] = button.dataset.taken.split("|");
    markTaken({ medicineId, date: dateString, time: timeString });
    refreshScreen();
  });
  root.querySelector("#enable-notifications").onclick = async () => {
    root.querySelector("#reminder-message").textContent = await requestNotificationPermission();
  };
  root.querySelector("#toggle-voice").onclick = () => {
    setVoiceEnabled(!voiceIsEnabled());
    refreshScreen();
  };
}
