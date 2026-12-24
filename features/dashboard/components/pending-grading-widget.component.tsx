import { AssessmentProgress } from "@/features/assessments/components/assessment-progress.component";
import { AssessmentRow } from "@/features/assessments/components/assessment-row.component";
import { getAssessments } from "@/features/assessments/services/assessment.service";
import { getClassLabel } from "@/features/classes/services/class-label.service";
import { WidgetCard } from "@/features/dashboard/components/widget-card.component";
import { getToday } from "@/lib/today";

const MAX_PENDING = 6;

export async function PendingGradingWidget() {
  const { items, total } = await getAssessments({
    needsScores: true,
    heldBefore: await getToday(),
    pageSize: MAX_PENDING,
  });

  return (
    <WidgetCard
      name="pending-grading"
      emptyMessage="You’re all caught up. Past assessments with missing scores will show here."
      shownCount={items.length}
      total={total}
    >
      {items.map(({ id, title, class: assessedClass, ...progress }) => (
        <AssessmentRow
          key={id}
          id={id}
          title={title}
          details={getClassLabel(assessedClass)}
        >
          <AssessmentProgress {...progress} />
        </AssessmentRow>
      ))}
    </WidgetCard>
  );
}
