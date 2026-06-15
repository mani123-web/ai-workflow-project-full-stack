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
      {
        new: true,
      }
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
}