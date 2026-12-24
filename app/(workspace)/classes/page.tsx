import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { ClassList } from "@/features/classes/components/class-list.component";
import { ClassListSkeleton } from "@/features/classes/components/class-list-skeleton.component";
import { CreateClassLink } from "@/features/classes/components/create-class-link.component";

export const metadata: Metadata = { title: "Classes" };

export default function ClassesPage({ searchParams }: PageProps<"/classes">) {
  return (
    <PageMain>
      <PageHeader
        title="Classes"
        action={
          <div className="flex w-full flex-wrap gap-3 *:flex-1 sm:w-auto sm:*:flex-none">
            <ButtonLink href="/classes/setup" variant="secondary">
              Subjects and periods
            </ButtonLink>
            <CreateClassLink />
          </div>
        }
      />
      <Suspense fallback={<ClassListSkeleton />}>
        <ClassList searchParams={searchParams} />
      </Suspense>
    </PageMain>
  );
}
