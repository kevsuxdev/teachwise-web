import { AccountIcon } from "@/components/icons/account.icon";
import { BookIcon } from "@/components/icons/book.icon";
import { CalendarIcon } from "@/components/icons/calendar.icon";
import { ClassesIcon } from "@/components/icons/classes.icon";
import { DashboardIcon } from "@/components/icons/dashboard.icon";
import { FolderIcon } from "@/components/icons/folder.icon";
import { QuizIcon } from "@/components/icons/quiz.icon";
import { SparkleIcon } from "@/components/icons/sparkle.icon";
import { NavLink } from "@/components/ui/nav-link.component";

export function WorkspaceNav() {
  return (
    <nav aria-label="Main" className="flex flex-col gap-1">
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
      <NavLink href="/quizzes" icon={<QuizIcon className="size-5 shrink-0" />}>
        Quizzes
      </NavLink>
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
      <NavLink
        href="/account"
        icon={<AccountIcon className="size-5 shrink-0" />}
      >
        Your account
      </NavLink>
    </nav>
  );
}
