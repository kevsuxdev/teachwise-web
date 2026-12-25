import type { Metadata } from "next";
import { TextLink } from "@/components/ui/text-link.component";
import { AuthPage } from "@/features/auth/components/auth-page.component";
import { RegisterForm } from "@/features/auth/components/register-form.component";

export const metadata: Metadata = { title: "Create an account" };

export default function RegisterPage() {
  return (
    <AuthPage
      title="Create your account"
      description="Your first 15 days are free, and you don’t need a card. After that, you choose a monthly or annual plan."
      footer={
        <>
          <p>
            Already have an account? <TextLink href="/login">Sign in</TextLink>
          </p>
          <p>
            See what we keep in our{" "}
            <TextLink href="/privacy">privacy notice</TextLink>
          </p>
        </>
      }
    >
      <RegisterForm />
    </AuthPage>
  );
}
