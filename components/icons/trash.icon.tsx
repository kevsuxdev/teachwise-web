import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function TrashIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M3.5 5.5h13M7.5 5.5V4c0-.6.4-1 1-1h3c.6 0 1 .4 1 1v1.5" />
      <path d="m5 5.5.7 9.7c.1 1 .9 1.8 2 1.8h4.6c1.1 0 1.9-.8 2-1.8l.7-9.7" />
      <path d="M8.5 9v4.5M11.5 9v4.5" />
    </BaseIcon>
  );
}
