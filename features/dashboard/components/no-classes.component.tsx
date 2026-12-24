import { ButtonLink } from "@/components/ui/button-link.component";

export function NoClasses({ firstName }: { firstName: string }) {
  return (
    <section className="mt-8 flex flex-col items-start gap-3 rounded-lg border border-border bg-surface p-6 sm:p-8">
      <h2 className="text-lg font-semibold">
        Welcome, {firstName}. Start with a class.
      </h2>
      <p className="max-w-prose text-muted">
        Create one for each section you teach. You’ll add its subject and school
        term along the way, and your classes will be listed here.
      </p>
      <ButtonLink href="/classes/new" className="mt-3">
        Create a class
      </ButtonLink>
    </section>
  );
}
