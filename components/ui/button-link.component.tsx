import Link from "next/link";
import type { ComponentProps } from "react";
import {
  getButtonClassName,
  type ButtonSize,
  type ButtonVariant,
} from "@/components/ui/button.component";

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function ButtonLink({
  variant = "primary",
  size,
  className = "",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={`${getButtonClassName(variant, size)} ${className}`}
      {...props}
    />
  );
}
