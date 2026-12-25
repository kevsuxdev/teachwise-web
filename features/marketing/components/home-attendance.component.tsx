import { TextLink } from "@/components/ui/text-link.component";
import { CheckInPreview } from "@/features/marketing/components/check-in-preview.component";
import { FactList } from "@/features/marketing/components/fact-list.component";
import { SectionHeading } from "@/features/marketing/components/section-heading.component";

const FACTS = [
  "Students need no app and no account, only their student number.",
  "The code changes every 30 seconds, so a photo sent to a friend soon stops working.",
  "You can still mark anyone late, absent or excused yourself.",
];

export function HomeAttendance() {
  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:pb-28">
      <CheckInPreview />
      <div>
        <SectionHeading title="The class checks itself in">
          Show the QR code on your screen. Students scan it as they sit down,
          and the list fills up while you set up the lesson.
        </SectionHeading>
        <FactList facts={FACTS} className="mt-7" />
        <p className="mt-7">
          <TextLink href="/features#attendance">More on attendance</TextLink>
        </p>
      </div>
    </section>
  );
}
