import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function CheckIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="10" cy="10" r="7.25" />
      <path d="m6.9 10.25 2.1 2.1 4.1-4.6" />
    </BaseIcon>
  );
}
