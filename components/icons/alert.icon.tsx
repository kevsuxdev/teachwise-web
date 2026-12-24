import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function AlertIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="10" cy="10" r="7.25" />
      <path d="M10 6.25v4.25" />
      <path d="M10 13.5v.01" />
    </BaseIcon>
  );
}
