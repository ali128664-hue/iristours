import { useSyncExternalStore } from "react";

const lahoreCalendar = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Karachi",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function lahoreBookingDate(now = new Date()): string {
  const fields = Object.fromEntries(lahoreCalendar.formatToParts(now).map(({ type, value }) => [type, value]));
  return `${fields.year}-${fields.month}-${fields.day}`;
}

const subscribeToFocus = (listener: () => void) => {
  window.addEventListener("focus", listener);
  return () => window.removeEventListener("focus", listener);
};
const noServerDate = () => undefined;

export function useSuggestedMinimumBookingDate() {
  return useSyncExternalStore(subscribeToFocus, lahoreBookingDate, noServerDate);
}
