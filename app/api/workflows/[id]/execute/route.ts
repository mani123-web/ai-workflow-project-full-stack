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
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ success: false }, { status: 401 });
    }

    await connectDB();

    const { id } = await params;
    const body = await request.json().catch(() => ({}));
    const initialVars = body?.initialVars || {};

    const workflow = await workflowService.getWorkflow(id);
    if (!workflow) {
      return NextResponse.json({ success: false }, { status: 404 });
    }

    const execution = await executionService.createExecution({
      workflowId: workflow._id,
      userId: session.user.id,
      status: "running",
    });

    const execId = execution._id.toString();

    await executionService.addLog(execId, "Workflow execution started");
    await executionService.addLog(execId, "Executing workflow engine");

    try {
      const result = await workflowEngine.execute(workflow, {
        executionId: execId,
        userId: session.user.id,
        initialVars,
      });

      for (const log of result.result.logs ?? []) {
        await executionService.addLog(execId, log);
      }
      await executionService.addLog(execId, "Workflow execution completed successfully");

      await executionService.updateExecution(execId, {
        status: "success",
        result: result.result,
        completedAt: new Date(),
      });

      const finalExecution = await executionService.getExecutionById(execId);
      return NextResponse.json({ success: true, data: finalExecution });

    } catch (error: any) {
      await executionService.addLog(execId, `Error: ${error.message}`);
      await executionService.updateExecution(execId, {
        status: "failed",
        error: error.message,
        completedAt: new Date(),
      });

      const finalFailed = await executionService.getExecutionById(execId);
      return NextResponse.json({ success: false, data: finalFailed }, { status: 500 });
    }

  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
