import { getAcademicPeriods } from "@/features/academic-periods/services/academic-period.service";
import { ClassForm } from "@/features/classes/components/class-form.component";
import { getSubjects } from "@/features/subjects/services/subject.service";

export async function NewClass() {
  const [subjects, academicPeriods] = await Promise.all([
    getSubjects(),
    getAcademicPeriods(),
  ]);

  return (
    <ClassForm
      subjects={subjects.items}
      academicPeriods={academicPeriods.items}
    />
  );
}
