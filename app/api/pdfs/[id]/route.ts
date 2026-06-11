import { NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";

import { PdfService } from "@/services/pdf/pdf.service";

const pdfService =
  new PdfService();

export async function GET(
  request: Request,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  }
) {
  try {
    await connectDB();

    const { id } =
      await params;

    const pdf =
      await pdfService.getPdfById(
        id
      );

    if (!pdf) {
      return NextResponse.json(
        {
          success: false,
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      data: pdf,
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}