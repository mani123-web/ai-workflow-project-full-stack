import { connectDB } from "@/lib/mongodb";
import Form from "@/models/Form";

export class FormRepository {
  static async create(data: any) {
    await connectDB();

    return Form.create(data);
  }

  static async findAll(userId: string) {
    await connectDB();

    return Form.find({
      userId,
    }).sort({
      createdAt: -1,
    });
  }

  static async findAllPublic() {
    await connectDB();

    return Form.find({}).sort({
      createdAt: -1,
    });
  }

  static async findById(id: string) {
    await connectDB();

    return Form.findById(id);
  }

  static async update(id: string, data: any) {
    await connectDB();

    return Form.findByIdAndUpdate(id, data, {
      returnDocument: 'after',
    });
  }

  static async delete(id: string) {
    await connectDB();

    return Form.findByIdAndDelete(id);
  }

  static async deleteMany(ids: string[], userId: string) {
    await connectDB();

    return Form.deleteMany({
      _id: { $in: ids },
      userId,
    });
  }
}
