import { NextRequest, NextResponse }
  from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { FormService }
  from "@/services/form/form.service";

export async function POST(
  request: NextRequest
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
    const body =
      await request.json();
 const userId = session?.user?.id || "demo-user-id"
    const form =
      await FormService.createForm(
        body,
       userId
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

export async function GET() {
  try {
     const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();
const userId = session?.user?.id || "demo-user-id"
    const forms =
      await FormService.getForms(
        userId
      );

    return NextResponse.json({
      success: true,
      data: forms,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message:
          error.message,
      },
      {
        status: 500,
      }
    );
  }
}