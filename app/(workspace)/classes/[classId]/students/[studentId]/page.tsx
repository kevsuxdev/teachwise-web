import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { StudentProfile } from "@/features/students/components/student-profile.component";

export const metadata: Metadata = { title: "Student" };

export default function StudentPage({
  params,
}: PageProps<"/classes/[classId]/students/[studentId]">) {
  return (
    <Suspense fallback={<CardSkeleton label="Loading the student" />}>
      <StudentProfile params={params} />
    </Suspense>
  );
}
