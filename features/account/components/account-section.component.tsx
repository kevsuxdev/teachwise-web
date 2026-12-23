import type { ReactNode } from "react";

type AccountSectionProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export function AccountSection({
  title,
  description,
  children,
}: AccountSectionProps) {
  return (
    <section className="grid gap-6 border-t border-border py-10 md:grid-cols-[1fr_2fr] md:gap-12">
      <div>
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="mt-1 text-muted">{description}</p>
      </div>
      <div>{children}</div>
    </section>
  );
}
