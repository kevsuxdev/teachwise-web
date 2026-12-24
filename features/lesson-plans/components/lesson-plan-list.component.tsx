import { redirect } from "next/navigation";
import { Pagination } from "@/components/shared/pagination.component";
import { getClasses } from "@/features/classes/services/class.service";
import { LessonPlanFilters } from "@/features/lesson-plans/components/lesson-plan-filters.component";
import { LessonWeek } from "@/features/lesson-plans/components/lesson-week.component";
import { readLessonPlanFilters } from "@/features/lesson-plans/services/lesson-plan-filters.service";
import { getLessonPlans } from "@/features/lesson-plans/services/lesson-plan.service";
import { getPreferences } from "@/features/preferences/services/preferences.service";
import { getSubjects } from "@/features/subjects/services/subject.service";
import { parsePageNumber } from "@/lib/page";
import { getToday } from "@/lib/today";
import { describeWeek, getWeekStart } from "@/lib/week";

const NO_DATE = "No date yet";

type LessonPlanListProps = Pick<PageProps<"/lesson-plans">, "searchParams">;

export async function LessonPlanList({ searchParams }: LessonPlanListProps) {
  const params = await searchParams;
  const filters = readLessonPlanFilters(params);
  const page = parsePageNumber(params.page);
  const isFiltered = Object.values(filters).some(Boolean);
  const [{ items, total }, classes, subjects, today, { weekStartsOn }] =
    await Promise.all([
      getLessonPlans({ ...filters, page, sort: "-taughtOn" }),
      getClasses(),
      getSubjects(),
      getToday(),
      getPreferences(),
    ]);

  if (items.length === 0 && page > 1) {
    redirect("/lesson-plans");
  }

  const thisWeekStart = getWeekStart(today, weekStartsOn);
  const weeks = Map.groupBy(items, ({ taughtOn }) =>
    taughtOn
      ? describeWeek(getWeekStart(taughtOn, weekStartsOn), thisWeekStart)
      : NO_DATE,
  );

  return (
    <>
      <LessonPlanFilters
        filters={filters}
        isFiltered={isFiltered}
        classes={classes.items}
        subjects={subjects.items}
      />
      {items.length === 0 ? (
        <p className="text-muted">
          {isFiltered
            ? "No lesson plans match these filters."
            : "No lesson plans yet. Plan a lesson to keep its objectives, content and materials together."}
        </p>
      ) : (
        <div className="flex flex-col gap-6">
          {[...weeks].map(([title, lessonPlans]) => (
            <LessonWeek
              key={title}
              title={title}
              lessonPlans={lessonPlans}
              today={today}
            />
          ))}
        </div>
      )}
      <Pagination
        path="/lesson-plans"
        filters={filters}
        page={page}
        total={total}
      />
    </>
  );
}
