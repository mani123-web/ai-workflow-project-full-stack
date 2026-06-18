import { NextRequest, NextResponse }
from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

import { FormService }
from "@/services/form/form.service";

export async function GET(
  _: Request,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  }
) {

  const { id } =
    await params;

  const form =
    await FormService.getFormById(
      id
    );

  return NextResponse.json({
    success: true,
    data: form,
  });
}
export async function PUT(
  request: NextRequest,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }
    
    await connectDB();
    
    // Check if user is admin using email instead of ID
    const user = await User.findOne({ email: session.user.email });
    if (user?.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Admin access required" },
        { status: 403 }
      );
    }

    const { id } =
      await params;

    const body =
      await request.json();

    const form =
      await FormService.updateForm(
        id,
        body
      );

    return NextResponse.json({
      success: true,
      data: form,
    });

  } catch (error: any) {

    return NextResponse.json(
      {
        success: false,
        message:
          error.message,
      },
      {
        status: 400,
      }
    );
  }
}
export async function DELETE(
  _: Request,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }
    
    await connectDB();
    
    // Check if user is admin using email instead of ID
    const user = await User.findOne({ email: session.user.email });
    if (user?.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Admin access required" },
        { status: 403 }
      );
    }
    
    const { id } =
      await params;

    await FormService.deleteForm(
      id
    );

    return Response.json({
      success: true,
    });
  } catch (
    error: any
  ) {
    return Response.json(
      {
        success: false,
        message:
          error.message,
      },
      {
        status: 400,
      }
    );
  }
}