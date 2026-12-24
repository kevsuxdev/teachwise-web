import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { StudentRoster } from "@/features/students/components/student-roster.component";

export const metadata: Metadata = { title: "Students" };

export default function StudentsPage({
  params,
  searchParams,
}: PageProps<"/classes/[classId]/students">) {
  return (
    <Suspense fallback={<CardSkeleton label="Loading the students" />}>
      <StudentRoster params={params} searchParams={searchParams} />
    </Suspense>
  );
}
