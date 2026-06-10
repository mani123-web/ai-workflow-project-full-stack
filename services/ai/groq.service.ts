import Groq from "groq-sdk";

export class GroqService {
  private groq: Groq;

  constructor() {
    this.groq = new Groq({
      apiKey:
        process.env
          .GROQ_API_KEY,
    });
  }

  async generateResponse(
    prompt: string
  ) {
    try {
      const response =
        await this.groq.chat.completions.create(
          {
            model:
              "llama-3.3-70b-versatile",

            messages: [
              {
                role: "user",
                content:
                  prompt,
              },
            ],

            temperature:
              0.7,
               max_tokens: 1024,
          }
        );

      return response
        .choices?.[0]
        ?.message
        ?.content;
    } catch (
      error
    ) {
      console.error(
        "GROQ Error:",
        error
      );

      throw new Error(
        "Failed to generate AI response"
      );
    }
  }
  async streamResponse(
  prompt: string
) {
  return await this.groq.chat.completions.create(
    {
      model:
        "llama-3.3-70b-versatile",

      messages: [
        {
          role: "user",
          content:
            prompt,
        },
      ],

      temperature:
        0.7,

      max_tokens:
        1024,

      stream: true,
    }
  );
}
}