import { BookIcon } from "@/components/icons/book.icon";
import { ClipboardIcon } from "@/components/icons/clipboard.icon";
import { ClockIcon } from "@/components/icons/clock.icon";
import type { CalendarEventType } from "@/features/calendar/types/calendar-event.type";

const ICONS = {
  assessment: { Icon: ClipboardIcon, className: "text-subject-1" },
  lesson: { Icon: BookIcon, className: "text-subject-3" },
  deadline: { Icon: ClockIcon, className: "text-subject-2" },
};

export function EventIcon({ type }: { type: CalendarEventType }) {
  const { Icon, className } = ICONS[type];
  return <Icon className={`size-4 shrink-0 ${className}`} />;
}
