import { ChevronDownIcon } from "@/components/icons/chevron-down.icon";
import { ListCard } from "@/components/shared/list-card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { ClassTable } from "@/features/classes/components/class-table.component";
import { isActive } from "@/features/classes/services/class-group.service";
import { getClasses } from "@/features/classes/services/class.service";
import { getSubjectTones } from "@/features/classes/services/subject-tone.service";
import { ViewAllLink } from "@/features/dashboard/components/view-all-link.component";
import { WidgetIcon } from "@/features/dashboard/components/widget-icon.component";
import { WIDGET_TITLES } from "@/features/dashboard/types/widget.type";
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
    <ListCard
      header={
        <CardHeader
          title={WIDGET_TITLES.classes}
          icon={<WidgetIcon name="classes" />}
        >
          <ViewAllLink href="/classes" subject="classes" />
        </CardHeader>
      }
    >
      {activeClasses.length === 0 ? (
        <p className="px-5 py-6 text-sm text-pretty text-muted sm:px-6">
          None of your classes are in a current or upcoming term.
        </p>
      ) : (
        <ClassTable
          classes={activeClasses}
          subjectTones={subjectTones}
          today={today}
        />
      )}
      {pastClasses.length > 0 && (
        <details className="group/past border-t border-border">
          <summary className="flex cursor-pointer list-none items-center gap-2 px-5 py-3 text-sm font-medium text-muted transition-colors hover:bg-surface/60 hover:text-foreground focus-visible:-outline-offset-2 sm:px-6 [&::-webkit-details-marker]:hidden">
            <ChevronDownIcon className="size-5 -rotate-90 transition-transform group-open/past:rotate-0" />
            {formatCount(
              pastClasses.length,
              "class from a past term",
              "classes from past terms",
            )}
          </summary>
          <div className="border-t border-border">
            <ClassTable
              classes={pastClasses}
              subjectTones={subjectTones}
              today={today}
            />
          </div>
        </details>
      )}
      {total > items.length && (
        <p className="border-t border-border px-5 py-4 text-sm text-muted sm:px-6">
          Showing the {items.length} most recent of {total} classes.
        </p>
      )}
    </ListCard>
  );
}
