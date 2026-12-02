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

/**
 * True when the current IST time falls inside any configured dining session
 * (Lunch 11:00–15:00 and Dinner 18:30–23:00 daily).
 */
export function openState(date = new Date()) {
  const { dayIndex, minutes } = istNow(date);
  const sessions = data.hours.sessions ?? [
    { opens: data.hours.opens, closes: data.hours.closes }
  ];

  for (const session of sessions) {
    const start = toMinutes(session.opens);
    const end = toMinutes(session.closes);
    if (minutes >= start && minutes < end) {
      return {
        open: true,
        dayIndex,
        minutes,
        session,
        closesLabel: session.closesLabel
      };
    }
  }

  const upcoming = sessions.find((s) => toMinutes(s.opens) > minutes) ?? sessions[0];
  return {
    open: false,
    dayIndex,
    minutes,
    session: upcoming,
    opensLabel: upcoming.opensLabel
  };
}
