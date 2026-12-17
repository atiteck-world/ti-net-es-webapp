import "server-only";
import { site } from "./site";

/** A short, human-friendly reference like "TN-7K3QX9". */
export function makeReference(prefix = "TN") {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return `${prefix}-${Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("")}`;
}

/**
 * Deliver a form submission to Ti-Net staff.
 * Channels are enabled by environment variables (see .env.example).
 * Returns false only if at least one channel is configured and every configured channel failed.
 */
export async function deliver(kind: "service-request" | "artisan-application", subject: string, lines: [string, string][], data: unknown) {
  const text = lines.map(([k, v]) => `${k}: ${v || "-"}`).join("\n");
  const receivedAt = new Date().toISOString();

  console.info(`[${kind}] ${subject}\n${text}`);

  const attempts: Promise<boolean>[] = [];

  if (process.env.RESEND_API_KEY) {
    attempts.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.NOTIFY_EMAIL_FROM || "Ti-Net Website <onboarding@resend.dev>",
          to: [process.env.NOTIFY_EMAIL_TO || site.email],
          subject,
          text: `${text}\n\nReceived: ${receivedAt}`,
        }),
      })
        .then((r) => {
          if (!r.ok) console.error(`[deliver] email failed: ${r.status}`);
          return r.ok;
        })
        .catch((err) => {
          console.error("[deliver] email error", err);
          return false;
        }),
    );
  }

  if (process.env.SUBMISSIONS_WEBHOOK_URL) {
    attempts.push(
      fetch(process.env.SUBMISSIONS_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, subject, receivedAt, ...(data as object) }),
      })
        .then((r) => {
          if (!r.ok) console.error(`[deliver] webhook failed: ${r.status}`);
          return r.ok;
        })
        .catch((err) => {
          console.error("[deliver] webhook error", err);
          return false;
        }),
    );
  }

  if (attempts.length === 0) {
    console.warn("[deliver] No delivery channel configured; submission was only logged. Set RESEND_API_KEY or SUBMISSIONS_WEBHOOK_URL.");
    return true;
  }
  const results = await Promise.all(attempts);
  return results.some(Boolean);
}
