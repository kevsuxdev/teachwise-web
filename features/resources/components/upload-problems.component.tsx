import { FormMessage } from "@/components/ui/form-message.component";

export function UploadProblems({ problems }: { problems: string[] }) {
  return (
    problems.length > 0 && (
      <FormMessage tone="error">
        <ul className="flex flex-col gap-1 break-words">
          {problems.map((problem) => (
            <li key={problem}>{problem}</li>
          ))}
        </ul>
      </FormMessage>
    )
  );
}
