import { FileField } from "@/components/ui/file-field.component";
import { FILE_EXTENSIONS } from "@/features/resources/types/resource.type";

type UploadFileFieldProps = { maxFiles: number; errors?: string[] };

export function UploadFileField({ maxFiles, errors }: UploadFileFieldProps) {
  return (
    <FileField
      label={maxFiles > 1 ? "Files" : "File"}
      name="file"
      multiple={maxFiles > 1}
      accept={FILE_EXTENSIONS.join(",")}
      hint="PDF, Word, PowerPoint, Excel, text or image, up to 20 MB each."
      errors={errors}
    />
  );
}
