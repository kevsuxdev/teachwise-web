import type { Metadata } from "next";
import { TextLink } from "@/components/ui/text-link.component";
import { ContactAddress } from "@/features/marketing/components/contact-address.component";
import { PageIntro } from "@/features/marketing/components/page-intro.component";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to Teachwise about your account, a payment or an idea.",
  alternates: { canonical: "/contact" },
};

const TOPICS = [
  {
    title: "Something isn’t working",
    text: "Tell us which page you were on, what you expected and what happened. A screenshot helps, but cover your students’ names first.",
  },
  {
    title: "A payment",
    text: "Send the date, the plan and the PayMongo reference. Never send your password or card details.",
  },
  {
    title: "An idea",
    text: "Tell us about the task that takes you too long, and how you do it today.",
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 pt-12 pb-20 sm:px-6 lg:pt-20 lg:pb-28">
      <PageIntro
        title="Write to us"
        text={
          <>
            Many answers are already in the{" "}
            <TextLink href="/faq">frequently asked questions</TextLink>. For
            anything else, send an email.
          </>
        }
      >
        <ContactAddress />
      </PageIntro>
      <section className="mt-14 motion-safe:animate-rise motion-safe:[animation-delay:240ms] lg:mt-20">
        <h2 className="text-xl font-semibold tracking-tight">
          What to include
        </h2>
        <dl className="mt-4 divide-y divide-border border-y border-border">
          {TOPICS.map(({ title, text }) => (
            <div
              key={title}
              className="grid gap-x-12 gap-y-1 py-5 md:grid-cols-[4fr_8fr]"
            >
              <dt className="font-medium">{title}</dt>
              <dd className="max-w-prose text-pretty text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
