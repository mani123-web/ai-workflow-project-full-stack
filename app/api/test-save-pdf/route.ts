import { NextResponse } from "next/server";
import { PdfService } from "@/services/pdf/pdf.service";
import { CloudinaryService } from "@/services/storage/cloudinary.service";
import { connectDB } from "@/lib/mongodb"; 
export async function GET() {
  await connectDB();// ← ye add karo

  const pdfService = new PdfService();
  const cloudinaryService = new CloudinaryService();

  const pdfBuffer = await pdfService.generatePdf("Hello PDF");
  const result = await cloudinaryService.uploadPdf(pdfBuffer, "test.pdf") as any;

  const saved = await pdfService.savePdf({
    fileName: "test.pdf",
    cloudinaryUrl: result.secure_url,
    cloudinaryPublicId: result.public_id,
    sourceType: "ai",
    userId: "test-user-123",
  });

  return NextResponse.json(saved);
}