// Handles medicine schedules and turns them into dated dose occurrences.
import { read, write } from "../storage.js";

export function listMedicines() {
  return read().medicines.sort((firstMedicine, secondMedicine) =>
    firstMedicine.name.localeCompare(secondMedicine.name)
  );
}

export function findMedicine(medicineId) {
  return listMedicines().find(medicine => medicine.id === medicineId) || null;
}

export function hasDuplicateName(medicineName, currentMedicineId = "") {
  const normalizedName = medicineName.trim().toLowerCase();
  return listMedicines().some(medicine =>
    medicine.id !== currentMedicineId &&
    medicine.name.trim().toLowerCase() === normalizedName
  );
}

export function saveMedicineSchedule(scheduleInput, currentMedicineId = "") {
  if (!scheduleInput.name.trim()) return { ok: false, message: "Enter a medicine name." };
  if (!scheduleInput.times.length || !scheduleInput.days.length) {
    return { ok: false, message: "Add a time and choose at least one day." };
  }
  const savedData = read();
  const existingMedicine = savedData.medicines.find(medicine => medicine.id === currentMedicineId);
  const medicineToSave = {
    ...scheduleInput,
    id: existingMedicine?.id || crypto.randomUUID(),
    createdAt: existingMedicine?.createdAt || new Date().toISOString()
  };
  if (existingMedicine) Object.assign(existingMedicine, medicineToSave);
  else savedData.medicines.push(medicineToSave);
  return write(savedData);
}

export function getScheduleForDate(dateString) {
  const weekdayNumber = new Date(dateString + "T12:00:00").getDay();
  return listMedicines().flatMap(medicine => {
    const beforeStart = medicine.start && dateString < medicine.start;
    const afterEnd = medicine.end && dateString > medicine.end;
    if (beforeStart || afterEnd || !medicine.days.includes(weekdayNumber)) return [];
    return medicine.times.map(reminderTime => ({
      medicineId: medicine.id,
      medicineName: medicine.name,
      date: dateString,
      time: reminderTime.time,
      food: reminderTime.food
    }));
  }).sort((firstDose, secondDose) => firstDose.time.localeCompare(secondDose.time));
}

export function getSchedulesBetween(startDate, endDate) {
  const scheduledDoses = [];
  const currentDate = new Date(startDate + "T12:00:00");
  const lastDate = new Date(endDate + "T12:00:00");
  while (currentDate <= lastDate) {
    const localDate = new Date(currentDate.getTime() - currentDate.getTimezoneOffset() * 60000)
      .toISOString().slice(0, 10);
    scheduledDoses.push(...getScheduleForDate(localDate));
    currentDate.setDate(currentDate.getDate() + 1);
  }
  return scheduledDoses;
}
// Compatibility exports used by screen modules.
export const get = findMedicine;
export const save = saveMedicineSchedule;
export const duplicate = hasDuplicateName;
export const between = getSchedulesBetween;
export const forDate = getScheduleForDate;
export const list = listMedicines;
