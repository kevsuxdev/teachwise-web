import { PlusIcon } from "@/components/icons/plus.icon";
import { AddDeadline } from "@/features/calendar/components/add-deadline.component";
import {
  AddEventButton,
  type AddEventButtonProps,
} from "@/features/calendar/components/add-event-button.component";
import { AssessmentAction } from "@/features/calendar/components/assessment-action.component";
import { getClasses } from "@/features/classes/services/class.service";
import { findRecordId } from "@/lib/record-id";

const DEADLINE_TRIGGER: Omit<AddEventButtonProps, "type"> = {
  variant: "primary",
  icon: <PlusIcon className="size-5 shrink-0" />,
};

type CalendarActionsProps = Pick<PageProps<"/calendar">, "searchParams">;

export async function CalendarActions({ searchParams }: CalendarActionsProps) {
  const [params, { items }] = await Promise.all([searchParams, getClasses()]);
  const classId = findRecordId(params.classId);
  const shownClass = items.find(({ id }) => id === classId);

  return (
    <>
      <AssessmentAction classes={items} classId={shownClass?.id} opensMonth />
      <AddDeadline
        classes={items}
        defaultClassId={shownClass?.id}
        trigger={DEADLINE_TRIGGER}
        opensMonth
      />
    </>
  );
}

export function CalendarActionsSkeleton() {
  return (
    <>
      <AddEventButton type="assessment" disabled />
      <AddEventButton {...DEADLINE_TRIGGER} type="deadline" disabled />
    </>
  );
}
