import type { Metadata } from "next";
import { Suspense } from "react";
import { SlidersIcon } from "@/components/icons/sliders.icon";
import { ListSkeleton } from "@/components/shared/list-skeleton.component";
import { PageActions } from "@/components/shared/page-actions.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { ClassList } from "@/features/classes/components/class-list.component";
import { CreateClassLink } from "@/features/classes/components/create-class-link.component";

export const metadata: Metadata = { title: "Classes" };

export default function ClassesPage({ searchParams }: PageProps<"/classes">) {
  return (
    <PageMain>
      <PageHeader
        title="Classes"
        action={
          <PageActions>
            <ButtonLink href="/classes/setup" variant="secondary">
              <SlidersIcon className="size-5 shrink-0" />
              Subjects and periods
            </ButtonLink>
            <CreateClassLink />
          </PageActions>
        }
      />
      <Suspense
        fallback={<ListSkeleton label="Loading your classes" hasTabs />}
      >
        <ClassList searchParams={searchParams} />
      </Suspense>
    </PageMain>
  );
}
