import { TextField } from "@/components/ui/text-field.component";
import type { Subject } from "@/features/subjects/types/subject.type";
import type { FormState } from "@/lib/form-state";

type SubjectFieldsProps = {
  subject?: Subject;
  fieldErrors: FormState["fieldErrors"];
};

export function SubjectFields({ subject, fieldErrors }: SubjectFieldsProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-[2fr_1fr]">
      <TextField
        label="Subject name"
        name="subjectName"
        autoComplete="off"
        defaultValue={subject?.name}
        errors={fieldErrors?.subjectName}
      />
      <TextField
        label="Code (optional)"
        name="subjectCode"
        autoComplete="off"
        defaultValue={subject?.code ?? ""}
        errors={fieldErrors?.subjectCode}
      />
    </div>
  );
}
