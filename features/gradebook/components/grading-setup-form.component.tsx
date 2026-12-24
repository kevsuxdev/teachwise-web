"use client";

import { useActionState, useState } from "react";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { ChoiceField } from "@/components/ui/choice-field.component";
import { FormActions } from "@/components/ui/form-actions.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { saveGradingSetup } from "@/features/gradebook/actions/grading-setup.action";
import {
  CategoryFields,
  type WrittenCategory,
} from "@/features/gradebook/components/category-fields.component";
import { GradeSample } from "@/features/gradebook/components/grade-sample.component";
import {
  AVERAGING_LABELS,
  MISSING_SCORE_LABELS,
} from "@/features/gradebook/services/grade-text.service";
import type { GradingSetup } from "@/features/gradebook/types/gradebook.type";
import { INITIAL_FORM_STATE } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

type GradingSetupFormProps = { classId: string; setup: GradingSetup };

export function GradingSetupForm(props: GradingSetupFormProps) {
  return (
    <FreshOnVisit savedVersion={JSON.stringify(props.setup)}>
      <GradingSetupFields {...props} />
    </FreshOnVisit>
  );
}

function GradingSetupFields({ classId, setup }: GradingSetupFormProps) {
  const [categories, setCategories] = useState<WrittenCategory[]>(() =>
    setup.categories.map(({ id, name, weight }) => ({
      key: id,
      name,
      weight: String(weight),
    })),
  );
  const [state, action] = useActionState(
    saveGradingSetup.bind(null, classId),
    INITIAL_FORM_STATE,
  );

  return (
    <form
      action={action}
      onSubmit={submitWithoutReset(action)}
      noValidate
      className="flex flex-col gap-7 px-5 py-5 sm:px-6"
    >
      {state.message && <FormMessage tone="error">{state.message}</FormMessage>}
      <div className="@container">
        <div className="grid gap-7 @3xl:grid-cols-2 @3xl:gap-8">
          <div className="flex min-w-0 flex-col gap-7">
            <CategoryFields
              categories={categories}
              onChange={setCategories}
              fieldErrors={state.fieldErrors}
            />
            {categories.length > 0 && <GradeSample categories={categories} />}
          </div>
          <div className="flex min-w-0 flex-col gap-7 @3xl:border-l @3xl:border-border @3xl:pl-8">
            <ChoiceField
              legend="Combining scores"
              name="averagingMethod"
              defaultValue={setup.averagingMethod}
              options={[
                {
                  value: "points",
                  label: AVERAGING_LABELS.points,
                  description:
                    "Bigger assessments count more. 8 out of 10 and 60 out of 100 make 61.82%.",
                },
                {
                  value: "percentages",
                  label: AVERAGING_LABELS.percentages,
                  description:
                    "Every assessment counts the same. 8 out of 10 and 60 out of 100 make 70%.",
                },
              ]}
            />
            <ChoiceField
              legend="Missing scores"
              name="missingScoreRule"
              defaultValue={setup.missingScoreRule}
              options={[
                {
                  value: "zero",
                  label: MISSING_SCORE_LABELS.zero,
                  description: "Work that was not handed in lowers the grade.",
                },
                {
                  value: "excluded",
                  label: MISSING_SCORE_LABELS.excluded,
                  description: "Only recorded scores are used.",
                },
              ]}
            />
            <p className="max-w-prose text-sm text-muted">
              Exempt and not yet scored work is always left out. If a category
              has no scores yet, the other categories share its weight.
            </p>
          </div>
        </div>
      </div>
      <FormActions>
        <SubmitButton pendingLabel="Saving…">Save grading setup</SubmitButton>
        <ButtonLink href={`/classes/${classId}/gradebook`} variant="secondary">
          Cancel
        </ButtonLink>
      </FormActions>
    </form>
  );
}
