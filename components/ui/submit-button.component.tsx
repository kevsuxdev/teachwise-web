"use client";

import type { ComponentProps } from "react";
import { useFormStatus } from "react-dom";
import { SpinnerIcon } from "@/components/icons/spinner.icon";
import { Button } from "@/components/ui/button.component";

type SubmitButtonProps = Omit<ComponentProps<typeof Button>, "type"> & {
  pendingLabel: string;
};

export function SubmitButton({
  pendingLabel,
  children,
  ...props
}: SubmitButtonProps) {
  const { pending: isPending, data } = useFormStatus();
  const isPressed = !props.name || data?.get(props.name) === props.value;

  return (
    <Button type="submit" disabled={isPending} {...props}>
      {isPending && isPressed ? (
        <>
          <SpinnerIcon className="size-4 motion-safe:animate-spin" />
          {pendingLabel}
        </>
      ) : (
        children
      )}
    </Button>
  );
}
