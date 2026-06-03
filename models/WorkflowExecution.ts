import mongoose, { Schema } from "mongoose";

const WorkflowExecutionSchema = new Schema(
  {
    workflowId: { type: Schema.Types.ObjectId, ref: "Workflow" },
    userId: { type: Schema.Types.ObjectId, ref: "User" },

    status: {
      type: String,
      enum: ["running", "success", "failed"],
      default: "running",
    },

   logs: [
  {
    message: String,
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
],

    result: { type: Object, default: null },
    error: { type: String, default: null },

   startedAt: {
  type: Date,
  default: Date.now,
},
    completedAt: Date,
  },
  { timestamps: true }
);

export default mongoose.models.WorkflowExecution ||
  mongoose.model("WorkflowExecution", WorkflowExecutionSchema);