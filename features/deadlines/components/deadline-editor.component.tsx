import { PageHeader } from "@/components/shared/page-header.component";
import { ActionButton } from "@/components/ui/action-button.component";
import { Card } from "@/components/ui/card.component";
import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { getMonth } from "@/features/calendar/services/calendar-month.service";
import { getClasses } from "@/features/classes/services/class.service";
import {
  changeDeadlineStatus,
  removeDeadline,
} from "@/features/deadlines/actions/deadline.action";
import { DeadlineForm } from "@/features/deadlines/components/deadline-form.component";
import { getDeadline } from "@/features/deadlines/services/deadline.service";
import { formatNearbyDate } from "@/lib/format-date";
import { requireRecordId } from "@/lib/record-id";
import { getToday } from "@/lib/today";

type DeadlineEditorProps = Pick<PageProps<"/deadlines/[deadlineId]">, "params">;

export async function DeadlineEditor({ params }: DeadlineEditorProps) {
  const id = requireRecordId((await params).deadlineId);
  const [deadline, { items }, today] = await Promise.all([
    getDeadline(id),
    getClasses(),
    getToday(),
  ]);
  const { title, dueOn, class: ownClass } = deadline;
  const isDone = deadline.completedAt !== null;
  const month = getMonth(dueOn);
  const isListed = items.some((option) => option.id === ownClass?.id);
  const classes = ownClass && !isListed ? [ownClass, ...items] : items;

  return (
    <>
      <PageHeader
        title="Edit deadline"
        description={
          isDone
            ? "Done"
            : `${dueOn < today ? "Overdue since" : "Due"} ${formatNearbyDate(dueOn, today)}`
        }
        action={
          <div className="flex flex-wrap gap-3">
            <ActionButton
              variant="secondary"
              pendingLabel="Saving…"
              action={changeDeadlineStatus.bind(null, id, !isDone)}
            >
              {isDone ? "Mark as not done" : "Mark done"}
            </ActionButton>
            <ConfirmButton
              title={`Delete ${title}?`}
              description="The deadline will be deleted for good."
              confirmLabel="Delete deadline"
              pendingLabel="Deleting…"
              action={removeDeadline.bind(null, id, month)}
            >
              Delete
            </ConfirmButton>
          </div>
        }
      />
      <Card className="max-w-2xl p-5 sm:p-6">
        <DeadlineForm
          classes={classes}
          deadline={deadline}
          returnPath={`/calendar?month=${month}`}
        />
      </Card>
    </>
  );
}
