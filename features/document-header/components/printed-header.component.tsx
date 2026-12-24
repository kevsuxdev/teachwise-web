import { HeaderBlock } from "@/features/document-header/components/header-block.component";
import { getDocumentHeader } from "@/features/document-header/services/document-header.service";

export async function PrintedHeader() {
  const header = await getDocumentHeader();

  if (!header.name) {
    return null;
  }

  return <HeaderBlock header={header} className="mb-6 hidden print:grid" />;
}
