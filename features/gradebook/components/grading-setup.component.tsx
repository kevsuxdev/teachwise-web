import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { GradingSetupForm } from "@/features/gradebook/components/grading-setup-form.component";
import { getGradingSetup } from "@/features/gradebook/services/gradebook.service";
import { requireRecordId } from "@/lib/record-id";

type GradingSetupProps = Pick<
  PageProps<"/classes/[classId]/gradebook/setup">,
  "params"
>;

export async function GradingSetup({ params }: GradingSetupProps) {
  const classId = requireRecordId((await params).classId);
  const setup = await getGradingSetup(classId);

  return (
    <Card className="max-w-3xl">
      <CardHeader title="Grading setup" />
      <GradingSetupForm classId={classId} setup={setup} />
    </Card>
  );
}
