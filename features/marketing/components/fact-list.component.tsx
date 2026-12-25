import { CheckIcon } from "@/components/icons/check.icon";

type FactListProps = { facts: string[]; className?: string };

export function FactList({ facts, className = "" }: FactListProps) {
  return (
    <ul className={`grid gap-x-8 gap-y-3 ${className}`}>
      {facts.map((fact) => (
        <li key={fact} className="flex gap-3 text-pretty">
          <CheckIcon className="mt-0.5 size-5 shrink-0 text-link" />
          {fact}
        </li>
      ))}
    </ul>
  );
}
