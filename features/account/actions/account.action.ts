"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import {
  deleteAllSessions,
  removeAccount,
  savePassword,
  saveProfile,
} from "@/features/account/services/account.service";
import {
  changePasswordSchema,
  deleteAccountSchema,
  profileSchema,
} from "@/features/account/validations/account.validation";
import { isApiError } from "@/lib/api";
import {
  createAuthorizedFailedState,
  createFailedState,
  createInvalidState,
  getFormValues,
} from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { clearSession } from "@/lib/session";

const PROFILE_FIELDS = [
  "firstName",
  "lastName",
  "phonePrefix",
  "phoneNumber",
  "jobTitle",
  "institution",
];

export async function updateProfile(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = getFormValues(formData, PROFILE_FIELDS);
  const result = profileSchema.safeParse(values);

  if (!result.success) {
    return createInvalidState(result.error, values);
  }

  try {
    await saveProfile(result.data);
  } catch (error) {
    if (isApiError(error, 401)) {
      redirect("/login");
    }

    return createFailedState(error, {}, values);
  }

  refresh();
  return { status: "success", message: "Profile saved.", values: result.data };
}

export async function changePassword(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = changePasswordSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error);
  }

  try {
    await savePassword(result.data);
  } catch (error) {
    if (isApiError(error, 401)) {
      redirect("/login");
    }

    return createFailedState(error, {
      400: "Your current password is incorrect.",
    });
  }

  return {
    status: "success",
    message: "Password changed. Your other devices were signed out.",
  };
}

export async function deleteAccount(formData: FormData): Promise<FormState> {
  const result = deleteAccountSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error);
  }

  try {
    await removeAccount(result.data);
  } catch (error) {
    return createAuthorizedFailedState(error, {
      400: "This password is incorrect. Nothing was deleted.",
    });
  }

  await clearSession();
  return { status: "success" };
}

export async function signOutEverywhere(): Promise<FormState> {
  try {
    await deleteAllSessions();
  } catch (error) {
    if (!isApiError(error, 401)) {
      return createFailedState(error, {});
    }
  }

  await clearSession();
  return { status: "success" };
}
