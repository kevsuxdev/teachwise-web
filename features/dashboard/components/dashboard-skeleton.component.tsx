import { PageHeader } from "@/components/shared/page-header.component";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";

export function DashboardSkeleton() {
  return (
    <>
      <PageHeader title="Dashboard" />
      <CardSkeleton label="Loading your dashboard" />
    </>
  );
}
