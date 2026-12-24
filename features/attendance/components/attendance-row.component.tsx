"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button.component";
import { FIELD_CLASS_NAME } from "@/components/ui/form-field.component";
import { StatusChoice } from "@/features/attendance/components/status-choice.component";
import {
  MAX_NOTE_LENGTH,
  type AttendanceStatus,
  type StudentRecord,
} from "@/features/attendance/types/attendance.type";
import { getListedName } from "@/features/students/services/student-name.service";

export type AttendanceMark = { status: AttendanceStatus | null; note: string };

export const ATTENDANCE_COLUMNS =
  "@3xl:grid-cols-[minmax(0,1fr)_22rem_minmax(0,1fr)]";

type AttendanceRowProps = {
  student: StudentRecord["student"];
  checkedInTime?: string;
  mark: AttendanceMark;
  isChanged: boolean;
  onChange: (mark: AttendanceMark) => void;
};

export function AttendanceRow({
  student,
  checkedInTime,
  mark,
  isChanged,
  onChange,
}: AttendanceRowProps) {
  const [isNoteOpen, setIsNoteOpen] = useState(false);
  const hasNoteField = isNoteOpen || mark.note !== "";
  const name = `${student.firstName} ${student.lastName}`;

  return (
    <li
      className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 px-5 py-3 text-sm sm:px-6 @3xl:gap-x-6 ${ATTENDANCE_COLUMNS}`}
    >
      {isChanged && <input type="hidden" name="studentId" value={student.id} />}
      <div className="min-w-0">
        <p className="text-base font-medium break-words">
          {getListedName(student)}
        </p>
        {checkedInTime && (
          <p className="text-muted">Checked in at {checkedInTime}</p>
        )}
      </div>
      <div className="col-span-2 row-start-2 @3xl:col-span-1 @3xl:row-start-auto">
        <StatusChoice
          legend={`Attendance of ${name}`}
          name={`status-${student.id}`}
          status={mark.status}
          onChange={(status) => onChange({ ...mark, status })}
        />
      </div>
      {mark.status && !hasNoteField && (
        <Button
          variant="quiet"
          aria-label={`Add a note for ${name}`}
          onClick={() => setIsNoteOpen(true)}
          className="col-start-2 row-start-1 -mr-3 @3xl:col-start-auto @3xl:row-start-auto @3xl:mr-0 @3xl:-ml-3 @3xl:justify-self-start"
        >
          Add a note
        </Button>
      )}
      {hasNoteField && (
        <input
          name={`note-${student.id}`}
          aria-label={`Note for ${name}`}
          placeholder="Note, for example the reason"
          autoComplete="off"
          autoFocus={mark.note === ""}
          maxLength={MAX_NOTE_LENGTH}
          value={mark.note}
          onChange={(event) => {
            setIsNoteOpen(true);
            onChange({ ...mark, note: event.target.value });
          }}
          className={`${FIELD_CLASS_NAME} col-span-2 @3xl:col-span-1`}
        />
      )}
    </li>
  );
}
