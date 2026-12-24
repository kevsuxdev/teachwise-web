const MS_PER_DAY = 86_400_000;
const NEARBY_DAYS: Record<number, string> = {
  [-1]: "yesterday",
  0: "today",
  1: "tomorrow",
};

const dateRangeFormat = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeZone: "UTC",
});

const dayFormat = new Intl.DateTimeFormat("en", {
  weekday: "short",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

const monthDayFormat = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

export function formatWeekDay(date: string, length: "short" | "long"): string {
  return new Intl.DateTimeFormat("en", {
    weekday: length,
    timeZone: "UTC",
  }).format(new Date(date));
}

export function formatDateRange(startsOn: string, endsOn: string): string {
  return dateRangeFormat.formatRange(new Date(startsOn), new Date(endsOn));
}

export function formatDate(date: string): string {
  return dateRangeFormat.format(new Date(date));
}

export function formatDay(date: string): string {
  return dayFormat.format(new Date(date));
}

export function formatMonthDay(date: string): string {
  return monthDayFormat.format(new Date(date));
}

export function countDaysUntil(date: string, today: string): number {
  return (Date.parse(date) - Date.parse(today)) / MS_PER_DAY;
}

export function formatNearbyDate(date: string, today: string): string {
  const daysAway = countDaysUntil(date, today);
  const isSameYear = date.slice(0, 4) === today.slice(0, 4);

  return (
    NEARBY_DAYS[daysAway] ?? (isSameYear ? formatDay(date) : formatDate(date))
  );
}

export function formatMoment(moment: string, timeZone: string): string {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone,
  }).format(new Date(moment));
}

export function formatTime(moment: string, timeZone: string): string {
  return new Intl.DateTimeFormat("en", { timeStyle: "short", timeZone }).format(
    new Date(moment),
  );
}

export function toCalendarDate(moment: Date, timeZone: string): string {
  return new Intl.DateTimeFormat("sv-SE", { timeZone }).format(moment);
}
