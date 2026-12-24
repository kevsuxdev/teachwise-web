import type { Ref } from "react";
import { TextField } from "@/components/ui/text-field.component";
import type { Student } from "@/features/students/types/student.type";
import type { FormState } from "@/lib/form-state";

type StudentFieldsProps = {
  student?: Student;
  firstNameRef?: Ref<HTMLInputElement>;
  fieldErrors: FormState["fieldErrors"];
};

export function StudentFields({
  student,
  firstNameRef,
  fieldErrors,
}: StudentFieldsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <TextField
        ref={firstNameRef}
        label="First name"
        name="firstName"
        autoComplete="off"
        defaultValue={student?.firstName}
        errors={fieldErrors?.firstName}
      />
      <TextField
        label="Last name"
        name="lastName"
        autoComplete="off"
        defaultValue={student?.lastName}
        errors={fieldErrors?.lastName}
      />
      <TextField
        label="Student number (optional)"
        name="studentNumber"
        autoComplete="off"
        defaultValue={student?.studentNumber ?? ""}
        errors={fieldErrors?.studentNumber}
      />
    </div>
  );
}
