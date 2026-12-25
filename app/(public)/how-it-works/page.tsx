import type { Metadata } from "next";
import { TextLink } from "@/components/ui/text-link.component";
import { ClosingCall } from "@/features/marketing/components/closing-call.component";
import { GradeExample } from "@/features/marketing/components/grade-example.component";
import { PageIntro } from "@/features/marketing/components/page-intro.component";
import { Screen } from "@/features/marketing/components/screen.component";
import { StartLink } from "@/features/marketing/components/start-link.component";
import { SetupStep } from "@/features/marketing/components/setup-step.component";
import { TRIAL_DAYS } from "@/features/subscription/services/public-plans.service";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "From signing up to the final grade: add a class, import your students, set your weights, record scores and read the report.",
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorksPage() {
  return (
    <>
      <div className="mx-auto w-full max-w-6xl px-5 pt-12 pb-8 sm:px-6 lg:pt-20 lg:pb-12">
        <PageIntro
          title="From a class list to final grades"
          text="Five steps, in the order you would do them. Start with one class, then add the rest when you’re ready."
        />
        <ol className="mt-14 divide-y divide-border motion-safe:animate-rise motion-safe:[animation-delay:160ms] lg:mt-20">
          <SetupStep
            number={1}
            title="Create your account"
            text={`Sign up with your name, email and phone number, then open the link we email you. Your ${TRIAL_DAYS} free days start right away, and we don’t ask for a card.`}
          >
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-xl bg-surface p-6 sm:p-8">
              <StartLink size="large" />
              <p className="text-muted">
                Already signed up? <TextLink href="/login">Sign in</TextLink>
              </p>
            </div>
          </SetupStep>
          <SetupStep
            number={2}
            title="Add a class and its students"
            text="Name the subject, section and school term. Then import your list from Excel or CSV. You see who will be added, and any rows with problems, before anything is saved."
          >
            <Screen
              name="class-list"
              alt="Importing a class list, with six students ready to add."
            />
          </SetupStep>
          <SetupStep
            number={3}
            title="Choose how you grade"
            text="Add your categories and give each one a weight. Try a sample grade to check that the setup matches your school’s rules."
          >
            <Screen
              name="grading-setup"
              alt="The grading setup, with quizzes at 25%, laboratory activities at 35% and major exams at 40%."
            />
          </SetupStep>
          <SetupStep
            number={4}
            title="Record as you teach"
            text="Take attendance by hand or with a QR code. Enter scores after each quiz or activity. Plan lessons and write quizzes in the same place."
          >
            <Screen
              name="scores"
              alt="Entering scores for a laboratory activity, with 20 of 34 recorded."
            />
          </SetupStep>
          <SetupStep
            number={5}
            title="Read the results"
            text="Grades and reports are ready whenever you open them. Download them as Excel or CSV files, or print them for your records."
          >
            <Screen
              name="class-report"
              alt="A class report with the class average, a chart of grades and the average of each category."
            />
          </SetupStep>
        </ol>
      </div>
      <GradeExample />
      <div className="pt-3">
        <ClosingCall />
      </div>
    </>
  );
}
