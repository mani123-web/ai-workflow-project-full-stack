import mongoose, { Schema } from "mongoose";

const PromptHistorySchema = new Schema(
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
    retryCount: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      enum: ["success", "failed"],
      default: "success",
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.models.PromptHistory ||
  mongoose.model("PromptHistory", PromptHistorySchema);
