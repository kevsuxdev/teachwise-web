import type { ReactNode } from "react";

type LegalPageProps = {
  title: string;
  updatedOn: string;
  children: ReactNode;
};

export function LegalPage({ title, updatedOn, children }: LegalPageProps) {
  return (
    <div className="mx-auto w-full max-w-2xl px-5 pt-12 pb-20 sm:px-6 lg:pt-20 lg:pb-28">
      <h1 className="text-4xl font-semibold tracking-tight text-balance motion-safe:animate-rise">
        {title}
      </h1>
      <p className="mt-3 text-muted motion-safe:animate-rise motion-safe:[animation-delay:80ms]">
        Last updated on {updatedOn}
      </p>
      <div className="mt-10 flex flex-col gap-10 motion-safe:animate-rise motion-safe:[animation-delay:160ms]">
        {children}
      </div>
    </div>
  );
}

type LegalSectionProps = { title: string; children: ReactNode };

export function LegalSection({ title, children }: LegalSectionProps) {
  return (
    <section>
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="mt-2 flex flex-col gap-3 leading-relaxed text-pretty">
        {children}
      </div>
    </section>
  );
}

export function LegalList({ children }: { children: ReactNode }) {
  return (
    <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-muted">
      {children}
    </ul>
  );
}
