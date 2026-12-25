import type { Metadata } from "next";
import { ClosingCall } from "@/features/marketing/components/closing-call.component";
import { HomeAttendance } from "@/features/marketing/components/home-attendance.component";
import { HomeHero } from "@/features/marketing/components/home-hero.component";
import { HomeQuizzes } from "@/features/marketing/components/home-quizzes.component";
import { HomeReports } from "@/features/marketing/components/home-reports.component";
import { HomeSteps } from "@/features/marketing/components/home-steps.component";
import { HomeTasks } from "@/features/marketing/components/home-tasks.component";

export const metadata: Metadata = {
  title: {
    absolute: "Teachwise: grades, attendance and lesson plans for teachers",
  },
  description:
    "Keep grades, attendance, lesson plans and quizzes in one place. Teachwise works out the grades while you teach. Free for 15 days.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeTasks />
      <HomeAttendance />
      <HomeQuizzes />
      <HomeReports />
      <HomeSteps />
      <ClosingCall />
    </>
  );
}
