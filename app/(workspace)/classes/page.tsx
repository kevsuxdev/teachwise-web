import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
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
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/classes/setup" variant="secondary">
              Subjects and periods
            </ButtonLink>
            <CreateClassLink />
          </div>
        }
      />
      <Suspense fallback={<CardSkeleton label="Loading your classes" />}>
        <ClassList searchParams={searchParams} />
      </Suspense>
    </PageMain>
  );
}
