import { HeaderBlock } from "@/features/document-header/components/header-block.component";
import { getDocumentHeader } from "@/features/document-header/services/document-header.service";

export async function PrintedHeader() {
  const header = await getDocumentHeader();

  if (!header.name && !header.headerImage) {
    return null;
  }

  return (
    <div className="mb-6 hidden print:block">
      <HeaderBlock header={header} />
    </div>
  );
}
