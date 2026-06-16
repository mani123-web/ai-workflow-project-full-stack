import { ExecutionContext } from "../executor/executionContext";

export async function handleFileUploadNode(
  node: any,
  ctx: ExecutionContext
): Promise<void> {
  const allowedTypes = node.data?.allowedTypes || "any";
  const maxSize = node.data?.maxSize || "unlimited";
  const required = node.data?.required !== "false";

  ctx.addLog(
    `FileUpload node: allowedTypes=${allowedTypes}, maxSize=${maxSize}MB, required=${required}`
  );

  // Check if a file was already uploaded and stored in context from a previous step
  const existingFile = ctx.getVariable("uploadedFileUrl");
  if (existingFile) {
    ctx.addLog(`FileUpload: using existing file → ${existingFile}`);
    ctx.setVariable("fileUploadConfigured", true);
    return;
  }

  if (required) {
    ctx.addLog(
      "FileUpload: no file in context — marking as skipped (file upload nodes require a file to be uploaded via the form/UI trigger)"
    );
  }

  ctx.setVariable("fileUploadConfig", {
    allowedTypes,
    maxSize,
    required,
  });
  ctx.setVariable("fileUploadConfigured", true);
}
