import type { Metadata } from "next";
import { TextLink } from "@/components/ui/text-link.component";
import { AuthPage } from "@/features/auth/components/auth-page.component";
import { SignInForm } from "@/features/auth/components/sign-in-form.component";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <AuthPage
      title="Sign in to Teachwise"
      footer={
        <>
          <p>
            New to Teachwise?{" "}
            <TextLink href="/register">Create an account</TextLink>
          </p>
          <p>
            Haven’t verified your email?{" "}
            <TextLink href="/verify-email">Send a new link</TextLink>
          </p>
        </>
      }
    >
      <SignInForm />
    </AuthPage>
  );
}
