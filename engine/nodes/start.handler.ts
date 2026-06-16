import { ExecutionContext } from "../executor/executionContext";

export async function handleStartNode(
  node: any,
  ctx: ExecutionContext
): Promise<void> {
  ctx.addLog(`Start node: ${node.data?.workflowName || "Unnamed Workflow"}`);
  if (node.data?.workflowName) {
    ctx.setVariable("workflowName", node.data.workflowName);
  }
  if (node.data?.description) {
    ctx.setVariable("workflowDescription", node.data.description);
  }
}
