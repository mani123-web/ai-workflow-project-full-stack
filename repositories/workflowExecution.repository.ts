import WorkflowExecution
from "@/models/WorkflowExecution";

export class WorkflowExecutionRepository {

  async create(
    data: any
  ) {
    return await WorkflowExecution.create(
      data
    );
  }

  async findById(
    id: string
  ) {
    return await WorkflowExecution.findById(
      id
    );
  }

  async update(
    id: string,
    data: any
  ) {
    return await WorkflowExecution.findByIdAndUpdate(
      id,
      data,
      { returnDocument: 'after' }
    );
  }

  async findByWorkflowId(
    workflowId: string
  ) {
    return await WorkflowExecution.find(
      {
        workflowId,
      }
    ).sort({
      createdAt: -1,
    });
  }
  //workflow execution logs
  async addLog(
  id: string,
  message: string
) {
  return await WorkflowExecution.findByIdAndUpdate(
    id,
    {
      $push: {
        logs: {
          message,
          timestamp:
            new Date(),
        },
      },
    },
  { returnDocument: 'after' }
  );
}
}