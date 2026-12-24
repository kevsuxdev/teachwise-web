import { BookIcon } from "@/components/icons/book.icon";
import { Card } from "@/components/ui/card.component";
import { CreateClassLink } from "@/features/dashboard/components/create-class-link.component";

export function NoClasses({ firstName }: { firstName: string }) {
  return (
    <Card className="flex flex-col items-center px-6 py-14 text-center sm:py-20">
      <span className="flex size-14 items-center justify-center rounded-2xl bg-surface text-link">
        <BookIcon className="size-7" />
      </span>
      <h2 className="mt-5 text-xl font-semibold tracking-tight text-balance">
        Welcome, {firstName}. Start with a class.
      </h2>
      <p className="mt-2 mb-7 max-w-md text-balance text-muted">
        Create one for each section you teach. You’ll add its subject and school
        term along the way, and your classes will be listed here.
      </p>
      <CreateClassLink />
    </Card>
  );
}
