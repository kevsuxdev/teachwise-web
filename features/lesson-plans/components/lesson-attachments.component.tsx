import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { AttachmentForm } from "@/features/lesson-plans/components/attachment-form.component";
import { AttachmentRow } from "@/features/lesson-plans/components/attachment-row.component";
import { getLessonAttachments } from "@/features/lesson-plans/services/lesson-attachment.service";

export async function LessonAttachments({
  lessonPlanId,
}: {
  lessonPlanId: string;
}) {
  const { items, maxItems, canUpload } =
    await getLessonAttachments(lessonPlanId);

  return (
    <Card className="mt-6 max-w-3xl">
      <CardHeader title="Attached files">
        <p className="text-sm text-muted">
          {items.length} of {maxItems}
        </p>
      </CardHeader>
      {items.length > 0 && (
        <ul className="divide-y divide-border border-b border-border">
          {items.map((attachment) => (
            <AttachmentRow
              key={attachment.id}
              lessonPlanId={lessonPlanId}
              {...attachment}
            />
          ))}
        </ul>
      )}
      <div className="p-5 sm:p-6">
        {!canUpload ? (
          <p className="text-sm text-muted">File uploads aren’t set up yet.</p>
        ) : items.length >= maxItems ? (
          <p className="text-sm text-muted">
            This lesson has all the files it can hold. Delete one to attach
            another.
          </p>
        ) : (
          <AttachmentForm lessonPlanId={lessonPlanId} />
        )}
      </div>
    </Card>
  );
}
