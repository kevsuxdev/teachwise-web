"use client";

import { useActionState, useState } from "react";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { ListColumns } from "@/components/shared/list-columns.component";
import { Button } from "@/components/ui/button.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { saveAttendance } from "@/features/attendance/actions/attendance.action";
import {
  ATTENDANCE_COLUMNS,
  AttendanceRow,
  type AttendanceMark,
} from "@/features/attendance/components/attendance-row.component";
import type { SessionTarget } from "@/features/attendance/services/attendance.service";
import type {
  AttendanceStatus,
  StudentRecord,
} from "@/features/attendance/types/attendance.type";
import { formatCount } from "@/lib/format-count";
import { INITIAL_FORM_STATE } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

type AttendanceFormProps = {
  target: SessionTarget;
  records: (StudentRecord & { checkedInTime?: string })[];
};

export function AttendanceForm(props: AttendanceFormProps) {
  return (
    <FreshOnVisit>
      <AttendanceFields {...props} />
    </FreshOnVisit>
  );
}

function AttendanceFields({ target, records }: AttendanceFormProps) {
  const [edits, setEdits] = useState<Record<string, AttendanceMark>>({});
  const [state, action] = useActionState(
    saveAttendance.bind(null, target),
    INITIAL_FORM_STATE,
  );
  const rows = records.map((record) => {
    const saved = { status: record.status, note: record.note ?? "" };
    const mark = edits[record.student.id] ?? saved;

    return {
      ...record,
      mark,
      isChanged:
        mark.status !== saved.status || mark.note.trim() !== saved.note,
    };
  });
  const unmarked = rows.filter(({ mark }) => mark.status === null);
  const changedCount = rows.filter(({ isChanged }) => isChanged).length;

  function markTheRest(status: AttendanceStatus) {
    setEdits({
      ...edits,
      ...Object.fromEntries(
        unmarked.map(({ student, mark }) => [student.id, { ...mark, status }]),
      ),
    });
  }

  return (
    <form
      action={action}
      onSubmit={submitWithoutReset(action)}
      noValidate
      aria-label="Attendance"
      className="@container"
    >
      {unmarked.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-border bg-background px-5 py-3 text-sm sm:px-6">
          <p className="tabular-nums">
            {formatCount(unmarked.length, "student")} not marked yet
          </p>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={() => markTheRest("present")}>
              Mark the rest present
            </Button>
            <Button variant="secondary" onClick={() => markTheRest("absent")}>
              Mark the rest absent
            </Button>
          </div>
        </div>
      )}
      <ListColumns className={ATTENDANCE_COLUMNS}>
        <span>Student</span>
        <span>Attendance</span>
        <span>Note</span>
      </ListColumns>
      <ul className="divide-y divide-border">
        {rows.map(({ student, checkedInTime, mark, isChanged }) => (
          <AttendanceRow
            key={student.id}
            student={student}
            checkedInTime={checkedInTime}
            mark={mark}
            isChanged={isChanged}
            onChange={(next) => setEdits({ ...edits, [student.id]: next })}
          />
        ))}
      </ul>
      <div className="sticky bottom-0 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-b-2xl border-t border-border bg-card px-5 py-4 sm:px-6">
        <SubmitButton pendingLabel="Saving…">Save attendance</SubmitButton>
        {changedCount > 0 && (
          <p className="text-sm text-muted tabular-nums">
            {formatCount(changedCount, "change")} not saved
          </p>
        )}
        {state.message && (changedCount === 0 || state.status === "error") && (
          <FormMessage tone={state.status === "success" ? "success" : "error"}>
            {state.message}
          </FormMessage>
        )}
      </div>
    </form>
  );
}
