export type FieldType = "text" | "number";

export type TFieldConfig = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
};
