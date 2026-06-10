import {
  NextRequest,
} from "next/server";

import {
  connectDB,
} from "@/lib/mongodb";

import {
  PromptService,
} from "@/services/prompt.service";

import {
  GroqService,
} from "@/services/ai/groq.service";

const promptService =
  new PromptService();

const groqService =
  new GroqService();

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
  await connectDB();

  const { id } =
    await params;

  const body =
    await request.json();

  const prompt =
    await promptService.getPromptById(
      id
    );

  const finalPrompt =
    promptService.injectVariables(
      prompt.content,
      body.variables
    );

  const stream =
    await groqService.streamResponse(
      finalPrompt
    );

  const encoder =
    new TextEncoder();

  return new Response(
    new ReadableStream({
      async start(
        controller
      ) {
        for await (
          const chunk of stream
        ) {
          const text =
            chunk
              .choices?.[0]
              ?.delta
              ?.content ||
            "";

          controller.enqueue(
            encoder.encode(
              text
            )
          );
        }

        controller.close();
      },
    }),
    {
      headers: {
        "Content-Type":
          "text/plain; charset=utf-8",
      },
    }
  );
}