import "server-only";
import { isAxiosError } from "axios";
import { redirect } from "next/navigation";
import { z } from "zod";
import { isApiError } from "@/lib/api";
import type { FormState } from "@/lib/form-state";

const PAYMENT_REQUIRED = 402;
const PAYMENT_REQUIRED_MESSAGE =
  "Your trial or plan has ended, so this wasn’t saved. Choose a plan under Your account to continue.";
const TOO_MANY_REQUESTS = 429;
const TOO_MANY_REQUESTS_MESSAGE =
  "Too many attempts. Wait 15 minutes, then try again.";
const UNAVAILABLE_MESSAGE =
  "Teachwise is not responding right now. Try again in a moment.";

const SHARED_MESSAGES: Record<number, string> = {
  [PAYMENT_REQUIRED]: PAYMENT_REQUIRED_MESSAGE,
  [TOO_MANY_REQUESTS]: TOO_MANY_REQUESTS_MESSAGE,
};

export function getFormValues(
  formData: FormData,
  names: string[],
): Record<string, string> {
  return Object.fromEntries(
    names.map((name) => [name, String(formData.get(name) ?? "")]),
  );
}

export function getFieldErrors(
  error: z.ZodError | undefined,
): FormState["fieldErrors"] {
  return error && z.flattenError(error).fieldErrors;
}

export function createInvalidState(
  error: z.ZodError,
  values?: FormState["values"],
): FormState {
  return {
    status: "error",
    fieldErrors: getFieldErrors(error),
    values,
  };
}

export function createFailedState(
  error: unknown,
  messages: Record<number, string>,
  values?: FormState["values"],
): FormState {
  if (!isAxiosError(error)) {
    throw error;
  }

  const status = error.response?.status ?? 0;
  const message =
    messages[status] ?? SHARED_MESSAGES[status] ?? UNAVAILABLE_MESSAGE;

  return { status: "error", message, values };
}

export function createAuthorizedFailedState(
  error: unknown,
  messages: Record<number, string> = {},
): FormState {
  if (isApiError(error, 401)) {
    redirect("/login");
  }

  return createFailedState(error, messages);
}
