/**
 * POST /api/contact
 *
 * Validates the enquiry with the same Zod schema the client uses, then
 * delivers via Resend. Env-gated graceful no-op: when either RESEND_API_KEY
 * or CONTACT_TO_EMAIL is unset, the route returns { ok: true, devNoop: true }
 * so the form keeps working in dev/preview without sending mail. To enable
 * delivery, populate the variables in .env.local (see .env.local.example).
 */

import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/validators";

export const runtime = "nodejs";

const escapeHtml = (v: string) =>
  v
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid form submission." },
      { status: 422 }
    );
  }

  const { name, email, phone, matter, message } = parsed.data;

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev";

  if (!apiKey || !to) {
    return NextResponse.json({ ok: true, devNoop: true });
  }

  try {
    const resend = new Resend(apiKey);
    const html = `
      <div style="font-family: 'Helvetica Neue', Arial, sans-serif; line-height: 1.55; color: #1A1A1E; max-width: 600px;">
        <h1 style="font-family: Georgia, 'Cormorant Garamond', serif; font-style: italic; color: #8A6C3D; margin: 0 0 16px; font-size: 24px;">
          New enquiry · Njoroge Kiriro Advocates
        </h1>
        <table style="border-collapse: collapse; width: 100%;">
          <tr><td style="padding: 6px 12px 6px 0; color: #777; width: 110px;">Name</td><td><strong>${escapeHtml(name)}</strong></td></tr>
          <tr><td style="padding: 6px 12px 6px 0; color: #777;">Email</td><td>${escapeHtml(email)}</td></tr>
          <tr><td style="padding: 6px 12px 6px 0; color: #777;">Phone</td><td>${escapeHtml(phone)}</td></tr>
          <tr><td style="padding: 6px 12px 6px 0; color: #777;">Matter</td><td>${escapeHtml(matter)}</td></tr>
        </table>
        <h2 style="font-family: Georgia, serif; font-style: italic; color: #1A1A1E; margin: 24px 0 8px; font-size: 18px;">Message</h2>
        <p style="white-space: pre-wrap; color: #1A1A1E;">${escapeHtml(message)}</p>
      </div>
    `;

    await resend.emails.send({
      from,
      to,
      subject: `New enquiry — ${matter} — ${name}`,
      html,
      replyTo: email,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "We could not send your enquiry right now. Please try again or message us on WhatsApp.",
      },
      { status: 502 }
    );
  }
}
