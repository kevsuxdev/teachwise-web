import { getLessonPlan } from "@/features/lesson-plans/services/lesson-plan.service";
import { ResourcePicker } from "@/features/resources/components/resource-picker.component";
import { requireRecordId } from "@/lib/record-id";

type LessonFilePickerProps = PageProps<"/lesson-plans/[lessonPlanId]/files">;

export async function LessonFilePicker({
  params,
  searchParams,
}: LessonFilePickerProps) {
  const id = requireRecordId((await params).lessonPlanId);
  const { title } = await getLessonPlan(id);

  return (
    <ResourcePicker
      target={{ type: "lesson-plan", id }}
      title={title}
      backLabel="Back to the lesson"
      query={await searchParams}
    />
  );
}
