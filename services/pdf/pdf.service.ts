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
/*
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
}*/
async generatePdf(content: string) {
  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

  const fontSize = 12;
  const lineHeight = 18;
  const margin = 50;

  // ** markdown bold ** remove karo
  const cleanContent = content.replace(/\*\*/g, '');

  // Lines banao newline se
  const paragraphs = cleanContent.split('\n');
  const allLines: string[] = [];

  let currentPage = pdfDoc.addPage();
  const { width, height } = currentPage.getSize();
  const maxWidth = width - margin * 2;

  // Har paragraph ko wrap karo
  for (const paragraph of paragraphs) {
    if (paragraph.trim() === '') {
      allLines.push(''); // empty line
      continue;
    }

    const words = paragraph.split(' ');
    let currentLine = '';

    for (const word of words) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      const textWidth = font.widthOfTextAtSize(testLine, fontSize);

      if (textWidth > maxWidth && currentLine) {
        allLines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) allLines.push(currentLine);
  }

  // Lines draw karo
  let y = height - margin;

  for (const line of allLines) {
    if (y < margin) {
      currentPage = pdfDoc.addPage();
      y = currentPage.getSize().height - margin;
    }

    if (line !== '') {
      currentPage.drawText(line, {
        x: margin,
        y,
        size: fontSize,
        font,
      });
    }

    y -= lineHeight;
  }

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
//generate workflow pdf
async generateWorkflowPdf(
  workflowResult: any
) {
  const content =
    JSON.stringify(
      workflowResult,
      null,
      2
    );

  return await this.generatePdf(
    content
  );
}
}
