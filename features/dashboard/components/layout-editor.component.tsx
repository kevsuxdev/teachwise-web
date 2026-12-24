import { LayoutForm } from "@/features/dashboard/components/layout-form.component";
import { getWidgets } from "@/features/dashboard/services/dashboard-layout.service";

export async function LayoutEditor() {
  return <LayoutForm savedWidgets={await getWidgets()} />;
}
