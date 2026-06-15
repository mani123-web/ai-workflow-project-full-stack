import {
  WorkflowExecutionRepository,
} from "@/repositories/workflowExecution.repository";

export class WorkflowExecutionService {

  private repository =
    new WorkflowExecutionRepository();

  async createExecution(
    data: any
  ) {
    return await this.repository.create(
      data
    );
  }

  async getExecutionById(
    id: string
  ) {
    return await this.repository.findById(
      id
    );
  }

  async updateExecution(
    id: string,
    data: any
  ) {
    return await this.repository.update(
      id,
      data
    );
  }

  async getWorkflowExecutions(
    workflowId: string
  ) {
    return await this.repository.findByWorkflowId(
      workflowId
    );
  }
  //workflow execution logs
  async addLog(
  executionId: string,
  message: string
) {
  return await this.repository.addLog(
    executionId,
    message
  );
}
}