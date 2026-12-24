import { Skeleton } from "@/components/ui/skeleton.component";

export function AccountSummarySkeleton() {
  return (
    <>
      <span className="size-9 shrink-0 rounded-full bg-surface motion-safe:animate-pulse" />
      <Skeleton className="h-4 w-32 shrink-0" />
    </>
  );
}
