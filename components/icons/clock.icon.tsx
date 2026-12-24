import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function ClockIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="10" cy="10" r="7.25" />
      <path d="M10 6v4l2.75 1.75" />
    </BaseIcon>
  );
}
