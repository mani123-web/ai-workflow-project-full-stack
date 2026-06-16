import { runWorkflow } from "./executor/workflowExecutor";

export class WorkflowEngine {
  async execute(
    workflow: any,
    options: {
      executionId: string;
      userId: string;
      initialVars?: Record<string, any>;
    }
  ) {
    const { variables, logs } = await runWorkflow(workflow, options);

    return {
      success: true,
      result: {
        workflowId: workflow._id,
        workflowName: workflow.name,
        executedAt: new Date(),
        output: variables,
        logs,
      },
    };
  }
}
