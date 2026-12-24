import { Suspense } from "react";
import { BookIcon } from "@/components/icons/book.icon";
import { CalendarIcon } from "@/components/icons/calendar.icon";
import { DashboardIcon } from "@/components/icons/dashboard.icon";
import { FolderIcon } from "@/components/icons/folder.icon";
import { QuizIcon } from "@/components/icons/quiz.icon";
import { SparkleIcon } from "@/components/icons/sparkle.icon";
import { SoonNote } from "@/components/shared/soon-note.component";
import { NavLink } from "@/components/ui/nav-link.component";
import { IS_ASSISTANT_LOCKED } from "@/features/assistant/services/assistant-status.service";
import {
  ClassNav,
  ClassNavSkeleton,
} from "@/features/workspace/components/class-nav.component";
import { ClassesLink } from "@/features/workspace/components/classes-link.component";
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
        alsoCurrentFor={["/deadlines"]}
      >
        Calendar
      </NavLink>
      <ClassesLink />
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
        {IS_ASSISTANT_LOCKED && <SoonNote />}
      </NavLink>
      <Suspense fallback={<ClassNavSkeleton />}>
        <ClassNav />
      </Suspense>
    </nav>
  );
}
