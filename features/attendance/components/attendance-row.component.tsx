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
    <li className="grid items-center gap-x-6 gap-y-2 px-5 py-3 text-sm sm:px-6 @2xl:grid-cols-[minmax(0,1fr)_auto]">
      {isChanged && <input type="hidden" name="studentId" value={student.id} />}
      <div className="flex min-w-0 items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-base font-medium break-words">
            {getListedName(student)}
          </p>
          {checkedInTime && (
            <p className="text-muted">Checked in at {checkedInTime}</p>
          )}
        </div>
        {mark.status && !hasNoteField && (
          <Button
            variant="quiet"
            aria-label={`Add a note for ${name}`}
            onClick={() => setIsNoteOpen(true)}
          >
            Add a note
          </Button>
        )}
      </div>
      <StatusChoice
        legend={`Attendance of ${name}`}
        name={`status-${student.id}`}
        status={mark.status}
        onChange={(status) => onChange({ ...mark, status })}
      />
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
          className={`${FIELD_CLASS_NAME} @2xl:col-span-2`}
        />
      )}
    </li>
  );
}
