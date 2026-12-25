import { PageHeader } from "@/components/shared/page-header.component";
import { SheetActions } from "@/components/shared/sheet-actions.component";
import { MarkdownText } from "@/components/ui/markdown-text.component";
import { DocumentSheet } from "@/features/document-header/components/document-sheet.component";
import { PrintedFooter } from "@/features/document-header/components/printed-footer.component";
import { PrintedHeader } from "@/features/document-header/components/printed-header.component";
import {
  describeLessonPlan,
  getLessonPlanSections,
} from "@/features/lesson-plans/services/lesson-plan-sheet.service";
import { getLessonPlan } from "@/features/lesson-plans/services/lesson-plan.service";
import { requireRecordId } from "@/lib/record-id";

type LessonPlanSheetProps = Pick<
  PageProps<"/lesson-plans/[lessonPlanId]/print">,
  "params"
>;

export async function LessonPlanSheet({ params }: LessonPlanSheetProps) {
  const id = requireRecordId((await params).lessonPlanId);
  const lessonPlan = await getLessonPlan(id);
  const sections = getLessonPlanSections(lessonPlan);

  return (
    <>
      <PrintedHeader />
      <PageHeader
        title={lessonPlan.title}
        description={describeLessonPlan(lessonPlan)}
        action={
          <SheetActions
            wordPath={`/lesson-plans/${id}/export`}
            backPath={`/lesson-plans/${id}`}
            backLabel="Back to editing"
          />
        }
      />
      <DocumentSheet>
        <div className="flex flex-col gap-7 print:block">
          {sections.length === 0 && (
            <p className="text-muted">This lesson plan has no content yet.</p>
          )}
          {sections.map(({ heading, text }) => (
            <section key={heading} className="print:mb-7">
              <h2 className="mb-2 font-semibold print:break-after-avoid">
                {heading}
              </h2>
              <MarkdownText
                text={text}
                headingLevel={3}
                className="leading-relaxed"
              />
            </section>
          ))}
        </div>
      </DocumentSheet>
      <PrintedFooter />
    </>
  );
}
