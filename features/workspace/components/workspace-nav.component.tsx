import { BookIcon } from "@/components/icons/book.icon";
import { CalendarIcon } from "@/components/icons/calendar.icon";
import { ClassesIcon } from "@/components/icons/classes.icon";
import { DashboardIcon } from "@/components/icons/dashboard.icon";
import { FolderIcon } from "@/components/icons/folder.icon";
import { QuizIcon } from "@/components/icons/quiz.icon";
import { SparkleIcon } from "@/components/icons/sparkle.icon";
import { NavLink } from "@/components/ui/nav-link.component";
import { NavGroup } from "@/features/workspace/components/nav-group.component";
import { NavIndicator } from "@/features/workspace/components/nav-indicator.component";

export function WorkspaceNav() {
  return (
    <nav aria-label="Main" className="relative flex flex-col gap-0.5">
      <NavIndicator />
      <NavLink
        href="/dashboard"
        icon={<DashboardIcon className="size-5 shrink-0" />}
      >
        Dashboard
      </NavLink>
      <NavLink
        href="/calendar"
        icon={<CalendarIcon className="size-5 shrink-0" />}
      >
        Calendar
      </NavLink>
      <NavGroup title="Teaching">
        <NavLink
          href="/classes"
          icon={<ClassesIcon className="size-5 shrink-0" />}
        >
          Classes
        </NavLink>
        <NavLink
          href="/lesson-plans"
          icon={<BookIcon className="size-5 shrink-0" />}
        >
          Lesson plans
        </NavLink>
        <NavLink
          href="/quizzes"
          icon={<QuizIcon className="size-5 shrink-0" />}
        >
          Quizzes
        </NavLink>
      </NavGroup>
      <NavGroup title="Tools">
        <NavLink
          href="/resources"
          icon={<FolderIcon className="size-5 shrink-0" />}
        >
          Resources
        </NavLink>
        <NavLink
          href="/assistant"
          icon={<SparkleIcon className="size-5 shrink-0" />}
        >
          AI assistant
        </NavLink>
      </NavGroup>
    </nav>
  );
}
