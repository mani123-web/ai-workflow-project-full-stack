import cloudinary from "@/lib/cloudinary";
import streamifier from "streamifier";
export class CloudinaryService {
  async uploadFile(filePath: string) {
    return cloudinary.uploader.upload(filePath, {
      folder: "ai-workflow-platform",
      resource_type: "auto",
    });
  }

  async deleteFile(publicId: string) {
    return cloudinary.uploader.destroy(publicId, {
      resource_type: "raw",
    });
  }
  async uploadPdf(
  buffer: Buffer,
  fileName: string
): Promise<any>  {
  return new Promise<any>(
    (
      resolve,
      reject
    ) => {
      const stream =
        cloudinary.uploader.upload_stream(
          {
            resource_type:
              "raw",

            folder:
              "ai-workflow-platform/pdfs",

            public_id:
              fileName.replace(
                ".pdf",
                ""
              ),
          },

          (
            error,
            result
          ) => {
            if (error) {
              reject(error);
            } else {
              resolve(result);
            }
          }
        );

      streamifier
        .createReadStream(
          buffer
        )
        .pipe(stream);
    }
  );
}
}
