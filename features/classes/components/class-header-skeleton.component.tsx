import { Skeleton } from "@/components/ui/skeleton.component";

export function ClassHeaderSkeleton() {
  return (
    <div role="status" className="mb-6">
      <span className="sr-only">Loading the class</span>
      <div className="flex gap-4">
        <Skeleton className="size-12 shrink-0 max-sm:hidden" />
        <div className="min-w-0 flex-1">
          <Skeleton className="h-8 w-56 max-w-full" />
          <Skeleton className="mt-2 h-5 w-80 max-w-full" />
        </div>
      </div>
      <Skeleton className="mt-8 h-11 w-full" />
    </div>
  );
}
