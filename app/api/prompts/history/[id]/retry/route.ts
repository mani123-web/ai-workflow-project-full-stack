import {
  NextResponse,
} from "next/server";

import {
  connectDB,
} from "@/lib/mongodb";

import {
  PromptHistoryService,
} from "@/services/prompt-history.service";

import {
  GroqService,
} from "@/services/ai/groq.service";

const historyService =
  new PromptHistoryService();

const groqService =
  new GroqService();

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
        },
        {
          status: 404,
        }
      );
    }

    const response =
      await groqService.generateResponse(
        history.finalPrompt
      );

    history.response =
      response;

    history.retryCount +=
      1;

    history.status =
      "success";

    await history.save();

    return NextResponse.json({
      success: true,
      data: history,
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