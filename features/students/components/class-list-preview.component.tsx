"use client";

import { useActionState } from "react";
import { ButtonLink } from "@/components/ui/button-link.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { importClassList } from "@/features/students/actions/class-list.action";
import { ImportRowList } from "@/features/students/components/import-row-list.component";
import {
  READY_STATUSES,
  type ImportRow,
} from "@/features/students/types/student.type";
import { formatCount } from "@/lib/format-count";
import { INITIAL_FORM_STATE } from "@/lib/form-state";

type ClassListPreviewProps = { classId: string; rows: ImportRow[] };

export function ClassListPreview({ classId, rows }: ClassListPreviewProps) {
  const [state, action] = useActionState(
    importClassList.bind(null, classId),
    INITIAL_FORM_STATE,
  );
  const readyRows = rows.filter(({ status }) =>
    READY_STATUSES.includes(status),
  );
  const skippedRows = rows.filter(
    ({ status }) => !READY_STATUSES.includes(status),
  );

  if (state.status === "success") {
    return (
      <div className="flex flex-wrap items-center gap-4 border-t border-border px-5 py-5 sm:px-6">
        <FormMessage tone="success">{state.message}</FormMessage>
        <ButtonLink href={`/classes/${classId}/students`}>
          See the class list
        </ButtonLink>
      </div>
    );
  }

  return (
    <div className="border-t border-border">
      <div role="status" className="px-5 py-5 sm:px-6">
        <p className="font-medium">
          {formatCount(readyRows.length, "student")} ready to add
        </p>
        {skippedRows.length > 0 && (
          <p className="mt-1 text-sm text-muted">
            {formatCount(skippedRows.length, "row")} will be skipped. You can
            fix the file and check it again, or continue without them.
          </p>
        )}
      </div>
      {skippedRows.length > 0 && (
        <ImportRowList title="Skipped" rows={skippedRows} />
      )}
      {readyRows.length > 0 && (
        <>
          <ImportRowList title="Ready to add" rows={readyRows} />
          <form
            action={action}
            className="flex flex-wrap items-center gap-4 border-t border-border px-5 py-4 sm:px-6"
          >
            <input
              type="hidden"
              name="students"
              value={JSON.stringify(readyRows)}
            />
            <SubmitButton pendingLabel="Adding…">
              Add {formatCount(readyRows.length, "student")}
            </SubmitButton>
            {state.message && (
              <FormMessage tone="error">{state.message}</FormMessage>
            )}
          </form>
        </>
      )}
    </div>
  );
}
