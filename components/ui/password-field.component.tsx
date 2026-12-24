"use client";

import { useState, type ComponentProps } from "react";
import { EyeIcon } from "@/components/icons/eye.icon";
import { EyeOffIcon } from "@/components/icons/eye-off.icon";
import { TextField } from "@/components/ui/text-field.component";

type PasswordFieldProps = Omit<
  ComponentProps<typeof TextField>,
  "type" | "endAction"
>;

export function PasswordField({ label, ...props }: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false);
  const Icon = isVisible ? EyeOffIcon : EyeIcon;

  return (
    <TextField
      {...props}
      label={label}
      type={isVisible ? "text" : "password"}
      endAction={
        <button
          type="button"
          aria-label={`${isVisible ? "Hide" : "Show"} ${label.toLowerCase()}`}
          className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-lg text-muted transition-colors hover:text-foreground focus-visible:-outline-offset-4"
          onClick={() => setIsVisible(!isVisible)}
        >
          <Icon className="size-5" />
        </button>
      }
    />
  );
}
