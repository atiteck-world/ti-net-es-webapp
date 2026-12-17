import "server-only";
import { site } from "./site";

/** A short, human-friendly reference like "TN-7K3QX9". */
export function makeReference(prefix = "TN") {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return `${prefix}-${Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("")}`;
}

export type GoogleFormTarget = {
  /** Name of the env var holding the form config printed by scripts/google-form-setup.gs */
  env: string;
  /** Values keyed by the field keys used in the setup script. */
  values: Record<string, string>;
};

/** Post values into a Google Form, which stores them in its linked Google Sheet. */
async function postToGoogleForm({ env, values }: GoogleFormTarget) {
  let config: { action: string; fields: Record<string, string> };
  // Accept the value however it was pasted: bare JSON, wrapped in quotes, or with a leading "NAME=".
  let raw = process.env[env]!.trim();
  if (raw.startsWith(`${env}=`)) raw = raw.slice(env.length + 1).trim();
  if (/^(['"]).*\1$/s.test(raw)) raw = raw.slice(1, -1);
  try {
    config = JSON.parse(raw);
    if (typeof config.action !== "string" || !config.fields) throw new Error("missing action/fields");
  } catch (err) {
    console.error(`[deliver] ${env} could not be read (${(err as Error).message}). It should look like {"action":"https://docs.google.com/forms/...","fields":{...}}`);
    return false;
  }
  const body = new URLSearchParams();
  for (const [key, entry] of Object.entries(config.fields)) {
    if (values[key]) body.append(entry, values[key]);
  }
  try {
    const r = await fetch(config.action, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      redirect: "manual",
    });
    // Google answers a successful submission with 200 (or a redirect to the confirmation page).
    const ok = r.ok || (r.status >= 300 && r.status < 400);
    if (!ok) console.error(`[deliver] Google Form failed: ${r.status}`);
    return ok;
  } catch (err) {
    console.error("[deliver] Google Form error", err);
    return false;
  }
}

/**
 * Deliver a form submission to Ti-Net staff.
 * Channels are enabled by environment variables (see .env.example).
 * Returns false only if at least one channel is configured and every configured channel failed.
 */
export async function deliver(
  kind: "service-request" | "artisan-application",
  subject: string,
  lines: [string, string][],
  data: unknown,
  googleForm?: GoogleFormTarget,
) {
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

  if (googleForm && process.env[googleForm.env]) {
    attempts.push(postToGoogleForm(googleForm));
  }

  if (attempts.length === 0) {
    console.warn("[deliver] No delivery channel configured; submission was only logged. See .env.example.");
    return true;
  }
  const results = await Promise.all(attempts);
  return results.some(Boolean);
}
