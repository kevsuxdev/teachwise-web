import { useId, type ReactNode } from "react";

type ListSectionProps = {
  title: string;
  badge?: ReactNode;
  note?: string;
  children: ReactNode;
};

export function ListSection({
  title,
  badge,
  note,
  children,
}: ListSectionProps) {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="not-first:border-t not-first:border-border"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-border bg-background px-5 py-3 text-sm sm:px-6">
        <h2 id={headingId} className="min-w-0 font-semibold break-words">
          {title}
        </h2>
        {badge}
        {note && <p className="text-muted sm:ml-auto">{note}</p>}
      </div>
      <ul className="divide-y divide-border">{children}</ul>
    </section>
  );
}
