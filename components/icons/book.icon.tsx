import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function BookIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M10 5.25C8.5 4 6 3.5 3 3.5v11.75c3 0 5.5.5 7 1.75 1.5-1.25 4-1.75 7-1.75V3.5c-3 0-5.5.5-7 1.75Z" />
      <path d="M10 5.25V17" />
    </BaseIcon>
  );
}
