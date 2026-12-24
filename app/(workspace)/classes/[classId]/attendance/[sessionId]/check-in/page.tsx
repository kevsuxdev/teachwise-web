import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { CheckInScreen } from "@/features/attendance/components/check-in-screen.component";

export const metadata: Metadata = { title: "QR check-in" };

export default function CheckInScreenPage({
  params,
}: PageProps<"/classes/[classId]/attendance/[sessionId]/check-in">) {
  return (
    <Suspense fallback={<CardSkeleton label="Loading the QR code" />}>
      <CheckInScreen params={params} />
    </Suspense>
  );
}
