import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function SparkleIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M8.5 4c.6 3.4 2.1 4.9 5.5 5.5-3.4.6-4.9 2.1-5.5 5.5-.6-3.4-2.1-4.9-5.5-5.5C6.4 8.9 7.9 7.4 8.5 4Z" />
      <path d="M15 12.5c.3 1.5.9 2.2 2.5 2.5-1.6.3-2.2 1-2.5 2.5-.3-1.5-1-2.2-2.5-2.5 1.5-.3 2.2-1 2.5-2.5ZM15 2.5v3M13.5 4h3" />
    </BaseIcon>
  );
}
