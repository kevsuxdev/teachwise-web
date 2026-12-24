import "server-only";
import type { Widget } from "@/features/dashboard/types/widget.type";
import { dashboardLayoutSchema } from "@/features/dashboard/validations/dashboard-layout.validation";
import { getAuthorized, sendAuthorized } from "@/lib/authorized-request";

const LAYOUT_PATH = "/users/me/dashboard-layout";

export async function getWidgets(): Promise<Widget[]> {
  const { widgets } = await getAuthorized(LAYOUT_PATH, dashboardLayoutSchema);
  return widgets;
}

export async function saveWidgets(widgets: Widget[]): Promise<void> {
  await sendAuthorized("put", LAYOUT_PATH, { widgets });
}
