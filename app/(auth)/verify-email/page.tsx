import type { Metadata } from "next";
import { Suspense } from "react";
import { TextLink } from "@/components/ui/text-link.component";
import { sendVerificationEmail } from "@/features/auth/actions/auth.action";
import { AuthPage } from "@/features/auth/components/auth-page.component";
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
    <AuthPage
      title="Verify your email"
      footer={
        <p>
          Already verified? <TextLink href="/login">Sign in</TextLink>
        </p>
      }
    >
      <Suspense>
        <VerifyEmail searchParams={searchParams} />
      </Suspense>
    </AuthPage>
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
      submitLabel="Send verification link"
      successMessage="If that email has an unverified Teachwise account, a new link is on its way. It expires in 24 hours."
    />
  );
}
