import { ListRow } from "@/components/shared/list-row.component";
import { ListSection } from "@/components/shared/list-section.component";
import { Badge } from "@/components/ui/badge.component";
import { RowLink } from "@/components/ui/row-link.component";
import { EventSummary } from "@/features/calendar/components/event-summary.component";
import {
  getEventPath,
  isOverdue,
} from "@/features/calendar/services/calendar-event-text.service";
import type { CalendarEvent } from "@/features/calendar/types/calendar-event.type";
import { ClassTag } from "@/features/classes/components/class-tag.component";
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

  return (
    <ListRow className="grid-cols-[minmax(0,1fr)_auto]">
      <div className="min-w-0">
        <h3
          className={`text-base font-medium break-words ${isDone ? "text-muted line-through" : ""}`}
        >
          <RowLink href={getEventPath(event)}>{title}</RowLink>
        </h3>
        <div className="mt-0.5 text-muted">
          <EventSummary
            type={type}
            classTag={event.class && <ClassTag {...event.class} />}
          />
        </div>
      </div>
      {isDone && <Badge>Done</Badge>}
      {isLate && <Badge tone="danger">Overdue</Badge>}
    </ListRow>
  );
}
