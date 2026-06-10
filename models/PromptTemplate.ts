import mongoose, {
  Schema,
} from "mongoose";

const PromptTemplateSchema =
  new Schema(
    {
      name: {
        type: String,
        required: true,
      },

      content: {
        type: String,
        required: true,
      },

      variables: {
        type: [String],
        default: [],
      },

      version: {
        type: Number,
        default: 1,
      },

      isActive: {
        type: Boolean,
        default: true,
      },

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
  .PromptTemplate ||
  mongoose.model(
    "PromptTemplate",
    PromptTemplateSchema
  );