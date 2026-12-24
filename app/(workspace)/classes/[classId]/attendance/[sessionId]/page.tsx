import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { AttendanceDetails } from "@/features/attendance/components/attendance-details.component";

export const metadata: Metadata = { title: "Take attendance" };

export default function AttendanceDatePage({
  params,
  searchParams,
}: PageProps<"/classes/[classId]/attendance/[sessionId]">) {
  return (
    <Suspense fallback={<CardSkeleton label="Loading the students" />}>
      <AttendanceDetails params={params} searchParams={searchParams} />
    </Suspense>
  );
}
