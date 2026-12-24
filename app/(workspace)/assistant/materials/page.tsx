import type { Metadata } from "next";
import { Suspense } from "react";
import { ListSkeleton } from "@/components/shared/list-skeleton.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { IS_ASSISTANT_LOCKED } from "@/features/assistant/services/assistant-status.service";
import { MaterialList } from "@/features/materials/components/material-list.component";

export const metadata: Metadata = { title: "Saved materials" };

export default function MaterialsPage({
  searchParams,
}: PageProps<"/assistant/materials">) {
  return (
    <PageMain>
      <PageHeader
        back={{ href: "/assistant", label: "AI assistant" }}
        title="Saved materials"
        action={
          !IS_ASSISTANT_LOCKED && (
            <ButtonLink href="/assistant">Write a draft</ButtonLink>
          )
        }
      />
      <Suspense fallback={<ListSkeleton label="Loading your materials" />}>
        <MaterialList searchParams={searchParams} />
      </Suspense>
    </PageMain>
  );
}
