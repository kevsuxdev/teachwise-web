import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { ClassAttendance } from "@/features/attendance/components/class-attendance.component";

export const metadata: Metadata = { title: "Attendance" };

export default function AttendancePage({
  params,
  searchParams,
}: PageProps<"/classes/[classId]/attendance">) {
  return (
    <Suspense fallback={<CardSkeleton label="Loading the attendance" />}>
      <ClassAttendance params={params} searchParams={searchParams} />
    </Suspense>
  );
}
