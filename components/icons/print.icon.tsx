import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function PrintIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M6 7V3.25h8V7" />
      <path d="M6 14H4.75A1.75 1.75 0 0 1 3 12.25v-3.5C3 7.78 3.78 7 4.75 7h10.5c.97 0 1.75.78 1.75 1.75v3.5c0 .97-.78 1.75-1.75 1.75H14" />
      <path d="M6 11.5h8v5.25H6z" />
    </BaseIcon>
  );
}
