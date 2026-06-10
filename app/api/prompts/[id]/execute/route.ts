import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { PromptService } from "@/services/prompt.service";
import { GroqService } from "@/services/ai/groq.service";
import { PromptHistoryService } from "@/services/prompt-history.service";
const promptService =
  new PromptService();

const groqService =
  new GroqService();
const promptHistoryService = new PromptHistoryService();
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
    await connectDB();

    const { id } =
      await params;

    const body =
      await request.json();

    const prompt =
      await promptService.getPromptById(
        id
      );

    if (!prompt) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Prompt not found",
        },
        {
          status: 404,
        }
      );
    }

    const finalPrompt =
      promptService.injectVariables(
        prompt.content,
        body.variables
      );

    const aiResponse =
      await groqService.generateResponse(
        finalPrompt
      );
await promptHistoryService.createHistory(
  {
    promptId:
      prompt._id.toString(),

    promptName:
      prompt.name,

    variables:
      body.variables,

    finalPrompt,

    response:
      aiResponse,

    userId:
      prompt.userId,
  }
);
    return NextResponse.json({
      success: true,

      prompt:
        finalPrompt,

      response:
        aiResponse,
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
        message:
          "Execution failed",
      },
      {
        status: 500,
      }
    );
  }
}