import { LockIcon } from "@/components/icons/lock.icon";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { Card } from "@/components/ui/card.component";

export function LockedAssistant() {
  return (
    <Card>
      <EmptyMessage
        icon={<LockIcon />}
        title="Coming soon"
        text="The AI assistant is locked for now. Soon it will help you write first drafts of lesson plans, questions, activities and rubrics."
      />
    </Card>
  );
}
