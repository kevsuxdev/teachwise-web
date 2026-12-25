import { PlusIcon } from "@/components/icons/plus.icon";
import { ButtonLink } from "@/components/ui/button-link.component";
import { AssessmentAction } from "@/features/calendar/components/assessment-action.component";
import { getClass } from "@/features/classes/services/class.service";

type GradebookEmptyProps = { classId: string; hasStudents: boolean };

export async function GradebookEmpty({
  classId,
  hasStudents,
}: GradebookEmptyProps) {
  return (
    <div className="flex flex-col items-start gap-4 px-5 py-6 sm:px-6">
      <p className="text-muted">
        {hasStudents
          ? "No assessments yet. Add a quiz, exam or project, then record its scores to see grades here."
          : "No students yet. Add the students of this class to see their grades here."}
      </p>
      {hasStudents ? (
        <AssessmentAction
          classes={[await getClass(classId)]}
          trigger={{ icon: <PlusIcon className="size-5 shrink-0" /> }}
        />
      ) : (
        <ButtonLink href={`/classes/${classId}/students`} variant="secondary">
          <PlusIcon className="size-5 shrink-0" />
          Add students
        </ButtonLink>
      )}
    </div>
  );
}
