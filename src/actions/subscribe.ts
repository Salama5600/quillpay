import type { SignupEmailInput } from "@/lib/validators";

export type SubscribeResult =
  | { ok: true; mode: "resend" | "demo" }
  | { ok: false; error: string };

export async function subscribeEmail(
  payload: SignupEmailInput
): Promise<SubscribeResult> {
  try {
    const response = await fetch("/api/subscribe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const data = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;
      return {
        ok: false,
        error:
          data?.error ??
          "Something went wrong. Please email support@quillpay.example and we'll get you started.",
      };
    }

    const data = (await response.json().catch(() => ({}))) as {
      mode?: "resend" | "demo";
    };
    return { ok: true, mode: data.mode ?? "demo" };
  } catch {
    return {
      ok: false,
      error:
        "Network error. Please email support@quillpay.example and we'll get you started.",
    };
  }
}
