const PLACEHOLDER_ROWS = ["first", "second", "third"];

export function DashboardSkeleton() {
  return (
    <div role="status" className="mt-8 flex flex-col gap-4">
      <span className="sr-only">Loading your classes</span>
      {PLACEHOLDER_ROWS.map((row) => (
        <div
          key={row}
          className="h-16 rounded-lg bg-surface motion-safe:animate-pulse"
        />
      ))}
    </div>
  );
}
