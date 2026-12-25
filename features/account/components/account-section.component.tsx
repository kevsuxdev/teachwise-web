import type { ReactNode } from "react";
import { Card } from "@/components/ui/card.component";

type AccountSectionProps = {
  title: string;
  description: ReactNode;
  hasRows?: boolean;
  children: ReactNode;
};

export function AccountSection({
  title,
  description,
  hasRows = false,
  children,
}: AccountSectionProps) {
  return (
    <section className="grid gap-4 md:grid-cols-[1fr_2fr] md:gap-10 xl:grid-cols-[18rem_minmax(0,1fr)]">
      <div>
        <h2 className="font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-pretty text-muted">{description}</p>
      </div>
      <Card
        className={`min-w-0 ${hasRows ? "@container divide-y divide-border" : "p-5 sm:p-6"}`}
      >
        {children}
      </Card>
    </section>
  );
}
