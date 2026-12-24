import { ClassTag } from "@/features/classes/components/class-tag.component";
import { ViewAllLink } from "@/features/dashboard/components/view-all-link.component";
import { WidgetCard } from "@/features/dashboard/components/widget-card.component";
import { LessonPlanRow } from "@/features/lesson-plans/components/lesson-plan-row.component";
import { getLessonPlans } from "@/features/lesson-plans/services/lesson-plan.service";
import { formatNearbyDate, toCalendarDate } from "@/lib/format-date";
import { getTimeZone, getToday } from "@/lib/today";

const MAX_LESSON_PLANS = 5;

export async function LessonPlansWidget() {
  const [{ items, total }, timeZone, today] = await Promise.all([
    getLessonPlans({ pageSize: MAX_LESSON_PLANS }),
    getTimeZone(),
    getToday(),
  ]);

  return (
    <WidgetCard
      name="lesson-plans"
      emptyMessage="No lesson plans yet. The ones you edited last will show here."
      shownCount={items.length}
      total={total}
      link={<ViewAllLink href="/lesson-plans" subject="lesson plans" />}
    >
      {items.map(({ id, title, status, updatedAt, class: plannedClass }) => {
        const editedOn = toCalendarDate(new Date(updatedAt), timeZone);

        return (
          <LessonPlanRow
            key={id}
            id={id}
            title={title}
            status={status}
            details={
              <>
                <ClassTag {...plannedClass} />
                <span className="block">
                  Edited {formatNearbyDate(editedOn, today)}
                </span>
              </>
            }
          />
        );
      })}
    </WidgetCard>
  );
}
