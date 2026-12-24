import { ListRow } from "@/components/shared/list-row.component";
import { ListSection } from "@/components/shared/list-section.component";
import { RowLink } from "@/components/ui/row-link.component";
import { EventIcon } from "@/features/calendar/components/event-icon.component";
import {
  getEventPath,
  isOverdue,
} from "@/features/calendar/services/calendar-event-text.service";
import {
  EVENT_LABELS,
  type CalendarEvent,
} from "@/features/calendar/types/calendar-event.type";
import { getClassLabel } from "@/features/classes/services/class-label.service";
import { formatDay } from "@/lib/format-date";

type MonthAgendaProps = {
  days: [date: string, events: CalendarEvent[]][];
  today: string;
};

export function MonthAgenda({ days, today }: MonthAgendaProps) {
  return (
    <div className="@3xl:hidden">
      {days.map(([date, events]) => (
        <ListSection
          key={date}
          title={formatDay(date)}
          note={date === today ? "Today" : undefined}
        >
          {events.map((event) => (
            <AgendaRow
              key={`${event.type} ${event.id}`}
              event={event}
              isLate={isOverdue(event, today)}
            />
          ))}
        </ListSection>
      ))}
    </div>
  );
}

function AgendaRow({
  event,
  isLate,
}: {
  event: CalendarEvent;
  isLate: boolean;
}) {
  const { type, title, isDone } = event;
  const details = [
    EVENT_LABELS[type],
    event.class && getClassLabel(event.class),
    isDone && "Done",
  ].filter(Boolean);

  return (
    <ListRow className="grid-cols-[1rem_minmax(0,1fr)]">
      <EventIcon type={type} />
      <div className="min-w-0">
        <h3
          className={`text-base font-medium break-words ${isDone ? "text-muted line-through" : ""}`}
        >
          <RowLink href={getEventPath(event)}>{title}</RowLink>
        </h3>
        <p className="text-muted">
          {details.join(", ")}
          {isLate && <span className="text-danger">, overdue</span>}
        </p>
      </div>
    </ListRow>
  );
}
