import { NextResponse } from "next/server";
import { EmailService } from "@/services/email/email.service";

const emailService = new EmailService();

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { to, subject, pdfUrl } = body;

    await emailService.sendEmail(
      to,
      subject,
      `
        <h2>Your PDF is Ready</h2>

        <p>
          Download PDF:
          <a href="${pdfUrl}">
            Click Here
          </a>
        </p>
      `,
    );

    return NextResponse.json({
      success: true,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      {
        status: 500,
      },
    );
  }
}