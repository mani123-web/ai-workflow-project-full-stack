import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";

import { WorkflowService } from "@/services/workflow/workflow.service";

import {
  createWorkflowSchema,
} from "@/schemas/workflow.schema";

const workflowService =
  new WorkflowService();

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

    const workflows =
      await workflowService.getWorkflows(
        session.user.id
      );

    return NextResponse.json({
      success: true,
      data: workflows,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Failed to fetch workflows",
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

    const validated =
      createWorkflowSchema.parse(
        body
      );

    const workflow =
      await workflowService.createWorkflow(
        {
          ...validated,
          userId:
            session.user.id,
        }
      );

    return NextResponse.json(
      {
        success: true,
        data: workflow,
      },
      {
        status: 201,
      }
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message:
          error?.message ||
          "Failed to create workflow",
      },
      {
        status: 500,
      }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    await connectDB();

    const body = await request.json();
    const { ids } = body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid workflow IDs",
        },
        {
          status: 400,
        }
      );
    }

    await workflowService.deleteWorkflows(ids, session.user.id);

    return NextResponse.json({
      success: true,
      message: "Workflows deleted successfully",
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error?.message || "Failed to delete workflows",
      },
      {
        status: 500,
      }
    );
  }
}



//thunderclient api testing only --------------------hardcode with id----------------
/*
 import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";

import { WorkflowService } from "@/services/workflow/workflow.service";

import {
  createWorkflowSchema,
} from "@/schemas/workflow.schema";

const workflowService =
  new WorkflowService();

export async function POST(
  request: Request
) {
  try {
    const session =
      await getServerSession(
        authOptions
      );

    // DEV TESTING ONLY
    const userId =
      session?.user?.id ||
      "6a1ecdd1bce927d2069eedff";

    await connectDB();

    const body =
      await request.json();

    const validated =
      createWorkflowSchema.parse(
        body
      );

    const workflow =
      await workflowService.createWorkflow(
        {
          ...validated,
          userId,
        }
      );

    return NextResponse.json(
      {
        success: true,
        data: workflow,
      },
      {
        status: 201,
      }
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message:
          error?.message ||
          "Failed to create workflow",
      },
      {
        status: 500,
      }
    );
  }
}

export async function GET() {
  try {
    const session =
      await getServerSession(
        authOptions
      );

    // DEV TESTING ONLY
    const userId =
      session?.user?.id ||
      "6a1ecdd1bce927d2069eedff";

    await connectDB();

    const workflows =
      await workflowService.getWorkflows(
        userId
      );

    return NextResponse.json({
      success: true,
      data: workflows,
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message:
          "Failed to fetch workflows",
      },
      {
        status: 500,
      }
    );
  }
}
  */