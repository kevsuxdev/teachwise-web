import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { ClassListImport } from "@/features/students/components/class-list-import.component";

export const metadata: Metadata = { title: "Import a class list" };

export default function ImportStudentsPage({
  params,
}: PageProps<"/classes/[classId]/students/import">) {
  return (
    <Suspense fallback={<CardSkeleton label="Loading the import form" />}>
      <ClassListImport params={params} />
    </Suspense>
  );
}
