import mongoose, { Schema } from "mongoose";

const PromptTemplateSchema = new Schema(
  {
    name: String,

    content: String,

    variables: [String], // ["{{name}}", "{{skills}}"]

    version: { type: Number, default: 1 },

    userId: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.models.PromptTemplate ||
  mongoose.model("PromptTemplate", PromptTemplateSchema);