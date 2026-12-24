"use client";

import { useActionState } from "react";
import { FileField } from "@/components/ui/file-field.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import {
  checkClassList,
  type ImportCheckState,
} from "@/features/students/actions/class-list.action";
import { ClassListPreview } from "@/features/students/components/class-list-preview.component";
import { findFileError } from "@/features/students/validations/class-list-file.validation";
import { convertExcelToCsv } from "@/lib/excel-file";
import { INITIAL_FORM_STATE } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

export function ClassListForm({ classId }: { classId: string }) {
  const [state, action] = useActionState<ImportCheckState, FormData>(
    async (previous, formData) => {
      const file = await convertExcelToCsv(formData.get("file") as File);
      const fileError = findFileError(file);

      if (fileError) {
        return fileError;
      }

      formData.set("file", file);
      return checkClassList(classId, previous, formData);
    },
    INITIAL_FORM_STATE,
  );

  return (
    <>
      <form
        action={action}
        onSubmit={submitWithoutReset(action)}
        noValidate
        className="flex flex-col gap-5 px-5 py-5 sm:px-6"
      >
        {state.message && (
          <FormMessage tone="error">{state.message}</FormMessage>
        )}
        <FileField
          label="Excel or CSV file"
          name="file"
          accept=".xlsx,.csv,text/csv"
          errors={state.fieldErrors?.file}
        />
        <SubmitButton
          variant={state.rows ? "secondary" : "primary"}
          pendingLabel="Checking…"
          className="self-start"
        >
          {state.rows ? "Check again" : "Check the file"}
        </SubmitButton>
      </form>
      {state.rows && (
        <ClassListPreview
          key={JSON.stringify(state.rows)}
          classId={classId}
          rows={state.rows}
        />
      )}
    </>
  );
}
