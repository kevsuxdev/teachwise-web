import type { Ref } from "react";
import { FieldGroup } from "@/components/ui/field-group.component";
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
    <FieldGroup columns="@sm:grid-cols-2 @3xl:grid-cols-4">
      <TextField
        ref={firstNameRef}
        label="First name"
        name="firstName"
        autoComplete="off"
        defaultValue={student?.firstName}
        errors={fieldErrors?.firstName}
      />
      <TextField
        label="Middle name (optional)"
        name="middleName"
        autoComplete="off"
        defaultValue={student?.middleName ?? ""}
        errors={fieldErrors?.middleName}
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
    </FieldGroup>
  );
}
