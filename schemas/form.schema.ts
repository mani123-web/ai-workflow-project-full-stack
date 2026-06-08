import { z } from "zod";
export const formFieldSchema = z.object({
  type: z.string(),
  label: z.string().min(1),
  placeholder: z.string().optional(),
  required: z.boolean(),
  options: z.array(z.string()).optional(),
});
export const createFormSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  fields: z.array(formFieldSchema),
});
export type CreateFormInput = z.infer<typeof createFormSchema>;
