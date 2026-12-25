import { Skeleton } from "@/components/ui/skeleton.component";

export function PlanOverviewSkeleton() {
  return (
    <div role="status" className="flex flex-col gap-8">
      <span className="sr-only">Loading your plan</span>
      <Skeleton className="h-32 w-full rounded-2xl!" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Skeleton className="h-52 rounded-2xl!" />
        <Skeleton className="h-52 rounded-2xl!" />
      </div>
    </div>
  );
}
