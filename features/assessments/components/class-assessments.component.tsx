import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link.component";
import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { AssessmentProgress } from "@/features/assessments/components/assessment-progress.component";
import { getAssessments } from "@/features/assessments/services/assessment.service";
import { createRecordPath } from "@/lib/create-record-path";
import { formatDate } from "@/lib/format-date";

export async function ClassAssessments({ classId }: { classId: string }) {
  const { items, total } = await getAssessments({ classId, sort: "-heldOn" });

  return (
    <Card>
      <CardHeader title="Assessments">
        <ButtonLink
          href={createRecordPath("/assessments/new", classId)}
          variant="secondary"
        >
          Add an assessment
        </ButtonLink>
      </CardHeader>
      {total === 0 ? (
        <p className="px-5 py-6 text-sm text-muted sm:px-6">
          No assessments yet. Add a quiz, exam or project to record its scores.
        </p>
      ) : (
        <ul className="divide-y divide-border">
          {items.map(({ id, title, heldOn, ...progress }) => (
            <li
              key={id}
              className="relative px-5 py-3.5 transition-colors hover:bg-surface/60 sm:px-6"
            >
              <Link
                href={`/assessments/${id}`}
                className="font-medium break-words after:absolute after:inset-0"
              >
                {title}
              </Link>
              <p className="text-sm text-muted">
                {formatDate(heldOn)}, <AssessmentProgress {...progress} />
              </p>
            </li>
          ))}
        </ul>
      )}
      {total > items.length && (
        <p className="border-t border-border px-5 py-4 text-sm text-muted sm:px-6">
          Showing the latest {items.length} of {total} assessments.
        </p>
      )}
    </Card>
  );
}
