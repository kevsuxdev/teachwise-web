"use client";

import { Button } from "@/components/ui/button.component";

export default function AccountError({ retry }: { retry: () => void }) {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col items-start gap-4 px-6 py-16">
      <h1 className="text-2xl font-semibold tracking-tight">
        Your account didn’t load
      </h1>
      <p className="text-muted">
        Teachwise is not responding right now. Your details are safe.
      </p>
      <Button onClick={retry}>Try again</Button>
    </main>
  );
}
