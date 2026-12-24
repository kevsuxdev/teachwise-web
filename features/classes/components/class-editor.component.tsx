import { Card } from "@/components/ui/card.component";
import { getAcademicPeriods } from "@/features/academic-periods/services/academic-period.service";
import { ClassForm } from "@/features/classes/components/class-form.component";
import { getClass } from "@/features/classes/services/class.service";
import { getSubjects } from "@/features/subjects/services/subject.service";
import { requireRecordId } from "@/lib/record-id";

type ClassEditorProps = Pick<PageProps<"/classes/[classId]/edit">, "params">;

export async function ClassEditor({ params }: ClassEditorProps) {
  const id = requireRecordId((await params).classId);
  const [source, subjects, academicPeriods] = await Promise.all([
    getClass(id),
    getSubjects(),
    getAcademicPeriods(),
  ]);

  return (
    <Card className="max-w-2xl p-5 sm:p-6">
      <h2 className="mb-5 text-lg font-semibold">Edit class</h2>
      <ClassForm
        subjects={subjects.items}
        academicPeriods={academicPeriods.items}
        source={source}
        isEditing
      />
    </Card>
  );
}
