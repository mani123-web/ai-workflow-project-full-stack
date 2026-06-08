import {
  NextRequest,
  NextResponse,
} from "next/server";

import { FormResponseService }
from "@/services/formResponse/formResponse.service";

export async function POST(
  request: NextRequest,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  }
) {
  try {

    const { id } =
      await params;

    const body =
      await request.json();

    const response =
      await FormResponseService.submit(
        {
          formId: id,

          responses:
            body.responses,
        }
      );

    return NextResponse.json({
      success: true,
      data: response,
    });

  } catch (
    error: any
  ) {

    return NextResponse.json(
      {
        success: false,
        message:
          error.message,
      },
      {
        status: 400,
      }
    );
  }
}