import { getAcademicPeriods } from "@/features/academic-periods/services/academic-period.service";
import { ClassForm } from "@/features/classes/components/class-form.component";
import { getClass } from "@/features/classes/services/class.service";
import { getSubjects } from "@/features/subjects/services/subject.service";
import { findRecordId } from "@/lib/record-id";

type NewClassProps = Pick<PageProps<"/classes/new">, "searchParams">;

export async function NewClass({ searchParams }: NewClassProps) {
  const sourceId = findRecordId((await searchParams).from);
  const [subjects, academicPeriods, source] = await Promise.all([
    getSubjects(),
    getAcademicPeriods(),
    sourceId ? getClass(sourceId) : undefined,
  ]);

  return (
    <>
      {source && (
        <p className="mb-5 text-muted">
          This copies the details and grading setup of {source.name}. Students,
          scores and lesson plans stay in the original class.
        </p>
      )}
      <ClassForm
        subjects={subjects.items}
        academicPeriods={academicPeriods.items}
        source={source}
      />
    </>
  );
}
