import { PdfRepository } from "@/repositories/pdf.repository";
import { PDFDocument, StandardFonts } from "pdf-lib";
export class PdfService {
  private repository = new PdfRepository();

  async createPdf(data: any) {
    return await this.repository.create(data);
  }

  async getPdfById(id: string) {
    return await this.repository.findById(id);
  }

  async getUserPdfs(userId: string) {
    return await this.repository.findByUserId(userId);
  }

  async deletePdf(id: string) {
    return await this.repository.delete(id);
  }

  async generatePdf(content: string) {
    const pdfDoc = await PDFDocument.create();

    const page = pdfDoc.addPage();

    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

    page.drawText(content, {
      x: 50,
      y: 750,
      size: 12,
      font,
    });

    const pdfBytes = await pdfDoc.save();

    return Buffer.from(pdfBytes);
  }
  async savePdf(
  data: {
    fileName: string;
    cloudinaryUrl: string;
    cloudinaryPublicId: string;
    sourceType:
      | "form"
      | "ai"
      | "workflow";
    sourceId?: string;
    userId: string;
  }
) {
  return await this.repository.create(
    data
  );
}
async generateFormPdf(
  responses: Record<
    string,
    any
  >
) {
  let content = "";

  Object.entries(
    responses
  ).forEach(
    ([key, value]) => {
      content += `${key}: ${value}\n\n`;
    }
  );

  return await this.generatePdf(
    content
  );
}
}
