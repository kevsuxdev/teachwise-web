import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function SpinnerIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M10 2.75A7.25 7.25 0 1 1 2.75 10" />
    </BaseIcon>
  );
}
