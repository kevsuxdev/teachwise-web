"use client";

import { useActionState } from "react";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { ListColumns } from "@/components/shared/list-columns.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { saveScores } from "@/features/assessments/actions/score.action";
import {
  SCORE_COLUMNS,
  ScoreRow,
} from "@/features/assessments/components/score-row.component";
import type { StudentScore } from "@/features/assessments/types/assessment.type";
import { INITIAL_FORM_STATE } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

type ScoreFormProps = { assessmentId: string; scores: StudentScore[] };

export function ScoreForm(props: ScoreFormProps) {
  return (
    <FreshOnVisit savedVersion={JSON.stringify(props.scores)}>
      <ScoreFields {...props} />
    </FreshOnVisit>
  );
}

function ScoreFields({ assessmentId, scores }: ScoreFormProps) {
  const [state, action] = useActionState(
    saveScores.bind(null, assessmentId),
    INITIAL_FORM_STATE,
  );

  return (
    <form
      action={action}
      onSubmit={submitWithoutReset(action)}
      noValidate
      aria-label="Scores"
      className="@container"
    >
      <ListColumns className={SCORE_COLUMNS}>
        <span>Student</span>
        <span className="text-right">Score</span>
        <span>Result</span>
      </ListColumns>
      <ul className="divide-y divide-border">
        {scores.map((entry) => (
          <ScoreRow
            key={entry.student.id}
            {...entry}
            error={state.fieldErrors?.[entry.student.id]?.[0]}
          />
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-4 border-t border-border px-5 py-4 sm:px-6">
        <SubmitButton pendingLabel="Saving…">Save scores</SubmitButton>
        {state.message && (
          <FormMessage tone={state.status === "success" ? "success" : "error"}>
            {state.message}
          </FormMessage>
        )}
      </div>
    </form>
  );
}
