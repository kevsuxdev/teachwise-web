"use client";

import { DialogForm } from "@/components/ui/dialog-form.component";
import { PasswordField } from "@/components/ui/password-field.component";
import { deleteAccount } from "@/features/account/actions/account.action";

export function DeleteAccountButton() {
  return (
    <DialogForm
      title="Delete your account?"
      trigger="Delete account"
      variant="secondary-danger"
      submitLabel="Delete everything"
      pendingLabel="Deleting…"
      submitVariant="danger"
      action={async (formData) => {
        const result = await deleteAccount(formData);

        if (result.status === "success") {
          window.location.replace("/login?account=deleted");
        }

        return result;
      }}
    >
      {(fieldErrors) => (
        <>
          <p className="text-pretty text-muted">
            This deletes your classes, students, grades, lesson plans and
            everything else in your account right away. It can’t be undone, so
            download your data first if you need it.
          </p>
          <PasswordField
            label="Your password"
            name="currentPassword"
            autoComplete="current-password"
            errors={fieldErrors?.currentPassword}
          />
        </>
      )}
    </DialogForm>
  );
}
