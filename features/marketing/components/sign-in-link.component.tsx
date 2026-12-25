import { Suspense } from "react";
import { ButtonLink } from "@/components/ui/button-link.component";
import { getSessionToken } from "@/lib/session";

export function SignInLink() {
  return (
    <Suspense fallback={<GuestLink />}>
      <SessionCheck />
    </Suspense>
  );
}

async function SessionCheck() {
  return (await getSessionToken()) ? null : <GuestLink />;
}

function GuestLink() {
  return (
    <ButtonLink href="/login" variant="quiet">
      Sign in
    </ButtonLink>
  );
}
