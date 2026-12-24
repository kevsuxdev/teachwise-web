import { Card } from "@/components/ui/card.component";
import { getClasses } from "@/features/classes/services/class.service";
import { DeadlineForm } from "@/features/deadlines/components/deadline-form.component";

type NewDeadlineProps = Pick<PageProps<"/deadlines/new">, "searchParams">;

export async function NewDeadline({ searchParams }: NewDeadlineProps) {
  const [{ from }, classes] = await Promise.all([searchParams, getClasses()]);
  const isFromCalendar = from === "calendar";

  return (
    <Card className="max-w-2xl p-5 sm:p-6">
      <DeadlineForm
        classes={classes.items}
        returnPath={isFromCalendar ? "/calendar" : "/dashboard"}
        isFromCalendar={isFromCalendar}
      />
    </Card>
  );
}
