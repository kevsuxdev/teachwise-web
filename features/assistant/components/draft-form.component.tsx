"use client";

import { useActionState, useState } from "react";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { FieldGroup } from "@/components/ui/field-group.component";
import { FormActions } from "@/components/ui/form-actions.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SelectField } from "@/components/ui/select-field.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { TextField } from "@/components/ui/text-field.component";
import { TextLink } from "@/components/ui/text-link.component";
import { createDraft } from "@/features/assistant/actions/draft.action";
import { RewriteFields } from "@/features/assistant/components/rewrite-fields.component";
import { TopicFields } from "@/features/assistant/components/topic-fields.component";
import {
  TASK_LABELS,
  type AssistantTask,
  type DraftStart,
} from "@/features/assistant/types/assistant.type";
import { ClassSelect } from "@/features/classes/components/class-select.component";
import type { ClassSummary } from "@/features/classes/types/class.type";
import type { Preferences } from "@/features/preferences/types/preferences.type";
import { INITIAL_FORM_STATE } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

const TASKS = Object.keys(TASK_LABELS) as AssistantTask[];

type DraftFormProps = {
  start: DraftStart;
  classes: ClassSummary[];
  preferences: Preferences;
  defaultClassId?: string;
};

export function DraftForm(props: DraftFormProps) {
  return (
    <FreshOnVisit savedVersion={JSON.stringify(props.preferences)}>
      <DraftFields {...props} />
    </FreshOnVisit>
  );
}

function DraftFields({
  start,
  classes,
  preferences,
  defaultClassId,
}: DraftFormProps) {
  const [task, setTask] = useState(start.task);
  const [{ status, message, fieldErrors }, action] = useActionState(
    createDraft,
    INITIAL_FORM_STATE,
  );
  const isRewrite = task === "rewrite";
  const isClassMissing = task === "lesson" && classes.length === 0;

  return (
    <form
      action={action}
      onSubmit={submitWithoutReset(action)}
      noValidate
      className="flex flex-col gap-5"
    >
      <div className="flex flex-col gap-5 lg:flex-row *:flex-1">
        <SelectField
          label="What do you need?"
          name="task"
          defaultValue={start.task}
          onChange={(event) => setTask(event.target.value as AssistantTask)}
        >
          {TASKS.map((option) => (
            <option key={option} value={option}>
              {TASK_LABELS[option]}
            </option>
          ))}
        </SelectField>
        {task === "lesson" && !isClassMissing && (
          <ClassSelect
            classes={classes}
            defaultClassId={defaultClassId}
            errors={fieldErrors?.classId}
          />
        )}
      </div>
      {isClassMissing ? (
        <p className="text-muted">
          A lesson plan belongs to one of your classes.{" "}
          <TextLink href="/classes/new">Create a class</TextLink> first, or
          choose something else to draft.
        </p>
      ) : (
        <>
          {task === "rewrite" ? (
            <RewriteFields start={start} fieldErrors={fieldErrors} />
          ) : (
            <TopicFields task={task} start={start} fieldErrors={fieldErrors} />
          )}
          <FieldGroup>
            <TextField
              label="Grade or level (optional)"
              name="level"
              autoComplete="off"
              placeholder="Grade 8"
              defaultValue={preferences.level}
              errors={fieldErrors?.level}
            />
            <TextField
              key={isRewrite ? "rewrite" : "draft"}
              label="Language (optional)"
              name="language"
              autoComplete="off"
              placeholder={isRewrite ? "Same as the text" : "English"}
              defaultValue={isRewrite ? "" : preferences.language}
              errors={fieldErrors?.language}
            />
          </FieldGroup>
          <p className="text-sm text-pretty text-muted">
            Your request is sent to OpenAI. Leave out student names and other
            personal details.
          </p>
          <FormActions>
            <SubmitButton pendingLabel="Writing, up to a minute…">
              Write a draft
            </SubmitButton>
            {status === "error" && (
              <FormMessage tone="error">
                {message ?? "Nothing was sent yet. Fix the marked fields."}
              </FormMessage>
            )}
          </FormActions>
        </>
      )}
    </form>
  );
}
