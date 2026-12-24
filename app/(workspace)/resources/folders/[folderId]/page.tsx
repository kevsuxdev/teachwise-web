import type { Metadata } from "next";
import { Suspense } from "react";
import { ListSkeleton } from "@/components/shared/list-skeleton.component";
import { PageMain } from "@/components/shared/page-main.component";
import { FolderDetails } from "@/features/resources/components/folder-details.component";

export const metadata: Metadata = { title: "Folder" };

export default function FolderPage(
  props: PageProps<"/resources/folders/[folderId]">,
) {
  return (
    <PageMain>
      <Suspense fallback={<ListSkeleton label="Loading the folder" />}>
        <FolderDetails {...props} />
      </Suspense>
    </PageMain>
  );
}
