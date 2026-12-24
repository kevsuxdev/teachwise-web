"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { saveNewDraft } from "@/features/assistant/services/ai-draft.service";
import { IS_ASSISTANT_LOCKED } from "@/features/assistant/services/assistant-status.service";
import { draftRequestSchema } from "@/features/assistant/validations/draft-request.validation";
import {
  createAuthorizedFailedState,
  createInvalidState,
} from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";

const NO_RESPONSE_MESSAGE =
  "The AI didn’t answer. This try doesn’t count toward your monthly limit. Try again in a moment.";

const LOCKED_MESSAGE = "The AI assistant isn’t available yet.";

const FAILED_MESSAGES = {
  0: NO_RESPONSE_MESSAGE,
  400: "This draft couldn’t be made. Check your class and request, then try again.",
  403: "You’ve used all your AI drafts for this month.",
  422: "The AI can’t help with this request. Try describing it differently.",
  429: "That was a lot of drafts at once. Wait a minute, then try again.",
  503: NO_RESPONSE_MESSAGE,
};

export async function createDraft(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  if (IS_ASSISTANT_LOCKED) {
    return { status: "error", message: LOCKED_MESSAGE };
  }

  const result = draftRequestSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error);
  }

  let path: string;

  try {
    path = await saveNewDraft(result.data);
  } catch (error) {
    return createAuthorizedFailedState(error, FAILED_MESSAGES);
  }

  refresh();
  redirect(path);
}
