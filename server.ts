// Local development server (Express + Vite middleware).
// Production deploys on Vercel serve static files from dist/ (plus public/)
// and handle POST /api/subscribe via the serverless function at api/subscribe.ts.
import "dotenv/config";
import express, { type Request, type Response } from "express";
import fs from "fs";
import path from "path";
import { Resend } from "resend";
import { isLikelyBot, signupEmailSchema } from "./src/lib/validators.ts";

const PORT = Number(process.env.PORT) || 3000;
const isProduction =
  process.env.NODE_ENV === "production" ||
  process.env.VERCEL_ENV === "production";

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: "16kb" }));

  const siteUrl = (
    process.env.APP_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://quillpay.example"
  ).replace(/\/+$/, "");

  app.get("/robots.txt", (_req: Request, res: Response) => {
    res
      .type("text/plain")
      .send(`User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
  });

  app.get("/sitemap.xml", (_req: Request, res: Response) => {
    const routes = [
      { path: "/", freq: "weekly", priority: "1.0" },
      { path: "/pricing", freq: "weekly", priority: "0.9" },
      { path: "/privacy", freq: "monthly", priority: "0.3" },
      { path: "/terms", freq: "monthly", priority: "0.3" },
      { path: "/cookies", freq: "monthly", priority: "0.3" },
    ];
    const body = routes
      .map(
        (r) =>
          `  <url>\n    <loc>${siteUrl}${r.path}</loc>\n    <changefreq>${r.freq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
      )
      .join("\n");
    res
      .type("application/xml")
      .send(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`
      );
  });

  app.post("/api/subscribe", async (req: Request, res: Response) => {
    const bodyData: unknown = req.body;
    if (
      typeof bodyData === "object" &&
      bodyData !== null &&
      "company" in bodyData &&
      typeof (bodyData as { company?: unknown }).company === "string" &&
      (bodyData as { company: string }).company.trim().length > 0
    ) {
      res.status(200).json({ ok: true, mode: "demo" });
      return;
    }

    const parsed = signupEmailSchema.safeParse(bodyData);
    if (!parsed.success) {
      const message =
        parsed.error.issues[0]?.message ?? "Please enter a valid email address.";
      res.status(400).json({ ok: false, error: message });
      return;
    }

    const { email, source, company, startedAt } = parsed.data;
    if (isLikelyBot(company, startedAt)) {
      res.status(200).json({ ok: true, mode: "demo" });
      return;
    }

    const safeSource = source.slice(0, 64);
    const apiKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = process.env.SIGNUP_TO_EMAIL?.trim();
    const fromEmail = process.env.SIGNUP_FROM_EMAIL?.trim();

    if (!apiKey || !toEmail || !fromEmail) {
      if (isProduction) {
        console.error(
          "Subscribe misconfigured: missing required email environment variables."
        );
        res.status(500).json({
          ok: false,
          error:
            "Sign-up email delivery is not configured right now. Please email support@quillpay.example and we'll get you started.",
        });
        return;
      }

      res.status(200).json({ ok: true, mode: "demo" });
      return;
    }

    try {
      const resend = new Resend(apiKey);
      const { error } = await resend.emails.send({
        from: fromEmail,
        to: toEmail,
        subject: `Quillpay trial request (${safeSource})`,
        html: `
          <div style="font-family: Inter, Arial, sans-serif; color: #12122b; line-height: 1.6;">
            <h2 style="margin: 0 0 12px;">New Quillpay Free Trial Sign-up</h2>
            <p style="margin: 0 0 8px;"><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p style="margin: 0 0 8px;"><strong>Source button:</strong> ${escapeHtml(safeSource)}</p>
            <p style="margin: 16px 0 0; font-size: 13px; color: #5b5f7a;">Sent from the Quillpay portfolio landing page demo.</p>
          </div>
        `,
      });

      if (error) {
        console.error("Resend error:", error.name, error.message);
        res.status(502).json({
          ok: false,
          error:
            "Unable to deliver your request right now. Please email support@quillpay.example.",
        });
        return;
      }

      res.status(200).json({ ok: true, mode: "resend" });
    } catch (err) {
      console.error(
        "Resend exception:",
        err instanceof Error ? err.message : "unknown"
      );
      res.status(502).json({
        ok: false,
        error:
          "Unable to deliver your request right now. Please email support@quillpay.example.",
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(import.meta.dirname, "dist");
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get("*", (_req, res) => {
        res.sendFile(path.join(distDir, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Quillpay server listening on http://localhost:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
