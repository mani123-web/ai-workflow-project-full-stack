import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";

import { PromptHistoryService } from "@/services/prompt-history.service";
import { PdfService } from "@/services/pdf/pdf.service";
import { CloudinaryService } from "@/services/storage/cloudinary.service";

const historyService =
  new PromptHistoryService();

const pdfService =
  new PdfService();

const cloudinaryService =
  new CloudinaryService();

export async function POST(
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
    const session =
      await getServerSession(
        authOptions
      );

    if (
      !session?.user?.id
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    await connectDB();

    const { id } =
      await params;

    const history =
      await historyService.getHistoryById(
        id
      );

    if (!history) {
      return NextResponse.json(
        {
          success: false,
          message:
            "History not found",
        },
        {
          status: 404,
        }
      );
    }

    const pdfBuffer =
      await pdfService.generatePdf(
        history.response
      );

    const uploadResult: any =
      await cloudinaryService.uploadPdf(
        pdfBuffer,
        `ai-output-${id}.pdf`
      );

    const pdf =
      await pdfService.savePdf(
        {
          fileName:
            `ai-output-${id}.pdf`,

          cloudinaryUrl:
            uploadResult.secure_url,

          cloudinaryPublicId:
            uploadResult.public_id,

          sourceType:
            "ai",

          sourceId:
            history._id.toString(),

          userId:
            session.user.id,
        }
      );

    return NextResponse.json({
      success: true,
      data: pdf,
    });

  } catch (
    error
  ) {
    console.error(
      error
    );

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