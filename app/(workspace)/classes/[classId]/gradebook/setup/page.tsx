import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { GradingSetup } from "@/features/gradebook/components/grading-setup.component";

export const metadata: Metadata = { title: "Grading setup" };

export default function GradingSetupPage({
  params,
}: PageProps<"/classes/[classId]/gradebook/setup">) {
  return (
    <Suspense fallback={<CardSkeleton label="Loading the grading setup" />}>
      <GradingSetup params={params} />
    </Suspense>
  );
}
