"use client";

import type { ReactNode } from "react";
import type { ButtonVariant } from "@/components/ui/button.component";
import { DialogForm } from "@/components/ui/dialog-form.component";
import { saveAcademicPeriod } from "@/features/academic-periods/actions/academic-period.action";
import { AcademicPeriodFields } from "@/features/academic-periods/components/academic-period-fields.component";
import type { AcademicPeriod } from "@/features/academic-periods/types/academic-period.type";

type AcademicPeriodFormProps = {
  academicPeriod?: AcademicPeriod;
  variant?: ButtonVariant;
  children: ReactNode;
};

export function AcademicPeriodForm({
  academicPeriod,
  variant,
  children,
}: AcademicPeriodFormProps) {
  return (
    <DialogForm
      title={academicPeriod ? "Edit academic period" : "Add an academic period"}
      label={academicPeriod && `Edit ${academicPeriod.name}`}
      variant={variant}
      trigger={children}
      submitLabel="Save period"
      action={saveAcademicPeriod.bind(null, academicPeriod?.id)}
    >
      {(fieldErrors) => (
        <AcademicPeriodFields
          academicPeriod={academicPeriod}
          fieldErrors={fieldErrors}
        />
      )}
    </DialogForm>
  );
}
