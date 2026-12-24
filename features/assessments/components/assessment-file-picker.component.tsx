import { getAssessment } from "@/features/assessments/services/assessment.service";
import { ResourcePicker } from "@/features/resources/components/resource-picker.component";
import { requireRecordId } from "@/lib/record-id";

type AssessmentFilePickerProps = PageProps<"/assessments/[assessmentId]/files">;

export async function AssessmentFilePicker({
  params,
  searchParams,
}: AssessmentFilePickerProps) {
  const id = requireRecordId((await params).assessmentId);
  const { title } = await getAssessment(id);

  return (
    <ResourcePicker
      target={{ type: "assessment", id }}
      title={title}
      backLabel="Back to the assessment"
      query={await searchParams}
    />
  );
}
