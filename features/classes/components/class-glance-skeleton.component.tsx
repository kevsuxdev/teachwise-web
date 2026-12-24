import { Skeleton } from "@/components/ui/skeleton.component";

export function ClassGlanceSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading the class summary</span>
      <Skeleton className="h-64 w-full rounded-2xl! lg:h-44" />
    </div>
  );
}
