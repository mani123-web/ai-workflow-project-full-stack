import { NextRequest, NextResponse }
from "next/server";

import { FormService }
from "@/services/form/form.service";

export async function GET(
  _: Request,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  }
) {

  const { id } =
    await params;

  const form =
    await FormService.getFormById(
      id
    );

  return NextResponse.json({
    success: true,
    data: form,
  });
}
export async function PUT(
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

    const form =
      await FormService.updateForm(
        id,
        body
      );

    return NextResponse.json({
      success: true,
      data: form,
    });

  } catch (error: any) {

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
export async function DELETE(
  _: Request,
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

    await FormService.deleteForm(
      id
    );

    return Response.json({
      success: true,
    });
  } catch (
    error: any
  ) {
    return Response.json(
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