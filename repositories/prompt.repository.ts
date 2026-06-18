import PromptTemplate from "@/models/PromptTemplate";

export class PromptRepository {

  async create(data: any) {
    return await PromptTemplate.create(
      data
    );
  }

  async findById(id: string) {
    return await PromptTemplate.findById(
      id
    );
  }

  async findByUserId(
    userId: string
  ) {
    return await PromptTemplate.find({
      userId,
      isActive: true,
    }).sort({
      createdAt: -1,
    });
  }
  async findAll() {
  return await PromptTemplate.find()
    .sort({
      createdAt: -1,
    });
}

  async update(
    id: string,
    data: any
  ) {
    return await PromptTemplate.findByIdAndUpdate(
      id,
      data,
      {
        new: true,
      }
    );
  }

  async delete(id: string) {
    return await PromptTemplate.findByIdAndDelete(
      id
    );
  }

  async deleteMany(ids: string[], userId: string) {
    return await PromptTemplate.deleteMany({
      _id: { $in: ids },
      userId,
    });
  }
}