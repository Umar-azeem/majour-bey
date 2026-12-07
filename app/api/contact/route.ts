// app/api/contact/route.ts
// Server-side handler for the "Message Me" form. Sends the submission by
// email through Resend's REST API (https://resend.com/docs/api-reference).
// The API key stays on the server; nothing secret is shipped to the browser.
//
// Required environment variables (set in your host, e.g. Vercel → Settings →
// Environment Variables, or in a local .env.local file):
//   RESEND_API_KEY       Resend API key
//   CONTACT_FROM_EMAIL   Sender on a domain verified in Resend,
//                        e.g. "Majour Bey Website <website@your-domain.com>"
// Optional:
//   CONTACT_TO_EMAIL     Recipient override (defaults to majour@cfmtg.com)

import { site } from "@/app/data/site-config";
import { formatPhone, validateContact } from "@/lib/contact-validation";

export const runtime = "nodejs";

const RECIPIENT = process.env.CONTACT_TO_EMAIL || site.email.display;

// Best-effort, per-instance rate limit: 5 submissions per IP per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function json(body: Record<string, unknown>, status: number) {
  return Response.json(body, { status });
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  // Honeypot: real visitors never see or fill this field.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return json({ ok: false, error: "Your message could not be sent." }, 400);
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  if (rateLimited(ip)) {
    return json(
      { ok: false, error: "Too many messages in a short time. Please try again later or call instead." },
      429,
    );
  }

  const { data, errors } = validateContact(body);
  if (Object.keys(errors).length > 0) {
    return json({ ok: false, error: "Please correct the highlighted fields.", errors }, 422);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) {
    console.error(
      "[contact] Email delivery is not configured. Set RESEND_API_KEY and CONTACT_FROM_EMAIL.",
    );
    return json(
      {
        ok: false,
        error: "Online messaging is temporarily unavailable.",
        code: "NOT_CONFIGURED",
      },
      503,
    );
  }

  const fullName = `${data.firstName} ${data.lastName}`;
  const phone = formatPhone(data.phone);
  const consent = data.textConsent
    ? "YES – the visitor checked the box giving permission to be contacted via text."
    : "NO – the visitor did NOT give permission to be contacted via text.";
  const submittedAt = new Date().toISOString();

  const text = [
    `New website message for ${site.name}`,
    "",
    `Name: ${fullName}`,
    `Email: ${data.email}`,
    `Phone: ${phone}`,
    `Text message consent: ${consent}`,
    "",
    "Message:",
    data.message,
    "",
    `Submitted: ${submittedAt}`,
    `Sent from the ${site.name} | ${site.company} website contact form.`,
  ].join("\n");

  const row = (label: string, value: string) =>
    `<tr><td style="padding:6px 12px 6px 0;color:#4f5d70;vertical-align:top;white-space:nowrap"><strong>${label}</strong></td><td style="padding:6px 0;color:#0a1a2f">${value}</td></tr>`;

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5">
      <h2 style="color:#0b3a6e;margin:0 0 16px">New website message</h2>
      <table style="border-collapse:collapse">
        ${row("Name", escapeHtml(fullName))}
        ${row("Email", `<a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a>`)}
        ${row("Phone", `<a href="tel:+1${escapeHtml(data.phone.replace(/\D/g, "").slice(-10))}">${escapeHtml(phone)}</a>`)}
        ${row("Text consent", `<strong style="color:${data.textConsent ? "#1a7f37" : "#b42318"}">${escapeHtml(consent)}</strong>`)}
      </table>
      <h3 style="color:#0b3a6e;margin:20px 0 8px">Message</h3>
      <p style="white-space:pre-wrap;margin:0">${escapeHtml(data.message)}</p>
      <hr style="border:none;border-top:1px solid #dbe4ef;margin:24px 0" />
      <p style="color:#4f5d70;font-size:12px;margin:0">
        Submitted ${escapeHtml(submittedAt)} from the ${escapeHtml(site.name)} | ${escapeHtml(site.company)} website.
      </p>
    </div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [RECIPIENT],
        reply_to: data.email,
        subject: `Website message from ${fullName}`,
        text,
        html,
      }),
      signal: AbortSignal.timeout(15000),
    });

    const result = (await res.json().catch(() => ({}))) as { id?: string; message?: string };

    // Only report success when the provider accepted the email and returned an id.
    if (!res.ok || !result.id) {
      console.error("[contact] Resend rejected the email", res.status, result.message);
      return json({ ok: false, error: "Your message could not be sent." }, 502);
    }

    return json({ ok: true, id: result.id }, 200);
  } catch (err) {
    console.error("[contact] Email request failed", err);
    return json({ ok: false, error: "Your message could not be sent." }, 502);
  }
}
