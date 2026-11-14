import data from "./data";

export const IST = "Asia/Kolkata";

const DAY_INDEX = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 };

/** Current time in the restaurant's timezone, independent of the visitor's clock. */
export function istNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: IST,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(date);
  const get = (type) => parts.find((part) => part.type === type)?.value ?? "0";
  return {
    dayIndex: DAY_INDEX[get("weekday")] ?? 0,
    minutes: Number(get("hour")) * 60 + Number(get("minute"))
  };
}

export function toMinutes(value) {
  const [hours, minutes] = String(value).split(":").map(Number);
  return hours * 60 + (minutes || 0);
}

/** True when the current IST time falls inside the configured opening hours. */
export function openState(date = new Date()) {
  const { dayIndex, minutes } = istNow(date);
  const opens = toMinutes(data.hours.opens);
  const closes = toMinutes(data.hours.closes);
  const open =
    closes > opens
      ? minutes >= opens && minutes < closes
      : minutes >= opens || minutes < closes;
  return { open, dayIndex, minutes };
}
