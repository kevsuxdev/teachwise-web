import { PageHeader } from "@/components/shared/page-header.component";
import { Card } from "@/components/ui/card.component";
import { Skeleton } from "@/components/ui/skeleton.component";

const PLACEHOLDER_ROWS = ["first", "second", "third"];

export function DashboardSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading your classes</span>
      <PageHeader title="Dashboard" />
      <Card>
        <div className="border-b border-border px-5 py-4 sm:px-6">
          <Skeleton className="h-6 w-48" />
        </div>
        <div className="divide-y divide-border">
          {PLACEHOLDER_ROWS.map((row) => (
            <div
              key={row}
              className="flex items-center gap-4 px-5 py-4 sm:px-6"
            >
              <Skeleton className="size-10 shrink-0" />
              <Skeleton className="h-10 w-full" />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
