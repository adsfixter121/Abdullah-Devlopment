"use server";

import { headers } from "next/headers";
import { profile } from "@/content/site";
import { budgetOptions, contactLimits, serviceOptions } from "./contact-options";

export type ContactField = "name" | "email" | "message";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<ContactField, string>>;
  values?: { name: string; email: string; message: string; services: string[]; budget: string };
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Submissions faster than this after the form rendered are almost certainly bots. */
const MIN_FILL_MS = 2500;

/* ─── Best-effort rate limit ─────────────────────────────────────────
 * In-memory and therefore PER SERVER INSTANCE: on serverless platforms each
 * warm instance keeps its own map and it resets on cold start. It blunts
 * casual abuse; use a shared store (e.g. Redis/KV) for a hard guarantee. */
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

function rateLimited(ip: string, now: number): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  // Keep the map from growing without bound on a long-lived instance.
  if (hits.size > 5000) {
    for (const [key, times] of hits) if (!times.some((t) => now - t < RATE_WINDOW_MS)) hits.delete(key);
  }
  return false;
}

async function clientIp(): Promise<string> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip")?.trim() || "unknown";
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** Collapse control characters / line breaks in single-line values (subject, name). */
const oneLine = (s: string) => s.replace(/[\u0000-\u001f\u007f]+/g, " ").trim();

type Enquiry = { name: string; email: string; message: string; services: string[]; budget: string };

function buildEmail(e: Enquiry) {
  const services = e.services.length ? e.services.join(", ") : "—";
  const budget = e.budget || "—";
  const name = oneLine(e.name);
  const subject = `New enquiry from ${name}`;

  const text = [
    `New enquiry via ${profile.name}'s portfolio`,
    "",
    `Name:      ${name}`,
    `Email:     ${e.email}`,
    `Interests: ${services}`,
    `Budget:    ${budget}`,
    "",
    "Message",
    "-------",
    e.message,
    "",
    "Reply to this email to respond directly.",
  ].join("\n");

  const row = (label: string, value: string) =>
    `<tr><td style="padding:6px 16px 6px 0;color:#6b6a64;white-space:nowrap;vertical-align:top">${label}</td><td style="padding:6px 0;color:#121210">${escapeHtml(value)}</td></tr>`;

  const html = `<!doctype html><html><body style="margin:0;padding:24px;background:#f3f1ec;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.5">
<div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:16px;padding:28px;border:1px solid rgba(18,18,16,0.1)">
<p style="margin:0 0 4px;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#fc5508">New enquiry</p>
<h1 style="margin:0 0 20px;font-size:22px;font-weight:600;color:#121210">${escapeHtml(name)}</h1>
<table style="border-collapse:collapse;margin-bottom:20px">
${row("Email", e.email)}
${row("Interests", services)}
${row("Budget", budget)}
</table>
<div style="white-space:pre-wrap;color:#121210;border-top:1px solid rgba(18,18,16,0.1);padding-top:20px">${escapeHtml(e.message)}</div>
<p style="margin:24px 0 0;font-size:13px;color:#6b6a64">Reply to this email to respond directly to ${escapeHtml(e.email)}.</p>
</div></body></html>`;

  return { subject, text, html };
}

type SendResult = { ok: true } | { ok: false; reason: "not-configured" | "provider" };

async function deliver(e: Enquiry): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] RESEND_API_KEY not set (development) — logging instead of sending:", e);
      return { ok: true };
    }
    console.error("[contact] RESEND_API_KEY is not set; enquiry could not be delivered.");
    return { ok: false, reason: "not-configured" };
  }

  const { subject, text, html } = buildEmail(e);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL || profile.email],
        reply_to: e.email,
        subject,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (!res.ok) {
      console.error("[contact] Resend responded", res.status, await res.text().catch(() => ""));
      return { ok: false, reason: "provider" };
    }
    return { ok: true };
  } catch (err) {
    console.error("[contact] Resend request failed", err);
    return { ok: false, reason: "provider" };
  }
}

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real users never fill this hidden field. Pretend it worked so bots move on.
  if (String(formData.get("company_website") ?? "").length > 0) {
    return { status: "success", message: "Thanks! I'll be in touch soon." };
  }

  const values = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };
  // Only accept options the form actually offers.
  const services = [...new Set(formData.getAll("services").map(String))].filter((s) => serviceOptions.includes(s));
  const rawBudget = String(formData.get("budget") ?? "");
  const budget = (budgetOptions as readonly string[]).includes(rawBudget) ? rawBudget : "";
  const echo = {
    name: values.name.slice(0, contactLimits.name),
    email: values.email.slice(0, contactLimits.email),
    message: values.message.slice(0, contactLimits.message),
    services,
    budget,
  };

  const errors: ContactState["errors"] = {};
  if (values.name.length < 2) errors.name = "Please enter your name.";
  else if (values.name.length > contactLimits.name) errors.name = `Please keep your name under ${contactLimits.name} characters.`;
  if (values.email.length > contactLimits.email || !EMAIL_RE.test(values.email)) errors.email = "Please enter a valid email address.";
  if (values.message.length < 10) errors.message = "Tell me a little more (10+ characters).";
  else if (values.message.length > contactLimits.message)
    errors.message = `Please keep your message under ${contactLimits.message.toLocaleString("en-US")} characters.`;

  if (Object.keys(errors).length) {
    return { status: "error", errors, values: echo, message: "Please fix the highlighted fields." };
  }

  const now = Date.now();
  // Minimum time-to-submit (only when the client supplied a timestamp; no-JS posts skip it).
  const startedAt = Number(formData.get("started_at"));
  if (Number.isFinite(startedAt) && startedAt > 0 && now - startedAt < MIN_FILL_MS) {
    return { status: "error", values: echo, message: "That was quick! Please wait a moment and send again." };
  }

  if (rateLimited(await clientIp(), now)) {
    return {
      status: "error",
      values: echo,
      message: `Too many messages in a short time. Please try again later or email ${profile.email}.`,
    };
  }

  const result = await deliver({ ...values, services, budget });
  if (!result.ok) {
    return {
      status: "error",
      values: echo,
      message:
        result.reason === "not-configured"
          ? `The form can't send messages right now. Please email me directly at ${profile.email}.`
          : `Sorry, your message couldn't be sent. Please try again or email me at ${profile.email}.`,
    };
  }

  return {
    status: "success",
    message: `Thanks ${oneLine(values.name).split(" ")[0]}! I'll reply within 24 hours.`,
  };
}
