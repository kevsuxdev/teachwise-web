import { MailIcon } from "@/components/icons/mail.icon";
import { env } from "@/lib/env";

export function ContactAddress() {
  if (!env.SUPPORT_EMAIL) {
    return (
      <p className="mt-8 text-lg font-medium">
        Our support address isn’t ready yet. Please check back soon.
      </p>
    );
  }

  return (
    <a
      href={`mailto:${env.SUPPORT_EMAIL}`}
      className="mt-8 inline-flex max-w-full items-center gap-3 rounded-xl border border-link/30 px-5 py-4 text-lg font-medium text-link transition-colors hover:border-link/60 hover:bg-surface"
    >
      <MailIcon className="size-6 shrink-0" />
      <span className="min-w-0 break-words">{env.SUPPORT_EMAIL}</span>
    </a>
  );
}
