import { AlertIcon } from "@/components/icons/alert.icon";
import { Button } from "@/components/ui/button.component";

export function PageError({ retry }: { retry: () => void }) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-6 py-20 text-center">
      <span className="flex size-12 items-center justify-center rounded-xl bg-danger-surface text-danger">
        <AlertIcon className="size-6" />
      </span>
      <h1 className="mt-5 text-2xl font-semibold tracking-tight">
        This page didn’t load
      </h1>
      <p className="mt-2 mb-6 text-muted">
        Teachwise is not responding right now. Your saved work is safe.
      </p>
      <Button onClick={retry}>Try again</Button>
    </main>
  );
}
