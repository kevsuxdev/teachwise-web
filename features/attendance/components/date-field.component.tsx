import { TextField } from "@/components/ui/text-field.component";

type DateFieldProps = {
  latest: string;
  defaultValue?: string;
  errors?: string[];
};

export function DateField({ latest, defaultValue, errors }: DateFieldProps) {
  return (
    <TextField
      label="Date"
      name="heldOn"
      type="date"
      max={latest}
      defaultValue={defaultValue}
      errors={errors}
    />
  );
}
