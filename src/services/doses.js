// Records caregiver-confirmed doses and calculates the display status.
import { read, write } from "../storage.js";

const MISSED_AFTER_MILLISECONDS = 60 * 60 * 1000;

export function getDoseStatus(scheduledDose, currentTime = new Date()) {
  const savedDose = read().doses.find(dose =>
    dose.medicineId === scheduledDose.medicineId &&
    dose.date === scheduledDose.date &&
    dose.time === scheduledDose.time
  );
  if (savedDose?.taken) return "taken";
  const scheduledTime = new Date(scheduledDose.date + "T" + scheduledDose.time + ":00");
  return currentTime.getTime() - scheduledTime.getTime() > MISSED_AFTER_MILLISECONDS
    ? "missed"
    : "upcoming";
}

export function recordDoseAsTaken(scheduledDose) {
  const savedData = read();
  const savedDoseIndex = savedData.doses.findIndex(dose =>
    dose.medicineId === scheduledDose.medicineId &&
    dose.date === scheduledDose.date &&
    dose.time === scheduledDose.time
  );
  const doseRecord = {
    medicineId: scheduledDose.medicineId,
    date: scheduledDose.date,
    time: scheduledDose.time,
    taken: true,
    recordedAt: new Date().toISOString()
  };
  if (savedDoseIndex === -1) savedData.doses.push(doseRecord);
  else savedData.doses[savedDoseIndex] = doseRecord;
  return write(savedData);
}
// Compatibility exports used by screen modules.
export const status = getDoseStatus;
export const markTaken = recordDoseAsTaken;
