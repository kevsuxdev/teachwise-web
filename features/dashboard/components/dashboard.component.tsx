import { PageHeader } from "@/components/shared/page-header.component";
import { getCurrentUser } from "@/features/account/services/account.service";
import { getClasses } from "@/features/classes/services/class.service";
import { ClassGroup } from "@/features/dashboard/components/class-group.component";
import { CreateClassLink } from "@/features/dashboard/components/create-class-link.component";
import { NoClasses } from "@/features/dashboard/components/no-classes.component";
import { groupByAcademicPeriod } from "@/features/dashboard/services/class-group.service";
import { getSubjectTones } from "@/features/dashboard/services/subject-tone.service";

export async function Dashboard() {
  const [{ firstName }, { items, total }] = await Promise.all([
    getCurrentUser(),
    getClasses(),
  ]);

  if (total === 0) {
    return (
      <>
        <PageHeader title="Dashboard" />
        <NoClasses firstName={firstName} />
      </>
    );
  }

  const subjectTones = getSubjectTones(items);
  const classCount = formatCount(total, "class", "classes");
  const subjectCount = formatCount(subjectTones.size, "subject", "subjects");

  return (
    <>
      <PageHeader
        title="Dashboard"
        description={`Hello, ${firstName}. You have ${classCount} in ${subjectCount}.`}
        action={<CreateClassLink />}
      />
      <div className="flex flex-col gap-6">
        {groupByAcademicPeriod(items).map((group) => (
          <ClassGroup
            key={group.academicPeriod.id}
            {...group}
            subjectTones={subjectTones}
          />
        ))}
        {total > items.length && (
          <p className="text-sm text-muted">
            Showing the {items.length} most recent of {total} classes.
          </p>
        )}
      </div>
    </>
  );
}

function formatCount(count: number, singular: string, plural: string): string {
  return `${count} ${count === 1 ? singular : plural}`;
}
