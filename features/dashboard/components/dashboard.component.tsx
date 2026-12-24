import { SlidersIcon } from "@/components/icons/sliders.icon";
import { PageActions } from "@/components/shared/page-actions.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { getCurrentUser } from "@/features/account/services/account.service";
import { CreateClassLink } from "@/features/classes/components/create-class-link.component";
import { getClasses } from "@/features/classes/services/class.service";
import { NoClasses } from "@/features/dashboard/components/no-classes.component";
import { QuickActions } from "@/features/dashboard/components/quick-actions.component";
import { WidgetList } from "@/features/dashboard/components/widget-list.component";
import { isActive } from "@/features/classes/services/class-group.service";
import { getWidgets } from "@/features/dashboard/services/dashboard-layout.service";
import { formatCount } from "@/lib/format-count";
import { getToday } from "@/lib/today";

export async function Dashboard() {
  const [{ firstName }, { items }, widgets, today] = await Promise.all([
    getCurrentUser(),
    getClasses(),
    getWidgets(),
    getToday(),
  ]);

  if (items.length === 0) {
    return (
      <>
        <PageHeader title="Dashboard" />
        <NoClasses firstName={firstName} />
      </>
    );
  }

  const activeClasses = items.filter((item) => isActive(item, today));
  const visibleWidgets = widgets.filter(({ isVisible }) => isVisible);

  return (
    <>
      <PageHeader
        title="Dashboard"
        description={`Hello, ${firstName}. ${describeClasses(
          activeClasses.length,
          new Set(activeClasses.map(({ subject }) => subject.id)).size,
        )}`}
        action={
          <PageActions>
            <ButtonLink href="/dashboard/customize" variant="secondary">
              <SlidersIcon className="size-5 shrink-0 text-muted" />
              Customize
            </ButtonLink>
            <CreateClassLink />
          </PageActions>
        }
      />
      <QuickActions />
      {visibleWidgets.length === 0 ? (
        <p className="text-muted">
          Every section is hidden. Choose Customize to show them again.
        </p>
      ) : (
        <WidgetList widgets={visibleWidgets} />
      )}
    </>
  );
}

function describeClasses(classCount: number, subjectCount: number): string {
  if (classCount === 0) {
    return "None of your classes are in a current or upcoming term.";
  }

  return `You have ${formatCount(classCount, "active class", "active classes")} in ${formatCount(subjectCount, "subject")}.`;
}
