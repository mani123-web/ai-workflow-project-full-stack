import PromptHistory from "@/models/PromptHistory";

export class PromptHistoryRepository {

  async create(
    data: any
  ) {
    return await PromptHistory.create(
      data
    );
  }

  async findByUserId(
    userId: string
  ) {
    return await PromptHistory.find({
      userId,
    }).sort({
      createdAt: -1,
    });
  }
  async findById(
  id: string
) {
  return await PromptHistory.findById(
    id
  );
}
}