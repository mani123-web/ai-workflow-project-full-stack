export class WorkflowEngine {

  async execute(
    workflow: any
  ) {
     
    return {
      success: true,

      result: {
        workflowId:
          workflow._id,

        workflowName:
          workflow.name,

        executedAt:
          new Date(),
      },
    };
  }
}