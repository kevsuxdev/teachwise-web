import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function MailIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="2.75" y="4.25" width="14.5" height="11.5" rx="2" />
      <path d="m3.25 6 6.75 5 6.75-5" />
    </BaseIcon>
  );
}
