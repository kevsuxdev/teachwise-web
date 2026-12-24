import { Card } from "@/components/ui/card.component";
import { CreateClassLink } from "@/features/classes/components/create-class-link.component";

export function ClassRequired({ reason }: { reason: string }) {
  return (
    <Card className="flex max-w-2xl flex-col items-start gap-2 p-5 sm:p-6">
      <h2 className="font-semibold">Create a class first</h2>
      <p className="mb-3 text-muted">{reason}</p>
      <CreateClassLink />
    </Card>
  );
}
