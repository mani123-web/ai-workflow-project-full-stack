import { NextResponse }
from "next/server";

import { FormResponseService }
from "@/services/formResponse/formResponse.service";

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

  const responses =
    await FormResponseService.getResponses(
      id
    );

  return NextResponse.json({
    success: true,
    data: responses,
  });
}