import { CalendarIcon } from "@/components/icons/calendar.icon";
import { ClassesIcon } from "@/components/icons/classes.icon";
import { EventIcon } from "@/features/calendar/components/event-icon.component";
import type { WidgetName } from "@/features/dashboard/types/widget.type";

const ICONS = {
  upcoming: <CalendarIcon />,
  "pending-grading": <EventIcon type="assessment" />,
  classes: <ClassesIcon />,
  "lesson-plans": <EventIcon type="lesson" />,
};

export function WidgetIcon({ name }: { name: WidgetName }) {
  return ICONS[name];
}
