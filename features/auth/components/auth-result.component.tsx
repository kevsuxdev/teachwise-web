import type { ComponentProps } from "react";
import { AuthPage } from "@/features/auth/components/auth-page.component";

export function AuthResult(props: ComponentProps<typeof AuthPage>) {
  return (
    <div role="status" className="w-full min-w-0">
      <AuthPage {...props} />
    </div>
  );
}
