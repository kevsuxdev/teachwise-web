import { formatDateRange } from "@/lib/format-date";

const MS_PER_DAY = 86_400_000;
export const DAYS_PER_WEEK = 7;
const DAY_NUMBERS = { sunday: 0, monday: 1 };
const NEARBY_WEEKS: Record<number, string> = {
  [-1]: "Last week",
  0: "This week",
  1: "Next week",
};

export type WeekDay = keyof typeof DAY_NUMBERS;

export function getWeekStart(date: string, weekStartsOn: WeekDay): string {
  const daysSinceStart =
    (new Date(date).getUTCDay() + DAYS_PER_WEEK - DAY_NUMBERS[weekStartsOn]) %
    DAYS_PER_WEEK;
  return addDays(date, -daysSinceStart);
}

export function describeWeek(
  weekStart: string,
  thisWeekStart: string,
): { title: string; note?: string } {
  const daysAway =
    (Date.parse(weekStart) - Date.parse(thisWeekStart)) / MS_PER_DAY;
  const range = formatDateRange(
    weekStart,
    addDays(weekStart, DAYS_PER_WEEK - 1),
  );
  const nearby = NEARBY_WEEKS[daysAway / DAYS_PER_WEEK];

  return nearby ? { title: nearby, note: range } : { title: range };
}

export function addDays(date: string, days: number): string {
  return new Date(Date.parse(date) + days * MS_PER_DAY)
    .toISOString()
    .slice(0, 10);
}
