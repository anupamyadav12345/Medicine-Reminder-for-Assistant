// Adds or edits a caregiver-entered schedule with one or more reminder times.
import {
  findMedicine,
  saveMedicineSchedule,
  hasDuplicateName
} from "../services/medicines.js";
import { today, esc } from "../utils.js";

const weekdayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function renderTimeRow(reminderTime) {
  // Show the saved 24-hour time as an easy-to-edit hour, minute, and AM/PM.
  const savedHour = Number((reminderTime.time || "08:00").split(":")[0]);
  const savedMinute = Number((reminderTime.time || "08:00").split(":")[1]);
  const displayHour = savedHour % 12 || 12;
  const displayPeriod = savedHour >= 12 ? "PM" : "AM";
  const beforeFoodSelected = reminderTime.food === "Before food" ? "selected" : "";
  const afterFoodSelected = reminderTime.food === "After food" ? "selected" : "";
  const unspecifiedSelected = reminderTime.food === "Not specified" ? "selected" : "";

  return '<div class="time-row">' +
    '<label class="time-entry">Reminder time<span class="time-input-wrap">' +
    '<input name="hour" type="number" min="1" max="12" inputmode="numeric" ' +
    'aria-label="Hour" value="' + displayHour + '" required>' +
    '<span class="time-separator" aria-hidden="true">:</span>' +
    '<input name="minute" type="number" min="0" max="59" inputmode="numeric" ' +
    'aria-label="Minute" value="' + String(savedMinute).padStart(2, "0") + '" required>' +
    '<select name="period" aria-label="AM or PM"><option ' +
    (displayPeriod === "AM" ? "selected" : "") + '>AM</option><option ' +
    (displayPeriod === "PM" ? "selected" : "") + '>PM</option></select>' +
    '<button type="button" class="remove-time" aria-label="Remove this reminder time">Remove</button>' +
    '</span></label>' +
    '<label>Food timing<select name="food">' +
    '<option value="Before food" ' + beforeFoodSelected + '>Before food</option>' +
    '<option value="After food" ' + afterFoodSelected + '>After food</option>' +
    '<option value="Not specified" ' + unspecifiedSelected + '>Not specified</option>' +
    '</select></label></div>';
}

function renderWeekdayChoices(selectedDays) {
  return weekdayLabels.map((weekdayLabel, weekdayNumber) =>
    '<label><input type="checkbox" name="day" value="' + weekdayNumber + '" ' +
    (selectedDays.includes(weekdayNumber) ? "checked" : "") + '>' +
    weekdayLabel + '</label>'
  ).join("");
}

export function render(routeParameters) {
  // Use the saved schedule for editing, or start with a blank schedule.
  const medicineId = routeParameters.get("id") || "";
  const medicineToEdit = medicineId ? findMedicine(medicineId) : null;
  const schedule = medicineToEdit || {
    name: "",
    times: [{ time: "08:00", food: "Not specified" }],
    days: [0, 1, 2, 3, 4, 5, 6],
    start: today(),
    end: ""
  };

  const timeRows = schedule.times.map(reminderTime => renderTimeRow(reminderTime)).join("");

  return '<div class="heading"><div><small>CAREGIVER SETUP</small>' +
    '<h1>' + (medicineToEdit ? "Edit schedule" : "Add medicine") + '</h1>' +
    '<p>Enter the schedule from a trusted source.</p></div></div>' +
    '<form id="medicine-form" class="panel form">' +
    '<label>Medicine name<input name="name" maxlength="80" value="' +
    esc(schedule.name) + '" required></label>' +
    '<div class="grid">' +
    '<label>Schedule starts<input type="date" name="start" value="' +
    (schedule.start || today()) + '" required></label>' +
    '<label>Schedule ends (optional)<input type="date" name="end" value="' +
    (schedule.end || "") + '"></label></div>' +
    '<fieldset><legend>Reminder times</legend>' +
    '<div id="reminder-time-rows">' + timeRows + '</div>' +
    '<button type="button" class="link-button" id="add-reminder-time">＋ Add another time</button>' +
    '</fieldset>' +
    '<fieldset><legend>Days of the week</legend><div class="days">' +
    renderWeekdayChoices(schedule.days) + '</div></fieldset>' +
    '<p class="notice">This app does not recommend medicines or doses. Ask your doctor or pharmacist about changes.</p>' +
    '<p id="form-error" class="error" aria-live="polite"></p>' +
    '<div class="actions"><a class="button" href="#/medicines">Cancel</a>' +
    '<button type="submit" class="button primary">Save schedule</button></div></form>';
}

export function bind(rootElement, routeParameters) {
  // Add click and submit actions after the form appears on the page.
  const timeRowsContainer = rootElement.querySelector("#reminder-time-rows");
  const formElement = rootElement.querySelector("#medicine-form");

  function bindRemoveButtons() {
    timeRowsContainer.querySelectorAll(".remove-time").forEach(removeButton => {
      removeButton.onclick = () => removeButton.closest(".time-row").remove();
    });
  }

  rootElement.querySelector("#add-reminder-time").onclick = () => {
    const newReminderTime = renderTimeRow({ time: "19:00", food: "Not specified" });
    timeRowsContainer.insertAdjacentHTML("beforeend", newReminderTime);
    bindRemoveButtons();
  };

  bindRemoveButtons();

  formElement.onsubmit = event => {
    event.preventDefault();

    const medicineName = formElement.elements.name.value.trim();
    const medicineId = routeParameters.get("id") || "";
    const endDate = formElement.elements.end.value;
    const startDate = formElement.elements.start.value;
    const errorMessage = rootElement.querySelector("#form-error");

    if (hasDuplicateName(medicineName, medicineId)) {
      const shouldContinue = confirm(
        "A schedule with this medicine name already exists. Review it carefully with a doctor or pharmacist. Save another schedule?"
      );
      if (!shouldContinue) return;
    }

    if (endDate && endDate < startDate) {
      errorMessage.textContent = "The end date must be on or after the start date.";
      return;
    }

    const reminderTimes = [...timeRowsContainer.querySelectorAll(".time-row")].map(timeRow => {
      const hour = Number(timeRow.querySelector('[name="hour"]').value);
      const minute = Number(timeRow.querySelector('[name="minute"]').value);
      const period = timeRow.querySelector('[name="period"]').value;

      if (hour < 1 || hour > 12 || minute < 0 || minute > 59) return null;

      // Store times as HH:mm; adding 12 changes afternoon and evening to 24-hour time.
      const savedHour = (hour % 12) + (period === "PM" ? 12 : 0);
      return {
        time: String(savedHour).padStart(2, "0") + ":" + String(minute).padStart(2, "0"),
        food: timeRow.querySelector('[name="food"]').value
      };
    });
    if (reminderTimes.some(reminderTime => reminderTime === null)) {
      errorMessage.textContent = "Enter an hour from 1 to 12 and minutes from 00 to 59.";
      return;
    }
    const uniqueReminderTimes = new Set(reminderTimes.map(reminderTime => reminderTime.time));
    if (uniqueReminderTimes.size !== reminderTimes.length) {
      errorMessage.textContent = "Each reminder time must be different.";
      return;
    }
    const selectedWeekdays = [...formElement.querySelectorAll('[name="day"]:checked')]
      .map(dayCheckbox => Number(dayCheckbox.value));

    const scheduleInput = {
      name: medicineName,
      start: startDate,
      end: endDate,
      times: reminderTimes,
      days: selectedWeekdays
    };

    const saveResult = saveMedicineSchedule(scheduleInput, medicineId);
    if (saveResult.ok) location.hash = "#/medicines";
    else errorMessage.textContent = saveResult.message;
  };
}
