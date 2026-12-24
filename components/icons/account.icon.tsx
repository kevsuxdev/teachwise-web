import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function AccountIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="10" cy="10" r="7.25" />
      <circle cx="10" cy="8.25" r="2.5" />
      <path d="M5.25 15.4a5.5 5.5 0 0 1 9.5 0" />
    </BaseIcon>
  );
}
