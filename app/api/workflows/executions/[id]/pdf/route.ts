import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";

import { WorkflowExecutionService }
from "@/services/workflow/workflowExecution.service";

import { PdfService }
from "@/services/pdf/pdf.service";

import { CloudinaryService }
from "@/services/storage/cloudinary.service";

const workflowService =
  new WorkflowExecutionService();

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
        },
        {
          status: 401,
        }
      );
    }

    await connectDB();

    const { id } =
      await params;

    const execution =
      await workflowService.getExecutionById(
        id
      );

    if (
      !execution
    ) {
      return NextResponse.json(
        {
          success: false,
        },
        {
          status: 404,
        }
      );
    }

    const pdfBuffer =
      await pdfService.generateWorkflowPdf(
        execution.result
      );

    const uploadResult: any =
      await cloudinaryService.uploadPdf(
        pdfBuffer,
        `workflow-${id}.pdf`
      );

    const pdf =
      await pdfService.savePdf(
        {
          fileName:
            `workflow-${id}.pdf`,

          cloudinaryUrl:
            uploadResult.secure_url,

          cloudinaryPublicId:
            uploadResult.public_id,

          sourceType:
            "workflow",

          sourceId:
            execution._id.toString(),

          userId:
            session.user.id,
        }
      );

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