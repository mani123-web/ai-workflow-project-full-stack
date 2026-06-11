import { FormResponseRepository }
from "@/repositories/formResponse.repository";

export class FormResponseService {

  static async submit(
    data: any
  ) {
    return FormResponseRepository.create(
      data
    );
  }
static async getResponses(
  formId: string
) {
  return FormResponseRepository.getByFormId(
    formId
  );
}
static async getResponseById(
  id: string
) {
  return FormResponseRepository.getById(
    id
  );
}
}