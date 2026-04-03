import { Router, Request, Response } from "express";
import { sendMail } from "../mailer";
import { passwordResetHtml, passwordResetText } from "../templates/password-reset";

export const mailRouter = Router();

/**
 * POST /api/mail/send
 *
 * Generic send endpoint — caller provides full HTML/subject.
 * Body: { to, subject, html, text? }
 */
mailRouter.post("/send", async (req: Request, res: Response) => {
  const { to, subject, html, text } = req.body as {
    to?: string;
    subject?: string;
    html?: string;
    text?: string;
  };

  if (!to || !subject || !html) {
    res.status(400).json({ error: "to, subject and html are required" });
    return;
  }

  const result = await sendMail({ to, subject, html, text });
  res.json(result);
});

/**
 * POST /api/mail/password-reset
 *
 * Sends the password-reset email using the built-in template.
 * Body: { to, username, tempPassword, appName? }
 */
mailRouter.post("/password-reset", async (req: Request, res: Response) => {
  const { to, username, tempPassword, appName } = req.body as {
    to?: string;
    username?: string;
    tempPassword?: string;
    appName?: string;
  };

  if (!to || !username || !tempPassword) {
    res.status(400).json({ error: "to, username and tempPassword are required" });
    return;
  }

  const app = appName || process.env.APP_NAME || "Aethera";

  const result = await sendMail({
    to,
    subject: `Passwort zurückgesetzt – ${app}`,
    html: passwordResetHtml({ username, tempPassword, appName: app }),
    text: passwordResetText({ username, tempPassword, appName: app }),
  });

  res.json(result);
});
