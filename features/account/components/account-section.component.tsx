import type { ReactNode } from "react";
import { HashTarget } from "@/components/shared/hash-target.component";
import { Card } from "@/components/ui/card.component";

type AccountSectionProps = {
  id?: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function AccountSection({
  id,
  title,
  description,
  children,
}: AccountSectionProps) {
  return (
    <section className="grid gap-4 md:grid-cols-[1fr_2fr] md:gap-10 xl:grid-cols-[18rem_minmax(0,1fr)]">
      <div>
        {id && <HashTarget id={id} />}
        <h2 className="font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-pretty text-muted">{description}</p>
      </div>
      <Card className="min-w-0 p-5 sm:p-6">{children}</Card>
    </section>
  );
}
