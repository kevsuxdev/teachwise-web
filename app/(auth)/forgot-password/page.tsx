import type { Metadata } from "next";
import { TextLink } from "@/components/ui/text-link.component";
import { sendPasswordReset } from "@/features/auth/actions/auth.action";
import { AuthPage } from "@/features/auth/components/auth-page.component";
import { EmailRequestForm } from "@/features/auth/components/email-request-form.component";

export const metadata: Metadata = { title: "Reset your password" };

export default function ForgotPasswordPage() {
  return (
    <AuthPage
      title="Reset your password"
      description="Enter your email and we’ll send you a link to choose a new password."
      footer={
        <p>
          Remembered it? <TextLink href="/login">Sign in</TextLink>
        </p>
      }
    >
      <EmailRequestForm
        requestEmail={sendPasswordReset}
        submitLabel="Send reset link"
        successMessage="If that email has a Teachwise account, a reset link is on its way. It expires in 1 hour."
      />
    </AuthPage>
  );
}
