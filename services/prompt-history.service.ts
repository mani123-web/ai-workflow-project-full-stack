import { PromptHistoryRepository }
from "@/repositories/prompt-history.repository";

export class PromptHistoryService {

  private repository =
    new PromptHistoryRepository();

  async createHistory(
    data: any
  ) {
    return await this.repository.create(
      data
    );
  }

  async getHistory(
    userId: string
  ) {
    return await this.repository.findByUserId(
      userId
    );
  }
  async getHistoryById(
  id: string
) {
  return await this.repository.findById(
    id
  );
}
}