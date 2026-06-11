import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";

import { FormResponseService } from "@/services/formResponse/formResponse.service";
import { PdfService } from "@/services/pdf/pdf.service";
import { CloudinaryService } from "@/services/storage/cloudinary.service";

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
      responseId: string;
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

    const {
      responseId,
    } = await params;

    const response =
      await FormResponseService.getResponseById(
        responseId
      );

    if (!response) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Response not found",
        },
        {
          status: 404,
        }
      );
    }

    const pdfBuffer =
      await pdfService.generateFormPdf(
        response.responses
      );

    const uploadResult: any =
      await cloudinaryService.uploadPdf(
        pdfBuffer,
        `form-response-${responseId}.pdf`
      );

    const pdf =
      await pdfService.savePdf(
        {
          fileName:
            `form-response-${responseId}.pdf`,

          cloudinaryUrl:
            uploadResult.secure_url,

          cloudinaryPublicId:
            uploadResult.public_id,

          sourceType:
            "form",

          sourceId:
            response._id.toString(),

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