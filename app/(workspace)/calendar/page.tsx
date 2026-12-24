import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageActions } from "@/components/shared/page-actions.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { PlusIcon } from "@/components/icons/plus.icon";
import { ButtonLink } from "@/components/ui/button-link.component";
import { Calendar } from "@/features/calendar/components/calendar.component";
import { EventIcon } from "@/features/calendar/components/event-icon.component";

export const metadata: Metadata = { title: "Calendar" };

export default function CalendarPage({ searchParams }: PageProps<"/calendar">) {
  return (
    <PageMain>
      <PageHeader
        title="Calendar"
        action={
          <PageActions>
            <ButtonLink href="/lesson-plans/new" variant="secondary">
              <EventIcon type="lesson" className="size-5" />
              Plan a lesson
            </ButtonLink>
            <ButtonLink href="/assessments/new" variant="secondary">
              <EventIcon type="assessment" className="size-5" />
              Add an assessment
            </ButtonLink>
            <ButtonLink href="/deadlines/new?from=calendar">
              <PlusIcon className="size-5 shrink-0" />
              Add a deadline
            </ButtonLink>
          </PageActions>
        }
      />
      <Suspense fallback={<CardSkeleton label="Loading your calendar" />}>
        <Calendar searchParams={searchParams} />
      </Suspense>
    </PageMain>
  );
}
