import Link from "next/link";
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

type DayEventProps = { event: CalendarEvent; today: string };

export function DayEvent({ event, today }: DayEventProps) {
  const isLate = isOverdue(event, today);
  const tone = event.isDone
    ? "text-muted line-through"
    : isLate
      ? "text-danger"
      : "";

  return (
    <li>
      <Link
        href={getEventPath(event)}
        title={event.title}
        className="flex min-h-7 items-start gap-1.5 rounded-md bg-surface/70 px-1.5 py-1 transition-colors hover:bg-surface"
      >
        <span className="flex h-5 items-center">
          <EventIcon type={event.type} />
        </span>
        <span className="min-w-0">
          <span className="sr-only">{EVENT_LABELS[event.type]}: </span>
          <span className={`line-clamp-2 break-words ${tone}`}>
            {event.title}
          </span>
          <span className="sr-only">
            {event.class && `, ${getClassLabel(event.class)}`}
            {event.isDone && ", done"}
            {isLate && ", overdue"}
          </span>
        </span>
      </Link>
    </li>
  );
}
