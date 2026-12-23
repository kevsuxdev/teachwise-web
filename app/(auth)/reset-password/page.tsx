import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AuthPage } from "@/features/auth/components/auth-page.component";
import { ResetPasswordForm } from "@/features/auth/components/reset-password-form.component";

// The address holds a secret token, so it must not be passed on to other sites.
export const metadata: Metadata = {
  title: "Choose a new password",
  referrer: "no-referrer",
};

export default function ResetPasswordPage({
  searchParams,
}: PageProps<"/reset-password">) {
  return (
    <AuthPage title="Choose a new password">
      <Suspense>
        <ResetPassword searchParams={searchParams} />
      </Suspense>
    </AuthPage>
  );
}

async function ResetPassword({
  searchParams,
}: Pick<PageProps<"/reset-password">, "searchParams">) {
  const { token } = await searchParams;

  if (typeof token !== "string") {
    redirect("/forgot-password");
  }

  return <ResetPasswordForm token={token} />;
}
