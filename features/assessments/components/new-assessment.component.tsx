import { Card } from "@/components/ui/card.component";
import { AssessmentForm } from "@/features/assessments/components/assessment-form.component";
import { ClassRequired } from "@/features/classes/components/class-required.component";
import { getClasses } from "@/features/classes/services/class.service";
import { findRecordId } from "@/lib/record-id";

type NewAssessmentProps = Pick<PageProps<"/assessments/new">, "searchParams">;

export async function NewAssessment({ searchParams }: NewAssessmentProps) {
  const [{ classId }, { items }] = await Promise.all([
    searchParams,
    getClasses(),
  ]);

  if (items.length === 0) {
    return (
      <ClassRequired reason="An assessment belongs to one of your classes." />
    );
  }

  return (
    <Card className="max-w-2xl p-5 sm:p-6">
      <AssessmentForm classes={items} defaultClassId={findRecordId(classId)} />
    </Card>
  );
}
