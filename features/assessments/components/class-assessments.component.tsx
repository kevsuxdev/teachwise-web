import { ClipboardIcon } from "@/components/icons/clipboard.icon";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { ListCard } from "@/components/shared/list-card.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { AssessmentProgress } from "@/features/assessments/components/assessment-progress.component";
import { AssessmentRow } from "@/features/assessments/components/assessment-row.component";
import { getAssessments } from "@/features/assessments/services/assessment.service";
import { createRecordPath } from "@/lib/create-record-path";
import { formatDate } from "@/lib/format-date";

export async function ClassAssessments({ classId }: { classId: string }) {
  const { items, total } = await getAssessments({ classId, sort: "-heldOn" });

  return (
    <ListCard
      toolbar={
        <CardHeader title="Assessments">
          <ButtonLink
            href={createRecordPath("/assessments/new", classId)}
            variant="secondary"
          >
            Add an assessment
          </ButtonLink>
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
