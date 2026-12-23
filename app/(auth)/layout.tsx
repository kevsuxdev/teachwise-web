import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid flex-1 grid-rows-[auto_1fr] lg:grid-cols-[2fr_3fr] lg:grid-rows-1">
      <header className="flex flex-col justify-between bg-panel px-6 py-5 text-panel-foreground sm:px-10 lg:p-12">
        <p className="text-xl font-semibold">Teachwise</p>
        <p className="hidden text-4xl leading-tight font-semibold tracking-tight lg:block">
          Teach smarter.
          <br />
          Manage better.
        </p>
      </header>
      <main className="flex justify-center px-6 py-10 sm:px-10 sm:py-16 lg:items-center">
        {children}
      </main>
    </div>
  );
}
