"use client";

import { useActionState, useRef, useState } from "react";
import { ChevronDownIcon } from "@/components/icons/chevron-down.icon";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { addStudent } from "@/features/students/actions/student.action";
import { StudentFields } from "@/features/students/components/student-fields.component";
import { INITIAL_FORM_STATE, type FormState } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

type StudentFormProps = { classId: string; hasStudents: boolean };

export function StudentForm({ classId, hasStudents }: StudentFormProps) {
  const [isOpenAtFirst] = useState(!hasStudents);
  const formRef = useRef<HTMLFormElement>(null);
  const firstNameRef = useRef<HTMLInputElement>(null);
  const [state, action] = useActionState(
    async (_previous: FormState, formData: FormData) => {
      const next = await addStudent(classId, formData);

      if (next.status === "success") {
        formRef.current?.reset();
        firstNameRef.current?.focus();
      }

      return next;
    },
    INITIAL_FORM_STATE,
  );

  return (
    <details open={isOpenAtFirst} className="group/add border-b border-border">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 px-5 py-3 text-sm font-medium transition-colors hover:bg-surface/60 focus-visible:-outline-offset-2! sm:px-6 [&::-webkit-details-marker]:hidden">
        <ChevronDownIcon className="size-5 -rotate-90 text-muted transition-transform group-open/add:rotate-0" />
        Add a student
      </summary>
      <form
        ref={formRef}
        action={action}
        onSubmit={submitWithoutReset(action)}
        noValidate
        className="flex flex-col gap-4 px-5 pt-2 pb-5 sm:px-6"
      >
        <StudentFields
          firstNameRef={firstNameRef}
          fieldErrors={state.fieldErrors}
        />
        <SubmitButton
          variant="secondary"
          pendingLabel="Adding…"
          className="self-start"
        >
          Add student
        </SubmitButton>
        {state.message && (
          <FormMessage tone={state.status === "success" ? "success" : "error"}>
            {state.message}
          </FormMessage>
        )}
      </form>
    </details>
  );
}
