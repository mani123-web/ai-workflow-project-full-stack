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

}