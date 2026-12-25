import { Card } from "@/components/ui/card.component";
import { getClasses } from "@/features/classes/services/class.service";
import { DeadlineForm } from "@/features/deadlines/components/deadline-form.component";

export async function NewDeadline() {
  const { items } = await getClasses();

  return (
    <Card className="p-5 sm:p-6">
      <DeadlineForm classes={items} returnPath="/dashboard" />
    </Card>
  );
}
