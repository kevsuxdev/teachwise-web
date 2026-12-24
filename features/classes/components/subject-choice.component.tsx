import { SelectField } from "@/components/ui/select-field.component";
import { NewRecordFields } from "@/features/classes/components/new-record-fields.component";
import { NEW_RECORD } from "@/features/classes/types/class.type";
import { SubjectFields } from "@/features/subjects/components/subject-fields.component";
import type { Subject } from "@/features/subjects/types/subject.type";
import type { FormState } from "@/lib/form-state";

type SubjectChoiceProps = {
  subjects: Subject[];
  subjectId: string;
  onChange: (subjectId: string) => void;
  fieldErrors: FormState["fieldErrors"];
};

export function SubjectChoice({
  subjects,
  subjectId,
  onChange,
  fieldErrors,
}: SubjectChoiceProps) {
  return (
    <div className="flex flex-col gap-5 border-t border-border pt-5">
      {subjects.length > 0 ? (
        <SelectField
          label="Subject"
          name="subjectId"
          value={subjectId}
          onChange={(event) => onChange(event.target.value)}
          errors={fieldErrors?.subjectId}
        >
          <option value="" disabled>
            Choose a subject
          </option>
          {subjects.map(({ id, name, code }) => (
            <option key={id} value={id}>
              {code ? `${name} (${code})` : name}
            </option>
          ))}
          <option value={NEW_RECORD}>Add a new subject…</option>
        </SelectField>
      ) : (
        <input type="hidden" name="subjectId" value={NEW_RECORD} />
      )}
      {subjectId === NEW_RECORD && (
        <NewRecordFields legend="New subject">
          <SubjectFields fieldErrors={fieldErrors} />
        </NewRecordFields>
      )}
    </div>
  );
}
