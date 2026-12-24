import { DayCell } from "@/features/calendar/components/day-cell.component";
import {
  formatMonth,
  getMonth,
} from "@/features/calendar/services/calendar-month.service";
import type { CalendarEvent } from "@/features/calendar/types/calendar-event.type";
import { formatWeekDay } from "@/lib/format-date";

type MonthGridProps = {
  month: string;
  weeks: string[][];
  eventsByDate: Map<string, CalendarEvent[]>;
  today: string;
};

export function MonthGrid({
  month,
  weeks,
  eventsByDate,
  today,
}: MonthGridProps) {
  return (
    <table className="hidden w-full table-fixed border-collapse text-sm @3xl:table">
      <caption className="sr-only">{formatMonth(month)}</caption>
      <thead>
        <tr className="border-b border-border bg-background">
          {weeks[0].map((date) => (
            <th
              key={date}
              scope="col"
              abbr={formatWeekDay(date, "long")}
              className="px-3 py-2.5 text-left font-medium text-muted"
            >
              {formatWeekDay(date, "short")}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-border">
        {weeks.map((week) => (
          <tr key={week[0]} className="divide-x divide-border">
            {week.map((date) => (
              <DayCell
                key={date}
                date={date}
                events={eventsByDate.get(date) ?? []}
                isInMonth={getMonth(date) === month}
                today={today}
              />
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
