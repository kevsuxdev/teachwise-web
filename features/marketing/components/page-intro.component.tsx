import type { ReactNode } from "react";

type PageIntroProps = { title: string; text: ReactNode; children?: ReactNode };

export function PageIntro({ title, text, children }: PageIntroProps) {
  return (
    <div className="max-w-3xl">
      <h1 className="text-4xl leading-[1.1] font-semibold tracking-[-0.03em] text-balance motion-safe:animate-rise sm:text-5xl">
        {title}
      </h1>
      <div className="motion-safe:animate-rise motion-safe:[animation-delay:80ms]">
        <p className="mt-5 max-w-2xl text-lg text-pretty text-muted">{text}</p>
        {children}
      </div>
    </div>
  );
}
