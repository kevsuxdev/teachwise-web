import { ClipboardIcon } from "@/components/icons/clipboard.icon";
import { PlusIcon } from "@/components/icons/plus.icon";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { ListCard } from "@/components/shared/list-card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { AssessmentProgress } from "@/features/assessments/components/assessment-progress.component";
import { AssessmentRow } from "@/features/assessments/components/assessment-row.component";
import { getAssessments } from "@/features/assessments/services/assessment.service";
import { AssessmentAction } from "@/features/calendar/components/assessment-action.component";
import { EventIcon } from "@/features/calendar/components/event-icon.component";
import { getClass } from "@/features/classes/services/class.service";
import { formatDate } from "@/lib/format-date";

export async function ClassAssessments({ classId }: { classId: string }) {
  const [{ items, total }, openClass] = await Promise.all([
    getAssessments({ classId, sort: "-heldOn" }),
    getClass(classId),
  ]);

  return (
    <ListCard
      header={
        <CardHeader title="Assessments" icon={<EventIcon type="assessment" />}>
          <AssessmentAction
            classes={[openClass]}
            trigger={{ icon: <PlusIcon className="size-5 shrink-0" /> }}
          />
        </CardHeader>
      }
    >
      {total === 0 ? (
        <EmptyMessage
          icon={<ClipboardIcon />}
          title="No assessments yet"
          text="Add a quiz, exam or project to record its scores."
        />
      ) : (
        <ul className="divide-y divide-border">
          {items.map(({ id, title, heldOn, ...progress }) => (
            <AssessmentRow
              key={id}
              id={id}
              title={title}
              details={formatDate(heldOn)}
            >
              <AssessmentProgress {...progress} />
            </AssessmentRow>
          ))}
        </ul>
      )}
      {total > items.length && (
        <p className="border-t border-border px-5 py-4 text-sm text-muted sm:px-6">
          Showing the latest {items.length} of {total} assessments.
        </p>
      )}
    </ListCard>
  );
}
