import { getListedName } from "@/features/students/services/student-name.service";
import type {
  ImportRow,
  ImportStatus,
} from "@/features/students/types/student.type";

const NOTES: Partial<Record<ImportStatus, string>> = {
  known: "Already in your records",
  returning: "Was removed, will be put back",
  enrolled: "Already in this class",
  repeated: "Repeated in this file",
  "number-taken": "This number belongs to another student",
  invalid: "Needs a first and last name, up to 100 characters each",
};

type ImportRowListProps = { title: string; rows: ImportRow[] };

export function ImportRowList({ title, rows }: ImportRowListProps) {
  return (
    <section className="border-t border-border">
      <h3 className="px-5 pt-4 pb-2 text-sm font-semibold sm:px-6">{title}</h3>
      <ul
        tabIndex={0}
        aria-label={title}
        className="max-h-80 divide-y divide-border overflow-y-auto"
      >
        {rows.map((row) => (
          <li
            key={row.line}
            className="flex flex-wrap items-baseline gap-x-4 px-5 py-2 text-sm sm:px-6"
          >
            <span className="w-14 shrink-0 text-muted tabular-nums">
              Row {row.line}
            </span>
            <span className="min-w-0 break-words">
              {row.firstName || row.lastName ? getListedName(row) : "No name"}
            </span>
            {row.studentNumber && (
              <span className="break-all text-muted">{row.studentNumber}</span>
            )}
            {NOTES[row.status] && (
              <span className="text-muted sm:ml-auto">{NOTES[row.status]}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
