import type { ComponentProps } from "react";

const VARIANTS = {
  primary:
    "border-transparent bg-primary text-primary-foreground hover:bg-primary-hover",
  secondary:
    "border-field-border bg-background text-foreground hover:bg-surface",
};

export type ButtonVariant = keyof typeof VARIANTS;

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant };

export function getButtonClassName(variant: ButtonVariant): string {
  return `inline-flex min-h-11 items-center justify-center rounded-lg border px-4 text-base font-medium whitespace-nowrap transition-colors active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60 ${VARIANTS[variant]}`;
}

export function Button({
  variant = "primary",
  type = "button",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${getButtonClassName(variant)} ${className}`}
      {...props}
    />
  );
}
