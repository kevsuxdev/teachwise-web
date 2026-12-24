import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function PeopleIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="7.5" cy="7" r="2.75" />
      <path d="M2.5 16c.3-2.6 2.4-4.25 5-4.25s4.7 1.65 5 4.25" />
      <path d="M12.75 4.5a2.75 2.75 0 0 1 0 5M14.25 12.1c1.8.5 3 1.9 3.25 3.9" />
    </BaseIcon>
  );
}
