import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { removeAttachment } from "@/features/lesson-plans/actions/lesson-attachment.action";
import type { LessonAttachment } from "@/features/lesson-plans/types/lesson-attachment.type";
import { formatFileSize } from "@/lib/format-file-size";

type AttachmentRowProps = LessonAttachment & { lessonPlanId: string };

export function AttachmentRow({
  lessonPlanId,
  id,
  name,
  sizeBytes,
}: AttachmentRowProps) {
  return (
    <li className="relative flex items-center justify-between gap-4 py-1.5 pr-2 pl-5 transition-[background-color] hover:bg-surface/60 sm:pr-3 sm:pl-6">
      <a
        href={`/lesson-plans/${lessonPlanId}/attachments/${id}`}
        className="min-w-0 font-medium break-words after:absolute after:inset-0"
      >
        {name}
        <span className="block text-sm font-normal text-muted">
          Download, {formatFileSize(sizeBytes)}
        </span>
      </a>
      <div className="relative">
        <ConfirmButton
          variant="quiet"
          label={`Delete ${name}`}
          title={`Delete ${name}?`}
          description="This file will be deleted for good. The lesson plan stays."
          confirmLabel="Delete file"
          pendingLabel="Deleting…"
          action={removeAttachment.bind(null, lessonPlanId, id)}
        >
          Delete
        </ConfirmButton>
      </div>
    </li>
  );
}
