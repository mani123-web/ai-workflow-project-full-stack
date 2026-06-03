import mongoose, { Schema } from "mongoose";

const WorkflowSchema = new Schema(
  {
    name: String,

    type: {
      type: String,
      enum: ["form", "ai", "hybrid"],
      required: true,
    },

    nodes: {
      type: [Schema.Types.Mixed],
      default: [],
    },

    edges: {
      type: [Schema.Types.Mixed],
      default: [],
    },
    description: {
      type: String,
      default: "",
    },

    userId: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

export default mongoose.models.Workflow ||
  mongoose.model("Workflow", WorkflowSchema);
