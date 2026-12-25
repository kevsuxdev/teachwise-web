import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/shared/logo.component";
import { ThemeToggle } from "@/components/shared/theme-toggle.component";
import { env } from "@/lib/env";

const UPDATED_ON = "December 26, 2026";

export function PrivacyNotice() {
  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-6 lg:py-10">
      <header className="flex items-center justify-between print:hidden">
        <Link href="/" aria-label="Teachwise home">
          <Logo className="h-6 w-auto shrink-0 sm:h-7" />
        </Link>
        <div>
          <ThemeToggle />
        </div>
      </header>
      <main className="py-12">
        <h1 className="text-3xl font-semibold tracking-tight text-balance">
          Privacy notice
        </h1>
        <p className="mt-3 text-muted">Last updated on {UPDATED_ON}</p>
        <div className="mt-10 flex flex-col gap-10">
          <Section title="What we keep">
            <p>We keep what you enter and what the app needs to work:</p>
            <List>
              <li>
                Your account: name, email address, phone number, and the job
                title and school if you add them. Your password is stored only
                as a one-way hash, so nobody can read it.
              </li>
              <li>
                Your class records: subjects, classes, students’ names and
                student numbers, assessments, scores, attendance with your
                notes, and a history of grade changes.
              </li>
              <li>
                Your teaching material: lesson plans, the files you upload,
                templates, quizzes, questions, deadlines and saved AI drafts.
              </li>
              <li>
                Your settings, such as when to send reminder emails, your time
                zone, and the header and footer on your documents.
              </li>
              <li>
                Your plan and payments: when your trial or paid time ends, if
                you canceled, and the plan, amount, date and PayMongo reference
                of each payment. We never see or keep your card or wallet
                details.
              </li>
              <li>
                Technical records: how many AI drafts you made, short-lived
                counters that block repeated sign-in attempts, and server logs
                of sign-ins, visits and errors. The logs can include your IP
                address.
              </li>
            </List>
          </Section>
          <Section title="Why we keep it">
            <p>
              Only to run Teachwise for you: to show your records, calculate
              grades, sign you in, send account emails and the reminders you
              turn on, and keep the service safe. We don’t sell your
              information, show ads or use student records for anything else.
            </p>
          </Section>
          <Section title="Student records">
            <p>
              You decide which students to add, and no other teacher can open
              their records. Enter only what you need for teaching, and make
              sure your school allows you to keep it here.
            </p>
            <p>
              When you open a QR check-in, students enter their student number
              without an account. We keep the time they checked in. They see the
              name of the class and their own first name.
            </p>
          </Section>
          <Section title="The AI assistant">
            <p>
              When you ask for a draft, the text you type in that form is sent
              to OpenAI. We never add your name, your students or their grades,
              so please leave personal details out of your request.
            </p>
            <p>
              OpenAI says it doesn’t train its models on this data by default
              and may keep requests for up to 30 days to check for abuse. If you
              don’t use the assistant, nothing is sent.
            </p>
          </Section>
          <Section title="Who else handles your data">
            <p>These companies process data for us, only to run the service:</p>
            <List>
              <li>Vercel runs the website and its server.</li>
              <li>Neon stores the database.</li>
              <li>Cloudflare stores the files you upload.</li>
              <li>
                Google delivers our emails. Reminders include the titles of your
                events.
              </li>
              <li>
                PayMongo handles your payments. When you pay, we send it your
                name, your email address and the plan you chose.
              </li>
              <li>OpenAI writes AI drafts, only when you ask for one.</li>
            </List>
            <p>Their servers may be outside your country.</p>
          </Section>
          <Section title="Cookies">
            <p>
              We use one cookie to keep you signed in and one to remember your
              time zone. Your theme and sidebar choice are saved in your
              browser. There are no advertising or tracking cookies.
            </p>
          </Section>
          <Section title="How long we keep it">
            <p>
              We keep your records until you delete them or your account.
              Deleting your account removes all of them from the app right away.
              Copies in database backups disappear when those backups expire.
            </p>
          </Section>
          <Section title="Your choices">
            <p>
              Under Your account you can correct your details, download all your
              data and delete your account at any time. If you are in the
              Philippines, the Data Privacy Act of 2012 also gives you the right
              to object to how your data is used and to complain to the National
              Privacy Commission.
            </p>
            {env.SUPPORT_EMAIL && (
              <p>
                Questions or requests? Write to{" "}
                <a
                  href={`mailto:${env.SUPPORT_EMAIL}`}
                  className="rounded-sm font-medium break-words text-link underline decoration-link/35 underline-offset-4 transition-colors hover:decoration-current"
                >
                  {env.SUPPORT_EMAIL}
                </a>
                .
              </p>
            )}
          </Section>
        </div>
      </main>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="mt-2 flex flex-col gap-3 leading-relaxed text-pretty">
        {children}
      </div>
    </section>
  );
}

function List({ children }: { children: ReactNode }) {
  return (
    <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-muted">
      {children}
    </ul>
  );
}
