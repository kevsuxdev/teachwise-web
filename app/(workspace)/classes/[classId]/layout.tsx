import { Suspense } from "react";
import { PageMain } from "@/components/shared/page-main.component";
import { ClassHeader } from "@/features/classes/components/class-header.component";
import { ClassHeaderSkeleton } from "@/features/classes/components/class-header-skeleton.component";
import { PrintedFooter } from "@/features/document-header/components/printed-footer.component";
import { PrintedHeader } from "@/features/document-header/components/printed-header.component";

export default function ClassLayout({
  params,
  children,
}: LayoutProps<"/classes/[classId]">) {
  return (
    <PageMain>
      <Suspense fallback={null}>
        <PrintedHeader />
      </Suspense>
      <Suspense fallback={<ClassHeaderSkeleton />}>
        <ClassHeader params={params} />
      </Suspense>
      {children}
      <Suspense fallback={null}>
        <PrintedFooter />
      </Suspense>
    </PageMain>
  );
}
