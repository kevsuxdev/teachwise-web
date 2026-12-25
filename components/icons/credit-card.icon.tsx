import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function CreditCardIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="2.75" y="4.5" width="14.5" height="11" rx="2" />
      <path d="M2.75 8.25h14.5M5.75 12.25h3" />
    </BaseIcon>
  );
}
