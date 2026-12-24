import { PageHeader } from "@/components/shared/page-header.component";
import { PrintButton } from "@/components/shared/print-button.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { Card } from "@/components/ui/card.component";
import { getClassLabel } from "@/features/classes/services/class-label.service";
import { getLessonPlan } from "@/features/lesson-plans/services/lesson-plan.service";
import { formatDate } from "@/lib/format-date";
import { requireRecordId } from "@/lib/record-id";

type LessonPlanSheetProps = Pick<
  PageProps<"/lesson-plans/[lessonPlanId]/print">,
  "params"
>;

export async function LessonPlanSheet({ params }: LessonPlanSheetProps) {
  const id = requireRecordId((await params).lessonPlanId);
  const lessonPlan = await getLessonPlan(id);
  const { title, topic, taughtOn, objectives, content, activities } =
    lessonPlan;
  const sections = [
    { heading: "Learning objectives", text: objectives },
    { heading: "Lesson content", text: content },
    { heading: "Activities and materials", text: activities },
  ].filter(({ text }) => text);

  return (
    <>
      <PageHeader
        title={title}
        description={[
          getClassLabel(lessonPlan.class),
          topic,
          taughtOn && formatDate(taughtOn),
        ]
          .filter(Boolean)
          .join(", ")}
        action={
          <div className="flex flex-wrap gap-3 print:hidden">
            <PrintButton>Print or save as PDF</PrintButton>
            <ButtonLink href={`/lesson-plans/${id}`} variant="secondary">
              Back to editing
            </ButtonLink>
          </div>
        }
      />
      <Card className="flex max-w-3xl flex-col gap-7 p-5 sm:p-8 print:block print:max-w-none print:border-0 print:p-0">
        {sections.length === 0 && (
          <p className="text-muted">This lesson plan has no content yet.</p>
        )}
        {sections.map(({ heading, text }) => (
          <section key={heading} className="print:mb-7">
            <h2 className="mb-2 font-semibold print:break-after-avoid">
              {heading}
            </h2>
            <p className="max-w-prose leading-relaxed break-words whitespace-pre-line print:max-w-none">
              {text}
            </p>
          </section>
        ))}
      </Card>
    </>
  );
}
