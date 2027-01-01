import type { IncomingMessage, ServerResponse } from "node:http";
import { Resend } from "resend";
import { isLikelyBot, signupEmailSchema } from "../src/lib/validators.ts";

const MAX_BODY_BYTES = 16 * 1024;
const SUPPORT_EMAIL = "support@quillpay.example";

type VercelRequestLike = IncomingMessage & {
  body?: unknown;
};

type VercelResponseLike = ServerResponse & {
  status?: (statusCode: number) => VercelResponseLike;
  json?: (payload: unknown) => VercelResponseLike | void;
};

function sendJson(
  res: VercelResponseLike,
  statusCode: number,
  payload: Record<string, unknown>
): void {
  if (typeof res.status === "function" && typeof res.json === "function") {
    const next = res.status(statusCode);
    if (typeof next.json === "function") {
      next.json(payload);
      return;
    }
  }

  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

async function readJsonBody(
  req: VercelRequestLike
): Promise<{ ok: true; data: unknown } | { ok: false; status: number; error: string }> {
  if (req.body !== undefined) {
    if (typeof req.body === "string") {
      if (Buffer.byteLength(req.body, "utf8") > MAX_BODY_BYTES) {
        return { ok: false, status: 413, error: "Request body is too large." };
      }
      try {
        return { ok: true, data: JSON.parse(req.body) };
      } catch {
        return { ok: false, status: 400, error: "Invalid JSON request body." };
      }
    }
    return { ok: true, data: req.body };
  }

  return new Promise((resolve) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    let settled = false;

    const finish = (
      result:
        | { ok: true; data: unknown }
        | { ok: false; status: number; error: string }
    ) => {
      if (settled) return;
      settled = true;
      resolve(result);
    };

    req.on("data", (chunk: Buffer | string) => {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      totalBytes += buf.byteLength;
      if (totalBytes > MAX_BODY_BYTES) {
        finish({ ok: false, status: 413, error: "Request body is too large." });
        req.destroy();
        return;
      }
      chunks.push(buf);
    });

    req.on("end", () => {
      if (totalBytes === 0) {
        finish({ ok: true, data: {} });
        return;
      }
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        finish({ ok: true, data: JSON.parse(raw) });
      } catch {
        finish({ ok: false, status: 400, error: "Invalid JSON request body." });
      }
    });

    req.on("error", () => {
      finish({ ok: false, status: 400, error: "Unable to read request body." });
    });
  });
}

export default async function handler(
  req: VercelRequestLike,
  res: VercelResponseLike
): Promise<void> {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    sendJson(res, 405, { ok: false, error: "Method not allowed." });
    return;
  }

  const bodyResult = await readJsonBody(req);
  if (!bodyResult.ok) {
    sendJson(res, bodyResult.status, { ok: false, error: bodyResult.error });
    return;
  }

  const bodyData = bodyResult.data;
  if (
    typeof bodyData === "object" &&
    bodyData !== null &&
    "company" in bodyData &&
    typeof (bodyData as { company?: unknown }).company === "string" &&
    (bodyData as { company: string }).company.trim().length > 0
  ) {
    sendJson(res, 200, { ok: true, mode: "demo" });
    return;
  }

  const parsed = signupEmailSchema.safeParse(bodyData);
  if (!parsed.success) {
    const message =
      parsed.error.issues[0]?.message ?? "Please enter a valid email address.";
    sendJson(res, 400, { ok: false, error: message });
    return;
  }

  const { email, source, company, startedAt } = parsed.data;
  if (isLikelyBot(company, startedAt)) {
    sendJson(res, 200, { ok: true, mode: "demo" });
    return;
  }

  const safeSource = source.slice(0, 64);
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.SIGNUP_TO_EMAIL?.trim();
  const fromEmail = process.env.SIGNUP_FROM_EMAIL?.trim();

  if (!apiKey || !toEmail || !fromEmail) {
    const isProduction =
      process.env.NODE_ENV === "production" ||
      process.env.VERCEL_ENV === "production";

    if (isProduction) {
      console.error(
        "Subscribe misconfigured: missing required email environment variables."
      );
      sendJson(res, 500, {
        ok: false,
        error: `Sign-up email delivery is not configured right now. Please email ${SUPPORT_EMAIL} and we'll get you started.`,
      });
      return;
    }

    sendJson(res, 200, { ok: true, mode: "demo" });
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
      sendJson(res, 502, {
        ok: false,
        error: `Unable to deliver your request right now. Please email ${SUPPORT_EMAIL}.`,
      });
      return;
    }

    sendJson(res, 200, { ok: true, mode: "resend" });
  } catch (err) {
    console.error(
      "Resend exception:",
      err instanceof Error ? err.message : "unknown"
    );
    sendJson(res, 502, {
      ok: false,
      error: `Unable to deliver your request right now. Please email ${SUPPORT_EMAIL}.`,
    });
  }
}
