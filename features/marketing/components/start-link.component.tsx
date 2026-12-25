import { Suspense, type ComponentProps } from "react";
import { ButtonLink } from "@/components/ui/button-link.component";
import { getSessionToken } from "@/lib/session";

type StartLinkProps = Omit<ComponentProps<typeof ButtonLink>, "href">;

export function StartLink(props: StartLinkProps) {
  return (
    <Suspense fallback={<TrialLink {...props} />}>
      <SessionLink {...props} />
    </Suspense>
  );
}

async function SessionLink(props: StartLinkProps) {
  if (!(await getSessionToken())) {
    return <TrialLink {...props} />;
  }

  return (
    <ButtonLink {...props} href="/dashboard">
      Open dashboard
    </ButtonLink>
  );
}

function TrialLink(props: StartLinkProps) {
  return (
    <ButtonLink {...props} href="/register">
      Start free trial
    </ButtonLink>
  );
}
