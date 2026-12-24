import { ColorMark } from "@/components/ui/color-mark.component";
import { getActiveSubjectTones } from "@/features/classes/services/class-tone.service";

type SubjectTagProps = { id: string; name: string };

export async function SubjectTag({ id, name }: SubjectTagProps) {
  const tones = await getActiveSubjectTones();

  return (
    <span className="inline-flex max-w-full items-baseline gap-2">
      <ColorMark toneClassName={tones.get(id)} />
      <span className="min-w-0 break-words">{name}</span>
    </span>
  );
}
