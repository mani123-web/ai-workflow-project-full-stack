export const WORKFLOW_NODES = [
  "start",
  "end",
  "condition",
  "delay",
  "webhook",

  "formSelector",
  "formInput",
  "formValidation",

  "prompt",
  "aiModel",
  "aiOutput",

  "generatePDF",
  "generateDOCX",
  "mergePDF",

  "cloudinaryStorage",
  "downloadFile",
  "deleteFile",
  "fileUpload", 

  "email",
  "notification",
  "webhookAction",
] as const;

export type WorkflowNodeType =
  (typeof WORKFLOW_NODES)[number];