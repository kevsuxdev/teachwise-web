import {
  ATTENDANCE_STATUSES,
  STATUS_LABELS,
  type AttendanceStatus,
} from "@/features/attendance/types/attendance.type";

const CHOSEN_CLASS_NAMES: Record<AttendanceStatus, string> = {
  present: "has-checked:bg-success-surface has-checked:text-success",
  late: "has-checked:bg-warning-surface has-checked:text-warning",
  absent: "has-checked:bg-danger-surface has-checked:text-danger",
  excused: "has-checked:bg-surface has-checked:text-link",
};

type StatusChoiceProps = {
  legend: string;
  name: string;
  status: AttendanceStatus | null;
  onChange: (status: AttendanceStatus) => void;
};

export function StatusChoice({
  legend,
  name,
  status,
  onChange,
}: StatusChoiceProps) {
  return (
    <fieldset className="min-w-0">
      <legend className="sr-only">{legend}</legend>
      <div className="grid grid-cols-4 divide-x divide-field-border rounded-lg border border-field-border">
        {ATTENDANCE_STATUSES.map((option) => (
          <label
            key={option}
            className={`relative flex min-h-11 cursor-pointer items-center justify-center px-1 text-sm font-medium text-muted transition-colors first:rounded-l-[0.5625rem] last:rounded-r-[0.5625rem] hover:text-foreground has-checked:inset-ring-2 has-checked:inset-ring-current has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-link sm:px-4 pointer-fine:min-h-10 ${CHOSEN_CLASS_NAMES[option]}`}
          >
            <input
              type="radio"
              name={name}
              value={option}
              checked={status === option}
              onChange={() => onChange(option)}
              className="absolute inset-0 cursor-pointer appearance-none focus-visible:outline-none"
            />
            {STATUS_LABELS[option]}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
