const PLACEHOLDER_FIELDS = ["first", "second", "third", "fourth"];

export function AccountSettingsSkeleton() {
  return (
    <div role="status" className="border-t border-border py-10">
      <span className="sr-only">Loading your account</span>
      <div className="flex flex-col gap-5 md:ml-[calc(33%+2rem)]">
        {PLACEHOLDER_FIELDS.map((field) => (
          <div
            key={field}
            className="h-11 rounded-lg bg-surface motion-safe:animate-pulse"
          />
        ))}
      </div>
    </div>
  );
}
