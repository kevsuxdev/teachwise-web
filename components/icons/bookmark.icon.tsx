import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function BookmarkIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M5.5 4.75c0-.83.67-1.5 1.5-1.5h6c.83 0 1.5.67 1.5 1.5v12L10 13.5l-4.5 3.25z" />
    </BaseIcon>
  );
}
