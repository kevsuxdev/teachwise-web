import type { Metadata } from "next";
import { Suspense } from "react";
import { FormSkeleton } from "@/components/shared/form-skeleton.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { UploadPage } from "@/features/resources/components/upload-page.component";

export const metadata: Metadata = { title: "Upload files" };

export default function UploadResourcesPage() {
  return (
    <PageMain>
      <PageHeader
        title="Upload files"
        action={
          <ButtonLink href="/resources" variant="secondary">
            Back to resources
          </ButtonLink>
        }
      />
      <Suspense fallback={<FormSkeleton label="Loading the form" />}>
        <UploadPage />
      </Suspense>
    </PageMain>
  );
}
