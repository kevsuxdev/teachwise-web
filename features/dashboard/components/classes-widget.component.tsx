import { ChevronDownIcon } from "@/components/icons/chevron-down.icon";
import { getClasses } from "@/features/classes/services/class.service";
import { ClassGroup } from "@/features/dashboard/components/class-group.component";
import {
  groupByAcademicPeriod,
  isActive,
  isCurrentPeriod,
} from "@/features/dashboard/services/class-group.service";
import { getSubjectTones } from "@/features/dashboard/services/subject-tone.service";
import { formatCount } from "@/lib/format-count";
import { getToday } from "@/lib/today";

export async function ClassesWidget() {
  const [{ items, total }, today] = await Promise.all([
    getClasses(),
    getToday(),
  ]);
  const subjectTones = getSubjectTones(items);
  const activeClasses = items.filter((item) => isActive(item, today));
  const pastClasses = items.filter((item) => !isActive(item, today));

  return (
    <div className="flex flex-col gap-6">
      {groupByAcademicPeriod(activeClasses).map((group) => (
        <ClassGroup
          key={group.academicPeriod.id}
          {...group}
          subjectTones={subjectTones}
          isCurrent={isCurrentPeriod(group.academicPeriod, today)}
        />
      ))}
      {pastClasses.length > 0 && (
        <details className="group">
          <summary className="flex w-fit cursor-pointer list-none items-center gap-2 rounded-lg py-2 text-sm font-medium text-muted hover:text-foreground [&::-webkit-details-marker]:hidden">
            <ChevronDownIcon className="size-5 -rotate-90 transition-transform group-open:rotate-0" />
            {formatCount(
              pastClasses.length,
              "class from a past term",
              "classes from past terms",
            )}
          </summary>
          <div className="mt-3 flex flex-col gap-6">
            {groupByAcademicPeriod(pastClasses).map((group) => (
              <ClassGroup
                key={group.academicPeriod.id}
                {...group}
                subjectTones={subjectTones}
              />
            ))}
          </div>
        </details>
      )}
      {total > items.length && (
        <p className="text-sm text-muted">
          Showing the {items.length} most recent of {total} classes.
        </p>
      )}
    </div>
  );
}
