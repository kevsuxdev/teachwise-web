import { redirect } from "next/navigation";
import { BookIcon } from "@/components/icons/book.icon";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { ListCard } from "@/components/shared/list-card.component";
import { ListColumns } from "@/components/shared/list-columns.component";
import { ListFilters } from "@/components/shared/list-filters.component";
import { ListSection } from "@/components/shared/list-section.component";
import { ListTabs } from "@/components/shared/list-tabs.component";
import { NoMatches } from "@/components/shared/no-matches.component";
import { Pagination } from "@/components/shared/pagination.component";
import { getClassLabel } from "@/features/classes/services/class-label.service";
import { getClasses } from "@/features/classes/services/class.service";
import {
  LESSON_COLUMNS,
  LessonListRow,
} from "@/features/lesson-plans/components/lesson-list-row.component";
import { PlanLessonLink } from "@/features/lesson-plans/components/plan-lesson-link.component";
import { readLessonPlanFilters } from "@/features/lesson-plans/services/lesson-plan-filters.service";
import { getLessonPlans } from "@/features/lesson-plans/services/lesson-plan.service";
import { getPreferences } from "@/features/preferences/services/preferences.service";
import { getSubjects } from "@/features/subjects/services/subject.service";
import { describeResults } from "@/lib/format-count";
import { createOptions } from "@/lib/list-filters";
import { parsePageNumber } from "@/lib/page";
import { getToday } from "@/lib/today";
import { describeWeek, getWeekStart } from "@/lib/week";

const TABS = [
  { label: "All" },
  { label: "Drafts", status: "draft" },
  { label: "Ready", status: "ready" },
];

type LessonPlanListProps = Pick<PageProps<"/lesson-plans">, "searchParams">;

export async function LessonPlanList({ searchParams }: LessonPlanListProps) {
  const params = await searchParams;
  const filters = readLessonPlanFilters(params);
  const { status, ...fieldFilters } = filters;
  const page = parsePageNumber(params.page);
  const isFiltered = Object.values(fieldFilters).some(Boolean);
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
  const weeks = Map.groupBy(
    items,
    ({ taughtOn }) => taughtOn && getWeekStart(taughtOn, weekStartsOn),
  );
  const summary = describeResults(total, isFiltered, "lesson plan");

  return (
    <>
      <ListTabs
        path="/lesson-plans"
        label="Lesson plan status"
        filters={filters}
        tabs={TABS}
        summary={summary}
      />
      <ListCard
        toolbar={
          (total > 0 || isFiltered) && (
            <ListFilters
              path="/lesson-plans"
              label="Lesson plans"
              searchLabel="Search by title or topic"
              filters={filters}
              isFiltered={isFiltered}
              summary={summary}
              selects={[
                {
                  name: "subjectId",
                  label: "Subject",
                  allLabel: "All subjects",
                  options: createOptions(subjects.items),
                },
                {
                  name: "classId",
                  label: "Class",
                  allLabel: "All classes",
                  options: classes.items.map((option) => ({
                    value: option.id,
                    label: getClassLabel(option),
                  })),
                },
              ]}
            />
          )
        }
      >
        {total === 0 && isFiltered && (
          <NoMatches title="No lesson plans match" />
        )}
        {total === 0 && !isFiltered && (
          <EmptyMessage
            icon={<BookIcon />}
            title={status ? `No ${status} lesson plans` : "No lesson plans yet"}
            text="Plan a lesson to keep its objectives, content and materials together."
          >
            <PlanLessonLink />
          </EmptyMessage>
        )}
        {total > 0 && (
          <>
            <ListColumns className={LESSON_COLUMNS}>
              <span>Lesson</span>
              <span>Class</span>
              <span>Date</span>
              <span className="justify-self-end">Status</span>
            </ListColumns>
            <div>
              {[...weeks].map(([weekStart, lessonPlans]) => (
                <ListSection
                  key={weekStart}
                  {...(weekStart
                    ? describeWeek(weekStart, thisWeekStart)
                    : { title: "No date yet" })}
                >
                  {lessonPlans.map((lessonPlan) => (
                    <LessonListRow
                      key={lessonPlan.id}
                      {...lessonPlan}
                      today={today}
                    />
                  ))}
                </ListSection>
              ))}
            </div>
          </>
        )}
        <Pagination
          path="/lesson-plans"
          filters={filters}
          page={page}
          total={total}
        />
      </ListCard>
    </>
  );
}
