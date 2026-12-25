import {
  LegalList,
  LegalPage,
  LegalSection,
} from "@/components/shared/legal-page.component";
import { TextLink } from "@/components/ui/text-link.component";
import { formatPrice } from "@/features/subscription/services/plan-price.service";
import {
  ANNUAL_PLAN,
  MONTHLY_PLAN,
  TRIAL_DAYS,
} from "@/features/subscription/services/public-plans.service";

export function Terms() {
  return (
    <LegalPage title="Terms" updatedOn="December 26, 2026">
      <LegalSection title="About these terms">
        <p>
          These terms apply when you create an account or use Teachwise. If you
          don’t agree with them, please don’t use it.
        </p>
      </LegalSection>
      <LegalSection title="Your account">
        <p>
          Teachwise is for teachers and college professors. Give correct details
          when you sign up, keep your password to yourself, and don’t share your
          account. You are responsible for what is done with it.
        </p>
      </LegalSection>
      <LegalSection title="Student records">
        <p>
          You decide which students to add and what to record about them. Add
          only what you need for teaching, and only if your school and the law
          allow you to keep it here. Our{" "}
          <TextLink href="/privacy">privacy notice</TextLink> explains how we
          handle these records.
        </p>
      </LegalSection>
      <LegalSection title="Grades and reports">
        <p>
          Teachwise calculates grades from the scores, weights and rules you
          enter. Please check them before you submit them to your school. The
          list of students to check is a prompt for your own review, not a
          decision about a student.
        </p>
      </LegalSection>
      <LegalSection title="Free trial and plans">
        <LegalList>
          <li>
            A new account includes everything for {TRIAL_DAYS} days, free of
            charge.
          </li>
          <li>
            After that, {MONTHLY_PLAN.name} costs{" "}
            {formatPrice(MONTHLY_PLAN.amountCentavos)} for one month and{" "}
            {ANNUAL_PLAN.name} costs {formatPrice(ANNUAL_PLAN.amountCentavos)}{" "}
            for one year.
          </li>
          <li>
            You pay once for each period, through PayMongo. Plans don’t renew by
            themselves.
          </li>
          <li>
            When your trial or plan ends, you can still open and download your
            records. You can’t add or change anything until you choose a plan.
          </li>
        </LegalList>
      </LegalSection>
      <LegalSection title="Canceling and refunds">
        <p>
          You can cancel at any time from the Plan tab in your account. You keep
          full access until the plan ends. We don’t refund payments for the time
          left on a plan. If you think you were charged by mistake,{" "}
          <TextLink href="/contact">write to us</TextLink> and we’ll look into
          it.
        </p>
      </LegalSection>
      <LegalSection title="Your content">
        <p>
          Your lesson plans, quizzes, files and records stay yours. You allow us
          to store and process them only to run Teachwise for you. Upload only
          files you have the right to use.
        </p>
      </LegalSection>
      <LegalSection title="Fair use">
        <p>Please don’t:</p>
        <LegalList>
          <li>open or try to open another person’s account or records</li>
          <li>upload harmful or illegal content</li>
          <li>disrupt, overload or copy the service</li>
          <li>sell or rent your access to others</li>
        </LegalList>
        <p>We can suspend an account that breaks these terms.</p>
      </LegalSection>
      <LegalSection title="Keeping Teachwise running">
        <p>
          We work to keep Teachwise available and your records safe, but we
          can’t promise that it will never be interrupted or have errors. Keep
          your own copy of records your school requires. You can download them
          at any time.
        </p>
      </LegalSection>
      <LegalSection title="Closing your account">
        <p>
          You can delete your account at any time under Security in your
          account. This removes your records from the app right away and can’t
          be undone.
        </p>
      </LegalSection>
      <LegalSection title="Changes to these terms">
        <p>
          When we change these terms, we update this page and the date at the
          top.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
