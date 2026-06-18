//all database queries in one place  and organize so no other code directly talk to db
import Workflow from "@/models/Workflow";

export class WorkflowRepository {
  async create(data: any) {
    return Workflow.create(data);
  }

  async findAll(userId: string) {
    return Workflow.find({
      userId,
    }).sort({
      createdAt: -1,
    });
  }

  async findById(id: string) {
    return Workflow.findById(id);
  }

  async update(id: string, data: any) {
    return Workflow.findByIdAndUpdate(id, data, {
      returnDocument: 'after',
    });
  }
  async findByIdAndUser(id: string, userId: string) {
    return Workflow.findOne({
      _id: id,
      userId,
    });
  }

  async delete(id: string) {
    return Workflow.findByIdAndDelete(id);
  }

  async deleteMany(ids: string[], userId: string) {
    return Workflow.deleteMany({
      _id: { $in: ids },
      userId,
    });
  }
}
