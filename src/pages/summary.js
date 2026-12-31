// Builds a seven-day dose report for the caregiver to review or share.
import { between } from "../services/medicines.js";
import { status } from "../services/doses.js";
import { today, time, esc } from "../utils.js";
import { badge } from "../components/layout.js";

function getWeekRange() {
  // Return the start and end dates for the latest seven calendar days.
  const endDate = today();
  const firstDay = new Date(endDate + "T12:00:00");
  firstDay.setDate(firstDay.getDate() - 6);
  const startDate = new Date(
    firstDay.getTime() - firstDay.getTimezoneOffset() * 60_000
  ).toISOString().slice(0, 10);

  return { startDate, endDate };
}

function getWeeklyDoses() {
  // Add the current Taken, Missed, or Upcoming status to each dose.
  const { startDate, endDate } = getWeekRange();
  return between(startDate, endDate).map(dose => ({
    ...dose,
    status: status(dose)
  }));
}

function makeShareText(doses, caregiverNote) {
  // Build plain text that can be sent through the phone share sheet.
  const takenCount = doses.filter(dose => dose.status === "taken").length;
  const missedCount = doses.filter(dose => dose.status === "missed").length;
  const upcomingCount = doses.filter(dose => dose.status === "upcoming").length;
  const doseLines = doses.length
    ? doses.map(dose =>
      `${dose.date} · ${time(dose.time)} · ${dose.medicineName} — ${dose.status}`
    ).join("\n")
    : "No scheduled doses in this period.";

  return [
    "Medicine schedule summary — last 7 days",
    `Taken: ${takenCount} | Missed: ${missedCount} | Upcoming: ${upcomingCount}`,
    "",
    "Dose list:",
    doseLines,
    "",
    "Caregiver note:",
    caregiverNote.trim() || "No note added.",
    "",
    "Schedule record only. For medical questions, ask a doctor or pharmacist."
  ].join("\n");
}

export function render() {
  // Show weekly totals, the dose list, and a note field for the caregiver.
  const weeklyDoses = getWeeklyDoses();
  const takenCount = weeklyDoses.filter(dose => dose.status === "taken").length;
  const missedCount = weeklyDoses.filter(dose => dose.status === "missed").length;
  const upcomingCount = weeklyDoses.filter(dose => dose.status === "upcoming").length;
  const doseRows = weeklyDoses.length
    ? weeklyDoses.map(dose =>
      '<div class="row"><div>' + esc(dose.date) + ' · ' + time(dose.time) +
      ' · ' + esc(dose.medicineName) + '</div>' + badge(dose.status) + '</div>'
    ).join("")
    : '<p class="muted">No scheduled doses in the last seven days.</p>';

  return '<div class="heading"><h1>Weekly summary</h1></div>' +
    '<section class="stats"><div>Taken<strong>' + takenCount +
    '</strong></div><div>Missed<strong class="red">' + missedCount +
    '</strong></div><div>Upcoming<strong>' + upcomingCount +
    '</strong></div></section>' +
    '<section class="panel"><h2>Dose list</h2>' + doseRows + '</section>' +
    '<section class="panel form"><label for="note">Caregiver note' +
    '<textarea id="note" placeholder="Add a note to include when you share this summary"></textarea>' +
    '</label><button id="share" class="button primary">Share summary</button>' +
    '<p id="msg" class="muted" aria-live="polite"></p></section>';
}

export function bind(root) {
  // Share the report, or copy it when this browser has no share sheet.
  root.querySelector("#share").onclick = async () => {
    const caregiverNote = root.querySelector("#note").value;
    const shareText = makeShareText(getWeeklyDoses(), caregiverNote);
    const message = root.querySelector("#msg");

    try {
      if (navigator.share) {
        await navigator.share({ title: "Medicine summary", text: shareText });
        message.textContent = "Summary shared.";
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareText);
        message.textContent = "Summary copied. You can paste it into a message.";
      } else {
        message.textContent = "Sharing is unavailable in this browser.";
      }
    } catch (error) {
      message.textContent = error.name === "AbortError"
        ? "Sharing cancelled."
        : "Could not share the summary in this browser.";
    }
  };
}
