import { BookIcon } from "@/components/icons/book.icon";
import { ClipboardIcon } from "@/components/icons/clipboard.icon";
import { ClockIcon } from "@/components/icons/clock.icon";
import type { CalendarEventType } from "@/features/calendar/types/calendar-event.type";

const ICONS = {
  assessment: ClipboardIcon,
  lesson: BookIcon,
  deadline: ClockIcon,
};

type EventIconProps = { type: CalendarEventType; className?: string };

export function EventIcon({ type, className = "size-4" }: EventIconProps) {
  const Icon = ICONS[type];
  return <Icon className={`shrink-0 ${className}`} />;
}
