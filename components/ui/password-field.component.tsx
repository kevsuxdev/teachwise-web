"use client";

import { useState, type ComponentProps } from "react";
import { TextField } from "@/components/ui/text-field.component";

type PasswordFieldProps = Omit<
  ComponentProps<typeof TextField>,
  "type" | "labelAction"
>;

export function PasswordField({ label, ...props }: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <TextField
      {...props}
      label={label}
      type={isVisible ? "text" : "password"}
      labelAction={
        <button
          type="button"
          aria-label={`${isVisible ? "Hide" : "Show"} ${label.toLowerCase()}`}
          className="rounded-sm px-1 text-sm text-link underline underline-offset-4"
          onClick={() => setIsVisible(!isVisible)}
        >
          {isVisible ? "Hide" : "Show"}
        </button>
      }
    />
  );
}
