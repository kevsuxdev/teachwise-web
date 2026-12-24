import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageMain } from "@/components/shared/page-main.component";
import { MaterialSheet } from "@/features/materials/components/material-sheet.component";

export const metadata: Metadata = { title: "Material" };

export default function PrintMaterialPage({
  params,
}: PageProps<"/assistant/materials/[materialId]/print">) {
  return (
    <PageMain>
      <Suspense fallback={<CardSkeleton label="Loading the material" />}>
        <MaterialSheet params={params} />
      </Suspense>
    </PageMain>
  );
}
