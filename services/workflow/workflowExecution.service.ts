import { WorkflowExecutionRepository } from "@/repositories/workflowExecution.repository";


export class WorkflowExecutionService {
  private repository =
    new WorkflowExecutionRepository();

  async getExecutionById(
    id: string
  ) {
    return await this.repository.findById(
      id
    );
  }
}