import UploadedFile from "@/models/UploadedFile";

export class FileRepository {
  async create(data: any) {
    return UploadedFile.create(data);
  }

  async findById(id: string) {
    return UploadedFile.findById(id);
  }

  async findByUserId(userId: string) {
    return UploadedFile.find({
      userId,
    }).sort({
      createdAt: -1,
    });
  }

  async delete(id: string) {
    return UploadedFile.findByIdAndDelete(
      id
    );
  }
}