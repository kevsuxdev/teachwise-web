import { ButtonLink } from "@/components/ui/button-link.component";
import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { LessonPlanRow } from "@/features/lesson-plans/components/lesson-plan-row.component";
import { getLessonPlans } from "@/features/lesson-plans/services/lesson-plan.service";
import { createRecordPath } from "@/lib/create-record-path";
import { formatDate } from "@/lib/format-date";

export async function ClassLessonPlans({ classId }: { classId: string }) {
  const { items, total } = await getLessonPlans({ classId });

  return (
    <Card>
      <CardHeader title="Lesson plans">
        <ButtonLink
          href={createRecordPath("/lesson-plans/new", classId)}
          variant="secondary"
        >
          Plan a lesson
        </ButtonLink>
      </CardHeader>
      {total === 0 ? (
        <p className="px-5 py-6 text-sm text-muted sm:px-6">
          No lesson plans yet. Plan a lesson to keep its objectives, content and
          materials together.
        </p>
      ) : (
        <ul className="divide-y divide-border">
          {items.map(({ id, title, status, topic, taughtOn }) => (
            <LessonPlanRow
              key={id}
              id={id}
              title={title}
              status={status}
              details={
                [topic, taughtOn && formatDate(taughtOn)]
                  .filter(Boolean)
                  .join(", ") || "No date yet"
              }
            />
          ))}
        </ul>
      )}
      {total > items.length && (
        <p className="border-t border-border px-5 py-4 text-sm text-muted sm:px-6">
          Showing the {items.length} most recently edited of {total} lesson
          plans.
        </p>
      )}
    </Card>
  );
}
