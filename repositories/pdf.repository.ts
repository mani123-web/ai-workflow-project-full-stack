import PdfDocument from "@/models/PdfDocument";

export class PdfRepository {
  async create(
    data: any
  ) {
    return await PdfDocument.create(
      data
    );
  }

  async findById(
    id: string
  ) {
    return await PdfDocument.findById(
      id
    );
  }

  async findByUserId(
    userId: string
  ) {
    return await PdfDocument.find({
      userId,
    }).sort({
      createdAt: -1,
    });
  }

  async delete(
    id: string
  ) {
    return await PdfDocument.findByIdAndDelete(
      id
    );
  }
}