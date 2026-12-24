import Link from "next/link";
import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { removeLessonTemplate } from "@/features/lesson-plans/actions/lesson-template.action";
import { getLessonTemplates } from "@/features/lesson-plans/services/lesson-template.service";

export async function TemplateList() {
  const { items, total } = await getLessonTemplates();

  return (
    <Card className="max-w-3xl">
      <CardHeader title="Your templates" />
      {total === 0 ? (
        <p className="px-5 py-6 text-sm text-muted sm:px-6">
          No templates yet. Open a lesson plan and choose Save as template to
          reuse its structure.
        </p>
      ) : (
        <ul className="divide-y divide-border">
          {items.map(({ id, name }) => (
            <li
              key={id}
              className="relative flex items-center justify-between gap-4 py-1.5 pr-2 pl-5 transition-colors hover:bg-surface/60 sm:pr-3 sm:pl-6"
            >
              <Link
                href={`/lesson-plans/new?template=${id}`}
                className="min-w-0 font-medium break-words after:absolute after:inset-0"
              >
                {name}
                <span className="block text-sm font-normal text-muted">
                  Start a lesson from this template
                </span>
              </Link>
              <div className="relative">
                <ConfirmButton
                  variant="quiet"
                  label={`Delete ${name}`}
                  title={`Delete ${name}?`}
                  description="Lesson plans you made from this template are kept."
                  confirmLabel="Delete template"
                  pendingLabel="Deleting…"
                  action={removeLessonTemplate.bind(null, id)}
                >
                  Delete
                </ConfirmButton>
              </div>
            </li>
          ))}
        </ul>
      )}
      {total > items.length && (
        <p className="border-t border-border px-5 py-4 text-sm text-muted sm:px-6">
          Showing the first {items.length} of {total} templates.
        </p>
      )}
    </Card>
  );
}
