import { ExecutionContext } from "./executionContext";
import { handleStartNode } from "../nodes/start.handler";
import { handleEndNode } from "../nodes/end.handler";
import { handleAINode } from "../nodes/ai.handler";
import { handlePdfNode } from "../nodes/pdf.handler";
import { handleEmailNode } from "../nodes/email.handler";
import { handleFormNode } from "../nodes/form.handler";
import { handleWebhookNode } from "../nodes/firebase.handler";
import { handleConditionNode } from "../nodes/condition.handler";
import { handleFileUploadNode } from "../nodes/fileupload.handler";

// Returns boolean only for condition nodes (true = follow source handle "true", false = "false")
export async function executeNode(
  node: any,
  ctx: ExecutionContext
): Promise<boolean | void> {
  ctx.addLog(`Executing node: ${node.type} (${node.id})`);

  switch (node.type) {
    case "start":
      return handleStartNode(node, ctx);

    case "formInput":
      return handleFormNode(node, ctx);

    case "fileUpload":
      return handleFileUploadNode(node, ctx);

    case "prompt":
      return handleAINode(node, ctx);

    case "generatePDF":
      return handlePdfNode(node, ctx);

    case "email":
      return handleEmailNode(node, ctx);

    case "webhook":
      return handleWebhookNode(node, ctx);

    case "condition":
      return handleConditionNode(node, ctx);

    case "end":
      return handleEndNode(node, ctx);

    default:
      ctx.addLog(`Node type "${node.type}" skipped (no handler)`);
  }
}
