import type { Metadata } from "next";
import { Suspense } from "react";
import { sendVerificationEmail } from "@/features/auth/actions/auth.action";
import { EmailRequestForm } from "@/features/auth/components/email-request-form.component";
import { VerifyEmailForm } from "@/features/auth/components/verify-email-form.component";

// The address holds a secret token, so it must not be passed on to other sites.
export const metadata: Metadata = {
  title: "Verify your email",
  referrer: "no-referrer",
};

export default function VerifyEmailPage({
  searchParams,
}: PageProps<"/verify-email">) {
  return (
    <Suspense>
      <VerifyEmail searchParams={searchParams} />
    </Suspense>
  );
}

async function VerifyEmail({
  searchParams,
}: Pick<PageProps<"/verify-email">, "searchParams">) {
  const { token } = await searchParams;

  if (typeof token === "string") {
    return <VerifyEmailForm token={token} />;
  }

  return (
    <EmailRequestForm
      requestEmail={sendVerificationEmail}
      title="Get a new verification link"
      description="Enter the email you signed up with. We’ll send you a link to verify it."
      submitLabel="Send verification link"
      sentText="has an unverified Teachwise account, a new link is on its way. It expires in 24 hours."
    />
  );
}
