import { Suspense } from "react";
import { PageMain } from "@/components/shared/page-main.component";
import { ClassHeader } from "@/features/classes/components/class-header.component";
import { ClassHeaderSkeleton } from "@/features/classes/components/class-header-skeleton.component";

export default function ClassLayout({
  params,
  children,
}: LayoutProps<"/classes/[classId]">) {
  return (
    <PageMain>
      <Suspense fallback={<ClassHeaderSkeleton />}>
        <ClassHeader params={params} />
      </Suspense>
      {children}
    </PageMain>
  );
}
