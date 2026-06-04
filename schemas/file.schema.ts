import { z } from "zod";

export const createFileSchema =
  z.object({
    originalName:
      z.string().min(1),

    cloudinaryUrl:
      z.string().url(),

    cloudinaryPublicId:
      z.string().min(1),

    mimeType:
      z.string(),

    size:
      z.number(),

    userId:
      z.string(),
  });