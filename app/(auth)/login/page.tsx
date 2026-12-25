import type { Metadata } from "next";
import { Suspense } from "react";
import { TextLink } from "@/components/ui/text-link.component";
import { AuthPage } from "@/features/auth/components/auth-page.component";
import { SignInForm } from "@/features/auth/components/sign-in-form.component";
import { SignInNotice } from "@/features/auth/components/sign-in-notice.component";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <AuthPage
      title="Sign in to Teachwise"
      description={
        <>
          New here? <TextLink href="/register">Create an account</TextLink> and
          use everything free for 15 days.
        </>
      }
      footer={
        <p>
          Haven’t verified your email?{" "}
          <TextLink href="/verify-email">Send a new link</TextLink>
        </p>
      }
    >
      <Suspense>
        <SignInNotice searchParams={searchParams} />
      </Suspense>
      <SignInForm />
    </AuthPage>
  );
}
