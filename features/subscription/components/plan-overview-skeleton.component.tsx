import { PageColumns } from "@/components/shared/page-columns.component";
import { Skeleton } from "@/components/ui/skeleton.component";

export function PlanOverviewSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading your plan</span>
      <PageColumns aside={<Skeleton className="h-44 rounded-2xl!" />}>
        <Skeleton className="h-44 rounded-2xl!" />
        <div className="mt-19 grid gap-4 sm:grid-cols-2">
          <Skeleton className="h-64 rounded-2xl!" />
          <Skeleton className="h-64 rounded-2xl!" />
        </div>
      </PageColumns>
    </div>
  );
}
