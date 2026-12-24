import { CalendarIcon } from "@/components/icons/calendar.icon";
import { PlusIcon } from "@/components/icons/plus.icon";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { ListCard } from "@/components/shared/list-card.component";
import { ListColumns } from "@/components/shared/list-columns.component";
import {
  MANAGED_COLUMNS,
  ManagedRow,
} from "@/components/shared/managed-row.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { removeAcademicPeriod } from "@/features/academic-periods/actions/academic-period.action";
import { AcademicPeriodForm } from "@/features/academic-periods/components/academic-period-form.component";
import { PeriodBadge } from "@/features/academic-periods/components/period-badge.component";
import { getAcademicPeriods } from "@/features/academic-periods/services/academic-period.service";
import { formatDateRange } from "@/lib/format-date";
import { getToday } from "@/lib/today";

export async function AcademicPeriodList() {
  const [{ items }, today] = await Promise.all([
    getAcademicPeriods(),
    getToday(),
  ]);

  return (
    <ListCard
      header={
        <CardHeader title="Academic periods">
          <AcademicPeriodForm>
            <PlusIcon className="size-5 shrink-0" />
            Add a period
          </AcademicPeriodForm>
        </CardHeader>
      }
    >
      {items.length === 0 ? (
        <EmptyMessage
          icon={<CalendarIcon />}
          title="No academic periods yet"
          text="Add your school years, semesters, trimesters or quarters here."
        />
      ) : (
        <>
          <ListColumns className={MANAGED_COLUMNS}>
            <span>Period</span>
            <span>Dates</span>
            <span>Used by</span>
          </ListColumns>
          <ul className="divide-y divide-border">
            {items.map((academicPeriod) => (
              <ManagedRow
                key={academicPeriod.id}
                name={academicPeriod.name}
                badge={
                  <PeriodBadge academicPeriod={academicPeriod} today={today} />
                }
                detailsLabel="Dates"
                details={formatDateRange(
                  academicPeriod.startsOn,
                  academicPeriod.endsOn,
                )}
                classCount={academicPeriod.classCount}
                editor={
                  <AcademicPeriodForm
                    academicPeriod={academicPeriod}
                    variant="quiet"
                  >
                    Edit
                  </AcademicPeriodForm>
                }
                onDelete={removeAcademicPeriod.bind(null, academicPeriod.id)}
              />
            ))}
          </ul>
        </>
      )}
    </ListCard>
  );
}
