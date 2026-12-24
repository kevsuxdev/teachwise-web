export function Skeleton({ className }: { className: string }) {
  return (
    <div
      className={`rounded-lg bg-surface motion-safe:animate-pulse ${className}`}
    />
  );
}
