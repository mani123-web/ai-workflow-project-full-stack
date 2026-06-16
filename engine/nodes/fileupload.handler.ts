import { ExecutionContext } from "../executor/executionContext";

export async function handleFileUploadNode(
  node: any,
  ctx: ExecutionContext
): Promise<void> {
  const allowedTypes = node.data?.allowedTypes || "any";
  const maxSize = node.data?.maxSize || "unlimited";

  const fileContent = ctx.getVariable("uploadedFileContent");

  if (!fileContent) {
    throw new Error("FileUpload node: no file was uploaded. Please upload a file before running the workflow.");
  }

  ctx.addLog(`FileUpload node: file received (${String(fileContent).length} chars), allowedTypes=${allowedTypes}, maxSize=${maxSize}MB`);
  ctx.setVariable("fileContent", fileContent);
  ctx.setVariable("fileUploadConfigured", true);
}
