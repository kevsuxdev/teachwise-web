import { AddAssessment } from "@/features/calendar/components/add-assessment.component";
import type { AddEventOptions } from "@/features/calendar/components/add-event-dialog.component";
import { findChosenClass } from "@/features/classes/services/class-choice.service";
import type { ClassSummary } from "@/features/classes/types/class.type";
import { getGradingSetup } from "@/features/gradebook/services/gradebook.service";

type AssessmentActionProps = AddEventOptions & {
  classes: ClassSummary[];
  classId?: string;
};

export async function AssessmentAction({
  classes,
  classId,
  ...options
}: AssessmentActionProps) {
  const chosenClass = findChosenClass(classes, classId);
  const setup = chosenClass && (await getGradingSetup(chosenClass.id));

  return (
    <AddAssessment
      {...options}
      classes={classes}
      defaultClassId={chosenClass?.id}
      defaultCategories={setup?.categories ?? []}
    />
  );
}
