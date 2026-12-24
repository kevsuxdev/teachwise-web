"use client";

import { useActionState, useRef } from "react";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { TextField } from "@/components/ui/text-field.component";
import { addStudent } from "@/features/students/actions/student.action";
import { INITIAL_FORM_STATE, type FormState } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

export function StudentForm({ classId }: { classId: string }) {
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
    <form
      ref={formRef}
      action={action}
      onSubmit={submitWithoutReset(action)}
      noValidate
      className="flex flex-col gap-4 border-b border-border px-5 py-5 sm:px-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          ref={firstNameRef}
          label="First name"
          name="firstName"
          autoComplete="off"
          errors={state.fieldErrors?.firstName}
        />
        <TextField
          label="Last name"
          name="lastName"
          autoComplete="off"
          errors={state.fieldErrors?.lastName}
        />
      </div>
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
  );
}
