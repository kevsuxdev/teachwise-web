import { Skeleton } from "@/components/ui/skeleton.component";

export function ClassHeaderSkeleton() {
  return (
    <div role="status" className="mb-6">
      <span className="sr-only">Loading the class</span>
      <Skeleton className="h-8 w-56" />
      <Skeleton className="mt-3 h-5 w-80 max-w-full" />
      <Skeleton className="mt-8 h-11 w-full" />
    </div>
  );
}
