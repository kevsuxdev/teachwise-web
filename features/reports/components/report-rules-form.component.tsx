"use client";

import { SlidersIcon } from "@/components/icons/sliders.icon";
import { DialogForm } from "@/components/ui/dialog-form.component";
import { TextField } from "@/components/ui/text-field.component";
import { saveReportRules } from "@/features/reports/actions/report-rules.action";
import type { ReportRules } from "@/features/reports/types/report.type";

type ReportRulesFormProps = { classId: string; rules: ReportRules };

export function ReportRulesForm({ classId, rules }: ReportRulesFormProps) {
  return (
    <DialogForm
      title="Rules for this class"
      trigger={
        <>
          <SlidersIcon className="size-5 shrink-0" />
          Change rules
        </>
      }
      variant="secondary"
      submitLabel="Save rules"
      action={saveReportRules.bind(null, classId)}
    >
      {(fieldErrors) => (
        <>
          <TextField
            label="Passing grade (%)"
            name="passingGrade"
            inputMode="decimal"
            autoComplete="off"
            defaultValue={rules.passingGrade}
            errors={fieldErrors?.passingGrade}
          />
          <TextField
            label="Missing scores (optional)"
            name="missingLimit"
            inputMode="numeric"
            autoComplete="off"
            defaultValue={rules.missingLimit ?? ""}
            hint="List students with this many missing scores or more."
            errors={fieldErrors?.missingLimit}
          />
          <TextField
            label="Drop in results (optional)"
            name="dropLimit"
            inputMode="numeric"
            autoComplete="off"
            defaultValue={rules.dropLimit ?? ""}
            hint="List students whose last 3 scores average this many points lower than the scores before. A student needs 6 scores for this."
            errors={fieldErrors?.dropLimit}
          />
        </>
      )}
    </DialogForm>
  );
}
