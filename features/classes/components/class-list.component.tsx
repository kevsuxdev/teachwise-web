import { redirect } from "next/navigation";
import { Pagination } from "@/components/shared/pagination.component";
import { Card } from "@/components/ui/card.component";
import { getAcademicPeriods } from "@/features/academic-periods/services/academic-period.service";
import { ClassFilters } from "@/features/classes/components/class-filters.component";
import { CLASS_COLUMNS } from "@/features/classes/components/class-list-row.component";
import { ClassSection } from "@/features/classes/components/class-section.component";
import { ClassStatusTabs } from "@/features/classes/components/class-status-tabs.component";
import { EmptyClassList } from "@/features/classes/components/empty-class-list.component";
import {
  readClassFilters,
  toClassQuery,
} from "@/features/classes/services/class-filters.service";
import { groupByAcademicPeriod } from "@/features/classes/services/class-group.service";
import {
  findClasses,
  getClasses,
} from "@/features/classes/services/class.service";
import { getSubjectTones } from "@/features/classes/services/subject-tone.service";
import { getSubjects } from "@/features/subjects/services/subject.service";
import { formatCount } from "@/lib/format-count";
import { parsePageNumber } from "@/lib/page";
import { getToday } from "@/lib/today";

type ClassListProps = Pick<PageProps<"/classes">, "searchParams">;

export async function ClassList({ searchParams }: ClassListProps) {
  const params = await searchParams;
  const filters = readClassFilters(params);
  const page = parsePageNumber(params.page);
  const isFiltered = Boolean(
    filters.search || filters.subjectId || filters.academicPeriodId,
  );
  const [{ items, total }, activeClasses, subjects, academicPeriods, today] =
    await Promise.all([
      findClasses({ ...toClassQuery(filters), page }),
      getClasses(),
      getSubjects(),
      getAcademicPeriods(),
      getToday(),
    ]);

  if (items.length === 0 && page > 1) {
    redirect("/classes");
  }

  const subjectTones = getSubjectTones([...items, ...activeClasses.items]);
  const count = formatCount(total, "class", "classes");

  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-4 border-b border-border">
        <ClassStatusTabs filters={filters} />
        <p role="status" className="text-sm text-muted tabular-nums">
          {isFiltered ? `${count} found` : count}
        </p>
      </div>
      <Card className="group @container overflow-hidden">
        {(total > 0 || isFiltered) && (
          <ClassFilters
            filters={filters}
            isFiltered={isFiltered}
            subjects={subjects.items}
            academicPeriods={academicPeriods.items}
          />
        )}
        <div className="transition-opacity group-has-data-pending:opacity-60">
          {total === 0 ? (
            <EmptyClassList status={filters.status} isFiltered={isFiltered} />
          ) : (
            <>
              <div
                aria-hidden
                className={`hidden border-b border-border px-6 py-2.5 text-sm font-medium text-muted @3xl:grid ${CLASS_COLUMNS}`}
              >
                <span className="pl-14">Class</span>
                <span>Subject</span>
                <span>Schedule</span>
                <span className="justify-self-end pr-3">Students</span>
              </div>
              <div className="divide-y divide-border">
                {groupByAcademicPeriod(items).map((group) => (
                  <ClassSection
                    key={group.academicPeriod.id}
                    {...group}
                    subjectTones={subjectTones}
                    today={today}
                  />
                ))}
              </div>
            </>
          )}
        </div>
        <Pagination
          path="/classes"
          filters={filters}
          page={page}
          total={total}
        />
      </Card>
    </>
  );
}
