import mongoose, { Schema } from "mongoose";

const UploadedFileSchema = new Schema(
  {
    originalName: String,
     cloudinaryUrl: String,        
    cloudinaryPublicId: String, 
     resourceType: {            
      type: String,
      default: "raw",
    },
    mimeType: String,
    size: Number,

    userId: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.models.UploadedFile ||
  mongoose.model("UploadedFile", UploadedFileSchema);