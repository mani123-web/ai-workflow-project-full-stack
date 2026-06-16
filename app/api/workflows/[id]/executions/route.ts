import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { WorkflowExecutionService } from "@/services/workflow/workflowExecution.service";

const executionService = new WorkflowExecutionService();

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ success: false }, { status: 401 });
    }

    await connectDB();
    const { id } = await params;
    const executions = await executionService.getWorkflowExecutions(id);

    return NextResponse.json({ success: true, data: executions });
  } catch {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
