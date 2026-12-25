import { PageColumns } from "@/components/shared/page-columns.component";
import { Skeleton } from "@/components/ui/skeleton.component";

export function PlanOverviewSkeleton() {
  return (
    <div role="status" className="flex flex-col gap-8">
      <span className="sr-only">Loading your plan</span>
      <Skeleton className="h-60 w-full rounded-2xl!" />
      <PageColumns aside={<Skeleton className="h-48 rounded-2xl!" />}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Skeleton className="h-40 rounded-2xl!" />
          <Skeleton className="h-40 rounded-2xl!" />
        </div>
      </PageColumns>
    </div>
  );
}
