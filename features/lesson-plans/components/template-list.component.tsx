import { ClipboardIcon } from "@/components/icons/clipboard.icon";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { ListCard } from "@/components/shared/list-card.component";
import { ListRow } from "@/components/shared/list-row.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { RowLink } from "@/components/ui/row-link.component";
import { removeLessonTemplate } from "@/features/lesson-plans/actions/lesson-template.action";
import { getLessonTemplates } from "@/features/lesson-plans/services/lesson-template.service";
import { formatCount } from "@/lib/format-count";

export async function TemplateList() {
  const { items, total } = await getLessonTemplates();

  if (total === 0) {
    return (
      <ListCard>
        <EmptyMessage
          icon={<ClipboardIcon />}
          title="No templates yet"
          text="Open a lesson plan and choose Save as template to reuse its structure."
        >
          <ButtonLink href="/lesson-plans" variant="secondary">
            Open your lesson plans
          </ButtonLink>
        </EmptyMessage>
      </ListCard>
    );
  }

  return (
    <ListCard>
      <CardHeader title={formatCount(total, "template")} />
      <ul className="divide-y divide-border">
        {items.map(({ id, name }) => (
          <ListRow key={id} className="grid-cols-[minmax(0,1fr)_auto]">
            <div className="min-w-0">
              <h3 className="text-base font-medium break-words">
                <RowLink href={`/lesson-plans/new?template=${id}`}>
                  {name}
                </RowLink>
              </h3>
              <p className="text-muted">Start a lesson from this template</p>
            </div>
            <div className="relative -mr-3">
              <ConfirmButton
                variant="quiet-danger"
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
          </ListRow>
        ))}
      </ul>
      {total > items.length && (
        <p className="border-t border-border px-5 py-4 text-sm text-muted sm:px-6">
          Showing the first {items.length} of {total} templates.
        </p>
      )}
    </ListCard>
  );
}
