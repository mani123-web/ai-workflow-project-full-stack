import { WorkflowRepository } from "@/repositories/workflow.repository";

const repository = new WorkflowRepository();

export class WorkflowService {
  async createWorkflow(data: any) {
    return repository.create(data);
  }

  async getWorkflows(userId: string) {
    return repository.findAll(userId);
  }

  async getWorkflow(id: string) {
    return repository.findById(id);
  }
  async getWorkflowByUser(id: string, userId: string) {
    return repository.findByIdAndUser(id, userId);
  }
  async updateWorkflow(id: string, data: any) {
    return repository.update(id, data);
  }

  async deleteWorkflow(id: string) {
    return repository.delete(id);
  }

  async deleteWorkflows(ids: string[], userId: string) {
    return repository.deleteMany(ids, userId);
  }
}
