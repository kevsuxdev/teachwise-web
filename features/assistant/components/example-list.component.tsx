import Link from "next/link";
import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { EXAMPLES } from "@/features/assistant/services/draft-start.service";
import { TASK_LABELS } from "@/features/assistant/types/assistant.type";

export function ExampleList() {
  return (
    <Card>
      <CardHeader title="Ready-made requests" />
      <ul className="divide-y divide-border">
        {EXAMPLES.map(({ id, name, task }) => (
          <li
            key={id}
            className="relative px-5 py-3 transition-colors last:rounded-b-2xl hover:bg-surface/60 sm:px-6"
          >
            <Link
              href={`/assistant?example=${id}`}
              className="text-sm font-medium after:absolute after:inset-0"
            >
              {name}
            </Link>
            <p className="text-sm text-muted">{TASK_LABELS[task]}</p>
          </li>
        ))}
      </ul>
    </Card>
  );
}
