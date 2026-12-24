"use client";

import { useActionState } from "react";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { FieldGroup } from "@/components/ui/field-group.component";
import { FormActions } from "@/components/ui/form-actions.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { TextAreaField } from "@/components/ui/text-area-field.component";
import { TextField } from "@/components/ui/text-field.component";
import { updateMaterial } from "@/features/materials/actions/material.action";
import type { Material } from "@/features/materials/types/material.type";
import { INITIAL_FORM_STATE } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

type MaterialFormProps = { material: Material };

export function MaterialForm({ material }: MaterialFormProps) {
  return (
    <FreshOnVisit savedVersion={material.updatedAt}>
      <MaterialFields material={material} />
    </FreshOnVisit>
  );
}

function MaterialFields({ material }: MaterialFormProps) {
  const [{ status, message, fieldErrors }, action] = useActionState(
    updateMaterial.bind(null, material.id),
    INITIAL_FORM_STATE,
  );

  return (
    <form
      action={action}
      onSubmit={submitWithoutReset(action)}
      noValidate
      className="flex flex-col gap-5"
    >
      <FieldGroup columns="@3xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] @3xl:gap-8">
        <div className="flex flex-col gap-4">
          <TextField
            label="Title"
            name="title"
            autoComplete="off"
            defaultValue={material.title}
            errors={fieldErrors?.title}
          />
          {material.isAiAssisted && (
            <p className="text-sm text-pretty text-muted">
              AI wrote the first version and can get things wrong. Check and
              edit it before you use it in class.
            </p>
          )}
        </div>
        <TextAreaField
          label="Content"
          name="content"
          rows={16}
          defaultValue={material.content}
          errors={fieldErrors?.content}
        />
      </FieldGroup>
      <FormActions>
        <SubmitButton pendingLabel="Saving…">Save changes</SubmitButton>
        {(message || status === "error") && (
          <FormMessage tone={status === "success" ? "success" : "error"}>
            {message ?? "Nothing was saved yet. Fix the marked fields."}
          </FormMessage>
        )}
      </FormActions>
    </form>
  );
}
