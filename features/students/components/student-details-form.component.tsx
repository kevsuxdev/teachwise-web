"use client";

import { useActionState } from "react";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { updateStudent } from "@/features/students/actions/student.action";
import { StudentFields } from "@/features/students/components/student-fields.component";
import type { Student } from "@/features/students/types/student.type";
import { INITIAL_FORM_STATE } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

type StudentDetailsFormProps = { classId: string; student: Student };

export function StudentDetailsForm(props: StudentDetailsFormProps) {
  return (
    <FreshOnVisit savedVersion={JSON.stringify(props.student)}>
      <StudentDetailsFields {...props} />
    </FreshOnVisit>
  );
}

function StudentDetailsFields({ classId, student }: StudentDetailsFormProps) {
  const [state, action] = useActionState(
    updateStudent.bind(null, classId, student.id),
    INITIAL_FORM_STATE,
  );

  return (
    <form
      action={action}
      onSubmit={submitWithoutReset(action)}
      noValidate
      className="flex flex-col gap-5 px-5 py-5 sm:px-6"
    >
      <StudentFields student={student} fieldErrors={state.fieldErrors} />
      <div className="flex flex-wrap items-center gap-4">
        <SubmitButton variant="secondary" pendingLabel="Saving…">
          Save details
        </SubmitButton>
        {state.message && (
          <FormMessage tone={state.status === "success" ? "success" : "error"}>
            {state.message}
          </FormMessage>
        )}
      </div>
    </form>
  );
}
