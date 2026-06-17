import { ExecutionContext } from "../executor/executionContext";
import { PdfService } from "@/services/pdf/pdf.service";
import { CloudinaryService } from "@/services/storage/cloudinary.service";
import { connectDB } from "@/lib/mongodb";

const pdfService = new PdfService();
const cloudinaryService = new CloudinaryService();

export async function handlePdfNode(
  node: any,
  ctx: ExecutionContext
): Promise<void> {
  ctx.addLog("Generating PDF...");
  await connectDB();

  const skipKeys = new Set(["formId", "workflowName", "workflowDescription", "pdfUrl", "pdfId", "pdfBuffer", "uploadedFileContent", "fileContent", "aiOutput"]);

  const aiOutput = ctx.getVariable("aiOutput");
  const content = aiOutput || Object.entries(ctx.variables)
    .filter(([k]) => !skipKeys.has(k) && !k.startsWith("__"))
    .map(([k, v]) => `${k}: ${v ?? ""}`)
    .join("\n");

  const pdfBuffer = await pdfService.generatePdf(content);
  const fileName = `${node.data?.pdfName || "workflow-output"}-${Date.now()}.pdf`;

  const uploadToCloudinary = node.data?.uploadToCloudinary !== "false";

  if (uploadToCloudinary) {
    const uploadResult: any = await cloudinaryService.uploadPdf(pdfBuffer, fileName);
    const saved = await pdfService.savePdf({
      fileName,
      cloudinaryUrl: uploadResult.secure_url,
      cloudinaryPublicId: uploadResult.public_id,
      sourceType: "workflow",
      sourceId: ctx.executionId,
      userId: ctx.userId,
    });
    ctx.setVariable("pdfUrl", uploadResult.secure_url);
    ctx.setVariable("pdfId", saved._id.toString());
    ctx.addLog(`PDF uploaded: ${uploadResult.secure_url}`);
  } else {
    ctx.setVariable("pdfBuffer", pdfBuffer.toString("base64"));
    ctx.addLog("PDF generated (not uploaded)");
  }
}
