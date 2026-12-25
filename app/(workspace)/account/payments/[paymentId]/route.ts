import { notFound, redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { confirmPayment } from "@/features/subscription/services/subscription.service";
import { isApiError } from "@/lib/api";
import { requireRecordId } from "@/lib/record-id";

export async function GET(
  _request: NextRequest,
  { params }: RouteContext<"/account/payments/[paymentId]">,
): Promise<Response> {
  const paymentId = requireRecordId((await params).paymentId);
  const isPaid = await isPaymentReceived(paymentId);

  redirect(`/account/plan?payment=${isPaid ? "paid" : paymentId}`);
}

async function isPaymentReceived(paymentId: string): Promise<boolean> {
  try {
    return await confirmPayment(paymentId);
  } catch (error) {
    if (isApiError(error, 401)) {
      redirect("/login");
    }

    if (isApiError(error, 404)) {
      notFound();
    }

    if (isApiError(error)) {
      return false;
    }

    throw error;
  }
}
