export const WORKFLOW_NODES = [
  "start",
  "formInput",
  "aiPrompt",
  "fileUpload",
  "pdfGenerator",
  "webhook",
  "condition",
  "email",
  "end",
] as const;

export type WorkflowNodeType =
  (typeof WORKFLOW_NODES)[number];