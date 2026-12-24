import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { FolderList } from "@/features/resources/components/folder-list.component";

export const metadata: Metadata = { title: "Folders" };

export default function FoldersPage() {
  return (
    <PageMain>
      <PageHeader
        title="Folders"
        description="Keep the files in your resources in order."
        action={
          <ButtonLink href="/resources" variant="secondary">
            Back to resources
          </ButtonLink>
        }
      />
      <Suspense fallback={<CardSkeleton label="Loading your folders" />}>
        <FolderList />
      </Suspense>
    </PageMain>
  );
}
