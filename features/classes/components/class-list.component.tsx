import { redirect } from "next/navigation";
import { ListCard } from "@/components/shared/list-card.component";
import { ListColumns } from "@/components/shared/list-columns.component";
import { ListFilters } from "@/components/shared/list-filters.component";
import { ListTabs } from "@/components/shared/list-tabs.component";
import { NoMatches } from "@/components/shared/no-matches.component";
import { Pagination } from "@/components/shared/pagination.component";
import { getAcademicPeriods } from "@/features/academic-periods/services/academic-period.service";
import { CLASS_COLUMNS } from "@/features/classes/components/class-list-row.component";
import { ClassSection } from "@/features/classes/components/class-section.component";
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
import { describeResults } from "@/lib/format-count";
import { createOptions } from "@/lib/list-filters";
import { parsePageNumber } from "@/lib/page";
import { getToday } from "@/lib/today";

const TABS = [
  { label: "Active" },
  { label: "Archived", status: "archived" },
  { label: "All", status: "all" },
];

type ClassListProps = Pick<PageProps<"/classes">, "searchParams">;

export async function ClassList({ searchParams }: ClassListProps) {
  const params = await searchParams;
  const filters = readClassFilters(params);
  const { status, ...fieldFilters } = filters;
  const page = parsePageNumber(params.page);
  const isFiltered = Object.values(fieldFilters).some(Boolean);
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
  const summary = describeResults(total, isFiltered, "class", "classes");

  return (
    <>
      <ListTabs
        path="/classes"
        label="Class status"
        filters={filters}
        tabs={TABS}
        summary={summary}
      />
      <ListCard
        toolbar={
          (total > 0 || isFiltered) && (
            <ListFilters
              path="/classes"
              label="Classes"
              searchLabel="Search by class or section"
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
                  name: "academicPeriodId",
                  label: "Academic period",
                  allLabel: "All periods",
                  options: createOptions(academicPeriods.items),
                },
              ]}
            />
          )
        }
      >
        {total === 0 && isFiltered && <NoMatches title="No classes match" />}
        {total === 0 && !isFiltered && <EmptyClassList status={status} />}
        {total > 0 && (
          <>
            <ListColumns className={CLASS_COLUMNS}>
              <span className="pl-14">Class</span>
              <span>Subject</span>
              <span>Schedule</span>
              <span className="justify-self-end pr-3">Students</span>
            </ListColumns>
            <div>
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
        <Pagination
          path="/classes"
          filters={filters}
          page={page}
          total={total}
        />
      </ListCard>
    </>
  );
}
