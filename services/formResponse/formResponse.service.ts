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

}