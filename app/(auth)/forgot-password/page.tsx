import type { Metadata } from "next";
import { sendPasswordReset } from "@/features/auth/actions/auth.action";
import { EmailRequestForm } from "@/features/auth/components/email-request-form.component";

export const metadata: Metadata = { title: "Reset your password" };

export default function ForgotPasswordPage() {
  return (
    <EmailRequestForm
      requestEmail={sendPasswordReset}
      title="Reset your password"
      description="Enter your email and we’ll send you a link to choose a new password."
      submitLabel="Send reset link"
      sentText="has a Teachwise account, a reset link is on its way. It expires in 1 hour."
    />
  );
}
