import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { PromptService } from "@/services/prompt.service";



const promptService =
  new PromptService();

export async function GET() {
  try {
    const session =
      await getServerSession(
        authOptions
      );

    if (!session?.user?.id) {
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

    const prompts =
      await promptService.getUserPrompts(
        session.user.id
      );

    return NextResponse.json({
      success: true,
      data: prompts,
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message:
          "Failed to fetch prompts",
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(
  request: Request
) {
  try {
    const session =
      await getServerSession(
        authOptions
      );

    if (!session?.user?.id) {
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

    const body =
      await request.json();

    const variables =
      promptService.extractVariables(
        body.content
      );

    const prompt =
      await promptService.createPrompt(
        {
          ...body,
          variables,
          userId:
            session.user.id,
        }
      );

    return NextResponse.json(
      {
        success: true,
        data: prompt,
      },
      {
        status: 201,
      }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message:
          "Failed to create prompt",
      },
      {
        status: 500,
      }
    );
  }
}