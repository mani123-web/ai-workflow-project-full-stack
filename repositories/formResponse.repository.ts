import FormResponse
from "@/models/FormResponse";

export class FormResponseRepository {

  static async create(
    data: any
  ) {
    return FormResponse.create(
      data
    );
  }


static async getByFormId(
  formId: string
) {
  return FormResponse.find({
    formId,
  }).sort({
    createdAt: -1,
  });
}
static async getById(
  id: string
) {
  return FormResponse.findById(
    id
  );
}
}