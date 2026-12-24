import type { ReactNode } from "react";
import { EventIcon } from "@/features/calendar/components/event-icon.component";
import {
  EVENT_LABELS,
  type CalendarEventType,
} from "@/features/calendar/types/calendar-event.type";

type EventSummaryProps = { type: CalendarEventType; classTag?: ReactNode };

export function EventSummary({ type, classTag }: EventSummaryProps) {
  return (
    <span className="flex items-start gap-2">
      <span className="flex h-5 items-center">
        <EventIcon type={type} />
      </span>
      <span className={classTag ? "sr-only" : ""}>{EVENT_LABELS[type]}</span>
      {classTag}
    </span>
  );
}
