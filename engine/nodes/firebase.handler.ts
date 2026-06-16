import { ExecutionContext } from "../executor/executionContext";

export async function handleWebhookNode(
  node: any,
  ctx: ExecutionContext
): Promise<void> {
  const url = node.data?.url;
  if (!url) throw new Error("Webhook node missing URL");

  const method = node.data?.method || "POST";
  ctx.addLog(`Calling webhook ${method} ${url}`);

  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: method !== "GET" ? JSON.stringify(ctx.variables) : undefined,
  });

  ctx.setVariable("webhookStatus", res.status);
  ctx.addLog(`Webhook responded: ${res.status}`);
}
