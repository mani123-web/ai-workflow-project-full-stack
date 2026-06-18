import { PromptRepository } from "@/repositories/prompt.repository";

export class PromptService {
  private promptRepository =
    new PromptRepository();

  async createPrompt(
    data: any
  ) {
    return await this.promptRepository.create(
      data
    );
  }

  async getPromptById(
    id: string
  ) {
    return await this.promptRepository.findById(
      id
    );
  }

  async getUserPrompts(
    userId: string
  ) {
    return await this.promptRepository.findByUserId(
      userId
    );
  }

  async updatePrompt(
  id: string,
  data: any
) {
  const existing =
    await this.promptRepository.findById(
      id
    );

  return await this.promptRepository.update(
    id,
    {
      ...data,

      version:
        (existing?.version || 1) + 1,
    }
  );
}

  async deletePrompt(
    id: string
  ) {
    return await this.promptRepository.delete(
      id
    );
  }

  async deletePrompts(
    ids: string[],
    userId: string
  ) {
    return await this.promptRepository.deleteMany(
      ids,
      userId
    );
  }

  extractVariables(
    content: string
  ) {
    const matches =
      content.match(
        /{{(.*?)}}/g
      ) || [];

    return matches.map(
      (variable) =>
        variable
          .replace(
            "{{",
            ""
          )
          .replace(
            "}}",
            ""
          )
          .trim()
    );
  }


  //variable enjection engine

  injectVariables(
  content: string,
  values: Record<
    string,
    string
  >
) {
  let result =
    content;

  Object.entries(
    values
  ).forEach(
    ([key, value]) => {
      result =
        result.replaceAll(
          `{{${key}}}`,
          value
        );
    }
  );

  return result;
}
}