import { ListCard } from "@/components/shared/list-card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { TextLink } from "@/components/ui/text-link.component";
import { AttachedResourceRow } from "@/features/resources/components/attached-resource-row.component";
import { UploadForm } from "@/features/resources/components/upload-form.component";
import { getTargetPage } from "@/features/resources/services/resource-text.service";
import { getAttachedResources } from "@/features/resources/services/resource.service";
import type { ResourceTarget } from "@/features/resources/types/resource.type";

export async function AttachedResources({
  target,
}: {
  target: ResourceTarget;
}) {
  const { items, maxItems, canUpload } = await getAttachedResources(target);
  const freeCount = maxItems - items.length;

  return (
    <div className="mt-6 max-w-3xl">
      <ListCard
        toolbar={
          <CardHeader title="Attached files">
            <p className="text-sm text-muted tabular-nums">
              {items.length} of {maxItems}
            </p>
          </CardHeader>
        }
      >
        {items.length > 0 && (
          <ul className="divide-y divide-border border-b border-border">
            {items.map((resource) => (
              <AttachedResourceRow
                key={resource.id}
                target={target}
                resource={resource}
              />
            ))}
          </ul>
        )}
        <div className="flex flex-col gap-5 p-5 text-sm sm:p-6">
          {freeCount <= 0 ? (
            <p className="text-muted">
              No more files fit here. Remove one to attach another.
            </p>
          ) : (
            <>
              <p>
                <TextLink href={`${getTargetPage(target)}/files`}>
                  Choose from your resources
                </TextLink>
                {canUpload && (
                  <span className="text-muted">
                    , or upload new files. They’re added to your resources too.
                  </span>
                )}
              </p>
              {canUpload ? (
                <UploadForm
                  target={target}
                  maxFiles={freeCount}
                  submitLabel="Attach"
                  submitVariant="secondary"
                />
              ) : (
                <p className="text-muted">File uploads aren’t set up yet.</p>
              )}
            </>
          )}
        </div>
      </ListCard>
    </div>
  );
}
