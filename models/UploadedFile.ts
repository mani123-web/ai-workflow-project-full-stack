import mongoose, { Schema } from "mongoose";

const UploadedFileSchema = new Schema(
  {
    originalName: String,
    firebaseUrl: String,

    mimeType: String,
    size: Number,

    userId: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.models.UploadedFile ||
  mongoose.model("UploadedFile", UploadedFileSchema);