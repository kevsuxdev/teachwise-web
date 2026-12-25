import type { ReactNode } from "react";

type SectionHeadingProps = { title: string; children: ReactNode };

export function SectionHeading({ title, children }: SectionHeadingProps) {
  return (
    <div>
      <h2 className="text-3xl leading-[1.15] font-semibold tracking-[-0.025em] text-balance sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 max-w-prose text-lg text-pretty text-muted">
        {children}
      </p>
    </div>
  );
}
