import mongoose, {
  Schema,
} from "mongoose";

const PromptHistorySchema =
  new Schema(
    {
      promptId: {
        type: String,
        ref: "PromptTemplate",
      },

      promptName: String,

      variables: {
        type: Object,
        default: {},
      },

      finalPrompt: String,

      response: String,

      userId: {
        type: String,
        ref: "User",
      },
    },
    {
      timestamps: true,
    }
  );

export default mongoose.models
  .PromptHistory ||
  mongoose.model(
    "PromptHistory",
    PromptHistorySchema
  );