import { ButtonLink } from "@/components/ui/button-link.component";
import { EventIcon } from "@/features/calendar/components/event-icon.component";
import type { CalendarEventType } from "@/features/calendar/types/calendar-event.type";

const ACTIONS: { type: CalendarEventType; href: string; label: string }[] = [
  { type: "lesson", href: "/lesson-plans/new", label: "Plan a lesson" },
  { type: "assessment", href: "/assessments/new", label: "Add an assessment" },
  { type: "deadline", href: "/deadlines/new", label: "Add a deadline" },
];

export function QuickActions() {
  return (
    <nav aria-label="Quick actions" className="contents">
      {ACTIONS.map(({ type, href, label }) => (
        <ButtonLink
          key={href}
          href={href}
          variant="secondary"
          className="grow sm:grow-0"
        >
          <EventIcon type={type} className="size-5" />
          {label}
        </ButtonLink>
      ))}
    </nav>
  );
}
