import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { WorkflowService } from "@/services/workflow/workflow.service";
import { updateWorkflowSchema } from "@/schemas/workflow.schema";
const workflowService = new WorkflowService();
export async function GET(
  request: Request,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  },
) {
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
        },
      );
    }

    await connectDB();

    const { id } = await params;

    const workflow = await workflowService.getWorkflowByUser(
      id,
      session.user.id,
    );

    if (!workflow) {
      return NextResponse.json(
        {
          success: false,
          message: "Workflow not found",
        },
        {
          status: 404,
        },
      );
    }

    return NextResponse.json({
      success: true,
      data: workflow,
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch workflow",
      },
      {
        status: 500,
      },
    );
  }
}
export async function PUT(
  request: Request,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  },
) {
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
        },
      );
    }

    await connectDB();

    const { id } = await params;

    const existing = await workflowService.getWorkflowByUser(
      id,
      session.user.id,
    );

    if (!existing) {
      return NextResponse.json(
        {
          success: false,
          message: "Workflow not found",
        },
        {
          status: 404,
        },
      );
    }

    const body = await request.json();

    const validated = updateWorkflowSchema.parse(body);

    const updated = await workflowService.updateWorkflow(id, validated);

    return NextResponse.json({
      success: true,
      data: updated,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error?.message || "Failed to update workflow",
      },
      {
        status: 500,
      },
    );
  }
}

export async function DELETE(
  request: Request,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  },
) {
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
        },
      );
    }

    await connectDB();

    const { id } = await params;

    const existing = await workflowService.getWorkflowByUser(
      id,
      session.user.id,
    );

    if (!existing) {
      return NextResponse.json(
        {
          success: false,
          message: "Workflow not found",
        },
        {
          status: 404,
        },
      );
    }

    await workflowService.deleteWorkflow(id);

    return NextResponse.json({
      success: true,
      message: "Workflow deleted successfully",
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete workflow",
      },
      {
        status: 500,
      },
    );
  }
}
//api for thunderclient testing --------     //
/*
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { WorkflowService } from "@/services/workflow/workflow.service";
import { updateWorkflowSchema } from "@/schemas/workflow.schema";

const workflowService = new WorkflowService();

export async function GET(
  request: Request,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  },
) {
  try {
    const session = await getServerSession(authOptions);

    // DEV TESTING ONLY
    const userId = session?.user?.id || "6a1ecdd1bce927d2069eedff";

    await connectDB();

    const { id } = await params;

    const workflow = await workflowService.getWorkflowByUser(
      id,
      userId,
    );

    if (!workflow) {
      return NextResponse.json(
        {
          success: false,
          message: "Workflow not found",
        },
        {
          status: 404,
        },
      );
    }

    return NextResponse.json({
      success: true,
      data: workflow,
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch workflow",
      },
      {
        status: 500,
      },
    );
  }
}

export async function PUT(
  request: Request,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  },
) {
  try {
    const session = await getServerSession(authOptions);

    // DEV TESTING ONLY
    const userId = session?.user?.id || "6a1ecdd1bce927d2069eedff";

    await connectDB();

    const { id } = await params;

    const existing = await workflowService.getWorkflowByUser(
      id,
      userId,
    );

    if (!existing) {
      return NextResponse.json(
        {
          success: false,
          message: "Workflow not found",
        },
        {
          status: 404,
        },
      );
    }

    const body = await request.json();

    const validated = updateWorkflowSchema.parse(body);

    const updated = await workflowService.updateWorkflow(id, validated);

    return NextResponse.json({
      success: true,
      data: updated,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error?.message || "Failed to update workflow",
      },
      {
        status: 500,
      },
    );
  }
}

export async function DELETE(
  request: Request,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  },
) {
  try {
    const session = await getServerSession(authOptions);

    // DEV TESTING ONLY
    const userId = session?.user?.id || "6a1ecdd1bce927d2069eedff";

    await connectDB();

    const { id } = await params;

    const existing = await workflowService.getWorkflowByUser(
      id,
      userId,
    );

    if (!existing) {
      return NextResponse.json(
        {
          success: false,
          message: "Workflow not found",
        },
        {
          status: 404,
        },
      );
    }

    await workflowService.deleteWorkflow(id);

    return NextResponse.json({
      success: true,
      message: "Workflow deleted successfully",
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete workflow",
      },
      {
        status: 500,
      },
    );
  }
}
  */