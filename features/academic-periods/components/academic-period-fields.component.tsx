import { TextField } from "@/components/ui/text-field.component";
import type { AcademicPeriod } from "@/features/academic-periods/types/academic-period.type";
import type { FormState } from "@/lib/form-state";

type AcademicPeriodFieldsProps = {
  academicPeriod?: AcademicPeriod;
  fieldErrors: FormState["fieldErrors"];
};

export function AcademicPeriodFields({
  academicPeriod,
  fieldErrors,
}: AcademicPeriodFieldsProps) {
  return (
    <>
      <TextField
        label="Period name"
        name="periodName"
        autoComplete="off"
        defaultValue={academicPeriod?.name}
        hint="For example, 1st Semester 2026–2027 or Quarter 1."
        errors={fieldErrors?.periodName}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="Starts on"
          name="periodStartsOn"
          type="date"
          defaultValue={academicPeriod?.startsOn}
          errors={fieldErrors?.periodStartsOn}
        />
        <TextField
          label="Ends on"
          name="periodEndsOn"
          type="date"
          defaultValue={academicPeriod?.endsOn}
          errors={fieldErrors?.periodEndsOn}
        />
      </div>
    </>
  );
}
