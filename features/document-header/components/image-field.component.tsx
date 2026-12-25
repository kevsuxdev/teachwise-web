"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button.component";
import { FileField } from "@/components/ui/file-field.component";

const UNREADABLE = "This image can’t be opened. Choose a PNG or JPEG file.";

type ImageFieldProps<Image> = {
  label: string;
  hint: string;
  removeLabel: string;
  image: Image | null;
  errors?: string[];
  readFile: (file: File) => Promise<Image | null>;
  onChange: (image: Image | null) => void;
};

export function ImageField<Image>({
  label,
  hint,
  removeLabel,
  image,
  errors,
  readFile,
  onChange,
}: ImageFieldProps<Image>) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [isUnreadable, setIsUnreadable] = useState(false);

  async function choose(file?: File) {
    if (!file) {
      return;
    }

    const chosen = await readFile(file);
    setIsUnreadable(!chosen);

    if (chosen) {
      onChange(chosen);
    }
  }

  function remove() {
    onChange(null);
    setIsUnreadable(false);

    if (fileRef.current) {
      fileRef.current.value = "";
      fileRef.current.focus();
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <FileField
        ref={fileRef}
        label={label}
        accept="image/png,image/jpeg,image/webp"
        hint={hint}
        onChange={(event) => choose(event.target.files?.[0])}
        errors={isUnreadable ? [UNREADABLE] : errors}
      />
      {image && (
        <Button
          variant="secondary-danger"
          className="self-start"
          onClick={remove}
        >
          {removeLabel}
        </Button>
      )}
    </div>
  );
}
