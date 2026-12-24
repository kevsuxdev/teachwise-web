import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function ClipboardIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M7 4H5.75C4.78 4 4 4.78 4 5.75v9.5C4 16.22 4.78 17 5.75 17h8.5c.97 0 1.75-.78 1.75-1.75v-9.5C16 4.78 15.22 4 14.25 4H13" />
      <rect x="7" y="2.75" width="6" height="2.75" rx="1" />
      <path d="m7.5 11.25 1.75 1.75 3.25-3.5" />
    </BaseIcon>
  );
}
