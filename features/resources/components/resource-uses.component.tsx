import { ListRow } from "@/components/shared/list-row.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { Card } from "@/components/ui/card.component";
import { RowLink } from "@/components/ui/row-link.component";
import { getTargetPage } from "@/features/resources/services/resource-text.service";
import type { ResourceUse } from "@/features/resources/types/resource.type";

const TARGET_LABELS = {
  "lesson-plan": "Lesson plan",
  assessment: "Assessment",
};

export function ResourceUses({ uses }: { uses: ResourceUse[] }) {
  return (
    <Card className="overflow-hidden">
      <CardHeader title="Used in" />
      {uses.length === 0 ? (
        <p className="px-5 py-6 text-sm text-muted sm:px-6">
          Not attached to a lesson plan or assessment yet.
        </p>
      ) : (
        <ul className="divide-y divide-border">
          {uses.map((use) => (
            <ListRow key={use.id} className="grid-cols-[minmax(0,1fr)_auto]">
              <h3 className="min-w-0 font-medium break-words">
                <RowLink href={getTargetPage(use)}>{use.title}</RowLink>
              </h3>
              <p className="text-muted">{TARGET_LABELS[use.type]}</p>
            </ListRow>
          ))}
        </ul>
      )}
    </Card>
  );
}
