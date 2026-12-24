import Link from "next/link";
import { PlusIcon } from "@/components/icons/plus.icon";
import { NavLink } from "@/components/ui/nav-link.component";
import { Skeleton } from "@/components/ui/skeleton.component";
import { SubjectTile } from "@/features/classes/components/subject-tile.component";
import { getClassTones } from "@/features/classes/services/class-tone.service";
import { NavGroup } from "@/features/workspace/components/nav-group.component";
import { getNavClasses } from "@/features/workspace/services/nav-classes.service";

export async function ClassNav() {
  const [classes, tones] = await Promise.all([
    getNavClasses(),
    getClassTones(),
  ]);

  if (classes.length === 0) {
    return null;
  }

  return (
    <NavGroup
      title="Your classes"
      action={
        <Link
          href="/classes/new"
          aria-label="Create a class"
          title="Create a class"
          className="mr-1 flex size-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface/60 hover:text-foreground focus-visible:-outline-offset-2 collapsed:invisible"
        >
          <PlusIcon className="size-4.5" />
        </Link>
      }
    >
      {classes.map(({ id, name, section, subject }) => (
        <NavLink
          key={id}
          href={`/classes/${id}`}
          note={section}
          icon={
            <SubjectTile
              name={subject.name}
              toneClassName={tones.get(id)}
              className="size-7 rounded-md text-[0.6875rem]"
            />
          }
        >
          {name}
        </NavLink>
      ))}
    </NavGroup>
  );
}

export function ClassNavSkeleton() {
  return (
    <NavGroup title="Your classes">
      {["w-32", "w-24", "w-28"].map((width) => (
        <div key={width} className="flex h-11 items-center gap-2 px-2">
          <Skeleton className="size-7 shrink-0" />
          <Skeleton className={`h-4 ${width} collapsed:hidden`} />
        </div>
      ))}
    </NavGroup>
  );
}
