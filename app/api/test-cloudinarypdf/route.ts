import { NextResponse } from "next/server";
import { PdfService } from "@/services/pdf/pdf.service";
import { CloudinaryService } from "@/services/storage/cloudinary.service";

export async function GET() {
  const pdfService = new PdfService();
  const cloudinaryService = new CloudinaryService();

  // Step 1: Buffer banao
  const pdfBuffer = await pdfService.generatePdf("Hello PDF");

  // Step 2: Cloudinary upload karo
  const result = await cloudinaryService.uploadPdf(pdfBuffer, "test.pdf");

  console.log(result);

  return NextResponse.json(result);
}