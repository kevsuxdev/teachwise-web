"use client";

import type { ComponentProps, InputEvent } from "react";
import { TextField } from "@/components/ui/text-field.component";
import {
  findPhoneCaret,
  formatPhoneNumber,
} from "@/features/auth/services/phone-number.service";

type PhoneFieldProps = Pick<
  ComponentProps<typeof TextField>,
  "label" | "errors"
> & { defaultValue?: string | null };

function formatWhileTyping(event: InputEvent<HTMLInputElement>) {
  const input = event.currentTarget;
  const caret = findPhoneCaret(
    input.value,
    input.selectionEnd ?? input.value.length,
  );

  input.value = formatPhoneNumber(input.value);
  input.setSelectionRange(caret, caret);
}

export function PhoneField({ defaultValue, ...props }: PhoneFieldProps) {
  return (
    <TextField
      {...props}
      name="phoneNumber"
      type="tel"
      autoComplete="tel"
      placeholder="0923-456-3882"
      defaultValue={formatPhoneNumber(defaultValue ?? "")}
      onInput={formatWhileTyping}
    />
  );
}
