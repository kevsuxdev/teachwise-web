import { BookIcon } from "@/components/icons/book.icon";
import { PlusIcon } from "@/components/icons/plus.icon";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { ListCard } from "@/components/shared/list-card.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { TextLink } from "@/components/ui/text-link.component";
import { EventIcon } from "@/features/calendar/components/event-icon.component";
import { LessonPlanRow } from "@/features/lesson-plans/components/lesson-plan-row.component";
import { getLessonPlans } from "@/features/lesson-plans/services/lesson-plan.service";
import { createRecordPath } from "@/lib/create-record-path";
import { formatDate } from "@/lib/format-date";
import { createFilteredPath } from "@/lib/list-filters";

export async function ClassLessonPlans({ classId }: { classId: string }) {
  const { items, total } = await getLessonPlans({ classId });

  return (
    <ListCard
      header={
        <CardHeader title="Lesson plans" icon={<EventIcon type="lesson" />}>
          <ButtonLink
            href={createRecordPath("/lesson-plans/new", classId)}
            variant="secondary"
          >
            <PlusIcon className="size-5 shrink-0" />
            Plan a lesson
          </ButtonLink>
        </CardHeader>
      }
    >
      {total === 0 ? (
        <EmptyMessage
          icon={<BookIcon />}
          title="No lesson plans yet"
          text="Plan a lesson to keep its objectives, content and materials together."
        />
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
        <p className="border-t border-border px-5 py-4 text-sm sm:px-6">
          <TextLink href={createFilteredPath("/lesson-plans", { classId })}>
            See all {total} lesson plans
          </TextLink>
        </p>
      )}
    </ListCard>
  );
}
