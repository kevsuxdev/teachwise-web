import { QrCode } from "@/components/shared/qr-code.component";
import { Reveal } from "@/features/marketing/components/reveal.component";
import { Screen } from "@/features/marketing/components/screen.component";
import { SITE_URL } from "@/lib/site-url";

export function CheckInPreview() {
  return (
    <Reveal className="mx-auto flex w-full max-w-xl items-end overflow-hidden rounded-2xl bg-surface px-4 pt-6 sm:px-10 sm:pt-12">
      <div className="mb-10 min-w-0 flex-1 self-start rounded-xl border border-border bg-card p-3 sm:mb-14 sm:p-5">
        <QrCode
          text={`${SITE_URL}/features#attendance`}
          label="Sample QR code that opens the attendance part of the features page"
          className="aspect-square w-full"
        />
        <p className="mt-3 text-sm font-medium text-muted sm:mt-4 sm:text-base">
          Scan to check in
        </p>
        <p className="text-lg font-semibold tracking-tight tabular-nums sm:text-2xl">
          <span className="sr-only">28</span>
          <span
            aria-hidden
            className="count-up transition-[--count] delay-400 duration-1200 ease-out [--count:28] waiting:transition-none waiting:[--count:12]"
          />{" "}
          of 34 here
        </p>
      </div>
      <Screen
        name="check-in"
        alt="The check-in page on a student’s phone, which asks only for a student number."
        shape="portrait"
        className="ml-4 max-h-72 w-36 shrink-0 rounded-t-[1.75rem] rounded-b-none border-6 border-b-0 border-panel sm:ml-6 sm:max-h-88 sm:w-52"
      />
    </Reveal>
  );
}
