import { ManagedRow } from "@/components/shared/managed-row.component";
import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { removeAcademicPeriod } from "@/features/academic-periods/actions/academic-period.action";
import { AcademicPeriodForm } from "@/features/academic-periods/components/academic-period-form.component";
import { getAcademicPeriods } from "@/features/academic-periods/services/academic-period.service";
import { formatDateRange } from "@/lib/format-date";

export async function AcademicPeriodList() {
  const { items } = await getAcademicPeriods();

  return (
    <Card>
      <CardHeader title="Academic periods">
        <AcademicPeriodForm>Add a period</AcademicPeriodForm>
      </CardHeader>
      {items.length === 0 ? (
        <p className="px-5 py-6 text-sm text-muted sm:px-6">
          No academic periods yet. Add your school years, semesters, trimesters
          or quarters here.
        </p>
      ) : (
        <ul className="divide-y divide-border">
          {items.map((academicPeriod) => (
            <ManagedRow
              key={academicPeriod.id}
              name={academicPeriod.name}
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
      )}
    </Card>
  );
}
