// Lists saved schedules and gives the caregiver a direct edit link.
import { listMedicines } from "../services/medicines.js";
import { esc, time } from "../utils.js";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function render() {
  // Turn each saved schedule into a card with its times, days, and edit link.
  const medicineCards = listMedicines().map(medicine =>
    '<section class="panel medicine-card"><div><h2>' + esc(medicine.name) +
    '</h2><p>' + medicine.times.map(reminderTime =>
      time(reminderTime.time) + " · " + esc(reminderTime.food)
    ).join("<br>") + '</p><small>' +
    medicine.days.map(dayNumber => weekdays[dayNumber]).join(" · ") +
    '</small></div><a class="button" href="#/medicines/edit?id=' +
    encodeURIComponent(medicine.id) + '">Edit schedule</a></section>'
  ).join("");

  return '<div class="heading"><div><small>SCHEDULES</small><h1>Medicines</h1>' +
    '<p>Schedules entered by the caregiver.</p></div>' +
    '<a class="button primary" href="#/medicines/new">＋ Add medicine</a></div>' +
    (medicineCards || '<section class="panel empty"><h2>No medicines added</h2>' +
      '<p>Add the schedule from a trusted source.</p></section>');
}
