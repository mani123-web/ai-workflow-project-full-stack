import { z } from "zod";

export const createWorkflowSchema =
  z.object({
    name: z
      .string()
      .min(3)
      .max(100),

    description: z
      .string()
      .optional(),

    type: z.enum([
      "form",
      "ai",
      "hybrid",
    ]),

    nodes: z.array(z.any())
      .default([]),

    edges: z.array(z.any())
      .default([]),
  });

export const updateWorkflowSchema =
  createWorkflowSchema.partial();

export type CreateWorkflowInput =
  z.infer<
    typeof createWorkflowSchema
  >;

export type UpdateWorkflowInput =
  z.infer<
    typeof updateWorkflowSchema
  >;