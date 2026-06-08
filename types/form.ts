export type FieldType =
  | "text"
  | "number"
  | "email"
  | "date"
  | "select"
  | "checkbox"
  | "radio"
  | "textarea"
  | "file";

export interface FormField {
  id: string;
  type: FieldType;
  label: string;
  required: boolean;
  placeholder?: string;
  options?: string[];
}
export interface Form {
  _id?: string;

  name: string;

  description?: string;

  fields: FormField[];

  userId?: string;

  createdAt?: Date;

  updatedAt?: Date;
}