import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { TemplateList } from "@/features/lesson-plans/components/template-list.component";

export const metadata: Metadata = { title: "Lesson templates" };

export default function LessonTemplatesPage() {
  return (
    <PageMain>
      <PageHeader
        title="Lesson templates"
        action={
          <ButtonLink href="/lesson-plans" variant="secondary">
            Back to lesson plans
          </ButtonLink>
        }
      />
      <Suspense fallback={<CardSkeleton label="Loading your templates" />}>
        <TemplateList />
      </Suspense>
    </PageMain>
  );
}
