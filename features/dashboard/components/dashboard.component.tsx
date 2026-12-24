import { ButtonLink } from "@/components/ui/button-link.component";
import { getCurrentUser } from "@/features/account/services/account.service";
import { getClasses } from "@/features/classes/services/class.service";
import { ClassGroup } from "@/features/dashboard/components/class-group.component";
import { NoClasses } from "@/features/dashboard/components/no-classes.component";
import { groupByAcademicPeriod } from "@/features/dashboard/services/class-group.service";

export async function Dashboard() {
  const [{ firstName }, { items, total }] = await Promise.all([
    getCurrentUser(),
    getClasses(),
  ]);

  if (total === 0) {
    return <NoClasses firstName={firstName} />;
  }

  const subjectCount = new Set(items.map(({ subject }) => subject.id)).size;

  return (
    <>
      <div className="mt-2 mb-10 flex flex-wrap items-center justify-between gap-4">
        <p className="text-muted">
          Hello, {firstName}. You have {formatCount(total, "class", "classes")}{" "}
          in {formatCount(subjectCount, "subject", "subjects")}.
        </p>
        <ButtonLink href="/classes/new">Create a class</ButtonLink>
      </div>
      {groupByAcademicPeriod(items).map((group) => (
        <ClassGroup key={group.academicPeriod.id} {...group} />
      ))}
      {total > items.length && (
        <p className="border-t border-border pt-6 text-muted">
          Showing the {items.length} most recent of {total} classes.
        </p>
      )}
    </>
  );
}

function formatCount(count: number, singular: string, plural: string): string {
  return `${count} ${count === 1 ? singular : plural}`;
}
