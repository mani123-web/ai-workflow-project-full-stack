```typescript
import nodemailer from "nodemailer";
import type SMTPTransport from "nodemailer/lib/smtp-transport";

export class EmailService {
  private getTransporter() {
    const user = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_PASS;

    if (!user || !pass) {
      throw new Error("EMAIL_USER or EMAIL_PASS env variable is missing");
    }

    const smtpOptions: SMTPTransport.Options = {
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user,
        pass,
      },
    };

    return nodemailer.createTransport(smtpOptions);
  }

  async sendEmail(to: string, subject: string, html: string) {
    const transporter = this.getTransporter();

    const info = await transporter.sendMail({
      from: `"Workflow Platform" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    });

    return info;
  }
}
```
