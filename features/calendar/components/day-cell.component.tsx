import { DayEvent } from "@/features/calendar/components/day-event.component";
import type { CalendarEvent } from "@/features/calendar/types/calendar-event.type";
import { formatDate } from "@/lib/format-date";

type DayCellProps = {
  date: string;
  events: CalendarEvent[];
  isInMonth: boolean;
  today: string;
};

export function DayCell({ date, events, isInMonth, today }: DayCellProps) {
  const isToday = date === today;

  return (
    <td
      aria-current={isToday ? "date" : undefined}
      className={`h-28 p-1.5 2xl:h-32 align-top ${isInMonth ? "" : "bg-background"}`}
    >
      <time
        dateTime={date}
        className={`flex size-7 items-center justify-center rounded-full tabular-nums ${isToday ? "bg-primary font-semibold text-primary-foreground" : isInMonth ? "" : "text-muted"}`}
      >
        <span aria-hidden>{Number(date.slice(-2))}</span>
        <span className="sr-only">{formatDate(date)}</span>
      </time>
      {events.length > 0 && (
        <ul className="mt-1 flex flex-col gap-1">
          {events.map((event) => (
            <DayEvent
              key={`${event.type} ${event.id}`}
              event={event}
              today={today}
            />
          ))}
        </ul>
      )}
    </td>
  );
}
