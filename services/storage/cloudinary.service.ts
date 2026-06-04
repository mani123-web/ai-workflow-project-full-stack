import cloudinary from "@/lib/cloudinary";

export class CloudinaryService {
  async uploadFile(
    filePath: string
  ) {
    return cloudinary.uploader.upload(
      filePath,
      {
        folder:
          "ai-workflow-platform",
        resource_type: "auto",
      }
    );
  }

  async deleteFile(
    publicId: string
  ) {
    return cloudinary.uploader.destroy(
      publicId,
      {
        resource_type: "raw",
      }
    );
  }
}