import { ListRow } from "@/components/shared/list-row.component";
import { ActionButton } from "@/components/ui/action-button.component";
import { getButtonClassName } from "@/components/ui/button.component";
import { RowLink } from "@/components/ui/row-link.component";
import { detachResource } from "@/features/resources/actions/resource-link.action";
import { describeResource } from "@/features/resources/services/resource-text.service";
import type {
  Resource,
  ResourceTarget,
} from "@/features/resources/types/resource.type";

type AttachedResourceRowProps = { target: ResourceTarget; resource: Resource };

export function AttachedResourceRow({
  target,
  resource,
}: AttachedResourceRowProps) {
  const { id, name } = resource;

  return (
    <ListRow
      isCompact
      className="@md:grid-cols-[minmax(0,1fr)_auto] [&_form]:contents"
    >
      <div className="min-w-0 pt-1.5 @md:pb-1.5">
        <h3 className="font-medium break-words">
          <RowLink href={`/resources/${id}`}>{name}</RowLink>
        </h3>
        <p className="text-muted">{describeResource(resource)}</p>
      </div>
      <div className="relative -ml-3 flex flex-wrap @md:-mr-3 @md:ml-0">
        <a
          href={`/resources/${id}/file`}
          aria-label={`Download ${name}`}
          className={getButtonClassName("quiet")}
        >
          Download
        </a>
        <ActionButton
          variant="quiet-danger"
          aria-label={`Remove ${name}`}
          pendingLabel="Removing…"
          action={detachResource.bind(null, target, id)}
        >
          Remove
        </ActionButton>
      </div>
    </ListRow>
  );
}
