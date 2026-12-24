import { ButtonLink } from "@/components/ui/button-link.component";

export function PageNotFound() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-6 py-20 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">
        We couldn’t find this page
      </h1>
      <p className="mt-2 mb-6 text-muted">
        It may have been removed, or the link may be wrong.
      </p>
      <ButtonLink href="/dashboard">Go to the dashboard</ButtonLink>
    </main>
  );
}
