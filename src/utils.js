// Small helpers shared by screen modules.
export function today() {
  const localTime = new Date(Date.now() - new Date().getTimezoneOffset() * 60000);
  return localTime.toISOString().slice(0, 10);
}
export function formatTime(timeValue) {
  const [hour, minute] = timeValue.split(":").map(Number);
  const dateWithTime = new Date();
  dateWithTime.setHours(hour, minute, 0, 0);
  return new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(dateWithTime);
}
export function escapeHTML(textValue = "") {
  const specialCharacters = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(textValue).replace(/[&<>"']/g, character => specialCharacters[character]);
}
export const time = formatTime;
export const esc = escapeHTML;
