import { Pagination } from "@/components/shared/pagination.component";
import { getAcademicPeriods } from "@/features/academic-periods/services/academic-period.service";
import { ClassFilters } from "@/features/classes/components/class-filters.component";
import { ClassGroup } from "@/features/classes/components/class-group.component";
import {
  groupByAcademicPeriod,
  isCurrentPeriod,
} from "@/features/classes/services/class-group.service";
import {
  readClassFilters,
  toClassQuery,
} from "@/features/classes/services/class-filters.service";
import { findClasses } from "@/features/classes/services/class.service";
import { getSubjectTones } from "@/features/classes/services/subject-tone.service";
import { getSubjects } from "@/features/subjects/services/subject.service";
import { parsePageNumber } from "@/lib/page";
import { getToday } from "@/lib/today";

type ClassListProps = Pick<PageProps<"/classes">, "searchParams">;

export async function ClassList({ searchParams }: ClassListProps) {
  const params = await searchParams;
  const filters = readClassFilters(params);
  const page = parsePageNumber(params.page);
  const isFiltered = Object.values(filters).some(Boolean);
  const [{ items, total }, subjects, academicPeriods, today] =
    await Promise.all([
      findClasses({ ...toClassQuery(filters), page }),
      getSubjects(),
      getAcademicPeriods(),
      getToday(),
    ]);
  const subjectTones = getSubjectTones(items);

  return (
    <>
      <ClassFilters
        filters={filters}
        isFiltered={isFiltered}
        subjects={subjects.items}
        academicPeriods={academicPeriods.items}
      />
      {items.length === 0 ? (
        <p className="text-muted">
          {isFiltered
            ? "No classes match these filters."
            : "You have no classes in use. Create one to get started."}
        </p>
      ) : (
        <div className="flex flex-col gap-6">
          {groupByAcademicPeriod(items).map((group) => (
            <ClassGroup
              key={group.academicPeriod.id}
              {...group}
              subjectTones={subjectTones}
              isCurrent={isCurrentPeriod(group.academicPeriod, today)}
            />
          ))}
        </div>
      )}
      <Pagination path="/classes" filters={filters} page={page} total={total} />
    </>
  );
}
