import { AddAssessment } from "@/features/calendar/components/add-assessment.component";
import { AddDeadline } from "@/features/calendar/components/add-deadline.component";
import { AddEventButton } from "@/features/calendar/components/add-event-button.component";
import { findChosenClass } from "@/features/classes/services/class-choice.service";
import { getClasses } from "@/features/classes/services/class.service";
import { getGradingSetup } from "@/features/gradebook/services/gradebook.service";
import { findRecordId } from "@/lib/record-id";

type CalendarActionsProps = Pick<PageProps<"/calendar">, "searchParams">;

export async function CalendarActions({ searchParams }: CalendarActionsProps) {
  const [{ classId }, { items }] = await Promise.all([
    searchParams,
    getClasses(),
  ]);
  const shownClassId = items.find(({ id }) => id === findRecordId(classId))?.id;
  const assessedClassId = findChosenClass(items, shownClassId)?.id;
  const setup = assessedClassId
    ? await getGradingSetup(assessedClassId)
    : undefined;

  return (
    <>
      <AddAssessment
        classes={items}
        defaultClassId={assessedClassId}
        defaultCategories={setup?.categories ?? []}
      />
      <AddDeadline classes={items} defaultClassId={shownClassId} />
    </>
  );
}

export function CalendarActionsSkeleton() {
  return (
    <>
      <AddEventButton type="assessment" disabled />
      <AddEventButton type="deadline" disabled />
    </>
  );
}
