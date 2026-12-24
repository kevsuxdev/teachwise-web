"use client";

import { useActionState, useRef, useState } from "react";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { Button } from "@/components/ui/button.component";
import { FileField } from "@/components/ui/file-field.component";
import { FormActions } from "@/components/ui/form-actions.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { TextAreaField } from "@/components/ui/text-area-field.component";
import { TextField } from "@/components/ui/text-field.component";
import { updateDocumentHeader } from "@/features/document-header/actions/document-header.action";
import { HeaderBlock } from "@/features/document-header/components/header-block.component";
import { createLogo } from "@/features/document-header/services/logo-file.service";
import type { DocumentHeader } from "@/features/document-header/types/document-header.type";
import { INITIAL_FORM_STATE } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

const LOGO_ERROR = "This image can’t be opened. Choose a PNG or JPEG file.";

type DocumentHeaderFormProps = { header: DocumentHeader };

export function DocumentHeaderForm({ header }: DocumentHeaderFormProps) {
  return (
    <FreshOnVisit savedVersion={JSON.stringify(header)}>
      <DocumentHeaderFields header={header} />
    </FreshOnVisit>
  );
}

function DocumentHeaderFields({ header }: DocumentHeaderFormProps) {
  const [{ status, message, fieldErrors }, action] = useActionState(
    updateDocumentHeader,
    INITIAL_FORM_STATE,
  );
  const [shown, setShown] = useState(header);
  const [logoError, setLogoError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function change(changes: Partial<DocumentHeader>) {
    setShown((current) => ({ ...current, ...changes }));
  }

  async function chooseLogo(file?: File) {
    if (!file) {
      return;
    }

    const logo = await createLogo(file);
    setLogoError(logo ? null : LOGO_ERROR);

    if (logo) {
      change({ logo });
    }
  }

  function removeLogo() {
    change({ logo: null });
    setLogoError(null);

    if (fileRef.current) {
      fileRef.current.value = "";
      fileRef.current.focus();
    }
  }

  return (
    <form
      action={action}
      onSubmit={submitWithoutReset(action)}
      noValidate
      className="flex flex-col gap-5"
    >
      {message && (
        <FormMessage tone={status === "success" ? "success" : "error"}>
          {message}
        </FormMessage>
      )}
      <TextField
        label="School or organization"
        name="name"
        autoComplete="organization"
        value={shown.name}
        onChange={(event) => change({ name: event.target.value })}
        errors={fieldErrors?.name}
      />
      <TextAreaField
        label="Lines below the name (optional)"
        name="details"
        rows={2}
        hint="For example, your department, address or school year."
        value={shown.details}
        onChange={(event) => change({ details: event.target.value })}
        errors={fieldErrors?.details}
      />
      <FileField
        ref={fileRef}
        label="Logo (optional)"
        accept="image/png,image/jpeg,image/webp"
        hint="PNG or JPEG. It’s made smaller to fit the page."
        onChange={(event) => chooseLogo(event.target.files?.[0])}
        errors={logoError ? [logoError] : fieldErrors?.logo}
      />
      <input type="hidden" name="logo" value={shown.logo ?? ""} />
      <div>
        <p className="mb-1.5 text-sm font-medium">Preview</p>
        <div className="rounded-lg border border-border p-4 sm:p-5">
          {shown.name.trim() || shown.logo ? (
            <HeaderBlock header={shown} className="grid" />
          ) : (
            <p className="text-sm text-muted">
              Enter a name to see your header here.
            </p>
          )}
        </div>
      </div>
      <FormActions>
        <SubmitButton pendingLabel="Saving…">Save header</SubmitButton>
        {shown.logo && (
          <Button variant="secondary-danger" onClick={removeLogo}>
            Remove logo
          </Button>
        )}
      </FormActions>
    </form>
  );
}
