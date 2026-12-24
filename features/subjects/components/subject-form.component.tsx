"use client";

import type { ReactNode } from "react";
import type { ButtonVariant } from "@/components/ui/button.component";
import { DialogForm } from "@/components/ui/dialog-form.component";
import { saveSubject } from "@/features/subjects/actions/subject.action";
import { SubjectFields } from "@/features/subjects/components/subject-fields.component";
import type { Subject } from "@/features/subjects/types/subject.type";

type SubjectFormProps = {
  subject?: Subject;
  variant?: ButtonVariant;
  children: ReactNode;
};

export function SubjectForm({ subject, variant, children }: SubjectFormProps) {
  return (
    <DialogForm
      title={subject ? "Edit subject" : "Add a subject"}
      label={subject && `Edit ${subject.name}`}
      variant={variant}
      trigger={children}
      submitLabel="Save subject"
      action={saveSubject.bind(null, subject?.id)}
    >
      {(fieldErrors) => (
        <SubjectFields subject={subject} fieldErrors={fieldErrors} />
      )}
    </DialogForm>
  );
}
