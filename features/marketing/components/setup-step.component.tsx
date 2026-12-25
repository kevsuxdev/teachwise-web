import type { ReactNode } from "react";
import { Reveal } from "@/features/marketing/components/reveal.component";

type SetupStepProps = {
  number: number;
  title: string;
  text: string;
  children?: ReactNode;
};

export function SetupStep({ number, title, text, children }: SetupStepProps) {
  return (
    <li className="grid gap-x-12 gap-y-7 py-12 first:pt-0 lg:grid-cols-[4fr_7fr] lg:py-16">
      <div className="flex gap-4 lg:flex-col">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface font-semibold text-link">
          {number}
        </span>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-balance">
            {title}
          </h2>
          <p className="mt-2 max-w-prose text-pretty text-muted">{text}</p>
        </div>
      </div>
      {children && <Reveal className="min-w-0">{children}</Reveal>}
    </li>
  );
}
