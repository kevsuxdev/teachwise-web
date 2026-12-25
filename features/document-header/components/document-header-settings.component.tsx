import { DocumentHeaderForm } from "@/features/document-header/components/document-header-form.component";
import { getDocumentHeader } from "@/features/document-header/services/document-header.service";

export async function DocumentHeaderSettings() {
  return <DocumentHeaderForm header={await getDocumentHeader()} />;
}
