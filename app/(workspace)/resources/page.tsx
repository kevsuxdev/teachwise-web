import type { Metadata } from "next";
import { Suspense } from "react";
import { FolderIcon } from "@/components/icons/folder.icon";
import { ListSkeleton } from "@/components/shared/list-skeleton.component";
import { PageActions } from "@/components/shared/page-actions.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { Button } from "@/components/ui/button.component";
import { FolderForm } from "@/features/resources/components/folder-form.component";
import { ResourceLibrary } from "@/features/resources/components/resource-library.component";
import { UploadAction } from "@/features/resources/components/upload-action.component";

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
            <FolderForm>
              <FolderIcon className="size-5 shrink-0" />
              New folder
            </FolderForm>
            <Suspense fallback={<Button disabled>Upload files</Button>}>
              <UploadAction />
            </Suspense>
          </PageActions>
        }
      />
      <Suspense fallback={<ListSkeleton label="Loading your files" />}>
        <ResourceLibrary searchParams={searchParams} />
      </Suspense>
    </PageMain>
  );
}
