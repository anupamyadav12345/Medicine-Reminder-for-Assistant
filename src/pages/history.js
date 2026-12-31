// Shows the dose schedule and its status for the last seven days.
import { between } from "../services/medicines.js";
import { status } from "../services/doses.js";
import { today, time, esc } from "../utils.js";
import { badge } from "../components/layout.js";

function getHistoryStartDate() {
  // Go back six days so the start date and today make a seven-day range.
  const firstDay = new Date(today() + "T12:00:00");
  firstDay.setDate(firstDay.getDate() - 6);
  return new Date(
    firstDay.getTime() - firstDay.getTimezoneOffset() * 60_000
  ).toISOString().slice(0, 10);
}

export function render() {
  // Load the last seven days and show each dose with its current status.
  const historyRows = between(getHistoryStartDate(), today()).reverse();
  const historyContent = historyRows.length
    ? historyRows.map(dose =>
      '<div class="row"><div><b>' + esc(dose.date) + ' · ' + time(dose.time) +
      '</b><small>' + esc(dose.medicineName) + ' · ' + esc(dose.food) +
      '</small></div>' + badge(status(dose)) + '</div>'
    ).join("")
    : '<p class="muted">No scheduled doses in the last seven days.</p>';

  return '<div class="heading"><h1>Dose history</h1>' +
    '<a class="button" href="#/summary">Weekly summary</a></div>' +
    '<section class="panel">' + historyContent + '</section>' +
    '<p class="muted">A dose is shown as missed 60 minutes after its scheduled time if it has not been marked taken.</p>';
}
