import { ExecutionContext } from "../executor/executionContext";
import { GroqService } from "@/services/ai/groq.service";
import { PromptService } from "@/services/prompt.service";
import { connectDB } from "@/lib/mongodb";

const groq = new GroqService();
const promptService = new PromptService();

const INTERNAL_KEYS = new Set([
  "formId", "workflowName", "workflowDescription",
  "aiOutput", "pdfUrl", "pdfId", "pdfBuffer",
  "emailSent", "emailMessageId", "webhookStatus",
  "fileUploadConfigured", "fileUploadConfig", "uploadedFileContent",
  "__conditionResult", "__finalMessage", "__redirectUrl",
]);

export async function handleAINode(node: any, ctx: ExecutionContext): Promise<void> {
  const promptId = node.data?.promptId;
  if (!promptId) throw new Error("Prompt node missing promptId");

  await connectDB();
  const template = await promptService.getPromptById(promptId);
  if (!template) throw new Error(`Prompt ${promptId} not found`);

  ctx.addLog(`Running AI prompt: ${template.name}`);

  let filledPrompt = promptService.injectVariables(template.content, ctx.variables);
  const hasVariables = /{{.*?}}/.test(template.content);

  const allEntries = Object.entries(ctx.variables)
    .filter(([k, v]) => !INTERNAL_KEYS.has(k) && v !== "" && v !== undefined && v !== null);

  const fileFields = allEntries.filter(([, v]) => String(v).length > 300);
  const regularFields = allEntries.filter(([, v]) => String(v).length <= 300);

  if (!hasVariables && regularFields.length > 0) {
    filledPrompt += `\n\nForm Data:\n${regularFields.map(([k, v]) => `${k}: ${v}`).join("\n")}`;
  }

  if (fileFields.length > 0) {
    const fileSection = fileFields
      .map(([k, v]) => `\n\n${k} (file content):\n${String(v).slice(0, 8000)}`)
      .join("");
    filledPrompt += fileSection;
    ctx.addLog(`Appended ${fileFields.length} file(s) to prompt`);
  }

  if (!hasVariables && regularFields.length > 0) {
    ctx.addLog(`Injected ${regularFields.length} form field(s) into prompt`);
  }

  ctx.addLog("Sending prompt to AI...");
  const aiOutput = await groq.generateResponse(filledPrompt);
  ctx.setVariable("aiOutput", aiOutput);
  ctx.addLog(`AI response received (${aiOutput?.length ?? 0} chars)`);
}
