import mongoose, { Schema } from "mongoose";

const GeneratedPdfSchema = new Schema(
  {
    fileName: String,

     cloudinaryUrl: String,        
    cloudinaryPublicId: String, 
    workflowExecutionId: {
      type: Schema.Types.ObjectId,
      ref: "WorkflowExecution",
    },

    userId: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.models.GeneratedPdf ||
  mongoose.model("GeneratedPdf", GeneratedPdfSchema);