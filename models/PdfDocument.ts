import mongoose, {
  Schema,
} from "mongoose";

const PdfDocumentSchema =
  new Schema(
    {
      fileName: {
        type: String,
        required: true,
      },

      cloudinaryUrl: {
        type: String,
        required: true,
      },

      cloudinaryPublicId: {
        type: String,
        required: true,
      },

      sourceType: {
        type: String,
        enum: [
          "form",
          "ai",
          "workflow",
        ],
        required: true,
      },

      sourceId: {
        type: String,
      },

      userId: {
        type: String,
        ref: "User",
        required: true,
      },
    },
    {
      timestamps: true,
    }
  );

export default mongoose.models
  .PdfDocument ||
  mongoose.model(
    "PdfDocument",
    PdfDocumentSchema
  );