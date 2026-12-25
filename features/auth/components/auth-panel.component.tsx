import type { ReactNode } from "react";
import { CalendarIcon } from "@/components/icons/calendar.icon";
import { PeopleIcon } from "@/components/icons/people.icon";
import { PrintIcon } from "@/components/icons/print.icon";
import { QrCodeIcon } from "@/components/icons/qr-code.icon";
import { GradebookPreview } from "@/features/gradebook/components/gradebook-preview.component";

type Feature = { title: string; text: string; icon: ReactNode };

const FEATURES: Feature[] = [
  {
    title: "Class lists from Excel",
    text: "Import your students instead of typing every name.",
    icon: <PeopleIcon />,
  },
  {
    title: "QR attendance",
    text: "Students scan a code and check themselves in.",
    icon: <QrCodeIcon />,
  },
  {
    title: "Lesson plans and quizzes",
    text: "Write them once, then print or save as PDF.",
    icon: <PrintIcon />,
  },
  {
    title: "Email reminders",
    text: "Know what’s coming up before the day arrives.",
    icon: <CalendarIcon />,
  },
];

export function AuthPanel() {
  return (
    <aside className="sticky top-3 flex h-[calc(100svh-1.5rem)] flex-col justify-center overflow-hidden rounded-2xl bg-panel p-10 text-panel-foreground xl:px-16">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-8 xl:gap-10">
        <div>
          <p className="text-4xl leading-[1.12] font-semibold tracking-tight xl:text-[2.625rem]">
            You enter the scores.
            <br />
            Teachwise does the math.
          </p>
          <p className="mt-4 max-w-lg text-lg text-pretty text-panel-muted">
            Grades, attendance, lesson plans and quizzes in one place, so you
            spend less time on paperwork and more time teaching.
          </p>
        </div>
        <div className="[@media(max-height:46rem)]:hidden">
          <GradebookPreview />
        </div>
        <ul className="grid grid-cols-2 gap-x-8 gap-y-5">
          {FEATURES.map(({ title, text, icon }) => (
            <li key={title} className="flex gap-3">
              <span className="mt-0.5 flex shrink-0 text-panel-muted *:size-5">
                {icon}
              </span>
              <div>
                <p className="font-medium">{title}</p>
                <p className="mt-0.5 text-sm text-pretty text-panel-muted">
                  {text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
