import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";

import { WorkflowExecutionService } from "@/services/workflow/workflowExecution.service";

import { WorkflowEngine } from "@/engine/workflow.engine";
import { WorkflowService } from "@/services/workflow/workflow.service";

const workflowService = new WorkflowService();

const executionService = new WorkflowExecutionService();

const workflowEngine = new WorkflowEngine();

export async function POST(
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
        },
        {
          status: 401,
        },
      );
    }

    await connectDB();

    const { id } = await params;

    const workflow = await workflowService.getWorkflow(id);

    if (!workflow) {
      return NextResponse.json(
        {
          success: false,
        },
        {
          status: 404,
        },
      );
    }

    const execution = await executionService.createExecution({
      workflowId: workflow._id,

      userId: session.user.id,

      status: "running",
    });
    //execution log
    await executionService.addLog(
      execution._id.toString(),
      "Workflow execution started",
    );
    await executionService.addLog(
      execution._id.toString(),
      "Executing workflow engine",
    );
    const result = await workflowEngine.execute(workflow);

    const updatedExecution = await executionService.updateExecution(
      execution._id.toString(),
      {
        status: "success",

        result: result.result,

        completedAt: new Date(),
      },
    );
    //after success logs
    await executionService.addLog(
      execution._id.toString(),
      "Workflow execution completed successfully",
    );
    const finalExecution =
  await executionService.getExecutionById(
    execution._id.toString()
  );

    return NextResponse.json({
      success: true,
      data: finalExecution,
    });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      {
        status: 500,
      },
    );
  }
}
