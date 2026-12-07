// Display helpers for Cosmic event dates. Dates are formatted in UTC so a
// "YYYY-MM-DD" value does not shift to the previous day in US timezones.

function parse(value: unknown): Date | null {
  if (typeof value !== "string" || !value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatEventDate(value: unknown): string {
  const date = parse(value);
  if (!date) return typeof value === "string" ? value : "";
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

// Short month/day parts for the date badge on event cards.
export function eventDateParts(value: unknown): { month: string; day: string } | null {
  const date = parse(value);
  if (!date) return null;
  return {
    month: date.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }),
    day: date.toLocaleDateString("en-US", { day: "numeric", timeZone: "UTC" }),
  };
}
