import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";

import { FileRepository } from "@/repositories/file.repository";
import { CloudinaryService } from "@/services/storage/cloudinary.service";

const fileRepository =
  new FileRepository();

const cloudinaryService =
  new CloudinaryService();

export async function DELETE(
  request: Request,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  }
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

    const { id } =
      await params;

    const file =
      await fileRepository.findById(
        id
      );

    if (!file) {
      return NextResponse.json(
        {
          success: false,
          message:
            "File not found",
        },
        {
          status: 404,
        }
      );
    }

    if (
      String(file.userId) !==
      session.user.id
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Forbidden",
        },
        {
          status: 403,
        }
      );
    }

    await cloudinaryService.deleteFile(
      file.cloudinaryPublicId
    );

    await fileRepository.delete(id);

    return NextResponse.json({
      success: true,
      message:
        "File deleted successfully",
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Failed to delete file",
      },
      {
        status: 500,
      }
    );
  }
}