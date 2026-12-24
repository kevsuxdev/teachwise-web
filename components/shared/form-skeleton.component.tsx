import { Skeleton } from "@/components/ui/skeleton.component";

const PLACEHOLDER_FIELDS = ["first", "second", "third", "fourth"];

export function FormSkeleton({ label }: { label: string }) {
  return (
    <div role="status" className="flex flex-col gap-5">
      <span className="sr-only">{label}</span>
      {PLACEHOLDER_FIELDS.map((field) => (
        <div key={field} className="flex flex-col gap-2">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-10" />
        </div>
      ))}
    </div>
  );
}
