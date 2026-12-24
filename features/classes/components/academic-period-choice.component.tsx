import { SelectField } from "@/components/ui/select-field.component";
import { AcademicPeriodFields } from "@/features/academic-periods/components/academic-period-fields.component";
import type { AcademicPeriod } from "@/features/academic-periods/types/academic-period.type";
import { NewRecordFields } from "@/features/classes/components/new-record-fields.component";
import { NEW_RECORD } from "@/features/classes/types/class.type";
import type { FormState } from "@/lib/form-state";

type AcademicPeriodChoiceProps = {
  academicPeriods: AcademicPeriod[];
  academicPeriodId: string;
  onChange: (academicPeriodId: string) => void;
  fieldErrors: FormState["fieldErrors"];
};

export function AcademicPeriodChoice({
  academicPeriods,
  academicPeriodId,
  onChange,
  fieldErrors,
}: AcademicPeriodChoiceProps) {
  return (
    <div className="flex flex-col gap-5 border-t border-border pt-5">
      {academicPeriods.length > 0 ? (
        <SelectField
          label="Academic period"
          name="academicPeriodId"
          value={academicPeriodId}
          onChange={(event) => onChange(event.target.value)}
          errors={fieldErrors?.academicPeriodId}
        >
          {academicPeriods.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
          <option value={NEW_RECORD}>Add a new period…</option>
        </SelectField>
      ) : (
        <input type="hidden" name="academicPeriodId" value={NEW_RECORD} />
      )}
      {academicPeriodId === NEW_RECORD && (
        <NewRecordFields legend="New academic period">
          <AcademicPeriodFields fieldErrors={fieldErrors} />
        </NewRecordFields>
      )}
    </div>
  );
}
