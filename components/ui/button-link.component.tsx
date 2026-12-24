import Link from "next/link";
import type { ComponentProps } from "react";
import {
  getButtonClassName,
  type ButtonVariant,
} from "@/components/ui/button.component";

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: ButtonVariant;
};

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={`${getButtonClassName(variant)} ${className}`}
      {...props}
    />
  );
}
