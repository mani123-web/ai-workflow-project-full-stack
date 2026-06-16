import { ExecutionContext } from "../executor/executionContext";
import { EmailService } from "@/services/email/email.service";

export async function handleEmailNode(
  node: any,
  ctx: ExecutionContext
): Promise<void> {
  const recipient = node.data?.recipient;
  if (!recipient) throw new Error("Email node missing recipient");

  const subject = node.data?.subject || "Workflow Result";
  const aiOutput = ctx.getVariable("aiOutput") || "";
  const pdfUrl = ctx.getVariable("pdfUrl");
  const attachPdf = node.data?.attachPdf !== "false";

  let html = `<div style="font-family:sans-serif;line-height:1.6;">
    <h2>${subject}</h2>
    <p>${aiOutput.replace(/\n/g, "<br/>")}</p>`;

  if (attachPdf && pdfUrl) {
    html += `<p><a href="${pdfUrl}">Download PDF</a></p>`;
  }

  html += `</div>`;

  ctx.addLog(`Sending email to ${recipient}...`);

  const emailService = new EmailService();
  const info = await emailService.sendEmail(recipient, subject, html);

  ctx.addLog(`Email sent to ${recipient} (messageId: ${info.messageId})`);
  ctx.setVariable("emailSent", true);
  ctx.setVariable("emailMessageId", info.messageId);
}
