import nodemailer from "nodemailer";

export interface SendMailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export interface SendMailResult {
  sent: boolean;
  reason?: string;
}

function isSmtpConfigured(): boolean {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_HOST.trim() !== "");
}

function createTransport() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || "587", 10),
    secure: process.env.SMTP_TLS === "true",
    auth:
      process.env.SMTP_AUTH !== "false"
        ? {
            user: process.env.SMTP_USERNAME,
            pass: process.env.SMTP_PASSWORD,
          }
        : undefined,
  });
}

export async function sendMail(opts: SendMailOptions): Promise<SendMailResult> {
  if (!isSmtpConfigured()) {
    console.log(`[smtp] Not configured. Would have sent to ${opts.to}: ${opts.subject}`);
    return { sent: false, reason: "no_smtp" };
  }

  try {
    const transporter = createTransport();
    await transporter.sendMail({
      from: process.env.SMTP_SENDER || "noreply@aethera.local",
      to: opts.to,
      subject: opts.subject,
      html: opts.html,
      text: opts.text || opts.html.replace(/<[^>]*>/g, ""),
    });
    console.log(`[smtp] Sent to ${opts.to}: ${opts.subject}`);
    return { sent: true };
  } catch (err) {
    console.error("[smtp] Failed to send:", err);
    return { sent: false, reason: "send_failed" };
  }
}
