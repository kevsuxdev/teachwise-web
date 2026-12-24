import type { Metadata } from "next";
import { Suspense } from "react";
import { FormSkeleton } from "@/components/shared/form-skeleton.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { Card } from "@/components/ui/card.component";
import { NewClass } from "@/features/classes/components/new-class.component";

export const metadata: Metadata = { title: "Create a class" };

export default function NewClassPage({
  searchParams,
}: PageProps<"/classes/new">) {
  return (
    <PageMain>
      <PageHeader
        back={{ href: "/classes", label: "Classes" }}
        title="Create a class"
      />
      <Card className="p-5 sm:p-6">
        <Suspense fallback={<FormSkeleton label="Loading the class form" />}>
          <NewClass searchParams={searchParams} />
        </Suspense>
      </Card>
    </PageMain>
  );
}
