import { FormMessage } from "@/components/ui/form-message.component";

type SignInNoticeProps = Pick<PageProps<"/login">, "searchParams">;

export async function SignInNotice({ searchParams }: SignInNoticeProps) {
  if ((await searchParams).account !== "deleted") {
    return null;
  }

  return (
    <div className="mb-5">
      <FormMessage tone="success">
        Your account and all its records were deleted.
      </FormMessage>
    </div>
  );
}
