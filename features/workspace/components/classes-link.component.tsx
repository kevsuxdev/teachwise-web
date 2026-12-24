import { Suspense } from "react";
import { ClassesIcon } from "@/components/icons/classes.icon";
import { NavLink } from "@/components/ui/nav-link.component";
import { getNavClasses } from "@/features/workspace/services/nav-classes.service";

export function ClassesLink() {
  return (
    <Suspense fallback={<MarkedClassesLink />}>
      <LoadedClassesLink />
    </Suspense>
  );
}

async function LoadedClassesLink() {
  const classes = await getNavClasses();

  return (
    <MarkedClassesLink ownPaths={classes.map(({ id }) => `/classes/${id}`)} />
  );
}

function MarkedClassesLink({ ownPaths }: { ownPaths?: string[] }) {
  return (
    <NavLink
      href="/classes"
      icon={<ClassesIcon className="size-5 shrink-0" />}
      alsoCurrentFor={["/assessments"]}
      neverCurrentFor={ownPaths}
    >
      Classes
    </NavLink>
  );
}
