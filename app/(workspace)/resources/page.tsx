import type { Metadata } from "next";
import { Suspense } from "react";
import { ListSkeleton } from "@/components/shared/list-skeleton.component";
import { PageActions } from "@/components/shared/page-actions.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { ResourceList } from "@/features/resources/components/resource-list.component";
import { UploadLink } from "@/features/resources/components/upload-link.component";

export const metadata: Metadata = { title: "Resources" };

export default function ResourcesPage({
  searchParams,
}: PageProps<"/resources">) {
  return (
    <PageMain>
      <PageHeader
        title="Resources"
        action={
          <PageActions>
            <ButtonLink href="/resources/folders" variant="secondary">
              Folders
            </ButtonLink>
            <UploadLink />
          </PageActions>
        }
      />
      <Suspense fallback={<ListSkeleton label="Loading your files" />}>
        <ResourceList searchParams={searchParams} />
      </Suspense>
    </PageMain>
  );
}
