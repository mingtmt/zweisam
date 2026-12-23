// The anniversary is a calendar date ("YYYY-MM-DD") without a time zone, so
// both partners see the same day wherever they are.

export function toCalendarDate(d: Date): string {
  const pad = (n: number, len = 2) => String(n).padStart(len, "0");
  return `${pad(d.getFullYear(), 4)}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Local midnight of a "YYYY-MM-DD" date, or null when it isn't a real date. */
export function parseCalendarDate(value: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return toCalendarDate(d) === value ? d : null;
}

/** Calendar days since the anniversary; the day itself (or a future date) is 0. */
export function daysTogether(anniversary: string, now: number): number | null {
  const start = parseCalendarDate(anniversary);
  if (!start) return null;
  // Compare as UTC dates: local days can be 23 or 25 hours long.
  const utcDay = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86_400_000;
  return Math.max(0, utcDay(new Date(now)) - utcDay(start));
}
