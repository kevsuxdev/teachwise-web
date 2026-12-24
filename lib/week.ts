import { formatDateRange } from "@/lib/format-date";

const MS_PER_DAY = 86_400_000;
const DAYS_PER_WEEK = 7;
const NEARBY_WEEKS: Record<number, string> = {
  [-1]: "Last week",
  0: "This week",
  1: "Next week",
};

export function getWeekStart(date: string): string {
  const daysSinceMonday =
    (new Date(date).getUTCDay() + DAYS_PER_WEEK - 1) % DAYS_PER_WEEK;
  return addDays(date, -daysSinceMonday);
}

export function describeWeek(weekStart: string, today: string): string {
  const daysAway =
    (Date.parse(weekStart) - Date.parse(getWeekStart(today))) / MS_PER_DAY;
  const range = formatDateRange(
    weekStart,
    addDays(weekStart, DAYS_PER_WEEK - 1),
  );
  const nearby = NEARBY_WEEKS[daysAway / DAYS_PER_WEEK];

  return nearby ? `${nearby}, ${range}` : range;
}

function addDays(date: string, days: number): string {
  return new Date(Date.parse(date) + days * MS_PER_DAY)
    .toISOString()
    .slice(0, 10);
}
