export const BOOKING_TIME_SLOTS = ["10:00 AM", "11:30 AM", "02:00 PM", "03:30 PM", "05:00 PM"];
export const BOOKING_BASE_TIME_ZONE = "Asia/Kolkata";

export const BOOKING_TIMEZONES = [
  { label: "India Standard Time (IST)", city: "Mumbai", timeZone: "Asia/Kolkata" },
  { label: "Pacific Time (PT)", city: "San Francisco", timeZone: "America/Los_Angeles" },
  { label: "Eastern Time (ET)", city: "New York", timeZone: "America/New_York" },
  { label: "Central European Time (CET/CEST)", city: "Paris", timeZone: "Europe/Paris" },
  { label: "Greenwich Mean Time (GMT/BST)", city: "London", timeZone: "Europe/London" },
];

export function formatLocalDate(year, monthIndex, day) {
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function isBookableDate(dateString, today = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) return false;
  const [year, month, day] = dateString.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return false;

  const todayParts = new Intl.DateTimeFormat("en", {
    timeZone: BOOKING_BASE_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(today).reduce((parts, part) => {
    if (part.type !== "literal") parts[part.type] = Number(part.value);
    return parts;
  }, {});
  const todayUtc = new Date(Date.UTC(todayParts.year, todayParts.month - 1, todayParts.day));
  const daysAhead = Math.floor((date.getTime() - todayUtc.getTime()) / 86400000);
  return daysAhead >= 1 && daysAhead <= 90 && date.getUTCDay() !== 0 && date.getUTCDay() !== 6;
}

export function formatSlotForTimeZone(dateString, timeSlot, timeZone = BOOKING_BASE_TIME_ZONE) {
  if (!dateString || !timeSlot) return timeSlot || "";
  const match = timeSlot.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return timeSlot;
  const [, hourText, minuteText, meridiem] = match;
  let hour = Number(hourText) % 12;
  if (meridiem.toUpperCase() === "PM") hour += 12;
  const [year, month, day] = dateString.split("-").map(Number);
  // Stored slots are local business times in Kolkata (UTC+05:30).
  const utcTime = Date.UTC(year, month - 1, day, hour, Number(minuteText)) - (5 * 60 + 30) * 60000;
  return new Intl.DateTimeFormat("en", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZoneName: "short",
  }).format(new Date(utcTime));
}

export function formatAppointmentForTimeZone(dateString, timeSlot, timeZone = BOOKING_BASE_TIME_ZONE) {
  if (!dateString || !timeSlot) return "";
  const match = timeSlot.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return `${dateString} · ${timeSlot}`;
  const [, hourText, minuteText, meridiem] = match;
  let hour = Number(hourText) % 12;
  if (meridiem.toUpperCase() === "PM") hour += 12;
  const [year, month, day] = dateString.split("-").map(Number);
  const utcTime = Date.UTC(year, month - 1, day, hour, Number(minuteText)) - (5 * 60 + 30) * 60000;
  return new Intl.DateTimeFormat("en", {
    timeZone,
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZoneName: "short",
  }).format(new Date(utcTime));
}
