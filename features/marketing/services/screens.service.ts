import type { StaticImageData } from "next/image";
import classList from "@/public/screens/class-list.webp";
import classListDark from "@/public/screens/class-list-dark.webp";
import gradingSetup from "@/public/screens/grading-setup.webp";
import gradingSetupDark from "@/public/screens/grading-setup-dark.webp";
import gradebook from "@/public/screens/gradebook.webp";
import gradebookDark from "@/public/screens/gradebook-dark.webp";
import attendance from "@/public/screens/attendance.webp";
import attendanceDark from "@/public/screens/attendance-dark.webp";
import classStudents from "@/public/screens/class-students.webp";
import classStudentsDark from "@/public/screens/class-students-dark.webp";
import scores from "@/public/screens/scores.webp";
import scoresDark from "@/public/screens/scores-dark.webp";
import checkIn from "@/public/screens/check-in.webp";
import checkInDark from "@/public/screens/check-in-dark.webp";
import classReport from "@/public/screens/class-report.webp";
import classReportDark from "@/public/screens/class-report-dark.webp";
import studentsToCheck from "@/public/screens/students-to-check.webp";
import studentsToCheckDark from "@/public/screens/students-to-check-dark.webp";
import calendar from "@/public/screens/calendar.webp";
import calendarDark from "@/public/screens/calendar-dark.webp";
import resources from "@/public/screens/resources.webp";
import resourcesDark from "@/public/screens/resources-dark.webp";
import quizStudentCopy from "@/public/screens/quiz-student-copy.webp";
import quizAnswerKey from "@/public/screens/quiz-answer-key.webp";
import lessonPlan from "@/public/screens/lesson-plan.webp";

type Screen = { light: StaticImageData; dark?: StaticImageData };

export const SCREENS = {
  "class-list": { light: classList, dark: classListDark },
  "grading-setup": { light: gradingSetup, dark: gradingSetupDark },
  gradebook: { light: gradebook, dark: gradebookDark },
  attendance: { light: attendance, dark: attendanceDark },
  "class-students": { light: classStudents, dark: classStudentsDark },
  scores: { light: scores, dark: scoresDark },
  "check-in": { light: checkIn, dark: checkInDark },
  "class-report": { light: classReport, dark: classReportDark },
  "students-to-check": { light: studentsToCheck, dark: studentsToCheckDark },
  calendar: { light: calendar, dark: calendarDark },
  resources: { light: resources, dark: resourcesDark },
  "quiz-student-copy": { light: quizStudentCopy },
  "quiz-answer-key": { light: quizAnswerKey },
  "lesson-plan": { light: lessonPlan },
} satisfies Record<string, Screen>;

export type ScreenName = keyof typeof SCREENS;

export function getScreen(name: ScreenName): Screen {
  return SCREENS[name];
}
