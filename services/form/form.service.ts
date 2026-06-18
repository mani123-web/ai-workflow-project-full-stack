import {
  createFormSchema,
} from "@/schemas/form.schema";

import { FormRepository }
  from "@/repositories/form.repository";

export class FormService {
  static async createForm(
    data: unknown,
    userId: string
  ) {
    const validatedData =
      createFormSchema.parse(
        data
      );

    return FormRepository.create({
      ...validatedData,
      userId,
    });
  }

  static async getForms(
    userId: string
  ) {
    return FormRepository.findAll(
      userId
    );
  }

  static async getAllForms() {
    return FormRepository.findAllPublic();
  }

  static async getFormById(
    id: string
  ) {
    return FormRepository.findById(
      id
    );
  }

  static async updateForm(
    id: string,
    data: unknown
  ) {
    const validatedData =
      createFormSchema.parse(
        data
      );

    return FormRepository.update(
      id,
      validatedData
    );
  }

  static async deleteForm(
    id: string
  ) {
    return FormRepository.delete(
      id
    );
  }

  static async deleteForms(
    ids: string[],
    userId: string
  ) {
    return FormRepository.deleteMany(
      ids,
      userId
    );
  }
}