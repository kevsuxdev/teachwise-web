"use client";

import { useActionState, useState } from "react";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { FormActions } from "@/components/ui/form-actions.component";
import { FormColumns } from "@/components/ui/form-columns.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { MarkdownField } from "@/components/ui/markdown-field.component";
import { SelectField } from "@/components/ui/select-field.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { TextAreaField } from "@/components/ui/text-area-field.component";
import {
  createQuestion,
  updateQuestion,
} from "@/features/questions/actions/question.action";
import { AnswerFields } from "@/features/questions/components/answer-fields.component";
import { QuestionSortingFields } from "@/features/questions/components/question-sorting-fields.component";
import {
  QUESTION_LABELS,
  type Question,
  type QuestionType,
} from "@/features/questions/types/question.type";
import type { Subject } from "@/features/subjects/types/subject.type";
import { INITIAL_FORM_STATE, type FormState } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

type QuestionFormProps = {
  question?: Question;
  subjects: Subject[];
  defaultSubjectId?: string;
  quizId?: string;
};

export function QuestionForm(props: QuestionFormProps) {
  return (
    <FreshOnVisit savedVersion={props.question?.updatedAt}>
      <QuestionEntry {...props} />
    </FreshOnVisit>
  );
}

function QuestionEntry(props: QuestionFormProps) {
  const [savedCount, setSavedCount] = useState(0);

  return (
    <div className="flex flex-col gap-5">
      {savedCount > 0 && (
        <FormMessage tone="success">
          Question saved. Write the next one.
        </FormMessage>
      )}
      <QuestionFields
        key={savedCount}
        {...props}
        isNext={savedCount > 0}
        onSaved={() => setSavedCount(savedCount + 1)}
      />
    </div>
  );
}

function QuestionFields({
  question,
  subjects,
  defaultSubjectId,
  quizId,
  isNext,
  onSaved,
}: QuestionFormProps & { isNext: boolean; onSaved: () => void }) {
  const [type, setType] = useState<QuestionType>(
    question?.type ?? "multiple-choice",
  );
  const [state, action] = useActionState(
    async (_previous: FormState, formData: FormData) => {
      if (question) {
        return updateQuestion(question.id, formData);
      }

      const next = await createQuestion(quizId, formData);

      if (next.status === "success") {
        onSaved();
      }

      return next;
    },
    INITIAL_FORM_STATE,
  );
  const { fieldErrors } = state;

  return (
    <form
      action={action}
      onSubmit={submitWithoutReset(action)}
      noValidate
      className="flex flex-col gap-5"
    >
      <FormColumns
        aside={
          <QuestionSortingFields
            question={question}
            subjects={subjects}
            defaultSubjectId={defaultSubjectId}
            fieldErrors={fieldErrors}
          />
        }
      >
        <SelectField
          label="Type"
          name="type"
          value={type}
          onChange={(event) => setType(event.target.value as QuestionType)}
        >
          {Object.entries(QUESTION_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </SelectField>
        <MarkdownField
          hasHeadings={false}
          label="Question"
          name="prompt"
          rows={3}
          autoFocus={isNext}
          defaultValue={question?.prompt}
          errors={fieldErrors?.prompt}
        />
        <AnswerFields
          key={type}
          type={type}
          question={question}
          fieldErrors={fieldErrors}
        />
        <TextAreaField
          label="Explanation (optional)"
          name="explanation"
          rows={2}
          defaultValue={question?.explanation ?? ""}
          hint="Why the answer is correct. Shown only in the answer key."
          errors={fieldErrors?.explanation}
        />
      </FormColumns>
      <FormActions>
        <SubmitButton
          name="next"
          value="done"
          pendingLabel={question ? "Saving…" : "Adding…"}
        >
          {question ? "Save changes" : "Add question"}
        </SubmitButton>
        {!question && (
          <SubmitButton
            name="next"
            value="another"
            variant="secondary"
            pendingLabel="Adding…"
          >
            Add and write another
          </SubmitButton>
        )}
        <ButtonLink
          href={quizId ? `/quizzes/${quizId}` : "/quizzes/questions"}
          variant="quiet"
        >
          {question ? "Back" : "Cancel"}
        </ButtonLink>
        {(state.message || state.status === "error") && (
          <FormMessage tone={state.status === "success" ? "success" : "error"}>
            {state.message ?? "Nothing was saved yet. Fix the marked fields."}
          </FormMessage>
        )}
      </FormActions>
    </form>
  );
}
