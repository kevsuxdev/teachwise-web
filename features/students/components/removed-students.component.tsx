import { ChevronDownIcon } from "@/components/icons/chevron-down.icon";
import { ActionButton } from "@/components/ui/action-button.component";
import { Card } from "@/components/ui/card.component";
import { restoreStudent } from "@/features/students/actions/student.action";
import { getListedName } from "@/features/students/services/student-name.service";
import { getStudents } from "@/features/students/services/student.service";
import { formatCount } from "@/lib/format-count";

export async function RemovedStudents({ classId }: { classId: string }) {
  const { items, total } = await getStudents(classId, { isArchived: true });

  if (total === 0) {
    return null;
  }

  return (
    <details className="group mt-6">
      <summary className="flex w-fit cursor-pointer list-none items-center gap-2 rounded-lg py-2 text-sm font-medium text-muted hover:text-foreground [&::-webkit-details-marker]:hidden">
        <ChevronDownIcon className="size-5 -rotate-90 transition-transform group-open:rotate-0" />
        {formatCount(total, "removed student")}
      </summary>
      <Card className="mt-3">
        <ul className="divide-y divide-border">
          {items.map((student) => (
            <li
              key={student.id}
              className="flex items-center justify-between gap-4 py-1.5 pr-2 pl-5 sm:pr-3 sm:pl-6"
            >
              <p className="min-w-0 break-words">{getListedName(student)}</p>
              <ActionButton
                variant="quiet"
                pendingLabel="Restoring…"
                aria-label={`Put back ${student.firstName} ${student.lastName}`}
                action={restoreStudent.bind(null, classId, student.id)}
              >
                Put back
              </ActionButton>
            </li>
          ))}
        </ul>
      </Card>
    </details>
  );
}
