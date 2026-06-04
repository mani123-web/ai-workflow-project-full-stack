import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";

export async function GET() {
  return NextResponse.json({
    success: true,
    cloud:
      cloudinary.config().cloud_name,
  });
}