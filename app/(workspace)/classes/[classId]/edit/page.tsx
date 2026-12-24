import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { ClassEditor } from "@/features/classes/components/class-editor.component";

export const metadata: Metadata = { title: "Edit class" };

export default function EditClassPage({
  params,
}: PageProps<"/classes/[classId]/edit">) {
  return (
    <Suspense fallback={<CardSkeleton label="Loading the class form" />}>
      <ClassEditor params={params} />
    </Suspense>
  );
}
