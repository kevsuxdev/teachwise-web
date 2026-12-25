"use client";

import { useActionState, useState } from "react";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { FormActions } from "@/components/ui/form-actions.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { updateDocumentHeader } from "@/features/document-header/actions/document-header.action";
import { HeaderPreview } from "@/features/document-header/components/header-preview.component";
import { ImageField } from "@/features/document-header/components/image-field.component";
import { TypedHeaderFields } from "@/features/document-header/components/typed-header-fields.component";
import { createDocumentImage } from "@/features/document-header/services/image-file.service";
import type { DocumentHeader } from "@/features/document-header/types/document-header.type";
import { INITIAL_FORM_STATE } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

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
  const { headerImage, footerImage } = shown;
  const hasTypedError = Boolean(fieldErrors?.name || fieldErrors?.details);

  function change(changes: Partial<DocumentHeader>) {
    setShown((current) => ({ ...current, ...changes }));
  }

  return (
    <form
      action={action}
      onSubmit={submitWithoutReset(action)}
      noValidate
      className="flex flex-col gap-6"
    >
      {message && (
        <FormMessage tone={status === "success" ? "success" : "error"}>
          {message}
        </FormMessage>
      )}
      <ImageField
        label="Header image"
        hint="Your whole header as one wide PNG or JPEG, like the top of your school’s letterhead."
        removeLabel="Remove header image"
        image={headerImage}
        readFile={(file) => createDocumentImage(file, "header")}
        onChange={(image) => change({ headerImage: image })}
        errors={fieldErrors?.headerImage}
      />
      <ImageInput name="headerImage" image={headerImage} />
      {headerImage && !hasTypedError ? (
        <HiddenTypedHeader header={shown} />
      ) : (
        <TypedHeaderFields
          header={shown}
          errors={fieldErrors}
          onChange={change}
        />
      )}
      <ImageField
        label="Footer image (optional)"
        hint="A wide PNG or JPEG, shown at the bottom of every page."
        removeLabel="Remove footer image"
        image={footerImage}
        readFile={(file) => createDocumentImage(file, "footer")}
        onChange={(image) => change({ footerImage: image })}
        errors={fieldErrors?.footerImage}
      />
      <ImageInput name="footerImage" image={footerImage} />
      <HeaderPreview header={shown} />
      <FormActions>
        <SubmitButton pendingLabel="Saving…">
          Save header and footer
        </SubmitButton>
      </FormActions>
    </form>
  );
}

function HiddenTypedHeader({ header }: DocumentHeaderFormProps) {
  const hasName = header.name.trim() !== "";

  return (
    <>
      <input type="hidden" name="name" value={header.name} />
      <input
        type="hidden"
        name="details"
        value={hasName ? header.details : ""}
      />
      <input
        type="hidden"
        name="logo"
        value={hasName ? (header.logo ?? "") : ""}
      />
    </>
  );
}

type ImageInputProps = {
  name: string;
  image: DocumentHeader["headerImage"];
};

function ImageInput({ name, image }: ImageInputProps) {
  const isUnchanged = image !== null && !image.src.startsWith("data:");

  return (
    !isUnchanged && <input type="hidden" name={name} value={image?.src ?? ""} />
  );
}
