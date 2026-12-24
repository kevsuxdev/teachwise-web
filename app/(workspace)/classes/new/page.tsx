import type { Metadata } from "next";
import { Suspense } from "react";
import { FormSkeleton } from "@/components/shared/form-skeleton.component";
import { NewClass } from "@/features/classes/components/new-class.component";

export const metadata: Metadata = { title: "Create a class" };

export default function NewClassPage() {
  return (
    <main className="mx-auto w-full max-w-xl px-6 py-10">
      <h1 className="mb-8 text-2xl font-semibold tracking-tight">
        Create a class
      </h1>
      <Suspense fallback={<FormSkeleton label="Loading the class form" />}>
        <NewClass />
      </Suspense>
    </main>
  );
}
