import { ButtonLink } from "@/components/ui/button-link.component";
import { AddDeadline } from "@/features/calendar/components/add-deadline.component";
import { AssessmentAction } from "@/features/calendar/components/assessment-action.component";
import { EventIcon } from "@/features/calendar/components/event-icon.component";
import type { ClassSummary } from "@/features/classes/types/class.type";

const TRIGGER = { className: "grow sm:grow-0" };

export function QuickActions({ classes }: { classes: ClassSummary[] }) {
  return (
    <nav aria-label="Quick actions" className="contents">
      <ButtonLink href="/lesson-plans/new" variant="secondary" {...TRIGGER}>
        <EventIcon type="lesson" className="size-5" />
        Plan a lesson
      </ButtonLink>
      <AssessmentAction classes={classes} trigger={TRIGGER} />
      <AddDeadline classes={classes} trigger={TRIGGER} />
    </nav>
  );
}
