import { ExecutionContext } from "../executor/executionContext";

export async function handleFormNode(node: any, ctx: ExecutionContext): Promise<void> {
  const formId = node.data?.formId;
  if (!formId) {
    ctx.addLog("Form node skipped: no formId configured");
    return;
  }

  ctx.setVariable("formId", formId);

  const vars = ctx.variables;
  const formKeys = Object.keys(vars).filter(
    (k) => !k.startsWith("__") && k !== "formId" && k !== "workflowName" && k !== "workflowDescription" && k !== "uploadedFileContent" && k !== "fileContent"
  );

  if (formKeys.length > 0) {
    const summary = formKeys.map((k) => {
      const val = String(vars[k] ?? "");
      const display = val.length > 80 ? `[${val.length} chars]` : `"${val}"`;
      return `${k}=${display}`;
    }).join(", ");
    ctx.addLog(`Form inputs received: ${summary}`);
  } else {
    ctx.addLog("Form node: no input values provided");
  }
}
