import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageMain } from "@/components/shared/page-main.component";
import { MaterialEditor } from "@/features/materials/components/material-editor.component";

export const metadata: Metadata = { title: "Material" };

export default function MaterialPage({
  params,
}: PageProps<"/assistant/materials/[materialId]">) {
  return (
    <PageMain>
      <Suspense fallback={<CardSkeleton label="Loading the material" />}>
        <MaterialEditor params={params} />
      </Suspense>
    </PageMain>
  );
}
