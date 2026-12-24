const PLACEHOLDER_FIELDS = ["first", "second", "third", "fourth"];

export function FormSkeleton({ label }: { label: string }) {
  return (
    <div role="status" className="flex flex-col gap-5">
      <span className="sr-only">{label}</span>
      {PLACEHOLDER_FIELDS.map((field) => (
        <div
          key={field}
          className="h-11 rounded-lg bg-surface motion-safe:animate-pulse"
        />
      ))}
    </div>
  );
}
