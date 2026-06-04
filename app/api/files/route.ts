import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";

import { FileRepository } from "@/repositories/file.repository";
import { CloudinaryService } from "@/services/storage/cloudinary.service";

import fs from "fs/promises";
import path from "path";

const fileRepository =
  new FileRepository();

const cloudinaryService =
  new CloudinaryService();
  export async function GET() {
  try {
    const session =
      await getServerSession(
        authOptions
      );

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    await connectDB();

    const files =
      await fileRepository.findByUserId(
        session.user.id
      );

    return NextResponse.json({
      success: true,
      data: files,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Failed to fetch files",
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(
  request: NextRequest
) {
  try {
    const session =
      await getServerSession(
        authOptions
      );

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    await connectDB();

    const formData =
      await request.formData();

    const file =
      formData.get(
        "file"
      ) as File;

    if (!file) {
      return NextResponse.json(
        {
          success: false,
          message:
            "File is required",
        },
        {
          status: 400,
        }
      );
    }
    if (
  file.type !==
  "application/pdf"
) {
  return NextResponse.json(
    {
      success: false,
      message:
        "Only PDF files are allowed",
    },
    {
      status: 400,
    }
  );
}
const MAX_SIZE =
  10 * 1024 * 1024; // 10MB

if (file.size > MAX_SIZE) {
  return NextResponse.json(
    {
      success: false,
      message:
        "File size exceeds 10MB",
    },
    {
      status: 400,
    }
  );
}

    const bytes =
      await file.arrayBuffer();

    const buffer =
      Buffer.from(bytes);

    const tempPath = path.join(
      process.cwd(),
      "tmp",
      file.name
    );

    await fs.mkdir(
      path.dirname(tempPath),
      {
        recursive: true,
      }
    );

    await fs.writeFile(
      tempPath,
      buffer
    );

    const uploaded =
      await cloudinaryService.uploadFile(
        tempPath
      );

    await fs.unlink(tempPath);

    const savedFile =
      await fileRepository.create({
        originalName:
          file.name,

        cloudinaryUrl:
          uploaded.secure_url,

        cloudinaryPublicId:
          uploaded.public_id,

        mimeType:
          file.type,

        size: file.size,

        userId:
          session.user.id,
      });

    return NextResponse.json(
      {
        success: true,
        data: savedFile,
      },
      {
        status: 201,
      }
    );
  }  catch (error) {
    console.error("Upload error:", error); // ⬅️ yeh add karo
    return NextResponse.json(
      {
        success: false,
        message: "Upload failed",
      },
      { status: 500 }
    );
  }
}