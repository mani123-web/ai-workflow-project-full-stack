import { ExecutionContext } from "../executor/executionContext";

export async function handleEndNode(
  node: any,
  ctx: ExecutionContext
): Promise<void> {
  ctx.addLog(`Workflow completed: ${node.data?.successMessage || "Done"}`);
  ctx.setVariable("__finalMessage", node.data?.successMessage || "Workflow completed successfully");
  if (node.data?.redirectUrl) {
    ctx.setVariable("__redirectUrl", node.data.redirectUrl);
  }
}
