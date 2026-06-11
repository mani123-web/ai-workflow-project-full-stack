import WorkflowExecution
from "@/models/WorkflowExecution";

export class WorkflowExecutionRepository {
  async findById(
    id: string
  ) {
    return await WorkflowExecution.findById(
      id
    );
  }
}