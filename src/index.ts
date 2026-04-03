import express, { Request, Response, NextFunction } from "express";
import { mailRouter } from "./routes/mail";

const app = express();
const PORT = parseInt(process.env.PORT || "8080", 10);
const API_KEY = process.env.AETHERA_API_KEY || "";

app.use(express.json());

// Health check — no auth required
app.get("/actuator/health", (_req: Request, res: Response) => {
  res.json({ status: "UP" });
});

// API key middleware for all /api/* routes
app.use("/api", (req: Request, res: Response, next: NextFunction) => {
  if (!API_KEY) {
    next();
    return;
  }
  const header = req.headers["authorization"] ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (token !== API_KEY) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  next();
});

app.use("/api/mail", mailRouter);

// 404
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: "Not found" });
});

app.listen(PORT, () => {
  console.log(`[smtp-module] Listening on :${PORT}`);
  if (!API_KEY) {
    console.warn("[smtp-module] WARNING: AETHERA_API_KEY is not set — all routes are unprotected");
  }
  const smtpHost = process.env.SMTP_HOST;
  if (!smtpHost) {
    console.warn("[smtp-module] WARNING: SMTP_HOST is not configured — mails will not be sent");
  } else {
    console.log(`[smtp-module] SMTP host: ${smtpHost}:${process.env.SMTP_PORT ?? 587}`);
  }
});
