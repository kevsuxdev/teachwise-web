import { addDays, DAYS_PER_WEEK, getWeekStart, type WeekDay } from "@/lib/week";

const MONTH_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;
const FIRST_MONTH = "2000-02";
const LAST_MONTH = "2100-11";

const monthFormat = new Intl.DateTimeFormat("en", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function getMonth(date: string): string {
  return date.slice(0, "0000-00".length);
}

export function readMonth(
  value: string | string[] | undefined,
): string | undefined {
  const isMonth =
    typeof value === "string" &&
    MONTH_PATTERN.test(value) &&
    value >= FIRST_MONTH &&
    value <= LAST_MONTH;

  return isMonth ? value : undefined;
}

export function shiftMonth(month: string, months: number): string {
  const date = new Date(`${month}-01`);
  date.setUTCMonth(date.getUTCMonth() + months);

  return getMonth(date.toISOString());
}

export function formatMonth(month: string): string {
  return monthFormat.format(new Date(`${month}-01`));
}

export function createMonthWeeks(
  month: string,
  weekStartsOn: WeekDay,
): string[][] {
  const nextMonth = `${shiftMonth(month, 1)}-01`;
  const weeks: string[][] = [];
  let weekStart = getWeekStart(`${month}-01`, weekStartsOn);

  while (weekStart < nextMonth) {
    const start = weekStart;
    weeks.push(
      Array.from({ length: DAYS_PER_WEEK }, (_, day) => addDays(start, day)),
    );
    weekStart = addDays(weekStart, DAYS_PER_WEEK);
  }

  return weeks;
}
