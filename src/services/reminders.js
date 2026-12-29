import { forDate } from "./medicines.js";
import { status } from "./doses.js";
import { today } from "../utils.js";

const spokenReminderKey = "caregiver-reminder:voice-enabled";
const sentDoseKeys = new Set();

export function voiceIsEnabled() {
  return localStorage.getItem(spokenReminderKey) === "true";
}

export function setVoiceEnabled(enabled) {
  localStorage.setItem(spokenReminderKey, String(Boolean(enabled)));
}

function checkDueReminders() {
  const currentTime = new Date();
  for (const scheduledDose of forDate(today())) {
    const scheduledTime = new Date(scheduledDose.date + "T" + scheduledDose.time + ":00");
    const doseKey = scheduledDose.medicineId + "|" + scheduledDose.date + "|" + scheduledDose.time;
    const isReminderMinute = currentTime >= scheduledTime &&
      currentTime < new Date(scheduledTime.getTime() + 60000);

    if (!isReminderMinute || sentDoseKeys.has(doseKey) || status(scheduledDose) !== "upcoming") continue;
    sentDoseKeys.add(doseKey);
    const message = "Scheduled medicine reminder: " + scheduledDose.medicineName +
      ". Please check the caregiver's schedule.";

    if ("Notification" in window && Notification.permission === "granted") {
      new Notification("Medicine reminder", { body: message, tag: doseKey });
    }
    if (voiceIsEnabled() && "speechSynthesis" in window) {
      speechSynthesis.cancel();
      speechSynthesis.speak(new SpeechSynthesisUtterance(message));
    }
  }
}

export function startReminderChecks() {
  checkDueReminders();
  return window.setInterval(checkDueReminders, 30000);
}

export async function requestNotificationPermission() {
  if (!("Notification" in window)) return "This browser does not support notifications.";
  const permission = await Notification.requestPermission();
  return permission === "granted"
    ? "Browser notifications are enabled."
    : "Notifications were not enabled. Check browser settings.";
}